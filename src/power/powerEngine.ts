import { PlcBrand, Wire } from '../types';

export type SupplyType = '3P380' | '1P220';
export type VoltageType = '3P380' | '1P220' | 'DC24';
export type CoilVoltage = 'DC24' | 'AC220';
export type InsulationType = 'PVC' | 'XLPE';
export type InstallMethod = 'B1' | 'C' | 'E';
export type KxMode = 'item' | 'full' | 'global08';

export interface PlcModelProfile {
  id: string;
  brand: PlcBrand;
  brandZh: string;
  model: string;
  nameZh: string;
  widthMm: number;
  heightMm: number;
  depthMm: number;
  diCount: number;
  dqCount: number;
  powerW: number;
  hmiModel: string;
  hmiNameZh: string;
  diPrefix: string; // 'I0.' | 'X'
  dqPrefix: string; // 'Q0.' | 'Y'
  octalIo: boolean;
  importHint: string;
}

export const PLC_PROFILES: PlcModelProfile[] = [
  {
    id: 'siemens_1214c',
    brand: 'siemens',
    brandZh: '西门子 Siemens',
    model: '6ES7 214-1AG40-0XB0',
    nameZh: 'S7-1200 CPU 1214C DC/DC/DC (14DI/10DQ)',
    widthMm: 110,
    heightMm: 100,
    depthMm: 75,
    diCount: 14,
    dqCount: 10,
    powerW: 15,
    hmiModel: 'KTP700-Basic',
    hmiNameZh: '西门子 KTP700 Basic 7寸触摸屏',
    diPrefix: 'I0.',
    dqPrefix: 'Q0.',
    octalIo: false,
    importHint: '支持导入 TIA Portal V19 SimaticML XML (.xml) / SCL (.scl) / 变量表 (.csv)',
  },
  {
    id: 'mitsubishi_fx5u',
    brand: 'mitsubishi',
    brandZh: '三菱 Mitsubishi',
    model: 'FX5U-32MT/ES',
    nameZh: 'MELSEC iQ-F FX5U-32MT/ES (16DI/16DQ 晶体管)',
    widthMm: 150,
    heightMm: 90,
    depthMm: 83,
    diCount: 16,
    dqCount: 16,
    powerW: 30,
    hmiModel: 'GS2107-WTBD-N',
    hmiNameZh: '三菱 GOT SIMPLE GS2107 7寸触摸屏',
    diPrefix: 'X',
    dqPrefix: 'Y',
    octalIo: true,
    importHint: '采用三菱八进制 X0~X17 / Y0~Y17 寻址，支持 GX Works3 ST / 软元件 CSV 与在线梯形图监控',
  },
  {
    id: 'mitsubishi_fx3u',
    brand: 'mitsubishi',
    brandZh: '三菱 Mitsubishi',
    model: 'FX3U-32MT/ES-A',
    nameZh: 'MELSEC-F FX3U-32MT/ES-A (16DI/16DQ 晶体管)',
    widthMm: 150,
    heightMm: 90,
    depthMm: 86,
    diCount: 16,
    dqCount: 16,
    powerW: 35,
    hmiModel: 'GS2107-WTBD-N',
    hmiNameZh: '三菱 GOT SIMPLE GS2107 7寸触摸屏',
    diPrefix: 'X',
    dqPrefix: 'Y',
    octalIo: true,
    importHint: '采用三菱 FX3U 八进制 X0~X17 / Y0~Y17 寻址，支持在线梯形图与 ST 仿真',
  },
  {
    id: 'inovance_easy521',
    brand: 'inovance',
    brandZh: '汇川 Inovance',
    model: 'Easy521-0808TN',
    nameZh: '汇川 Easy521-0808TN 小型中型PLC (8DI/8DQ EtherCAT)',
    widthMm: 92,
    heightMm: 100,
    depthMm: 85,
    diCount: 8,
    dqCount: 8,
    powerW: 18,
    hmiModel: 'IT7070E',
    hmiNameZh: '汇川 InoTouchPad IT7070E 7寸触摸屏',
    diPrefix: 'X',
    dqPrefix: 'Y',
    octalIo: false,
    importHint: '采用汇川 AutoShop/InoProShop X0~X7 / Y0~Y7 寻址，支持 ST 源码与在线梯形图监控',
  },
  {
    id: 'inovance_h5u',
    brand: 'inovance',
    brandZh: '汇川 Inovance',
    model: 'H5U-1614MTD-A8',
    nameZh: '汇川 H5U-1614MTD 总线型运动控制PLC (16DI/14DQ)',
    widthMm: 120,
    heightMm: 100,
    depthMm: 88,
    diCount: 16,
    dqCount: 14,
    powerW: 22,
    hmiModel: 'IT7070E',
    hmiNameZh: '汇川 InoTouchPad IT7070E 7寸触摸屏',
    diPrefix: 'X',
    dqPrefix: 'Y',
    octalIo: false,
    importHint: '采用汇川 H5U X0~X15 / Y0~Y13 寻址，支持 AutoShop ST 源码与在线监控',
  },
];

export function getPlcProfile(idOrModel: string): PlcModelProfile {
  return (
    PLC_PROFILES.find(p => p.id === idOrModel || p.model.toLowerCase() === idOrModel.toLowerCase()) ??
    PLC_PROFILES[0]
  );
}

// ==================== IEC 60364 COPPER WIRE TABLE ====================
export interface WireRow {
  s: number;
  pvc: Record<InstallMethod, [number, number]>;
  xlpe: Record<InstallMethod, [number, number]>;
  note: string;
}

export const WIRE_TABLE: WireRow[] = [
  { s: 0.5,  pvc: { B1:[7,6],      C:[9,8],      E:[10,9]     }, xlpe: { B1:[8.5,7.5], C:[11,9.5],  E:[12,10.5]  }, note: '光电/磁性开关信号线、PLC I/O线、指示灯' },
  { s: 0.75, pvc: { B1:[10,8.5],   C:[12,10.5],  E:[13.5,12]  }, xlpe: { B1:[12,10.5], C:[14.5,13], E:[16,14]    }, note: '24V控制回路、继电器/接触器线圈、电磁阀线' },
  { s: 1.0,  pvc: { B1:[13,11],    C:[15,13.5],  E:[17,15]    }, xlpe: { B1:[16,14],   C:[18.5,16], E:[20.5,18]  }, note: '24V直流干线、220V小控制电源/风扇' },
  { s: 1.5,  pvc: { B1:[17.5,15.5],C:[19.5,17.5],E:[22,18.5]  }, xlpe: { B1:[23,20],   C:[24,22],   E:[26,23]    }, note: '220V小伺服/开关电源/照明、380V电机(≤2.2kW)' },
  { s: 2.5,  pvc: { B1:[24,21],    C:[27,24],    E:[30,25]    }, xlpe: { B1:[31,28],   C:[33,30],   E:[36,32]    }, note: '维修插座、1.5kW单相伺服/变频、380V电机(≤4kW)' },
  { s: 4,    pvc: { B1:[32,28],    C:[36,32],    E:[40,34]    }, xlpe: { B1:[42,37],   C:[45,40],   E:[49,42]    }, note: '单相大加热/变频、380V电机或变频器(5.5~7.5kW)' },
  { s: 6,    pvc: { B1:[41,36],    C:[46,41],    E:[51,43]    }, xlpe: { B1:[54,48],   C:[58,52],   E:[63,54]    }, note: '小型单机总进线、三相9~11kW动力回路' },
  { s: 10,   pvc: { B1:[57,50],    C:[63,57],    E:[70,60]    }, xlpe: { B1:[75,66],   C:[80,71],   E:[86,75]    }, note: '中型线体主进线(15~25kW)、15kW三相设备' },
  { s: 16,   pvc: { B1:[76,68],    C:[85,76],    E:[94,80]    }, xlpe: { B1:[100,88],  C:[107,96],  E:[115,100]  }, note: '中型主控柜进线(25~35kW)、22kW三相动力' },
  { s: 25,   pvc: { B1:[101,89],   C:[112,96],   E:[119,101]  }, xlpe: { B1:[133,117], C:[138,119], E:[149,127]  }, note: '产线总柜主进线(35~50kW)、100A总开关' },
  { s: 35,   pvc: { B1:[125,110],  C:[138,119],  E:[148,126]  }, xlpe: { B1:[164,144], C:[171,147], E:[185,158]  }, note: '中大型自动化线总进线(50~70kW)、125A总开关' },
  { s: 50,   pvc: { B1:[151,134],  C:[168,144],  E:[180,153]  }, xlpe: { B1:[198,175], C:[209,179], E:[225,192]  }, note: '大型产线总柜进线(70~95kW)、160A总开关' },
  { s: 70,   pvc: { B1:[192,171],  C:[213,184],  E:[232,196]  }, xlpe: { B1:[253,222], C:[269,229], E:[289,246]  }, note: '大型整线主配电柜(95~120kW)、200A总开关' },
  { s: 95,   pvc: { B1:[232,207],  C:[258,223],  E:[282,238]  }, xlpe: { B1:[306,269], C:[328,278], E:[352,298]  }, note: '整线主干进线(120~150kW)、250A塑壳断路器' },
  { s: 120,  pvc: { B1:[269,239],  C:[299,259],  E:[328,276]  }, xlpe: { B1:[354,312], C:[382,322], E:[410,346]  }, note: '车间级大型产线(150~180kW)、250~315A总开关' },
  { s: 150,  pvc: { B1:[309,275],  C:[344,299],  E:[379,319]  }, xlpe: { B1:[407,358], C:[441,371], E:[473,399]  }, note: '重型烘道/焊装线(180~220kW)、315A总进线' },
  { s: 185,  pvc: { B1:[353,314],  C:[392,341],  E:[434,364]  }, xlpe: { B1:[464,408], C:[506,424], E:[542,456]  }, note: '大型整线总配电(220~260kW)、400A塑壳断路器' },
  { s: 240,  pvc: { B1:[415,370],  C:[461,403],  E:[514,430]  }, xlpe: { B1:[546,481], C:[599,500], E:[641,538]  }, note: '超大型产线主干(>260kW，更高建议双拼或铜排)' },
];

