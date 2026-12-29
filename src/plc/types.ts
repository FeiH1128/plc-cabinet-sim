export interface PlcDiagnostic {
  severity: 'error' | 'warn' | 'info';
  message: string;
  file?: string;
  line?: number;
}

export interface PlcTagInfo {
  name: string;
  address: string;      // e.g. '%I0.0' or 'I0.0'
  dataType: string;     // 'Bool' | 'Int' | 'DInt' | 'Real' | 'Time' | 'Word'
  comment: string;
  value: boolean | number;
  forced?: boolean;
}

export interface PlcBlockSummary {
  name: string;
  type: 'OB' | 'FC' | 'FB' | 'DB';
  language: 'LAD' | 'SCL' | 'DB';
  number?: number;
}

export interface TagDefinition {
  name: string;
  address: string;      // Normalized with '%' prefix for display e.g. '%I0.0'
  canonicalAddress: string; // Uppercase without '%' e.g. 'I0.0'
  dataType: string;
  comment: string;
}

export type InterfaceSectionName =
  | 'Input'
  | 'Output'
  | 'InOut'
  | 'Temp'
  | 'Static'
  | 'Constant'
  | 'Return';

export interface InterfaceMember {
  name: string;
  dataType: string;
  defaultValue?: boolean | number | string;
  comment?: string;
  members?: InterfaceMember[];
}

export interface BlockInterface {
  Input: InterfaceMember[];
  Output: InterfaceMember[];
  InOut: InterfaceMember[];
  Temp: InterfaceMember[];
  Static: InterfaceMember[];
  Constant: InterfaceMember[];
  Return?: InterfaceMember;
}

export type LadAccessScope =
  | 'GlobalVariable'
  | 'LocalVariable'
  | 'LiteralConstant'
  | 'TypedConstant'
  | 'GlobalConstant'
  | 'Call';

export interface LadAccess {
  uid: string;
  scope: LadAccessScope;
  /** Path of components e.g. ['SB1_Start'] or ['DB1', 'Speed'] or ['TON_1', 'Q'] */
  components: string[];
  /** Raw literal or typed constant value string e.g. 'T#5s', 'TRUE', '10' */
  constantValue?: string;
  constantType?: string;
  /** Optional direct absolute address if present */
  address?: string;
}

export interface LadPart {
  uid: string;
  name: string; // e.g. 'Contact', 'Coil', 'SCoil', 'RCoil', 'TON', 'O', 'Not', 'Move', 'Eq', 'Add', 'CTU', 'SR', 'RS', 'PContact', 'NContact', 'PBox', 'NBox', 'R_TRIG', 'F_TRIG'
  negatedPins: string[]; // pin names that have <Negated Name="..."/>
  templateValues: Record<string, string>; // e.g. { Card: '2', SrcType: 'Int' }
  instanceComponents?: string[]; // e.g. ['TON_StartTimeout']
  instanceScope?: LadAccessScope;
  /** For <Call> parts */
  callInfo?: {
    name: string;
    blockType: 'FC' | 'FB';
    instanceComponents?: string[];
    instanceScope?: LadAccessScope;
    parameters: Array<{ name: string; section: string; type?: string }>;
  };
}

export type LadWireEndpoint =
  | { kind: 'Powerrail' }
  | { kind: 'NameCon'; uid: string; name: string }
  | { kind: 'IdentCon'; uid: string }
  | { kind: 'OpenCon'; uid: string };

export interface LadWire {
  uid: string;
  endpoints: LadWireEndpoint[];
}

export interface LadNetwork {
  index: number;
  id?: string;
  title: string;
  comment: string;
  accesses: Map<string, LadAccess>;
  parts: Map<string, LadPart>;
  partOrder: string[];
  wires: LadWire[];
}

export interface LadPartSnapshot {
  uid: string;
  inPower: boolean;
  outPower: boolean;
  operandValue?: boolean | number;
  operandSymbol?: string;
  operandAddress?: string;
  operandComment?: string;
  operandForced?: boolean;
  negated?: boolean;
  timerType?: 'TON' | 'TOF' | 'TP';
  timerIn?: boolean;
  timerQ?: boolean;
  timerEtMs?: number;
  timerPtMs?: number;
  timerRunning?: boolean;
  counterCv?: number;
  counterPv?: number;
  counterQ?: boolean;
  pinValues: Record<string, string>;
}

export interface LadNetworkSnapshot {
  networkIndex: number;
  wireEnergized: Map<string, boolean>;
  partStates: Map<string, LadPartSnapshot>;
}

export interface SclBlockAst {
  kind: 'OB' | 'FC' | 'FB' | 'DB';
  name: string;
  number?: number;
  returnType?: string;
  interface: BlockInterface;
  statements: SclStmt[];
  source: string;
  lineIdentifiers: Map<number, string[]>;
}

