import { ComponentSpec, TerminalDef } from '../types';

function makePlc1214Terminals(): TerminalDef[] {
  const terms: TerminalDef[] = [];
  // Top row (y = +44mm): Power L+, M, PE, then 1M + DI a.0..a.7 (I0.0..I0.7) + DI b.0..b.5 (I1.0..I1.5)
  const topDefs: Array<{ id: string; label: string; role: TerminalDef['role']; plcAddr?: string }> = [
    { id: 'L+', label: 'L+ 24V', role: 'dc24' },
    { id: 'M', label: 'M 0V', role: 'dc0' },
    { id: '1M', label: '1M (DI COM)', role: 'com' },
    { id: 'I0.0', label: 'I0.0', role: 'di', plcAddr: 'I0.0' },
    { id: 'I0.1', label: 'I0.1', role: 'di', plcAddr: 'I0.1' },
    { id: 'I0.2', label: 'I0.2', role: 'di', plcAddr: 'I0.2' },
    { id: 'I0.3', label: 'I0.3', role: 'di', plcAddr: 'I0.3' },
    { id: 'I0.4', label: 'I0.4', role: 'di', plcAddr: 'I0.4' },
    { id: 'I0.5', label: 'I0.5', role: 'di', plcAddr: 'I0.5' },
    { id: 'I0.6', label: 'I0.6', role: 'di', plcAddr: 'I0.6' },
    { id: 'I0.7', label: 'I0.7', role: 'di', plcAddr: 'I0.7' },
    { id: 'I1.0', label: 'I1.0', role: 'di', plcAddr: 'I1.0' },
    { id: 'I1.1', label: 'I1.1', role: 'di', plcAddr: 'I1.1' },
  ];
  const topSpan = 96; // mm across 110mm wide CPU
  topDefs.forEach((d, idx) => {
    const rx = -topSpan / 2 + (idx * topSpan) / (topDefs.length - 1);
    terms.push({
      id: d.id,
      label: d.label,
      rx: Number(rx.toFixed(1)),
      ry: 45,
      rz: 62,
      side: 'top',
      role: d.role,
      plcAddr: d.plcAddr,
    });
  });

  // Bottom row (y = -45mm): 3L+, 3M + DQ Q0.0..Q0.7 + Q1.0..Q1.1
  const botDefs: Array<{ id: string; label: string; role: TerminalDef['role']; plcAddr?: string }> = [
    { id: '3L+', label: '3L+ (DQ 24V)', role: 'dc24' },
    { id: '3M', label: '3M (DQ 0V)', role: 'dc0' },
    { id: 'Q0.0', label: 'Q0.0', role: 'dq', plcAddr: 'Q0.0' },
    { id: 'Q0.1', label: 'Q0.1', role: 'dq', plcAddr: 'Q0.1' },
    { id: 'Q0.2', label: 'Q0.2', role: 'dq', plcAddr: 'Q0.2' },
    { id: 'Q0.3', label: 'Q0.3', role: 'dq', plcAddr: 'Q0.3' },
    { id: 'Q0.4', label: 'Q0.4', role: 'dq', plcAddr: 'Q0.4' },
    { id: 'Q0.5', label: 'Q0.5', role: 'dq', plcAddr: 'Q0.5' },
    { id: 'Q0.6', label: 'Q0.6', role: 'dq', plcAddr: 'Q0.6' },
    { id: 'Q0.7', label: 'Q0.7', role: 'dq', plcAddr: 'Q0.7' },
    { id: 'Q1.0', label: 'Q1.0', role: 'dq', plcAddr: 'Q1.0' },
    { id: 'Q1.1', label: 'Q1.1', role: 'dq', plcAddr: 'Q1.1' },
  ];
  const botSpan = 94;
  botDefs.forEach((d, idx) => {
    const rx = -botSpan / 2 + (idx * botSpan) / (botDefs.length - 1);
    terms.push({
      id: d.id,
      label: d.label,
      rx: Number(rx.toFixed(1)),
      ry: -45,
      rz: 62,
      side: 'bottom',
      role: d.role,
      plcAddr: d.plcAddr,
    });
  });

  return terms;
}

function makeSm1223Terminals(): TerminalDef[] {
  const terms: TerminalDef[] = [];
  const top = ['1M', 'I2.0', 'I2.1', 'I2.2', 'I2.3', 'I2.4', 'I2.5'];
  top.forEach((id, i) => {
    const rx = -17 + (i * 34) / (top.length - 1);
    terms.push({
      id,
      label: id,
      rx: Number(rx.toFixed(1)),
      ry: 45,
      rz: 62,
      side: 'top',
      role: id === '1M' ? 'com' : 'di',
      plcAddr: id === '1M' ? undefined : id,
    });
  });
  const bot = ['3L+', 'Q2.0', 'Q2.1', 'Q2.2', 'Q2.3', 'Q2.4', 'Q2.5'];
  bot.forEach((id, i) => {
    const rx = -17 + (i * 34) / (bot.length - 1);
    terms.push({
      id,
      label: id,
      rx: Number(rx.toFixed(1)),
      ry: -45,
      rz: 62,
      side: 'bottom',
      role: id === '3L+' ? 'dc24' : 'dq',
      plcAddr: id === '3L+' ? undefined : id,
    });
  });
  return terms;
}

function makeMultiBrandPlcTerminals(
  widthMm: number,
  heightMm: number,
  depthMm: number,
  diLabels: string[],
  dqLabels: string[],
  powerLabels: { pos: string; neg: string; diCom: string; dqPwr: string }
): TerminalDef[] {
  const terms: TerminalDef[] = [];
  const topY = Math.round(heightMm / 2 - 5);
  const botY = -topY;
  const rz = Math.round(depthMm * 0.82);

  const topDefs: Array<{ id: string; label: string; role: TerminalDef['role']; plcAddr?: string }> = [
    { id: powerLabels.pos, label: `${powerLabels.pos} (24V+)`, role: 'dc24' },
    { id: powerLabels.neg, label: `${powerLabels.neg} (0V)`, role: 'dc0' },
    { id: powerLabels.diCom, label: `${powerLabels.diCom} (DI公共)`, role: 'com' },
    ...diLabels.map((lbl, idx) => ({
      id: lbl,
      label: lbl,
      role: 'di' as const,
      plcAddr: `I${Math.floor(idx / 8)}.${idx % 8}`,
    })),
  ];
  const topSpan = widthMm - 14;
  topDefs.forEach((d, idx) => {
    const rx = -topSpan / 2 + (idx * topSpan) / Math.max(1, topDefs.length - 1);
    terms.push({
      id: d.id,
      label: d.label,
      rx: Number(rx.toFixed(1)),
      ry: topY,
      rz,
      side: 'top',
      role: d.role,
      plcAddr: d.plcAddr,
    });
  });

  const botDefs: Array<{ id: string; label: string; role: TerminalDef['role']; plcAddr?: string }> = [
    { id: powerLabels.dqPwr, label: `${powerLabels.dqPwr} (DQ公共+)`, role: 'dc24' },
    ...dqLabels.map((lbl, idx) => ({
      id: lbl,
      label: lbl,
      role: 'dq' as const,
      plcAddr: `Q${Math.floor(idx / 8)}.${idx % 8}`,
    })),
  ];
  const botSpan = widthMm - 16;
  botDefs.forEach((d, idx) => {
    const rx = -botSpan / 2 + (idx * botSpan) / Math.max(1, botDefs.length - 1);
    terms.push({
      id: d.id,
      label: d.label,
      rx: Number(rx.toFixed(1)),
      ry: botY,
      rz,
      side: 'bottom',
      role: d.role,
      plcAddr: d.plcAddr,
    });
  });

  return terms;
}

