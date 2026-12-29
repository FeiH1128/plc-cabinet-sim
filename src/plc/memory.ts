import type {
  EdgeState,
  FlipFlopState,
  IecCounterState,
  IecTimerState,
  InterfaceMember,
  PlcTagInfo,
  TagDefinition,
} from './types';

export type MemoryArea = 'I' | 'Q' | 'M' | 'DB';
export type AccessWidth = 'BIT' | 'BYTE' | 'WORD' | 'DWORD';

export interface ParsedAddress {
  area: MemoryArea;
  dbNumber?: number;
  width: AccessWidth;
  byteOffset: number;
  bitOffset: number;
  canonical: string; // e.g. 'I0.0', 'MW10', 'DB1.DBX0.0', 'DB1.DBD4'
}

interface DbMemberEntry {
  name: string;
  dataType: string;
  value: boolean | number | string;
  defaultValue: boolean | number | string;
  byteOffset: number;
  bitOffset: number;
}

export interface DbBlockStorage {
  name: string;
  number: number;
  bytes: Uint8Array;
  members: Map<string, DbMemberEntry>; // lowercase key -> entry
  memberList: DbMemberEntry[];
}

export function stripQuotes(s: string): string {
  const t = s.trim();
  if (t.length >= 2 && t.startsWith('"') && t.endsWith('"')) {
    return t.slice(1, -1);
  }
  return t;
}

export function normalizeDisplayAddress(addr: string): string {
  const trimmed = addr.trim();
  // Preserve native Mitsubishi / Inovance device notation (X0, Y0, M0, D0)
  if (/^[XYMD]\d+$/i.test(trimmed)) {
    return trimmed.toUpperCase();
  }
  const parsed = parseAbsoluteAddress(trimmed);
  if (parsed) {
    return parsed.area === 'DB' ? parsed.canonical : `%${parsed.canonical}`;
  }
  return trimmed;
}

export function parseAbsoluteAddress(raw: string): ParsedAddress | null {
  let s = raw.trim();
  if (s.startsWith('%')) s = s.slice(1);
  s = s.toUpperCase();

  // DB absolute addressing: DB1.DBX0.0, DB1.DBB0, DB1.DBW2, DB1.DBD4
  const dbBit = /^DB(\d+)\.DBX(\d+)\.([0-7])$/.exec(s);
  if (dbBit) {
    const dbNumber = parseInt(dbBit[1], 10);
    const byteOffset = parseInt(dbBit[2], 10);
    const bitOffset = parseInt(dbBit[3], 10);
    return {
      area: 'DB',
      dbNumber,
      width: 'BIT',
      byteOffset,
      bitOffset,
      canonical: `DB${dbNumber}.DBX${byteOffset}.${bitOffset}`,
    };
  }

  const dbNum = /^DB(\d+)\.DB([BWD])(\d+)$/.exec(s);
  if (dbNum) {
    const dbNumber = parseInt(dbNum[1], 10);
    const sizeChar = dbNum[2];
    const byteOffset = parseInt(dbNum[3], 10);
    const width: AccessWidth = sizeChar === 'B' ? 'BYTE' : sizeChar === 'W' ? 'WORD' : 'DWORD';
    return {
      area: 'DB',
      dbNumber,
      width,
      byteOffset,
      bitOffset: 0,
      canonical: `DB${dbNumber}.DB${sizeChar}${byteOffset}`,
    };
  }

  // I/Q/M bit addressing: I0.0, Q1.7, M10.3 (also IX0.0, QX0.0, MX0.0)
  const bitMatch = /^([IQM])X?(\d+)\.([0-7])$/.exec(s);
  if (bitMatch) {
    const area = bitMatch[1] as 'I' | 'Q' | 'M';
    const byteOffset = parseInt(bitMatch[2], 10);
    const bitOffset = parseInt(bitMatch[3], 10);
    return {
      area,
      width: 'BIT',
      byteOffset,
      bitOffset,
      canonical: `${area}${byteOffset}.${bitOffset}`,
    };
  }

  // I/Q/M byte/word/dword addressing: IB0, IW64, ID0, QB0, QW80, QD0, MB0, MW20, MD24
  const multiMatch = /^([IQM])([BWD])(\d+)$/.exec(s);
  if (multiMatch) {
    const area = multiMatch[1] as 'I' | 'Q' | 'M';
    const sizeChar = multiMatch[2];
    const byteOffset = parseInt(multiMatch[3], 10);
    const width: AccessWidth = sizeChar === 'B' ? 'BYTE' : sizeChar === 'W' ? 'WORD' : 'DWORD';
    return {
      area,
      width,
      byteOffset,
      bitOffset: 0,
      canonical: `${area}${sizeChar}${byteOffset}`,
    };
  }

  // Mitsubishi / Inovance native addressing: X0..X17 (octal for FX), Y0..Y17, M0..M999, D0..D999
  const xyMatch = /^([XY])(\d+)$/.exec(s);
  if (xyMatch) {
    const area: 'I' | 'Q' = xyMatch[1] === 'X' ? 'I' : 'Q';
    const rawStr = xyMatch[2];
    // Support both octal (X0..X7, X10..X17) and decimal (X8..X9) cleanly
    const isOctal = /^[0-7]+$/.test(rawStr);
    const bitNum = isOctal ? parseInt(rawStr, 8) : parseInt(rawStr, 10);
    const byteOffset = Math.floor(bitNum / 8);
    const bitOffset = bitNum % 8;
    return {
      area,
      width: 'BIT',
      byteOffset,
      bitOffset,
      canonical: `${area}${byteOffset}.${bitOffset}`,
    };
  }

  const flatM = /^M(\d+)$/.exec(s);
  if (flatM) {
    const bitNum = parseInt(flatM[1], 10);
    const byteOffset = Math.floor(bitNum / 8);
    const bitOffset = bitNum % 8;
    return {
      area: 'M',
      width: 'BIT',
      byteOffset,
      bitOffset,
      canonical: `M${byteOffset}.${bitOffset}`,
    };
  }

  const regD = /^D(\d+)$/.exec(s);
  if (regD) {
    const idx = parseInt(regD[1], 10);
    const byteOffset = 200 + idx * 2;
    return {
      area: 'M',
      width: 'WORD',
      byteOffset,
      bitOffset: 0,
      canonical: `MW${byteOffset}`,
    };
  }

  return null;
}

