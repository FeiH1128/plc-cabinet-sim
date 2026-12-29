import { formatTimeMs, parseTimeLiteral } from './types';
import type {
  LadAccess,
  LadNetwork,
  LadNetworkSnapshot,
  LadPart,
  LadPartSnapshot,
  LadWire,
  ParsedBlock,
} from './types';
import { PlcMemory } from './memory';

export interface LadEvalContext {
  memory: PlcMemory;
  dtMs: number;
  blocks: Map<string, ParsedBlock>;
  locals?: Map<string, boolean | number>;
  instancePrefix?: string;
  callBlock?: (
    block: ParsedBlock,
    instanceName: string | undefined,
    args: Map<string, boolean | number>
  ) => Map<string, boolean | number>;
}

const OUTPUT_PIN_NAMES_BY_PART: Record<string, Set<string>> = {
  contact: new Set(['out']),
  pcontact: new Set(['out']),
  ncontact: new Set(['out']),
  not: new Set(['out']),
  o: new Set(['out']),
  coil: new Set(['out']),
  scoil: new Set(['out']),
  rcoil: new Set(['out']),
  pbox: new Set(['out']),
  nbox: new Set(['out']),
  r_trig: new Set(['q', 'out', 'eno']),
  f_trig: new Set(['q', 'out', 'eno']),
  sr: new Set(['q', 'out']),
  rs: new Set(['q', 'out']),
  ton: new Set(['q', 'et', 'eno']),
  tof: new Set(['q', 'et', 'eno']),
  tp: new Set(['q', 'et', 'eno']),
  ctu: new Set(['q', 'cv', 'eno']),
  ctd: new Set(['q', 'cv', 'eno']),
  ctud: new Set(['qu', 'qd', 'cv', 'eno']),
  move: new Set(['eno', 'out', 'out1', 'out2', 'out3', 'out4']),
  eq: new Set(['out']),
  ne: new Set(['out']),
  gt: new Set(['out']),
  lt: new Set(['out']),
  ge: new Set(['out']),
  le: new Set(['out']),
  cmp: new Set(['out']),
  add: new Set(['eno', 'out']),
  sub: new Set(['eno', 'out']),
  mul: new Set(['eno', 'out']),
  div: new Set(['eno', 'out']),
};

export function isOutputPin(part: LadPart, pinName: string): boolean {
  const lowerPin = pinName.toLowerCase();
  if (part.name === 'Call' && part.callInfo) {
    if (lowerPin === 'eno') return true;
    const p = part.callInfo.parameters.find((param) => param.name.toLowerCase() === lowerPin);
    return p ? p.section === 'Output' || p.section === 'Return' : false;
  }
  const set = OUTPUT_PIN_NAMES_BY_PART[part.name.toLowerCase()];
  if (set) return set.has(lowerPin);
  return lowerPin === 'out' || lowerPin === 'q' || lowerPin === 'eno';
}

function resolveAccessSymbol(acc: LadAccess, ctx: LadEvalContext): string {
  if (acc.components.length > 0) {
    const joined = acc.components.join('.');
    if (acc.scope === 'LocalVariable' && ctx.instancePrefix) {
      return `${ctx.instancePrefix}.${joined}`;
    }
    return joined;
  }
  return acc.address ?? acc.constantValue ?? '';
}

function readAccessValue(acc: LadAccess | undefined, ctx: LadEvalContext): boolean | number {
  if (!acc) return false;

  if (acc.scope === 'LiteralConstant' || acc.scope === 'TypedConstant' || acc.constantValue !== undefined) {
    const raw = (acc.constantValue ?? '').trim();
    if (!raw) return false;
    if (raw.toUpperCase() === 'TRUE') return true;
    if (raw.toUpperCase() === 'FALSE') return false;
    if (acc.constantType?.toUpperCase() === 'TIME' || /^t(ime)?#/i.test(raw)) {
      return parseTimeLiteral(raw) ?? 0;
    }
    const n = Number(raw.replace(/_/g, ''));
    return Number.isNaN(n) ? false : n;
  }

  if (acc.scope === 'LocalVariable' && acc.components.length === 1 && ctx.locals) {
    const key = acc.components[0].toLowerCase();
    if (ctx.locals.has(key)) return ctx.locals.get(key)!;
  }

  const sym = resolveAccessSymbol(acc, ctx);
  if (!sym) return false;
  return ctx.memory.readValue(sym);
}