function makeTerminalStripTerminals(count: number, widthMm: number): TerminalDef[] {
  const terms: TerminalDef[] = [];
  const span = widthMm - 10;
  for (let i = 1; i <= count; i++) {
    const rx = -span / 2 + ((i - 1) * span) / (count - 1);
    terms.push({
      id: `${i}A`,
      label: `X:${i} 上`,
      rx: Number(rx.toFixed(1)),
      ry: 21,
      rz: 38,
      side: 'top',
      role: 'general',
    });
    terms.push({
      id: `${i}B`,
      label: `X:${i} 下`,
      rx: Number(rx.toFixed(1)),
      ry: -21,
      rz: 38,
      side: 'bottom',
      role: 'general',
    });
  }
  return terms;
}

function makeTerminalStripPoles(count: number) {
  const poles = [];
  for (let i = 1; i <= count; i++) {
    poles.push({ from: `${i}A`, to: `${i}B`, kind: 'passthrough' as const });
  }
  return poles;
}

export const BUILTIN_PARTS: ComponentSpec[] = [
  // ============== 断路器与电源 ==============
  {
    model: 'NSX100F',
    brand: 'Schneider',
    series: 'ComPacT NSX',
    category: 'mccb',
    nameZh: '塑壳总断路器 3P 100A',
    description: '施耐德 ComPacT NSX100F 3P 进线总断路器（上口默认带 L/N 电源）',
    widthMm: 95,
    heightMm: 140,
    depthMm: 78,
    mount: 'plate',
    bodyColor: '#1f262e',
    accentColor: '#10b981',
    defaultTagPrefix: 'QF',
    isMainsSupply: true,
    terminals: [
      { id: '1', label: '1 (L进)', rx: -28, ry: 66, rz: 58, side: 'top', role: 'ac_l' },
      { id: '3', label: '3 (N进)', rx: 0, ry: 66, rz: 58, side: 'top', role: 'ac_n' },
      { id: '5', label: '5 (PE)', rx: 28, ry: 66, rz: 58, side: 'top', role: 'pe' },
      { id: '2', label: '2 (L出)', rx: -28, ry: -66, rz: 58, side: 'bottom', role: 'ac_l' },
      { id: '4', label: '4 (N出)', rx: 0, ry: -66, rz: 58, side: 'bottom', role: 'ac_n' },
      { id: '6', label: '6 (PE)', rx: 28, ry: -66, rz: 58, side: 'bottom', role: 'pe' },
    ],
    poles: [
      { from: '1', to: '2', kind: 'breaker' },
      { from: '3', to: '4', kind: 'breaker' },
      { from: '5', to: '6', kind: 'passthrough' },
    ],
  },
  {
    model: 'iC65N-2P-C10A',
    brand: 'Schneider',
    series: 'Acti9 iC65N',
    category: 'mcb',
    nameZh: '2P 微型断路器 C10A',
    description: '施耐德 Acti9 iC65N 2P C10A，适用于电源及 AC220V 控制回路保护',
    widthMm: 36,
    heightMm: 85,
    depthMm: 68,
    mount: 'rail',
    bodyColor: '#eef2f6',
    accentColor: '#16a34a',
    defaultTagPrefix: 'QF',
    terminals: [
      { id: '1', label: '1 (L进)', rx: -9, ry: 40, rz: 48, side: 'top', role: 'ac_l' },
      { id: '3', label: '3 (N进)', rx: 9, ry: 40, rz: 48, side: 'top', role: 'ac_n' },
      { id: '2', label: '2 (L出)', rx: -9, ry: -40, rz: 48, side: 'bottom', role: 'ac_l' },
      { id: '4', label: '4 (N出)', rx: 9, ry: -40, rz: 48, side: 'bottom', role: 'ac_n' },
    ],
    poles: [
      { from: '1', to: '2', kind: 'breaker' },
      { from: '3', to: '4', kind: 'breaker' },
    ],
  },
  {
    model: 'iC65N-3P-C16A',
    brand: 'Schneider',
    series: 'Acti9 iC65N',
    category: 'mcb',
    nameZh: '3P 微型断路器 C16A',
    description: '施耐德 Acti9 iC65N 3P C16A，主电机回路断路器',
    widthMm: 54,
    heightMm: 85,
    depthMm: 68,
    mount: 'rail',
    bodyColor: '#eef2f6',
    accentColor: '#16a34a',
    defaultTagPrefix: 'QF',
    terminals: [
      { id: '1', label: '1 (L1)', rx: -18, ry: 40, rz: 48, side: 'top', role: 'ac_l' },
      { id: '3', label: '3 (L2)', rx: 0, ry: 40, rz: 48, side: 'top', role: 'ac_l' },
      { id: '5', label: '5 (L3)', rx: 18, ry: 40, rz: 48, side: 'top', role: 'ac_l' },
      { id: '2', label: '2 (T1)', rx: -18, ry: -40, rz: 48, side: 'bottom', role: 'ac_l' },
      { id: '4', label: '4 (T2)', rx: 0, ry: -40, rz: 48, side: 'bottom', role: 'ac_l' },
      { id: '6', label: '6 (T3)', rx: 18, ry: -40, rz: 48, side: 'bottom', role: 'ac_l' },
    ],
    poles: [
      { from: '1', to: '2', kind: 'breaker' },
      { from: '3', to: '4', kind: 'breaker' },
      { from: '5', to: '6', kind: 'breaker' },
    ],
  },
  {
    model: 'iC65N-1P-C6A',
    brand: 'Schneider',
    series: 'Acti9 iC65N',
    category: 'mcb',
    nameZh: '1P 微型断路器 C6A',
    description: '施耐德 Acti9 iC65N 1P C6A，适用于 DC24V 支路保护',
    widthMm: 18,
    heightMm: 85,
    depthMm: 68,
    mount: 'rail',
    bodyColor: '#eef2f6',
    accentColor: '#16a34a',
    defaultTagPrefix: 'QF',
    terminals: [
      { id: '1', label: '1 (进)', rx: 0, ry: 40, rz: 48, side: 'top', role: 'dc24' },
      { id: '2', label: '2 (出)', rx: 0, ry: -40, rz: 48, side: 'bottom', role: 'dc24' },
    ],
    poles: [{ from: '1', to: '2', kind: 'breaker' }],
  },
  {
    model: 'NDR-240-24',
    brand: 'Mean Well',
    series: 'NDR',
    category: 'psu',
    nameZh: '导轨开关电源 24VDC 10A',
    description: '明纬 NDR-240-24，输入 AC100-240V (L/N/PE)，输出 DC24V 10A (+V/-V)',
    widthMm: 63,
    heightMm: 125,
    depthMm: 95,
    mount: 'rail',
    bodyColor: '#cfd6de',
    accentColor: '#0284c7',
    defaultTagPrefix: 'PS',
    psuAC: ['L', 'N'],
    psuDC: { pos: ['+V1', '+V2'], neg: ['-V1', '-V2'] },
    terminals: [
      { id: '+V1', label: '+V (24V+)', rx: -18, ry: 56, rz: 82, side: 'top', role: 'dc24' },
      { id: '+V2', label: '+V (24V+)', rx: -6, ry: 56, rz: 82, side: 'top', role: 'dc24' },
      { id: '-V1', label: '-V (0V)', rx: 6, ry: 56, rz: 82, side: 'top', role: 'dc0' },
      { id: '-V2', label: '-V (0V)', rx: 18, ry: 56, rz: 82, side: 'top', role: 'dc0' },
      { id: 'L', label: 'L (AC进)', rx: -14, ry: -56, rz: 82, side: 'bottom', role: 'ac_l' },
      { id: 'N', label: 'N (AC零)', rx: 0, ry: -56, rz: 82, side: 'bottom', role: 'ac_n' },
      { id: 'PE', label: 'PE (接地)', rx: 14, ry: -56, rz: 82, side: 'bottom', role: 'pe' },
    ],
  },

  {
    model: 'NDR-120-24',
    brand: 'Mean Well',
    series: 'NDR',
    category: 'psu',
    nameZh: '导轨开关电源 24VDC 5A (120W)',
    description: '明纬 NDR-120-24，紧凑 40mm 宽，输出 DC24V 5A',
    widthMm: 40,
    heightMm: 125,
    depthMm: 95,
    mount: 'rail',
    bodyColor: '#cfd6de',
    accentColor: '#0284c7',
    defaultTagPrefix: 'PS',
    psuAC: ['L', 'N'],
    psuDC: { pos: ['+V1', '+V2'], neg: ['-V1', '-V2'] },
    terminals: [
      { id: '+V1', label: '+V (24V+)', rx: -12, ry: 56, rz: 82, side: 'top', role: 'dc24' },
      { id: '+V2', label: '+V (24V+)', rx: -4, ry: 56, rz: 82, side: 'top', role: 'dc24' },
      { id: '-V1', label: '-V (0V)', rx: 4, ry: 56, rz: 82, side: 'top', role: 'dc0' },
      { id: '-V2', label: '-V (0V)', rx: 12, ry: 56, rz: 82, side: 'top', role: 'dc0' },
      { id: 'L', label: 'L (AC进)', rx: -10, ry: -56, rz: 82, side: 'bottom', role: 'ac_l' },
      { id: 'N', label: 'N (AC零)', rx: 0, ry: -56, rz: 82, side: 'bottom', role: 'ac_n' },
      { id: 'PE', label: 'PE (接地)', rx: 10, ry: -56, rz: 82, side: 'bottom', role: 'pe' },
    ],
  },
  {
    model: 'NDR-480-24',
    brand: 'Mean Well',
    series: 'NDR',
    category: 'psu',
    nameZh: '导轨开关电源 24VDC 20A (480W)',
    description: '明纬 NDR-480-24，85.5mm 宽大功率电源，输出 DC24V 20A',
    widthMm: 85.5,
    heightMm: 125,
    depthMm: 112,
    mount: 'rail',
    bodyColor: '#cfd6de',
    accentColor: '#0284c7',
    defaultTagPrefix: 'PS',
    psuAC: ['L', 'N'],
    psuDC: { pos: ['+V1', '+V2'], neg: ['-V1', '-V2'] },
    terminals: [
      { id: '+V1', label: '+V (24V+)', rx: -24, ry: 56, rz: 96, side: 'top', role: 'dc24' },
      { id: '+V2', label: '+V (24V+)', rx: -8, ry: 56, rz: 96, side: 'top', role: 'dc24' },
      { id: '-V1', label: '-V (0V)', rx: 8, ry: 56, rz: 96, side: 'top', role: 'dc0' },
      { id: '-V2', label: '-V (0V)', rx: 24, ry: 56, rz: 96, side: 'top', role: 'dc0' },
      { id: 'L', label: 'L (AC进)', rx: -20, ry: -56, rz: 96, side: 'bottom', role: 'ac_l' },
      { id: 'N', label: 'N (AC零)', rx: 0, ry: -56, rz: 96, side: 'bottom', role: 'ac_n' },
      { id: 'PE', label: 'PE (接地)', rx: 20, ry: -56, rz: 96, side: 'bottom', role: 'pe' },
    ],
  },

  // ============== 多品牌 PLC (三菱 / 汇川) ==============
  {
    model: 'FX5U-32MT/ES',
    brand: 'Mitsubishi',
    series: 'MELSEC iQ-F',
    category: 'plc',
    nameZh: '三菱 FX5U-32MT/ES PLC (16DI/16DQ)',
    description: '三菱 iQ-F 系列 150×90×83mm，八进制 X0~X17 输入 / Y0~Y17 输出，内置以太网与高速定位',
    widthMm: 150,
    heightMm: 90,
    depthMm: 83,
    mount: 'rail',
    bodyColor: '#2c333e',
    accentColor: '#dc2626',
    defaultTagPrefix: 'A',
    plcPower: { pos: '24V+', neg: '0V' },
    plcDiCom: 'S/S',
    plcDqPower: 'COM0',
    terminals: makeMultiBrandPlcTerminals(
      150, 90, 83,
      ['X0', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7', 'X10', 'X11'],
      ['Y0', 'Y1', 'Y2', 'Y3', 'Y4', 'Y5', 'Y6', 'Y7'],
      { pos: '24V+', neg: '0V', diCom: 'S/S', dqPwr: 'COM0' }
    ),
  },
  {
    model: 'FX3U-32MT/ES-A',
    brand: 'Mitsubishi',
    series: 'MELSEC-F',
    category: 'plc',
    nameZh: '三菱 FX3U-32MT/ES-A PLC (16DI/16DQ)',
    description: '三菱经典 FX3U 系列 150×90×86mm，八进制 X0~X17 / Y0~Y17',
    widthMm: 150,
    heightMm: 90,
    depthMm: 86,
    mount: 'rail',
    bodyColor: '#363f4a',
    accentColor: '#dc2626',
    defaultTagPrefix: 'A',
    plcPower: { pos: '24V+', neg: '0V' },
    plcDiCom: 'S/S',
    plcDqPower: 'COM0',
    terminals: makeMultiBrandPlcTerminals(
      150, 90, 86,
      ['X0', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7', 'X10', 'X11'],
      ['Y0', 'Y1', 'Y2', 'Y3', 'Y4', 'Y5', 'Y6', 'Y7'],
      { pos: '24V+', neg: '0V', diCom: 'S/S', dqPwr: 'COM0' }
    ),
  },
  {
    model: 'Easy521-0808TN',
    brand: 'Inovance',
    series: 'Easy500',
    category: 'plc',
    nameZh: '汇川 Easy521-0808TN 小型中型PLC',
    description: '汇川 Easy521 系列 92×100×85mm，支持 EtherCAT 总线，本体 8DI (X0~X7) / 8DQ (Y0~Y7)',
    widthMm: 92,
    heightMm: 100,
    depthMm: 85,
    mount: 'rail',
    bodyColor: '#e2e8f0',
    accentColor: '#f97316',
    defaultTagPrefix: 'A',
    plcPower: { pos: '24V+', neg: '0V' },
    plcDiCom: 'SS',
    plcDqPower: 'COM',
    terminals: makeMultiBrandPlcTerminals(
      92, 100, 85,
      ['X0', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7'],
      ['Y0', 'Y1', 'Y2', 'Y3', 'Y4', 'Y5', 'Y6', 'Y7'],
      { pos: '24V+', neg: '0V', diCom: 'SS', dqPwr: 'COM' }
    ),
  },
  {
    model: 'H5U-1614MTD-A8',
    brand: 'Inovance',
    series: 'H5U',
    category: 'plc',
    nameZh: '汇川 H5U-1614MTD 运动控制PLC',
    description: '汇川 H5U 系列 120×100×88mm，本体 16DI / 14DQ，EtherCAT 多轴运控',
    widthMm: 120,
    heightMm: 100,
    depthMm: 88,
    mount: 'rail',
    bodyColor: '#dde3eb',
    accentColor: '#f97316',
    defaultTagPrefix: 'A',
    plcPower: { pos: '24V+', neg: '0V' },
    plcDiCom: 'SS',
    plcDqPower: 'COM',
    terminals: makeMultiBrandPlcTerminals(
      120, 100, 88,
      ['X0', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7', 'X8', 'X9'],
      ['Y0', 'Y1', 'Y2', 'Y3', 'Y4', 'Y5', 'Y6', 'Y7'],
      { pos: '24V+', neg: '0V', diCom: 'SS', dqPwr: 'COM' }
    ),
  },

  // ============== 变频器 / 伺服驱动器 / 固态继电器 / PE接地排 ==============
  {
    model: 'VFD-0.75kW',
    brand: 'Inovance',
    series: 'MD200/MD290',
    category: 'vfd',
    nameZh: '紧凑型变频器 0.4~1.5kW',
    description: '真实尺寸 72×145×135mm，上口 R/S/T (或L/N) 进线，下口 U/V/W/PE 接电机',
    widthMm: 72,
    heightMm: 145,
    depthMm: 135,
    mount: 'plate',
    bodyColor: '#1e2631',
    accentColor: '#f97316',
    defaultTagPrefix: 'VFD',
    terminals: [
      { id: 'R', label: 'R/L1', rx: -18, ry: 66, rz: 105, side: 'top', role: 'ac_l' },
      { id: 'S', label: 'S/L2', rx: 0, ry: 66, rz: 105, side: 'top', role: 'ac_n' },
      { id: 'T', label: 'T/L3', rx: 18, ry: 66, rz: 105, side: 'top', role: 'ac_l' },
      { id: 'U', label: 'U 出线', rx: -20, ry: -66, rz: 105, side: 'bottom', role: 'contact' },
      { id: 'V', label: 'V 出线', rx: -6, ry: -66, rz: 105, side: 'bottom', role: 'contact' },
      { id: 'W', label: 'W 出线', rx: 8, ry: -66, rz: 105, side: 'bottom', role: 'contact' },
      { id: 'PE', label: 'PE 接地', rx: 22, ry: -66, rz: 105, side: 'bottom', role: 'pe' },
    ],
  },
  {
    model: 'VFD-2.2kW',
    brand: 'Inovance',
    series: 'MD290/MD500',
    category: 'vfd',
    nameZh: '标准变频器 2.2~4.0kW',
    description: '真实尺寸 105×165×150mm，工业变频器，带数码管与散热铝基座',
    widthMm: 105,
    heightMm: 165,
    depthMm: 150,
    mount: 'plate',
    bodyColor: '#1e2631',
    accentColor: '#f97316',
    defaultTagPrefix: 'VFD',
    terminals: [
      { id: 'R', label: 'R/L1', rx: -26, ry: 76, rz: 118, side: 'top', role: 'ac_l' },
      { id: 'S', label: 'S/L2', rx: 0, ry: 76, rz: 118, side: 'top', role: 'ac_n' },
      { id: 'T', label: 'T/L3', rx: 26, ry: 76, rz: 118, side: 'top', role: 'ac_l' },
      { id: 'U', label: 'U 出线', rx: -30, ry: -76, rz: 118, side: 'bottom', role: 'contact' },
      { id: 'V', label: 'V 出线', rx: -10, ry: -76, rz: 118, side: 'bottom', role: 'contact' },
      { id: 'W', label: 'W 出线', rx: 10, ry: -76, rz: 118, side: 'bottom', role: 'contact' },
      { id: 'PE', label: 'PE 接地', rx: 30, ry: -76, rz: 118, side: 'bottom', role: 'pe' },
    ],
  },
  {
    model: 'VFD-7.5kW',
    brand: 'Inovance',
    series: 'MD500',
    category: 'vfd',
    nameZh: '中大功率变频器 5.5~11kW',
    description: '真实尺寸 140×210×170mm，大功率驱动器，需上下预留 ≥100mm 散热风道',
    widthMm: 140,
    heightMm: 210,
    depthMm: 170,
    mount: 'plate',
    bodyColor: '#1e2631',
    accentColor: '#f97316',
    defaultTagPrefix: 'VFD',
    terminals: [
      { id: 'R', label: 'R/L1', rx: -36, ry: 98, rz: 135, side: 'top', role: 'ac_l' },
      { id: 'S', label: 'S/L2', rx: 0, ry: 98, rz: 135, side: 'top', role: 'ac_n' },
      { id: 'T', label: 'T/L3', rx: 36, ry: 98, rz: 135, side: 'top', role: 'ac_l' },
      { id: 'U', label: 'U 出线', rx: -40, ry: -98, rz: 135, side: 'bottom', role: 'contact' },
      { id: 'V', label: 'V 出线', rx: -14, ry: -98, rz: 135, side: 'bottom', role: 'contact' },
      { id: 'W', label: 'W 出线', rx: 14, ry: -98, rz: 135, side: 'bottom', role: 'contact' },
      { id: 'PE', label: 'PE 接地', rx: 40, ry: -98, rz: 135, side: 'bottom', role: 'pe' },
    ],
  },
  {
    model: 'SRV-0.75kW',
    brand: 'Inovance',
    series: 'SV660N',
    category: 'servo',
    nameZh: '伺服驱动器 0.4~1.0kW',
    description: '真实尺寸 52×168×160mm，书本型伺服驱动器 (上进L1/L2/L3，下出U/V/W+编码器)',
    widthMm: 52,
    heightMm: 168,
    depthMm: 160,
    mount: 'plate',
    bodyColor: '#1c2430',
    accentColor: '#6366f1',
    defaultTagPrefix: 'SRV',
    terminals: [
      { id: 'L1', label: 'L1 进', rx: -14, ry: 78, rz: 128, side: 'top', role: 'ac_l' },
      { id: 'L2', label: 'L2/N', rx: 0, ry: 78, rz: 128, side: 'top', role: 'ac_n' },
      { id: 'L3', label: 'L3 进', rx: 14, ry: 78, rz: 128, side: 'top', role: 'ac_l' },
      { id: 'U', label: 'U 电机', rx: -14, ry: -78, rz: 128, side: 'bottom', role: 'contact' },
      { id: 'V', label: 'V 电机', rx: 0, ry: -78, rz: 128, side: 'bottom', role: 'contact' },
      { id: 'W', label: 'W 电机', rx: 14, ry: -78, rz: 128, side: 'bottom', role: 'contact' },
    ],
  },
  {
    model: 'SRV-2.0kW',
    brand: 'Inovance',
    series: 'SV660N',
    category: 'servo',
    nameZh: '伺服驱动器 1.5~3.0kW',
    description: '真实尺寸 85×168×178mm，中大功率伺服驱动器',
    widthMm: 85,
    heightMm: 168,
    depthMm: 178,
    mount: 'plate',
    bodyColor: '#1c2430',
    accentColor: '#6366f1',
    defaultTagPrefix: 'SRV',
    terminals: [
      { id: 'L1', label: 'L1 进', rx: -22, ry: 78, rz: 142, side: 'top', role: 'ac_l' },
      { id: 'L2', label: 'L2/N', rx: 0, ry: 78, rz: 142, side: 'top', role: 'ac_n' },
      { id: 'L3', label: 'L3 进', rx: 22, ry: 78, rz: 142, side: 'top', role: 'ac_l' },
      { id: 'U', label: 'U 电机', rx: -22, ry: -78, rz: 142, side: 'bottom', role: 'contact' },
      { id: 'V', label: 'V 电机', rx: 0, ry: -78, rz: 142, side: 'bottom', role: 'contact' },
      { id: 'W', label: 'W 电机', rx: 22, ry: -78, rz: 142, side: 'bottom', role: 'contact' },
    ],
  },
  {
    model: 'SSR-40A',
    brand: 'Industrial',
    series: 'SSR-3P',
    category: 'ssr',
    nameZh: '固态继电器 + 铝散热器',
    description: '真实尺寸 58×105×85mm，加热温控无触点开关 (DC24V控AC)',
    widthMm: 58,
    heightMm: 105,
    depthMm: 85,
    mount: 'rail',
    bodyColor: '#94a3b8',
    accentColor: '#a855f7',
    defaultTagPrefix: 'SSR',
    coilTerminals: ['A1', 'A2'],
    terminals: [
      { id: '1', label: 'L1 进', rx: -16, ry: 46, rz: 70, side: 'top', role: 'ac_l' },
      { id: '3', label: 'L2 进', rx: 0, ry: 46, rz: 70, side: 'top', role: 'ac_l' },
      { id: '5', label: 'L3 进', rx: 16, ry: 46, rz: 70, side: 'top', role: 'ac_l' },
      { id: '2', label: 'T1 出', rx: -16, ry: -46, rz: 70, side: 'bottom', role: 'contact' },
      { id: '4', label: 'T2 出', rx: 0, ry: -46, rz: 70, side: 'bottom', role: 'contact' },
      { id: '6', label: 'T3 出', rx: 16, ry: -46, rz: 70, side: 'bottom', role: 'contact' },
      { id: 'A1', label: '+24V 控', rx: -10, ry: -34, rz: 76, side: 'bottom', role: 'coil_pos' },
      { id: 'A2', label: '0V 控', rx: 10, ry: -34, rz: 76, side: 'bottom', role: 'coil_neg' },
    ],
    poles: [
      { from: '1', to: '2', kind: 'coil_no' },
      { from: '3', to: '4', kind: 'coil_no' },
      { from: '5', to: '6', kind: 'coil_no' },
    ],
  },
  {
    model: 'PE-BAR-12',
    brand: 'Phoenix',
    series: 'PE Brass',
    category: 'pe_bar',
    nameZh: 'PE 铜质接地汇流排 (12孔)',
    description: '真实尺寸 110×26×25mm，柜内统一保护接地铜排',
    widthMm: 110,
    heightMm: 26,
    depthMm: 25,
    mount: 'plate',
    bodyColor: '#b45309',
    accentColor: '#16a34a',
    defaultTagPrefix: 'PE',
    terminals: [
      { id: 'PE1', label: 'PE进线', rx: -40, ry: 8, rz: 20, side: 'top', role: 'pe' },
      { id: 'PE2', label: 'PE2', rx: -14, ry: 8, rz: 20, side: 'top', role: 'pe' },
      { id: 'PE3', label: 'PE3', rx: 14, ry: 8, rz: 20, side: 'top', role: 'pe' },
      { id: 'PE4', label: 'PE4', rx: 40, ry: 8, rz: 20, side: 'top', role: 'pe' },
    ],
    poles: [
      { from: 'PE1', to: 'PE2', kind: 'passthrough' },
      { from: 'PE2', to: 'PE3', kind: 'passthrough' },
      { from: 'PE3', to: 'PE4', kind: 'passthrough' },
    ],
  },
  {
    model: 'GS2107-WTBD-N',
    brand: 'Mitsubishi',
    series: 'GOT SIMPLE',
    category: 'door_hmi',
    nameZh: '三菱 GOT SIMPLE 7寸触摸屏',
    description: '三菱 GS2107-WTBD-N 800×480 工业触摸屏',
    widthMm: 206,
    heightMm: 155,
    depthMm: 26,
    mount: 'door',
    bodyColor: '#334155',
    accentColor: '#dc2626',
    defaultTagPrefix: 'HMI',
    terminals: [],
  },
  {
    model: 'IT7070E',
    brand: 'Inovance',
    series: 'InoTouchPad',
    category: 'door_hmi',
    nameZh: '汇川 IT7070E 7寸触摸屏',
    description: '汇川 InoTouchPad IT7070E 7寸彩色工业 HMI',
    widthMm: 200,
    heightMm: 146,
    depthMm: 26,
    mount: 'door',
    bodyColor: '#475569',
    accentColor: '#f97316',
    defaultTagPrefix: 'HMI',
    terminals: [],
  },

  // ============== PLC 与 I/O 模块 ==============
  {
    model: '6ES7 214-1AG40-0XB0',
    brand: 'Siemens',
    series: 'SIMATIC S7-1200',
    category: 'plc',
    nameZh: 'CPU 1214C DC/DC/DC',
    description: '西门子 S7-1200 CPU 1214C DC/DC/DC (14DI / 10DQ，带实时 LED 指示与程序运行引擎)',
    widthMm: 110,
    heightMm: 100,
    depthMm: 75,
    mount: 'rail',
    bodyColor: '#374151',
    accentColor: '#06b6d4',
    defaultTagPrefix: 'A',
    plcPower: { pos: 'L+', neg: 'M' },
    plcDiCom: '1M',
    plcDqPower: '3L+',
    terminals: makePlc1214Terminals(),
  },
  {
    model: '6ES7 223-1BH32-0XB0',
    brand: 'Siemens',
    series: 'SIMATIC S7-1200',
    category: 'plc_io',
    nameZh: 'SM 1223 DI8/DQ8 扩展模块',
    description: '西门子 S7-1200 数字量扩展模块 (I2.0~I2.5 / Q2.0~Q2.5)',
    widthMm: 45,
    heightMm: 100,
    depthMm: 75,
    mount: 'rail',
    bodyColor: '#374151',
    accentColor: '#06b6d4',
    defaultTagPrefix: 'A',
    plcDiCom: '1M',
    plcDqPower: '3L+',
    terminals: makeSm1223Terminals(),
  },

  // ============== 接触器、热继、中间继电器 ==============
  {
    model: 'LC1D12BD',
    brand: 'Schneider',
    series: 'TeSys Deca',
    category: 'contactor',
    nameZh: '交流接触器 24VDC 12A',
    description: '施耐德 TeSys LC1D12BD (DC24V 线圈 A1/A2，主触点 1L1-2T1/3L2-4T2/5L3-6T3，辅触点 13-14 NO, 21-22 NC)',
    widthMm: 45,
    heightMm: 85,
    depthMm: 86,
    mount: 'rail',
    bodyColor: '#222831',
    accentColor: '#22c55e',
    defaultTagPrefix: 'KM',
    coilTerminals: ['A1', 'A2'],
    terminals: [
      { id: '1L1', label: '1L1', rx: -15, ry: 38, rz: 66, side: 'top', role: 'ac_l' },
      { id: '3L2', label: '3L2', rx: -5, ry: 38, rz: 66, side: 'top', role: 'ac_l' },
      { id: '5L3', label: '5L3', rx: 5, ry: 38, rz: 66, side: 'top', role: 'ac_l' },
      { id: '13NO', label: '13 NO', rx: 14, ry: 38, rz: 66, side: 'top', role: 'contact' },
      { id: 'A1', label: 'A1 (+24V)', rx: 18, ry: 28, rz: 74, side: 'top', role: 'coil_pos' },
      { id: '2T1', label: '2T1', rx: -15, ry: -38, rz: 66, side: 'bottom', role: 'ac_l' },
      { id: '4T2', label: '4T2', rx: -5, ry: -38, rz: 66, side: 'bottom', role: 'ac_l' },
      { id: '6T3', label: '6T3', rx: 5, ry: -38, rz: 66, side: 'bottom', role: 'ac_l' },
      { id: '14NO', label: '14 NO', rx: 14, ry: -38, rz: 66, side: 'bottom', role: 'contact' },
      { id: 'A2', label: 'A2 (0V)', rx: 18, ry: -28, rz: 74, side: 'bottom', role: 'coil_neg' },
    ],
    poles: [
      { from: '1L1', to: '2T1', kind: 'coil_no' },
      { from: '3L2', to: '4T2', kind: 'coil_no' },
      { from: '5L3', to: '6T3', kind: 'coil_no' },
      { from: '13NO', to: '14NO', kind: 'coil_no' },
    ],
  },
  {
    model: 'LRD08',
    brand: 'Schneider',
    series: 'TeSys LRD',
    category: 'thermal',
    nameZh: '热过载继电器 2.5-4A',
    description: '施耐德 LRD08 热过载继电器（95-96 常闭保护触点，97-98 常开报警触点，点击可模拟过载脱扣/复位）',
    widthMm: 45,
    heightMm: 62,
    depthMm: 68,
    mount: 'rail',
    bodyColor: '#252c35',
    accentColor: '#ef4444',
    defaultTagPrefix: 'FR',
    terminals: [
      { id: '95NC', label: '95 NC', rx: -15, ry: 27, rz: 54, side: 'top', role: 'contact' },
      { id: '97NO', label: '97 NO', rx: 15, ry: 27, rz: 54, side: 'top', role: 'contact' },
      { id: '96NC', label: '96 NC', rx: -15, ry: -27, rz: 54, side: 'bottom', role: 'contact' },
      { id: '98NO', label: '98 NO', rx: 15, ry: -27, rz: 54, side: 'bottom', role: 'contact' },
    ],
    poles: [
      { from: '95NC', to: '96NC', normallyClosed: true, kind: 'trip_nc' },
      { from: '97NO', to: '98NO', kind: 'trip_no' },
    ],
  },
  {
    model: 'MY2N-GS-24VDC',
    brand: 'Omron',
    series: 'MY2N-GS',
    category: 'relay',
    nameZh: '24V 中间继电器 (2开2闭)',
    description: '欧姆龙 MY2N-GS DC24V 中间继电器 + PYF08A 底座，吸合时内部橙色发光',
    widthMm: 28,
    heightMm: 74,
    depthMm: 65,
    mount: 'rail',
    bodyColor: '#27313d',
    accentColor: '#f59e0b',
    defaultTagPrefix: 'KA',
    coilTerminals: ['A1', 'A2'],
    terminals: [
      { id: '11', label: '11 (COM)', rx: -7, ry: 34, rz: 50, side: 'top', role: 'contact' },
      { id: '14', label: '14 (NO)', rx: 7, ry: 34, rz: 50, side: 'top', role: 'contact' },
      { id: 'A1', label: 'A1 (+24V)', rx: -7, ry: -34, rz: 50, side: 'bottom', role: 'coil_pos' },
      { id: 'A2', label: 'A2 (0V)', rx: 7, ry: -34, rz: 50, side: 'bottom', role: 'coil_neg' },
    ],
    poles: [{ from: '11', to: '14', kind: 'coil_no' }],
  },

  // ============== 端子排 ==============
  {
    model: 'UK-2.5B-10',
    brand: 'Phoenix',
    series: 'UK 2.5 B',
    category: 'terminal_block',
    nameZh: '10位导轨端子排',
    description: '菲尼克斯 UK 2.5 B 10位直通端子排（1~10 上下贯通，用于柜外现场信号与公共电源分配）',
    widthMm: 90,
    heightMm: 46,
    depthMm: 47,
    mount: 'rail',
    bodyColor: '#94a3b8',
    accentColor: '#3b82f6',
    defaultTagPrefix: 'X',
    terminals: makeTerminalStripTerminals(10, 90),
    poles: makeTerminalStripPoles(10),
  },

  // ============== 柜门器件 ==============
  {
    model: 'XB2-BA31',
    brand: 'Schneider',
    series: 'Harmony XB2',
    category: 'door_button',
    nameZh: '绿色启动按钮 (NO)',
    description: '柜门齐平绿色自复位按钮，常开触点 3-4',
    widthMm: 34,
    heightMm: 34,
    depthMm: 32,
    mount: 'door',
    bodyColor: '#1e293b',
    accentColor: '#16a34a',
    defaultTagPrefix: 'SB',
    terminals: [
      { id: '3', label: '3 (NO进)', rx: -8, ry: 0, rz: -18, side: 'back', role: 'contact' },
      { id: '4', label: '4 (NO出)', rx: 8, ry: 0, rz: -18, side: 'back', role: 'contact' },
    ],
    poles: [{ from: '3', to: '4', kind: 'button_no' }],
  },
  {
    model: 'XB2-BA42',
    brand: 'Schneider',
    series: 'Harmony XB2',
    category: 'door_button',
    nameZh: '红色停止按钮 (NC)',
    description: '柜门红色自复位按钮，常闭触点 1-2',
    widthMm: 34,
    heightMm: 34,
    depthMm: 32,
    mount: 'door',
    bodyColor: '#1e293b',
    accentColor: '#dc2626',
    defaultTagPrefix: 'SB',
    terminals: [
      { id: '1', label: '1 (NC进)', rx: -8, ry: 0, rz: -18, side: 'back', role: 'contact' },
      { id: '2', label: '2 (NC出)', rx: 8, ry: 0, rz: -18, side: 'back', role: 'contact' },
    ],
    poles: [{ from: '1', to: '2', normallyClosed: true, kind: 'button_nc' }],
  },
  {
    model: 'XB2-BA61',
    brand: 'Schneider',
    series: 'Harmony XB2',
    category: 'door_button',
    nameZh: '蓝色复位按钮 (NO)',
    description: '柜门蓝色故障复位按钮，常开触点 3-4',
    widthMm: 34,
    heightMm: 34,
    depthMm: 32,
    mount: 'door',
    bodyColor: '#1e293b',
    accentColor: '#2563eb',
    defaultTagPrefix: 'SB',
    terminals: [
      { id: '3', label: '3 (NO进)', rx: -8, ry: 0, rz: -18, side: 'back', role: 'contact' },
      { id: '4', label: '4 (NO出)', rx: 8, ry: 0, rz: -18, side: 'back', role: 'contact' },
    ],
    poles: [{ from: '3', to: '4', kind: 'button_no' }],
  },
  {
    model: 'XB2-BS542',
    brand: 'Schneider',
    series: 'Harmony XB2',
    category: 'door_estop',
    nameZh: '蘑菇头急停按钮 (NC 自锁)',
    description: '柜门急停按钮，常闭触点 1-2，点击拍下自锁断开，再点旋出复位',
    widthMm: 52,
    heightMm: 52,
    depthMm: 42,
    mount: 'door',
    bodyColor: '#facc15',
    accentColor: '#dc2626',
    defaultTagPrefix: 'SB',
    terminals: [
      { id: '1', label: '1 (NC进)', rx: -8, ry: 0, rz: -18, side: 'back', role: 'contact' },
      { id: '2', label: '2 (NC出)', rx: 8, ry: 0, rz: -18, side: 'back', role: 'contact' },
    ],
    poles: [{ from: '1', to: '2', normallyClosed: true, kind: 'button_nc' }],
  },
  {
    model: 'XB2-BD21',
    brand: 'Schneider',
    series: 'Harmony XB2',
    category: 'door_selector',
    nameZh: '二位旋钮开关 (手动/自动)',
    description: '柜门二位保持型旋钮开关，打到“自动”时 3-4 闭合',
    widthMm: 34,
    heightMm: 34,
    depthMm: 34,
    mount: 'door',
    bodyColor: '#111827',
    accentColor: '#e2e8f0',
    defaultTagPrefix: 'SA',
    terminals: [
      { id: '3', label: '3 (进)', rx: -8, ry: 0, rz: -18, side: 'back', role: 'contact' },
      { id: '4', label: '4 (自动出)', rx: 8, ry: 0, rz: -18, side: 'back', role: 'contact' },
    ],
    poles: [{ from: '3', to: '4', kind: 'selector_a' }],
  },
  {
    model: 'AD16-22DS-G',
    brand: 'CHNT',
    series: 'AD16',
    category: 'door_lamp',
    nameZh: '绿色运行指示灯 24V',
    description: '柜门 LED 绿色运行指示灯 (X1 +24V / X2 0V)',
    widthMm: 28,
    heightMm: 28,
    depthMm: 26,
    mount: 'door',
    bodyColor: '#1e293b',
    accentColor: '#22c55e',
    lampColor: '#22c55e',
    defaultTagPrefix: 'HL',
    lampTerminals: ['X1', 'X2'],
    terminals: [
      { id: 'X1', label: 'X1 (+24V)', rx: -7, ry: 0, rz: -18, side: 'back', role: 'coil_pos' },
      { id: 'X2', label: 'X2 (0V)', rx: 7, ry: 0, rz: -18, side: 'back', role: 'coil_neg' },
    ],
  },
  {
    model: 'AD16-22DS-R',
    brand: 'CHNT',
    series: 'AD16',
    category: 'door_lamp',
    nameZh: '红色故障指示灯 24V',
    description: '柜门 LED 红色故障报警指示灯 (X1 +24V / X2 0V)',
    widthMm: 28,
    heightMm: 28,
    depthMm: 26,
    mount: 'door',
    bodyColor: '#1e293b',
    accentColor: '#ef4444',
    lampColor: '#ef4444',
    defaultTagPrefix: 'HL',
    lampTerminals: ['X1', 'X2'],
    terminals: [
      { id: 'X1', label: 'X1 (+24V)', rx: -7, ry: 0, rz: -18, side: 'back', role: 'coil_pos' },
      { id: 'X2', label: 'X2 (0V)', rx: 7, ry: 0, rz: -18, side: 'back', role: 'coil_neg' },
    ],
  },
  {
    model: 'AD16-22DS-Y',
    brand: 'CHNT',
    series: 'AD16',
    category: 'door_lamp',
    nameZh: '黄色就绪指示灯 24V',
    description: '柜门 LED 黄色就绪/待机指示灯 (X1 +24V / X2 0V)',
    widthMm: 28,
    heightMm: 28,
    depthMm: 26,
    mount: 'door',
    bodyColor: '#1e293b',
    accentColor: '#f59e0b',
    lampColor: '#f59e0b',
    defaultTagPrefix: 'HL',
    lampTerminals: ['X1', 'X2'],
    terminals: [
      { id: 'X1', label: 'X1 (+24V)', rx: -7, ry: 0, rz: -18, side: 'back', role: 'coil_pos' },
      { id: 'X2', label: 'X2 (0V)', rx: 7, ry: 0, rz: -18, side: 'back', role: 'coil_neg' },
    ],
  },
  {
    model: 'KTP700-Basic',
    brand: 'Siemens',
    series: 'SIMATIC HMI',
    category: 'door_hmi',
    nameZh: '7寸精简面板 HMI',
    description: '西门子 KTP700 Basic 触摸屏，实时映射显示柜内运行状态与 I/O',
    widthMm: 214,
    heightMm: 158,
    depthMm: 26,
    mount: 'door',
    bodyColor: '#64748b',
    accentColor: '#0ea5e9',
    defaultTagPrefix: 'HMI',
    terminals: [],
  },
];

const catalogMap = new Map<string, ComponentSpec>();
for (const part of BUILTIN_PARTS) {
  catalogMap.set(part.model.toLowerCase(), part);
}

export function getPartSpec(model: string): ComponentSpec | undefined {
  return catalogMap.get(model.toLowerCase());
}

export function listAllParts(): ComponentSpec[] {
  return Array.from(catalogMap.values());
}

/**
 * Resolve an exact real-world model OR intelligently synthesize a properly
 * dimensioned & silkscreened electrical component from ANY model number the user enters!
 * E.g. "3RT2016-1BB41", "DZ47-63 2P", "MDR-60-24", "6ES7 212-1AE40-0XB0", "MY4N-GS"
 */
export function resolveOrSynthesizePart(rawModel: string): ComponentSpec {
  const cleaned = rawModel.trim();
  const key = cleaned.toLowerCase();
  const exact = catalogMap.get(key);
  if (exact) return exact;

  // Fuzzy match existing models first
  for (const part of catalogMap.values()) {
    if (part.model.toLowerCase().includes(key) || key.includes(part.model.toLowerCase())) {
      return part;
    }
  }

  const upper = cleaned.toUpperCase();
  let template: ComponentSpec;
  let brand = 'Industrial';
  let nameZh = `自定义器件 ${cleaned}`;

  if (/^(FX5U|FX3U|FX5UC)/.test(upper)) {
    template = catalogMap.get(upper.startsWith('FX3U') ? 'fx3u-32mt/es-a' : 'fx5u-32mt/es')!;
    brand = 'Mitsubishi';
    nameZh = `三菱 PLC ${cleaned}`;
  } else if (/^(EASY5|H5U|AM400|AM600)/.test(upper)) {
    template = catalogMap.get(upper.startsWith('H5U') ? 'h5u-1614mtd-a8' : 'easy521-0808tn')!;
    brand = 'Inovance';
    nameZh = `汇川 PLC ${cleaned}`;
  } else if (/^(VFD|MD200|MD290|MD500|FR-D|FR-E|G120|ATV)/.test(upper)) {
    template = catalogMap.get('vfd-2.2kw')!;
    brand = upper.startsWith('FR-') ? 'Mitsubishi' : upper.startsWith('G120') ? 'Siemens' : upper.startsWith('ATV') ? 'Schneider' : 'Inovance';
    nameZh = `变频器 ${cleaned}`;
  } else if (/^(SRV|SV660|SV630|MR-J|MR-JE|V90|S210)/.test(upper)) {
    template = catalogMap.get('srv-0.75kw')!;
    brand = upper.startsWith('MR-') ? 'Mitsubishi' : upper.startsWith('V90') || upper.startsWith('S210') ? 'Siemens' : 'Inovance';
    nameZh = `伺服驱动器 ${cleaned}`;
  } else if (/^(SSR|G3NA)/.test(upper)) {
    template = catalogMap.get('ssr-40a')!;
    brand = 'Industrial';
    nameZh = `固态继电器 ${cleaned}`;
  } else if (/^(6ES7\s*21\d|CPU\s*121\d|S7-1200)/.test(upper)) {
    template = catalogMap.get('6es7 214-1ag40-0xb0')!;
    brand = 'Siemens';
    nameZh = `西门子 PLC ${cleaned}`;
  } else if (/^(6ES7\s*22\d|SM\s*122\d)/.test(upper)) {
    template = catalogMap.get('6es7 223-1bh32-0xb0')!;
    brand = 'Siemens';
    nameZh = `西门子 IO 模块 ${cleaned}`;
  } else if (/^(NSX|NM1|CM1|3VA|3VL|MCCB)/.test(upper)) {
    template = catalogMap.get('nsx100f')!;
    brand = upper.startsWith('3V') ? 'Siemens' : upper.startsWith('NM') ? 'CHNT' : 'Schneider';
    nameZh = `塑壳断路器 ${cleaned}`;
  } else if (/(IC65|DZ47|NXB|S20|5SY|C65|MCB|C\d+A)/.test(upper)) {
    if (/3P/.test(upper)) {
      template = catalogMap.get('ic65n-3p-c16a')!;
      nameZh = `3P 微型断路器 ${cleaned}`;
    } else if (/1P/.test(upper)) {
      template = catalogMap.get('ic65n-1p-c6a')!;
      nameZh = `1P 微型断路器 ${cleaned}`;
    } else {
      template = catalogMap.get('ic65n-2p-c10a')!;
      nameZh = `2P 微型断路器 ${cleaned}`;
    }
    brand = upper.startsWith('NXB') || upper.startsWith('DZ') ? 'CHNT' : upper.startsWith('5S') ? 'Siemens' : upper.startsWith('S2') ? 'ABB' : 'Schneider';
  } else if (/(NDR|MDR|EDR|DR-|SITOP|QUINT|PSU|24V)/.test(upper)) {
    template = catalogMap.get('ndr-240-24')!;
    brand = upper.includes('SITOP') ? 'Siemens' : upper.includes('QUINT') ? 'Phoenix' : 'Mean Well';
    nameZh = `DC24V 开关电源 ${cleaned}`;
  } else if (/(LC1|3RT|CJX|AF\d+|KM)/.test(upper)) {
    template = catalogMap.get('lc1d12bd')!;
    brand = upper.startsWith('3RT') ? 'Siemens' : upper.startsWith('CJX') ? 'CHNT' : upper.startsWith('AF') ? 'ABB' : 'Schneider';
    nameZh = `交流接触器 ${cleaned}`;
  } else if (/(LRD|3RU|JR36|NR2|FR)/.test(upper)) {
    template = catalogMap.get('lrd08')!;
    brand = upper.startsWith('3RU') ? 'Siemens' : 'Schneider';
    nameZh = `热过载继电器 ${cleaned}`;
  } else if (/(MY2|MY4|HH52|RXM|CR-M|KA|RELAY)/.test(upper)) {
    template = catalogMap.get('my2n-gs-24vdc')!;
    brand = upper.startsWith('RXM') ? 'Schneider' : upper.startsWith('MY') ? 'Omron' : 'Omron';
    nameZh = `中间继电器 ${cleaned}`;
  } else if (/(UK|PT|ST|WDU|SAK|X\d+)/.test(upper)) {
    template = catalogMap.get('uk-2.5b-10')!;
    brand = upper.startsWith('WDU') ? 'Weidmuller' : 'Phoenix';
    nameZh = `导轨端子排 ${cleaned}`;
  } else if (/(ESTOP|BS542|急停)/.test(upper)) {
    template = catalogMap.get('xb2-bs542')!;
    brand = 'Schneider';
    nameZh = `急停按钮 ${cleaned}`;
  } else if (/(AD16|ND16|LAMP|指示灯)/.test(upper)) {
    template = catalogMap.get('ad16-22ds-g')!;
    brand = 'CHNT';
    nameZh = `指示灯 ${cleaned}`;
  } else if (/(XB2|LA38|LAY|按钮)/.test(upper)) {
    template = catalogMap.get('xb2-ba31')!;
    brand = 'Schneider';
    nameZh = `控制按钮 ${cleaned}`;
  } else {
    // Generic DIN-rail relay/module fallback
    template = catalogMap.get('my2n-gs-24vdc')!;
    nameZh = `工业器件 ${cleaned}`;
  }

  const synth: ComponentSpec = {
    ...template,
    model: cleaned,
    brand,
    series: cleaned,
    nameZh,
    description: `按真实型号自动生成的 3D 工业器件（基于 ${template.brand} ${template.model} 规格库）`,
    terminals: template.terminals.map(t => ({ ...t })),
    poles: template.poles ? template.poles.map(p => ({ ...p })) : undefined,
  };
  catalogMap.set(key, synth);
  return synth;
}