export type SclStmt =
  | { kind: 'Assign'; target: SclExpr; value: SclExpr; line: number }
  | { kind: 'CallStmt'; callee: SclExpr; args: SclCallArg[]; line: number }
  | {
      kind: 'If';
      branches: Array<{ cond: SclExpr; body: SclStmt[]; line: number }>;
      elseBody: SclStmt[];
      line: number;
    }
  | {
      kind: 'Case';
      expr: SclExpr;
      cases: Array<{ selectors: SclCaseSelector[]; body: SclStmt[] }>;
      elseBody: SclStmt[];
      line: number;
    }
  | {
      kind: 'For';
      variable: SclExpr;
      start: SclExpr;
      end: SclExpr;
      step?: SclExpr;
      body: SclStmt[];
      line: number;
    }
  | { kind: 'While'; cond: SclExpr; body: SclStmt[]; line: number }
  | { kind: 'Repeat'; body: SclStmt[]; until: SclExpr; line: number }
  | { kind: 'Exit'; line: number }
  | { kind: 'Continue'; line: number }
  | { kind: 'Return'; line: number };

export type SclCaseSelector =
  | { kind: 'Single'; value: SclExpr }
  | { kind: 'Range'; from: SclExpr; to: SclExpr };

export interface SclCallArg {
  name?: string;
  direction?: 'in' | 'out'; // ':=' vs '=>'
  expr: SclExpr;
}

export type SclExpr =
  | { kind: 'BoolLit'; value: boolean; line: number }
  | { kind: 'NumLit'; value: number; isFloat?: boolean; line: number }
  | { kind: 'TimeLit'; valueMs: number; raw: string; line: number }
  | { kind: 'StringLit'; value: string; line: number }
  | { kind: 'Ident'; name: string; isLocal: boolean; isQuoted: boolean; isAddress: boolean; line: number }
  | { kind: 'Member'; object: SclExpr; property: string; line: number }
  | { kind: 'Index'; object: SclExpr; index: SclExpr; line: number }
  | { kind: 'Unary'; op: 'NOT' | '-' | '+'; operand: SclExpr; line: number }
  | { kind: 'Binary'; op: string; left: SclExpr; right: SclExpr; line: number }
  | { kind: 'CallExpr'; callee: SclExpr; args: SclCallArg[]; line: number };

export interface ParsedBlock {
  name: string;
  type: 'OB' | 'FC' | 'FB' | 'DB';
  language: 'LAD' | 'SCL' | 'DB';
  number?: number;
  instanceOf?: string;
  interface: BlockInterface;
  networks?: LadNetwork[];
  sclAst?: SclBlockAst;
  source: string;
}

export interface IecTimerState {
  type: 'TON' | 'TOF' | 'TP';
  IN: boolean;
  PT: number;
  Q: boolean;
  ET: number;
  prevIn: boolean;
  running: boolean;
}

export interface IecCounterState {
  type: 'CTU' | 'CTD' | 'CTUD';
  CV: number;
  PV: number;
  Q: boolean;
  QU: boolean;
  QD: boolean;
  prevCu: boolean;
  prevCd: boolean;
}

export interface EdgeState {
  prev: boolean;
  Q: boolean;
}

export interface FlipFlopState {
  Q: boolean;
}

export function createEmptyInterface(): BlockInterface {
  return {
    Input: [],
    Output: [],
    InOut: [],
    Temp: [],
    Static: [],
    Constant: [],
  };
}

export function parseTimeLiteral(raw: string): number | null {
  const trimmed = raw.trim();
  const match = /^(?:TIME|T)#([+-]?)(.+)$/i.exec(trimmed);
  if (!match) return null;
  const sign = match[1] === '-' ? -1 : 1;
  const body = match[2].replace(/_/g, '');
  let totalMs = 0;
  let matchedAny = false;
  const partRe = /(\d+(?:\.\d+)?)(ms|d|h|m|s)/gi;
  let m: RegExpExecArray | null;
  let lastIndex = 0;
  while ((m = partRe.exec(body)) !== null) {
    if (m.index !== lastIndex) return null;
    lastIndex = partRe.lastIndex;
    matchedAny = true;
    const num = parseFloat(m[1]);
    const unit = m[2].toLowerCase();
    switch (unit) {
      case 'd':
        totalMs += num * 86_400_000;
        break;
      case 'h':
        totalMs += num * 3_600_000;
        break;
      case 'm':
        totalMs += num * 60_000;
        break;
      case 's':
        totalMs += num * 1000;
        break;
      case 'ms':
        totalMs += num;
        break;
    }
  }
  if (!matchedAny || lastIndex !== body.length) return null;
  return Math.round(sign * totalMs);
}

export function formatTimeMs(ms: number): string {
  const abs = Math.abs(ms);
  if (abs >= 1000) {
    return `${(ms / 1000).toFixed(1)} s`;
  }
  return `${Math.round(ms)} ms`;
}
