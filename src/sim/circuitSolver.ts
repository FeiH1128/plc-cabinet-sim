import {
  CircuitSolveResult,
  ElectricalWarning,
  FieldDevice,
  PlacedComponent,
  PotentialType,
  ProjectData,
  ReferenceWire,
  Wire,
  WiringCheckResult,
} from '../types';
import { getPartSpec } from '../catalog/partsCatalog';

export function nodeKey(compId: string, termId: string): string {
  return `${compId}::${termId}`;
}

export function tagNodeKey(tag: string, termId: string): string {
  return `${tag}::${termId}`;
}

class UnionFind {
  private parent = new Map<string, string>();

  find(x: string): string {
    let p = this.parent.get(x);
    if (!p) {
      this.parent.set(x, x);
      return x;
    }
    if (p !== x) {
      p = this.find(p);
      this.parent.set(x, p);
    }
    return p;
  }

  union(a: string, b: string) {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra !== rb) this.parent.set(ra, rb);
  }

  connected(a: string, b: string): boolean {
    return this.find(a) === this.find(b);
  }
}

/**
 * Iterative fixed-point electrical potential & switching solver.
 * Handles:
 *  - Mains L/N/PE entering MCCB (QF0)
 *  - Breakers (QF0/QF1/QF2) ON/OFF
 *  - Switch-mode PSU (AC L/N -> DC 24V+ / 0V)
 *  - Contactors & Relays (coil A1/A2 energized -> NO contacts close, NC open)
 *  - Thermal overload (95-96 NC opens when tripped)
 *  - Door buttons (NO/NC), E-Stop (NC latched), Selector switch
 *  - External field devices wired across terminal strip X1
 *  - PLC power (L+/M), DI sensing (I0.x vs 1M=0V), DQ sourcing (3L+ -> Q0.x when plcOutputBit is ON)
 *  - Door indicator lamps (X1/X2)
 *  - Short-circuit detection (AC L-N short, DC 24V-0V short)
 */
