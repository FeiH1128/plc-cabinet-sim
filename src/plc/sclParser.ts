import {
  createEmptyInterface,
  parseTimeLiteral,
} from './types';
import type {
  BlockInterface,
  InterfaceMember,
  ParsedBlock,
  PlcDiagnostic,
  SclBlockAst,
  SclCallArg,
  SclCaseSelector,
  SclExpr,
  SclStmt,
} from './types';
import { PlcMemory, stripQuotes } from './memory';

// ===================== LEXER =====================

type TokenKind =
  | 'IDENT'
  | 'QUOTED_IDENT'
  | 'LOCAL_IDENT'
  | 'ADDRESS'
  | 'NUMBER'
  | 'FLOAT'
  | 'TIME'
  | 'STRING'
  | 'OP'
  | 'PUNCT'
  | 'EOF';

interface Token {
  kind: TokenKind;
  value: string;
  upper: string;
  line: number;
  col: number;
}

const MULTI_CHAR_OPS = [':=', '=>', '<=', '>=', '<>', '..', '**'];
const SINGLE_CHAR_PUNCT = new Set(['(', ')', '[', ']', ',', ';', ':', '.']);
const SINGLE_CHAR_OPS = new Set(['+', '-', '*', '/', '=', '<', '>', '&']);

function tokenizeScl(source: string): { tokens: Token[]; diagnostics: PlcDiagnostic[] } {
  const tokens: Token[] = [];
  const diagnostics: PlcDiagnostic[] = [];
  let pos = 0;
  let line = 1;
  let col = 1;
  const len = source.length;

  function peek(offset = 0): string {
    return pos + offset < len ? source[pos + offset] : '';
  }

  function advance(): string {
    const ch = source[pos++];
    if (ch === '\n') {
      line++;
      col = 1;
    } else {
      col++;
    }
    return ch;
  }

  while (pos < len) {
    const ch = peek();

    // Whitespace
    if (/\s/.test(ch)) {
      advance();
      continue;
    }

    // Line comment //
    if (ch === '/' && peek(1) === '/') {
      while (pos < len && peek() !== '\n') advance();
      continue;
    }

    // Block comment (* ... *) with nesting support
    if (ch === '(' && peek(1) === '*') {
      const startLine = line;
      advance();
      advance();
      let depth = 1;
      while (pos < len && depth > 0) {
        if (peek() === '(' && peek(1) === '*') {
          depth++;
          advance();
          advance();
        } else if (peek() === '*' && peek(1) === ')') {
          depth--;
          advance();
          advance();
        } else {
          advance();
        }
      }
      if (depth > 0) {
        diagnostics.push({ severity: 'error', message: 'Unterminated block comment (* ... *)', line: startLine });
      }
      continue;
    }

    // TIA Portal pragma attributes { ... }
    if (ch === '{') {
      const startLine = line;
      let depth = 1;
      advance();
      while (pos < len && depth > 0) {
        if (peek() === '{') depth++;
        else if (peek() === '}') depth--;
        advance();
      }
      if (depth > 0) {
        diagnostics.push({ severity: 'warn', message: 'Unterminated attribute pragma { ... }', line: startLine });
      }
      continue;
    }

    const startLine = line;
    const startCol = col;

    // Quoted identifier "TagName"
    if (ch === '"') {
      advance();
      let val = '';
      while (pos < len && peek() !== '"' && peek() !== '\n') {
        val += advance();
      }
      if (peek() === '"') {
        advance();
      } else {
        diagnostics.push({ severity: 'error', message: `Unterminated quoted identifier "${val}`, line: startLine });
      }
      tokens.push({ kind: 'QUOTED_IDENT', value: val, upper: val.toUpperCase(), line: startLine, col: startCol });
      continue;
    }

    // String literal '...'
    if (ch === "'") {
      advance();
      let val = '';
      while (pos < len && peek() !== "'") {
        if (peek() === '$' && pos + 1 < len) {
          advance();
          const esc = advance();
          val += esc === 'N' || esc === 'n' ? '\n' : esc;
        } else {
          val += advance();
        }
      }
      if (peek() === "'") {
        advance();
      } else {
        diagnostics.push({ severity: 'error', message: 'Unterminated string literal', line: startLine });
      }
      tokens.push({ kind: 'STRING', value: val, upper: val.toUpperCase(), line: startLine, col: startCol });
      continue;
    }

    // Local variable #VarName
    if (ch === '#') {
      advance();
      let val = '';
      while (pos < len && /[A-Za-z0-9_]/.test(peek())) {
        val += advance();
      }
      tokens.push({ kind: 'LOCAL_IDENT', value: val, upper: val.toUpperCase(), line: startLine, col: startCol });
      continue;
    }

    // Absolute address %I0.0, %Q0.1, %M0.0, %MW10, %DB1.DBX0.0
    if (ch === '%') {
      let val = advance();
      while (pos < len && /[A-Za-z0-9_.]/.test(peek())) {
        val += advance();
      }
      tokens.push({ kind: 'ADDRESS', value: val, upper: val.toUpperCase(), line: startLine, col: startCol });
      continue;
    }

    // Multi-char operators
    const two = ch + peek(1);
    if (MULTI_CHAR_OPS.includes(two)) {
      advance();
      advance();
      tokens.push({ kind: 'OP', value: two, upper: two, line: startLine, col: startCol });
      continue;
    }

    // Numbers or base literals (16#FF, 2#1010)
    if (/[0-9]/.test(ch)) {
      let raw = '';
      let isFloat = false;
      while (pos < len && /[0-9_]/.test(peek())) {
        raw += advance();
      }
      // Base literal e.g. 16#FF, 2#1010
      if (peek() === '#') {
        raw += advance();
        while (pos < len && /[0-9A-Fa-f_]/.test(peek())) {
          raw += advance();
        }
        tokens.push({ kind: 'NUMBER', value: raw, upper: raw.toUpperCase(), line: startLine, col: startCol });
        continue;
      }
      // Fractional part (not '..')
      if (peek() === '.' && peek(1) !== '.' && /[0-9]/.test(peek(1))) {
        isFloat = true;
        raw += advance();
        while (pos < len && /[0-9_]/.test(peek())) {
          raw += advance();
        }
      }
      // Scientific notation
      if ((peek() === 'e' || peek() === 'E') && /[0-9+-]/.test(peek(1))) {
        isFloat = true;
        raw += advance();
        if (peek() === '+' || peek() === '-') raw += advance();
        while (pos < len && /[0-9]/.test(peek())) raw += advance();
      }
      tokens.push({
        kind: isFloat ? 'FLOAT' : 'NUMBER',
        value: raw,
        upper: raw.toUpperCase(),
        line: startLine,
        col: startCol,
      });
      continue;
    }

    // Identifiers, keywords, typed literals (T#5s, TIME#500ms, INT#10, REAL#1.5, WORD#16#FF)
    if (/[A-Za-z_\u4e00-\u9fff]/.test(ch)) {
      let ident = '';
      while (pos < len && /[A-Za-z0-9_\u4e00-\u9fff]/.test(peek())) {
        ident += advance();
      }
      // Typed literal: prefix#body
      if (peek() === '#') {
        const prefixUpper = ident.toUpperCase();
        advance(); // consume '#'
        let body = '';
        if (prefixUpper === 'T' || prefixUpper === 'TIME' || prefixUpper === 'LTIME') {
          if (peek() === '+' || peek() === '-') body += advance();
          while (pos < len && /[A-Za-z0-9_.]/.test(peek())) {
            body += advance();
          }
          const full = `${ident}#${body}`;
          tokens.push({ kind: 'TIME', value: full, upper: full.toUpperCase(), line: startLine, col: startCol });
          continue;
        }
        // Other typed literals: INT#-5, DINT#100, REAL#3.14, WORD#16#FF, BOOL#1, BYTE#2#1010
        if (peek() === '+' || peek() === '-') body += advance();
        while (pos < len && /[A-Za-z0-9_.#]/.test(peek())) {
          if (peek() === '.' && peek(1) === '.') break;
          body += advance();
        }
        const full = `${ident}#${body}`;
        const isFloat = prefixUpper === 'REAL' || prefixUpper === 'LREAL' || body.includes('.');
        tokens.push({
          kind: isFloat ? 'FLOAT' : 'NUMBER',
          value: full,
          upper: full.toUpperCase(),
          line: startLine,
          col: startCol,
        });
        continue;
      }

      // Check for unprefixed bit address like I0.0, Q0.1, M0.2
      if (/^[IQM]X?\d+$/i.test(ident) && peek() === '.' && /[0-7]/.test(peek(1))) {
        let addr = ident + advance(); // '.'
        addr += advance(); // bit 0..7
        tokens.push({ kind: 'ADDRESS', value: addr, upper: addr.toUpperCase(), line: startLine, col: startCol });
        continue;
      }

      tokens.push({ kind: 'IDENT', value: ident, upper: ident.toUpperCase(), line: startLine, col: startCol });
      continue;
    }

    if (SINGLE_CHAR_PUNCT.has(ch)) {
      advance();
      tokens.push({ kind: 'PUNCT', value: ch, upper: ch, line: startLine, col: startCol });
      continue;
    }

    if (SINGLE_CHAR_OPS.has(ch)) {
      advance();
      tokens.push({ kind: 'OP', value: ch, upper: ch, line: startLine, col: startCol });
      continue;
    }

    diagnostics.push({ severity: 'warn', message: `Unexpected character '${ch}'`, line: startLine });
    advance();
  }

  tokens.push({ kind: 'EOF', value: '', upper: '', line, col });
  return { tokens, diagnostics };
}

function parseNumericLiteral(raw: string): { value: number; isBool?: boolean } {
  let s = raw.replace(/_/g, '').trim();
  const hashIdx = s.indexOf('#');
  if (hashIdx >= 0) {
    const prefix = s.slice(0, hashIdx).toUpperCase();
    const rest = s.slice(hashIdx + 1);
    if (/^(2|8|10|16)$/.test(prefix)) {
      return { value: parseInt(rest, parseInt(prefix, 10)) };
    }
    if (prefix === 'BOOL') {
      return { value: rest === '1' || rest.toUpperCase() === 'TRUE' ? 1 : 0, isBool: true };
    }
    // Nested base e.g. WORD#16#FF
    const nested = parseNumericLiteral(rest);
    return nested;
  }
  return { value: Number(s) };
}

// ===================== PARSER =====================

export function parseSclSource(
  source: string,
  fileName?: string
): { blocks: ParsedBlock[]; diagnostics: PlcDiagnostic[] } {
  const { tokens, diagnostics } = tokenizeScl(source);
  const blocks: ParsedBlock[] = [];
  let pos = 0;

  function cur(): Token {
    return tokens[pos] ?? tokens[tokens.length - 1];
  }

  function peek(offset = 1): Token {
    return tokens[Math.min(pos + offset, tokens.length - 1)];
  }

  function advance(): Token {
    const t = cur();
    if (pos < tokens.length - 1) pos++;
    return t;
  }

  function isKw(kw: string, tok = cur()): boolean {
    return tok.kind === 'IDENT' && tok.upper === kw;
  }

  function matchKw(kw: string): boolean {
    if (isKw(kw)) {
      advance();
      return true;
    }
    return false;
  }

  function matchPunct(p: string): boolean {
    if ((cur().kind === 'PUNCT' || cur().kind === 'OP') && cur().value === p) {
      advance();
      return true;
    }
    return false;
  }

  function expectPunct(p: string): void {
    if (!matchPunct(p)) {
      diagnostics.push({
        severity: 'error',
        message: `Expected '${p}', got '${cur().value || 'EOF'}'`,
        file: fileName,
        line: cur().line,
      });
    }
  }

  function expectKw(kw: string): void {
    if (!matchKw(kw)) {
      diagnostics.push({
        severity: 'error',
        message: `Expected keyword '${kw}', got '${cur().value || 'EOF'}'`,
        file: fileName,
        line: cur().line,
      });
    }
  }

  function parseBlockName(): { name: string; number?: number } {
    const t = cur();
    if (t.kind === 'QUOTED_IDENT' || t.kind === 'IDENT') {
      advance();
      const numMatch = /^(?:OB|FB|FC|DB)(\d+)$/i.exec(t.value);
      return { name: t.value, number: numMatch ? parseInt(numMatch[1], 10) : undefined };
    }
    return { name: 'Main', number: 1 };
  }

  function skipHeaderMetadata(): void {
    while (cur().kind !== 'EOF') {
      if (isKw('TITLE')) {
        const titleLine = cur().line;
        advance();
        if (cur().value === '=') advance();
        // Skip rest of the TITLE line (in TIA SCL, TITLE = ... runs to end of line)
        while (cur().kind !== 'EOF' && cur().line === titleLine) {
          advance();
        }
        continue;
      }
      if (isKw('VERSION') || isKw('AUTHOR') || isKw('FAMILY') || isKw('NAME') || isKw('KNOW_HOW_PROTECT')) {
        const metaLine = cur().line;
        advance();
        if (cur().value === ':' || cur().value === '=') {
          advance();
          while (cur().kind !== 'EOF' && cur().line === metaLine && cur().value !== ';') {
            advance();
          }
          matchPunct(';');
        }
        continue;
      }
      break;
    }
  }

  function parseTypeName(): { dataType: string; members?: InterfaceMember[] } {
    if (matchKw('STRUCT')) {
      const members = parseMemberDeclarations('END_STRUCT');
      expectKw('END_STRUCT');
      return { dataType: 'Struct', members };
    }
    if (matchKw('ARRAY')) {
      let arrType = 'Array';
      if (matchPunct('[')) {
        while (cur().kind !== 'EOF' && cur().value !== ']') advance();
        matchPunct(']');
      }
      matchKw('OF');
      const inner = parseTypeName();
      arrType = `Array of ${inner.dataType}`;
      return { dataType: arrType, members: inner.members };
    }
    let dt = '';
    if (cur().kind === 'QUOTED_IDENT' || cur().kind === 'IDENT') {
      dt = advance().value;
      // Optional String[32]
      if (matchPunct('[')) {
        let lenStr = '';
        while (cur().kind !== 'EOF' && cur().value !== ']') {
          lenStr += advance().value;
        }
        matchPunct(']');
        dt += `[${lenStr}]`;
      }
    }
    return { dataType: dt || 'Bool' };
  }

  function parseConstLiteral(): boolean | number | string | undefined {
    const t = cur();
    if (isKw('TRUE')) {
      advance();
      return true;
    }
    if (isKw('FALSE')) {
      advance();
      return false;
    }
    if (t.value === '-' && (peek().kind === 'NUMBER' || peek().kind === 'FLOAT')) {
      advance();
      const n = advance();
      return -parseNumericLiteral(n.value).value;
    }
    if (t.kind === 'NUMBER' || t.kind === 'FLOAT') {
      advance();
      const parsed = parseNumericLiteral(t.value);
      return parsed.isBool ? Boolean(parsed.value) : parsed.value;
    }
    if (t.kind === 'TIME') {
      advance();
      return parseTimeLiteral(t.value) ?? 0;
    }
    if (t.kind === 'STRING') {
      advance();
      return t.value;
    }
    return undefined;
  }

  function parseMemberDeclarations(stopKw: string): InterfaceMember[] {
    const list: InterfaceMember[] = [];
    while (cur().kind !== 'EOF' && !isKw(stopKw)) {
      if (cur().kind !== 'IDENT' && cur().kind !== 'QUOTED_IDENT') {
        advance();
        continue;
      }
      const names: string[] = [advance().value];
      while (matchPunct(',')) {
        if (cur().kind === 'IDENT' || cur().kind === 'QUOTED_IDENT') {
          names.push(advance().value);
        }
      }
      if (!matchPunct(':')) {
        // Skip to next semicolon
        while (cur().kind !== 'EOF' && cur().value !== ';' && !isKw(stopKw)) advance();
        matchPunct(';');
        continue;
      }
      const typeInfo = parseTypeName();
      let defaultValue: boolean | number | string | undefined;
      if (matchPunct(':=')) {
        defaultValue = parseConstLiteral();
        // Skip complex default expressions up to ';'
        while (cur().kind !== 'EOF' && cur().value !== ';' && !isKw(stopKw)) {
          advance();
        }
      }
      matchPunct(';');
      for (const n of names) {
        list.push({
          name: n,
          dataType: typeInfo.dataType,
          defaultValue,
          members: typeInfo.members,
        });
      }
    }
    return list;
  }

  function parseVarSections(iface: BlockInterface): void {
    while (cur().kind !== 'EOF') {
      let target: InterfaceMember[] | null = null;
      if (matchKw('VAR_INPUT')) target = iface.Input;
      else if (matchKw('VAR_OUTPUT')) target = iface.Output;
      else if (matchKw('VAR_IN_OUT')) target = iface.InOut;
      else if (matchKw('VAR_TEMP')) target = iface.Temp;
      else if (matchKw('VAR_CONSTANT')) target = iface.Constant;
      else if (matchKw('VAR')) {
        if (matchKw('CONSTANT')) target = iface.Constant;
        else {
          matchKw('RETAIN');
          matchKw('NON_RETAIN');
          target = iface.Static;
        }
      } else {
        break;
      }
      matchKw('RETAIN');
      matchKw('NON_RETAIN');
      const members = parseMemberDeclarations('END_VAR');
      target.push(...members);
      expectKw('END_VAR');
    }
  }

  function parseExpression(): SclExpr {
    return parseOr();
  }

  function parseOr(): SclExpr {
    let left = parseXor();
    while (isKw('OR')) {
      const op = advance();
      const right = parseXor();
      left = { kind: 'Binary', op: 'OR', left, right, line: op.line };
    }
    return left;
  }

  function parseXor(): SclExpr {
    let left = parseAnd();
    while (isKw('XOR')) {
      const op = advance();
      const right = parseAnd();
      left = { kind: 'Binary', op: 'XOR', left, right, line: op.line };
    }
    return left;
  }

  function parseAnd(): SclExpr {
    let left = parseCompare();
    while (isKw('AND') || (cur().kind === 'OP' && cur().value === '&')) {
      const op = advance();
      const right = parseCompare();
      left = { kind: 'Binary', op: 'AND', left, right, line: op.line };
    }
    return left;
  }

  function parseCompare(): SclExpr {
    let left = parseAdd();
    while (
      cur().kind === 'OP' &&
      (cur().value === '=' ||
        cur().value === '<>' ||
        cur().value === '<' ||
        cur().value === '>' ||
        cur().value === '<=' ||
        cur().value === '>=')
    ) {
      const op = advance();
      const right = parseAdd();
      left = { kind: 'Binary', op: op.value, left, right, line: op.line };
    }
    return left;
  }

  function parseAdd(): SclExpr {
    let left = parseMul();
    while (cur().kind === 'OP' && (cur().value === '+' || cur().value === '-')) {
      const op = advance();
      const right = parseMul();
      left = { kind: 'Binary', op: op.value, left, right, line: op.line };
    }
    return left;
  }

  function parseMul(): SclExpr {
    let left = parseUnary();
    while (
      (cur().kind === 'OP' && (cur().value === '*' || cur().value === '/')) ||
      isKw('MOD') ||
      isKw('DIV')
    ) {
      const op = advance();
      const right = parseUnary();
      left = { kind: 'Binary', op: op.upper, left, right, line: op.line };
    }
    return left;
  }

  function parseUnary(): SclExpr {
    if (isKw('NOT')) {
      const op = advance();
      return { kind: 'Unary', op: 'NOT', operand: parseUnary(), line: op.line };
    }
    if (cur().kind === 'OP' && (cur().value === '-' || cur().value === '+')) {
      const op = advance();
      return { kind: 'Unary', op: op.value as '-' | '+', operand: parseUnary(), line: op.line };
    }
    return parsePostfix();
  }

  function parseCallArgs(): SclCallArg[] {
    const args: SclCallArg[] = [];
    expectPunct('(');
    while (cur().kind !== 'EOF' && cur().value !== ')') {
      // Check named argument: Name := expr OR Name => target
      if (
        (cur().kind === 'IDENT' || cur().kind === 'QUOTED_IDENT') &&
        peek().kind === 'OP' &&
        (peek().value === ':=' || peek().value === '=>')
      ) {
        const paramName = advance().value;
        const dirOp = advance().value;
        const expr = parseExpression();
        args.push({ name: paramName, direction: dirOp === '=>' ? 'out' : 'in', expr });
      } else {
        const expr = parseExpression();
        args.push({ expr });
      }
      if (!matchPunct(',')) break;
    }
    expectPunct(')');
    return args;
  }

  function parsePostfix(): SclExpr {
    let expr = parsePrimary();
    while (true) {
      if (matchPunct('.')) {
        const t = cur();
        if (t.kind === 'IDENT' || t.kind === 'QUOTED_IDENT' || t.kind === 'NUMBER') {
          advance();
          expr = { kind: 'Member', object: expr, property: t.value, line: t.line };
        } else {
          diagnostics.push({
            severity: 'error',
            message: `Expected member name after '.'`,
            file: fileName,
            line: t.line,
          });
          break;
        }
      } else if (matchPunct('[')) {
        const idx = parseExpression();
        expectPunct(']');
        expr = { kind: 'Index', object: expr, index: idx, line: idx.line };
      } else if (cur().kind === 'PUNCT' && cur().value === '(') {
        const args = parseCallArgs();
        expr = { kind: 'CallExpr', callee: expr, args, line: expr.line };
      } else {
        break;
      }
    }
    return expr;
  }

  function parsePrimary(): SclExpr {
    const t = cur();
    if (isKw('TRUE')) {
      advance();
      return { kind: 'BoolLit', value: true, line: t.line };
    }
    if (isKw('FALSE')) {
      advance();
      return { kind: 'BoolLit', value: false, line: t.line };
    }
    if (t.kind === 'NUMBER' || t.kind === 'FLOAT') {
      advance();
      const parsed = parseNumericLiteral(t.value);
      if (parsed.isBool) return { kind: 'BoolLit', value: Boolean(parsed.value), line: t.line };
      return { kind: 'NumLit', value: parsed.value, isFloat: t.kind === 'FLOAT', line: t.line };
    }
    if (t.kind === 'TIME') {
      advance();
      const ms = parseTimeLiteral(t.value);
      if (ms === null) {
        diagnostics.push({
          severity: 'error',
          message: `Invalid TIME literal '${t.value}'`,
          file: fileName,
          line: t.line,
        });
      }
      return { kind: 'TimeLit', valueMs: ms ?? 0, raw: t.value, line: t.line };
    }
    if (t.kind === 'STRING') {
      advance();
      return { kind: 'StringLit', value: t.value, line: t.line };
    }
    if (t.kind === 'QUOTED_IDENT') {
      advance();
      return { kind: 'Ident', name: t.value, isLocal: false, isQuoted: true, isAddress: false, line: t.line };
    }
    if (t.kind === 'LOCAL_IDENT') {
      advance();
      return { kind: 'Ident', name: t.value, isLocal: true, isQuoted: false, isAddress: false, line: t.line };
    }
    if (t.kind === 'ADDRESS') {
      advance();
      return { kind: 'Ident', name: t.value, isLocal: false, isQuoted: false, isAddress: true, line: t.line };
    }
    if (t.kind === 'IDENT') {
      advance();
      return { kind: 'Ident', name: t.value, isLocal: false, isQuoted: false, isAddress: false, line: t.line };
    }
    if (matchPunct('(')) {
      const inner = parseExpression();
      expectPunct(')');
      return inner;
    }

    diagnostics.push({
      severity: 'error',
      message: `Unexpected token '${t.value || 'EOF'}' in expression`,
      file: fileName,
      line: t.line,
    });
    if (t.kind !== 'EOF') advance();
    return { kind: 'BoolLit', value: false, line: t.line };
  }

  function isStmtTerminator(stopKws: string[]): boolean {
    if (cur().kind === 'EOF') return true;
    return stopKws.some((kw) => isKw(kw));
  }

  function parseStmtList(stopKws: string[]): SclStmt[] {
    const stmts: SclStmt[] = [];
    while (!isStmtTerminator(stopKws)) {
      if (matchPunct(';')) continue;
      const before = pos;
      const stmt = parseStatement();
      if (stmt) stmts.push(stmt);
      if (pos === before) {
        // Error recovery: avoid infinite loop
        advance();
      }
    }
    return stmts;
  }

  function parseStatement(): SclStmt | null {
    const t = cur();

    if (matchKw('IF')) {
      const branches: Array<{ cond: SclExpr; body: SclStmt[]; line: number }> = [];
      const firstCond = parseExpression();
      expectKw('THEN');
      const firstBody = parseStmtList(['ELSIF', 'ELSE', 'END_IF']);
      branches.push({ cond: firstCond, body: firstBody, line: t.line });
      while (matchKw('ELSIF')) {
        const cLine = cur().line;
        const c = parseExpression();
        expectKw('THEN');
        const b = parseStmtList(['ELSIF', 'ELSE', 'END_IF']);
        branches.push({ cond: c, body: b, line: cLine });
      }
      let elseBody: SclStmt[] = [];
      if (matchKw('ELSE')) {
        elseBody = parseStmtList(['END_IF']);
      }
      expectKw('END_IF');
      matchPunct(';');
      return { kind: 'If', branches, elseBody, line: t.line };
    }

    if (matchKw('CASE')) {
      const expr = parseExpression();
      expectKw('OF');
      const cases: Array<{ selectors: SclCaseSelector[]; body: SclStmt[] }> = [];
      let elseBody: SclStmt[] = [];

      while (cur().kind !== 'EOF' && !isKw('ELSE') && !isKw('END_CASE')) {
        const selectors: SclCaseSelector[] = [];
        do {
          const val = parseExpression();
          if (matchPunct('..')) {
            const to = parseExpression();
            selectors.push({ kind: 'Range', from: val, to });
          } else {
            selectors.push({ kind: 'Single', value: val });
          }
        } while (matchPunct(','));
        expectPunct(':');

        // Parse case body until next selector (value followed by ':' or ',' or '..') or ELSE / END_CASE
        const body: SclStmt[] = [];
        while (cur().kind !== 'EOF' && !isKw('ELSE') && !isKw('END_CASE')) {
          if (matchPunct(';')) continue;
          if (looksLikeCaseLabel()) break;
          const before = pos;
          const s = parseStatement();
          if (s) body.push(s);
          if (pos === before) advance();
        }
        cases.push({ selectors, body });
      }

      if (matchKw('ELSE')) {
        elseBody = parseStmtList(['END_CASE']);
      }
      expectKw('END_CASE');
      matchPunct(';');
      return { kind: 'Case', expr, cases, elseBody, line: t.line };
    }

    if (matchKw('FOR')) {
      const variable = parsePostfix();
      expectPunct(':=');
      const start = parseExpression();
      expectKw('TO');
      const end = parseExpression();
      let step: SclExpr | undefined;
      if (matchKw('BY')) {
        step = parseExpression();
      }
      expectKw('DO');
      const body = parseStmtList(['END_FOR']);
      expectKw('END_FOR');
      matchPunct(';');
      return { kind: 'For', variable, start, end, step, body, line: t.line };
    }

    if (matchKw('WHILE')) {
      const cond = parseExpression();
      expectKw('DO');
      const body = parseStmtList(['END_WHILE']);
      expectKw('END_WHILE');
      matchPunct(';');
      return { kind: 'While', cond, body, line: t.line };
    }

    if (matchKw('REPEAT')) {
      const body = parseStmtList(['UNTIL']);
      expectKw('UNTIL');
      const until = parseExpression();
      expectKw('END_REPEAT');
      matchPunct(';');
      return { kind: 'Repeat', body, until, line: t.line };
    }

    if (matchKw('EXIT')) {
      matchPunct(';');
      return { kind: 'Exit', line: t.line };
    }
    if (matchKw('CONTINUE')) {
      matchPunct(';');
      return { kind: 'Continue', line: t.line };
    }
    if (matchKw('RETURN')) {
      matchPunct(';');
      return { kind: 'Return', line: t.line };
    }

    // Assignment or Call statement
    const lhs = parsePostfix();
    if (matchPunct(':=')) {
      const val = parseExpression();
      matchPunct(';');
      return { kind: 'Assign', target: lhs, value: val, line: t.line };
    }
    if (lhs.kind === 'CallExpr') {
      matchPunct(';');
      return { kind: 'CallStmt', callee: lhs.callee, args: lhs.args, line: t.line };
    }

    diagnostics.push({
      severity: 'error',
      message: `Unexpected statement starting with '${t.value}'`,
      file: fileName,
      line: t.line,
    });
    // Skip to next semicolon or newline
    while (cur().kind !== 'EOF' && cur().value !== ';' && cur().line === t.line) advance();
    matchPunct(';');
    return null;
  }

  function looksLikeCaseLabel(): boolean {
    // Look ahead from current position for: <num|ident|-> (',' | '..' <num>) ':'
    let i = 0;
    const isAtom = (tok: Token): boolean =>
      tok.kind === 'NUMBER' || tok.kind === 'IDENT' || tok.kind === 'QUOTED_IDENT' || tok.value === '-';
    if (!isAtom(peek(i))) return false;
    while (pos + i < tokens.length) {
      const tk = peek(i);
      if (tk.value === ':') return true;
      if (tk.value === ':=' || tk.value === ';' || tk.value === '(' || tk.kind === 'EOF') return false;
      if (
        tk.kind === 'NUMBER' ||
        tk.kind === 'IDENT' ||
        tk.kind === 'QUOTED_IDENT' ||
        tk.value === ',' ||
        tk.value === '..' ||
        tk.value === '-' ||
        tk.value === '+'
      ) {
        i++;
        continue;
      }
      return false;
    }
    return false;
  }

  function collectLineIdentifiers(stmts: SclStmt[], out: Map<number, string[]>): void {
    const addId = (line: number, ref: string): void => {
      let arr = out.get(line);
      if (!arr) {
        arr = [];
        out.set(line, arr);
      }
      if (!arr.includes(ref)) arr.push(ref);
    };

    const exprToRef = (e: SclExpr): string | null => {
      if (e.kind === 'Ident') {
        if (e.isLocal) return `#${e.name}`;
        return e.name;
      }
      if (e.kind === 'Member') {
        const base = exprToRef(e.object);
        return base ? `${base}.${e.property}` : null;
      }
      return null;
    };

    const visitExpr = (e: SclExpr): void => {
      switch (e.kind) {
        case 'Ident':
          addId(e.line, e.isLocal ? `#${e.name}` : e.name);
          break;
        case 'Member': {
          const full = exprToRef(e);
          if (full) addId(e.line, full);
          else visitExpr(e.object);
          break;
        }
        case 'Index':
          visitExpr(e.object);
          visitExpr(e.index);
          break;
        case 'Unary':
          visitExpr(e.operand);
          break;
        case 'Binary':
          visitExpr(e.left);
          visitExpr(e.right);
          break;
        case 'CallExpr': {
          const calleeRef = exprToRef(e.callee);
          if (calleeRef) addId(e.line, calleeRef);
          for (const a of e.args) visitExpr(a.expr);
          break;
        }
      }
    };

    const visitStmts = (list: SclStmt[]): void => {
      for (const s of list) {
        switch (s.kind) {
          case 'Assign':
            visitExpr(s.target);
            visitExpr(s.value);
            break;
          case 'CallStmt': {
            const calleeRef = exprToRef(s.callee);
            if (calleeRef) addId(s.line, calleeRef);
            for (const a of s.args) visitExpr(a.expr);
            break;
          }
          case 'If':
            for (const br of s.branches) {
              visitExpr(br.cond);
              visitStmts(br.body);
            }
            visitStmts(s.elseBody);
            break;
          case 'Case':
            visitExpr(s.expr);
            for (const c of s.cases) visitStmts(c.body);
            visitStmts(s.elseBody);
            break;
          case 'For':
            visitExpr(s.variable);
            visitExpr(s.start);
            visitExpr(s.end);
            if (s.step) visitExpr(s.step);
            visitStmts(s.body);
            break;
          case 'While':
            visitExpr(s.cond);
            visitStmts(s.body);
            break;
          case 'Repeat':
            visitStmts(s.body);
            visitExpr(s.until);
            break;
        }
      }
    };

    visitStmts(stmts);
  }

  // Check if source starts with a TIA block declaration or bare SCL statements
  const hasBlockHeader =
    isKw('ORGANIZATION_BLOCK') ||
    isKw('FUNCTION_BLOCK') ||
    isKw('FUNCTION') ||
    isKw('DATA_BLOCK');

  if (!hasBlockHeader) {
    const iface = createEmptyInterface();
    parseVarSections(iface);
    matchKw('BEGIN');
    const stmts = parseStmtList([]);
    const lineIds = new Map<number, string[]>();
    collectLineIdentifiers(stmts, lineIds);
    const ast: SclBlockAst = {
      kind: 'OB',
      name: 'Main',
      number: 1,
      interface: iface,
      statements: stmts,
      source,
      lineIdentifiers: lineIds,
    };
    blocks.push({
      name: 'Main',
      type: 'OB',
      language: 'SCL',
      number: 1,
      interface: iface,
      sclAst: ast,
      source,
    });
    return { blocks, diagnostics };
  }

  while (cur().kind !== 'EOF') {
    let blockKind: 'OB' | 'FC' | 'FB' | 'DB' | null = null;
    let endKw = '';
    if (matchKw('ORGANIZATION_BLOCK')) {
      blockKind = 'OB';
      endKw = 'END_ORGANIZATION_BLOCK';
    } else if (matchKw('FUNCTION_BLOCK')) {
      blockKind = 'FB';
      endKw = 'END_FUNCTION_BLOCK';
    } else if (matchKw('FUNCTION')) {
      blockKind = 'FC';
      endKw = 'END_FUNCTION';
    } else if (matchKw('DATA_BLOCK')) {
      blockKind = 'DB';
      endKw = 'END_DATA_BLOCK';
    } else {
      diagnostics.push({
        severity: 'warn',
        message: `Skipping unexpected token '${cur().value}' at top level`,
        file: fileName,
        line: cur().line,
      });
      advance();
      continue;
    }

    const startLine = cur().line;
    const { name, number } = parseBlockName();
    let returnType: string | undefined;
    if (blockKind === 'FC' && matchPunct(':')) {
      returnType = parseTypeName().dataType;
    }

    skipHeaderMetadata();

    const iface = createEmptyInterface();
    if (returnType && returnType.toUpperCase() !== 'VOID') {
      iface.Return = { name, dataType: returnType };
    }

    let instanceOf: string | undefined;
    if (blockKind === 'DB') {
      matchKw('NON_RETAIN');
      matchKw('RETAIN');
      // Instance DB: DATA_BLOCK "TON_1" \n "TON_TIME" or STRUCT ... END_STRUCT
      if (isKw('STRUCT')) {
        advance();
        iface.Static.push(...parseMemberDeclarations('END_STRUCT'));
        expectKw('END_STRUCT');
        matchPunct(';');
      } else if (isKw('VAR')) {
        parseVarSections(iface);
      } else if (
        (cur().kind === 'QUOTED_IDENT' || cur().kind === 'IDENT') &&
        !isKw('BEGIN') &&
        !isKw('END_DATA_BLOCK')
      ) {
        instanceOf = advance().value;
        matchPunct(';');
      }
      // Optional BEGIN initial assignments in DB
      const dbInitStmts: SclStmt[] = [];
      if (matchKw('BEGIN')) {
        dbInitStmts.push(...parseStmtList([endKw]));
      }
      expectKw(endKw);
      matchPunct(';');

      // Apply DB initial values from BEGIN block if simple assignments
      for (const st of dbInitStmts) {
        if (st.kind === 'Assign' && st.target.kind === 'Ident') {
          const targetName = st.target.name.toLowerCase();
          const member = iface.Static.find((m) => m.name.toLowerCase() === targetName);
          if (member) {
            if (st.value.kind === 'BoolLit') member.defaultValue = st.value.value;
            else if (st.value.kind === 'NumLit') member.defaultValue = st.value.value;
            else if (st.value.kind === 'TimeLit') member.defaultValue = st.value.valueMs;
          }
        }
      }

      blocks.push({
        name,
        type: 'DB',
        language: 'DB',
        number,
        instanceOf,
        interface: iface,
        source: sliceLines(source, startLine, cur().line),
      });
      continue;
    }

    parseVarSections(iface);
    matchKw('BEGIN');
    const stmts = parseStmtList([endKw]);
    expectKw(endKw);
    matchPunct(';');

    const lineIds = new Map<number, string[]>();
    collectLineIdentifiers(stmts, lineIds);

    const blockSource = blocks.length === 0 && cur().kind === 'EOF' ? source : sliceLines(source, startLine, cur().line);
    const ast: SclBlockAst = {
      kind: blockKind,
      name,
      number: number ?? (blockKind === 'OB' && name.toLowerCase() === 'main' ? 1 : undefined),
      returnType,
      interface: iface,
      statements: stmts,
      source: blockSource,
      lineIdentifiers: lineIds,
    };

    blocks.push({
      name,
      type: blockKind,
      language: 'SCL',
      number: ast.number,
      interface: iface,
      sclAst: ast,
      source: blockSource,
    });
  }

  return { blocks, diagnostics };
}

function sliceLines(source: string, startLine: number, endLine: number): string {
  const lines = source.split(/\r?\n/);
  return lines.slice(Math.max(0, startLine - 1), Math.min(lines.length, endLine)).join('\n');
}

// ===================== EVALUATOR =====================

export interface SclExecContext {
  memory: PlcMemory;
  dtMs: number;
  blocks: Map<string, ParsedBlock>;
  locals: Map<string, boolean | number>;
  /** Static / instance data prefix for FB execution */
  instancePrefix?: string;
  /** Local member type lookup (lowercase name -> dataType) */
  localTypes: Map<string, string>;
  /** Reference bindings for VAR_IN_OUT parameters */
  inOutBindings?: Map<string, { read: () => boolean | number; write: (v: boolean | number) => void }>;
  /** Callback to execute LAD blocks if an SCL block calls a LAD FC/FB */
  callBlock?: (block: ParsedBlock, instanceName: string | undefined, args: Map<string, boolean | number>) => Map<string, boolean | number>;
}

type ControlFlow = 'NONE' | 'EXIT' | 'CONTINUE' | 'RETURN';

const MAX_LOOP_ITERATIONS = 10_000;

export function executeSclBlock(
  ast: SclBlockAst,
  memory: PlcMemory,
  dtMs: number,
  blocks: Map<string, ParsedBlock>,
  options?: {
    instanceName?: string;
    inputs?: Map<string, boolean | number>;
    callBlock?: SclExecContext['callBlock'];
  }
): { outputs: Map<string, boolean | number>; returnValue?: boolean | number } {
  const locals = new Map<string, boolean | number>();
  const localTypes = new Map<string, string>();

  const initList = (members: InterfaceMember[]): void => {
    for (const m of members) {
      const key = m.name.toLowerCase();
      localTypes.set(key, m.dataType);
      const def =
        m.defaultValue !== undefined
          ? typeof m.defaultValue === 'string'
            ? 0
            : m.defaultValue
          : m.dataType.toLowerCase() === 'bool'
            ? false
            : 0;
      locals.set(key, def);
    }
  };

  initList(ast.interface.Constant);
  initList(ast.interface.Input);
  initList(ast.interface.InOut);
  initList(ast.interface.Output);
  initList(ast.interface.Temp);
  initList(ast.interface.Static);
  if (ast.interface.Return) {
    localTypes.set(ast.name.toLowerCase(), ast.interface.Return.dataType);
    locals.set(
      ast.name.toLowerCase(),
      ast.interface.Return.dataType.toLowerCase() === 'bool' ? false : 0
    );
  }

  // Load persisted static values if FB has an instanceName
  const instancePrefix = options?.instanceName ? stripQuotes(options.instanceName) : undefined;
  if (instancePrefix) {
    for (const m of ast.interface.Static) {
      const val = memory.readValue(`${instancePrefix}.${m.name}`);
      locals.set(m.name.toLowerCase(), val);
    }
  }

  // Apply caller inputs
  if (options?.inputs) {
    for (const [k, v] of options.inputs.entries()) {
      locals.set(k.toLowerCase(), v);
    }
  }

  const ctx: SclExecContext = {
    memory,
    dtMs,
    blocks,
    locals,
    instancePrefix,
    localTypes,
    callBlock: options?.callBlock,
  };

  execStmtList(ast.statements, ctx);

  // Persist static values back to instance memory
  if (instancePrefix) {
    for (const m of ast.interface.Static) {
      const val = locals.get(m.name.toLowerCase());
      if (val !== undefined) {
        memory.writeValue(`${instancePrefix}.${m.name}`, val);
      }
    }
  }

  const outputs = new Map<string, boolean | number>();
  for (const m of [...ast.interface.Output, ...ast.interface.InOut]) {
    const val = locals.get(m.name.toLowerCase());
    if (val !== undefined) {
      outputs.set(m.name, val);
    }
  }

  const returnValue = ast.interface.Return ? locals.get(ast.name.toLowerCase()) : undefined;
  return { outputs, returnValue };
}

function execStmtList(stmts: SclStmt[], ctx: SclExecContext): ControlFlow {
  for (const s of stmts) {
    const flow = execStmt(s, ctx);
    if (flow !== 'NONE') return flow;
  }
  return 'NONE';
}

function execStmt(stmt: SclStmt, ctx: SclExecContext): ControlFlow {
  switch (stmt.kind) {
    case 'Assign': {
      const val = evalExpr(stmt.value, ctx);
      writeTarget(stmt.target, val, ctx);
      return 'NONE';
    }
    case 'CallStmt': {
      evalCall(stmt.callee, stmt.args, ctx);
      return 'NONE';
    }
    case 'If': {
      for (const br of stmt.branches) {
        if (Boolean(evalExpr(br.cond, ctx))) {
          return execStmtList(br.body, ctx);
        }
      }
      return execStmtList(stmt.elseBody, ctx);
    }
    case 'Case': {
      const val = Number(evalExpr(stmt.expr, ctx));
      for (const c of stmt.cases) {
        const matched = c.selectors.some((sel) => {
          if (sel.kind === 'Single') return val === Number(evalExpr(sel.value, ctx));
          const lo = Number(evalExpr(sel.from, ctx));
          const hi = Number(evalExpr(sel.to, ctx));
          return val >= lo && val <= hi;
        });
        if (matched) {
          return execStmtList(c.body, ctx);
        }
      }
      return execStmtList(stmt.elseBody, ctx);
    }
    case 'For': {
      const start = Number(evalExpr(stmt.start, ctx));
      const end = Number(evalExpr(stmt.end, ctx));
      const step = stmt.step ? Number(evalExpr(stmt.step, ctx)) : 1;
      if (step === 0) return 'NONE';
      let iter = 0;
      for (
        let i = start;
        step > 0 ? i <= end : i >= end;
        i += step
      ) {
        if (++iter > MAX_LOOP_ITERATIONS) break;
        writeTarget(stmt.variable, i, ctx);
        const flow = execStmtList(stmt.body, ctx);
        if (flow === 'RETURN') return 'RETURN';
        if (flow === 'EXIT') break;
      }
      return 'NONE';
    }
    case 'While': {
      let iter = 0;
      while (Boolean(evalExpr(stmt.cond, ctx))) {
        if (++iter > MAX_LOOP_ITERATIONS) break;
        const flow = execStmtList(stmt.body, ctx);
        if (flow === 'RETURN') return 'RETURN';
        if (flow === 'EXIT') break;
      }
      return 'NONE';
    }
    case 'Repeat': {
      let iter = 0;
      do {
        if (++iter > MAX_LOOP_ITERATIONS) break;
        const flow = execStmtList(stmt.body, ctx);
        if (flow === 'RETURN') return 'RETURN';
        if (flow === 'EXIT') break;
      } while (!Boolean(evalExpr(stmt.until, ctx)));
      return 'NONE';
    }
    case 'Exit':
      return 'EXIT';
    case 'Continue':
      return 'CONTINUE';
    case 'Return':
      return 'RETURN';
  }
}

function exprToPath(expr: SclExpr): { segments: string[]; isLocal: boolean } | null {
  if (expr.kind === 'Ident') {
    return { segments: [expr.name], isLocal: expr.isLocal };
  }
  if (expr.kind === 'Member') {
    const base = exprToPath(expr.object);
    if (!base) return null;
    return { segments: [...base.segments, expr.property], isLocal: base.isLocal };
  }
  return null;
}

function resolveInstanceKey(segments: string[], isLocal: boolean, ctx: SclExecContext): string {
  const joined = segments.join('.');
  if (isLocal && ctx.instancePrefix) {
    return `${ctx.instancePrefix}.${joined}`;
  }
  return isLocal ? `#${joined}` : joined;
}

function readTarget(expr: SclExpr, ctx: SclExecContext): boolean | number {
  const path = exprToPath(expr);
  if (!path) return false;
  if (path.segments.length === 1) {
    const name = path.segments[0];
    const lower = name.toLowerCase();
    if (path.isLocal || ctx.locals.has(lower)) {
      return ctx.locals.get(lower) ?? false;
    }
    return ctx.memory.readValue(name);
  }

  // Multi-segment e.g. #TON_1.Q or "TON_StartTimeout".ET or "DB1".Speed
  const fullPath = resolveInstanceKey(path.segments, path.isLocal, ctx);
  return ctx.memory.readValue(fullPath);
}

function writeTarget(expr: SclExpr, val: boolean | number, ctx: SclExecContext): void {
  const path = exprToPath(expr);
  if (!path) return;
  if (path.segments.length === 1) {
    const name = path.segments[0];
    const lower = name.toLowerCase();
    if (path.isLocal || ctx.locals.has(lower)) {
      const dt = ctx.localTypes.get(lower)?.toLowerCase();
      ctx.locals.set(lower, dt === 'bool' ? Boolean(val) : val);
      return;
    }
    ctx.memory.writeValue(name, val);
    return;
  }

  const fullPath = resolveInstanceKey(path.segments, path.isLocal, ctx);
  ctx.memory.writeValue(fullPath, val);
}

function evalExpr(expr: SclExpr, ctx: SclExecContext): boolean | number {
  switch (expr.kind) {
    case 'BoolLit':
      return expr.value;
    case 'NumLit':
      return expr.value;
    case 'TimeLit':
      return expr.valueMs;
    case 'StringLit':
      return 0;
    case 'Ident':
    case 'Member':
      return readTarget(expr, ctx);
    case 'Index': {
      const base = exprToPath(expr.object);
      const idx = Math.trunc(Number(evalExpr(expr.index, ctx)));
      if (!base) return false;
      const key = resolveInstanceKey([...base.segments, String(idx)], base.isLocal, ctx);
      return ctx.memory.readValue(key);
    }
    case 'Unary': {
      const v = evalExpr(expr.operand, ctx);
      if (expr.op === 'NOT') return !Boolean(v);
      if (expr.op === '-') return -Number(v);
      return +Number(v);
    }
    case 'Binary': {
      if (expr.op === 'AND') {
        const l = evalExpr(expr.left, ctx);
        const r = evalExpr(expr.right, ctx);
        return Boolean(l) && Boolean(r);
      }
      if (expr.op === 'OR') {
        const l = evalExpr(expr.left, ctx);
        const r = evalExpr(expr.right, ctx);
        return Boolean(l) || Boolean(r);
      }
      if (expr.op === 'XOR') {
        const l = evalExpr(expr.left, ctx);
        const r = evalExpr(expr.right, ctx);
        return Boolean(l) !== Boolean(r);
      }
      const lv = evalExpr(expr.left, ctx);
      const rv = evalExpr(expr.right, ctx);
      switch (expr.op) {
        case '=':
          return typeof lv === 'boolean' && typeof rv === 'boolean' ? lv === rv : Number(lv) === Number(rv);
        case '<>':
          return typeof lv === 'boolean' && typeof rv === 'boolean' ? lv !== rv : Number(lv) !== Number(rv);
        case '<':
          return Number(lv) < Number(rv);
        case '>':
          return Number(lv) > Number(rv);
        case '<=':
          return Number(lv) <= Number(rv);
        case '>=':
          return Number(lv) >= Number(rv);
        case '+':
          return Number(lv) + Number(rv);
        case '-':
          return Number(lv) - Number(rv);
        case '*':
          return Number(lv) * Number(rv);
        case '/': {
          const d = Number(rv);
          return d === 0 ? 0 : Number(lv) / d;
        }
        case 'DIV': {
          const d = Number(rv);
          return d === 0 ? 0 : Math.trunc(Number(lv) / d);
        }
        case 'MOD': {
          const d = Number(rv);
          return d === 0 ? 0 : Number(lv) % d;
        }
      }
      return false;
    }
    case 'CallExpr':
      return evalCall(expr.callee, expr.args, ctx);
  }
}

function detectBuiltinFbKind(
  instanceKey: string,
  declaredType: string | undefined,
  argMap: Map<string, SclCallArg>
): 'TON' | 'TOF' | 'TP' | 'CTU' | 'CTD' | 'CTUD' | 'R_TRIG' | 'F_TRIG' | 'SR' | 'RS' | null {
  const dt = (declaredType ?? '').toUpperCase();
  if (dt === 'TON' || dt === 'TON_TIME' || dt === 'IEC_TIMER') return 'TON';
  if (dt === 'TOF' || dt === 'TOF_TIME') return 'TOF';
  if (dt === 'TP' || dt === 'TP_TIME') return 'TP';
  if (dt === 'CTU' || dt === 'CTU_INT' || dt === 'IEC_COUNTER') return 'CTU';
  if (dt === 'CTD' || dt === 'CTD_INT') return 'CTD';
  if (dt === 'CTUD' || dt === 'CTUD_INT') return 'CTUD';
  if (dt === 'R_TRIG') return 'R_TRIG';
  if (dt === 'F_TRIG') return 'F_TRIG';
  if (dt === 'SR') return 'SR';
  if (dt === 'RS') return 'RS';

  const upperKey = instanceKey.toUpperCase();
  const hasIn = argMap.has('IN');
  const hasPt = argMap.has('PT');
  if (hasIn && hasPt) {
    if (upperKey.includes('TOF')) return 'TOF';
    if (upperKey.includes('TP_') || upperKey === 'TP' || upperKey.endsWith('.TP')) return 'TP';
    return 'TON';
  }
  if (argMap.has('CU') && argMap.has('CD')) return 'CTUD';
  if (argMap.has('CU')) return 'CTU';
  if (argMap.has('CD')) return 'CTD';
  if (argMap.has('CLK')) {
    return upperKey.includes('F_TRIG') || upperKey.includes('FTRIG') ? 'F_TRIG' : 'R_TRIG';
  }
  if ((argMap.has('S') && argMap.has('R1')) || (argMap.has('S1') && argMap.has('R'))) {
    if (upperKey.startsWith('RS') || upperKey.includes('_RS') || argMap.has('S1')) return 'RS';
    return 'SR';
  }
  return null;
}

function evalCall(callee: SclExpr, args: SclCallArg[], ctx: SclExecContext): boolean | number {
  const path = exprToPath(callee);
  if (!path) return false;

  const rawName = path.segments[path.segments.length - 1];
  const upperName = rawName.toUpperCase();

  // 1. Built-in standard functions
  const posVals = (): Array<boolean | number> => args.map((a) => evalExpr(a.expr, ctx));
  switch (upperName) {
    case 'ABS':
      return Math.abs(Number(posVals()[0] ?? 0));
    case 'SQRT':
      return Math.sqrt(Math.max(0, Number(posVals()[0] ?? 0)));
    case 'SIN':
      return Math.sin(Number(posVals()[0] ?? 0));
    case 'COS':
      return Math.cos(Number(posVals()[0] ?? 0));
    case 'TRUNC':
      return Math.trunc(Number(posVals()[0] ?? 0));
    case 'ROUND':
      return Math.round(Number(posVals()[0] ?? 0));
    case 'MIN': {
      const vs = posVals().map(Number);
      return vs.length ? Math.min(...vs) : 0;
    }
    case 'MAX': {
      const vs = posVals().map(Number);
      return vs.length ? Math.max(...vs) : 0;
    }
    case 'LIMIT': {
      const [mn, val, mx] = posVals().map(Number);
      return Math.max(mn ?? 0, Math.min(mx ?? 0, val ?? 0));
    }
    case 'SEL': {
      const vs = posVals();
      return Boolean(vs[0]) ? (vs[2] ?? 0) : (vs[1] ?? 0);
    }
    case 'MUX': {
      const vs = posVals();
      const k = Math.trunc(Number(vs[0] ?? 0));
      return vs[k + 1] ?? 0;
    }
    case 'INT_TO_REAL':
    case 'DINT_TO_REAL':
    case 'TIME_TO_DINT':
    case 'DINT_TO_TIME':
    case 'WORD_TO_INT':
    case 'INT_TO_WORD':
      return Number(posVals()[0] ?? 0);
    case 'REAL_TO_INT':
    case 'REAL_TO_DINT':
      return Math.round(Number(posVals()[0] ?? 0));
    case 'BOOL_TO_INT':
      return Boolean(posVals()[0]) ? 1 : 0;
    case 'INT_TO_BOOL':
      return Number(posVals()[0] ?? 0) !== 0;
  }

  // Build named argument map
  const namedArgs = new Map<string, SclCallArg>();
  for (const a of args) {
    if (a.name) namedArgs.set(a.name.toUpperCase(), a);
  }

  // 2. Check if this is an IEC Timer / Counter / Edge / Flip-Flop instance call
  const instanceKey = resolveInstanceKey(path.segments, path.isLocal, ctx);
  const declaredType =
    path.isLocal && path.segments.length === 1
      ? ctx.localTypes.get(path.segments[0].toLowerCase())
      : ctx.blocks.get(path.segments[0].toLowerCase())?.instanceOf;

  const builtinFb = detectBuiltinFbKind(instanceKey, declaredType, namedArgs);
  if (builtinFb) {
    if (builtinFb === 'TON' || builtinFb === 'TOF' || builtinFb === 'TP') {
      const inArg = namedArgs.get('IN');
      const ptArg = namedArgs.get('PT');
      const inVal = inArg ? Boolean(evalExpr(inArg.expr, ctx)) : false;
      const ptVal = ptArg ? Number(evalExpr(ptArg.expr, ctx)) : 0;
      const state = ctx.memory.updateTimer(instanceKey, builtinFb, inVal, ptVal, ctx.dtMs);
      const qOut = namedArgs.get('Q');
      if (qOut && qOut.direction === 'out') writeTarget(qOut.expr, state.Q, ctx);
      const etOut = namedArgs.get('ET');
      if (etOut && etOut.direction === 'out') writeTarget(etOut.expr, state.ET, ctx);
      return state.Q;
    }

    if (builtinFb === 'CTU' || builtinFb === 'CTD' || builtinFb === 'CTUD') {
      const state = ctx.memory.updateCounter(instanceKey, builtinFb, {
        CU: namedArgs.has('CU') ? Boolean(evalExpr(namedArgs.get('CU')!.expr, ctx)) : undefined,
        CD: namedArgs.has('CD') ? Boolean(evalExpr(namedArgs.get('CD')!.expr, ctx)) : undefined,
        R: namedArgs.has('R') ? Boolean(evalExpr(namedArgs.get('R')!.expr, ctx)) : undefined,
        LD: namedArgs.has('LD') ? Boolean(evalExpr(namedArgs.get('LD')!.expr, ctx)) : undefined,
        PV: namedArgs.has('PV') ? Number(evalExpr(namedArgs.get('PV')!.expr, ctx)) : undefined,
      });
      if (namedArgs.get('Q')?.direction === 'out') writeTarget(namedArgs.get('Q')!.expr, state.Q, ctx);
      if (namedArgs.get('QU')?.direction === 'out') writeTarget(namedArgs.get('QU')!.expr, state.QU, ctx);
      if (namedArgs.get('QD')?.direction === 'out') writeTarget(namedArgs.get('QD')!.expr, state.QD, ctx);
      if (namedArgs.get('CV')?.direction === 'out') writeTarget(namedArgs.get('CV')!.expr, state.CV, ctx);
      return state.Q;
    }

    if (builtinFb === 'R_TRIG' || builtinFb === 'F_TRIG') {
      const clkArg = namedArgs.get('CLK') ?? args[0];
      const clk = clkArg ? Boolean(evalExpr(clkArg.expr, ctx)) : false;
      const q = ctx.memory.updateEdge(instanceKey, builtinFb, clk);
      if (namedArgs.get('Q')?.direction === 'out') writeTarget(namedArgs.get('Q')!.expr, q, ctx);
      return q;
    }

    if (builtinFb === 'SR' || builtinFb === 'RS') {
      const sArg = namedArgs.get('S') ?? namedArgs.get('S1');
      const rArg = namedArgs.get('R') ?? namedArgs.get('R1');
      const sVal = sArg ? Boolean(evalExpr(sArg.expr, ctx)) : false;
      const rVal = rArg ? Boolean(evalExpr(rArg.expr, ctx)) : false;
      const q = ctx.memory.updateFlipFlop(instanceKey, builtinFb, sVal, rVal);
      const qOut = namedArgs.get('Q') ?? namedArgs.get('Q1');
      if (qOut?.direction === 'out') writeTarget(qOut.expr, q, ctx);
      return q;
    }
  }

  // 3. Check if calling a user-defined FC or FB (directly or via Instance DB / local FB instance)
  let targetBlock = ctx.blocks.get(rawName.toLowerCase());
  let fbInstanceName: string | undefined;

  if (!targetBlock && declaredType) {
    targetBlock = ctx.blocks.get(declaredType.toLowerCase());
    fbInstanceName = instanceKey;
  }

  if (targetBlock && (targetBlock.type === 'FC' || targetBlock.type === 'FB')) {
    const inputMap = new Map<string, boolean | number>();
    const inputDecls = [...targetBlock.interface.Input, ...targetBlock.interface.InOut];

    args.forEach((a, idx) => {
      if (a.direction === 'out') return;
      if (a.name) {
        inputMap.set(a.name, evalExpr(a.expr, ctx));
      } else if (idx < inputDecls.length) {
        inputMap.set(inputDecls[idx].name, evalExpr(a.expr, ctx));
      }
    });

    if (targetBlock.language === 'SCL' && targetBlock.sclAst) {
      const res = executeSclBlock(targetBlock.sclAst, ctx.memory, ctx.dtMs, ctx.blocks, {
        instanceName: fbInstanceName ?? (targetBlock.type === 'FB' ? instanceKey : undefined),
        inputs: inputMap,
        callBlock: ctx.callBlock,
      });
      for (const a of args) {
        if (a.direction === 'out' && a.name) {
          const outVal = res.outputs.get(a.name);
          if (outVal !== undefined) writeTarget(a.expr, outVal, ctx);
        }
      }
      return res.returnValue ?? false;
    }

    if (ctx.callBlock) {
      const outMap = ctx.callBlock(targetBlock, fbInstanceName, inputMap);
      for (const a of args) {
        if (a.direction === 'out' && a.name) {
          const outVal = outMap.get(a.name);
          if (outVal !== undefined) writeTarget(a.expr, outVal, ctx);
        }
      }
      return outMap.get(targetBlock.name) ?? false;
    }
  }

  return false;
}
