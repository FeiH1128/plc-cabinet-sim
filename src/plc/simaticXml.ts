import {
  createEmptyInterface,
  parseTimeLiteral,
} from './types';
import type {
  BlockInterface,
  InterfaceMember,
  InterfaceSectionName,
  LadAccess,
  LadAccessScope,
  LadNetwork,
  LadPart,
  LadWire,
  LadWireEndpoint,
  ParsedBlock,
  PlcDiagnostic,
  TagDefinition,
} from './types';
import {
  findChild,
  findChildren,
  findDescendants,
  findFirstDescendant,
  parseXml,
} from './xmlParser';
import type { XmlNode } from './xmlParser';
import { parseSclSource } from './sclParser';

export interface SimaticImportResult {
  tags: Array<{ name: string; address: string; dataType: string; comment: string }>;
  blocks: ParsedBlock[];
  diagnostics: PlcDiagnostic[];
}

function extractMultilingualText(container: XmlNode | undefined, compositionName?: string): string {
  if (!container) return '';
  let target: XmlNode | undefined = container;
  if (compositionName) {
    const objList = findChild(container, 'ObjectList') ?? container;
    target = findChildren(objList, 'MultilingualText').find(
      (n) => n.attrs['CompositionName'] === compositionName
    );
    if (!target) {
      target = findDescendants(container, 'MultilingualText').find(
        (n) => n.attrs['CompositionName'] === compositionName
      );
    }
  }
  if (!target) return '';

  const items = findDescendants(target, 'MultilingualTextItem');
  let zhText = '';
  let enText = '';
  let anyText = '';
  for (const item of items) {
    const attrList = findChild(item, 'AttributeList') ?? item;
    const culture = (findChild(attrList, 'Culture')?.text ?? '').trim().toLowerCase();
    const txt = (findChild(attrList, 'Text')?.text ?? '').trim();
    if (!txt) continue;
    if (!anyText) anyText = txt;
    if (culture.startsWith('zh') && !zhText) zhText = txt;
    if (culture.startsWith('en') && !enText) enText = txt;
  }
  return zhText || enText || anyText;
}

function parseStartValue(raw: string | undefined, dataType: string): boolean | number | string | undefined {
  if (!raw) return undefined;
  const s = raw.trim();
  if (!s) return undefined;
  const dt = dataType.toLowerCase();
  if (dt === 'bool') {
    if (s.toLowerCase() === 'true' || s === '1') return true;
    if (s.toLowerCase() === 'false' || s === '0') return false;
  }
  if (dt === 'time' || /^t(ime)?#/i.test(s)) {
    const ms = parseTimeLiteral(s);
    if (ms !== null) return ms;
  }
  const num = Number(s);
  if (!Number.isNaN(num)) return num;
  return s;
}

function parseMembersFromNode(parent: XmlNode): InterfaceMember[] {
  const members: InterfaceMember[] = [];
  for (const mNode of findChildren(parent, 'Member')) {
    const name = mNode.attrs['Name'] ?? '';
    const dataType = mNode.attrs['Datatype'] ?? mNode.attrs['DataType'] ?? 'Bool';
    const startValText = findChild(mNode, 'StartValue')?.text;
    const commentNode = findChild(mNode, 'Comment');
    let comment = '';
    if (commentNode) {
      const mlt = findChild(commentNode, 'MultiLanguageText') ?? commentNode;
      comment = mlt.text.trim();
    }
    const nested = parseMembersFromNode(mNode);
    members.push({
      name,
      dataType: dataType.replace(/^"|"$/g, ''),
      defaultValue: parseStartValue(startValText, dataType),
      comment,
      members: nested.length > 0 ? nested : undefined,
    });
  }
  return members;
}

