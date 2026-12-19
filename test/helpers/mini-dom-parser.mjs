/**
 * Copyright (c) Source Solutions, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Just enough of DOMParser for importXliffBundle to read what
 * exportOutOfDateAsXliff writes, so a full export -> import round trip can run
 * in Node. Not a general XML parser: no CDATA, comments or DTDs.
 */

const ENTITIES = { lt: "<", gt: ">", quot: '"', apos: "'", amp: "&" };
const decode = (s) =>
  s.replace(/&(#x?[\da-f]+|\w+);/gi, (m, e) => {
    if (e[0] !== "#") return ENTITIES[e] ?? m;
    const hex = e[1].toLowerCase() === "x";
    return String.fromCodePoint(
      Number.parseInt(e.slice(hex ? 2 : 1), hex ? 16 : 10)
    );
  });

class Element {
  nodeType = 1;
  childNodes = [];
  constructor(tagName, attrs, parentNode) {
    this.tagName = tagName;
    this.localName = tagName.replace(/^.*:/, "");
    this.attrs = attrs;
    this.parentNode = parentNode;
  }
  getAttribute(name) {
    return this.attrs[name] ?? null;
  }
  get textContent() {
    return this.childNodes.map((n) => n.nodeValue ?? n.textContent).join("");
  }
  getElementsByTagName(name) {
    return this.childNodes
      .filter((n) => n.nodeType === 1)
      .flatMap((n) => [
        ...(name === "*" || n.tagName === name ? [n] : []),
        ...n.getElementsByTagName(name),
      ]);
  }
}

export class MiniDOMParser {
  parseFromString(xml) {
    const root = new Element("#document", {}, null);
    let current = root;
    for (const [token] of xml.matchAll(/<[^>]+>|[^<]+/g)) {
      if (token.startsWith("<?")) continue;
      if (token.startsWith("</")) {
        current = current.parentNode;
      } else if (token.startsWith("<")) {
        const attrs = {};
        for (const [, k, v] of token.matchAll(/([\w:-]+)="([^"]*)"/g)) {
          attrs[k] = decode(v);
        }
        const el = new Element(token.match(/^<([\w:-]+)/)[1], attrs, current);
        current.childNodes.push(el);
        if (!token.endsWith("/>")) current = el;
      } else {
        current.childNodes.push({ nodeType: 3, nodeValue: decode(token) });
      }
    }
    return root;
  }
}
