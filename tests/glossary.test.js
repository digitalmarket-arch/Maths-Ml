// assets/data/glossary.js and assets/js/ui/words.js must say exactly what plan/glossary.md says.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { FORMULAS, SYMBOLS, TERMS } from '../assets/data/glossary.js';
import {
  PIECES, WORDS, aboutMinutes, lessonsDone, repeatQuiz, stepCount, stoppedAt, taskDone, taskName,
} from '../assets/js/ui/words.js';
import { planTable } from './plan-tables.js';

const text = readFileSync(new URL('../plan/glossary.md', import.meta.url), 'utf8');

// «ढाल (स्त्री.)» is the word ढाल with a note on its gender. The page needs only the word.
const withoutGender = (cell) => cell.replace(/ \((स्त्री|पुं)\.\)$/, '');

test('every term is copied from part B', () => {
  const rows = new Map(planTable(text, 'B').map((row) => [row[0], row]));
  for (const term of TERMS) {
    const [, english, hindi, gloss, , note, , , first, englishGloss, englishNote] = rows.get(term.key) ?? assert.fail(`no row for ${term.key}`);
    assert.equal(term.hindi, withoutGender(hindi));
    assert.ok(english.startsWith(term.english), `${term.key}: ${term.english}`);
    assert.deepEqual(term.gloss, { hi: gloss, en: englishGloss });
    assert.deepEqual(term.note ?? { hi: '', en: '' }, { hi: note.replace(' [care]', ''), en: englishNote });
    assert.equal(term.first, first);
  }
});

test('every symbol is copied from part D and every formula from part E', () => {
  const symbols = new Map(planTable(text, 'D').map((row) => [row[1], row]));
  for (const s of SYMBOLS) {
    const [, , meaning, first, englishSay, englishMeaning] = symbols.get(s.say.hi) ?? assert.fail(`no row that says «${s.say.hi}»`);
    assert.equal(s.say.en, englishSay);
    assert.deepEqual(s.meaning, { hi: meaning, en: englishMeaning });
    assert.equal(s.first, first);
  }
  const formulas = new Map(planTable(text, 'E').map((row) => [row[1], row]));
  for (const f of FORMULAS) {
    const [, , meaning, englishSay, englishMeaning] = formulas.get(f.say.hi) ?? assert.fail(`no row that says «${f.say.hi}»`);
    assert.equal(f.say.en, englishSay);
    assert.deepEqual(f.meaning, { hi: meaning, en: englishMeaning });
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

// A cell of part C may hold several names, «पाठ; अगला पाठ», in the same order in both languages.
test('the words of the interface are those of part C, in both languages', () => {
  const names = (cell) => cell.split(';').map((name) => name.replace(/\([^)]*\)/g, '').replace(/^\s*[✓↻?]\s/, '').trim());
  const inPlan = planTable(text, 'C').flatMap((row) => names(row[1]).map((hi, i) => `${hi} | ${names(row[3] ?? '')[i]}`));
  const sentences = [stepCount(3, 8), taskName(1, 3), taskDone(1), lessonsDone(12, 36), stoppedAt('2.1', 'sutra'),
    repeatQuiz('1.2'), aboutMinutes(720)];
  const ours = [...Object.values(WORDS), ...Object.values(PIECES), ...sentences].map(({ hi, en }) => `${hi} | ${en}`);
  assert.deepEqual(ours.filter((pair) => !inPlan.includes(pair)), []);
});
