/**
 * Minimal cross-environment XML DOM representation.
 * Uses native browser DOMParser when available, and falls back to a
 * zero-dependency recursive-descent XML parser in Node.js (for self-testing).
 */

export interface XmlNode {
  tag: string;
  localName: string;
  attrs: Record<string, string>;
  children: XmlNode[];
  text: string;
}

function getLocalName(tag: string): string {
  const idx = tag.indexOf(':');
  return idx >= 0 ? tag.slice(idx + 1) : tag;
}

function decodeXmlEntities(str: string): string {
  return str.replace(/&(#x[0-9a-fA-F]+|#\d+|lt|gt|amp|quot|apos);/g, (_m, ent: string) => {
    switch (ent) {
      case 'lt':
        return '<';
      case 'gt':
        return '>';
      case 'amp':
        return '&';
      case 'quot':
        return '"';
      case 'apos':
        return "'";
      default:
        if (ent.startsWith('#x') || ent.startsWith('#X')) {
          return String.fromCodePoint(parseInt(ent.slice(2), 16));
        }
        if (ent.startsWith('#')) {
          return String.fromCodePoint(parseInt(ent.slice(1), 10));
        }
        return `&${ent};`;
    }
  });
}

function convertDomElement(el: Element): XmlNode {
  const attrs: Record<string, string> = {};
  for (let i = 0; i < el.attributes.length; i++) {
    const a = el.attributes[i];
    attrs[a.name] = a.value;
  }
  const children: XmlNode[] = [];
  let text = '';
  for (let i = 0; i < el.childNodes.length; i++) {
    const child = el.childNodes[i];
    if (child.nodeType === 1) {
      children.push(convertDomElement(child as Element));
    } else if (child.nodeType === 3 || child.nodeType === 4) {
      text += child.nodeValue ?? '';
    }
  }
  return {
    tag: el.tagName,
    localName: getLocalName(el.tagName),
    attrs,
    children,
    text,
  };
}