export const TEMP_DERATING: Record<InsulationType, Record<number, number>> = {
  PVC:  { 25: 1.03, 30: 1.00, 35: 0.94, 40: 0.87, 45: 0.79, 50: 0.71 },
  XLPE: { 25: 1.04, 30: 1.00, 35: 0.96, 40: 0.91, 45: 0.87, 50: 0.82 },
};

export const STANDARD_BREAKERS = [1, 2, 3, 4, 6, 10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000];
export const STANDARD_CONTACTORS = [9, 12, 18, 25, 32, 40, 50, 65, 80, 95, 115, 150, 185, 225, 265, 330, 400];
export const STANDARD_THERMAL_RELAYS: Array<[number, number]> = [
  [0.63,1],[1,1.6],[1.6,2.5],[2.5,4],[4,6],[5.5,8],[7,10],[9,13],[12,18],[17,25],[23,32],[30,40],[37,50],[48,65],[63,80],[80,93]
];
export const STANDARD_SSR = [10, 25, 40, 60, 80, 100, 120];

export interface WiringModeDef {
  label: string;
  chain: string[];
  hasKM: boolean;
  hasFR: boolean;
  hasVFD: boolean;
  hasServo: boolean;
  hasSSR: boolean;
  hasRobot?: boolean;
  hasKA?: boolean;
}

export const WIRING_MODES: Record<string, WiringModeDef> = {
  dol_km_fr:    { label: '空开 → 接触器 → 热继 → 电机',           chain: ['空开 QF','接触器 KM','热继 FR','电机 M'],       hasKM:true,  hasFR:true,  hasVFD:false, hasServo:false, hasSSR:false },
  dol_km:       { label: '空开 → 接触器 → 电机/负载',             chain: ['空开 QF','接触器 KM','负载'],                   hasKM:true,  hasFR:false, hasVFD:false, hasServo:false, hasSSR:false },
  vfd_ctrl:     { label: '空开 → 变频器 → 电机',                  chain: ['空开 QF','变频器 VFD','电机 M'],                hasKM:false, hasFR:false, hasVFD:true,  hasServo:false, hasSSR:false },
  vfd_km:       { label: '空开 → 接触器 → 变频器 → 电机',         chain: ['空开 QF','主接触器 KM','变频器 VFD','电机 M'],  hasKM:true,  hasFR:false, hasVFD:true,  hasServo:false, hasSSR:false },
  servo_ctrl:   { label: '空开 → 伺服控制器 → 伺服电机',          chain: ['空开 QF','伺服控制器 SRV','伺服电机 SM'],       hasKM:false, hasFR:false, hasVFD:false, hasServo:true,  hasSSR:false },
  servo_km:     { label: '空开 → 接触器 → 伺服控制器 → 电机',     chain: ['空开 QF','主接触器 KM','伺服控制器 SRV','电机'],hasKM:true,  hasFR:false, hasVFD:false, hasServo:true,  hasSSR:false },
  robot_ctrl:   { label: '空开 → 机器人控制柜 → 机器人本体',      chain: ['空开 QF','机器人控制柜','工业机器人本体'],      hasKM:false, hasFR:false, hasVFD:false, hasServo:false, hasSSR:false, hasRobot:true },
  robot_km:     { label: '空开 → 安全接触器 → 机器人控制柜',      chain: ['空开 QF','安全接触器 KM','机器人控制柜','机器人本体'], hasKM:true, hasFR:false, hasVFD:false, hasServo:false, hasSSR:false, hasRobot:true },
  ssr_ctrl:     { label: '空开 → 固态继电器(SSR) → 加热',         chain: ['空开 QF','固态继电器 SSR','加热负载'],          hasKM:false, hasFR:false, hasVFD:false, hasServo:false, hasSSR:true  },
  breaker_only: { label: '空开直控 (空开 → 负载)',                chain: ['空开 QF','负载'],                               hasKM:false, hasFR:false, hasVFD:false, hasServo:false, hasSSR:false },
  rcbo_socket:  { label: '漏电保护空开 → 插座',                   chain: ['漏保 RCBO','维修插座'],                         hasKM:false, hasFR:false, hasVFD:false, hasServo:false, hasSSR:false },
  dc_bus:       { label: '24V电源 → DC空开 → 端子 → 器件',        chain: ['24V母线','DC空开','端子排','直流负载'],         hasKM:false, hasFR:false, hasVFD:false, hasServo:false, hasSSR:false, hasKA:false },
  valve_ka:     { label: '电源 → PLC输出 → 中间继电器 → 电磁阀',   chain: ['电源','PLC DO','中间继电器 KA','电磁阀 YV'],    hasKM:false, hasFR:false, hasVFD:false, hasServo:false, hasSSR:false, hasKA:true  },
  dc_sensor:    { label: '24V电源 → 端子排 → 传感器/开关',        chain: ['24V母线','信号端子排','传感器/开关 → PLC DI'],  hasKM:false, hasFR:false, hasVFD:false, hasServo:false, hasSSR:false, hasKA:false },
  coil_ctrl:    { label: '控制电源 → PLC输出 → 线圈',             chain: ['控制电源','PLC/按钮','继电器/接触器线圈'],      hasKM:false, hasFR:false, hasVFD:false, hasServo:false, hasSSR:false, hasKA:false },
};

export interface DeviceCatalogEntry {
  group: 'kit' | 'single';
  unitName: string;
  name: string;
  icon: string;
  defaultName: string;
  voltages: VoltageType[];
  wirings: string[];
  defaultVoltage: VoltageType;
  defaultWiring: string;
  defaultVal: number;
  defaultUnit: 'kW' | 'W' | 'A';
  pf: number;
  eff: number;
  kx: number;
  len: number;
  loadClass: 'motor' | 'drive' | 'resistive' | 'control' | 'socket' | 'dc24';
  minWire: number;
  presets: number[];
  presetUnit?: 'kW' | 'W';
  tip: string;
}

