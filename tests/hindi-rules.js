// The language rules as small functions. tests/hindi.test.js runs them over every page.
import { readFileSync } from 'node:fs';
import { planTable } from './plan-tables.js';

// A character that can stand inside a Hindi word (the danda is not one of them).
const LETTER = '[\\u0900-\\u0963\\u0966-\\u097F\\u200C\\u200D]';

// Words that the avoid lists name for one meaning only, and that the pages need in another one:
// ऑटो = the auto-rickshaw (not "automatic"), तय दूरी = distance covered (not "decided"),
// याद कीजिए = the reminder box (not "memory"), की = the everyday word "of" (not "key").
const NEEDED = ['ऑटो', 'तय', 'याद', 'की'];

// Notes in the avoid cells that no program can check: the word is wrong only in some uses.
const DEPENDS = /=| for |only as|only when|as a term|as the term|as its name|except|alone|in running text|say once|look-alike|never|N12|see those|kept as/;

// Cuts an avoid cell at its commas and semicolons, but not inside brackets.
function pieces(cell) {
  const found = [''];
  let depth = 0;
  for (const c of cell) {
    if (c === '(') depth++;
    if (c === ')') depth--;
    if (depth === 0 && (c === ',' || c === ';')) found.push('');
    else found[found.length - 1] += c;
  }
  return found.map((p) => p.trim()).filter(Boolean);
}

// Every word of the avoid cells: { word, inBrackets }. inBrackets: allowed inside round brackets.
export function avoidList() {
  const text = readFileSync(new URL('../plan/glossary.md', import.meta.url), 'utf8').normalize('NFC');
  const terms = planTable(text, 'B').map((row) => ({ names: row[2], avoid: row[4] }));
  const words = planTable(text, 'C').map((row) => ({ names: row[1], avoid: row[2] ?? '' }));
  const names = new Set([...terms, ...words].flatMap((row) => row.names.split(/[;,()\u2026]/)).map((n) => n.trim()));
  const list = new Map();
  for (const { avoid } of [...terms, ...words]) {
    for (const piece of pieces(avoid)) {
      const word = piece.replace(/\(.*$/, '').trim();
      const note = piece.slice(word.length);
      if (!/^[\u0900-\u097F\s-]+$/.test(word) || DEPENDS.test(note)) continue;
      if (names.has(word) || NEEDED.includes(word)) continue;
      list.set(word, /brackets/.test(note));
    }
  }
  return [...list].map(([word, inBrackets]) => ({ word, inBrackets }));
}

// The words of `avoid` that stand in a text as whole words.
export function wordProblems(text, avoid) {
  const allowed = avoid.filter((a) => a.inBrackets).map((a) => a.word);
  const plain = text.normalize('NFC')
    .replace(/\([^)]*\)/g, (inside) => allowed.reduce((left, word) => left.replaceAll(word, ' '), inside));
  return avoid.filter(({ word }) => new RegExp(`(?<!${LETTER})${word}(?!${LETTER})`).test(plain)).map(({ word }) => `«${word}»`);
}

// Faults in digits and marks.
export function markProblems(text) {
  const problems = [];
  const look = (pattern, name) => { const m = text.match(pattern); if (m) problems.push(name + (m[1] ? `: ${m[1]}` : '')); };
  look(/([०-९])/, 'Devanagari digit');
  look(/([0-9A-Za-z]+\s*।)/, 'danda after a digit or Latin letter');
  look(/([\u0900-\u0963\u0966-\u097F]+\s*\.)(?:\s|$)/, 'full stop at the end of a sentence');
  look(/(?:^|[\s(=:÷×])(-\s?\d+)/, 'hyphen used as a minus sign');
  look(/!/, 'exclamation mark');
  return problems;
}

// The sentences of a text that have more than 18 words.
export function longSentences(text) {
  return text.split(/[।?\n]/).map((s) => s.trim())
    .filter((s) => s.split(/\s+/).filter((word) => /[\u0900-\u097F0-9A-Za-z]/.test(word)).length > 18);
}