function writeAccessValue(acc: LadAccess | undefined, val: boolean | number, ctx: LadEvalContext): void {
  if (!acc) return;
  if (acc.scope === 'LocalVariable' && acc.components.length === 1 && ctx.locals) {
    ctx.locals.set(acc.components[0].toLowerCase(), val);
    return;
  }
  const sym = resolveAccessSymbol(acc, ctx);
  if (!sym) return;
  ctx.memory.writeValue(sym, val);
}

function formatPinValue(val: boolean | number, isTime = false): string {
  if (typeof val === 'boolean') return val ? 'TRUE' : 'FALSE';
  if (isTime) return formatTimeMs(val);
  return Number.isInteger(val) ? String(val) : val.toFixed(2);
}

function topologicalOrder(net: LadNetwork): string[] {
  const inDegree = new Map<string, number>();
  const adj = new Map<string, Set<string>>();

  for (const uid of net.partOrder) {
    inDegree.set(uid, 0);
    adj.set(uid, new Set());
  }

  for (const wire of net.wires) {
    const sources: string[] = [];
    const sinks: string[] = [];
    for (const ep of wire.endpoints) {
      if (ep.kind !== 'NameCon') continue;
      const part = net.parts.get(ep.uid);
      if (!part) continue;
      if (isOutputPin(part, ep.name)) sources.push(ep.uid);
      else sinks.push(ep.uid);
    }
    for (const src of sources) {
      for (const dst of sinks) {
        if (src === dst) continue;
        const set = adj.get(src);
        if (set && !set.has(dst)) {
          set.add(dst);
          inDegree.set(dst, (inDegree.get(dst) ?? 0) + 1);
        }
      }
    }
  }

  const orderIdx = new Map<string, number>();
  net.partOrder.forEach((uid, i) => orderIdx.set(uid, i));

  const ready: string[] = [];
  for (const uid of net.partOrder) {
    if ((inDegree.get(uid) ?? 0) === 0) ready.push(uid);
  }

  const result: string[] = [];
  while (ready.length > 0) {
    // Keep XML document order among ready parts
    ready.sort((a, b) => (orderIdx.get(a) ?? 0) - (orderIdx.get(b) ?? 0));
    const u = ready.shift()!;
    result.push(u);
    for (const v of adj.get(u) ?? []) {
      const nextDeg = (inDegree.get(v) ?? 1) - 1;
      inDegree.set(v, nextDeg);
      if (nextDeg === 0) ready.push(v);
    }
  }

  // Append any remaining parts (e.g. if a cycle existed)
  if (result.length < net.partOrder.length) {
    const visited = new Set(result);
    for (const uid of net.partOrder) {
      if (!visited.has(uid)) result.push(uid);
    }
  }

  return result;
}