export const DEVICE_CATALOG: Record<string, DeviceCatalogEntry> = {
  motor: {
    group: 'kit', unitName: '套', name: '异步电机整套回路', icon: '⚙️', defaultName: '输送异步电机',
    voltages: ['3P380','1P220'], wirings: ['dol_km_fr','dol_km','vfd_ctrl','vfd_km','breaker_only'],
    defaultVoltage: '3P380', defaultWiring: 'vfd_ctrl', defaultVal: 1.5, defaultUnit: 'kW',
    pf: 0.83, eff: 0.88, kx: 0.85, len: 12, loadClass: 'motor', minWire: 1.5,
    presets: [0.37, 0.55, 0.75, 1.1, 1.5, 2.2, 3.0, 4.0, 5.5, 7.5, 11, 15],
    tip: '【整套1拖1】选2套 = 2个空开 + 2台变频器(或接触器) + 2台电机，同步3D柜内会按功率真实尺寸摆放并布线。',
  },
  servo: {
    group: 'kit', unitName: '套', name: '伺服电机整套(驱动+电机)', icon: '🎯', defaultName: '工位伺服电机',
    voltages: ['1P220','3P380'], wirings: ['servo_ctrl','servo_km'],
    defaultVoltage: '1P220', defaultWiring: 'servo_ctrl', defaultVal: 0.75, defaultUnit: 'kW',
    pf: 0.82, eff: 0.90, kx: 0.75, len: 10, loadClass: 'drive', minWire: 1.5,
    presets: [0.2, 0.4, 0.75, 1.0, 1.5, 2.0, 3.0, 5.0],
    tip: '【整套1拖1】自动包含支路空开 + 真实尺寸伺服驱动器 + 伺服电机 + 动力/编码器线。',
  },
  robot: {
    group: 'kit', unitName: '台', name: '工业机器人', icon: '🤖', defaultName: '工业机器人(六轴/SCARA)',
    voltages: ['3P380','1P220'], wirings: ['robot_ctrl','robot_km'],
    defaultVoltage: '3P380', defaultWiring: 'robot_ctrl', defaultVal: 3.0, defaultUnit: 'kW',
    pf: 0.85, eff: 0.90, kx: 0.70, len: 12, loadClass: 'drive', minWire: 1.5,
    presets: [1.0, 1.5, 2.0, 3.0, 4.5, 5.5, 7.5, 10.0],
    tip: '按机器人控制柜铭牌输入，自动配 D 型断路器与进线。',
  },
  heater: {
    group: 'kit', unitName: '套', name: '加热 / 温控整套', icon: '🔥', defaultName: '加热管/烘道',
    voltages: ['3P380','1P220'], wirings: ['ssr_ctrl','dol_km','breaker_only'],
    defaultVoltage: '3P380', defaultWiring: 'ssr_ctrl', defaultVal: 6.0, defaultUnit: 'kW',
    pf: 1.00, eff: 1.00, kx: 0.85, len: 12, loadClass: 'resistive', minWire: 1.5,
    presets: [0.5, 1.0, 1.5, 2.0, 3.0, 6.0, 9.0, 12.0, 15.0],
    tip: '含空开 + SSR固态继电器(带铝散热器)或接触器 + 加热负载。',
  },
  aux: {
    group: 'kit', unitName: '路', name: '照明 / 风扇 / 维修插座', icon: '💡', defaultName: '机台照明与维修插座',
    voltages: ['1P220'], wirings: ['rcbo_socket','breaker_only'],
    defaultVoltage: '1P220', defaultWiring: 'rcbo_socket', defaultVal: 1.0, defaultUnit: 'kW',
    pf: 0.90, eff: 1.00, kx: 0.40, len: 6, loadClass: 'socket', minWire: 2.5,
    presets: [0.1, 0.2, 0.5, 1.0, 1.5, 2.0],
    tip: '维修插座回路自动配 30mA 漏电保护空开 (RCBO)，线径 ≥ 2.5mm²。',
  },
  psu: {
    group: 'single', unitName: '台', name: '24V 开关电源', icon: '🔋', defaultName: 'DC24V 主开关电源',
    voltages: ['1P220','3P380'], wirings: ['breaker_only'],
    defaultVoltage: '1P220', defaultWiring: 'breaker_only', defaultVal: 240, defaultUnit: 'W',
    pf: 0.80, eff: 0.89, kx: 0.85, len: 3, loadClass: 'control', minWire: 1.5,
    presets: [60, 120, 240, 360, 480, 960], presetUnit: 'W',
    tip: '自动按额定瓦数决定 3D 开关电源实体宽度（120W/240W/480W），并核对 24V 直流总负载。',
  },
  valve: {
    group: 'single', unitName: '个', name: '电磁阀 / 阀岛', icon: '💨', defaultName: '气动电磁阀',
    voltages: ['DC24','1P220'], wirings: ['valve_ka','dc_bus','breaker_only'],
    defaultVoltage: 'DC24', defaultWiring: 'valve_ka', defaultVal: 3.0, defaultUnit: 'W',
    pf: 1.00, eff: 1.00, kx: 0.60, len: 8, loadClass: 'dc24', minWire: 0.75,
    presets: [1.8, 2.5, 3.0, 4.8, 6.0, 10, 15], presetUnit: 'W',
    tip: '选“PLC输出→中间继电器→电磁阀”会自动配发中间继电器 KA 并在 3D 柜内布局。',
  },
  photoelectric: {
    group: 'single', unitName: '个', name: '光电开关', icon: '👁️', defaultName: '光电开关传感器',
    voltages: ['DC24'], wirings: ['dc_sensor'],
    defaultVoltage: 'DC24', defaultWiring: 'dc_sensor', defaultVal: 0.8, defaultUnit: 'W',
    pf: 1.00, eff: 1.00, kx: 0.90, len: 10, loadClass: 'dc24', minWire: 0.5,
    presets: [0.5, 0.8, 1.2, 2.0], presetUnit: 'W',
    tip: '24V DC 供电，走 0.5mm² 信号线至底部 X2 端子排接入 PLC DI。',
  },
  magnetic: {
    group: 'single', unitName: '个', name: '磁性开关', icon: '🧲', defaultName: '气缸磁性开关',
    voltages: ['DC24'], wirings: ['dc_sensor'],
    defaultVoltage: 'DC24', defaultWiring: 'dc_sensor', defaultVal: 0.3, defaultUnit: 'W',
    pf: 1.00, eff: 1.00, kx: 0.80, len: 10, loadClass: 'dc24', minWire: 0.5,
    presets: [0.2, 0.3, 0.5], presetUnit: 'W',
    tip: '气缸限位磁性开关，直接填写总个数即可自动算端子位数与 24V 功耗。',
  },
  relay: {
    group: 'single', unitName: '个', name: '中间继电器(独立)', icon: '🧷', defaultName: '中间继电器(含底座)',
    voltages: ['DC24','1P220'], wirings: ['coil_ctrl'],
    defaultVoltage: 'DC24', defaultWiring: 'coil_ctrl', defaultVal: 1.0, defaultUnit: 'W',
    pf: 1.00, eff: 1.00, kx: 0.70, len: 2, loadClass: 'dc24', minWire: 0.75,
    presets: [0.5, 1.0, 1.5, 2.0], presetUnit: 'W',
    tip: '额外逻辑/隔离中间继电器，按数量占据导轨宽度并在 3D 柜中排布。',
  },
  contactor: {
    group: 'single', unitName: '台', name: '交流接触器(独立)', icon: '🔲', defaultName: '安全急停主接触器',
    voltages: ['DC24','1P220'], wirings: ['coil_ctrl'],
    defaultVoltage: 'DC24', defaultWiring: 'coil_ctrl', defaultVal: 8, defaultUnit: 'W',
    pf: 0.80, eff: 1.00, kx: 0.80, len: 2, loadClass: 'control', minWire: 0.75,
    presets: [5, 8, 12, 18], presetUnit: 'W',
    tip: '用于安全急停主接触器等独立器件。',
  },
  plc: {
    group: 'single', unitName: '套', name: 'PLC / IO / 触摸屏', icon: '🖥️', defaultName: 'PLC控制器+IO+触摸屏',
    voltages: ['DC24','1P220'], wirings: ['dc_bus','breaker_only'],
    defaultVoltage: 'DC24', defaultWiring: 'dc_bus', defaultVal: 60, defaultUnit: 'W',
    pf: 0.85, eff: 0.90, kx: 1.00, len: 3, loadClass: 'control', minWire: 0.75,
    presets: [30, 50, 80, 120, 250, 400], presetUnit: 'W',
    tip: 'PLC 品牌型号可在上方切换（西门子 S7-1200 / 三菱 FX5U & FX3U / 汇川 Easy521 & H5U），3D 外观与梯形图寻址自动同步！',
  },
  vfd: {
    group: 'single', unitName: '套', name: '变频器回路(按变频器填)', icon: '🎛️', defaultName: '变频器驱动回路',
    voltages: ['3P380','1P220'], wirings: ['vfd_ctrl','vfd_km'],
    defaultVoltage: '3P380', defaultWiring: 'vfd_ctrl', defaultVal: 2.2, defaultUnit: 'kW',
    pf: 0.85, eff: 0.92, kx: 0.80, len: 12, loadClass: 'drive', minWire: 1.5,
    presets: [0.4, 0.75, 1.5, 2.2, 3.7, 4.0, 5.5, 7.5, 11, 15, 22],
    tip: '直接按变频器功率添加一整套（含空开+变频器+出线至电机）。',
  },
  custom: {
    group: 'single', unitName: '台', name: '其他自定义', icon: '🔧', defaultName: '自定义电气设备',
    voltages: ['3P380','1P220','DC24'], wirings: ['breaker_only','dol_km','dol_km_fr','dc_bus'],
    defaultVoltage: '3P380', defaultWiring: 'breaker_only', defaultVal: 1.0, defaultUnit: 'kW',
    pf: 0.85, eff: 0.90, kx: 0.80, len: 10, loadClass: 'control', minWire: 1.5,
    presets: [0.5, 1.0, 2.0, 3.0, 5.0],
    tip: '可自由设定冷水机、激光打标机等任意设备。',
  },
};

export const LOAD_CLASS_RULES: Record<string, { mult: number; curve: 'C' | 'D'; minWire: number }> = {
  motor:     { mult: 1.50, curve: 'D', minWire: 1.5 },
  drive:     { mult: 1.35, curve: 'D', minWire: 1.5 },
  resistive: { mult: 1.20, curve: 'C', minWire: 1.5 },
  control:   { mult: 1.25, curve: 'C', minWire: 1.0 },
  socket:    { mult: 1.25, curve: 'C', minWire: 2.5 },
  dc24:      { mult: 1.25, curve: 'C', minWire: 0.5 },
};

export interface PowerConfig {
  projectName: string;
  supply: SupplyType;
  coil: CoilVoltage;
  plcProfileId: string;
  insulation: InsulationType;
  method: InstallMethod;
  temp: number;
  grouping: number;
  mainLen: number;
  vdLimit: number;
  margin: number;
  kxMode: KxMode;
}

export interface CircuitItem {
  id: number;
  type: string;
  name: string;
  voltage: VoltageType;
  wiring: string;
  phase: '3P' | 'L1' | 'L2' | 'L3' | 'DC';
  qty: number;
  val: number;
  unit: 'kW' | 'W' | 'A';
  pf: number;
  eff: number;
  kx: number;
  len: number;
}

export interface PowerState {
  config: PowerConfig;
  items: CircuitItem[];
}

export interface BreakerSelection {
  rating: number;
  poles: string;
  curve: 'C' | 'D';
  frame: 'MCB' | 'MCCB';
  isRcbo: boolean;
  label: string;
}

export interface ContactorSelection {
  rating: number;
  poles: string;
  label: string;
}

export interface ThermalSelection {
  range: string;
  label: string;
}

export interface SsrSelection {
  rating: number;
  type: string;
  label: string;
}

export interface WireSelection {
  size: number;
  runs: number;
  iz: number;
  vd: number;
  pe: number;
  upsizedByVd: boolean;
}

export interface ItemMetrics {
  cat: DeviceCatalogEntry;
  wm: WiringModeDef;
  qty: number;
  pf: number;
  eff: number;
  effKx: number;
  len: number;
  ratedKw: number;
  inputKw: number;
  unitCurrentA: number;
  totalInstalledKw: number;
  totalInputKw: number;
  totalCurrentA: number;
  demandKw: number;
  demandKvar: number;
  isSensorOrCoil: boolean;
  breaker: BreakerSelection | null;
  contactor: ContactorSelection | null;
  thermalRelay: ThermalSelection | null;
  ssr: SsrSelection | null;
  kaRelay: { qty: number; label: string } | null;
  wire: WireSelection;
}

export interface SystemSummary {
  rows: Array<{ item: CircuitItem; m: ItemMetrics }>;
  acInstalledKw: number;
  acDemandKw: number;
  acDemandKvar: number;
  totalKva: number;
  avgPf: number;
  dcInstalledW: number;
  dcDemandW: number;
  dcCurrentA: number;
  extraKmCoilW: number;
  psuRatedW: number;
  recommendedPsuW: number;
  psuDeficit: boolean;
  autoConvertedDcKw: number;
  phaseA: { L1: number; L2: number; L3: number };
  phaseKw: { L1: number; L2: number; L3: number };
  unbalancePct: number;
  has3PItem: boolean;
  balancedCurrentA: number;
  maxPhaseA: number;
  designCurrentBaseA: number;
  designCurrentA: number;
  mainBreakerRating: number;
  mainFrame: 'MCB' | 'MCCB';
  mainPoles: string;
  mainBreakerLabel: string;
  mainWire: WireSelection | null;
  mainCableSpec: string;
}

export interface BomItem {
  cat: string;
  name: string;
  spec: string;
  unit: string;
  qty: number;
  notes: Set<string>;
}

export interface CabinetSizeRecommendation {
  mountStyle: 'wall' | 'floor';
  mountStyleZh: string;
  outerW: number;
  outerH: number;
  outerD: number;
  plateW: number;
  plateH: number;
  doubleDoor: boolean;
  requiredPlateW: number;
  requiredPlateH: number;
  requiredDepth: number;
  utilizationPct: number;
  heatLoadW: number;
  coolingAdvice: string;
  dinRailMeters: number;
  ductMeters: number;
  specLabel: string;
  rowCount: number;
}

