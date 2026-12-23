// A very small HTML reader for the tests. It turns a page into a tree of
// { tag, attrs, children, parent } with plain texts in between.
// It is strict on purpose: a tag that is closed in the wrong order is an error.

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'wbr']);
const RAW = new Set(['script', 'style']);
const NAMES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };

// Turns &amp; and friends back into the characters they stand for.
export function decode(text) {
  return text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (whole, name) => {
    if (name[0] === '#') {
      const code = name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1));
      return String.fromCodePoint(code);
    }
    return NAMES[name] ?? whole;
  });
}

// Finds the ">" that ends the tag starting at `from`. A ">" inside quotes does not count.
function endOfTag(html, from) {
  let quote = null;
  for (let i = from; i < html.length; i++) {
    const c = html[i];
    if (quote) { if (c === quote) quote = null; }
    else if (c === '"' || c === "'") quote = c;
    else if (c === '>') return i;
  }
  throw new Error(`A tag never ends: ${html.slice(from, from + 60)}`);
}

// Reads name="value" pairs. An attribute without a value gets the value "".
function readAttributes(text) {
  const attrs = {};
  const pattern = /([^\s=/"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  for (const m of text.matchAll(pattern)) attrs[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? '');
  return attrs;
}

// Turns the text of a page into a tree.
export function parse(html) {
  const root = { tag: '#root', attrs: {}, children: [], parent: null };
  let open = root;
  let i = 0;
  while (i < html.length) {
    const next = html.indexOf('<', i);
    if (next === -1) { open.children.push(decode(html.slice(i))); break; }
    if (next > i) open.children.push(decode(html.slice(i, next)));
    if (html.startsWith('<!--', next)) { i = html.indexOf('-->', next) + 3; continue; }
    const end = endOfTag(html, next);
    const inside = html.slice(next + 1, end);
    i = end + 1;
    if (inside[0] === '!') continue; // <!doctype html>
    if (inside[0] === '/') {
      const name = inside.slice(1).trim().toLowerCase();
      if (open.tag !== name) throw new Error(`</${name}> closes <${open.tag}>`);
      open = open.parent;
      continue;
    }
    const tag = inside.match(/^[^\s/]+/)[0].toLowerCase();
    const node = { tag, attrs: readAttributes(inside.slice(tag.length)), children: [], parent: open };
    open.children.push(node);
    if (RAW.has(tag)) {
      const close = html.indexOf(`</${tag}`, i);
      node.children.push(html.slice(i, close));
      i = endOfTag(html, close) + 1;
    } else if (!VOID.has(tag) && !inside.endsWith('/')) open = node;
  }
  if (open !== root) throw new Error(`<${open.tag}> is never closed`);
  return root;
}

// Every element inside `node` for which `wanted(element)` is true, in page order.
export function findAll(node, wanted) {
  const found = [];
  for (const child of node.children) {
    if (typeof child === 'string') continue;
    if (wanted(child)) found.push(child);
    found.push(...findAll(child, wanted));
  }
  return found;
}

// True when the element has this class name.
export function hasClass(node, name) {
  return (node.attrs.class ?? '').split(/\s+/).includes(name);
}

// The text inside an element, without scripts and styles and without elements that `skip` picks.
export function textOf(node, skip = () => false) {
  let text = '';
  for (const child of node.children) {
    if (typeof child === 'string') text += child;
    else if (!RAW.has(child.tag) && !skip(child)) text += textOf(child, skip);
  }
  return text;
}

// The page as a reader of one language sees it: the texts of the other language are left out, and the
// English attributes stand in their places (data-en-read instead of data-read).
export function inOneLanguage(node, language, parent = null) {
  const attrs = { ...node.attrs };
  let { children } = node;
  if (language === 'en') {
    for (const [name, value] of Object.entries(node.attrs)) {
      if (name === 'data-en') children = [value]; // <title data-en="…">
      if (!name.startsWith('data-en-')) continue;
      const plain = name.slice('data-en-'.length);
      attrs[`data-${plain}` in attrs ? `data-${plain}` : plain] = value;
    }
  }
  const other = language === 'en' ? 'hi' : 'en';
  const copy = { ...node, attrs, parent, children: [] };
  for (const child of children) {
    if (typeof child === 'string') copy.children.push(child);
    else if (!hasClass(child, other)) copy.children.push(inOneLanguage(child, language, copy));
  }
  return copy;
}

// The same text with every run of spaces and line ends made into one space.
export function tidy(text) {
  return text.replace(/\s+/g, ' ').trim();
}
