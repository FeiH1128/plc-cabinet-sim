export type MountType = 'plate' | 'rail' | 'door';

export type PlcBrand = 'siemens' | 'mitsubishi' | 'inovance';

export type ComponentCategory =
  | 'mccb'
  | 'mcb'
  | 'psu'
  | 'vfd'
  | 'servo'
  | 'ssr'
  | 'contactor'
  | 'thermal'
  | 'relay'
  | 'plc'
  | 'plc_io'
  | 'terminal_block'
  | 'pe_bar'
  | 'door_button'
  | 'door_estop'
  | 'door_selector'
  | 'door_lamp'
  | 'door_hmi';

export type TerminalSide = 'top' | 'bottom' | 'left' | 'right' | 'back';

export type TerminalRole =
  | 'ac_l'
  | 'ac_n'
  | 'pe'
  | 'dc24'
  | 'dc0'
  | 'coil_pos'
  | 'coil_neg'
  | 'contact'
  | 'di'
  | 'dq'
  | 'com'
  | 'general';

export interface TerminalDef {
  id: string;
  label: string;
  /** Offset from component center in mm (X right, Y up, Z out of plate) */
  rx: number;
  ry: number;
  rz: number;
  side: TerminalSide;
  role: TerminalRole;
  /** Optional PLC absolute address for PLC / IO modules, e.g. 'I0.0' or 'Q0.0' */
  plcAddr?: string;
}

export interface SwitchPoleDef {
  from: string;
  to: string;
  normallyClosed?: boolean;
  /** 'main' switches with breaker/button/coil; 'aux_no'/'aux_nc' switch with coil; 'trip_nc'/'trip_no' switch with thermal trip */
  kind: 'breaker' | 'button_no' | 'button_nc' | 'selector_a' | 'selector_b' | 'coil_no' | 'coil_nc' | 'trip_nc' | 'trip_no' | 'passthrough';
}

export interface ComponentSpec {
  model: string;
  brand: string;
  series: string;
  category: ComponentCategory;
  nameZh: string;
  description: string;
  widthMm: number;
  heightMm: number;
  depthMm: number;
  mount: MountType;
  bodyColor: string;
  accentColor: string;
  terminals: TerminalDef[];
  poles?: SwitchPoleDef[];
  coilTerminals?: [string, string];
  lampTerminals?: [string, string];
  lampColor?: string;
  psuAC?: [string, string];
  psuDC?: { pos: string[]; neg: string[] };
  plcPower?: { pos: string; neg: string };
  plcDiCom?: string;
  plcDqPower?: string;
  /** Mains supply injection for top of main breaker */
  isMainsSupply?: boolean;
  defaultTagPrefix: string;
}

export interface DinRail {
  id: string;
  y: number;      // mm from bottom of backplate
  xStart: number; // mm from left of backplate
  xEnd: number;
}

export interface WireDuct {
  id: string;
  orientation: 'h' | 'v';
  x1: number; // mm from left of backplate
  y1: number; // mm from bottom of backplate
  x2: number;
  y2: number;
  width: number; // mm
  depth: number; // mm
}

export interface CabinetConfig {
  name: string;
  plateWidth: number;  // mm (内安装底板宽)
  plateHeight: number; // mm (内安装底板高)
  depth: number;       // mm (外柜深)
  outerWidth?: number; // mm (外柜标准采购宽)
  outerHeight?: number;// mm (外柜标准采购高)
  mountStyle?: 'wall' | 'floor';
  plcBrand?: PlcBrand;
  plcModel?: string;
  heatLoadW?: number;
  rails: DinRail[];
  ducts: WireDuct[];
}

export interface ComponentRuntimeState {
  /** Breaker ON/OFF or Selector ON/OFF */
  closed?: boolean;
  /** Momentary button pressed */
  pressed?: boolean;
  /** Latched state (E-stop pressed = tripped/open) */
  latched?: boolean;
  /** Selector switch: 0 = 手动, 1 = 自动 */
  position?: number;
  /** Coil energized (contactor/relay) or lamp lit */
  energized?: boolean;
  /** Thermal overload tripped */
  tripped?: boolean;
  /** PLC RUN/STOP & power status */
  powered?: boolean;
  /** Per-LED indicator map (e.g. 'I0.0': true, 'RUN': true) */
  leds?: Record<string, boolean>;
}

export interface PlacedComponent {
  id: string;
  tag: string;
  model: string;
  /** Position in mm from bottom-left of backplate (or door face if mount === 'door') */
  x: number;
  y: number;
  mount: MountType;
  label?: string;
  state: ComponentRuntimeState;
}

export interface WireEndpoint {
  compId: string;
  termId: string;
}

export interface Wire {
  id: string;
  wireNo: string;
  from: WireEndpoint;
  to: WireEndpoint;
  color: string;
  gauge: string;
  unplugged?: boolean;
  lengthMm?: number;
  note?: string;
}

export interface ReferenceWire {
  wireNo: string;
  fromTag: string;
  fromTerm: string;
  toTag: string;
  toTerm: string;
  color: string;
  gauge: string;
  note?: string;
}

export interface FieldDevice {
  id: string;
  tag: string;
  nameZh: string;
  kind: 'input_switch' | 'input_push' | 'output_load' | 'feedback_auto';
  /** Terminal block tag + terminal IDs connected on the cabinet side */
  compTag: string;
  termA: string;
  termB?: string;
  /** For 'feedback_auto': automatically closes when target contactor tag is energized (can be fault-disabled!) */
  linkedContactorTag?: string;
  /** User-injected fault: break feedback even when contactor pulls in (like EGCS 海水泵启动超时!) */
  faultOpen?: boolean;
  active: boolean;
  description: string;
}

export type PotentialType = 'AC_L' | 'AC_N' | 'DC24' | 'DC0' | 'PE' | 'FLOATING';

export interface ElectricalWarning {
  severity: 'error' | 'warn';
  code: string;
  message: string;
  wireIds?: string[];
  nodeKeys?: string[];
}

export interface WiringCheckResult {
  totalExpected: number;
  passedCount: number;
  missing: ReferenceWire[];
  extra: Wire[];
  ruleWarnings: ElectricalWarning[];
  allPassed: boolean;
}

export interface CircuitSolveResult {
  nodePotentials: Map<string, Set<PotentialType>>;
  wirePotentials: Map<string, PotentialType>;
  warnings: ElectricalWarning[];
  shortCircuit: boolean;
  plcPowered: boolean;
  plcInputs: Record<string, boolean>;
  energizedTags: Set<string>;
}

export interface ProjectData {
  version: number;
  cabinet: CabinetConfig;
  components: PlacedComponent[];
  wires: Wire[];
  referenceWires: ReferenceWire[];
  fieldDevices: FieldDevice[];
}