export const POWER_TEMPLATES: Record<string, { projectName: string; supply: SupplyType; coil: CoilVoltage; plcProfileId: string; items: Omit<CircuitItem, 'id'>[] }> = {
  single_line: {
    projectName: '单相220V非标单机电控柜方案',
    supply: '1P220',
    coil: 'DC24',
    plcProfileId: 'mitsubishi_fx5u',
    items: [
      { type:'motor', name:'输送皮带电机 (单进三出变频)', voltage:'1P220', wiring:'vfd_ctrl', phase:'L1', qty:1, val:0.75, unit:'kW', pf:0.85, eff:0.90, kx:0.85, len:8 },
      { type:'servo', name:'X/Y定位伺服驱动器', voltage:'1P220', wiring:'servo_km', phase:'L1', qty:2, val:0.75, unit:'kW', pf:0.82, eff:0.90, kx:0.75, len:6 },
      { type:'psu',   name:'DC24V 主开关电源', voltage:'1P220', wiring:'breaker_only', phase:'L1', qty:1, val:240, unit:'W', pf:0.80, eff:0.89, kx:0.85, len:2 },
      { type:'plc',   name:'PLC主机 + 触摸屏', voltage:'DC24', wiring:'dc_bus', phase:'DC', qty:1, val:45, unit:'W', pf:1.0, eff:1.0, kx:1.0, len:2 },
      { type:'relay', name:'输出中间继电器', voltage:'DC24', wiring:'coil_ctrl', phase:'DC', qty:4, val:1.0, unit:'W', pf:1.0, eff:1.0, kx:0.70, len:2 },
      { type:'photoelectric', name:'工位检测光电开关', voltage:'DC24', wiring:'dc_sensor', phase:'DC', qty:6, val:0.8, unit:'W', pf:1.0, eff:1.0, kx:0.90, len:8 },
      { type:'magnetic', name:'气缸限位磁性开关', voltage:'DC24', wiring:'dc_sensor', phase:'DC', qty:10, val:0.3, unit:'W', pf:1.0, eff:1.0, kx:0.80, len:8 },
      { type:'valve', name:'气动电磁阀', voltage:'DC24', wiring:'dc_bus', phase:'DC', qty:6, val:3.0, unit:'W', pf:1.0, eff:1.0, kx:0.60, len:6 },
      { type:'aux',   name:'柜内照明 + 维修插座', voltage:'1P220', wiring:'rcbo_socket', phase:'L1', qty:1, val:0.8, unit:'kW', pf:0.90, eff:1.0, kx:0.35, len:3 },
    ],
  },
  three_mid: {
    projectName: '三相380V自动化装配线主控柜方案',
    supply: '3P380',
    coil: 'DC24',
    plcProfileId: 'siemens_1214c',
    items: [
      { type:'motor', name:'倍速链主输送电机', voltage:'3P380', wiring:'vfd_ctrl', phase:'3P', qty:1, val:1.5, unit:'kW', pf:0.85, eff:0.92, kx:0.85, len:15 },
      { type:'motor', name:'提升机直启电机', voltage:'3P380', wiring:'dol_km_fr', phase:'3P', qty:1, val:2.2, unit:'kW', pf:0.83, eff:0.85, kx:0.80, len:12 },
      { type:'servo', name:'精密定位伺服轴', voltage:'1P220', wiring:'servo_ctrl', phase:'L1', qty:2, val:0.75, unit:'kW', pf:0.82, eff:0.90, kx:0.75, len:10 },
      { type:'heater',name:'固化段三相加热器', voltage:'3P380', wiring:'ssr_ctrl', phase:'3P', qty:1, val:6.0, unit:'kW', pf:1.00, eff:1.00, kx:0.85, len:14 },
      { type:'psu',   name:'DC24V 主开关电源', voltage:'1P220', wiring:'breaker_only', phase:'L2', qty:1, val:240, unit:'W', pf:0.80, eff:0.89, kx:0.85, len:3 },
      { type:'plc',   name:'PLC主站 + 触摸屏', voltage:'DC24', wiring:'dc_bus', phase:'DC', qty:1, val:60, unit:'W', pf:1.0, eff:1.0, kx:1.0, len:3 },
      { type:'relay', name:'逻辑控制中间继电器', voltage:'DC24', wiring:'coil_ctrl', phase:'DC', qty:4, val:1.0, unit:'W', pf:1.0, eff:1.0, kx:0.70, len:2 },
      { type:'photoelectric', name:'物料到位光电开关', voltage:'DC24', wiring:'dc_sensor', phase:'DC', qty:8, val:0.8, unit:'W', pf:1.0, eff:1.0, kx:0.90, len:12 },
      { type:'magnetic', name:'气缸动作磁性开关', voltage:'DC24', wiring:'dc_sensor', phase:'DC', qty:12, val:0.3, unit:'W', pf:1.0, eff:1.0, kx:0.80, len:12 },
      { type:'valve', name:'气动电磁阀组', voltage:'DC24', wiring:'dc_bus', phase:'DC', qty:8, val:3.0, unit:'W', pf:1.0, eff:1.0, kx:0.60, len:10 },
      { type:'aux',   name:'线体照明及检修插座', voltage:'1P220', wiring:'rcbo_socket', phase:'L3', qty:1, val:1.0, unit:'kW', pf:0.90, eff:1.00, kx:0.40, len:8 },
    ],
  },
  three_inovance: {
    projectName: '汇川EtherCAT多轴伺服产线电控柜',
    supply: '3P380',
    coil: 'DC24',
    plcProfileId: 'inovance_easy521',
    items: [
      { type:'servo', name:'EtherCAT X/Y/Z三轴伺服', voltage:'1P220', wiring:'servo_km', phase:'L1', qty:3, val:0.75, unit:'kW', pf:0.82, eff:0.90, kx:0.75, len:10 },
      { type:'motor', name:'主输送变频电机', voltage:'3P380', wiring:'vfd_ctrl', phase:'3P', qty:1, val:2.2, unit:'kW', pf:0.85, eff:0.92, kx:0.85, len:14 },
      { type:'motor', name:'真空吸盘直启泵', voltage:'3P380', wiring:'dol_km_fr', phase:'3P', qty:1, val:1.5, unit:'kW', pf:0.83, eff:0.86, kx:0.80, len:12 },
      { type:'psu',   name:'DC24V 480W 开关电源', voltage:'1P220', wiring:'breaker_only', phase:'L2', qty:1, val:480, unit:'W', pf:0.80, eff:0.89, kx:0.85, len:3 },
      { type:'plc',   name:'汇川 Easy521 + IT7070E', voltage:'DC24', wiring:'dc_bus', phase:'DC', qty:1, val:55, unit:'W', pf:1.0, eff:1.0, kx:1.0, len:3 },
      { type:'relay', name:'输出隔离继电器', voltage:'DC24', wiring:'coil_ctrl', phase:'DC', qty:4, val:1.0, unit:'W', pf:1.0, eff:1.0, kx:0.70, len:2 },
      { type:'photoelectric', name:'光电感应开关', voltage:'DC24', wiring:'dc_sensor', phase:'DC', qty:10, val:0.8, unit:'W', pf:1.0, eff:1.0, kx:0.90, len:10 },
      { type:'valve', name:'气动电磁阀', voltage:'DC24', wiring:'dc_bus', phase:'DC', qty:8, val:3.0, unit:'W', pf:1.0, eff:1.0, kx:0.60, len:8 },
      { type:'aux',   name:'柜内照明与插座', voltage:'1P220', wiring:'rcbo_socket', phase:'L3', qty:1, val:0.8, unit:'kW', pf:0.90, eff:1.00, kx:0.40, len:6 },
    ],
  },
  three_large: {
    projectName: '三相380V大型产线主配电柜方案',
    supply: '3P380',
    coil: 'DC24',
    plcProfileId: 'siemens_1214c',
    items: [
      { type:'vfd',   name:'主线变频驱动电机', voltage:'3P380', wiring:'vfd_km', phase:'3P', qty:2, val:4.0, unit:'kW', pf:0.85, eff:0.93, kx:0.85, len:20 },
      { type:'motor', name:'真空泵直启电机', voltage:'3P380', wiring:'dol_km_fr', phase:'3P', qty:2, val:3.0, unit:'kW', pf:0.84, eff:0.86, kx:0.85, len:15 },
      { type:'heater',name:'热封烘道三相加热', voltage:'3P380', wiring:'ssr_ctrl', phase:'3P', qty:1, val:12.0, unit:'kW', pf:1.00, eff:1.00, kx:0.85, len:18 },
      { type:'servo', name:'高速同步伺服控制器', voltage:'3P380', wiring:'servo_ctrl', phase:'3P', qty:2, val:2.0, unit:'kW', pf:0.85, eff:0.92, kx:0.75, len:15 },
      { type:'psu',   name:'DC24V 冗余开关电源', voltage:'1P220', wiring:'breaker_only', phase:'L1', qty:2, val:480, unit:'W', pf:0.80, eff:0.89, kx:0.85, len:3 },
      { type:'plc',   name:'PLC主控 + 视觉工控机', voltage:'1P220', wiring:'breaker_only', phase:'L2', qty:1, val:450, unit:'W', pf:0.85, eff:0.90, kx:0.95, len:5 },
      { type:'relay', name:'中间继电器排', voltage:'DC24', wiring:'coil_ctrl', phase:'DC', qty:8, val:1.0, unit:'W', pf:1.0, eff:1.0, kx:0.70, len:3 },
      { type:'photoelectric', name:'产线光电开关组', voltage:'DC24', wiring:'dc_sensor', phase:'DC', qty:20, val:0.8, unit:'W', pf:1.0, eff:1.0, kx:0.90, len:15 },
      { type:'magnetic', name:'气缸磁性开关组', voltage:'DC24', wiring:'dc_sensor', phase:'DC', qty:32, val:0.3, unit:'W', pf:1.0, eff:1.0, kx:0.80, len:15 },
      { type:'valve', name:'气动电磁阀岛', voltage:'DC24', wiring:'dc_bus', phase:'DC', qty:16, val:3.0, unit:'W', pf:1.0, eff:1.0, kx:0.60, len:12 },
      { type:'aux',   name:'柜顶空调 + 检修插座', voltage:'1P220', wiring:'rcbo_socket', phase:'L3', qty:1, val:1.8, unit:'kW', pf:0.88, eff:0.95, kx:0.60, len:6 },
    ],
  },
};