function parseInterfaceSections(attrList: XmlNode): BlockInterface {
  const iface = createEmptyInterface();
  const ifaceNode = findChild(attrList, 'Interface');
  if (!ifaceNode) return iface;
  const sectionsNode = findFirstDescendant(ifaceNode, 'Sections');
  if (!sectionsNode) return iface;

  for (const sec of findChildren(sectionsNode, 'Section')) {
    const secName = sec.attrs['Name'] as InterfaceSectionName | undefined;
    const members = parseMembersFromNode(sec);
    if (secName === 'Input') iface.Input.push(...members);
    else if (secName === 'Output') iface.Output.push(...members);
    else if (secName === 'InOut') iface.InOut.push(...members);
    else if (secName === 'Temp') iface.Temp.push(...members);
    else if (secName === 'Static') iface.Static.push(...members);
    else if (secName === 'Constant') iface.Constant.push(...members);
    else if (secName === 'Return' && members.length > 0) iface.Return = members[0];
  }
  return iface;
}

function parseAccessNode(node: XmlNode): LadAccess {
  const uid = node.attrs['UId'] ?? '';
  const scope = (node.attrs['Scope'] ?? 'GlobalVariable') as LadAccessScope;
  const components: string[] = [];

  const symbolNode = findChild(node, 'Symbol');
  if (symbolNode) {
    for (const comp of findChildren(symbolNode, 'Component')) {
      const n = comp.attrs['Name'];
      if (n) components.push(n);
    }
    const addrNode = findChild(symbolNode, 'Address');
    if (addrNode && components.length === 0) {
      const area = addrNode.attrs['Area'] ?? '';
      const byteOff = addrNode.attrs['ByteOffset'] ?? '0';
      const bitOff = addrNode.attrs['BitOffset'];
      const areaChar =
        area === 'PeripheryInput' || area === 'Input'
          ? 'I'
          : area === 'PeripheryOutput' || area === 'Output'
            ? 'Q'
            : area === 'Memory'
              ? 'M'
              : '';
      if (areaChar) {
        const addrStr = bitOff !== undefined ? `%${areaChar}${byteOff}.${bitOff}` : `%${areaChar}W${byteOff}`;
        components.push(addrStr);
      }
    }
  }

  let constantValue: string | undefined;
  let constantType: string | undefined;
  const constNode = findChild(node, 'Constant');
  if (constNode) {
    constantType = findChild(constNode, 'ConstantType')?.text.trim();
    constantValue = findChild(constNode, 'ConstantValue')?.text.trim();
  }

  return {
    uid,
    scope,
    components,
    constantValue,
    constantType,
  };
}