export function solveCircuit(
  project: ProjectData,
  plcOutputBits: Record<string, boolean>,
  plcIsRunning: boolean
): CircuitSolveResult {
  const compsById = new Map(project.components.map(c => [c.id, c]));
  const compsByTag = new Map(project.components.map(c => [c.tag, c]));

  // Active wires only (skip unplugged wires for fault injection!)
  const activeWires = project.wires.filter(w => !w.unplugged);

  // Track coil states across fixed-point iterations (max 6 passes settles cascaded relays)
  const coilEnergized = new Map<string, boolean>();
  for (const c of project.components) {
    coilEnergized.set(c.id, false);
  }

  let nodePotentials = new Map<string, Set<PotentialType>>();
  let warnings: ElectricalWarning[] = [];
  let shortCircuit = false;
  let plcPowered = false;
  const plcInputs: Record<string, boolean> = {};
  const energizedTags = new Set<string>();

  const runPass = (): boolean => {
    const uf = new UnionFind();

    // 1. Add active user wires
    for (const w of activeWires) {
      uf.union(nodeKey(w.from.compId, w.from.termId), nodeKey(w.to.compId, w.to.termId));
    }

    // 2. Add internal closed contacts/poles of every component
    for (const c of project.components) {
      const spec = getPartSpec(c.model);
      if (!spec?.poles) continue;
      for (const pole of spec.poles) {
        let isClosed = false;
        switch (pole.kind) {
          case 'passthrough':
            isClosed = true;
            break;
          case 'breaker':
            isClosed = !!c.state.closed;
            break;
          case 'button_no':
            isClosed = !!c.state.pressed;
            break;
          case 'button_nc':
            isClosed = !(c.state.pressed || c.state.latched);
            break;
          case 'selector_a':
            isClosed = (c.state.position ?? 0) === 1;
            break;
          case 'selector_b':
            isClosed = (c.state.position ?? 0) === 0;
            break;
          case 'coil_no':
            isClosed = !!coilEnergized.get(c.id);
            break;
          case 'coil_nc':
            isClosed = !coilEnergized.get(c.id);
            break;
          case 'trip_nc':
            isClosed = !c.state.tripped;
            break;
          case 'trip_no':
            isClosed = !!c.state.tripped;
            break;
        }
        if (isClosed) {
          uf.union(nodeKey(c.id, pole.from), nodeKey(c.id, pole.to));
        }
      }
    }

    // 3. Add active external field devices wired to terminal strip X1
    for (const fd of project.fieldDevices) {
      if (!fd.termB) continue;
      const comp = compsByTag.get(fd.compTag);
      if (!comp) continue;
      let closed = false;
      if (fd.kind === 'feedback_auto') {
        // Feedback link closes when fault is NOT injected
        closed = !fd.faultOpen;
      } else if (fd.kind === 'input_switch' || fd.kind === 'input_push') {
        closed = fd.active;
      }
      if (closed) {
        uf.union(nodeKey(comp.id, fd.termA), nodeKey(comp.id, fd.termB));
      }
    }

    // 4. Inject primary AC Mains potentials at top of isMainsSupply breakers (QF0)
    const rootPots = new Map<string, Set<PotentialType>>();
    const inject = (compId: string, termId: string, pot: PotentialType) => {
      const r = uf.find(nodeKey(compId, termId));
      let s = rootPots.get(r);
      if (!s) {
        s = new Set();
        rootPots.set(r, s);
      }
      s.add(pot);
    };

    const getPots = (compId: string, termId: string): Set<PotentialType> => {
      return rootPots.get(uf.find(nodeKey(compId, termId))) ?? new Set();
    };

    for (const c of project.components) {
      const spec = getPartSpec(c.model);
      if (!spec?.isMainsSupply) continue;
      for (const t of spec.terminals) {
        if (t.side !== 'top') continue;
        if (t.role === 'ac_l') inject(c.id, t.id, 'AC_L');
        if (t.role === 'ac_n') inject(c.id, t.id, 'AC_N');
        if (t.role === 'pe') inject(c.id, t.id, 'PE');
      }
    }

    // 5. Evaluate PSUs: if AC L and AC N present, inject DC24 and DC0
    for (const c of project.components) {
      const spec = getPartSpec(c.model);
      if (!spec?.psuAC || !spec?.psuDC) continue;
      const pL = getPots(c.id, spec.psuAC[0]);
      const pN = getPots(c.id, spec.psuAC[1]);
      const hasAc = pL.has('AC_L') && pN.has('AC_N');
      c.state.powered = hasAc;
      if (hasAc) {
        energizedTags.add(c.tag);
        for (const t of spec.psuDC.pos) inject(c.id, t, 'DC24');
        for (const t of spec.psuDC.neg) inject(c.id, t, 'DC0');
      }
    }

    // 6. Check PLC power & inject active PLC DQ outputs (sourced from 3L+ when PLC is powered & running)
    plcPowered = false;
    for (const c of project.components) {
      const spec = getPartSpec(c.model);
      if (!spec) continue;
      if (spec.category === 'plc' && spec.plcPower) {
        const hasPos = getPots(c.id, spec.plcPower.pos).has('DC24');
        const hasNeg = getPots(c.id, spec.plcPower.neg).has('DC0');
        c.state.powered = hasPos && hasNeg;
        if (c.state.powered) {
          plcPowered = true;
          energizedTags.add(c.tag);
        }
      }
    }

    if (plcPowered && plcIsRunning) {
      for (const c of project.components) {
        const spec = getPartSpec(c.model);
        if (!spec || (spec.category !== 'plc' && spec.category !== 'plc_io')) continue;
        const dqPwrOk = spec.plcDqPower ? getPots(c.id, spec.plcDqPower).has('DC24') : true;
        if (!dqPwrOk) continue;
        for (const t of spec.terminals) {
          if (t.role === 'dq' && t.plcAddr && plcOutputBits[t.plcAddr]) {
            inject(c.id, t.id, 'DC24');
          }
        }
      }
    }

    // 7. Re-evaluate contactor/relay coils; check if anything changed
    let changed = false;
    for (const c of project.components) {
      const spec = getPartSpec(c.model);
      if (!spec?.coilTerminals) continue;
      const [tPos, tNeg] = spec.coilTerminals;
      const p1 = getPots(c.id, tPos);
      const p2 = getPots(c.id, tNeg);
      const on = (p1.has('DC24') && p2.has('DC0')) || (p1.has('DC0') && p2.has('DC24'));
      if (coilEnergized.get(c.id) !== on) {
        coilEnergized.set(c.id, on);
        changed = true;
      }
      c.state.energized = on;
      if (on) energizedTags.add(c.tag);
    }

    // 8. Evaluate door indicator lamps
    for (const c of project.components) {
      const spec = getPartSpec(c.model);
      if (!spec?.lampTerminals) continue;
      const [t1, t2] = spec.lampTerminals;
      const p1 = getPots(c.id, t1);
      const p2 = getPots(c.id, t2);
      const lit = (p1.has('DC24') && p2.has('DC0')) || (p1.has('DC0') && p2.has('DC24'));
      c.state.energized = lit;
      if (lit) energizedTags.add(c.tag);
    }

    // 9. Read PLC digital inputs (DI = true iff DI terminal has DC24 AND 1M has DC0)
    for (const c of project.components) {
      const spec = getPartSpec(c.model);
      if (!spec || (spec.category !== 'plc' && spec.category !== 'plc_io')) continue;
      const comOk = spec.plcDiCom ? getPots(c.id, spec.plcDiCom).has('DC0') : true;
      for (const t of spec.terminals) {
        if (t.role === 'di' && t.plcAddr) {
          plcInputs[t.plcAddr] = plcPowered && comOk && getPots(c.id, t.id).has('DC24');
        }
      }
    }

    // Save potentials for every terminal
    nodePotentials = new Map();
    for (const c of project.components) {
      const spec = getPartSpec(c.model);
      if (!spec) continue;
      for (const t of spec.terminals) {
        nodePotentials.set(nodeKey(c.id, t.id), new Set(getPots(c.id, t.id)));
      }
    }

    // Detect shorts
    warnings = [];
    shortCircuit = false;
    const seenRoots = new Set<string>();
    for (const [k, pots] of nodePotentials.entries()) {
      const r = uf.find(k);
      if (seenRoots.has(r)) continue;
      seenRoots.add(r);
      if (pots.has('AC_L') && pots.has('AC_N')) {
        shortCircuit = true;
        warnings.push({
          severity: 'error',
          code: 'SHORT_AC',
          message: '严重故障：检测到 AC220V 火线(L)与零线(N)直接短路！请立即检查进线与电源接线。',
          nodeKeys: [k],
        });
      }
      if (pots.has('DC24') && pots.has('DC0')) {
        shortCircuit = true;
        warnings.push({
          severity: 'error',
          code: 'SHORT_DC24',
          message: '严重故障：检测到 DC24V+ 与 0V 直接短路！请检查 24V 母线、按钮和线圈接线。',
          nodeKeys: [k],
        });
      }
    }

    return changed;
  };

  for (let pass = 0; pass < 6; pass++) {
    const changed = runPass();
    if (!changed) break;
  }

  // Update PLC & HMI live LED maps
  for (const c of project.components) {
    const spec = getPartSpec(c.model);
    if (!spec) continue;
    if (spec.category === 'plc' || spec.category === 'plc_io') {
      const leds: Record<string, boolean> = {
        RUN: plcPowered && plcIsRunning && !shortCircuit,
        ERROR: shortCircuit,
      };
      for (const [k, v] of Object.entries(plcInputs)) leds[k] = v;
      for (const [k, v] of Object.entries(plcOutputBits)) leds[k] = plcPowered && plcIsRunning && v;
      c.state.leds = leds;
    } else if (spec.category === 'door_hmi') {
      c.state.powered = plcPowered;
      const leds: Record<string, boolean> = {};
      for (const [k, v] of Object.entries(plcInputs)) leds[k] = v;
      for (const [k, v] of Object.entries(plcOutputBits)) leds[k] = plcPowered && plcIsRunning && v;
      c.state.leds = leds;
    }
  }

  // Compute dominant potential for every wire
  const wirePotentials = new Map<string, PotentialType>();
  for (const w of project.wires) {
    if (w.unplugged) {
      wirePotentials.set(w.id, 'FLOATING');
      continue;
    }
    const pots = nodePotentials.get(nodeKey(w.from.compId, w.from.termId));
    if (!pots || pots.size === 0) {
      wirePotentials.set(w.id, 'FLOATING');
    } else if (pots.has('AC_L')) {
      wirePotentials.set(w.id, 'AC_L');
    } else if (pots.has('DC24')) {
      wirePotentials.set(w.id, 'DC24');
    } else if (pots.has('AC_N')) {
      wirePotentials.set(w.id, 'AC_N');
    } else if (pots.has('DC0')) {
      wirePotentials.set(w.id, 'DC0');
    } else if (pots.has('PE')) {
      wirePotentials.set(w.id, 'PE');
    } else {
      wirePotentials.set(w.id, 'FLOATING');
    }
  }

  // Rule check: >2 wires on a single terminal
  const termWireCounts = new Map<string, string[]>();
  for (const w of activeWires) {
    const k1 = nodeKey(w.from.compId, w.from.termId);
    const k2 = nodeKey(w.to.compId, w.to.termId);
    if (!termWireCounts.has(k1)) termWireCounts.set(k1, []);
    if (!termWireCounts.has(k2)) termWireCounts.set(k2, []);
    termWireCounts.get(k1)!.push(w.id);
    termWireCounts.get(k2)!.push(w.id);
  }
  for (const [nk, wids] of termWireCounts.entries()) {
    if (wids.length > 2) {
      const [cid, tid] = nk.split('::');
      const comp = compsById.get(cid);
      // Terminal strip bus bars often take 3 jumper wires in compact demo; flag >3 on X1, >2 elsewhere
      const limit = comp?.tag.startsWith('X') ? 4 : 2;
      if (wids.length > limit) {
        warnings.push({
          severity: 'warn',
          code: 'MAX_WIRES',
          message: `工艺提醒：端子 ${comp?.tag ?? cid}:${tid} 接入了 ${wids.length} 根线（规范建议 ≤ ${limit} 根）。`,
          wireIds: wids,
          nodeKeys: [nk],
        });
      }
    }
  }

  return {
    nodePotentials,
    wirePotentials,
    warnings,
    shortCircuit,
    plcPowered,
    plcInputs,
    energizedTags,
  };
}