function parseXmlFallback(xml: string): XmlNode {
  let pos = 0;
  const len = xml.length;

  function skipWs(): void {
    while (pos < len && /\s/.test(xml[pos])) pos++;
  }

  function skipPrologAndComments(): void {
    while (pos < len) {
      skipWs();
      if (xml.startsWith('<?', pos)) {
        const end = xml.indexOf('?>', pos + 2);
        if (end < 0) throw new Error('Unterminated XML processing instruction');
        pos = end + 2;
      } else if (xml.startsWith('<!--', pos)) {
        const end = xml.indexOf('-->', pos + 4);
        if (end < 0) throw new Error('Unterminated XML comment');
        pos = end + 3;
      } else if (xml.startsWith('<!DOCTYPE', pos)) {
        const end = xml.indexOf('>', pos + 9);
        if (end < 0) throw new Error('Unterminated DOCTYPE');
        pos = end + 1;
      } else {
        break;
      }
    }
  }

  function readName(): string {
    const start = pos;
    while (pos < len && /[A-Za-z0-9_.:-]/.test(xml[pos])) pos++;
    return xml.slice(start, pos);
  }

  function parseElement(): XmlNode {
    if (xml[pos] !== '<') {
      throw new Error(`Expected '<' at offset ${pos}`);
    }
    pos++; // skip '<'
    const tag = readName();
    if (!tag) {
      throw new Error(`Invalid tag name at offset ${pos}`);
    }
    const attrs: Record<string, string> = {};
    while (pos < len) {
      skipWs();
      if (xml.startsWith('/>', pos)) {
        pos += 2;
        return { tag, localName: getLocalName(tag), attrs, children: [], text: '' };
      }
      if (xml[pos] === '>') {
        pos++;
        break;
      }
      const attrName = readName();
      if (!attrName) {
        throw new Error(`Invalid attribute in <${tag}> at offset ${pos}`);
      }
      skipWs();
      if (xml[pos] !== '=') {
        attrs[attrName] = '';
        continue;
      }
      pos++; // skip '='
      skipWs();
      const quote = xml[pos];
      if (quote !== '"' && quote !== "'") {
        throw new Error(`Expected quote for attribute ${attrName} in <${tag}>`);
      }
      pos++;
      const valStart = pos;
      const valEnd = xml.indexOf(quote, pos);
      if (valEnd < 0) {
        throw new Error(`Unterminated attribute value for ${attrName} in <${tag}>`);
      }
      attrs[attrName] = decodeXmlEntities(xml.slice(valStart, valEnd));
      pos = valEnd + 1;
    }

    const children: XmlNode[] = [];
    let text = '';

    while (pos < len) {
      if (xml.startsWith('</', pos)) {
        pos += 2;
        const closeTag = readName();
        skipWs();
        if (xml[pos] === '>') pos++;
        if (closeTag !== tag) {
          throw new Error(`Mismatched closing tag </${closeTag}> for <${tag}>`);
        }
        return { tag, localName: getLocalName(tag), attrs, children, text };
      }
      if (xml.startsWith('<!--', pos)) {
        const end = xml.indexOf('-->', pos + 4);
        if (end < 0) throw new Error('Unterminated XML comment');
        pos = end + 3;
      } else if (xml.startsWith('<![CDATA[', pos)) {
        const end = xml.indexOf(']]>', pos + 9);
        if (end < 0) throw new Error('Unterminated CDATA');
        text += xml.slice(pos + 9, end);
        pos = end + 3;
      } else if (xml.startsWith('<?', pos)) {
        const end = xml.indexOf('?>', pos + 2);
        if (end < 0) throw new Error('Unterminated processing instruction');
        pos = end + 2;
      } else if (xml[pos] === '<') {
        children.push(parseElement());
      } else {
        const nextLt = xml.indexOf('<', pos);
        if (nextLt < 0) {
          text += decodeXmlEntities(xml.slice(pos));
          pos = len;
        } else {
          text += decodeXmlEntities(xml.slice(pos, nextLt));
          pos = nextLt;
        }
      }
    }

    throw new Error(`Unclosed tag <${tag}>`);
  }

  // Strip UTF-8 BOM if present
  if (xml.charCodeAt(0) === 0xfeff) pos = 1;
  skipPrologAndComments();
  if (pos >= len) {
    throw new Error('Empty XML document');
  }
  return parseElement();
}

export function parseXml(xmlText: string): XmlNode {
  const cleaned = xmlText.charCodeAt(0) === 0xfeff ? xmlText.slice(1) : xmlText;
  if (typeof DOMParser !== 'undefined') {
    const parser = new DOMParser();
    const doc = parser.parseFromString(cleaned, 'application/xml');
    const parseErr = doc.getElementsByTagName('parsererror')[0];
    if (parseErr) {
      throw new Error(`XML parse error: ${parseErr.textContent?.trim() ?? 'invalid XML'}`);
    }
    if (!doc.documentElement) {
      throw new Error('Empty XML document');
    }
    return convertDomElement(doc.documentElement);
  }
  return parseXmlFallback(cleaned);
}

export function findChild(node: XmlNode, name: string): XmlNode | undefined {
  return node.children.find((c) => c.tag === name || c.localName === name);
}

export function findChildren(node: XmlNode, name: string): XmlNode[] {
  return node.children.filter((c) => c.tag === name || c.localName === name);
}

export function findDescendants(node: XmlNode, name: string, out: XmlNode[] = []): XmlNode[] {
  for (const child of node.children) {
    if (child.tag === name || child.localName === name) {
      out.push(child);
    }
    findDescendants(child, name, out);
  }
  return out;
}

export function findFirstDescendant(node: XmlNode, name: string): XmlNode | undefined {
  for (const child of node.children) {
    if (child.tag === name || child.localName === name) {
      return child;
    }
    const nested = findFirstDescendant(child, name);
    if (nested) return nested;
  }
  return undefined;
}