function parseFlgNet(flgNet: XmlNode, index: number, title: string, comment: string, id?: string): LadNetwork {
  const accesses = new Map<string, LadAccess>();
  const parts = new Map<string, LadPart>();
  const partOrder: string[] = [];
  const wires: LadWire[] = [];

  const partsNode = findChild(flgNet, 'Parts');
  if (partsNode) {
    for (const child of partsNode.children) {
      if (child.localName === 'Access') {
        const acc = parseAccessNode(child);
        accesses.set(acc.uid, acc);
      } else if (child.localName === 'Part') {
        const uid = child.attrs['UId'] ?? '';
        const name = child.attrs['Name'] ?? '';
        const negatedPins: string[] = [];
        const templateValues: Record<string, string> = {};
        let instanceComponents: string[] | undefined;
        let instanceScope: LadAccessScope | undefined;

        for (const sub of child.children) {
          if (sub.localName === 'Negated') {
            const pin = sub.attrs['Name'];
            if (pin) negatedPins.push(pin);
          } else if (sub.localName === 'TemplateValue') {
            const tvName = sub.attrs['Name'];
            if (tvName) templateValues[tvName] = sub.text.trim();
          } else if (sub.localName === 'Instance') {
            instanceScope = (sub.attrs['Scope'] ?? 'GlobalVariable') as LadAccessScope;
            const comps = findChildren(sub, 'Component')
              .map((c) => c.attrs['Name'])
              .filter((x): x is string => Boolean(x));
            if (comps.length > 0) instanceComponents = comps;
          }
        }

        parts.set(uid, {
          uid,
          name,
          negatedPins,
          templateValues,
          instanceComponents,
          instanceScope,
        });
        partOrder.push(uid);
      } else if (child.localName === 'Call') {
        const uid = child.attrs['UId'] ?? '';
        const callInfoNode = findChild(child, 'CallInfo');
        const callName = callInfoNode?.attrs['Name'] ?? '';
        const blockType = (callInfoNode?.attrs['BlockType'] ?? 'FC') as 'FC' | 'FB';
        const parameters: Array<{ name: string; section: string; type?: string }> = [];
        let instanceComponents: string[] | undefined;
        let instanceScope: LadAccessScope | undefined;

        if (callInfoNode) {
          const instNode = findChild(callInfoNode, 'Instance');
          if (instNode) {
            instanceScope = (instNode.attrs['Scope'] ?? 'GlobalVariable') as LadAccessScope;
            const comps = findChildren(instNode, 'Component')
              .map((c) => c.attrs['Name'])
              .filter((x): x is string => Boolean(x));
            if (comps.length > 0) instanceComponents = comps;
          }
          for (const pNode of findChildren(callInfoNode, 'Parameter')) {
            parameters.push({
              name: pNode.attrs['Name'] ?? '',
              section: pNode.attrs['Section'] ?? 'Input',
              type: pNode.attrs['Type'],
            });
          }
        }

        parts.set(uid, {
          uid,
          name: 'Call',
          negatedPins: [],
          templateValues: {},
          instanceComponents,
          instanceScope,
          callInfo: {
            name: callName,
            blockType,
            instanceComponents,
            instanceScope,
            parameters,
          },
        });
        partOrder.push(uid);
      }
    }
  }

  const wiresNode = findChild(flgNet, 'Wires');
  if (wiresNode) {
    for (const wNode of findChildren(wiresNode, 'Wire')) {
      const uid = wNode.attrs['UId'] ?? '';
      const endpoints: LadWireEndpoint[] = [];
      for (const ep of wNode.children) {
        if (ep.localName === 'Powerrail') {
          endpoints.push({ kind: 'Powerrail' });
        } else if (ep.localName === 'NameCon') {
          endpoints.push({ kind: 'NameCon', uid: ep.attrs['UId'] ?? '', name: ep.attrs['Name'] ?? '' });
        } else if (ep.localName === 'IdentCon') {
          endpoints.push({ kind: 'IdentCon', uid: ep.attrs['UId'] ?? '' });
        } else if (ep.localName === 'OpenCon') {
          endpoints.push({ kind: 'OpenCon', uid: ep.attrs['UId'] ?? '' });
        }
      }
      wires.push({ uid, endpoints });
    }
  }

  return {
    index,
    id,
    title,
    comment,
    accesses,
    parts,
    partOrder,
    wires,
  };
}

/**
 * Reconstructs readable SCL source code from a TIA Portal V19 SimaticML
 * <StructuredText> token stream.
 */