function defaultForType(dataType: string): boolean | number {
  const dt = dataType.trim().toLowerCase();
  if (dt === 'bool') return false;
  return 0;
}

function sizeForType(dataType: string): { bytes: number; isBit: boolean } {
  const dt = dataType.trim().toLowerCase();
  if (dt === 'bool') return { bytes: 0, isBit: true };
  if (dt === 'byte' || dt === 'sint' || dt === 'usint' || dt === 'char') return { bytes: 1, isBit: false };
  if (dt === 'word' || dt === 'int' || dt === 'uint') return { bytes: 2, isBit: false };
  if (dt === 'dword' || dt === 'dint' || dt === 'udint' || dt === 'real' || dt === 'time') {
    return { bytes: 4, isBit: false };
  }
  return { bytes: 4, isBit: false };
}

export class PlcMemory {
  public readonly I = new Uint8Array(256);
  public readonly Q = new Uint8Array(256);
  public readonly M = new Uint8Array(1024);

  private readonly tagsByLower = new Map<string, TagDefinition>();
  private readonly tagsByAddr = new Map<string, TagDefinition>();
  private readonly tagOrder: TagDefinition[] = [];

  private readonly dbsByName = new Map<string, DbBlockStorage>();
  private readonly dbsByNumber = new Map<number, DbBlockStorage>();
  private nextAutoDbNumber = 100;

  private readonly forces = new Map<string, boolean>();
  private readonly timers = new Map<string, IecTimerState>();
  private readonly counters = new Map<string, IecCounterState>();
  private readonly edges = new Map<string, EdgeState>();
  private readonly flipFlops = new Map<string, FlipFlopState>();

  /** Fallback storage for ad-hoc undeclared symbols */
  private readonly virtualVars = new Map<string, boolean | number>();

  public clearTags(): void {
    this.tagsByLower.clear();
    this.tagsByAddr.clear();
    this.tagOrder.length = 0;
  }

  public registerTag(name: string, address: string, dataType: string, comment = ''): TagDefinition {
    const cleanName = stripQuotes(name);
    const parsed = parseAbsoluteAddress(address);
    const canonical = parsed ? parsed.canonical : address.trim().replace(/^%/, '').toUpperCase();
    const displayAddr = parsed
      ? parsed.area === 'DB'
        ? parsed.canonical
        : `%${parsed.canonical}`
      : address.trim();

    const def: TagDefinition = {
      name: cleanName,
      address: displayAddr,
      canonicalAddress: canonical,
      dataType: dataType.trim() || 'Bool',
      comment,
    };

    const key = cleanName.toLowerCase();
    const existingIdx = this.tagOrder.findIndex((t) => t.name.toLowerCase() === key);
    if (existingIdx >= 0) {
      this.tagOrder[existingIdx] = def;
    } else {
      this.tagOrder.push(def);
    }
    this.tagsByLower.set(key, def);
    this.tagsByAddr.set(canonical, def);
    return def;
  }

