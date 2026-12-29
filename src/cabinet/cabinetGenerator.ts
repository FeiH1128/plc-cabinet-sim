import {
  CabinetConfig,
  DinRail,
  FieldDevice,
  PlacedComponent,
  ProjectData,
  ReferenceWire,
  Wire,
  WireDuct,
} from '../types';

/**
 * Parametrically generate cabinet backplate, DIN rails, and slotted wire ducts
 * from user-specified inner backplate dimensions (mm).
 */
export function generateCabinetConfig(
  plateWidth: number,
  plateHeight: number,
  depth = 300,
  name?: string
): CabinetConfig {
  const W = Math.max(400, Math.min(1400, Math.round(plateWidth)));
  const H = Math.max(500, Math.min(1800, Math.round(plateHeight)));
  const D = Math.max(220, Math.min(600, Math.round(depth)));

  const marginX = 32;
  const ductW = 36;
  const ductDepth = 45;

  // Determine number of DIN rail rows based on plate height
  const rowCount = H < 620 ? 2 : H <= 950 ? 3 : H <= 1300 ? 4 : 5;
  const usableTop = H - 34;
  const usableBottom = 34;
  const step = (usableTop - usableBottom) / rowCount;

  const ducts: WireDuct[] = [];
  const rails: DinRail[] = [];

  // Left and right vertical trunking ducts
  const leftX = marginX;
  const rightX = W - marginX;
  ducts.push({
    id: 'VD_L',
    orientation: 'v',
    x1: leftX,
    y1: usableBottom,
    x2: leftX,
    y2: usableTop,
    width: ductW,
    depth: ductDepth,
  });
  ducts.push({
    id: 'VD_R',
    orientation: 'v',
    x1: rightX,
    y1: usableBottom,
    x2: rightX,
    y2: usableTop,
    width: ductW,
    depth: ductDepth,
  });

  // Horizontal wire ducts (rowCount + 1 ducts separating every DIN rail)
  for (let i = 0; i <= rowCount; i++) {
    const y = Math.round(usableTop - i * step);
    ducts.push({
      id: `HD_${i}`,
      orientation: 'h',
      x1: leftX,
      y1: y,
      x2: rightX,
      y2: y,
      width: ductW,
      depth: ductDepth,
    });
  }

  // DIN-35 rails centered vertically between consecutive horizontal ducts
  for (let i = 0; i < rowCount; i++) {
    const yTop = usableTop - i * step;
    const yBot = usableTop - (i + 1) * step;
    const railY = Math.round((yTop + yBot) / 2);
    rails.push({
      id: `RAIL_${i + 1}`,
      y: railY,
      xStart: leftX + ductW * 0.75,
      xEnd: rightX - ductW * 0.75,
    });
  }

  return {
    name: name ?? `控制柜 ${W}×${H}×${D} mm`,
    plateWidth: W,
    plateHeight: H,
    depth: D,
    rails,
    ducts,
  };
}

