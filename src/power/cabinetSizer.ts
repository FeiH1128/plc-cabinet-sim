import {
  CabinetConfig,
  DinRail,
  FieldDevice,
  PlacedComponent,
  ProjectData,
  ReferenceWire,
  WireDuct,
} from '../types';
import { getPartSpec } from '../catalog/partsCatalog';
import { buildWiresFromReference } from '../cabinet/cabinetGenerator';
import {
  CabinetSizeRecommendation,
  getPlcProfile,
  PowerState,
  SystemSummary,
} from './powerEngine';

interface StandardCabinet {
  outerW: number;
  outerH: number;
  outerD: number;
  plateW: number;
  plateH: number;
  mountStyle: 'wall' | 'floor';
  doubleDoor: boolean;
}

/** Real-world purchasable industrial cabinets (仿威图 AE/PS & 国标标准尺寸) */
export const STANDARD_CABINETS: StandardCabinet[] = [
  { outerW: 500,  outerH: 600,  outerD: 250, plateW: 440,  plateH: 540,  mountStyle: 'wall',  doubleDoor: false },
  { outerW: 600,  outerH: 700,  outerD: 300, plateW: 530,  plateH: 630,  mountStyle: 'wall',  doubleDoor: false },
  { outerW: 600,  outerH: 800,  outerD: 300, plateW: 530,  plateH: 730,  mountStyle: 'wall',  doubleDoor: false },
  { outerW: 700,  outerH: 900,  outerD: 300, plateW: 630,  plateH: 830,  mountStyle: 'wall',  doubleDoor: false },
  { outerW: 800,  outerH: 1000, outerD: 300, plateW: 720,  plateH: 920,  mountStyle: 'wall',  doubleDoor: false },
  { outerW: 800,  outerH: 1200, outerD: 350, plateW: 720,  plateH: 1120, mountStyle: 'wall',  doubleDoor: false },
  { outerW: 800,  outerH: 1600, outerD: 500, plateW: 700,  plateH: 1460, mountStyle: 'floor', doubleDoor: false },
  { outerW: 800,  outerH: 1800, outerD: 600, plateW: 700,  plateH: 1660, mountStyle: 'floor', doubleDoor: false },
  { outerW: 1000, outerH: 1800, outerD: 600, plateW: 900,  plateH: 1660, mountStyle: 'floor', doubleDoor: true },
  { outerW: 1000, outerH: 2000, outerD: 600, plateW: 900,  plateH: 1860, mountStyle: 'floor', doubleDoor: true },
  { outerW: 1200, outerH: 2000, outerD: 600, plateW: 1100, plateH: 1860, mountStyle: 'floor', doubleDoor: true },
];

function pickVfdModel(kw: number): string {
  if (kw <= 1.5) return 'VFD-0.75kW';
  if (kw <= 4.0) return 'VFD-2.2kW';
  return 'VFD-7.5kW';
}

function pickServoModel(kw: number): string {
  return kw <= 1.2 ? 'SRV-0.75kW' : 'SRV-2.0kW';
}

function pickPsuModel(watts: number): string {
  if (watts <= 150) return 'NDR-120-24';
  if (watts <= 300) return 'NDR-240-24';
  return 'NDR-480-24';
}

function pickBranchMcbModel(voltage: string, poles: string): string {
  if (voltage === '3P380' || poles.startsWith('3P')) return 'iC65N-3P-C16A';
  if (voltage === 'DC24') return 'iC65N-1P-C6A';
  return 'iC65N-2P-C10A';
}

interface RowItemPlan {
  tag: string;
  model: string;
  label: string;
  mount: 'plate' | 'rail';
  circuitMeta?: {
    sourceItemId?: number;
    role: string;
    wireGauge: string;
    voltage: string;
    unitIdx?: number;
  };
}

interface PlannedRows {
  rowTopPower: RowItemPlan[];
  rowDrives: RowItemPlan[];
  rowControl: RowItemPlan[];
  rowTerminals: RowItemPlan[];
  heatLoadW: number;
  maxDepthMm: number;
}

export interface Build3DOptions {
  /** Automatically wire all generated components along wire ducts (false = empty cabinet for manual wiring) */
  autoWire?: boolean;
  /** Include standard cabinet door HMI + buttons + indicator lamps */
  includeDoorControls?: boolean;
  /** When true, only place parts strictly selected in Tab 1 (do NOT inject demo KM1/FR1/KA1) */
  strictUserParts?: boolean;
}