function reconstructStructuredText(stNode: XmlNode): string {
  const chunks: string[] = [];

  function emitNode(node: XmlNode): void {
    const tag = node.localName;
    if (tag === 'Token') {
      chunks.push(node.attrs['Text'] ?? '');
      return;
    }
    if (tag === 'Blank') {
      const count = parseInt(node.attrs['Num'] ?? '1', 10);
      chunks.push(' '.repeat(Number.isFinite(count) && count > 0 ? count : 1));
      return;
    }
    if (tag === 'NewLine') {
      const count = parseInt(node.attrs['Num'] ?? '1', 10);
      chunks.push('\n'.repeat(Number.isFinite(count) && count > 0 ? count : 1));
      return;
    }
    if (tag === 'LineComment') {
      const txt = findChild(node, 'Text')?.text ?? node.text;
      chunks.push(`//${txt}`);
      return;
    }
    if (tag === 'Comment') {
      const txt = findChild(node, 'Text')?.text ?? node.text;
      chunks.push(`(*${txt}*)`);
      return;
    }
    if (tag === 'Parameter') {
      chunks.push(node.attrs['Name'] ?? '');
      for (const ch of node.children) emitNode(ch);
      return;
    }
    if (tag === 'Access') {
      const scope = node.attrs['Scope'] ?? '';
      const constNode = findChild(node, 'Constant');
      if (constNode) {
        const cv = findChild(constNode, 'ConstantValue')?.text.trim() ?? '';
        chunks.push(cv);
        return;
      }
      const symNode = findChild(node, 'Symbol');
      if (symNode) {
        const parts: string[] = [];
        for (const ch of symNode.children) {
          if (ch.localName === 'Component') {
            const cname = ch.attrs['Name'] ?? '';
            if (parts.length === 0) {
              if (scope === 'LocalVariable') parts.push(`#${cname}`);
              else if (scope === 'GlobalVariable') parts.push(`"${cname}"`);
              else parts.push(cname);
            } else {
              parts.push(`.${cname}`);
            }
          }
        }
        chunks.push(parts.join(''));
        return;
      }
      // Fallback: recurse
      for (const ch of node.children) emitNode(ch);
      return;
    }
    if (tag === 'Call') {
      const callInfo = findChild(node, 'CallInfo');
      if (callInfo) {
        const inst = findChild(callInfo, 'Instance');
        if (inst) {
          const scope = inst.attrs['Scope'] ?? '';
          const comps = findChildren(inst, 'Component').map((c) => c.attrs['Name'] ?? '');
          if (comps.length > 0) {
            const first = scope === 'LocalVariable' ? `#${comps[0]}` : `"${comps[0]}"`;
            chunks.push([first, ...comps.slice(1)].join('.'));
          }
        } else {
          chunks.push(`"${callInfo.attrs['Name'] ?? ''}"`);
        }
      }
      for (const ch of node.children) {
        if (ch.localName !== 'CallInfo') emitNode(ch);
      }
      return;
    }

    for (const ch of node.children) {
      emitNode(ch);
    }
  }

  for (const ch of stNode.children) {
    emitNode(ch);
  }
  return chunks.join('');
}

function buildSclWrapperFromXml(
  blockType: 'OB' | 'FC' | 'FB',
  name: string,
  iface: BlockInterface,
  bodyCode: string
): string {
  const headerKw =
    blockType === 'OB'
      ? `ORGANIZATION_BLOCK "${name}"`
      : blockType === 'FB'
        ? `FUNCTION_BLOCK "${name}"`
        : `FUNCTION "${name}" : ${iface.Return?.dataType ?? 'Void'}`;
  const endKw =
    blockType === 'OB'
      ? 'END_ORGANIZATION_BLOCK'
      : blockType === 'FB'
        ? 'END_FUNCTION_BLOCK'
        : 'END_FUNCTION';

  const lines: string[] = [headerKw];
  const emitSec = (kw: string, members: InterfaceMember[]): void => {
    if (members.length === 0) return;
    lines.push(kw);
    for (const m of members) {
      const def = m.defaultValue !== undefined ? ` := ${String(m.defaultValue)}` : '';
      lines.push(`    ${m.name} : ${m.dataType}${def};`);
    }
    lines.push('END_VAR');
  };

  emitSec('VAR_INPUT', iface.Input);
  emitSec('VAR_OUTPUT', iface.Output);
  emitSec('VAR_IN_OUT', iface.InOut);
  emitSec('VAR', iface.Static);
  emitSec('VAR_TEMP', iface.Temp);
  emitSec('VAR_CONSTANT', iface.Constant);

  lines.push('BEGIN');
  lines.push(bodyCode.trim());
  lines.push(endKw);
  return lines.join('\n');
}