// ==================== ELECTRICAL CALCULATION FUNCTIONS ====================
const RHO_CU = 0.0215;
const REACTANCE_X = 0.00008;

export function getDeratingFactor(cfg: PowerConfig) {
  const kt = TEMP_DERATING[cfg.insulation]?.[cfg.temp] ?? 1.0;
  const kg = Number(cfg.grouping) || 1.0;
  return { kt, kg, total: kt * kg };
}

export function getWireAmpacity(row: WireRow, cores: 2 | 3, cfg: PowerConfig) {
  const ins = cfg.insulation === 'XLPE' ? 'xlpe' : 'pvc';
  const m = row[ins][cfg.method] || row[ins].B1;
  const base = cores === 3 ? m[1] : m[0];
  const df = getDeratingFactor(cfg);
  return { base, iz: base * df.total, df };
}

export function calcVoltageDropPct(
  currentA: number,
  lengthM: number,
  wireSize: number,
  voltage: VoltageType,
  pf: number
): number {
  if (!currentA || !lengthM || !wireSize) return 0;
  const cosPhi = Math.min(1, Math.max(0.1, pf || 0.85));
  const sinPhi = Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));
  const R = RHO_CU / wireSize;
  if (voltage === '3P380') {
    return ((Math.sqrt(3) * currentA * lengthM * (R * cosPhi + REACTANCE_X * sinPhi)) / 380) * 100;
  } else if (voltage === '1P220') {
    return ((2 * currentA * lengthM * (R * cosPhi + REACTANCE_X * sinPhi)) / 220) * 100;
  }
  return ((2 * currentA * lengthM * R) / 24) * 100;
}

export function getPESize(phaseSize: number): number {
  if (phaseSize <= 16) return phaseSize;
  if (phaseSize <= 35) return 16;
  const found = WIRE_TABLE.find(w => w.s >= phaseSize / 2);
  return found ? found.s : phaseSize / 2;
}

export function pickBreaker(
  currentA: number,
  loadClass: string,
  voltage: VoltageType,
  wiring: string
): BreakerSelection {
  const rule = LOAD_CLASS_RULES[loadClass] || LOAD_CLASS_RULES.control;
  let mult = rule.mult;
  let curve: 'C' | 'D' = rule.curve;
  if (['vfd_ctrl', 'vfd_km', 'servo_ctrl', 'servo_km', 'robot_ctrl', 'robot_km'].includes(wiring)) {
    mult = 1.35;
    curve = 'D';
  } else if (wiring === 'dol_km_fr' || wiring === 'dol_km') {
    mult = 1.50;
    curve = 'D';
  } else if (wiring === 'ssr_ctrl') {
    mult = 1.20;
    curve = 'C';
  }
  const req = Math.max(0.5, currentA * mult);
  const rating = STANDARD_BREAKERS.find(b => b >= req) || Math.ceil(req / 100) * 100;
  const poles = voltage === '3P380' ? '3P' : voltage === 'DC24' ? '2P DC' : '2P';
  const frame: 'MCB' | 'MCCB' = rating <= 63 ? 'MCB' : 'MCCB';
  const isRcbo = wiring === 'rcbo_socket';
  const label = isRcbo
    ? `${poles} C${rating}A RCBO漏保`
    : frame === 'MCB'
      ? `${poles} ${curve}${rating}A`
      : `${poles} ${rating}A MCCB`;
  return { rating, poles, curve, frame, isRcbo, label };
}

export function pickContactor(currentA: number, isResistive: boolean, voltage: VoltageType): ContactorSelection {
  const mult = isResistive ? 1.15 : 1.25;
  const req = Math.max(6, currentA * mult);
  const rating = STANDARD_CONTACTORS.find(c => c >= req) || Math.ceil(req / 50) * 50;
  const poles = voltage === '3P380' ? '3P' : '2P/3P';
  return { rating, poles, label: `KM ${rating}A (${poles})` };
}

export function pickThermalRelay(currentA: number): ThermalSelection {
  let found = STANDARD_THERMAL_RELAYS.find(([mn, mx]) => currentA >= mn * 0.9 && currentA <= mx * 0.95);
  if (!found) found = STANDARD_THERMAL_RELAYS.find(([, mx]) => currentA <= mx);
  if (!found) {
    return { range: `${Math.floor(currentA * 0.8)}~${Math.ceil(currentA * 1.2)}A`, label: `FR ${Math.ceil(currentA)}A` };
  }
  return { range: `${found[0]}~${found[1]}A`, label: `FR ${found[0]}~${found[1]}A` };
}

export function pickSSR(currentA: number, voltage: VoltageType): SsrSelection {
  const req = Math.max(10, currentA * 2.0);
  const rating = STANDARD_SSR.find(s => s >= req) || Math.ceil(req / 20) * 20;
  const type = voltage === '3P380' ? '三相SSR' : '单相SSR';
  return { rating, type, label: `${type} ${rating}A` };
}

export function pickWire(
  currentA: number,
  breakerA: number,
  voltage: VoltageType,
  lengthM: number,
  pf: number,
  minWire: number,
  cfg: PowerConfig
): WireSelection {
  const cores: 2 | 3 = voltage === '3P380' ? 3 : 2;
  const vdLimit = Number(cfg.vdLimit) || 3;
  const targetCurrent = Math.max(currentA, breakerA || 0);

  let chosen: { row: WireRow; iz: number } | null = null;
  for (const row of WIRE_TABLE) {
    if (row.s < minWire) continue;
    const { iz } = getWireAmpacity(row, cores, cfg);
    if (iz >= targetCurrent) {
      chosen = { row, iz };
      break;
    }
  }
  if (!chosen) {
    const maxRow = WIRE_TABLE[WIRE_TABLE.length - 1];
    const { iz: sIz } = getWireAmpacity(maxRow, cores, cfg);
    const runs = Math.ceil(targetCurrent / sIz);
    let best = { runs, row: maxRow, iz: sIz * runs };
    for (const row of WIRE_TABLE) {
      if (row.s < 70) continue;
      const { iz } = getWireAmpacity(row, cores, cfg);
      if (iz * runs >= targetCurrent) {
        best = { runs, row, iz: iz * runs };
        break;
      }
    }
    const vd = calcVoltageDropPct(currentA / best.runs, lengthM, best.row.s, voltage, pf);
    return { size: best.row.s, runs: best.runs, iz: best.iz, vd, pe: getPESize(best.row.s), upsizedByVd: false };
  }

  let vd = calcVoltageDropPct(currentA, lengthM, chosen.row.s, voltage, pf);
  let upsizedByVd = false;
  if (vd > vdLimit) {
    const idx = WIRE_TABLE.indexOf(chosen.row);
    for (let i = idx + 1; i < WIRE_TABLE.length; i++) {
      const cand = WIRE_TABLE[i];
      const candVd = calcVoltageDropPct(currentA, lengthM, cand.s, voltage, pf);
      const { iz } = getWireAmpacity(cand, cores, cfg);
      chosen = { row: cand, iz };
      vd = candVd;
      upsizedByVd = true;
      if (candVd <= vdLimit) break;
    }
  }
  return { size: chosen.row.s, runs: 1, iz: chosen.iz, vd, pe: getPESize(chosen.row.s), upsizedByVd };
}

export function formatMainCable(wire: WireSelection, supply: SupplyType, cfg: PowerConfig): string {
  const prefix = cfg.insulation === 'XLPE' ? 'YJV' : wire.size >= 10 ? 'VV/YJV' : 'RVV';
  const rp = wire.runs > 1 ? `${wire.runs}×(` : '';
  const rs = wire.runs > 1 ? ')' : '';
  if (supply === '3P380') {
    return wire.size <= 16
      ? `${rp}${prefix} 5×${wire.size}${rs} mm²`
      : `${rp}${prefix} 4×${wire.size}+1×${wire.pe}${rs} mm²`;
  }
  return `${rp}${prefix} 3×${wire.size}${rs} mm²`;
}