function planCabinetRows(state: PowerState, sum: SystemSummary, strictUserParts = false): PlannedRows {
  const plcProf = getPlcProfile(state.config.plcProfileId);
  const rowTopPower: RowItemPlan[] = [];
  const rowDrives: RowItemPlan[] = [];
  const rowControl: RowItemPlan[] = [];
  const rowTerminals: RowItemPlan[] = [];

  let heatLoadW = plcProf.powerW + 15; // PLC + base control losses
  let maxDepthMm = plcProf.depthMm;

  // 1. Main Incoming Breaker QF0
  rowTopPower.push({
    tag: 'QF0',
    model: 'NSX100F',
    label: `总开关 ${sum.mainBreakerLabel}`,
    mount: 'plate',
    circuitMeta: { role: 'main_breaker', wireGauge: `${sum.mainWire?.size ?? 4} mm²`, voltage: state.config.supply },
  });

  // 2. Branch Breakers, VFDs, Servos, Contactors, Thermal Relays, SSRs
  let qfIdx = 1;
  let vfdIdx = 1;
  let srvIdx = 1;
  let kmIdx = 1;
  let frIdx = 1;
  let ssrIdx = 1;
  let kaCount = 0;

  for (const { item, m } of sum.rows) {
    const gauge = `${m.wire.size} mm²`;
    const visualQty = Math.min(m.qty, 4); // keep 3D clean while still representing real footprint

    if (item.type === 'psu') {
      const watts = item.unit === 'W' ? item.val : item.val * 1000;
      for (let k = 0; k < Math.min(m.qty, 2); k++) {
        rowTopPower.push({
          tag: `QF${qfIdx++}`,
          model: 'iC65N-2P-C10A',
          label: `电源空开`,
          mount: 'rail',
          circuitMeta: { sourceItemId: item.id, role: 'psu_mcb', wireGauge: gauge, voltage: item.voltage, unitIdx: k },
        });
        const psuModel = pickPsuModel(watts);
        rowTopPower.push({
          tag: `PS${k + 1}`,
          model: psuModel,
          label: `DC24V ${Math.round(watts)}W`,
          mount: 'rail',
          circuitMeta: { sourceItemId: item.id, role: 'psu', wireGauge: gauge, voltage: item.voltage, unitIdx: k },
        });
        heatLoadW += watts * 0.12;
      }
      continue;
    }

    if (item.type === 'relay') {
      kaCount += m.qty;
      heatLoadW += m.qty * 1.2;
      continue;
    }
    if (m.kaRelay) {
      kaCount += m.qty;
      heatLoadW += m.qty * 1.2;
    }

    if (item.voltage === 'DC24') continue;

    // AC Power circuits
    for (let k = 0; k < visualQty; k++) {
      if (m.breaker) {
        rowTopPower.push({
          tag: `QF${qfIdx++}`,
          model: pickBranchMcbModel(item.voltage, m.breaker.poles),
          label: `${item.name.slice(0, 6)}${m.qty > 1 ? '#' + (k + 1) : ''}`,
          mount: 'rail',
          circuitMeta: { sourceItemId: item.id, role: 'branch_mcb', wireGauge: gauge, voltage: item.voltage, unitIdx: k },
        });
      }
      if (m.contactor) {
        rowControl.push({
          tag: `KM${kmIdx++}`,
          model: 'LC1D12BD',
          label: `${item.name.slice(0, 6)}接触器`,
          mount: 'rail',
          circuitMeta: { sourceItemId: item.id, role: 'km', wireGauge: gauge, voltage: item.voltage, unitIdx: k },
        });
        heatLoadW += 7;
      }
      if (m.thermalRelay) {
        rowControl.push({
          tag: `FR${frIdx++}`,
          model: 'LRD08',
          label: `${item.name.slice(0, 6)}热继`,
          mount: 'rail',
          circuitMeta: { sourceItemId: item.id, role: 'fr', wireGauge: gauge, voltage: item.voltage, unitIdx: k },
        });
        heatLoadW += 4;
      }
      if (m.wm.hasVFD || item.type === 'vfd') {
        const model = pickVfdModel(m.ratedKw);
        rowDrives.push({
          tag: `VFD${vfdIdx++}`,
          model,
          label: `${m.ratedKw.toFixed(1)}kW 变频`,
          mount: 'plate',
          circuitMeta: { sourceItemId: item.id, role: 'vfd', wireGauge: gauge, voltage: item.voltage, unitIdx: k },
        });
        heatLoadW += m.ratedKw * 1000 * 0.035;
      }
      if (m.wm.hasServo || item.type === 'servo') {
        const model = pickServoModel(m.ratedKw);
        rowDrives.push({
          tag: `SRV${srvIdx++}`,
          model,
          label: `${m.ratedKw.toFixed(2)}kW 伺服`,
          mount: 'plate',
          circuitMeta: { sourceItemId: item.id, role: 'servo', wireGauge: gauge, voltage: item.voltage, unitIdx: k },
        });
        heatLoadW += m.ratedKw * 1000 * 0.045;
      }
      if (m.ssr) {
        rowDrives.push({
          tag: `SSR${ssrIdx++}`,
          model: 'SSR-40A',
          label: `${m.ssr.rating}A 固态`,
          mount: 'rail',
          circuitMeta: { sourceItemId: item.id, role: 'ssr', wireGauge: gauge, voltage: item.voltage, unitIdx: k },
        });
        heatLoadW += m.unitCurrentA * 1.5;
      }
    }
  }

  // Ensure at least one DC24V PSU + DC Breaker exist in the cabinet!
  if (!rowTopPower.some(p => p.circuitMeta?.role === 'psu')) {
    const w = Math.max(120, sum.recommendedPsuW || 240);
    rowTopPower.push({
      tag: `QF${qfIdx++}`,
      model: 'iC65N-2P-C10A',
      label: '电源空开',
      mount: 'rail',
      circuitMeta: { role: 'psu_mcb', wireGauge: '1.5 mm²', voltage: '1P220' },
    });
    rowTopPower.push({
      tag: 'PS1',
      model: pickPsuModel(w),
      label: `DC24V ${w}W`,
      mount: 'rail',
      circuitMeta: { role: 'psu', wireGauge: '1.5 mm²', voltage: '1P220' },
    });
    heatLoadW += w * 0.12;
  }

  // Add DC24V control branch breaker QF_DC
  rowTopPower.push({
    tag: 'QF_DC',
    model: 'iC65N-1P-C6A',
    label: 'DC24V 控制空开',
    mount: 'rail',
    circuitMeta: { role: 'dc_mcb', wireGauge: '1.5 mm²', voltage: 'DC24' },
  });

  // Ensure PLC is first on Control Row (if user selected PLC or non-strict mode)
  const hasPlcItem = sum.rows.some(r => r.item.type === 'plc');
  if (hasPlcItem || !strictUserParts) {
    rowControl.unshift({
      tag: 'A1',
      model: plcProf.model,
      label: `${plcProf.brandZh.split(' ')[0]} PLC`,
      mount: 'rail',
      circuitMeta: { role: 'plc', wireGauge: '0.75 mm²', voltage: 'DC24' },
    });
  }

  // Only inject demo KM1/FR1/KA1 when NOT in strict user parts mode!
  if (!strictUserParts) {
    if (!rowControl.some(c => c.tag === 'KM1')) {
      rowControl.push({
        tag: 'KM1',
        model: 'LC1D12BD',
        label: '主控接触器',
        mount: 'rail',
        circuitMeta: { role: 'km_default', wireGauge: '1.5 mm²', voltage: '3P380' },
      });
    }
    if (!rowControl.some(c => c.tag === 'FR1')) {
      rowControl.push({
        tag: 'FR1',
        model: 'LRD08',
        label: '热过载保护',
        mount: 'rail',
        circuitMeta: { role: 'fr_default', wireGauge: '0.75 mm²', voltage: 'DC24' },
      });
    }
  }

  const kaVisual = strictUserParts
    ? Math.min(6, Math.ceil(kaCount / 2))
    : Math.max(1, Math.min(4, Math.ceil(kaCount / 2) || 1));
  for (let i = 1; i <= kaVisual; i++) {
    rowControl.push({
      tag: `KA${i}`,
      model: 'MY2N-GS-24VDC',
      label: i === 1 ? '辅助继电器' : `逻辑继电器${i}`,
      mount: 'rail',
      circuitMeta: { role: 'ka', wireGauge: '0.75 mm²', voltage: 'DC24' },
    });
  }

  // Bottom Row: Power Terminal Strip X1 + Signal/24V Terminal Strip X2 + PE Copper Bar
  rowTerminals.push({
    tag: 'X1',
    model: 'UK-2.5B-10',
    label: '动力出线端子排',
    mount: 'rail',
    circuitMeta: { role: 'term_power', wireGauge: '2.5 mm²', voltage: state.config.supply },
  });
  rowTerminals.push({
    tag: 'X2',
    model: 'UK-2.5B-10',
    label: '24V/信号端子排',
    mount: 'rail',
    circuitMeta: { role: 'term_ctrl', wireGauge: '0.75 mm²', voltage: 'DC24' },
  });
  rowTerminals.push({
    tag: 'PE1',
    model: 'PE-BAR-12',
    label: 'PE 接地铜排',
    mount: 'plate',
    circuitMeta: { role: 'pe_bar', wireGauge: '2.5 mm²', voltage: 'DC24' },
  });

  // Compute max component depth
  for (const row of [rowTopPower, rowDrives, rowControl, rowTerminals]) {
    for (const p of row) {
      const s = getPartSpec(p.model);
      if (s && s.depthMm > maxDepthMm) maxDepthMm = s.depthMm;
    }
  }

  return {
    rowTopPower,
    rowDrives,
    rowControl,
    rowTerminals,
    heatLoadW: Math.round(heatLoadW),
    maxDepthMm,
  };
}