export const DEFAULT_REFERENCE_WIRES: ReferenceWire[] = [
  // === 1. AC220V 主电源回路 ===
  { wireNo: 'AC-L1', fromTag: 'QF0', fromTerm: '2', toTag: 'QF1', toTerm: '1', color: '#1e293b', gauge: '2.5 mm²', note: '总开关出线 L → 电源微断 QF1' },
  { wireNo: 'AC-N1', fromTag: 'QF0', fromTerm: '4', toTag: 'QF1', toTerm: '3', color: '#0284c7', gauge: '2.5 mm²', note: '总开关出线 N → 电源微断 QF1' },
  { wireNo: 'AC-L2', fromTag: 'QF1', fromTerm: '2', toTag: 'PS1', toTerm: 'L', color: '#1e293b', gauge: '1.5 mm²', note: 'QF1 → 开关电源 AC L' },
  { wireNo: 'AC-N2', fromTag: 'QF1', fromTerm: '4', toTag: 'PS1', toTerm: 'N', color: '#0284c7', gauge: '1.5 mm²', note: 'QF1 → 开关电源 AC N' },
  { wireNo: 'PE-01', fromTag: 'QF0', fromTerm: '6', toTag: 'PS1', toTerm: 'PE', color: '#16a34a', gauge: '2.5 mm²', note: '保护接地 PE → 开关电源' },

  // === 2. DC24V / 0V 母线与 PLC 供电 ===
  { wireNo: '24V-0', fromTag: 'PS1', fromTerm: '+V1', toTag: 'QF2', toTerm: '1', color: '#1d4ed8', gauge: '1.5 mm²', note: 'DC24V+ → 直流微断 QF2' },
  { wireNo: '24V-1', fromTag: 'QF2', fromTerm: '2', toTag: 'X1', toTerm: '1A', color: '#1d4ed8', gauge: '1.5 mm²', note: 'QF2 出线 → 24V+ 分配端子 X1:1' },
  { wireNo: '24V-2', fromTag: 'X1', fromTerm: '1A', toTag: 'X1', toTerm: '2A', color: '#1d4ed8', gauge: '1.5 mm²', note: '24V+ 端子排短接 X1:1-2' },
  { wireNo: '24V-PLC', fromTag: 'X1', fromTerm: '1A', toTag: 'A1', toTerm: 'L+', color: '#1d4ed8', gauge: '1.0 mm²', note: '24V+ → S7-1200 CPU L+' },
  { wireNo: '24V-DQ', fromTag: 'X1', fromTerm: '2A', toTag: 'A1', toTerm: '3L+', color: '#1d4ed8', gauge: '1.0 mm²', note: '24V+ → S7-1200 DQ 公共电源 3L+' },
  { wireNo: '0V-1', fromTag: 'PS1', fromTerm: '-V1', toTag: 'X1', toTerm: '3A', color: '#38bdf8', gauge: '1.5 mm²', note: 'DC0V → 0V 分配端子 X1:3' },
  { wireNo: '0V-2', fromTag: 'X1', fromTerm: '3A', toTag: 'X1', toTerm: '4A', color: '#38bdf8', gauge: '1.5 mm²', note: '0V 端子排短接 X1:3-4' },
  { wireNo: '0V-PLC', fromTag: 'X1', fromTerm: '3A', toTag: 'A1', toTerm: 'M', color: '#38bdf8', gauge: '1.0 mm²', note: '0V → S7-1200 CPU M' },
  { wireNo: '0V-DI', fromTag: 'X1', fromTerm: '3A', toTag: 'A1', toTerm: '1M', color: '#38bdf8', gauge: '0.75 mm²', note: '0V → S7-1200 DI 公共端 1M' },
  { wireNo: '0V-DQ', fromTag: 'X1', fromTerm: '4A', toTag: 'A1', toTerm: '3M', color: '#38bdf8', gauge: '0.75 mm²', note: '0V → S7-1200 DQ 0V 3M' },

  // === 3. 柜门按钮 & 开关 → PLC 输入 (I0.0 ~ I0.4) ===
  { wireNo: '24V-D1', fromTag: 'X1', fromTerm: '2B', toTag: 'SB1', toTerm: '3', color: '#1d4ed8', gauge: '0.75 mm²', note: '24V+ → 柜门启动按钮 SB1' },
  { wireNo: '24V-D2', fromTag: 'SB1', fromTerm: '3', toTag: 'SB2', toTerm: '1', color: '#1d4ed8', gauge: '0.75 mm²', note: '24V+ 串接 → 停止按钮 SB2' },
  { wireNo: '24V-D3', fromTag: 'SB2', fromTerm: '1', toTag: 'SB0', toTerm: '1', color: '#1d4ed8', gauge: '0.75 mm²', note: '24V+ 串接 → 急停按钮 SB0' },
  { wireNo: '24V-D4', fromTag: 'SB0', fromTerm: '1', toTag: 'SA1', toTerm: '3', color: '#1d4ed8', gauge: '0.75 mm²', note: '24V+ 串接 → 手自动旋钮 SA1' },
  { wireNo: '24V-D5', fromTag: 'SA1', fromTerm: '3', toTag: 'SB3', toTerm: '3', color: '#1d4ed8', gauge: '0.75 mm²', note: '24V+ 串接 → 复位按钮 SB3' },

  { wireNo: 'I00', fromTag: 'SB1', fromTerm: '4', toTag: 'A1', toTerm: 'I0.0', color: '#2563eb', gauge: '0.75 mm²', note: '启动按钮 NO → PLC I0.0' },
  { wireNo: 'I01', fromTag: 'SB2', fromTerm: '2', toTag: 'A1', toTerm: 'I0.1', color: '#2563eb', gauge: '0.75 mm²', note: '停止按钮 NC → PLC I0.1' },
  { wireNo: 'I02', fromTag: 'SB0', fromTerm: '2', toTag: 'A1', toTerm: 'I0.2', color: '#ef4444', gauge: '0.75 mm²', note: '急停按钮 NC → PLC I0.2' },
  { wireNo: 'I03', fromTag: 'SA1', fromTerm: '4', toTag: 'A1', toTerm: 'I0.3', color: '#2563eb', gauge: '0.75 mm²', note: '手/自动旋钮 → PLC I0.3' },
  { wireNo: 'I04', fromTag: 'SB3', fromTerm: '4', toTag: 'A1', toTerm: 'I0.4', color: '#2563eb', gauge: '0.75 mm²', note: '故障复位 NO → PLC I0.4' },

  // === 4. 柜内与现场反馈 → PLC 输入 (I0.5 ~ I0.7) ===
  { wireNo: '24V-FB', fromTag: 'X1', fromTerm: '2A', toTag: 'KM1', toTerm: '13NO', color: '#1d4ed8', gauge: '0.75 mm²', note: '24V+ → KM1 辅助触点 13NO' },
  { wireNo: '03502', fromTag: 'KM1', fromTerm: '14NO', toTag: 'X1', toTerm: '5A', color: '#f59e0b', gauge: '0.75 mm²', note: 'KM1 运行反馈 → X1:5 (经可注入故障点)' },
  { wireNo: 'I05', fromTag: 'X1', fromTerm: '6A', toTag: 'A1', toTerm: 'I0.5', color: '#f59e0b', gauge: '0.75 mm²', note: '运行反馈回线 X1:6 → PLC I0.5' },
  { wireNo: '24V-FR', fromTag: 'X1', fromTerm: '2A', toTag: 'FR1', toTerm: '95NC', color: '#1d4ed8', gauge: '0.75 mm²', note: '24V+ → 热继 FR1 95NC' },
  { wireNo: 'I06', fromTag: 'FR1', fromTerm: '96NC', toTag: 'A1', toTerm: 'I0.6', color: '#ef4444', gauge: '0.75 mm²', note: '热继正常信号 96NC → PLC I0.6' },
  { wireNo: 'I07', fromTag: 'X1', fromTerm: '7A', toTag: 'A1', toTerm: 'I0.7', color: '#8b5cf6', gauge: '0.75 mm²', note: '现场到位传感器 SQ1 (X1:7) → PLC I0.7' },

  // === 5. PLC 输出 (Q0.0 ~ Q0.4) → 接触器 / 继电器 / 柜门指示灯 ===
  { wireNo: '05301', fromTag: 'A1', fromTerm: 'Q0.0', toTag: 'KM1', toTerm: 'A1', color: '#2563eb', gauge: '0.75 mm²', note: 'PLC Q0.0 → KM1 接触器线圈 A1' },
  { wireNo: '0V-KM1', fromTag: 'KM1', fromTerm: 'A2', toTag: 'X1', toTerm: '4A', color: '#38bdf8', gauge: '0.75 mm²', note: 'KM1 线圈 A2 → 0V' },
  { wireNo: '05302', fromTag: 'A1', fromTerm: 'Q0.1', toTag: 'KA1', toTerm: 'A1', color: '#2563eb', gauge: '0.75 mm²', note: 'PLC Q0.1 → 中间继电器 KA1 线圈 A1' },
  { wireNo: '0V-KA1', fromTag: 'KA1', fromTerm: 'A2', toTag: 'X1', toTerm: '4A', color: '#38bdf8', gauge: '0.75 mm²', note: 'KA1 线圈 A2 → 0V' },

  { wireNo: 'Q02', fromTag: 'A1', fromTerm: 'Q0.2', toTag: 'HL1', toTerm: 'X1', color: '#22c55e', gauge: '0.75 mm²', note: 'PLC Q0.2 → 绿色运行灯 HL1' },
  { wireNo: 'Q03', fromTag: 'A1', fromTerm: 'Q0.3', toTag: 'HL2', toTerm: 'X1', color: '#ef4444', gauge: '0.75 mm²', note: 'PLC Q0.3 → 红色故障灯 HL2' },
  { wireNo: 'Q04', fromTag: 'A1', fromTerm: 'Q0.4', toTag: 'HL3', toTerm: 'X1', color: '#f59e0b', gauge: '0.75 mm²', note: 'PLC Q0.4 → 黄色就绪灯 HL3' },
  { wireNo: '0V-HL1', fromTag: 'HL1', fromTerm: 'X2', toTag: 'X1', toTerm: '4B', color: '#38bdf8', gauge: '0.75 mm²', note: '指示灯公共 0V → X1:4' },
  { wireNo: '0V-HL2', fromTag: 'HL2', fromTerm: 'X2', toTag: 'HL1', toTerm: 'X2', color: '#38bdf8', gauge: '0.75 mm²', note: 'HL2 0V 串接至 HL1' },
  { wireNo: '0V-HL3', fromTag: 'HL3', fromTerm: 'X2', toTag: 'HL2', toTerm: 'X2', color: '#38bdf8', gauge: '0.75 mm²', note: 'HL3 0V 串接至 HL2' },
];