export function calcItemMetrics(item: CircuitItem, cfg: PowerConfig): ItemMetrics {
  const cat = DEVICE_CATALOG[item.type] || DEVICE_CATALOG.custom;
  const wm = WIRING_MODES[item.wiring] || WIRING_MODES.breaker_only;
  const qty = Math.max(1, Math.round(item.qty) || 1);
  const rawVal = Math.max(0, Number(item.val) || 0);
  const pf = item.voltage === 'DC24' ? 1.0 : Math.min(1, Math.max(0.2, Number(item.pf) || cat.pf));
  const eff = Math.min(1, Math.max(0.2, Number(item.eff) || cat.eff));
  const kxItem = Math.min(1, Math.max(0.1, Number(item.kx) || cat.kx));
  const len = Math.max(1, Number(item.len) || 5);

  let ratedKw = 0;
  let inputKw = 0;
  let unitCurrentA = 0;

  if (item.unit === 'A') {
    unitCurrentA = rawVal;
    inputKw =
      item.voltage === '3P380'
        ? (Math.sqrt(3) * 380 * unitCurrentA * pf) / 1000
        : item.voltage === '1P220'
          ? (220 * unitCurrentA * pf) / 1000
          : (24 * unitCurrentA) / 1000;
    ratedKw = inputKw * eff;
  } else {
    ratedKw = item.unit === 'W' ? rawVal / 1000 : rawVal;
    inputKw = ratedKw / eff;
    unitCurrentA =
      item.voltage === '3P380'
        ? (inputKw * 1000) / (Math.sqrt(3) * 380 * pf)
        : item.voltage === '1P220'
          ? (inputKw * 1000) / (220 * pf)
          : (inputKw * 1000) / 24;
  }

  let effKx = kxItem;
  if (cfg.kxMode === 'full') effKx = 1.0;
  else if (cfg.kxMode === 'global08') effKx = 0.8;

  const totalInstalledKw = ratedKw * qty;
  const totalInputKw = inputKw * qty;
  const totalCurrentA = unitCurrentA * qty;
  const demandKw = totalInputKw * effKx;
  const tanPhi = Math.sqrt(Math.max(0, 1 - pf * pf)) / pf;
  const demandKvar = demandKw * tanPhi;

  const isSensorOrCoil = item.wiring === 'dc_sensor' || item.wiring === 'coil_ctrl';
  let breaker: BreakerSelection | null = null;
  if (!isSensorOrCoil) {
    const breakerBaseI = item.voltage === 'DC24' ? totalCurrentA : unitCurrentA;
    breaker = pickBreaker(breakerBaseI, cat.loadClass, item.voltage, item.wiring);
  }

  const contactor = wm.hasKM ? pickContactor(unitCurrentA, item.type === 'heater', item.voltage) : null;
  const thermalRelay = wm.hasFR ? pickThermalRelay(unitCurrentA) : null;
  const ssr = wm.hasSSR ? pickSSR(unitCurrentA, item.voltage) : null;
  const kaRelay = wm.hasKA ? { qty, label: `KA 中间继电器 ×${qty}` } : null;

  const wire = isSensorOrCoil
    ? pickWire(unitCurrentA, 0, item.voltage, len, pf, cat.minWire || 0.5, cfg)
    : pickWire(item.voltage === 'DC24' ? totalCurrentA : unitCurrentA, breaker ? breaker.rating : 0, item.voltage, len, pf, cat.minWire, cfg);

  return {
    cat, wm, qty, pf, eff, effKx, len,
    ratedKw, inputKw, unitCurrentA,
    totalInstalledKw, totalInputKw, totalCurrentA,
    demandKw, demandKvar,
    isSensorOrCoil, breaker, contactor, thermalRelay, ssr, kaRelay, wire,
  };
}

export function calcSystemSummary(state: PowerState): SystemSummary {
  const cfg = state.config;
  const rows = state.items.map(item => ({ item, m: calcItemMetrics(item, cfg) }));

  let acInstalledKw = 0;
  let acDemandKw = 0;
  let acDemandKvar = 0;
  let dcInstalledW = 0;
  let dcDemandW = 0;
  let dcCurrentA = 0;
  let psuRatedW = 0;
  let has3PItem = false;
  let extraKmCoilW = 0;

  const phaseA = { L1: 0, L2: 0, L3: 0 };
  const phaseKw = { L1: 0, L2: 0, L3: 0 };

  for (const { item, m } of rows) {
    if (m.contactor && cfg.coil === 'DC24') {
      extraKmCoilW += (m.contactor.rating <= 32 ? 6 : 12) * m.qty;
    }
    if (m.kaRelay && cfg.coil === 'DC24') {
      extraKmCoilW += 1.0 * m.qty;
    }

    if (item.voltage === 'DC24') {
      dcInstalledW += m.totalInputKw * 1000;
      dcDemandW += m.demandKw * 1000;
      dcCurrentA += m.totalCurrentA * m.effKx;
    } else {
      if (item.type === 'psu') psuRatedW += m.totalInstalledKw * 1000;
      acInstalledKw += m.totalInstalledKw;
      acDemandKw += m.demandKw;
      acDemandKvar += m.demandKvar;

      const demI = m.totalCurrentA * m.effKx;
      if (item.voltage === '3P380') {
        has3PItem = true;
        phaseA.L1 += demI;
        phaseA.L2 += demI;
        phaseA.L3 += demI;
        phaseKw.L1 += m.demandKw / 3;
        phaseKw.L2 += m.demandKw / 3;
        phaseKw.L3 += m.demandKw / 3;
      } else {
        const ph: 'L1' | 'L2' | 'L3' =
          cfg.supply === '1P220'
            ? 'L1'
            : item.phase === 'L2' || item.phase === 'L3'
              ? item.phase
              : 'L1';
        phaseA[ph] += demI;
        phaseKw[ph] += m.demandKw;
      }
    }
  }

  if (extraKmCoilW > 0) {
    dcInstalledW += extraKmCoilW;
    dcDemandW += extraKmCoilW * 0.85;
    dcCurrentA += (extraKmCoilW * 0.85) / 24;
  }

  const recommendedPsuW = dcDemandW > 0 ? Math.max(60, Math.ceil((dcDemandW * 1.3) / 60) * 60) : 0;
  const psuDeficit = dcDemandW > 0 && psuRatedW > 0 && psuRatedW < dcDemandW * 1.15;

  let autoConvertedDcKw = 0;
  if (dcDemandW > 0 && psuRatedW === 0) {
    autoConvertedDcKw = dcDemandW / 1000 / 0.88;
    acInstalledKw += dcInstalledW / 1000 / 0.88;
    acDemandKw += autoConvertedDcKw;
    const psuPf = 0.8;
    acDemandKvar += autoConvertedDcKw * (Math.sqrt(1 - psuPf * psuPf) / psuPf);
    const psuI = (autoConvertedDcKw * 1000) / (220 * psuPf);
    const ph: 'L1' | 'L2' | 'L3' =
      cfg.supply === '3P380'
        ? (['L1', 'L2', 'L3'] as const).slice().sort((a, b) => phaseA[a] - phaseA[b])[0]
        : 'L1';
    phaseA[ph] += psuI;
    phaseKw[ph] += autoConvertedDcKw;
  }

  const totalKva = Math.sqrt(acDemandKw * acDemandKw + acDemandKvar * acDemandKvar);
  const avgPf = totalKva > 0 ? acDemandKw / totalKva : 0.85;
  const marginMult = 1 + Math.max(0, Number(cfg.margin) || 0) / 100;

  let balancedCurrentA = 0;
  let maxPhaseA = 0;
  let unbalancePct = 0;
  if (cfg.supply === '3P380') {
    balancedCurrentA = totalKva > 0 ? (totalKva * 1000) / (Math.sqrt(3) * 380) : 0;
    const arr = [phaseA.L1, phaseA.L2, phaseA.L3];
    maxPhaseA = Math.max(...arr);
    const avg = (arr[0] + arr[1] + arr[2]) / 3;
    const maxDev = Math.max(...arr.map(v => Math.abs(v - avg)));
    unbalancePct = avg > 0.01 ? (maxDev / avg) * 100 : 0;
  } else {
    balancedCurrentA = totalKva > 0 ? (totalKva * 1000) / 220 : 0;
    maxPhaseA = phaseA.L1;
  }

  const designCurrentBaseA = Math.max(balancedCurrentA, maxPhaseA);
  const designCurrentA = designCurrentBaseA * marginMult;

  const mainBreakerTarget = Math.max(designCurrentA * 1.1, designCurrentBaseA * 1.25);
  const mainBreakerRating =
    designCurrentA > 0
      ? STANDARD_BREAKERS.find(b => b >= mainBreakerTarget) || Math.ceil(mainBreakerTarget / 100) * 100
      : 0;
  const mainFrame: 'MCB' | 'MCCB' = mainBreakerRating <= 63 ? 'MCB' : 'MCCB';
  const mainPoles = cfg.supply === '3P380' ? '3P / 4P' : '2P';
  const mainBreakerLabel =
    mainBreakerRating > 0
      ? mainFrame === 'MCB'
        ? `${mainPoles} D${mainBreakerRating}A MCB`
        : `${mainPoles} ${mainBreakerRating}A MCCB`
      : '--';

  const mainWire =
    mainBreakerRating > 0
      ? pickWire(designCurrentA, mainBreakerRating, cfg.supply, Number(cfg.mainLen) || 15, avgPf, 2.5, cfg)
      : null;
  const mainCableSpec = mainWire ? formatMainCable(mainWire, cfg.supply, cfg) : '--';

  return {
    rows, acInstalledKw, acDemandKw, acDemandKvar, totalKva, avgPf,
    dcInstalledW, dcDemandW, dcCurrentA, extraKmCoilW, psuRatedW, recommendedPsuW, psuDeficit, autoConvertedDcKw,
    phaseA, phaseKw, unbalancePct, has3PItem,
    balancedCurrentA, maxPhaseA, designCurrentBaseA, designCurrentA,
    mainBreakerRating, mainFrame, mainPoles, mainBreakerLabel, mainWire, mainCableSpec,
  };
}