  public getTagDefinition(nameOrAddr: string): TagDefinition | undefined {
    const clean = stripQuotes(nameOrAddr);
    const byName = this.tagsByLower.get(clean.toLowerCase());
    if (byName) return byName;
    const parsed = parseAbsoluteAddress(clean);
    if (parsed) {
      return this.tagsByAddr.get(parsed.canonical);
    }
    return undefined;
  }

  public getTagInfos(): PlcTagInfo[] {
    return this.tagOrder.map((t) => {
      const value = this.readValue(t.name);
      const forced = this.isForced(t.canonicalAddress);
      return {
        name: t.name,
        address: t.address,
        dataType: t.dataType,
        comment: t.comment,
        value,
        forced: forced || undefined,
      };
    });
  }

  public registerDb(name: string, number: number | undefined, members: InterfaceMember[]): DbBlockStorage {
    const cleanName = stripQuotes(name);
    const dbNum = number ?? this.nextAutoDbNumber++;
    const db: DbBlockStorage = {
      name: cleanName,
      number: dbNum,
      bytes: new Uint8Array(4096),
      members: new Map(),
      memberList: [],
    };

    let byteCursor = 0;
    let bitCursor = 0;

    const addMembers = (list: InterfaceMember[], prefix: string): void => {
      for (const m of list) {
        const fullName = prefix ? `${prefix}.${m.name}` : m.name;
        const dtLower = m.dataType.trim().toLowerCase();

        // Register IEC timer / counter / trigger instances declared inside DB
        if (dtLower === 'ton' || dtLower === 'ton_time' || dtLower === 'iec_timer') {
          this.getOrCreateTimer(`${cleanName}.${fullName}`, 'TON');
          continue;
        }
        if (dtLower === 'tof' || dtLower === 'tof_time') {
          this.getOrCreateTimer(`${cleanName}.${fullName}`, 'TOF');
          continue;
        }
        if (dtLower === 'tp' || dtLower === 'tp_time') {
          this.getOrCreateTimer(`${cleanName}.${fullName}`, 'TP');
          continue;
        }
        if (dtLower === 'ctu' || dtLower === 'ctu_int' || dtLower === 'iec_counter') {
          this.getOrCreateCounter(`${cleanName}.${fullName}`, 'CTU');
          continue;
        }
        if (dtLower === 'ctd' || dtLower === 'ctd_int') {
          this.getOrCreateCounter(`${cleanName}.${fullName}`, 'CTD');
          continue;
        }
        if (dtLower === 'ctud' || dtLower === 'ctud_int') {
          this.getOrCreateCounter(`${cleanName}.${fullName}`, 'CTUD');
          continue;
        }

        if (m.members && m.members.length > 0) {
          addMembers(m.members, fullName);
          continue;
        }

        const sz = sizeForType(m.dataType);
        let entryByte: number;
        let entryBit: number;
        if (sz.isBit) {
          entryByte = byteCursor;
          entryBit = bitCursor;
          bitCursor++;
          if (bitCursor >= 8) {
            bitCursor = 0;
            byteCursor++;
          }
        } else {
          if (bitCursor > 0) {
            bitCursor = 0;
            byteCursor++;
          }
          if (sz.bytes >= 2 && byteCursor % 2 !== 0) {
            byteCursor++;
          }
          entryByte = byteCursor;
          entryBit = 0;
          byteCursor += sz.bytes;
        }

        const defVal = m.defaultValue !== undefined ? m.defaultValue : defaultForType(m.dataType);
        const entry: DbMemberEntry = {
          name: fullName,
          dataType: m.dataType,
          value: defVal,
          defaultValue: defVal,
          byteOffset: entryByte,
          bitOffset: entryBit,
        };
        db.members.set(fullName.toLowerCase(), entry);
        db.memberList.push(entry);
        this.syncDbMemberToBytes(db, entry);
      }
    };

    addMembers(members, '');
    this.dbsByName.set(cleanName.toLowerCase(), db);
    this.dbsByNumber.set(dbNum, db);
    return db;
  }