function measureRow(row: RowItemPlan[], gapMm = 14): { width: number; height: number } {
  if (row.length === 0) return { width: 0, height: 0 };
  let w = 0;
  let h = 0;
  row.forEach((item, idx) => {
    const s = getPartSpec(item.model);
    w += (s?.widthMm ?? 50) + (idx > 0 ? gapMm : 0);
    h = Math.max(h, s?.heightMm ?? 85);
  });
  return { width: w, height: h };
}

/**
 * Calculate real-world purchasable cabinet dimensions (outer W×H×D & backplate W×H)
 * directly from the physical dimensions & cooling clearances of every selected component!
 */
export function calculateCabinetSize(
  state: PowerState,
  sum: SystemSummary
): CabinetSizeRecommendation {
  const plan = planCabinetRows(state, sum);
  const rows = [plan.rowTopPower, plan.rowDrives, plan.rowControl, plan.rowTerminals].filter(r => r.length > 0);
  const rowMetrics = rows.map((r, idx) => {
    const isDriveRow = r === plan.rowDrives;
    const m = measureRow(r, isDriveRow ? 24 : 12);
    // Drives need extra vertical airflow clearance above & below!
    const clearY = isDriveRow ? 90 : 54;
    return { width: m.width, height: m.height + clearY };
  });

  // Add 130mm for left/right vertical PVC wire ducts + side clearance
  const requiredPlateW = Math.max(420, Math.round(Math.max(...rowMetrics.map(m => m.width), 340) + 150));
  // Add 44mm per horizontal wire duct + top/bottom margins
  const requiredPlateH = Math.max(520, Math.round(rowMetrics.reduce((s, m) => s + m.height, 0) + (rows.length + 1) * 42 + 40));
  // Required outer depth = deepest component (e.g. VFD/Servo 175mm) + 80mm door/wire clearance
  const requiredDepth = Math.max(250, Math.round(plan.maxDepthMm + 95));

  // Pick smallest standard purchasable cabinet that fits with ~15% breathing room
  const chosen =
    STANDARD_CABINETS.find(
      c => c.plateW >= requiredPlateW && c.plateH >= requiredPlateH && c.outerD >= requiredDepth
    ) ?? STANDARD_CABINETS[STANDARD_CABINETS.length - 1];

  const usedArea = requiredPlateW * requiredPlateH;
  const totalArea = chosen.plateW * chosen.plateH;
  const utilizationPct = Math.min(96, Math.max(28, Math.round((usedArea / totalArea) * 100)));

  const coolingAdvice =
    plan.heatLoadW < 120
      ? '自然对流散热（柜门上下配防尘百叶窗即可）'
      : plan.heatLoadW < 350
        ? '强制风冷（配 150×150mm 过滤风扇 1 组 + 出风百叶 1 组）'
        : plan.heatLoadW < 700
          ? '加强强制风冷（配 250×250mm 大风量过滤风扇 2 组 + 温控开关）'
          : '建议配置柜顶/侧挂工业机柜空调（≥1000W 制冷量）';

  const dinRailMeters = Number(((rows.length * (chosen.plateW - 120)) / 1000 * 1.15).toFixed(1));
  const ductMeters = Number(((((rows.length + 1) * (chosen.plateW - 60) + 2 * (chosen.plateH - 60)) / 1000) * 1.15).toFixed(1));

  return {
    mountStyle: chosen.mountStyle,
    mountStyleZh: chosen.mountStyle === 'wall' ? '壁挂式电控箱' : '仿威图落地式电控柜',
    outerW: chosen.outerW,
    outerH: chosen.outerH,
    outerD: chosen.outerD,
    plateW: chosen.plateW,
    plateH: chosen.plateH,
    doubleDoor: chosen.doubleDoor,
    requiredPlateW,
    requiredPlateH,
    requiredDepth,
    utilizationPct,
    heatLoadW: plan.heatLoadW,
    coolingAdvice,
    dinRailMeters,
    ductMeters,
    specLabel: `${chosen.outerW}×${chosen.outerH}×${chosen.outerD} mm (${chosen.mountStyle === 'wall' ? '壁挂' : '落地'} · 内板 ${chosen.plateW}×${chosen.plateH})`,
    rowCount: rows.length,
  };
}