export function buildAggregatedBOM(
  state: PowerState,
  sum: SystemSummary,
  cabRec: CabinetSizeRecommendation,
  wires3D?: Wire[]
): BomItem[] {
  const cfg = state.config;
  const plcProf = getPlcProfile(cfg.plcProfileId);
  const map = new Map<string, BomItem>();
  const add = (cat: string, name: string, spec: string, unit: string, qty: number, note: string) => {
    if (!qty || qty <= 0) return;
    const key = `${cat}||${name}||${spec}`;
    if (!map.has(key)) {
      map.set(key, { cat, name, spec, unit, qty: 0, notes: new Set() });
    }
    const entry = map.get(key)!;
    entry.qty += qty;
    if (note) entry.notes.add(note);
  };

  // 0. Cabinet Enclosure & Cooling (THE KEY BUYING SPEC!)
  add(
    '0. 电控柜体与温控散热',
    `工业电控柜 (${cabRec.mountStyleZh})`,
    `外柜 ${cabRec.outerW}×${cabRec.outerH}×${cabRec.outerD} mm · 安装底板 ${cabRec.plateW}×${cabRec.plateH} mm${cabRec.doubleDoor ? ' (双开门)' : ' (单开门)'} · RAL7035`,
    '台',
    1,
    `按元器件真实尺寸核算 (空间占用约 ${cabRec.utilizationPct}%，含散热与扩容余量)`
  );
  add(
    '0. 电控柜体与温控散热',
    '柜体散热与过滤风扇组',
    cabRec.coolingAdvice,
    '套',
    1,
    `柜内预计总发热量 ≈ ${cabRec.heatLoadW} W`
  );
  add(
    '0. 电控柜体与温控散热',
    'DIN 35mm 钢制导轨',
    'TS35×7.5 标准安装导轨',
    '米',
    cabRec.dinRailMeters,
    `共 ${cabRec.rowCount} 排安装导轨`
  );
  add(
    '0. 电控柜体与温控散热',
    'PVC 阻燃开孔行线槽',
    '40×60mm 工业灰行线槽 (含槽盖)',
    '米',
    cabRec.ductMeters,
    '横竖走线槽汇总(含15%裁剪余量)'
  );

  // 1. Main Breaker
  if (sum.mainBreakerRating > 0) {
    add('1. 断路器与保护', '总进线断路器 (主开关)', `${sum.mainBreakerLabel} (分断能力 ≥10kA)`, '台', 1, '主电源进线总保护');
  }

  let totalPowerTerminals = 0;
  let totalSignalTerminals = 0;
  const wireLengths = new Map<string, { m: number; notes: Set<string> }>();
  const addWireLen = (spec: string, meters: number, note: string) => {
    if (!wireLengths.has(spec)) wireLengths.set(spec, { m: 0, notes: new Set() });
    wireLengths.get(spec)!.m += meters;
    if (note) wireLengths.get(spec)!.notes.add(note);
  };

  if (sum.mainWire) {
    const mLen = Math.ceil(((Number(cfg.mainLen) || 15) * 1.15) / 5) * 5;
    add('6. 电缆与电线', '主进线电源电缆', sum.mainCableSpec, '米', mLen, '主电源进线(含15%余量)');
  }

  let hasExplicitPlc = false;
  for (const { item, m } of sum.rows) {
    const vText = item.voltage === '3P380' ? '三相380V' : item.voltage === '1P220' ? '单相220V' : '直流24V';
    const pText = item.unit === 'A' ? `${item.val}A` : `${item.val}${item.unit}`;

    if (m.breaker) {
      const bQty = item.voltage === 'DC24' ? 1 : m.qty;
      const bType = m.breaker.isRcbo ? '漏电保护断路器 (RCBO)' : m.breaker.frame === 'MCB' ? '微型断路器 (MCB)' : '塑壳断路器 (MCCB)';
      add('1. 断路器与保护', bType, m.breaker.label, '台', bQty, item.name);
    }
    if (m.contactor) {
      add('2. 接触器与继电器', '交流接触器 (KM)', `${m.contactor.poles} 额定${m.contactor.rating}A / 线圈${cfg.coil}`, '台', m.qty, item.name);
    }
    if (item.type === 'contactor') {
      add('2. 接触器与继电器', '交流接触器 (独立控制)', `线圈${item.voltage === 'DC24' ? 'DC24V' : 'AC220V'} (功耗${pText})`, '台', m.qty, item.name);
    }
    if (m.thermalRelay) {
      add('1. 断路器与保护', '热过载继电器 (FR)', `整定范围 ${m.thermalRelay.range}`, '台', m.qty, item.name);
    }
    if (m.ssr) {
      add('2. 接触器与继电器', '固态继电器 (SSR+铝散热器)', `${m.ssr.type} 额定${m.ssr.rating}A (DC控AC)`, '套', m.qty, item.name);
    }
    if (item.type === 'relay') {
      add('2. 接触器与继电器', '中间继电器 (含导轨底座)', `线圈${item.voltage === 'DC24' ? 'DC24V' : 'AC220V'} 2开2闭`, '套', m.qty, item.name);
    }
    if (m.kaRelay) {
      add('2. 接触器与继电器', '中间继电器 (含导轨底座)', `线圈${cfg.coil} 2开2闭 (驱动电磁阀)`, '套', m.qty, item.name);
    }
    if (m.wm.hasVFD || item.type === 'vfd') {
      const inOut = item.voltage === '3P380' ? '三相380V进 / 三相380V U/V/W出' : '单相220V进 / 三相220V U/V/W出';
      add('3. 驱动器与控制器', '变频器 (VFD)', `${inOut} · 适配功率 ${pText}`, '台', m.qty, item.name);
    }
    if (m.wm.hasServo || item.type === 'servo') {
      const inOut = item.voltage === '3P380' ? '三相380V进 / 三相380V U/V/W出' : '单相220V进 / 三相220V U/V/W出';
      add('3. 驱动器与控制器', '伺服驱动器 (SRV)', `${inOut} · 额定功率 ${pText}`, '台', m.qty, item.name);
      add('4. 负载与执行器件', '伺服电机 (含动力线+编码器线)', `三相${item.voltage === '3P380' ? '380V' : '220V'} · ${pText}`, '台', m.qty, item.name);
    }
    if (item.type === 'motor') {
      const mPhase = item.voltage === '1P220' && m.wm.hasVFD ? '三相220V(Δ接法)' : vText;
      add('4. 负载与执行器件', '异步电机 / 动力电机', `${mPhase} · 铭牌功率 ${pText}`, '台', m.qty, item.name);
    } else if (item.type === 'robot') {
      add('4. 负载与执行器件', '工业机器人系统 (控制柜+本体)', `${vText} · ${pText}`, '台', m.qty, item.name);
    } else if (item.type === 'heater') {
      add('4. 负载与执行器件', '加热器 / 加热管', `${vText} · ${pText}`, '套', m.qty, item.name);
    } else if (item.type === 'psu') {
      add('3. 驱动器与控制器', 'DC24V 开关电源 (PSU)', `输入${vText} / 输出DC24V ${pText}`, '台', m.qty, item.name);
    } else if (item.type === 'plc') {
      hasExplicitPlc = true;
      add('3. 驱动器与控制器', `${plcProf.brandZh} PLC 主机`, `${plcProf.model} · ${plcProf.nameZh} (${plcProf.widthMm}×${plcProf.heightMm}×${plcProf.depthMm}mm)`, '台', m.qty, item.name);
      add('3. 驱动器与控制器', '柜门 HMI 触摸屏', `${plcProf.hmiNameZh} (${plcProf.hmiModel})`, '台', 1, '柜门嵌入安装');
    } else if (item.type === 'photoelectric') {
      add('5. 传感器与现场器件', '光电开关', `DC24V 三线制 NPN/PNP (${pText})`, '个', m.qty, item.name);
    } else if (item.type === 'magnetic') {
      add('5. 传感器与现场器件', '气缸磁性开关', `DC24V 电子/磁簧式 (${pText})`, '个', m.qty, item.name);
    } else if (item.type === 'valve') {
      add('5. 传感器与现场器件', '气动电磁阀', `线圈${vText} (${pText})`, '个', m.qty, item.name);
    } else if (item.type === 'aux') {
      add('4. 负载与执行器件', '照明 / 散热 / 维修插座', `${vText} · ${pText}`, '套', m.qty, item.name);
    } else if (item.type === 'custom') {
      add('4. 负载与执行器件', item.name, `${vText} · ${pText}`, '台', m.qty, '自定义设备');
    }

    const cores = item.voltage === '3P380' ? 4 : item.voltage === '1P220' ? 3 : 2;
    if (item.voltage !== 'DC24') {
      totalPowerTerminals += cores * m.qty;
      addWireLen(`BVR/RVV 铜芯导线 ${m.wire.size} mm² (动力线)`, m.len * (item.voltage === '3P380' ? 3 : 2) * m.qty * (m.wire.runs || 1), item.name);
      addWireLen(`BVR 黄绿双色接地线 ${m.wire.pe} mm² (PE)`, m.len * m.qty, item.name);
    } else {
      totalSignalTerminals += 3 * m.qty;
      const dcSpec = m.wire.size <= 0.5 ? `RVVP 屏蔽控制线 ${m.wire.size} mm² (信号)` : `BVR 24V直流控制线 ${m.wire.size} mm²`;
      addWireLen(dcSpec, m.len * 2 * m.qty, item.name);
    }
  }

  if (!hasExplicitPlc) {
    add('3. 驱动器与控制器', `${plcProf.brandZh} PLC 主机`, `${plcProf.model} · ${plcProf.nameZh}`, '台', 1, '已选主控品牌');
  }

  if (sum.dcDemandW > 0 && sum.psuRatedW === 0) {
    add('3. 驱动器与控制器', 'DC24V 开关电源 (系统自动推荐)', `输入AC220V / 输出DC24V ≥${sum.recommendedPsuW}W`, '台', 1, '满足已选24V控制与传感器负载');
  }

  // Cabinet door pushbuttons & lamps
  add('5. 传感器与现场器件', '柜门控制按钮/急停/旋钮/三色指示灯套件', '启动(绿NO)+停止(红NC)+复位(蓝NO)+急停(自锁NC)+手自动旋钮+运行/故障/就绪灯', '套', 1, '标配柜门操作面板');

  // Add 3D routed cabinet internal wire lengths summary if provided
  if (wires3D && wires3D.length > 0) {
    const byGauge = new Map<string, number>();
    for (const w of wires3D) {
      byGauge.set(w.gauge, (byGauge.get(w.gauge) ?? 0) + (w.lengthMm ?? 450) / 1000);
    }
    for (const [g, meters] of byGauge.entries()) {
      add('6. 电缆与电线', '柜内一次/二次配线 (3D实测核算)', `BVR 多股铜芯线 ${g}`, '米', Math.max(5, Math.ceil((meters * 1.2) / 5) * 5), '基于3D线槽实际走线长度+20%余量');
    }
  }

  for (const [spec, info] of wireLengths.entries()) {
    const meters = Math.max(5, Math.ceil((info.m * 1.15) / 5) * 5);
    add('6. 电缆与电线', '柜外敷设与支路电缆', spec, '米', meters, [...info.notes].slice(0, 4).join('、'));
  }

  if (totalPowerTerminals > 0) {
    add('7. 端子与辅材', '导轨式强电接线端子 X1', '适用 1.5~6mm² 动力出线 (含端板/固定件)', '位', Math.ceil(totalPowerTerminals * 1.2), '动力出线端子排');
  }
  if (totalSignalTerminals > 0) {
    add('7. 端子与辅材', '信号与24V分配接线端子 X2', '适用 0.5~1.5mm² (含短接排)', '位', Math.ceil(totalSignalTerminals * 1.2), '控制/传感器端子排');
  }
  add('7. 端子与辅材', 'PE 铜质接地汇流排', '12孔铜排 (配绝缘支架)', '根', 1, '底板与柜门跨接接地');

  return [...map.values()].sort((a, b) => a.cat.localeCompare(b.cat, 'zh-CN'));
}