  private getOrCreateDbByNumber(num: number): DbBlockStorage {
    let db = this.dbsByNumber.get(num);
    if (!db) {
      db = {
        name: `DB${num}`,
        number: num,
        bytes: new Uint8Array(4096),
        members: new Map(),
        memberList: [],
      };
      this.dbsByNumber.set(num, db);
      this.dbsByName.set(db.name.toLowerCase(), db);
    }
    return db;
  }

  private syncDbMemberToBytes(db: DbBlockStorage, entry: DbMemberEntry): void {
    const dt = entry.dataType.trim().toLowerCase();
    const b = entry.byteOffset;
    if (b + 4 > db.bytes.length) return;
    const view = new DataView(db.bytes.buffer, db.bytes.byteOffset, db.bytes.byteLength);
    if (dt === 'bool') {
      const bit = Boolean(entry.value);
      if (bit) db.bytes[b] |= 1 << entry.bitOffset;
      else db.bytes[b] &= ~(1 << entry.bitOffset);
    } else if (dt === 'byte' || dt === 'sint' || dt === 'usint') {
      db.bytes[b] = Number(entry.value) & 0xff;
    } else if (dt === 'word' || dt === 'uint') {
      view.setUint16(b, Number(entry.value) & 0xffff, false);
    } else if (dt === 'int') {
      view.setInt16(b, Number(entry.value), false);
    } else if (dt === 'real') {
      view.setFloat32(b, Number(entry.value), false);
    } else if (dt === 'dword' || dt === 'udint') {
      view.setUint32(b, Number(entry.value) >>> 0, false);
    } else if (dt === 'dint' || dt === 'time') {
      view.setInt32(b, Number(entry.value) | 0, false);
    }
  }

  private syncDbBytesToMember(db: DbBlockStorage, entry: DbMemberEntry): boolean | number {
    const dt = entry.dataType.trim().toLowerCase();
    const b = entry.byteOffset;
    if (b + 4 > db.bytes.length) return typeof entry.value === 'string' ? 0 : entry.value;
    const view = new DataView(db.bytes.buffer, db.bytes.byteOffset, db.bytes.byteLength);
    let val: boolean | number;
    if (dt === 'bool') {
      val = ((db.bytes[b] >> entry.bitOffset) & 1) === 1;
    } else if (dt === 'byte' || dt === 'usint') {
      val = db.bytes[b];
    } else if (dt === 'sint') {
      val = view.getInt8(b);
    } else if (dt === 'word' || dt === 'uint') {
      val = view.getUint16(b, false);
    } else if (dt === 'int') {
      val = view.getInt16(b, false);
    } else if (dt === 'real') {
      val = view.getFloat32(b, false);
    } else if (dt === 'dword' || dt === 'udint') {
      val = view.getUint32(b, false);
    } else if (dt === 'dint' || dt === 'time') {
      val = view.getInt32(b, false);
    } else {
      val = typeof entry.value === 'string' ? 0 : entry.value;
    }
    entry.value = val;
    return val;
  }

  private getBuffer(area: MemoryArea, dbNumber?: number): Uint8Array {
    switch (area) {
      case 'I':
        return this.I;
      case 'Q':
        return this.Q;
      case 'M':
        return this.M;
      case 'DB':
        return this.getOrCreateDbByNumber(dbNumber ?? 1).bytes;
    }
  }