export function parseCsvTagTable(
  text: string,
  fileName?: string
): { tags: Array<{ name: string; address: string; dataType: string; comment: string }>; diagnostics: PlcDiagnostic[] } {
  const tags: Array<{ name: string; address: string; dataType: string; comment: string }> = [];
  const diagnostics: PlcDiagnostic[] = [];
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return { tags, diagnostics };

  const delimiter = lines[0].includes('\t') ? '\t' : ',';

  const splitRow = (line: string): string[] => {
    const cols: string[] = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === delimiter && !inQuotes) {
        cols.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    cols.push(cur.trim());
    return cols;
  };

  let startIdx = 0;
  let colName = 0;
  let colAddr = 1;
  let colType = 2;
  let colComment = 3;

  const firstCols = splitRow(lines[0]).map((c) => c.toLowerCase());
  if (
    firstCols.some((c) => c.includes('name') || c.includes('address') || c.includes('逻辑地址') || c.includes('名称'))
  ) {
    startIdx = 1;
    firstCols.forEach((h, i) => {
      if (h === 'name' || h.includes('tag') || h.includes('名称') || h.includes('符号')) colName = i;
      else if (h.includes('addr') || h.includes('地址')) colAddr = i;
      else if (h.includes('type') || h.includes('类型')) colType = i;
      else if (h.includes('comment') || h.includes('注释') || h.includes('备注')) colComment = i;
    });
  }

  for (let i = startIdx; i < lines.length; i++) {
    const cols = splitRow(lines[i]);
    const name = cols[colName]?.trim() ?? '';
    const address = cols[colAddr]?.trim() ?? '';
    const dataType = cols[colType]?.trim() || 'Bool';
    const comment = cols[colComment]?.trim() ?? '';
    if (!name || !address) {
      diagnostics.push({
        severity: 'warn',
        message: `Skipping incomplete tag row at line ${i + 1}`,
        file: fileName,
        line: i + 1,
      });
      continue;
    }
    tags.push({ name, address, dataType, comment });
  }

  return { tags, diagnostics };
}