export function escXml(s: unknown): string {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function exportFullExcel(
  state: PowerState,
  sum: SystemSummary,
  cabRec: CabinetSizeRecommendation,
  bom: BomItem[],
  wires3D: Wire[],
  compTagById: Map<string, string>
) {
  const cfg = state.config;
  const df = getDeratingFactor(cfg);
  const plcProf = getPlcProfile(cfg.plcProfileId);

  const bomRowsXml = bom
    .map(
      (b, i) => `<Row>
      <Cell ss:StyleID="cCenter"><Data ss:Type="Number">${i + 1}</Data></Cell>
      <Cell ss:StyleID="cText"><Data ss:Type="String">${escXml(b.cat)}</Data></Cell>
      <Cell ss:StyleID="cText"><Data ss:Type="String">${escXml(b.name)}</Data></Cell>
      <Cell ss:StyleID="cHighlight"><Data ss:Type="String">${escXml(b.spec)}</Data></Cell>
      <Cell ss:StyleID="cCenter"><Data ss:Type="String">${escXml(b.unit)}</Data></Cell>
      <Cell ss:StyleID="cNum"><Data ss:Type="Number">${b.qty}</Data></Cell>
      <Cell ss:StyleID="cText"><Data ss:Type="String">${escXml([...b.notes].join('；'))}</Data></Cell>
    </Row>`
    )
    .join('');

  const circuitRowsXml = sum.rows
    .map(({ item, m }, idx) => {
      const vTxt = item.voltage === '3P380' ? '380V 3P' : item.voltage === '1P220' ? '220V 1P' : '24V DC';
      const gear = [m.contactor?.label, m.thermalRelay?.label, m.ssr?.label, m.kaRelay?.label].filter(Boolean).join(' + ') || '-';
      return `<Row>
        <Cell ss:StyleID="cCenter"><Data ss:Type="Number">${idx + 1}</Data></Cell>
        <Cell ss:StyleID="cText"><Data ss:Type="String">${escXml(item.name)}</Data></Cell>
        <Cell ss:StyleID="cCenter"><Data ss:Type="String">${escXml(m.cat.name)}</Data></Cell>
        <Cell ss:StyleID="cCenter"><Data ss:Type="String">${vTxt}</Data></Cell>
        <Cell ss:StyleID="cText"><Data ss:Type="String">${escXml(m.wm.label)}</Data></Cell>
        <Cell ss:StyleID="cCenter"><Data ss:Type="String">${escXml(item.voltage === '3P380' ? '3P' : item.voltage === 'DC24' ? 'DC' : item.phase)}</Data></Cell>
        <Cell ss:StyleID="cNum"><Data ss:Type="Number">${m.qty}</Data></Cell>
        <Cell ss:StyleID="cDec"><Data ss:Type="Number">${m.inputKw.toFixed(3)}</Data></Cell>
        <Cell ss:StyleID="cDec"><Data ss:Type="Number">${m.demandKw.toFixed(3)}</Data></Cell>
        <Cell ss:StyleID="cDec"><Data ss:Type="Number">${m.unitCurrentA.toFixed(2)}</Data></Cell>
        <Cell ss:StyleID="cHighlight"><Data ss:Type="String">${escXml(m.breaker ? m.breaker.label : '共用24V电源')}</Data></Cell>
        <Cell ss:StyleID="cText"><Data ss:Type="String">${escXml(gear)}</Data></Cell>
        <Cell ss:StyleID="cHighlight"><Data ss:Type="String">${m.wire.runs > 1 ? m.wire.runs + '×' : ''}${m.wire.size} mm²</Data></Cell>
        <Cell ss:StyleID="cDec"><Data ss:Type="Number">${m.wire.vd.toFixed(2)}</Data></Cell>
      </Row>`;
    })
    .join('');

  const wire3dXml = wires3D
    .map(
      (w, idx) => `<Row>
      <Cell ss:StyleID="cCenter"><Data ss:Type="Number">${idx + 1}</Data></Cell>
      <Cell ss:StyleID="cHighlight"><Data ss:Type="String">${escXml(w.wireNo)}</Data></Cell>
      <Cell ss:StyleID="cCenter"><Data ss:Type="String">${escXml(`${compTagById.get(w.from.compId) ?? w.from.compId}:${w.from.termId}`)}</Data></Cell>
      <Cell ss:StyleID="cCenter"><Data ss:Type="String">${escXml(`${compTagById.get(w.to.compId) ?? w.to.compId}:${w.to.termId}`)}</Data></Cell>
      <Cell ss:StyleID="cCenter"><Data ss:Type="String">${escXml(w.gauge)}</Data></Cell>
      <Cell ss:StyleID="cNum"><Data ss:Type="Number">${w.lengthMm ?? 0}</Data></Cell>
      <Cell ss:StyleID="cText"><Data ss:Type="String">${escXml(w.note ?? '')}</Data></Cell>
    </Row>`
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal"><Font ss:FontName="Microsoft YaHei" ss:Size="10"/></Style>
  <Style ss:ID="cTitle"><Font ss:FontName="Microsoft YaHei" ss:Size="14" ss:Bold="1" ss:Color="#0B1F3A"/></Style>
  <Style ss:ID="cSub"><Font ss:FontName="Microsoft YaHei" ss:Size="9" ss:Color="#475569"/></Style>
  <Style ss:ID="cHead"><Font ss:FontName="Microsoft YaHei" ss:Size="10" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#0369A1" ss:Pattern="Solid"/><Alignment ss:Horizontal="Center" ss:Vertical="Center"/></Style>
  <Style ss:ID="cText"><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/></Borders></Style>
  <Style ss:ID="cCenter"><Alignment ss:Horizontal="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/></Borders></Style>
  <Style ss:ID="cNum"><Alignment ss:Horizontal="Right"/><NumberFormat ss:Format="0"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/></Borders></Style>
  <Style ss:ID="cDec"><Alignment ss:Horizontal="Right"/><NumberFormat ss:Format="0.00"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/></Borders></Style>
  <Style ss:ID="cHighlight"><Font ss:FontName="Microsoft YaHei" ss:Size="10" ss:Bold="1" ss:Color="#075985"/><Interior ss:Color="#E0F2FE" ss:Pattern="Solid"/><Alignment ss:Horizontal="Center"/></Style>
 </Styles>
 <Worksheet ss:Name="1_完整采购BOM(含柜体尺寸)">
  <Table>
   <Column ss:Width="42"/><Column ss:Width="135"/><Column ss:Width="175"/><Column ss:Width="280"/><Column ss:Width="46"/><Column ss:Width="60"/><Column ss:Width="260"/>
   <Row ss:Height="24"><Cell ss:StyleID="cTitle"><Data ss:Type="String">${escXml(cfg.projectName)} - 电控柜采购与选型 BOM 清单</Data></Cell></Row>
   <Row><Cell ss:StyleID="cSub"><Data ss:Type="String">推荐购柜: ${escXml(cabRec.specLabel)} | 主控PLC: ${escXml(plcProf.brandZh)} ${escXml(plcProf.model)} | 总开关: ${escXml(sum.mainBreakerLabel)} | 主进线: ${escXml(sum.mainCableSpec)}</Data></Cell></Row>
   <Row/>
   <Row ss:Height="22">
    <Cell ss:StyleID="cHead"><Data ss:Type="String">序号</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">分类</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">元器件名称</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">规格型号与尺寸参数</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">单位</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">数量</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">用途/备注</Data></Cell>
   </Row>
   ${bomRowsXml}
  </Table>
 </Worksheet>
 <Worksheet ss:Name="2_支路配电与功率核算">
  <Table>
   <Column ss:Width="34"/><Column ss:Width="150"/><Column ss:Width="90"/><Column ss:Width="68"/><Column ss:Width="175"/>
   <Column ss:Width="42"/><Column ss:Width="42"/><Column ss:Width="76"/><Column ss:Width="76"/><Column ss:Width="68"/>
   <Column ss:Width="110"/><Column ss:Width="150"/><Column ss:Width="76"/><Column ss:Width="60"/>
   <Row ss:Height="24"><Cell ss:StyleID="cTitle"><Data ss:Type="String">支路配电明细 (Kt=${df.kt} × Kg=${df.kg} = ${df.total.toFixed(2)})</Data></Cell></Row>
   <Row/>
   <Row ss:Height="22">
    <Cell ss:StyleID="cHead"><Data ss:Type="String">序号</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">回路名称</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">类别</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">电压</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">接线方式</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">相序</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">数量</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">单台kW</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">计算kW</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">电流A</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">支路断路器</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">配套件</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">线径</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">压降%</Data></Cell>
   </Row>
   ${circuitRowsXml}
  </Table>
 </Worksheet>
 <Worksheet ss:Name="3_3D柜内实际接线表">
  <Table>
   <Column ss:Width="40"/><Column ss:Width="90"/><Column ss:Width="110"/><Column ss:Width="110"/><Column ss:Width="80"/><Column ss:Width="85"/><Column ss:Width="260"/>
   <Row ss:Height="24"><Cell ss:StyleID="cTitle"><Data ss:Type="String">3D 电控柜实际接线表 (含线号与线槽实测长度 mm)</Data></Cell></Row>
   <Row/>
   <Row ss:Height="22">
    <Cell ss:StyleID="cHead"><Data ss:Type="String">序号</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">线号套管</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">起点端子</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">终点端子</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">线径规格</Data></Cell><Cell ss:StyleID="cHead"><Data ss:Type="String">实测长度(mm)</Data></Cell>
    <Cell ss:StyleID="cHead"><Data ss:Type="String">回路说明</Data></Cell>
   </Row>
   ${wire3dXml}
  </Table>
 </Worksheet>
</Workbook>`;

  const blob = new Blob(['\ufeff' + xml], { type: 'application/vnd.ms-excel;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${(cfg.projectName || '电控柜一体方案').replace(/[\\/:*?"<>|]/g, '_')}.xls`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
}