  /** Split a dotted symbol like `"DB_Ctrl"."Speed"` or `"TON_1".Q` into clean segments */
  private splitSymbolPath(expr: string): string[] {
    const parts: string[] = [];
    let cur = '';
    let inQuote = false;
    for (let i = 0; i < expr.length; i++) {
      const ch = expr[i];
      if (ch === '"') {
        inQuote = !inQuote;
      } else if (ch === '.' && !inQuote) {
        if (cur.trim()) parts.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
  }

  public resolveToCanonicalBit(addrOrSymbol: string): string | null {
    const clean = stripQuotes(addrOrSymbol);
    const parsed = parseAbsoluteAddress(clean);
    if (parsed && parsed.width === 'BIT') return parsed.canonical;
    const tag = this.tagsByLower.get(clean.toLowerCase());
    if (tag) {
      const tagParsed = parseAbsoluteAddress(tag.canonicalAddress);
      if (tagParsed && tagParsed.width === 'BIT') return tagParsed.canonical;
    }
    return null;
  }

  private readBitRaw(parsed: ParsedAddress): boolean {
    if (this.forces.has(parsed.canonical)) {
      return this.forces.get(parsed.canonical)!;
    }
    const buf = this.getBuffer(parsed.area, parsed.dbNumber);
    if (parsed.byteOffset < 0 || parsed.byteOffset >= buf.length) return false;
    return ((buf[parsed.byteOffset] >> parsed.bitOffset) & 1) === 1;
  }

  private writeBitRaw(parsed: ParsedAddress, value: boolean): void {
    const buf = this.getBuffer(parsed.area, parsed.dbNumber);
    if (parsed.byteOffset < 0 || parsed.byteOffset >= buf.length) return;
    if (value) {
      buf[parsed.byteOffset] |= 1 << parsed.bitOffset;
    } else {
      buf[parsed.byteOffset] &= ~(1 << parsed.bitOffset);
    }
  }

  private readByteWithForces(area: MemoryArea, dbNumber: number | undefined, byteOffset: number): number {
    const buf = this.getBuffer(area, dbNumber);
    if (byteOffset < 0 || byteOffset >= buf.length) return 0;
    let byteVal = buf[byteOffset];
    if (this.forces.size > 0) {
      for (let bit = 0; bit < 8; bit++) {
        const key = area === 'DB' ? `DB${dbNumber}.DBX${byteOffset}.${bit}` : `${area}${byteOffset}.${bit}`;
        const forced = this.forces.get(key);
        if (forced !== undefined) {
          if (forced) byteVal |= 1 << bit;
          else byteVal &= ~(1 << bit);
        }
      }
    }
    return byteVal;
  }

  private readMultiByteRaw(parsed: ParsedAddress, dataType?: string): number {
    const buf = this.getBuffer(parsed.area, parsed.dbNumber);
    const off = parsed.byteOffset;
    const dt = (dataType ?? '').toLowerCase();

    if (parsed.width === 'BYTE') {
      if (off < 0 || off >= buf.length) return 0;
      const b = this.readByteWithForces(parsed.area, parsed.dbNumber, off);
      return dt === 'sint' ? (b > 127 ? b - 256 : b) : b;
    }
    if (parsed.width === 'WORD') {
      if (off < 0 || off + 1 >= buf.length) return 0;
      const hi = this.readByteWithForces(parsed.area, parsed.dbNumber, off);
      const lo = this.readByteWithForces(parsed.area, parsed.dbNumber, off + 1);
      const u16 = (hi << 8) | lo;
      if (dt === 'word' || dt === 'uint') return u16;
      // Default S7 Int16 (big-endian)
      return u16 >= 0x8000 ? u16 - 0x10000 : u16;
    }
    if (parsed.width === 'DWORD') {
      if (off < 0 || off + 3 >= buf.length) return 0;
      const tmp = new Uint8Array(4);
      for (let i = 0; i < 4; i++) {
        tmp[i] = this.readByteWithForces(parsed.area, parsed.dbNumber, off + i);
      }
      const view = new DataView(tmp.buffer);
      if (dt === 'real') return view.getFloat32(0, false);
      if (dt === 'dword' || dt === 'udint') return view.getUint32(0, false);
      return view.getInt32(0, false);
    }
    return 0;
  }

  private writeMultiByteRaw(parsed: ParsedAddress, value: number, dataType?: string): void {
    const buf = this.getBuffer(parsed.area, parsed.dbNumber);
    const off = parsed.byteOffset;
    const dt = (dataType ?? '').toLowerCase();
    const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);

    if (parsed.width === 'BYTE') {
      if (off < 0 || off >= buf.length) return;
      buf[off] = value & 0xff;
    } else if (parsed.width === 'WORD') {
      if (off < 0 || off + 1 >= buf.length) return;
      if (dt === 'word' || dt === 'uint') {
        view.setUint16(off, value & 0xffff, false);
      } else {
        view.setInt16(off, value, false);
      }
    } else if (parsed.width === 'DWORD') {
      if (off < 0 || off + 3 >= buf.length) return;
      if (dt === 'real') {
        view.setFloat32(off, value, false);
      } else if (dt === 'dword' || dt === 'udint') {
        view.setUint32(off, value >>> 0, false);
      } else {
        view.setInt32(off, value | 0, false);
      }
    }
  }

  public readBit(addrOrSymbol: string): boolean {
    const val = this.readValue(addrOrSymbol);
    return Boolean(val);
  }

  public writeBit(addrOrSymbol: string, value: boolean): void {
    this.writeValue(addrOrSymbol, Boolean(value));
  }

  public readValue(addrOrSymbol: string): boolean | number {
    const raw = addrOrSymbol.trim();
    const unquoted = stripQuotes(raw);

    // 1. Direct absolute address (e.g. %I0.0, I0.0, MW10, DB1.DBX0.0)
    const directAddr = parseAbsoluteAddress(unquoted);
    if (directAddr) {
      const tag = this.tagsByAddr.get(directAddr.canonical);
      if (directAddr.width === 'BIT') return this.readBitRaw(directAddr);
      return this.readMultiByteRaw(directAddr, tag?.dataType);
    }

    // 2. Registered tag symbol (e.g. "SB1_Start" or SB1_Start)
    const tag = this.tagsByLower.get(unquoted.toLowerCase());
    if (tag) {
      const parsed = parseAbsoluteAddress(tag.canonicalAddress);
      if (parsed) {
        if (parsed.width === 'BIT') return this.readBitRaw(parsed);
        return this.readMultiByteRaw(parsed, tag.dataType);
      }
    }

    // 3. Dotted path: Timer/Counter/Edge/FlipFlop member OR Global DB member
    const parts = this.splitSymbolPath(raw);
    if (parts.length >= 2) {
      const last = parts[parts.length - 1].toUpperCase();
      const baseKey = parts.slice(0, -1).join('.').toLowerCase();

      const timer = this.timers.get(baseKey);
      if (timer) {
        if (last === 'Q') return timer.Q;
        if (last === 'ET') return timer.ET;
        if (last === 'PT') return timer.PT;
        if (last === 'IN') return timer.IN;
      }

      const counter = this.counters.get(baseKey);
      if (counter) {
        if (last === 'Q') return counter.Q;
        if (last === 'QU') return counter.QU;
        if (last === 'QD') return counter.QD;
        if (last === 'CV') return counter.CV;
        if (last === 'PV') return counter.PV;
      }

      const edge = this.edges.get(baseKey);
      if (edge && last === 'Q') return edge.Q;

      const ff = this.flipFlops.get(baseKey);
      if (ff && (last === 'Q' || last === 'Q1')) return ff.Q;

      // Global DB lookup by name or DB<n>
      const dbName = parts[0].toLowerCase();
      let db = this.dbsByName.get(dbName);
      if (!db) {
        const dbNumMatch = /^db(\d+)$/i.exec(parts[0]);
        if (dbNumMatch) {
          db = this.dbsByNumber.get(parseInt(dbNumMatch[1], 10));
        }
      }
      if (db) {
        const memberPath = parts.slice(1).join('.').toLowerCase();
        const entry = db.members.get(memberPath);
        if (entry) {
          return this.syncDbBytesToMember(db, entry);
        }
      }
    }

    // 4. Virtual fallback symbol
    const vKey = unquoted.toLowerCase();
    if (this.forces.has(vKey)) return this.forces.get(vKey)!;
    const v = this.virtualVars.get(vKey);
    return v !== undefined ? v : false;
  }

  public writeValue(addrOrSymbol: string, value: boolean | number): void {
    const raw = addrOrSymbol.trim();
    const unquoted = stripQuotes(raw);

    // 1. Direct absolute address
    const directAddr = parseAbsoluteAddress(unquoted);
    if (directAddr) {
      const tag = this.tagsByAddr.get(directAddr.canonical);
      if (directAddr.width === 'BIT') {
        this.writeBitRaw(directAddr, Boolean(value));
      } else {
        this.writeMultiByteRaw(directAddr, Number(value), tag?.dataType);
      }
      return;
    }

    // 2. Registered tag symbol
    const tag = this.tagsByLower.get(unquoted.toLowerCase());
    if (tag) {
      const parsed = parseAbsoluteAddress(tag.canonicalAddress);
      if (parsed) {
        if (parsed.width === 'BIT') {
          this.writeBitRaw(parsed, Boolean(value));
        } else {
          this.writeMultiByteRaw(parsed, Number(value), tag.dataType);
        }
        return;
      }
    }

    // 3. Dotted path: Timer/Counter/DB member
    const parts = this.splitSymbolPath(raw);
    if (parts.length >= 2) {
      const last = parts[parts.length - 1].toUpperCase();
      const baseKey = parts.slice(0, -1).join('.').toLowerCase();

      const timer = this.timers.get(baseKey);
      if (timer) {
        if (last === 'PT') {
          timer.PT = Number(value);
          return;
        }
        if (last === 'IN') {
          timer.IN = Boolean(value);
          return;
        }
        if (last === 'ET') {
          timer.ET = Number(value);
          return;
        }
        if (last === 'Q') {
          timer.Q = Boolean(value);
          return;
        }
      }

      const counter = this.counters.get(baseKey);
      if (counter) {
        if (last === 'PV') {
          counter.PV = Number(value);
          return;
        }
        if (last === 'CV') {
          counter.CV = Number(value);
          return;
        }
      }

      const dbName = parts[0].toLowerCase();
      let db = this.dbsByName.get(dbName);
      if (!db) {
        const dbNumMatch = /^db(\d+)$/i.exec(parts[0]);
        if (dbNumMatch) {
          db = this.getOrCreateDbByNumber(parseInt(dbNumMatch[1], 10));
        }
      }
      if (db) {
        const memberPath = parts.slice(1).join('.').toLowerCase();
        const entry = db.members.get(memberPath);
        if (entry) {
          entry.value = entry.dataType.toLowerCase() === 'bool' ? Boolean(value) : Number(value);
          this.syncDbMemberToBytes(db, entry);
          return;
        }
        // Create dynamic member if DB exists
        const newEntry: DbMemberEntry = {
          name: parts.slice(1).join('.'),
          dataType: typeof value === 'boolean' ? 'Bool' : 'DInt',
          value,
          defaultValue: typeof value === 'boolean' ? false : 0,
          byteOffset: 0,
          bitOffset: 0,
        };
        db.members.set(memberPath, newEntry);
        db.memberList.push(newEntry);
        return;
      }
    }

    // 4. Virtual fallback symbol
    this.virtualVars.set(unquoted.toLowerCase(), value);
  }

  public forceBit(addrOrSymbol: string, value: boolean): void {
    const canon = this.resolveToCanonicalBit(addrOrSymbol);
    const key = canon ?? stripQuotes(addrOrSymbol).toLowerCase();
    this.forces.set(key, Boolean(value));
  }

  public unforceBit(addrOrSymbol: string): void {
    const canon = this.resolveToCanonicalBit(addrOrSymbol);
    const key = canon ?? stripQuotes(addrOrSymbol).toLowerCase();
    this.forces.delete(key);
  }

  public isForced(addrOrSymbol: string): boolean {
    const canon = this.resolveToCanonicalBit(addrOrSymbol);
    const key = canon ?? stripQuotes(addrOrSymbol).toLowerCase();
    return this.forces.has(key);
  }

  public clearForces(): void {
    this.forces.clear();
  }

  // ---- IEC Timers / Counters / Edges / Flip-Flops ----

  public getOrCreateTimer(instanceName: string, type: 'TON' | 'TOF' | 'TP'): IecTimerState {
    const key = stripQuotes(instanceName).toLowerCase();
    let t = this.timers.get(key);
    if (!t) {
      t = {
        type,
        IN: false,
        PT: 0,
        Q: false,
        ET: 0,
        prevIn: false,
        running: false,
      };
      this.timers.set(key, t);
    }
    return t;
  }

  public getTimer(instanceName: string): IecTimerState | undefined {
    return this.timers.get(stripQuotes(instanceName).toLowerCase());
  }

  public updateTimer(
    instanceName: string,
    type: 'TON' | 'TOF' | 'TP',
    inSignal: boolean,
    ptMs: number,
    dtMs: number
  ): IecTimerState {
    const t = this.getOrCreateTimer(instanceName, type);
    t.type = type;
    t.IN = inSignal;
    t.PT = Math.max(0, ptMs);
    const step = Math.max(0, dtMs);

    if (type === 'TON') {
      if (!inSignal) {
        t.Q = false;
        t.ET = 0;
        t.running = false;
      } else if (t.PT <= 0) {
        t.ET = 0;
        t.Q = true;
        t.running = false;
      } else {
        if (!t.prevIn) {
          t.ET = 0;
        }
        t.ET = Math.min(t.PT, t.ET + step);
        if (t.ET >= t.PT) {
          t.Q = true;
          t.running = false;
        } else {
          t.Q = false;
          t.running = true;
        }
      }
    } else if (type === 'TOF') {
      if (inSignal) {
        t.Q = true;
        t.ET = 0;
        t.running = false;
      } else {
        if (t.prevIn) {
          if (t.PT <= 0) {
            t.Q = false;
            t.ET = 0;
            t.running = false;
          } else {
            t.running = true;
            t.ET = 0;
          }
        }
        if (t.running) {
          t.ET = Math.min(t.PT, t.ET + step);
          if (t.ET >= t.PT) {
            t.Q = false;
            t.running = false;
          } else {
            t.Q = true;
          }
        } else {
          t.Q = false;
        }
      }
    } else {
      // TP (Pulse)
      if (inSignal && !t.prevIn && !t.running) {
        if (t.PT > 0) {
          t.running = true;
          t.ET = 0;
          t.Q = true;
        } else {
          t.Q = false;
          t.ET = 0;
        }
      }
      if (t.running) {
        t.ET = Math.min(t.PT, t.ET + step);
        if (t.ET >= t.PT) {
          t.running = false;
          t.Q = false;
        } else {
          t.Q = true;
        }
      } else {
        t.Q = false;
        if (!inSignal) t.ET = 0;
      }
    }

    t.prevIn = inSignal;
    return t;
  }

  public getOrCreateCounter(instanceName: string, type: 'CTU' | 'CTD' | 'CTUD'): IecCounterState {
    const key = stripQuotes(instanceName).toLowerCase();
    let c = this.counters.get(key);
    if (!c) {
      c = {
        type,
        CV: 0,
        PV: 0,
        Q: false,
        QU: false,
        QD: false,
        prevCu: false,
        prevCd: false,
      };
      this.counters.set(key, c);
    }
    return c;
  }

  public updateCounter(
    instanceName: string,
    type: 'CTU' | 'CTD' | 'CTUD',
    params: { CU?: boolean; CD?: boolean; R?: boolean; LD?: boolean; PV?: number }
  ): IecCounterState {
    const c = this.getOrCreateCounter(instanceName, type);
    c.type = type;
    if (params.PV !== undefined) c.PV = Math.trunc(params.PV);

    if (type === 'CTU') {
      const cu = Boolean(params.CU);
      const r = Boolean(params.R);
      if (r) {
        c.CV = 0;
      } else if (cu && !c.prevCu) {
        c.CV += 1;
      }
      c.prevCu = cu;
      c.Q = c.CV >= c.PV;
      c.QU = c.Q;
    } else if (type === 'CTD') {
      const cd = Boolean(params.CD);
      const ld = Boolean(params.LD);
      if (ld) {
        c.CV = c.PV;
      } else if (cd && !c.prevCd) {
        c.CV -= 1;
      }
      c.prevCd = cd;
      c.Q = c.CV <= 0;
      c.QD = c.Q;
    } else {
      const cu = Boolean(params.CU);
      const cd = Boolean(params.CD);
      const r = Boolean(params.R);
      const ld = Boolean(params.LD);
      if (r) {
        c.CV = 0;
      } else if (ld) {
        c.CV = c.PV;
      } else {
        if (cu && !c.prevCu) c.CV += 1;
        if (cd && !c.prevCd) c.CV -= 1;
      }
      c.prevCu = cu;
      c.prevCd = cd;
      c.QU = c.CV >= c.PV;
      c.QD = c.CV <= 0;
      c.Q = c.QU;
    }
    return c;
  }

  public updateEdge(instanceName: string, kind: 'R_TRIG' | 'F_TRIG', clk: boolean): boolean {
    const key = stripQuotes(instanceName).toLowerCase();
    let e = this.edges.get(key);
    if (!e) {
      e = { prev: false, Q: false };
      this.edges.set(key, e);
    }
    e.Q = kind === 'R_TRIG' ? clk && !e.prev : !clk && e.prev;
    e.prev = clk;
    return e.Q;
  }

  public updateFlipFlop(
    instanceName: string,
    kind: 'SR' | 'RS',
    setSignal: boolean,
    resetSignal: boolean
  ): boolean {
    const key = stripQuotes(instanceName).toLowerCase();
    let ff = this.flipFlops.get(key);
    if (!ff) {
      ff = { Q: false };
      this.flipFlops.set(key, ff);
    }
    if (kind === 'SR') {
      // Reset dominant (R1 overrides S)
      ff.Q = !resetSignal && (setSignal || ff.Q);
    } else {
      // Set dominant (S1 overrides R)
      ff.Q = setSignal || (!resetSignal && ff.Q);
    }
    return ff.Q;
  }

  public clearOutputs(): void {
    this.Q.fill(0);
  }

  public resetRuntimeState(clearInputs = false): void {
    if (clearInputs) {
      this.I.fill(0);
    }
    this.Q.fill(0);
    this.M.fill(0);
    this.timers.clear();
    this.counters.clear();
    this.edges.clear();
    this.flipFlops.clear();
    this.virtualVars.clear();
    for (const db of this.dbsByNumber.values()) {
      db.bytes.fill(0);
      for (const entry of db.memberList) {
        entry.value = entry.defaultValue;
        this.syncDbMemberToBytes(db, entry);
      }
    }
  }
}
