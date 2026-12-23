// Finds the pages and scripts of the site and reads the Hindi and the English out of them. Used by the tests.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { findAll, hasClass, inOneLanguage, parse, textOf, tidy } from './html.js';

export const ROOT = new URL('../', import.meta.url);

// Reads a file of the site. `path` starts at the site's folder.
export function read(path) {
  return readFileSync(new URL(path, ROOT), 'utf8');
}

// All files under a folder, as paths from the site's folder.
export function filesIn(folder) {
  if (!existsSync(new URL(folder, ROOT))) return [];
  return readdirSync(new URL(folder, ROOT)).flatMap((name) => {
    const path = `${folder}${name}`;
    return statSync(new URL(path, ROOT)).isDirectory() ? filesIn(`${path}/`) : [path];
  });
}

// Every page of the site: { path, folder, html, tree, hi, en }. tree holds both languages, hi and en hold one.
export function allPages() {
  const paths = ['index.html', '404.html', ...filesIn('lessons/'), ...filesIn('pages/')]
    .filter((path) => path.endsWith('.html') && existsSync(new URL(path, ROOT)));
  return paths.map((path) => {
    const html = read(path);
    const tree = parse(html);
    return { path, folder: path.replace(/[^/]*$/, ''), html, tree, hi: inOneLanguage(tree, 'hi'), en: inOneLanguage(tree, 'en') };
  });
}

// A link written in a page, as a path from the site's folder.
export function pathOf(page, link) {
  return new URL(link, `file:///${page.path}`).pathname.slice(1);
}

// Collects the modules that a script imports, directly or through another module.
function follow(path, seen) {
  for (const m of read(path).matchAll(/^(?:import|export)\s[^;]*?from\s+'(\.[^']+)'|^import\s+'(\.[^']+)'/gm)) {
    const next = new URL(m[1] ?? m[2], `file:///${path}`).pathname.slice(1);
    if (seen.has(next)) continue;
    seen.add(next);
    follow(next, seen);
  }
  return seen;
}

// All modules that a page needs besides its own <script>, in alphabetical order.
export function modulesOf(page) {
  const scripts = findAll(page.tree, (e) => e.tag === 'script' && e.attrs.type === 'module').map((e) => pathOf(page, e.attrs.src));
  return [...new Set(scripts.flatMap((path) => [...follow(path, new Set())]))].sort();
}

// The numbers module of a page: lesson.js of a lesson, machine.js of the home page, numbers.js of another page.
export async function codeOf(page) {
  const names = [`${page.folder}lesson.js`, `${page.folder}numbers.js`, page.path === 'index.html' ? 'home/machine.js' : ''];
  const path = names.find((name) => name && existsSync(new URL(name, ROOT)));
  return path ? import(new URL(path, ROOT)) : {};
}

// The computed numbers in the text of each step of a page: [['7'], ['7', '6.1', …], …]
export function stepNumbers(path) {
  const [list] = findAll(parse(read(path)), (e) => hasClass(e, 'step-texts'));
  return list.children.filter((child) => child.tag === 'li')
    .map((step) => findAll(step, (e) => 'data-n' in e.attrs).map((e) => tidy(textOf(e))));
}

const BLOCKS = new Set(['p', 'li', 'h1', 'h2', 'h3', 'td', 'th', 'dt', 'dd', 'button', 'summary', 'figcaption', 'label', 'title', 'a']);
export const HINDI = /[\u0900-\u097F]/;

// Attributes that a reader sees or hears.
export const SPOKEN = ['aria-label', 'title', 'alt', 'placeholder', 'data-read'];

// True for an element whose text is its own line, with no smaller block inside.
export function isLine(node) {
  return BLOCKS.has(node.tag) && findAll(node, (e) => BLOCKS.has(e.tag) && e.tag !== 'a').length === 0
    && !(node.tag === 'a' && insideBlock(node));
}

function insideBlock(node) {
  for (let up = node.parent; up; up = up.parent) if (BLOCKS.has(up.tag)) return true;
  return false;
}

// A script without its comments.
function withoutComments(code) {
  return code.replace(/^\s*\/\/.*$/gm, '').replace(/\s\/\/ .*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
}

// Every string between quotes in a script: { before, text }. before: the code just in front of it.
export function stringsIn(code) {
  const plain = withoutComments(code);
  return [...plain.matchAll(/'((?:\\.|[^'\\\n])*)'|`((?:\\.|[^`\\])*)`/g)]
    .map((m) => ({ before: plain.slice(Math.max(0, m.index - 40), m.index), text: m[1] ?? m[2] }));
}

// The scripts that hold texts for readers.
export function scriptsWithTexts() {
  return ['assets/js/ui/', 'assets/data/', 'lessons/', 'pages/', 'home/'].flatMap(filesIn)
    .filter((path) => path.endsWith('.js') && !path.endsWith('.test.js'));
}

// Every text of the site in one language: { where, text, anyWord }.
// anyWord: names that a video may say, and Sanskrit notes, may hold words from the avoid lists.
export function allTexts(language) {
  const texts = [];
  for (const page of allPages()) {
    const { path } = page;
    for (const line of findAll(page[language], isLine)) {
      const anyWord = ['names', 'heard', 'root-word'].some((name) => hasClass(line, name));
      texts.push({ where: path, text: tidy(textOf(line, (e) => isForeign(e, language))), anyWord });
    }
    for (const e of findAll(page[language], () => true)) {
      for (const name of SPOKEN) if (e.attrs[name]) texts.push({ where: `${path} (${name})`, text: tidy(e.attrs[name]), anyWord: false });
    }
  }
  for (const path of scriptsWithTexts()) {
    const anyWord = path === 'assets/data/glossary.js' || path === 'assets/data/lessons.js';
    for (const { before, text } of stringsIn(read(path))) {
      if (language === 'hi' ? !HINDI.test(text) : !/\ben:\s*$/.test(before)) continue;
      const line = text.replace(/\$\{[^}]*\}/g, language === 'hi' ? 'क' : 'A');
      // html.js marks the Hindi words in the English texts of the data files, so they are no fault there.
      texts.push({ where: path, text: language === 'en' && path.startsWith('assets/data/') ? line.replace(/[\u0900-\u097F]+/g, 'A') : line, anyWord });
    }
  }
  return texts.filter((t) => (language === 'hi' ? HINDI : /[A-Za-z]{2}/).test(t.text));
}

// A word of the other language inside a text, marked for screen readers: <span lang="hi">अवकलज</span>
function isForeign(e, language) {
  return 'lang' in e.attrs && e.attrs.lang !== language;
}
