// assets/data/glossary.js must say exactly what plan/glossary.md says.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { FORMULAS, SYMBOLS, TERMS } from '../assets/data/glossary.js';
import { planTable } from './plan-tables.js';

const text = readFileSync(new URL('../plan/glossary.md', import.meta.url), 'utf8');

// «ढाल (स्त्री.)» is the word ढाल with a note on its gender. The page needs only the word.
const withoutGender = (cell) => cell.replace(/ \((स्त्री|पुं)\.\)$/, '');

test('every term is copied from part B', () => {
  const rows = new Map(planTable(text, 'B').map((row) => [row[0], row]));
  for (const term of TERMS) {
    const [, english, hindi, gloss, , note, , , first] = rows.get(term.key) ?? assert.fail(`no row for ${term.key}`);
    assert.equal(term.hindi, withoutGender(hindi));
    assert.ok(english.startsWith(term.english), `${term.key}: ${term.english}`);
    assert.equal(term.gloss, gloss);
    assert.equal(term.note ?? '', note.replace(' [care]', ''));
    assert.equal(term.first, first);
  }
});

test('every symbol is copied from part D and every formula from part E', () => {
  const symbols = new Map(planTable(text, 'D').map((row) => [row[1], row]));
  for (const s of SYMBOLS) {
    const [, , meaning, first] = symbols.get(s.say) ?? assert.fail(`no row that says «${s.say}»`);
    assert.equal(s.meaning, meaning);
    assert.equal(s.first, first);
  }
  const formulas = new Map(planTable(text, 'E').map((row) => [row[1], row]));
  for (const f of FORMULAS) {
    const [, , meaning] = formulas.get(f.say) ?? assert.fail(`no row that says «${f.say}»`);
    assert.equal(f.meaning, meaning);
  }
});

test('the word one hears in English stands somewhere in the plan', () => {
  const plan = readdirSync(new URL('../plan/', import.meta.url))
    .map((name) => readFileSync(new URL(`../plan/${name}`, import.meta.url), 'utf8')).join('\n');
  for (const term of TERMS) assert.ok(plan.includes(term.heard), term.heard);
});

test('no term is listed twice', () => {
  assert.equal(new Set(TERMS.map((t) => t.key)).size, TERMS.length);
});