export function buildWiresFromReference(
  components: PlacedComponent[],
  refs: ReferenceWire[]
): Wire[] {
  const byTag = new Map(components.map(c => [c.tag, c]));
  const wires: Wire[] = [];
  refs.forEach((r, idx) => {
    const fc = byTag.get(r.fromTag);
    const tc = byTag.get(r.toTag);
    if (!fc || !tc) return;
    wires.push({
      id: `w_${idx + 1}_${r.wireNo}`,
      wireNo: r.wireNo,
      from: { compId: fc.id, termId: r.fromTerm },
      to: { compId: tc.id, termId: r.toTerm },
      color: r.color,
      gauge: r.gauge,
      note: r.note,
    });
  });
  return wires;
}

/**
 * Create a complete, ready-to-run S7-1200 industrial control cabinet project.
 */
export function createDefaultProject(
  plateWidth = 650,
  plateHeight = 760,
  depth = 300,
  prewired = true
): ProjectData {
  const cabinet = generateCabinetConfig(plateWidth, plateHeight, depth);
  const r0 = cabinet.rails[0]?.y ?? Math.round(plateHeight * 0.78);
  const r1 = cabinet.rails[1]?.y ?? Math.round(plateHeight * 0.48);
  const r2 = cabinet.rails[Math.min(2, cabinet.rails.length - 1)]?.y ?? Math.round(plateHeight * 0.18);

  const W = cabinet.plateWidth;
  const H = cabinet.plateHeight;

  const components: PlacedComponent[] = [
    // Row 1: Power & Breakers
    { id: 'c_qf0', tag: 'QF0', model: 'NSX100F', x: Math.round(W * 0.2), y: r0, mount: 'plate', label: '进线总开关', state: { closed: true } },
    { id: 'c_qf1', tag: 'QF1', model: 'iC65N-2P-C10A', x: Math.round(W * 0.43), y: r0, mount: 'rail', label: '开关电源空开', state: { closed: true } },
    { id: 'c_qf2', tag: 'QF2', model: 'iC65N-1P-C6A', x: Math.round(W * 0.56), y: r0, mount: 'rail', label: 'DC24V 空开', state: { closed: true } },
    { id: 'c_ps1', tag: 'PS1', model: 'NDR-240-24', x: Math.round(W * 0.78), y: r0, mount: 'rail', label: 'DC24V 电源', state: { powered: true } },

    // Row 2: S7-1200 PLC + Contactors + Relays
    { id: 'c_a1', tag: 'A1', model: '6ES7 214-1AG40-0XB0', x: Math.round(W * 0.25), y: r1, mount: 'rail', label: 'CPU 1214C', state: { powered: false, leds: {} } },
    { id: 'c_km1', tag: 'KM1', model: 'LC1D12BD', x: Math.round(W * 0.54), y: r1, mount: 'rail', label: '主电机接触器', state: { energized: false } },
    { id: 'c_fr1', tag: 'FR1', model: 'LRD08', x: Math.round(W * 0.69), y: r1, mount: 'rail', label: '热过载继电器', state: { tripped: false } },
    { id: 'c_ka1', tag: 'KA1', model: 'MY2N-GS-24VDC', x: Math.round(W * 0.83), y: r1, mount: 'rail', label: '辅助中间继电器', state: { energized: false } },

    // Row 3: Terminal Strip X1
    { id: 'c_x1', tag: 'X1', model: 'UK-2.5B-10', x: Math.round(W * 0.5), y: r2, mount: 'rail', label: '公共/现场端子排', state: {} },

    // Door Panel Components (x, y in mm from bottom-left of door face)
    { id: 'c_hmi', tag: 'HMI1', model: 'KTP700-Basic', x: Math.round(W * 0.5), y: Math.round(H * 0.76), mount: 'door', label: '操作触摸屏', state: { powered: false, leds: {} } },
    { id: 'c_hl1', tag: 'HL1', model: 'AD16-22DS-G', x: Math.round(W * 0.22), y: Math.round(H * 0.51), mount: 'door', label: '运行', state: { energized: false } },
    { id: 'c_hl2', tag: 'HL2', model: 'AD16-22DS-R', x: Math.round(W * 0.40), y: Math.round(H * 0.51), mount: 'door', label: '故障', state: { energized: false } },
    { id: 'c_hl3', tag: 'HL3', model: 'AD16-22DS-Y', x: Math.round(W * 0.58), y: Math.round(H * 0.51), mount: 'door', label: '就绪', state: { energized: false } },
    { id: 'c_sb0', tag: 'SB0', model: 'XB2-BS542', x: Math.round(W * 0.78), y: Math.round(H * 0.51), mount: 'door', label: '急停', state: { latched: false } },

    { id: 'c_sb1', tag: 'SB1', model: 'XB2-BA31', x: Math.round(W * 0.22), y: Math.round(H * 0.36), mount: 'door', label: '启动', state: { pressed: false } },
    { id: 'c_sb2', tag: 'SB2', model: 'XB2-BA42', x: Math.round(W * 0.40), y: Math.round(H * 0.36), mount: 'door', label: '停止', state: { pressed: false } },
    { id: 'c_sb3', tag: 'SB3', model: 'XB2-BA61', x: Math.round(W * 0.58), y: Math.round(H * 0.36), mount: 'door', label: '复位', state: { pressed: false } },
    { id: 'c_sa1', tag: 'SA1', model: 'XB2-BD21', x: Math.round(W * 0.78), y: Math.round(H * 0.36), mount: 'door', label: '手动/自动', state: { position: 1 } },
  ];

  // Field devices wired to terminal strip X1 bottom side
  const fieldDevices: FieldDevice[] = [
    {
      id: 'fd_fbk',
      tag: 'FBK_LINK',
      nameZh: 'KM1 投运反馈回路 (X1:5↔X1:6)',
      kind: 'feedback_auto',
      compTag: 'X1',
      termA: '5B',
      termB: '6B',
      linkedContactorTag: 'KM1',
      faultOpen: false,
      active: true,
      description: '默认闭合，将 KM1 14NO 反馈送至 PLC I0.5；点击可“断开反馈故障”测试 5 秒启动超时报警',
    },
    {
      id: 'fd_sq1',
      tag: 'SQ1',
      nameZh: '现场物料/液位到位传感器 (I0.7)',
      kind: 'input_switch',
      compTag: 'X1',
      termA: '2B',
      termB: '7B',
      active: false,
      description: '闭合时将 X1:2 (24V+) 接通至 X1:7 → PLC I0.7；在自动模式且电机运行时触发 KA1 吸合',
    },
  ];

  const wires = prewired ? buildWiresFromReference(components, DEFAULT_REFERENCE_WIRES) : [];

  return {
    version: 1,
    cabinet,
    components,
    wires,
    referenceWires: DEFAULT_REFERENCE_WIRES,
    fieldDevices,
  };
}

