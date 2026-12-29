import { formatTimeMs } from './types';
import type {
  LadAccess,
  LadNetwork,
  LadNetworkSnapshot,
  LadPart,
  LadPartSnapshot,
  ParsedBlock,
} from './types';
import { isOutputPin } from './ladEval';
import type { PlcRuntime } from './runtime';

const STYLE_ID = 'plc-lad-monitor-styles';
const SVG_NS = 'http://www.w3.org/2000/svg';

function ensureStyles(): void {
  if (typeof document === 'undefined') return;
  if (document.getElementById(STYLE_ID)) return;

  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    .plc-mon-root {
      position: relative;
      background: #0d1520;
      color: #cbd5e1;
      font-family: ui-monospace, 'Cascadia Code', 'JetBrains Mono', Consolas, monospace;
      font-size: 12px;
      height: 100%;
      overflow-y: auto;
      overflow-x: auto;
      padding: 10px;
      box-sizing: border-box;
      user-select: text;
    }
    .plc-mon-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 6px 10px;
      margin-bottom: 10px;
      background: #111c2c;
      border: 1px solid #1e293b;
      border-radius: 6px;
    }
    .plc-mon-title {
      font-weight: 600;
      color: #f1f5f9;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .plc-mon-badge {
      font-size: 10px;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 4px;
      background: #1e293b;
      color: #38bdf8;
      letter-spacing: 0.04em;
    }
    .plc-mon-status {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      color: #94a3b8;
    }
    .plc-mon-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #475569;
      transition: background 0.15s ease, box-shadow 0.15s ease;
    }
    .plc-mon-dot.run {
      background: #10d9a0;
      box-shadow: 0 0 8px rgba(16, 217, 160, 0.85);
    }
    .plc-net-card {
      background: #101a28;
      border: 1px solid #1e293b;
      border-radius: 6px;
      margin-bottom: 10px;
      overflow: hidden;
    }
    .plc-net-head {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      background: #142234;
      border-bottom: 1px solid #1e293b;
      font-size: 12px;
    }
    .plc-net-num {
      color: #38bdf8;
      font-weight: 700;
      white-space: nowrap;
    }
    .plc-net-title {
      color: #e2e8f0;
      font-weight: 500;
      font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    }
    .plc-net-body {
      padding: 6px 8px;
      overflow-x: auto;
    }
    .plc-lad-svg {
      display: block;
      width: 100%;
      height: auto;
    }
    .plc-rail {
      stroke: #475569;
      stroke-width: 3.5;
      stroke-linecap: round;
      transition: stroke 0.1s ease;
    }
    .plc-rail.energized {
      stroke: #10d9a0;
      filter: drop-shadow(0 0 4px rgba(16, 217, 160, 0.7));
    }
    .plc-wire {
      fill: none;
      stroke: #475569;
      stroke-width: 2.2;
      stroke-linecap: round;
      stroke-linejoin: round;
      transition: stroke 0.1s ease;
    }
    .plc-wire.energized {
      stroke: #10d9a0;
      stroke-width: 2.6;
      filter: drop-shadow(0 0 4px rgba(16, 217, 160, 0.65));
    }
    .plc-part {
      cursor: pointer;
    }
    .plc-part-glyph {
      fill: none;
      stroke: #64748b;
      stroke-width: 2.3;
      stroke-linecap: round;
      stroke-linejoin: round;
      transition: stroke 0.1s ease;
    }
    .plc-part.energized .plc-part-glyph {
      stroke: #10d9a0;
      filter: drop-shadow(0 0 4px rgba(16, 217, 160, 0.7));
    }
    .plc-part-lead-in, .plc-part-lead-out {
      fill: none;
      stroke: #475569;
      stroke-width: 2.2;
    }
    .plc-part.in-on .plc-part-lead-in {
      stroke: #10d9a0;
      stroke-width: 2.6;
    }
    .plc-part.out-on .plc-part-lead-out {
      stroke: #10d9a0;
      stroke-width: 2.6;
    }
    .plc-part-sym {
      fill: #cbd5e1;
      font-size: 11px;
      font-weight: 600;
      text-anchor: middle;
    }
    .plc-part.energized .plc-part-sym {
      fill: #10d9a0;
    }
    .plc-part-addr {
      fill: #64748b;
      font-size: 9.5px;
      text-anchor: middle;
    }
    .plc-part-cmt {
      fill: #94a3b8;
      font-size: 9.5px;
      text-anchor: middle;
      font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    }
    .plc-part-char {
      fill: #cbd5e1;
      font-size: 11px;
      font-weight: 700;
      text-anchor: middle;
      dominant-baseline: central;
    }
    .plc-part.energized .plc-part-char {
      fill: #10d9a0;
    }
    .plc-force-badge {
      fill: #f59e0b;
      font-size: 9px;
      font-weight: 700;
      text-anchor: middle;
    }
    .plc-box-rect {
      fill: #0f1d2e;
      stroke: #334155;
      stroke-width: 1.8;
      transition: stroke 0.12s ease;
    }
    .plc-part.timing .plc-box-rect {
      stroke: #f59e0b;
      filter: drop-shadow(0 0 5px rgba(245, 158, 11, 0.45));
    }
    .plc-part.energized .plc-box-rect {
      stroke: #10d9a0;
      filter: drop-shadow(0 0 5px rgba(16, 217, 160, 0.55));
    }
    .plc-box-hdr {
      fill: #16283f;
    }
    .plc-part.timing .plc-box-hdr {
      fill: #2d2110;
    }
    .plc-part.energized .plc-box-hdr {
      fill: #0d2c28;
    }
    .plc-box-title {
      fill: #e2e8f0;
      font-size: 11px;
      font-weight: 700;
      text-anchor: middle;
    }
    .plc-pin-lbl {
      fill: #94a3b8;
      font-size: 9.5px;
    }
    .plc-pin-val {
      fill: #cbd5e1;
      font-size: 9.5px;
      font-weight: 600;
    }
    .plc-timer-bg {
      fill: #1e293b;
    }
    .plc-timer-fill {
      fill: #f59e0b;
      transition: width 0.06s linear;
    }
    .plc-part.energized .plc-timer-fill {
      fill: #10d9a0;
    }
    .plc-timer-txt {
      fill: #f8fafc;
      font-size: 9.5px;
      font-weight: 600;
      text-anchor: middle;
    }
    .plc-tooltip {
      position: fixed;
      z-index: 9999;
      pointer-events: none;
      background: rgba(11, 18, 30, 0.96);
      border: 1px solid #334155;
      border-radius: 6px;
      padding: 6px 9px;
      color: #e2e8f0;
      font-size: 11px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
      max-width: 260px;
      display: none;
    }
    /* SCL Monitor */
    .plc-scl-wrap {
      background: #0b1320;
      border: 1px solid #1e293b;
      border-radius: 6px;
      overflow: hidden;
    }
    .plc-scl-row {
      display: grid;
      grid-template-columns: 38px minmax(260px, 1fr) auto;
      align-items: baseline;
      border-bottom: 1px solid rgba(30, 41, 59, 0.45);
      line-height: 1.65;
      padding: 1px 8px 1px 0;
    }
    .plc-scl-row:hover {
      background: rgba(30, 41, 59, 0.45);
    }
    .plc-scl-ln {
      color: #475569;
      text-align: right;
      padding-right: 10px;
      user-select: none;
      font-size: 11px;
    }
    .plc-scl-code {
      white-space: pre;
      font-size: 12px;
      color: #e2e8f0;
    }
    .plc-scl-watch {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 4px;
      padding-left: 12px;
    }
    .plc-watch-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 0 6px;
      border-radius: 4px;
      font-size: 10.5px;
      background: #172234;
      border: 1px solid #263449;
      color: #94a3b8;
      white-space: nowrap;
    }
    .plc-watch-pill.val-true {
      background: rgba(16, 217, 160, 0.14);
      border-color: rgba(16, 217, 160, 0.55);
      color: #10d9a0;
    }
    .plc-watch-pill.val-timing {
      background: rgba(245, 158, 11, 0.15);
      border-color: rgba(245, 158, 11, 0.6);
      color: #fbbf24;
    }
    .plc-watch-pill.val-num {
      background: rgba(56, 189, 248, 0.12);
      border-color: rgba(56, 189, 248, 0.45);
      color: #38bdf8;
    }
    .scl-kw { color: #38bdf8; font-weight: 600; }
    .scl-type { color: #c084fc; }
    .scl-cmt { color: #64748b; font-style: italic; }
    .scl-tag { color: #e2e8f0; }
    .scl-time { color: #fbbf24; }
    .scl-num { color: #fb923c; }
    .scl-bool { color: #10d9a0; font-weight: 600; }
    .plc-empty {
      padding: 24px;
      text-align: center;
      color: #64748b;
    }
  `;
  document.head.appendChild(style);
}

function svgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs?: Record<string, string | number>
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
  }
  return el;
}

function isBoxPart(part: LadPart): boolean {
  const k = part.name.toLowerCase();
  return (
    k === 'ton' ||
    k === 'tof' ||
    k === 'tp' ||
    k === 'ctu' ||
    k === 'ctd' ||
    k === 'ctud' ||
    k === 'move' ||
    k === 'add' ||
    k === 'sub' ||
    k === 'mul' ||
    k === 'div' ||
    k === 'eq' ||
    k === 'ne' ||
    k === 'gt' ||
    k === 'lt' ||
    k === 'ge' ||
    k === 'le' ||
    k === 'cmp' ||
    k === 'sr' ||
    k === 'rs' ||
    k === 'r_trig' ||
    k === 'f_trig' ||
    k === 'call'
  );
}

function isCoilPart(part: LadPart): boolean {
  const k = part.name.toLowerCase();
  return k === 'coil' || k === 'scoil' || k === 'rcoil';
}

function isMergePart(part: LadPart): boolean {
  return part.name.toLowerCase() === 'o';
}

interface PartLayout {
  uid: string;
  part: LadPart;
  rungIdx: number;
  col: number;
  row: number;
  cx: number;
  cy: number;
  leftX: number;
  rightX: number;
  width: number;
  height: number;
}

interface NetworkLayout {
  width: number;
  height: number;
  railTop: number;
  railBottom: number;
  parts: Map<string, PartLayout>;
  rungYOffsets: number[];
}

function layoutLadNetwork(net: LadNetwork): NetworkLayout {
  // Build undirected adjacency among parts (excluding Powerrail so separate branches become separate sub-rungs)
  const undir = new Map<string, Set<string>>();
  const preds = new Map<string, Set<string>>();
  const succs = new Map<string, Set<string>>();
  const fromPowerrail = new Set<string>();

  for (const uid of net.partOrder) {
    undir.set(uid, new Set());
    preds.set(uid, new Set());
    succs.set(uid, new Set());
  }

  for (const wire of net.wires) {
    const hasRail = wire.endpoints.some((e) => e.kind === 'Powerrail');
    const sources: string[] = [];
    const sinks: string[] = [];
    for (const ep of wire.endpoints) {
      if (ep.kind !== 'NameCon') continue;
      const p = net.parts.get(ep.uid);
      if (!p) continue;
      if (isOutputPin(p, ep.name)) sources.push(ep.uid);
      else sinks.push(ep.uid);
    }
    if (hasRail) {
      // Sinks on the same Powerrail wire belong to the same sub-rung if they later merge, or stay grouped
      for (const s of sinks) fromPowerrail.add(s);
    }
    for (const src of sources) {
      for (const dst of sinks) {
        if (src === dst) continue;
        preds.get(dst)?.add(src);
        succs.get(src)?.add(dst);
        undir.get(src)?.add(dst);
        undir.get(dst)?.add(src);
      }
    }
  }

  // Connected components = sub-rungs
  const visited = new Set<string>();
  const components: string[][] = [];
  for (const uid of net.partOrder) {
    if (visited.has(uid)) continue;
    const comp: string[] = [];
    const queue = [uid];
    visited.add(uid);
    while (queue.length > 0) {
      const u = queue.shift()!;
      comp.push(u);
      for (const v of undir.get(u) ?? []) {
        if (!visited.has(v)) {
          visited.add(v);
          queue.push(v);
        }
      }
    }
    // Preserve XML order
    comp.sort((a, b) => net.partOrder.indexOf(a) - net.partOrder.indexOf(b));
    components.push(comp);
  }

  const layouts = new Map<string, PartLayout>();
  const railX = 18;
  const startX = 44;
  let globalMaxCol = 0;

  // First pass: assign (col, row) within each component
  const compMeta: Array<{
    comp: string[];
    cols: Map<string, number>;
    rows: Map<string, number>;
    maxCol: number;
    maxRow: number;
    rowHeights: number[];
  }> = [];

  for (const comp of components) {
    const cols = new Map<string, number>();
    const rows = new Map<string, number>();

    // Compute topological column
    let changed = true;
    for (const u of comp) cols.set(u, 0);
    let guard = 0;
    while (changed && guard++ < 64) {
      changed = false;
      for (const u of comp) {
        let c = 0;
        for (const p of preds.get(u) ?? []) {
          c = Math.max(c, (cols.get(p) ?? 0) + 1);
        }
        if (c > (cols.get(u) ?? 0)) {
          cols.set(u, c);
          changed = true;
        }
      }
    }

    // Assign rows: group by column, place parallel branches in successive rows
    const byCol = new Map<number, string[]>();
    let maxCol = 0;
    for (const u of comp) {
      const c = cols.get(u) ?? 0;
      maxCol = Math.max(maxCol, c);
      const arr = byCol.get(c) ?? [];
      arr.push(u);
      byCol.set(c, arr);
    }

    let maxRow = 0;
    for (let c = 0; c <= maxCol; c++) {
      const list = byCol.get(c) ?? [];
      const usedRows = new Set<number>();
      for (const u of list) {
        const ps = Array.from(preds.get(u) ?? []);
        let desiredRow = 0;
        if (ps.length > 0) {
          desiredRow = Math.min(...ps.map((p) => rows.get(p) ?? 0));
        }
        while (usedRows.has(desiredRow)) desiredRow++;
        usedRows.add(desiredRow);
        rows.set(u, desiredRow);
        maxRow = Math.max(maxRow, desiredRow);
      }
    }

    const rowHeights: number[] = [];
    for (let r = 0; r <= maxRow; r++) {
      let rh = 86;
      for (const u of comp) {
        if (rows.get(u) === r) {
          const part = net.parts.get(u);
          if (part && isBoxPart(part)) rh = Math.max(rh, 118);
        }
      }
      rowHeights.push(rh);
    }

    globalMaxCol = Math.max(globalMaxCol, maxCol);
    compMeta.push({ comp, cols, rows, maxCol, maxRow, rowHeights });
  }

  // Right-align terminal coils across the network
  for (const cm of compMeta) {
    for (const u of cm.comp) {
      const part = net.parts.get(u);
      if (part && isCoilPart(part) && (succs.get(u)?.size ?? 0) === 0) {
        cm.cols.set(u, globalMaxCol);
      }
    }
  }

  // Determine column widths across the network
  const colWidths: number[] = [];
  for (let c = 0; c <= globalMaxCol; c++) {
    let w = 132;
    let allMerge = true;
    let hasPart = false;
    for (const cm of compMeta) {
      for (const u of cm.comp) {
        if (cm.cols.get(u) === c) {
          hasPart = true;
          const part = net.parts.get(u)!;
          if (!isMergePart(part)) allMerge = false;
          if (isBoxPart(part)) w = Math.max(w, 174);
        }
      }
    }
    colWidths.push(hasPart && allMerge ? 24 : w);
  }

  const colLeftX: number[] = [];
  let cursorX = startX;
  for (let c = 0; c <= globalMaxCol; c++) {
    colLeftX.push(cursorX);
    cursorX += colWidths[c];
  }
  const totalWidth = Math.max(520, cursorX + 20);

  // Assign pixel coordinates per sub-rung
  let cursorY = 16;
  const rungYOffsets: number[] = [];
  let railTop = 44;
  let railBottom = 44;
  let firstYSet = false;

  compMeta.forEach((cm, rungIdx) => {
    rungYOffsets.push(cursorY);
    const rowYCenters: number[] = [];
    let ry = cursorY;
    for (let r = 0; r <= cm.maxRow; r++) {
      rowYCenters.push(ry + cm.rowHeights[r] * 0.46);
      ry += cm.rowHeights[r];
    }

    for (const u of cm.comp) {
      const part = net.parts.get(u)!;
      const c = cm.cols.get(u) ?? 0;
      const r = cm.rows.get(u) ?? 0;
      const cw = colWidths[c];
      const cx = colLeftX[c] + cw / 2;
      const cy = rowYCenters[r];
      const isBox = isBoxPart(part);
      const isO = isMergePart(part);
      const halfW = isO ? 0 : isBox ? 70 : 48;
      const h = isBox ? 86 : 44;

      if (!firstYSet) {
        railTop = cy;
        firstYSet = true;
      }
      railBottom = Math.max(railBottom, cy);

      layouts.set(u, {
        uid: u,
        part,
        rungIdx,
        col: c,
        row: r,
        cx,
        cy,
        leftX: cx - halfW,
        rightX: cx + halfW,
        width: halfW * 2,
        height: h,
      });
    }

    cursorY = ry + 10;
  });

  // Ensure rail spans nicely
  if (!firstYSet) {
    railTop = 24;
    railBottom = 64;
  } else {
    railTop = Math.max(12, railTop - 16);
    railBottom = railBottom + 16;
  }

  return {
    width: totalWidth,
    height: Math.max(88, cursorY + 4),
    railTop,
    railBottom,
    parts: layouts,
    rungYOffsets,
  };
}

function getOperandAccessForPart(net: LadNetwork, partUid: string, pinName = 'operand'): LadAccess | undefined {
  for (const w of net.wires) {
    const hasPin = w.endpoints.some(
      (e) => e.kind === 'NameCon' && e.uid === partUid && e.name.toLowerCase() === pinName.toLowerCase()
    );
    if (!hasPin) continue;
    const idCon = w.endpoints.find((e): e is { kind: 'IdentCon'; uid: string } => e.kind === 'IdentCon');
    if (idCon) return net.accesses.get(idCon.uid);
  }
  return undefined;
}

function truncate(s: string, maxLen: number): string {
  return s.length > maxLen ? `${s.slice(0, maxLen - 1)}…` : s;
}

interface RenderedNetworkHandles {
  networkIndex: number;
  railEl: SVGLineElement;
  wireEls: Map<string, SVGPathElement[]>;
  partEls: Map<
    string,
    {
      group: SVGGElement;
      part: LadPart;
      timerFill?: SVGRectElement;
      timerText?: SVGTextElement;
      pinValEls: Map<string, SVGTextElement>;
      forceEl?: SVGTextElement;
    }
  >;
}

function renderLadNetworkCard(
  net: LadNetwork,
  blockName: string,
  plc: PlcRuntime,
  tooltipEl: HTMLDivElement
): { card: HTMLDivElement; handles: RenderedNetworkHandles } {
  const card = document.createElement('div');
  card.className = 'plc-net-card';

  const head = document.createElement('div');
  head.className = 'plc-net-head';
  const numSpan = document.createElement('span');
  numSpan.className = 'plc-net-num';
  numSpan.textContent = `NW ${net.index}`;
  const titleSpan = document.createElement('span');
  titleSpan.className = 'plc-net-title';
  titleSpan.textContent = net.title || `Network ${net.index}`;
  head.appendChild(numSpan);
  head.appendChild(titleSpan);
  card.appendChild(head);

  const body = document.createElement('div');
  body.className = 'plc-net-body';

  const layout = layoutLadNetwork(net);
  const svg = svgEl('svg', {
    class: 'plc-lad-svg',
    width: layout.width,
    height: layout.height,
    viewBox: `0 0 ${layout.width} ${layout.height}`,
  });

  // Left Powerrail
  const railX = 18;
  const railEl = svgEl('line', {
    class: 'plc-rail',
    x1: railX,
    y1: layout.railTop,
    x2: railX,
    y2: layout.railBottom,
  });
  svg.appendChild(railEl);

  const wireLayer = svgEl('g');
  const partLayer = svgEl('g');
  svg.appendChild(wireLayer);
  svg.appendChild(partLayer);

  const wireEls = new Map<string, SVGPathElement[]>();
  const addWirePath = (wireUid: string, d: string): void => {
    const p = svgEl('path', { class: 'plc-wire', d, 'data-wire-uid': wireUid });
    wireLayer.appendChild(p);
    const arr = wireEls.get(wireUid) ?? [];
    arr.push(p);
    wireEls.set(wireUid, arr);
  };

  // Draw wires
  for (const wire of net.wires) {
    // Skip pure IdentCon data wires
    const hasIdent = wire.endpoints.some((e) => e.kind === 'IdentCon');
    const hasRail = wire.endpoints.some((e) => e.kind === 'Powerrail');
    const nameCons = wire.endpoints.filter(
      (e): e is { kind: 'NameCon'; uid: string; name: string } => e.kind === 'NameCon'
    );
    if (hasIdent && !hasRail && nameCons.length <= 1) continue;

    const sources: Array<{ uid: string; x: number; y: number }> = [];
    const sinks: Array<{ uid: string; x: number; y: number; pin: string }> = [];

    for (const nc of nameCons) {
      const pl = layout.parts.get(nc.uid);
      if (!pl) continue;
      const isOut = isOutputPin(pl.part, nc.name);
      if (isOut) {
        sources.push({ uid: nc.uid, x: pl.rightX, y: pl.cy });
      } else {
        let pinY = pl.cy;
        if (isBoxPart(pl.part)) {
          const lp = nc.name.toLowerCase();
          if (lp === 'in' || lp === 'en' || lp === 'pre' || lp === 'cu' || lp === 's' || lp === 'clk') {
            pinY = pl.cy - 14;
          } else if (lp === 'r' || lp === 'r1' || lp === 'cd' || lp === 's1') {
            pinY = pl.cy + 10;
          }
        }
        sinks.push({ uid: nc.uid, x: pl.leftX, y: pinY, pin: nc.name });
      }
    }

    if (hasRail) {
      for (const dst of sinks) {
        addWirePath(wire.uid, `M ${railX} ${dst.y} L ${dst.x} ${dst.y}`);
      }
      continue;
    }

    if (sources.length === 0 || sinks.length === 0) continue;

    for (const src of sources) {
      const srcLayout = layout.parts.get(src.uid);
      const srcY = srcLayout && isBoxPart(srcLayout.part) ? srcLayout.cy - 14 : src.y;

      if (sinks.length === 1) {
        const dst = sinks[0];
        const dstLayout = layout.parts.get(dst.uid);
        if (dstLayout && isMergePart(dstLayout.part)) {
          // Horizontal to merge bus, then vertical to merge center Y
          addWirePath(wire.uid, `M ${src.x} ${srcY} L ${dstLayout.cx} ${srcY} L ${dstLayout.cx} ${dstLayout.cy}`);
        } else if (Math.abs(srcY - dst.y) < 1) {
          addWirePath(wire.uid, `M ${src.x} ${srcY} L ${dst.x} ${dst.y}`);
        } else {
          const midX = src.x + Math.min(20, (dst.x - src.x) / 2);
          addWirePath(wire.uid, `M ${src.x} ${srcY} L ${midX} ${srcY} L ${midX} ${dst.y} L ${dst.x} ${dst.y}`);
        }
      } else {
        // Fan-out to multiple sinks (e.g. parallel RCoils)
        const minDstX = Math.min(...sinks.map((s) => s.x));
        const busX = src.x + Math.max(14, (minDstX - src.x) * 0.45);
        const ys = [srcY, ...sinks.map((s) => s.y)];
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys);
        let d = `M ${src.x} ${srcY} L ${busX} ${srcY} M ${busX} ${minY} L ${busX} ${maxY}`;
        for (const dst of sinks) {
          d += ` M ${busX} ${dst.y} L ${dst.x} ${dst.y}`;
        }
        addWirePath(wire.uid, d);
      }
    }
  }

  // Draw parts
  const partEls: RenderedNetworkHandles['partEls'] = new Map();
  const mem = plc.getMemory();

  for (const pl of layout.parts.values()) {
    const part = pl.part;
    if (isMergePart(part)) continue;

    const kind = part.name.toLowerCase();
    const g = svgEl('g', { class: 'plc-part', 'data-part-uid': part.uid });
    const pinValEls = new Map<string, SVGTextElement>();
    let timerFill: SVGRectElement | undefined;
    let timerText: SVGTextElement | undefined;
    let forceEl: SVGTextElement | undefined;

    const opAcc = getOperandAccessForPart(net, part.uid, 'operand');
    const rawSym = opAcc?.components.join('.') ?? part.instanceComponents?.join('.') ?? part.callInfo?.name ?? '';
    const tagDef = rawSym ? mem.getTagDefinition(rawSym) : undefined;
    const symLabel = tagDef?.name ?? rawSym;
    const addrLabel = tagDef?.address ?? '';
    const cmtLabel = tagDef?.comment ?? '';

    if (kind === 'contact' || kind === 'pcontact' || kind === 'ncontact') {
      const neg = part.negatedPins.some((p) => p.toLowerCase() === 'operand');
      const gap = 8;
      // Lead-in and lead-out
      g.appendChild(svgEl('line', { class: 'plc-part-lead-in', x1: pl.leftX, y1: pl.cy, x2: pl.cx - gap, y2: pl.cy }));
      g.appendChild(svgEl('line', { class: 'plc-part-lead-out', x1: pl.cx + gap, y1: pl.cy, x2: pl.rightX, y2: pl.cy }));
      // Contact vertical plates
      g.appendChild(
        svgEl('path', {
          class: 'plc-part-glyph',
          d: `M ${pl.cx - gap} ${pl.cy - 11} L ${pl.cx - gap} ${pl.cy + 11} M ${pl.cx + gap} ${pl.cy - 11} L ${pl.cx + gap} ${pl.cy + 11}`,
        })
      );
      if (neg) {
        g.appendChild(
          svgEl('line', {
            class: 'plc-part-glyph',
            x1: pl.cx - gap + 1,
            y1: pl.cy + 9,
            x2: pl.cx + gap - 1,
            y2: pl.cy - 9,
          })
        );
      } else if (kind === 'pcontact' || kind === 'ncontact') {
        const ch = svgEl('text', { class: 'plc-part-char', x: pl.cx, y: pl.cy });
        ch.textContent = kind === 'pcontact' ? 'P' : 'N';
        g.appendChild(ch);
      }

      // Labels
      const symEl = svgEl('text', { class: 'plc-part-sym', x: pl.cx, y: pl.cy - 18 });
      symEl.textContent = truncate(symLabel, 16);
      g.appendChild(symEl);

      if (addrLabel) {
        const addrEl = svgEl('text', { class: 'plc-part-addr', x: pl.cx, y: pl.cy + 23 });
        addrEl.textContent = addrLabel;
        g.appendChild(addrEl);
      }
      if (cmtLabel) {
        const cmtEl = svgEl('text', { class: 'plc-part-cmt', x: pl.cx, y: pl.cy + 35 });
        cmtEl.textContent = truncate(cmtLabel, 14);
        g.appendChild(cmtEl);
      }
      forceEl = svgEl('text', { class: 'plc-force-badge', x: pl.cx + 28, y: pl.cy - 18 });
      g.appendChild(forceEl);
    } else if (kind === 'coil' || kind === 'scoil' || kind === 'rcoil') {
      const neg = part.negatedPins.some((p) => p.toLowerCase() === 'operand' || p.toLowerCase() === 'out');
      const r = 12;
      g.appendChild(svgEl('line', { class: 'plc-part-lead-in', x1: pl.leftX, y1: pl.cy, x2: pl.cx - r, y2: pl.cy }));
      g.appendChild(svgEl('line', { class: 'plc-part-lead-out', x1: pl.cx + r, y1: pl.cy, x2: pl.rightX, y2: pl.cy }));
      // Parentheses -( )-
      g.appendChild(
        svgEl('path', {
          class: 'plc-part-glyph',
          d: `M ${pl.cx - r + 3} ${pl.cy - 11} A 13 13 0 0 0 ${pl.cx - r + 3} ${pl.cy + 11} M ${pl.cx + r - 3} ${pl.cy - 11} A 13 13 0 0 1 ${pl.cx + r - 3} ${pl.cy + 11}`,
        })
      );
      if (kind === 'scoil' || kind === 'rcoil' || neg) {
        const ch = svgEl('text', { class: 'plc-part-char', x: pl.cx, y: pl.cy });
        ch.textContent = kind === 'scoil' ? 'S' : kind === 'rcoil' ? 'R' : '/';
        g.appendChild(ch);
      }

      const symEl = svgEl('text', { class: 'plc-part-sym', x: pl.cx, y: pl.cy - 18 });
      symEl.textContent = truncate(symLabel, 16);
      g.appendChild(symEl);

      if (addrLabel) {
        const addrEl = svgEl('text', { class: 'plc-part-addr', x: pl.cx, y: pl.cy + 23 });
        addrEl.textContent = addrLabel;
        g.appendChild(addrEl);
      }
      if (cmtLabel) {
        const cmtEl = svgEl('text', { class: 'plc-part-cmt', x: pl.cx, y: pl.cy + 35 });
        cmtEl.textContent = truncate(cmtLabel, 14);
        g.appendChild(cmtEl);
      }
      forceEl = svgEl('text', { class: 'plc-force-badge', x: pl.cx + 28, y: pl.cy - 18 });
      g.appendChild(forceEl);
    } else if (kind === 'ton' || kind === 'tof' || kind === 'tp') {
      const bw = 140;
      const bh = 82;
      const bx = pl.cx - bw / 2;
      const by = pl.cy - 36;

      // Instance name above box
      const instEl = svgEl('text', { class: 'plc-part-sym', x: pl.cx, y: by - 6 });
      instEl.textContent = `"${truncate(symLabel || kind.toUpperCase(), 18)}"`;
      g.appendChild(instEl);

      g.appendChild(svgEl('rect', { class: 'plc-box-rect', x: bx, y: by, width: bw, height: bh, rx: 5 }));
      g.appendChild(svgEl('rect', { class: 'plc-box-hdr', x: bx + 1, y: by + 1, width: bw - 2, height: 19, rx: 4 }));
      const hdrTxt = svgEl('text', { class: 'plc-box-title', x: pl.cx, y: by + 14 });
      hdrTxt.textContent = `${kind.toUpperCase()} (IEC)`;
      g.appendChild(hdrTxt);

      // Pin labels IN / PT / Q / ET
      const addPin = (label: string, x: number, y: number, anchor: 'start' | 'end'): void => {
        const t = svgEl('text', { class: 'plc-pin-lbl', x, y, 'text-anchor': anchor });
        t.textContent = label;
        g.appendChild(t);
      };
      addPin('IN', bx + 7, pl.cy - 11, 'start');
      addPin('PT', bx + 7, pl.cy + 8, 'start');
      addPin('Q', bx + bw - 7, pl.cy - 11, 'end');
      addPin('ET', bx + bw - 7, pl.cy + 8, 'end');

      const ptValEl = svgEl('text', { class: 'plc-pin-val', x: bx + 26, y: pl.cy + 8, 'text-anchor': 'start' });
      const ptAcc = getOperandAccessForPart(net, part.uid, 'pt');
      ptValEl.textContent = ptAcc?.constantValue ?? '0 ms';
      g.appendChild(ptValEl);
      pinValEls.set('PT', ptValEl);

      const etValEl = svgEl('text', { class: 'plc-pin-val', x: bx + bw - 26, y: pl.cy + 8, 'text-anchor': 'end' });
      etValEl.textContent = '0.0 s';
      g.appendChild(etValEl);
      pinValEls.set('ET', etValEl);

      // Amber progress bar
      const barX = bx + 8;
      const barY = by + bh - 20;
      const barW = bw - 16;
      g.appendChild(svgEl('rect', { class: 'plc-timer-bg', x: barX, y: barY, width: barW, height: 13, rx: 3 }));
      timerFill = svgEl('rect', { class: 'plc-timer-fill', x: barX, y: barY, width: 0, height: 13, rx: 3 });
      g.appendChild(timerFill);
      timerText = svgEl('text', { class: 'plc-timer-txt', x: pl.cx, y: barY + 10 });
      timerText.textContent = '0.0 s / 5.0 s';
      g.appendChild(timerText);
    } else if (isBoxPart(part)) {
      const bw = 136;
      const bh = 74;
      const bx = pl.cx - bw / 2;
      const by = pl.cy - 32;

      if (symLabel) {
        const topEl = svgEl('text', { class: 'plc-part-sym', x: pl.cx, y: by - 6 });
        topEl.textContent = truncate(symLabel, 18);
        g.appendChild(topEl);
      }

      g.appendChild(svgEl('rect', { class: 'plc-box-rect', x: bx, y: by, width: bw, height: bh, rx: 5 }));
      g.appendChild(svgEl('rect', { class: 'plc-box-hdr', x: bx + 1, y: by + 1, width: bw - 2, height: 19, rx: 4 }));
      const hdrTxt = svgEl('text', { class: 'plc-box-title', x: pl.cx, y: by + 14 });
      hdrTxt.textContent = part.callInfo ? part.callInfo.name : part.name.toUpperCase();
      g.appendChild(hdrTxt);

      const infoEl = svgEl('text', { class: 'plc-pin-val', x: pl.cx, y: by + 44, 'text-anchor': 'middle' });
      infoEl.textContent = '—';
      g.appendChild(infoEl);
      pinValEls.set('SUMMARY', infoEl);
    } else {
      // NOT / PBox / NBox inline element
      const bw = 42;
      const bh = 24;
      g.appendChild(svgEl('line', { class: 'plc-part-lead-in', x1: pl.leftX, y1: pl.cy, x2: pl.cx - bw / 2, y2: pl.cy }));
      g.appendChild(svgEl('line', { class: 'plc-part-lead-out', x1: pl.cx + bw / 2, y1: pl.cy, x2: pl.rightX, y2: pl.cy }));
      g.appendChild(svgEl('rect', { class: 'plc-box-rect', x: pl.cx - bw / 2, y: pl.cy - bh / 2, width: bw, height: bh, rx: 4 }));
      const lbl = svgEl('text', { class: 'plc-part-char', x: pl.cx, y: pl.cy });
      lbl.textContent = part.name.toUpperCase();
      g.appendChild(lbl);
    }

    // Hover / click tooltip
    const showTip = (ev: MouseEvent): void => {
      const snap = plc.getNetworkSnapshot(blockName, net.index);
      const pSnap = snap?.partStates.get(part.uid);
      const lines: string[] = [];
      lines.push(`<strong>${part.name}${pSnap?.negated ? ' (NC)' : ''}</strong>`);
      if (symLabel) lines.push(`Symbol: <code>${symLabel}</code>`);
      if (addrLabel) lines.push(`Address: <code>${addrLabel}</code>`);
      if (cmtLabel) lines.push(`Comment: ${cmtLabel}`);
      if (pSnap?.operandValue !== undefined) {
        lines.push(`Value: <strong>${String(pSnap.operandValue).toUpperCase()}</strong>${pSnap.operandForced ? ' [FORCED]' : ''}`);
      }
      if (pSnap?.timerPtMs !== undefined) {
        lines.push(`Timer: ${formatTimeMs(pSnap.timerEtMs ?? 0)} / ${formatTimeMs(pSnap.timerPtMs)} (Q=${pSnap.timerQ ? 'TRUE' : 'FALSE'})`);
      }
      tooltipEl.innerHTML = lines.join('<br/>');
      tooltipEl.style.display = 'block';
      tooltipEl.style.left = `${Math.min(window.innerWidth - 270, ev.clientX + 12)}px`;
      tooltipEl.style.top = `${Math.min(window.innerHeight - 110, ev.clientY + 12)}px`;
    };
    const hideTip = (): void => {
      tooltipEl.style.display = 'none';
    };
    g.addEventListener('mouseenter', showTip);
    g.addEventListener('mousemove', showTip);
    g.addEventListener('mouseleave', hideTip);
    g.addEventListener('click', showTip);

    partLayer.appendChild(g);
    partEls.set(part.uid, { group: g, part, timerFill, timerText, pinValEls, forceEl });
  }

  body.appendChild(svg);
  card.appendChild(body);

  return {
    card,
    handles: {
      networkIndex: net.index,
      railEl,
      wireEls,
      partEls,
    },
  };
}

// ===================== SCL SYNTAX HIGHLIGHTING =====================

const SCL_KEYWORDS = new Set([
  'ORGANIZATION_BLOCK', 'END_ORGANIZATION_BLOCK', 'FUNCTION_BLOCK', 'END_FUNCTION_BLOCK',
  'FUNCTION', 'END_FUNCTION', 'DATA_BLOCK', 'END_DATA_BLOCK',
  'VAR_INPUT', 'VAR_OUTPUT', 'VAR_IN_OUT', 'VAR_TEMP', 'VAR_CONSTANT', 'VAR', 'END_VAR',
  'STRUCT', 'END_STRUCT', 'BEGIN', 'TITLE', 'VERSION',
  'IF', 'THEN', 'ELSIF', 'ELSE', 'END_IF',
  'CASE', 'OF', 'END_CASE', 'FOR', 'TO', 'BY', 'DO', 'END_FOR',
  'WHILE', 'END_WHILE', 'REPEAT', 'UNTIL', 'END_REPEAT',
  'EXIT', 'CONTINUE', 'RETURN', 'AND', 'OR', 'XOR', 'NOT', 'MOD', 'DIV',
]);

const SCL_TYPES = new Set([
  'BOOL', 'BYTE', 'WORD', 'DWORD', 'INT', 'DINT', 'UINT', 'UDINT', 'REAL', 'LREAL', 'TIME', 'STRING',
  'TON', 'TOF', 'TP', 'TON_TIME', 'IEC_TIMER', 'CTU', 'CTD', 'CTUD', 'R_TRIG', 'F_TRIG', 'SR', 'RS',
]);

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlightSclLine(line: string): string {
  // Handle full or trailing // comment
  let code = line;
  let comment = '';
  let inStr = false;
  let inQuot = false;
  for (let i = 0; i < line.length - 1; i++) {
    const ch = line[i];
    if (ch === "'" && !inQuot) inStr = !inStr;
    else if (ch === '"' && !inStr) inQuot = !inQuot;
    else if (!inStr && !inQuot && ch === '/' && line[i + 1] === '/') {
      code = line.slice(0, i);
      comment = line.slice(i);
      break;
    }
  }

  const tokenRe = /"[^"]*"|'[^']*'|\(\*[\s\S]*?\*\)|\b(?:TIME|T)#[A-Za-z0-9_.]+\b|\b(?:TRUE|FALSE)\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b/gi;
  let out = '';
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = tokenRe.exec(code)) !== null) {
    out += escapeHtml(code.slice(last, m.index));
    const tok = m[0];
    const upper = tok.toUpperCase();
    if (tok.startsWith('"')) {
      out += `<span class="scl-tag">${escapeHtml(tok)}</span>`;
    } else if (tok.startsWith('(*')) {
      out += `<span class="scl-cmt">${escapeHtml(tok)}</span>`;
    } else if (upper.startsWith('T#') || upper.startsWith('TIME#') || tok.startsWith("'")) {
      out += `<span class="scl-time">${escapeHtml(tok)}</span>`;
    } else if (upper === 'TRUE' || upper === 'FALSE') {
      out += `<span class="scl-bool">${escapeHtml(tok)}</span>`;
    } else if (/^\d/.test(tok)) {
      out += `<span class="scl-num">${escapeHtml(tok)}</span>`;
    } else if (SCL_KEYWORDS.has(upper)) {
      out += `<span class="scl-kw">${escapeHtml(tok)}</span>`;
    } else if (SCL_TYPES.has(upper)) {
      out += `<span class="scl-type">${escapeHtml(tok)}</span>`;
    } else {
      out += escapeHtml(tok);
    }
    last = tokenRe.lastIndex;
  }
  out += escapeHtml(code.slice(last));
  if (comment) {
    out += `<span class="scl-cmt">${escapeHtml(comment)}</span>`;
  }
  return out || '&nbsp;';
}

// ===================== MAIN MONITOR EXPORT =====================

export function renderLadMonitor(
  container: HTMLElement,
  plc: PlcRuntime,
  blockName?: string
): { setBlock(name: string): void; update(): void; destroy(): void } {
  ensureStyles();

  let activeBlockName = blockName ?? '';
  let renderedSignature = '';

  const root = document.createElement('div');
  root.className = 'plc-mon-root';

  const header = document.createElement('div');
  header.className = 'plc-mon-header';
  const titleBox = document.createElement('div');
  titleBox.className = 'plc-mon-title';
  const badgeEl = document.createElement('span');
  badgeEl.className = 'plc-mon-badge';
  const nameEl = document.createElement('span');
  titleBox.appendChild(badgeEl);
  titleBox.appendChild(nameEl);

  const statusBox = document.createElement('div');
  statusBox.className = 'plc-mon-status';
  const dotEl = document.createElement('span');
  dotEl.className = 'plc-mon-dot';
  const statusTxtEl = document.createElement('span');
  statusBox.appendChild(dotEl);
  statusBox.appendChild(statusTxtEl);

  header.appendChild(titleBox);
  header.appendChild(statusBox);

  const content = document.createElement('div');
  const tooltipEl = document.createElement('div');
  tooltipEl.className = 'plc-tooltip';

  root.appendChild(header);
  root.appendChild(content);
  root.appendChild(tooltipEl);
  container.innerHTML = '';
  container.appendChild(root);

  let ladHandles: RenderedNetworkHandles[] = [];
  let sclWatchPills: Array<{ ref: string; pill: HTMLSpanElement }> = [];

  function resolveBlock(): ParsedBlock | undefined {
    if (activeBlockName) {
      const found = plc.getBlock(activeBlockName);
      if (found) return found;
    }
    const all = plc.getBlocks();
    const ob = all.find((b) => b.type === 'OB') ?? all[0];
    if (ob) {
      activeBlockName = ob.name;
      return plc.getBlock(ob.name);
    }
    return undefined;
  }

  function rebuildIfNeeded(): ParsedBlock | undefined {
    const blk = resolveBlock();
    const sig = blk
      ? `${blk.name}|${blk.language}|${blk.networks?.length ?? 0}|${blk.source.length}`
      : 'EMPTY';
    if (sig === renderedSignature) return blk;
    renderedSignature = sig;

    const prevScrollTop = root.scrollTop;
    content.innerHTML = '';
    ladHandles = [];
    sclWatchPills = [];

    if (!blk) {
      badgeEl.textContent = 'NONE';
      nameEl.textContent = 'No PLC Block Loaded';
      const empty = document.createElement('div');
      empty.className = 'plc-empty';
      empty.textContent = 'Load a TIA Portal XML or SCL file to monitor live logic.';
      content.appendChild(empty);
      return undefined;
    }

    badgeEl.textContent = `${blk.type}${blk.number ?? ''} · ${blk.language}`;
    nameEl.textContent = blk.name;

    if (blk.language === 'LAD' && blk.networks) {
      for (const net of blk.networks) {
        const { card, handles } = renderLadNetworkCard(net, blk.name, plc, tooltipEl);
        content.appendChild(card);
        ladHandles.push(handles);
      }
    } else {
      // SCL or DB monitor with live watch gutter
      const wrap = document.createElement('div');
      wrap.className = 'plc-scl-wrap';
      const lines = blk.source.split(/\r?\n/);
      const lineIdMap = blk.sclAst?.lineIdentifiers;

      lines.forEach((line, i) => {
        const lineNum = i + 1;
        const row = document.createElement('div');
        row.className = 'plc-scl-row';

        const ln = document.createElement('span');
        ln.className = 'plc-scl-ln';
        ln.textContent = String(lineNum);

        const code = document.createElement('span');
        code.className = 'plc-scl-code';
        code.innerHTML = highlightSclLine(line);

        const watch = document.createElement('span');
        watch.className = 'plc-scl-watch';

        const refs = lineIdMap?.get(lineNum) ?? [];
        for (const ref of refs) {
          if (ref.startsWith('#')) continue;
          // Show watch pill for known tags, timers, DB members, or addresses
          const pill = document.createElement('span');
          pill.className = 'plc-watch-pill';
          pill.textContent = `${ref}: —`;
          watch.appendChild(pill);
          sclWatchPills.push({ ref, pill });
        }

        row.appendChild(ln);
        row.appendChild(code);
        row.appendChild(watch);
        wrap.appendChild(row);
      });

      content.appendChild(wrap);
    }

    root.scrollTop = prevScrollTop;
    return blk;
  }

  function applyLadPartState(
    handle: RenderedNetworkHandles['partEls'] extends Map<string, infer V> ? V : never,
    snap: LadPartSnapshot | undefined,
    running: boolean
  ): void {
    const g = handle.group;
    const active = running && Boolean(snap?.outPower);
    const inOn = running && Boolean(snap?.inPower);
    const timing = running && Boolean(snap?.timerRunning);

    g.classList.toggle('energized', active);
    g.classList.toggle('in-on', inOn);
    g.classList.toggle('out-on', active);
    g.classList.toggle('timing', timing);

    if (handle.forceEl) {
      handle.forceEl.textContent = snap?.operandForced ? '[F]' : '';
    }

    if (handle.timerFill && handle.timerText) {
      const pt = snap?.timerPtMs ?? 5000;
      const et = running ? (snap?.timerEtMs ?? 0) : 0;
      const ratio = pt > 0 ? Math.max(0, Math.min(1, et / pt)) : snap?.timerQ ? 1 : 0;
      handle.timerFill.setAttribute('width', String(Math.round(ratio * 124)));
      handle.timerText.textContent = `${formatTimeMs(et)} / ${formatTimeMs(pt)}`;
      const ptEl = handle.pinValEls.get('PT');
      if (ptEl && snap?.pinValues['PT']) ptEl.textContent = snap.pinValues['PT'];
      const etEl = handle.pinValEls.get('ET');
      if (etEl) etEl.textContent = formatTimeMs(et);
    }

    const summaryEl = handle.pinValEls.get('SUMMARY');
    if (summaryEl && snap) {
      if (snap.counterCv !== undefined) {
        summaryEl.textContent = `CV: ${snap.counterCv} / PV: ${snap.counterPv ?? 0}`;
      } else {
        const entries = Object.entries(snap.pinValues);
        summaryEl.textContent = entries.length > 0 ? entries.map(([k, v]) => `${k}=${v}`).join(' ') : '—';
      }
    }
  }

  function update(): void {
    const blk = rebuildIfNeeded();
    const isRun = plc.isRunning();
    dotEl.classList.toggle('run', isRun);
    statusTxtEl.textContent = isRun
      ? `RUN · Scan #${plc.getScanCount()} (${plc.getScanTimeMs().toFixed(2)} ms)`
      : 'STOP';

    if (!blk) return;

    if (blk.language === 'LAD') {
      for (const h of ladHandles) {
        const snap: LadNetworkSnapshot | undefined = plc.getNetworkSnapshot(blk.name, h.networkIndex);
        h.railEl.classList.toggle('energized', isRun);

        for (const [wireUid, paths] of h.wireEls.entries()) {
          const on = isRun && Boolean(snap?.wireEnergized.get(wireUid));
          for (const p of paths) p.classList.toggle('energized', on);
        }

        for (const [partUid, partHandle] of h.partEls.entries()) {
          applyLadPartState(partHandle, snap?.partStates.get(partUid), isRun);
        }
      }
    } else {
      // Update SCL live watch gutter
      const mem = plc.getMemory();
      for (const item of sclWatchPills) {
        const timer = mem.getTimer(item.ref);
        if (timer) {
          item.pill.textContent = `${item.ref}: ${formatTimeMs(timer.ET)} / ${formatTimeMs(timer.PT)}`;
          item.pill.classList.toggle('val-true', isRun && timer.Q);
          item.pill.classList.toggle('val-timing', isRun && timer.running);
          item.pill.classList.remove('val-num');
          continue;
        }
        const val = plc.readValue(item.ref);
        const forced = plc.isForced(item.ref) ? ' [F]' : '';
        if (typeof val === 'boolean') {
          item.pill.textContent = `${item.ref}=${val ? '1' : '0'}${forced}`;
          item.pill.classList.toggle('val-true', val);
          item.pill.classList.remove('val-timing', 'val-num');
        } else {
          item.pill.textContent = `${item.ref}=${Number.isInteger(val) ? val : val.toFixed(2)}${forced}`;
          item.pill.classList.remove('val-true', 'val-timing');
          item.pill.classList.add('val-num');
        }
      }
    }
  }

  function setBlock(name: string): void {
    activeBlockName = name;
    renderedSignature = '';
    update();
  }

  function destroy(): void {
    tooltipEl.style.display = 'none';
    root.remove();
  }

  update();
  return { setBlock, update, destroy };
}