/**
 * Netlist-equivalence wiring checker ("校线检查" like EGCS 校线通过 X/Y!).
 * Uses Union-Find including terminal-strip passthroughs so daisy-chaining 24V/0V
 * in any valid order still passes!
 */
export function checkWiringAgainstReference(project: ProjectData): WiringCheckResult {
  const byId = new Map(project.components.map(c => [c.id, c]));

  const buildNetUF = (edges: Array<[string, string]>) => {
    const uf = new UnionFind();
    // Include terminal block passthroughs (e.g. X1:1A <-> X1:1B)
    for (const c of project.components) {
      const spec = getPartSpec(c.model);
      if (!spec?.poles) continue;
      for (const p of spec.poles) {
        if (p.kind === 'passthrough') {
          uf.union(tagNodeKey(c.tag, p.from), tagNodeKey(c.tag, p.to));
        }
      }
    }
    for (const [a, b] of edges) uf.union(a, b);
    return uf;
  };

  const activeUserWires = project.wires.filter(w => !w.unplugged);
  const userEdges: Array<[string, string]> = [];
  for (const w of activeUserWires) {
    const fc = byId.get(w.from.compId);
    const tc = byId.get(w.to.compId);
    if (fc && tc) {
      userEdges.push([tagNodeKey(fc.tag, w.from.termId), tagNodeKey(tc.tag, w.to.termId)]);
    }
  }
  const refEdges: Array<[string, string]> = project.referenceWires.map(r => [
    tagNodeKey(r.fromTag, r.fromTerm),
    tagNodeKey(r.toTag, r.toTerm),
  ]);

  const userUF = buildNetUF(userEdges);
  const refUF = buildNetUF(refEdges);

  const missing: ReferenceWire[] = [];
  let passedCount = 0;
  for (const r of project.referenceWires) {
    const a = tagNodeKey(r.fromTag, r.fromTerm);
    const b = tagNodeKey(r.toTag, r.toTerm);
    if (userUF.connected(a, b)) {
      passedCount++;
    } else {
      missing.push(r);
    }
  }

  const extra: Wire[] = [];
  for (const w of activeUserWires) {
    const fc = byId.get(w.from.compId);
    const tc = byId.get(w.to.compId);
    if (!fc || !tc) continue;
    const a = tagNodeKey(fc.tag, w.from.termId);
    const b = tagNodeKey(tc.tag, w.to.termId);
    if (!refUF.connected(a, b)) {
      extra.push(w);
    }
  }

  // Also run solver warnings
  const solve = solveCircuit(project, {}, false);
  const ruleWarnings = [...solve.warnings];

  const unpluggedCount = project.wires.filter(w => w.unplugged).length;
  if (unpluggedCount > 0) {
    ruleWarnings.push({
      severity: 'warn',
      code: 'UNPLUGGED',
      message: `当前有 ${unpluggedCount} 根导线处于“已拔出(故障注入)”状态。`,
    });
  }

  return {
    totalExpected: project.referenceWires.length,
    passedCount,
    missing,
    extra,
    ruleWarnings,
    allPassed: missing.length === 0 && extra.length === 0 && !solve.shortCircuit,
  };
}