/**
 * Rebuild cabinet shell/rails/ducts for a new inner backplate size while clamping
 * existing components cleanly onto the new rails and door dimensions.
 */
export function resizeProjectCabinet(
  project: ProjectData,
  plateWidth: number,
  plateHeight: number,
  depth: number
): ProjectData {
  const oldW = project.cabinet.plateWidth;
  const oldH = project.cabinet.plateHeight;
  const nextCab = generateCabinetConfig(plateWidth, plateHeight, depth);

  const nextComps = project.components.map(c => {
    const rx = c.x / oldW;
    const ry = c.y / oldH;
    let nx = Math.round(rx * nextCab.plateWidth);
    let ny = Math.round(ry * nextCab.plateHeight);

    if (c.mount === 'rail' && nextCab.rails.length > 0) {
      // Snap to nearest DIN rail
      let bestRail = nextCab.rails[0];
      let bestDist = Infinity;
      for (const r of nextCab.rails) {
        const d = Math.abs(r.y - ny);
        if (d < bestDist) {
          bestDist = d;
          bestRail = r;
        }
      }
      ny = bestRail.y;
      nx = Math.max(bestRail.xStart + 25, Math.min(bestRail.xEnd - 25, nx));
    } else {
      nx = Math.max(45, Math.min(nextCab.plateWidth - 45, nx));
      ny = Math.max(45, Math.min(nextCab.plateHeight - 45, ny));
    }
    return { ...c, x: nx, y: ny };
  });

  return {
    ...project,
    cabinet: nextCab,
    components: nextComps,
  };
}