/**
 * Convert the Power Calculation Plan + Selected PLC Brand into a complete,
 * 1:1 millimeter-accurate 3D Cabinet Project with auto-laid-out rails, wire ducts,
 * real-sized components, door panel, and complete real-gauge auto-routed wiring!
 */
export function build3DProjectFromPowerPlan(
  state: PowerState,
  sum: SystemSummary,
  cabRec: CabinetSizeRecommendation,
  options: Build3DOptions = {}
): ProjectData {
  const autoWire = options.autoWire !== false;
  const includeDoorControls = options.includeDoorControls !== false;
  const strictUserParts = options.strictUserParts ?? false;
  const plcProf = getPlcProfile(state.config.plcProfileId);
  const plan = planCabinetRows(state, sum, strictUserParts);
  const activeRows = [plan.rowTopPower, plan.rowDrives, plan.rowControl, plan.rowTerminals].filter(r => r.length > 0);

  const W = cabRec.plateW;
  const H = cabRec.plateH;
  const marginX = 36;
  const ductW = 36;
  const ductDepth = 45;

  // Allocate vertical band heights proportionally so tall VFD/Servo rows get plenty of vertical space!
  const rawHeights = activeRows.map(r => {
    const isDrive = r === plan.rowDrives;
    const mh = measureRow(r).height;
    return mh + (isDrive ? 76 : 48);
  });
  const sumRawH = rawHeights.reduce((a, b) => a + b, 0);
  const topEdge = H - 34;
  const botEdge = 34;
  const availH = topEdge - botEdge;

  const ducts: WireDuct[] = [
    { id: 'VD_L', orientation: 'v', x1: marginX, y1: botEdge, x2: marginX, y2: topEdge, width: ductW, depth: ductDepth },
    { id: 'VD_R', orientation: 'v', x1: W - marginX, y1: botEdge, x2: W - marginX, y2: topEdge, width: ductW, depth: ductDepth },
  ];
  const rails: DinRail[] = [];
  const components: PlacedComponent[] = [];

  let cursorY = topEdge;
  ducts.push({ id: 'HD_0', orientation: 'h', x1: marginX, y1: Math.round(cursorY), x2: W - marginX, y2: Math.round(cursorY), width: ductW, depth: ductDepth });

  activeRows.forEach((row, rIdx) => {
    const bandH = (rawHeights[rIdx] / sumRawH) * availH;
    const railY = Math.round(cursorY - bandH / 2);
    cursorY -= bandH;

    ducts.push({
      id: `HD_${rIdx + 1}`,
      orientation: 'h',
      x1: marginX,
      y1: Math.round(cursorY),
      x2: W - marginX,
      y2: Math.round(cursorY),
      width: ductW,
      depth: ductDepth,
    });

    rails.push({
      id: `RAIL_${rIdx + 1}`,
      y: railY,
      xStart: marginX + ductW * 0.8,
      xEnd: W - marginX - ductW * 0.8,
    });

    // Distribute components cleanly across this rail's usable width
    const usableLeft = marginX + ductW + 18;
    const usableRight = W - marginX - ductW - 18;
    const usableW = usableRight - usableLeft;
    const widths = row.map(it => getPartSpec(it.model)?.widthMm ?? 50);
    const totalCompW = widths.reduce((a, b) => a + b, 0);
    const gap = row.length > 1 ? Math.min(28, Math.max(8, (usableW - totalCompW) / (row.length - 1))) : 0;
    const actualSpan = totalCompW + gap * Math.max(0, row.length - 1);
    let xPos = usableLeft + Math.max(0, (usableW - actualSpan) / 2);

    row.forEach((item, idx) => {
      const cw = widths[idx];
      const cx = Math.round(xPos + cw / 2);
      xPos += cw + gap;

      const spec = getPartSpec(item.model);
      components.push({
        id: `c_${item.tag.toLowerCase()}`,
        tag: item.tag,
        model: item.model,
        x: Math.max(usableLeft + 20, Math.min(usableRight - 20, cx)),
        y: railY,
        mount: item.mount,
        label: item.label,
        state:
          spec?.category === 'mccb' || spec?.category === 'mcb'
            ? { closed: true }
            : spec?.category === 'psu'
              ? { powered: true }
              : spec?.category === 'plc'
                ? { powered: false, leds: {} }
                : {},
      });
    });
  });

  // Add Cabinet Door Components (brand-matched HMI + standard control buttons/lamps)
  const doorComps: PlacedComponent[] = [
    { id: 'c_hmi', tag: 'HMI1', model: plcProf.hmiModel, x: Math.round(W * 0.5), y: Math.round(H * 0.76), mount: 'door', label: plcProf.hmiNameZh.slice(0, 10), state: { powered: false, leds: {} } },
    { id: 'c_hl1', tag: 'HL1', model: 'AD16-22DS-G', x: Math.round(W * 0.22), y: Math.round(H * 0.50), mount: 'door', label: '运行', state: { energized: false } },
    { id: 'c_hl2', tag: 'HL2', model: 'AD16-22DS-R', x: Math.round(W * 0.40), y: Math.round(H * 0.50), mount: 'door', label: '故障', state: { energized: false } },
    { id: 'c_hl3', tag: 'HL3', model: 'AD16-22DS-Y', x: Math.round(W * 0.58), y: Math.round(H * 0.50), mount: 'door', label: '就绪', state: { energized: false } },
    { id: 'c_sb0', tag: 'SB0', model: 'XB2-BS542', x: Math.round(W * 0.78), y: Math.round(H * 0.50), mount: 'door', label: '急停', state: { latched: false } },
    { id: 'c_sb1', tag: 'SB1', model: 'XB2-BA31', x: Math.round(W * 0.22), y: Math.round(H * 0.36), mount: 'door', label: '启动', state: { pressed: false } },
    { id: 'c_sb2', tag: 'SB2', model: 'XB2-BA42', x: Math.round(W * 0.40), y: Math.round(H * 0.36), mount: 'door', label: '停止', state: { pressed: false } },
    { id: 'c_sb3', tag: 'SB3', model: 'XB2-BA61', x: Math.round(W * 0.58), y: Math.round(H * 0.36), mount: 'door', label: '复位', state: { pressed: false } },
    { id: 'c_sa1', tag: 'SA1', model: 'XB2-BD21', x: Math.round(W * 0.78), y: Math.round(H * 0.36), mount: 'door', label: '手动/自动', state: { position: 1 } },
  ];
  if (includeDoorControls) {
    components.push(...doorComps);
  }

  // ============== GENERATE REAL AUTO-ROUTED WIRING NETLIST ==============
  const refs: ReferenceWire[] = [];
  const byTag = new Map(components.map(c => [c.tag, c]));
  const addRef = (
    wireNo: string,
    fromTag: string,
    fromTerm: string,
    toTag: string,
    toTerm: string,
    color: string,
    gauge: string,
    note: string
  ) => {
    const fc = byTag.get(fromTag);
    const tc = byTag.get(toTag);
    if (!fc || !tc) return;
    const fs = getPartSpec(fc.model);
    const ts = getPartSpec(tc.model);
    if (!fs?.terminals.some(t => t.id === fromTerm) || !ts?.terminals.some(t => t.id === toTerm)) return;
    refs.push({ wireNo, fromTag, fromTerm, toTag, toTerm, color, gauge, note });
  };

  // 1. Main Breaker QF0 -> PSU Breaker -> PS1 (AC220V + PE)
  const psuMcb = plan.rowTopPower.find(p => p.circuitMeta?.role === 'psu_mcb');
  const mainGauge = `${Math.min(6, Math.max(1.5, sum.mainWire?.size ?? 2.5))} mm²`;
  if (psuMcb) {
    addRef('AC-L1', 'QF0', '2', psuMcb.tag, '1', '#1e293b', mainGauge, `总开关 L → ${psuMcb.tag}`);
    addRef('AC-N1', 'QF0', '4', psuMcb.tag, '3', '#0284c7', mainGauge, `总开关 N → ${psuMcb.tag}`);
    addRef('AC-L2', psuMcb.tag, '2', 'PS1', 'L', '#1e293b', '1.5 mm²', `${psuMcb.tag} → 开关电源 AC L`);
    addRef('AC-N2', psuMcb.tag, '4', 'PS1', 'N', '#0284c7', '1.5 mm²', `${psuMcb.tag} → 开关电源 AC N`);
  }
  addRef('PE-01', 'QF0', '6', 'PE1', 'PE1', '#16a34a', '2.5 mm²', '总进线 PE → PE 铜排');
  addRef('PE-PS1', 'PE1', 'PE2', 'PS1', 'PE', '#16a34a', '1.5 mm²', 'PE 铜排 → 开关电源接地');

  // 2. Main Breaker QF0 -> Branch Breakers -> VFDs / Servos / SSRs / KM1 -> X1 Power Terminals
  let branchIdx = 1;
  let x1Slot = 1;
  const branchMcbs = plan.rowTopPower.filter(p => p.circuitMeta?.role === 'branch_mcb');
  for (const bm of branchMcbs) {
    const g = bm.circuitMeta?.wireGauge ?? '1.5 mm²';
    const is3P = bm.model.includes('3P');
    addRef(`L1-${branchIdx}`, 'QF0', '2', bm.tag, '1', '#d97706', g, `主电源 L1 → ${bm.tag}`);
    addRef(`L2-${branchIdx}`, 'QF0', '4', bm.tag, '3', '#059669', g, `主电源 L2/N → ${bm.tag}`);
    if (is3P) {
      addRef(`L3-${branchIdx}`, 'QF0', '2', bm.tag, '5', '#dc2626', g, `主电源 L3 → ${bm.tag}`);
    }

    // Match downstream drive or contactor from same sourceItemId & unitIdx
    const downDrive = plan.rowDrives.find(
      d => d.circuitMeta?.sourceItemId === bm.circuitMeta?.sourceItemId && d.circuitMeta?.unitIdx === bm.circuitMeta?.unitIdx
    );
    if (downDrive) {
      if (downDrive.model.startsWith('VFD')) {
        addRef(`P${branchIdx}-R`, bm.tag, '2', downDrive.tag, 'R', '#d97706', g, `${bm.tag} → ${downDrive.tag} R`);
        addRef(`P${branchIdx}-S`, bm.tag, '4', downDrive.tag, 'S', '#059669', g, `${bm.tag} → ${downDrive.tag} S`);
        if (is3P) addRef(`P${branchIdx}-T`, bm.tag, '6', downDrive.tag, 'T', '#dc2626', g, `${bm.tag} → ${downDrive.tag} T`);
        addRef(`PE-${downDrive.tag}`, 'PE1', 'PE3', downDrive.tag, 'PE', '#16a34a', '1.5 mm²', `PE → ${downDrive.tag}`);
        if (x1Slot <= 8) {
          addRef(`${downDrive.tag}-U`, downDrive.tag, 'U', 'X1', `${x1Slot}A`, '#1e293b', g, `${downDrive.tag} U → X1:${x1Slot}`);
          addRef(`${downDrive.tag}-V`, downDrive.tag, 'V', 'X1', `${x1Slot + 1}A`, '#1e293b', g, `${downDrive.tag} V → X1:${x1Slot + 1}`);
          x1Slot += 2;
        }
      } else if (downDrive.model.startsWith('SRV')) {
        addRef(`P${branchIdx}-L1`, bm.tag, '2', downDrive.tag, 'L1', '#d97706', g, `${bm.tag} → ${downDrive.tag} L1`);
        addRef(`P${branchIdx}-L2`, bm.tag, '4', downDrive.tag, 'L2', '#059669', g, `${bm.tag} → ${downDrive.tag} L2`);
        if (x1Slot <= 8) {
          addRef(`${downDrive.tag}-U`, downDrive.tag, 'U', 'X1', `${x1Slot}A`, '#4f46e5', g, `${downDrive.tag} U → X1:${x1Slot}`);
          x1Slot += 1;
        }
      } else if (downDrive.model.startsWith('SSR')) {
        addRef(`P${branchIdx}-1`, bm.tag, '2', downDrive.tag, '1', '#d97706', g, `${bm.tag} → ${downDrive.tag} 1`);
        addRef(`P${branchIdx}-3`, bm.tag, '4', downDrive.tag, '3', '#059669', g, `${bm.tag} → ${downDrive.tag} 3`);
      }
    }
    branchIdx++;
  }

  // Also wire branch MCBs -> KM contactors (if user chose DOL motor/contactor!) -> X1
  for (const bm of branchMcbs) {
    const g = bm.circuitMeta?.wireGauge ?? '1.5 mm²';
    const downKm = plan.rowControl.find(
      c => c.circuitMeta?.role === 'km' && c.circuitMeta?.sourceItemId === bm.circuitMeta?.sourceItemId && c.circuitMeta?.unitIdx === bm.circuitMeta?.unitIdx
    );
    if (downKm) {
      addRef(`KM-${downKm.tag}-1`, bm.tag, '2', downKm.tag, '1L1', '#d97706', g, `${bm.tag} → ${downKm.tag} 1L1`);
      addRef(`KM-${downKm.tag}-3`, bm.tag, '4', downKm.tag, '3L2', '#059669', g, `${bm.tag} → ${downKm.tag} 3L2`);
      if (bm.model.includes('3P')) {
        addRef(`KM-${downKm.tag}-5`, bm.tag, '6', downKm.tag, '5L3', '#dc2626', g, `${bm.tag} → ${downKm.tag} 5L3`);
      }
      if (x1Slot <= 8) {
        addRef(`${downKm.tag}-T1`, downKm.tag, '2T1', 'X1', `${x1Slot}A`, '#1e293b', g, `${downKm.tag} 2T1 → X1:${x1Slot}`);
        addRef(`${downKm.tag}-T2`, downKm.tag, '4T2', 'X1', `${x1Slot + 1}A`, '#1e293b', g, `${downKm.tag} 4T2 → X1:${x1Slot + 1}`);
        x1Slot += 2;
      }
    }
  }

  // 3. DC24V / 0V Bus (PS1 -> QF_DC -> X2:1-2 (24V+) & X2:3-4 (0V))
  const plcSpec = getPartSpec(plcProf.model)!;
  const plcPosTerm = plcSpec.plcPower?.pos ?? 'L+';
  const plcNegTerm = plcSpec.plcPower?.neg ?? 'M';
  const plcDiCom = plcSpec.plcDiCom ?? '1M';
  const plcDqPwr = plcSpec.plcDqPower ?? '3L+';
  const diTerm = (i: number) => plcSpec.terminals.find(t => t.plcAddr === `I0.${i}`)?.id ?? `I0.${i}`;
  const dqTerm = (i: number) => plcSpec.terminals.find(t => t.plcAddr === `Q0.${i}`)?.id ?? `Q0.${i}`;

  addRef('24V-0', 'PS1', '+V1', 'QF_DC', '1', '#1d4ed8', '1.5 mm²', 'DC24V+ → 直流空开 QF_DC');
  addRef('24V-1', 'QF_DC', '2', 'X2', '1A', '#1d4ed8', '1.5 mm²', 'QF_DC → 24V+ 分配端子 X2:1');
  addRef('24V-2', 'X2', '1A', 'X2', '2A', '#1d4ed8', '1.5 mm²', '24V+ 短接排 X2:1-2');
  addRef('24V-PLC', 'X2', '1A', 'A1', plcPosTerm, '#1d4ed8', '1.0 mm²', `24V+ → PLC ${plcPosTerm}`);
  addRef('24V-DQ', 'X2', '2A', 'A1', plcDqPwr, '#1d4ed8', '1.0 mm²', `24V+ → PLC 输出公共 ${plcDqPwr}`);

  addRef('0V-1', 'PS1', '-V1', 'X2', '3A', '#38bdf8', '1.5 mm²', 'DC0V → 0V 分配端子 X2:3');
  addRef('0V-2', 'X2', '3A', 'X2', '4A', '#38bdf8', '1.5 mm²', '0V 短接排 X2:3-4');
  addRef('0V-PLC', 'X2', '3A', 'A1', plcNegTerm, '#38bdf8', '1.0 mm²', `0V → PLC ${plcNegTerm}`);
  addRef('0V-DI', 'X2', '3A', 'A1', plcDiCom, '#38bdf8', '0.75 mm²', `0V → PLC 输入公共 ${plcDiCom}`);
  if (plcSpec.terminals.some(t => t.id === '3M')) {
    addRef('0V-DQ', 'X2', '4A', 'A1', '3M', '#38bdf8', '0.75 mm²', '0V → PLC 3M');
  }

  // 4. Door Controls -> PLC DI (works across Siemens I0.0..I0.4, Mitsubishi X0..X4, Inovance X0..X4!)
  addRef('24V-D1', 'X2', '2B', 'SB1', '3', '#1d4ed8', '0.75 mm²', '24V+ → 柜门启动按钮 SB1');
  addRef('24V-D2', 'SB1', '3', 'SB2', '1', '#1d4ed8', '0.75 mm²', '24V+ → 停止按钮 SB2');
  addRef('24V-D3', 'SB2', '1', 'SB0', '1', '#1d4ed8', '0.75 mm²', '24V+ → 急停按钮 SB0');
  addRef('24V-D4', 'SB0', '1', 'SA1', '3', '#1d4ed8', '0.75 mm²', '24V+ → 手自动旋钮 SA1');
  addRef('24V-D5', 'SA1', '3', 'SB3', '3', '#1d4ed8', '0.75 mm²', '24V+ → 复位按钮 SB3');

  addRef('DI-0', 'SB1', '4', 'A1', diTerm(0), '#2563eb', '0.75 mm²', `启动按钮 NO → PLC ${diTerm(0)}`);
  addRef('DI-1', 'SB2', '2', 'A1', diTerm(1), '#2563eb', '0.75 mm²', `停止按钮 NC → PLC ${diTerm(1)}`);
  addRef('DI-2', 'SB0', '2', 'A1', diTerm(2), '#ef4444', '0.75 mm²', `急停按钮 NC → PLC ${diTerm(2)}`);
  addRef('DI-3', 'SA1', '4', 'A1', diTerm(3), '#2563eb', '0.75 mm²', `手自动旋钮 → PLC ${diTerm(3)}`);
  addRef('DI-4', 'SB3', '4', 'A1', diTerm(4), '#2563eb', '0.75 mm²', `故障复位 NO → PLC ${diTerm(4)}`);

  // 5. KM1 Feedback, FR1 Overload, SQ1 Sensor -> PLC DI (5, 6, 7)
  addRef('24V-FB', 'X2', '2A', 'KM1', '13NO', '#1d4ed8', '0.75 mm²', '24V+ → KM1 13NO');
  addRef('03502', 'KM1', '14NO', 'X2', '5A', '#f59e0b', '0.75 mm²', 'KM1 反馈 → X2:5');
  addRef('DI-5', 'X2', '6A', 'A1', diTerm(5), '#f59e0b', '0.75 mm²', `运行反馈 X2:6 → PLC ${diTerm(5)}`);
  addRef('24V-FR', 'X2', '2A', 'FR1', '95NC', '#1d4ed8', '0.75 mm²', '24V+ → 热继 FR1 95NC');
  addRef('DI-6', 'FR1', '96NC', 'A1', diTerm(6), '#ef4444', '0.75 mm²', `热继正常 → PLC ${diTerm(6)}`);
  addRef('DI-7', 'X2', '7A', 'A1', diTerm(7), '#8b5cf6', '0.5 mm²', `现场传感器 SQ1 → PLC ${diTerm(7)}`);

  // 6. PLC DQ (0..4) -> KM1, KA1, Door Lamps HL1/HL2/HL3
  addRef('05301', 'A1', dqTerm(0), 'KM1', 'A1', '#2563eb', '0.75 mm²', `PLC ${dqTerm(0)} → KM1 线圈 A1`);
  addRef('0V-KM1', 'KM1', 'A2', 'X2', '4A', '#38bdf8', '0.75 mm²', 'KM1 线圈 A2 → 0V');
  addRef('05302', 'A1', dqTerm(1), 'KA1', 'A1', '#2563eb', '0.75 mm²', `PLC ${dqTerm(1)} → KA1 线圈 A1`);
  addRef('0V-KA1', 'KA1', 'A2', 'X2', '4A', '#38bdf8', '0.75 mm²', 'KA1 线圈 A2 → 0V');

  addRef('DQ-2', 'A1', dqTerm(2), 'HL1', 'X1', '#22c55e', '0.75 mm²', `PLC ${dqTerm(2)} → 绿色运行灯 HL1`);
  addRef('DQ-3', 'A1', dqTerm(3), 'HL2', 'X1', '#ef4444', '0.75 mm²', `PLC ${dqTerm(3)} → 红色故障灯 HL2`);
  addRef('DQ-4', 'A1', dqTerm(4), 'HL3', 'X1', '#f59e0b', '0.75 mm²', `PLC ${dqTerm(4)} → 黄色就绪灯 HL3`);
  addRef('0V-HL1', 'HL1', 'X2', 'X2', '4B', '#38bdf8', '0.75 mm²', '指示灯公共 0V → X2:4');
  addRef('0V-HL2', 'HL2', 'X2', 'HL1', 'X2', '#38bdf8', '0.75 mm²', 'HL2 0V 串接');
  addRef('0V-HL3', 'HL3', 'X2', 'HL2', 'X2', '#38bdf8', '0.75 mm²', 'HL3 0V 串接');

  const cabinet: CabinetConfig = {
    name: `${state.config.projectName} (${cabRec.outerW}×${cabRec.outerH}×${cabRec.outerD}mm)`,
    plateWidth: W,
    plateHeight: H,
    depth: cabRec.outerD,
    outerWidth: cabRec.outerW,
    outerHeight: cabRec.outerH,
    mountStyle: cabRec.mountStyle,
    plcBrand: plcProf.brand,
    plcModel: plcProf.model,
    heatLoadW: cabRec.heatLoadW,
    rails,
    ducts,
  };

  const fieldDevices: FieldDevice[] = [
    {
      id: 'fd_fbk',
      tag: 'FBK_LINK',
      nameZh: `KM1 投运反馈回路 (X2:5↔X2:6 → ${diTerm(5)})`,
      kind: 'feedback_auto',
      compTag: 'X2',
      termA: '5B',
      termB: '6B',
      linkedContactorTag: 'KM1',
      faultOpen: false,
      active: true,
      description: '断开可测试 5 秒启动超时报警',
    },
    {
      id: 'fd_sq1',
      tag: 'SQ1',
      nameZh: `现场到位光电传感器 (X2:7 → ${diTerm(7)})`,
      kind: 'input_switch',
      compTag: 'X2',
      termA: '2B',
      termB: '7B',
      active: false,
      description: '自动模式 + 电机运行时触发 KA1 吸合',
    },
  ];

  const wires = autoWire ? buildWiresFromReference(components, refs) : [];

  return {
    version: 2,
    cabinet,
    components,
    wires,
    referenceWires: refs,
    fieldDevices,
  };
}