export function evaluateLadNetwork(net: LadNetwork, ctx: LadEvalContext): LadNetworkSnapshot {
  const wireEnergized = new Map<string, boolean>();
  const partStates = new Map<string, LadPartSnapshot>();

  // Index wires by (partUid, pinNameLower)
  const pinToWire = new Map<string, LadWire>();
  for (const wire of net.wires) {
    const hasPowerrail = wire.endpoints.some((e) => e.kind === 'Powerrail');
    wireEnergized.set(wire.uid, hasPowerrail);
    for (const ep of wire.endpoints) {
      if (ep.kind === 'NameCon') {
        pinToWire.set(`${ep.uid}::${ep.name.toLowerCase()}`, wire);
      }
    }
  }

  const getPinWire = (partUid: string, pinName: string): LadWire | undefined =>
    pinToWire.get(`${partUid}::${pinName.toLowerCase()}`);

  const getPinAccess = (partUid: string, pinName: string): LadAccess | undefined => {
    const w = getPinWire(partUid, pinName);
    if (!w) return undefined;
    const idCon = w.endpoints.find((e): e is { kind: 'IdentCon'; uid: string } => e.kind === 'IdentCon');
    return idCon ? net.accesses.get(idCon.uid) : undefined;
  };

  const isNegated = (part: LadPart, pinName: string): boolean =>
    part.negatedPins.some((p) => p.toLowerCase() === pinName.toLowerCase());

  const readPinPower = (part: LadPart, pinName: string, defaultWhenUnwired = false): boolean => {
    const w = getPinWire(part.uid, pinName);
    if (!w) return defaultWhenUnwired;
    const idCon = w.endpoints.find((e): e is { kind: 'IdentCon'; uid: string } => e.kind === 'IdentCon');
    let val: boolean;
    if (idCon) {
      val = Boolean(readAccessValue(net.accesses.get(idCon.uid), ctx));
    } else {
      val = wireEnergized.get(w.uid) ?? false;
    }
    return isNegated(part, pinName) ? !val : val;
  };

  const setPinPower = (partUid: string, pinName: string, power: boolean): void => {
    const w = getPinWire(partUid, pinName);
    if (!w) return;
    const prev = wireEnergized.get(w.uid) ?? false;
    wireEnergized.set(w.uid, prev || power);
  };

  const getOperandMeta = (acc: LadAccess | undefined): {
    symbol?: string;
    address?: string;
    comment?: string;
    forced?: boolean;
  } => {
    if (!acc) return {};
    if (acc.constantValue !== undefined) {
      return { symbol: acc.constantValue };
    }
    const sym = resolveAccessSymbol(acc, ctx);
    const tag = ctx.memory.getTagDefinition(sym);
    if (tag) {
      return {
        symbol: tag.name,
        address: tag.address,
        comment: tag.comment,
        forced: ctx.memory.isForced(tag.canonicalAddress) || undefined,
      };
    }
    return {
      symbol: sym,
      forced: ctx.memory.isForced(sym) || undefined,
    };
  };

  const evalOrder = topologicalOrder(net);

  for (const uid of evalOrder) {
    const part = net.parts.get(uid);
    if (!part) continue;
    const kind = part.name.toLowerCase();
    const pinValues: Record<string, string> = {};

    if (kind === 'contact') {
      const inPower = readPinPower(part, 'in', false);
      const acc = getPinAccess(uid, 'operand');
      const opVal = Boolean(readAccessValue(acc, ctx));
      const neg = isNegated(part, 'operand');
      const cond = neg ? !opVal : opVal;
      const outPower = inPower && cond;
      setPinPower(uid, 'out', outPower);
      const meta = getOperandMeta(acc);
      partStates.set(uid, {
        uid,
        inPower,
        outPower,
        operandValue: opVal,
        operandSymbol: meta.symbol,
        operandAddress: meta.address,
        operandComment: meta.comment,
        operandForced: meta.forced,
        negated: neg,
        pinValues,
      });
      continue;
    }

    if (kind === 'pcontact' || kind === 'ncontact') {
      const inPower = readPinPower(part, 'in', false);
      const acc = getPinAccess(uid, 'operand');
      const bitAcc = getPinAccess(uid, 'bit');
      const opVal = Boolean(readAccessValue(acc, ctx));
      let edgeOut: boolean;
      if (bitAcc) {
        const prev = Boolean(readAccessValue(bitAcc, ctx));
        writeAccessValue(bitAcc, opVal, ctx);
        edgeOut = kind === 'pcontact' ? opVal && !prev : !opVal && prev;
      } else {
        edgeOut = ctx.memory.updateEdge(
          `__lad_edge_n${net.index}_p${uid}`,
          kind === 'pcontact' ? 'R_TRIG' : 'F_TRIG',
          opVal
        );
      }
      const outPower = inPower && edgeOut;
      setPinPower(uid, 'out', outPower);
      const meta = getOperandMeta(acc);
      partStates.set(uid, {
        uid,
        inPower,
        outPower,
        operandValue: opVal,
        operandSymbol: meta.symbol,
        operandAddress: meta.address,
        operandComment: meta.comment,
        operandForced: meta.forced,
        pinValues,
      });
      continue;
    }

    if (kind === 'not') {
      const inPower = readPinPower(part, 'in', false);
      const outPower = !inPower;
      setPinPower(uid, 'out', outPower);
      partStates.set(uid, { uid, inPower, outPower, pinValues });
      continue;
    }

    if (kind === 'o') {
      const card = parseInt(part.templateValues['Card'] ?? '2', 10) || 2;
      let anyIn = false;
      for (let i = 1; i <= Math.max(card, 8); i++) {
        const w = getPinWire(uid, `in${i}`);
        if (!w) {
          if (i > card) break;
          continue;
        }
        if (readPinPower(part, `in${i}`, false)) anyIn = true;
      }
      setPinPower(uid, 'out', anyIn);
      partStates.set(uid, { uid, inPower: anyIn, outPower: anyIn, pinValues });
      continue;
    }

    if (kind === 'coil' || kind === 'scoil' || kind === 'rcoil') {
      const inPower = readPinPower(part, 'in', false);
      const acc = getPinAccess(uid, 'operand');
      const neg = isNegated(part, 'operand') || isNegated(part, 'out');
      if (kind === 'coil') {
        writeAccessValue(acc, neg ? !inPower : inPower, ctx);
      } else if (kind === 'scoil') {
        if (inPower) writeAccessValue(acc, true, ctx);
      } else if (kind === 'rcoil') {
        if (inPower) writeAccessValue(acc, false, ctx);
      }
      setPinPower(uid, 'out', inPower);
      const finalVal = Boolean(readAccessValue(acc, ctx));
      const meta = getOperandMeta(acc);
      partStates.set(uid, {
        uid,
        inPower,
        outPower: finalVal,
        operandValue: finalVal,
        operandSymbol: meta.symbol,
        operandAddress: meta.address,
        operandComment: meta.comment,
        operandForced: meta.forced,
        negated: neg,
        pinValues,
      });
      continue;
    }

    if (kind === 'pbox' || kind === 'nbox') {
      const inPower = readPinPower(part, 'in', false);
      const bitAcc = getPinAccess(uid, 'bit');
      let outPower: boolean;
      if (bitAcc) {
        const prev = Boolean(readAccessValue(bitAcc, ctx));
        writeAccessValue(bitAcc, inPower, ctx);
        outPower = kind === 'pbox' ? inPower && !prev : !inPower && prev;
      } else {
        outPower = ctx.memory.updateEdge(
          `__lad_box_n${net.index}_p${uid}`,
          kind === 'pbox' ? 'R_TRIG' : 'F_TRIG',
          inPower
        );
      }
      setPinPower(uid, 'out', outPower);
      partStates.set(uid, { uid, inPower, outPower, pinValues });
      continue;
    }

    if (kind === 'r_trig' || kind === 'f_trig') {
      const clk = readPinPower(part, 'clk', readPinPower(part, 'in', false));
      const inst = part.instanceComponents?.join('.') ?? `__lad_trig_n${net.index}_p${uid}`;
      const q = ctx.memory.updateEdge(inst, kind === 'r_trig' ? 'R_TRIG' : 'F_TRIG', clk);
      setPinPower(uid, 'q', q);
      setPinPower(uid, 'out', q);
      setPinPower(uid, 'eno', true);
      pinValues['CLK'] = formatPinValue(clk);
      pinValues['Q'] = formatPinValue(q);
      partStates.set(uid, { uid, inPower: clk, outPower: q, operandSymbol: inst, pinValues });
      continue;
    }

    if (kind === 'sr' || kind === 'rs') {
      const setSig = readPinPower(part, 's', readPinPower(part, 's1', false));
      const rstSig = readPinPower(part, 'r1', readPinPower(part, 'r', false));
      const acc = getPinAccess(uid, 'operand');
      const inst =
        (acc ? resolveAccessSymbol(acc, ctx) : undefined) ??
        part.instanceComponents?.join('.') ??
        `__lad_ff_n${net.index}_p${uid}`;
      const q = ctx.memory.updateFlipFlop(inst, kind === 'sr' ? 'SR' : 'RS', setSig, rstSig);
      if (acc) writeAccessValue(acc, q, ctx);
      setPinPower(uid, 'q', q);
      setPinPower(uid, 'out', q);
      const meta = getOperandMeta(acc);
      pinValues['S'] = formatPinValue(setSig);
      pinValues['R'] = formatPinValue(rstSig);
      pinValues['Q'] = formatPinValue(q);
      partStates.set(uid, {
        uid,
        inPower: setSig || rstSig,
        outPower: q,
        operandValue: q,
        operandSymbol: meta.symbol ?? inst,
        operandAddress: meta.address,
        operandComment: meta.comment,
        pinValues,
      });
      continue;
    }

    if (kind === 'ton' || kind === 'tof' || kind === 'tp') {
      const timerType = kind.toUpperCase() as 'TON' | 'TOF' | 'TP';
      const inPower = readPinPower(part, 'in', false);
      const ptAcc = getPinAccess(uid, 'pt');
      const ptMs = Number(readAccessValue(ptAcc, ctx)) || 0;
      const inst = part.instanceComponents?.join('.') ?? `__lad_tmr_n${net.index}_p${uid}`;
      const tState = ctx.memory.updateTimer(inst, timerType, inPower, ptMs, ctx.dtMs);
      const etAcc = getPinAccess(uid, 'et');
      if (etAcc) writeAccessValue(etAcc, tState.ET, ctx);

      setPinPower(uid, 'q', tState.Q);
      setPinPower(uid, 'eno', true);

      pinValues['IN'] = formatPinValue(inPower);
      pinValues['PT'] = formatPinValue(tState.PT, true);
      pinValues['Q'] = formatPinValue(tState.Q);
      pinValues['ET'] = formatPinValue(tState.ET, true);

      partStates.set(uid, {
        uid,
        inPower,
        outPower: tState.Q,
        operandSymbol: inst,
        timerType,
        timerIn: inPower,
        timerQ: tState.Q,
        timerEtMs: tState.ET,
        timerPtMs: tState.PT,
        timerRunning: tState.running,
        pinValues,
      });
      continue;
    }

    if (kind === 'ctu' || kind === 'ctd' || kind === 'ctud') {
      const cType = kind.toUpperCase() as 'CTU' | 'CTD' | 'CTUD';
      const cu = readPinPower(part, 'cu', false);
      const cd = readPinPower(part, 'cd', false);
      const r = readPinPower(part, 'r', false);
      const ld = readPinPower(part, 'ld', false);
      const pvAcc = getPinAccess(uid, 'pv');
      const pv = Number(readAccessValue(pvAcc, ctx)) || 0;
      const inst = part.instanceComponents?.join('.') ?? `__lad_cnt_n${net.index}_p${uid}`;
      const cState = ctx.memory.updateCounter(inst, cType, { CU: cu, CD: cd, R: r, LD: ld, PV: pv });
      const cvAcc = getPinAccess(uid, 'cv');
      if (cvAcc) writeAccessValue(cvAcc, cState.CV, ctx);

      setPinPower(uid, 'q', cState.Q);
      setPinPower(uid, 'qu', cState.QU);
      setPinPower(uid, 'qd', cState.QD);
      setPinPower(uid, 'eno', true);

      pinValues['PV'] = String(cState.PV);
      pinValues['CV'] = String(cState.CV);
      pinValues['Q'] = formatPinValue(cState.Q);

      partStates.set(uid, {
        uid,
        inPower: cu || cd,
        outPower: cState.Q,
        operandSymbol: inst,
        counterCv: cState.CV,
        counterPv: cState.PV,
        counterQ: cState.Q,
        pinValues,
      });
      continue;
    }

    if (kind === 'move') {
      const en = readPinPower(part, 'en', true);
      const inAcc = getPinAccess(uid, 'in');
      const inVal = readAccessValue(inAcc, ctx);
      if (en) {
        for (const outPin of ['out1', 'out2', 'out3', 'out4', 'out']) {
          const outAcc = getPinAccess(uid, outPin);
          if (outAcc) writeAccessValue(outAcc, inVal, ctx);
        }
      }
      setPinPower(uid, 'eno', en);
      pinValues['IN'] = formatPinValue(inVal);
      partStates.set(uid, { uid, inPower: en, outPower: en, pinValues });
      continue;
    }

    if (kind === 'eq' || kind === 'ne' || kind === 'gt' || kind === 'lt' || kind === 'ge' || kind === 'le' || kind === 'cmp') {
      const pre = readPinPower(part, 'pre', readPinPower(part, 'en', true));
      const in1 = Number(readAccessValue(getPinAccess(uid, 'in1'), ctx));
      const in2 = Number(readAccessValue(getPinAccess(uid, 'in2'), ctx));
      const cmpKind = (part.templateValues['Comparison'] ?? kind).toLowerCase();
      let ok = false;
      if (cmpKind === 'eq' || cmpKind === '==') ok = in1 === in2;
      else if (cmpKind === 'ne' || cmpKind === '<>') ok = in1 !== in2;
      else if (cmpKind === 'gt' || cmpKind === '>') ok = in1 > in2;
      else if (cmpKind === 'lt' || cmpKind === '<') ok = in1 < in2;
      else if (cmpKind === 'ge' || cmpKind === '>=') ok = in1 >= in2;
      else if (cmpKind === 'le' || cmpKind === '<=') ok = in1 <= in2;
      const outPower = pre && ok;
      setPinPower(uid, 'out', outPower);
      pinValues['IN1'] = formatPinValue(in1);
      pinValues['IN2'] = formatPinValue(in2);
      partStates.set(uid, { uid, inPower: pre, outPower, pinValues });
      continue;
    }

    if (kind === 'add' || kind === 'sub' || kind === 'mul' || kind === 'div') {
      const en = readPinPower(part, 'en', true);
      const in1 = Number(readAccessValue(getPinAccess(uid, 'in1'), ctx));
      const in2 = Number(readAccessValue(getPinAccess(uid, 'in2'), ctx));
      let result = 0;
      let eno = en;
      if (en) {
        if (kind === 'add') result = in1 + in2;
        else if (kind === 'sub') result = in1 - in2;
        else if (kind === 'mul') result = in1 * in2;
        else if (kind === 'div') {
          if (in2 === 0) eno = false;
          else result = in1 / in2;
        }
        if (eno) {
          const outAcc = getPinAccess(uid, 'out');
          if (outAcc) writeAccessValue(outAcc, result, ctx);
        }
      }
      setPinPower(uid, 'eno', eno);
      pinValues['IN1'] = formatPinValue(in1);
      pinValues['IN2'] = formatPinValue(in2);
      pinValues['OUT'] = formatPinValue(result);
      partStates.set(uid, { uid, inPower: en, outPower: eno, pinValues });
      continue;
    }

    if (kind === 'call' && part.callInfo) {
      const en = readPinPower(part, 'en', true);
      let eno = en;
      if (en && ctx.callBlock) {
        const target = ctx.blocks.get(part.callInfo.name.toLowerCase());
        if (target) {
          const argMap = new Map<string, boolean | number>();
          for (const p of part.callInfo.parameters) {
            if (p.section === 'Input' || p.section === 'InOut') {
              const acc = getPinAccess(uid, p.name);
              const val = acc ? readAccessValue(acc, ctx) : readPinPower(part, p.name, false);
              argMap.set(p.name, val);
              pinValues[p.name] = formatPinValue(val);
            }
          }
          const instName = part.callInfo.instanceComponents?.join('.');
          const outputs = ctx.callBlock(target, instName, argMap);
          for (const p of part.callInfo.parameters) {
            if (p.section === 'Output' || p.section === 'InOut' || p.section === 'Return') {
              const outVal = outputs.get(p.name);
              if (outVal !== undefined) {
                const outAcc = getPinAccess(uid, p.name);
                if (outAcc) writeAccessValue(outAcc, outVal, ctx);
                else setPinPower(uid, p.name, Boolean(outVal));
                pinValues[p.name] = formatPinValue(outVal);
              }
            }
          }
        }
      }
      setPinPower(uid, 'eno', eno);
      partStates.set(uid, {
        uid,
        inPower: en,
        outPower: eno,
        operandSymbol: part.callInfo.name,
        pinValues,
      });
      continue;
    }

    // Fallback passthrough for unknown part types
    const inPower = readPinPower(part, 'in', readPinPower(part, 'en', false));
    setPinPower(uid, 'out', inPower);
    setPinPower(uid, 'eno', inPower);
    partStates.set(uid, { uid, inPower, outPower: inPower, pinValues });
  }

  return {
    networkIndex: net.index,
    wireEnergized,
    partStates,
  };
}