export function parseSimaticFile(fileName: string, text: string): SimaticImportResult {
  const tags: Array<{ name: string; address: string; dataType: string; comment: string }> = [];
  const blocks: ParsedBlock[] = [];
  const diagnostics: PlcDiagnostic[] = [];

  const trimmed = text.trim();
  if (!trimmed) return { tags, blocks, diagnostics };

  const lowerName = fileName.toLowerCase();

  // 1. Plain SCL source file
  if (lowerName.endsWith('.scl') || lowerName.endsWith('.st') || (!trimmed.startsWith('<') && /\b(ORGANIZATION_BLOCK|FUNCTION_BLOCK|FUNCTION|DATA_BLOCK|IF|:=)\b/i.test(trimmed))) {
    const res = parseSclSource(text, fileName);
    blocks.push(...res.blocks);
    diagnostics.push(...res.diagnostics);
    return { tags, blocks, diagnostics };
  }

  // 2. CSV / TSV tag table
  if (lowerName.endsWith('.csv') || lowerName.endsWith('.tsv') || !trimmed.startsWith('<')) {
    const res = parseCsvTagTable(text, fileName);
    tags.push(...res.tags);
    diagnostics.push(...res.diagnostics);
    return { tags, blocks, diagnostics };
  }

  // 3. SimaticML XML
  let root: XmlNode;
  try {
    root = parseXml(text);
  } catch (err) {
    diagnostics.push({
      severity: 'error',
      message: `Failed to parse XML '${fileName}': ${err instanceof Error ? err.message : String(err)}`,
      file: fileName,
    });
    return { tags, blocks, diagnostics };
  }

  // 3a. PLC Tag Tables (SW.Tags.PlcTagTable -> SW.Tags.PlcTag)
  const tagNodes = findDescendants(root, 'SW.Tags.PlcTag');
  for (const tagNode of tagNodes) {
    const attrList = findChild(tagNode, 'AttributeList');
    if (!attrList) continue;
    const name = findChild(attrList, 'Name')?.text.trim() ?? '';
    const address = findChild(attrList, 'LogicalAddress')?.text.trim() ?? '';
    const dataType = findChild(attrList, 'DataTypeName')?.text.trim() || 'Bool';
    const comment = extractMultilingualText(tagNode, 'Comment');
    if (name && address) {
      tags.push({ name, address, dataType, comment });
    }
  }

  // 3b. Blocks: OB, FC, FB, GlobalDB, InstanceDB
  const blockDefs: Array<{ tag: string; type: 'OB' | 'FC' | 'FB' | 'DB' }> = [
    { tag: 'SW.Blocks.OB', type: 'OB' },
    { tag: 'SW.Blocks.FC', type: 'FC' },
    { tag: 'SW.Blocks.FB', type: 'FB' },
    { tag: 'SW.Blocks.GlobalDB', type: 'DB' },
    { tag: 'SW.Blocks.InstanceDB', type: 'DB' },
  ];

  for (const def of blockDefs) {
    const nodes = root.tag === def.tag ? [root] : findDescendants(root, def.tag);
    for (const bNode of nodes) {
      const attrList = findChild(bNode, 'AttributeList');
      if (!attrList) continue;

      const name = findChild(attrList, 'Name')?.text.trim() || fileName.replace(/\.xml$/i, '');
      const numText = findChild(attrList, 'Number')?.text.trim();
      const number = numText && /^\d+$/.test(numText) ? parseInt(numText, 10) : undefined;
      const progLangRaw = (findChild(attrList, 'ProgrammingLanguage')?.text.trim() ?? '').toUpperCase();
      const instanceOf = findChild(attrList, 'InstanceOfName')?.text.trim();
      const iface = parseInterfaceSections(attrList);

      if (def.type === 'DB') {
        const dbSummaryLines = [
          `DATA_BLOCK "${name}"`,
          ...(instanceOf ? [`  // Instance of ${instanceOf}`] : []),
          '  STRUCT',
          ...iface.Static.map(
            (m) => `    ${m.name} : ${m.dataType}${m.defaultValue !== undefined ? ` := ${String(m.defaultValue)}` : ''};`
          ),
          '  END_STRUCT;',
          'END_DATA_BLOCK',
        ];
        blocks.push({
          name,
          type: 'DB',
          language: 'DB',
          number,
          instanceOf,
          interface: iface,
          source: dbSummaryLines.join('\n'),
        });
        continue;
      }

      // Inspect CompileUnits for FlgNet (LAD) or StructuredText (SCL)
      const compileUnits = findDescendants(bNode, 'SW.Blocks.CompileUnit');
      const ladNetworks: LadNetwork[] = [];
      const sclChunks: string[] = [];

      compileUnits.forEach((cu, idx) => {
        const cuAttr = findChild(cu, 'AttributeList');
        const netSource = cuAttr ? findChild(cuAttr, 'NetworkSource') : findFirstDescendant(cu, 'NetworkSource');
        const title =
          extractMultilingualText(cu, 'Title') ||
          findFirstDescendant(cu, 'NetworkTitle')?.text.trim() ||
          `Network ${idx + 1}`;
        const comment = extractMultilingualText(cu, 'Comment');

        if (!netSource) return;

        const flgNet = findFirstDescendant(netSource, 'FlgNet');
        if (flgNet) {
          ladNetworks.push(parseFlgNet(flgNet, ladNetworks.length + 1, title, comment, cu.attrs['ID']));
          return;
        }

        const stNode = findFirstDescendant(netSource, 'StructuredText');
        if (stNode) {
          const reconstructed = reconstructStructuredText(stNode);
          if (reconstructed.trim()) {
            sclChunks.push(reconstructed);
          }
        }
      });

      if (progLangRaw === 'SCL' || (sclChunks.length > 0 && ladNetworks.length === 0)) {
        const sclBody = sclChunks.join('\n\n');
        const wrapped = buildSclWrapperFromXml(def.type, name, iface, sclBody);
        const parsed = parseSclSource(wrapped, fileName);
        diagnostics.push(...parsed.diagnostics);
        const sclBlock = parsed.blocks[0];
        if (sclBlock) {
          sclBlock.number = number ?? sclBlock.number;
          blocks.push(sclBlock);
        }
      } else {
        blocks.push({
          name,
          type: def.type,
          language: 'LAD',
          number,
          interface: iface,
          networks: ladNetworks,
          source: text,
        });
      }
    }
  }

  return { tags, blocks, diagnostics };
}

export type { TagDefinition };
