// Word and punctuation rules (plan/glossary.md, parts B, C and F) over all Hindi text of the site.
import test from 'node:test';
import assert from 'node:assert/strict';
import { TERMS } from '../assets/data/glossary.js';
import { avoidList, longSentences, markProblems, wordProblems } from './hindi-rules.js';
import { findAll, hasClass, parse, textOf, tidy } from './html.js';
import { allPages, allTexts, isLine } from './pages.js';

const AVOID = avoidList();
const TEXTS = allTexts('hi');

test('no word from the avoid lists', () => {
  const problems = TEXTS.filter((t) => !t.anyWord).flatMap((t) => wordProblems(t.text, AVOID).map((p) => `${t.where}: ${p}`));
  assert.deepEqual(problems, []);
});

test('digits, dandas and marks follow the rules', () => {
  const problems = TEXTS.flatMap((t) => markProblems(t.text).map((p) => `${t.where}: ${p}`));
  assert.deepEqual(problems, []);
});

test('sentences longer than 18 words (a warning, not a fault)', (t) => {
  for (const { where, text } of TEXTS) for (const line of longSentences(text)) t.diagnostic(`${where}: ${line}`);
});

// A word with a dotted line opens its meaning (data-term). It must have it where the reader meets the word first.
// Titles, the names under them and the live numbers do not count: there the word is only a label.
// Each language is a page of its own here: the Hindi one must explain ढाल, the English one slope.
const LABELS = (e) => /^(title|h[1-3]|summary)$/.test(e.tag) || ['names', 'dock'].some((name) => hasClass(e, name));
function lateMeanings(tree, name = 'hindi') {
  const inLabel = (e) => Boolean(e) && (LABELS(e) || inLabel(e.parent));
  const lines = findAll(tree, isLine).filter((line) => !inLabel(line));
  const marks = findAll(tree, (e) => 'data-term' in e.attrs && !inLabel(e)).map((e) => e.attrs['data-term']);
  return [...new Set(marks)].flatMap((key) => {
    const { [name]: term } = TERMS.find((row) => row.key === key);
    const word = new RegExp(`(?<!\\p{L}|\\p{M})${term}(?!\\p{L}|\\p{M})`, 'iu');
    const first = lines.find((line) => word.test(textOf(line)) || findAll(line, (e) => e.attrs['data-term'] === key).length);
    return findAll(first, (e) => e.attrs['data-term'] === key).length ? [] : [`${term}: ${tidy(textOf(first)).slice(0, 70)}`];
  });
}

test('a word is explained where the reader meets it first', () => {
  const problems = allPages().flatMap(({ path, hi, en }) => (
    [...lateMeanings(hi), ...lateMeanings(en, 'english')].map((p) => `${path}: ${p}`)));
  assert.deepEqual(problems, []);
  assert.deepEqual(lateMeanings(parse('<p>वक्र देखिए।</p><p><span data-term="curve">वक्र</span> है।</p>')), ['वक्र: वक्र देखिए।']);
  assert.deepEqual(lateMeanings(parse('<h2>वक्र</h2><p><span data-term="curve">वक्र</span> देखिए।</p><p>वक्र</p>')), []);
});

test('the avoid list is read from the plan', () => {
  const words = AVOID.map((a) => a.word);
  for (const word of ['सवाल', 'लेकिन', 'व्युत्पन्न', 'लेखाचित्र', 'ज्ञात कीजिए', 'शाबाश']) assert.ok(words.includes(word), word);
  // Words that belong to another thing, or are the right name of something, must not be on it.
  for (const word of ['प्रवणता', 'कदम', 'अनुमान', 'गलत', 'संकेत', 'सूत्र', 'तय']) assert.ok(!words.includes(word), word);
  assert.ok(AVOID.length > 250, `${AVOID.length} words`);
});

test('the checker notices each kind of fault', () => {
  assert.deepEqual(wordProblems('यह सवाल है।', AVOID), ['«सवाल»']);
  assert.deepEqual(wordProblems('सवालिया निशान', AVOID), []); // only whole words count
  assert.deepEqual(wordProblems('प्रवणता अवरोहण (ग्रेडिएंट डिसेंट) देखिए।', AVOID), []); // allowed in brackets
  assert.ok(wordProblems('अब ग्रेडिएंट डिसेंट देखिए।', AVOID).includes('«ग्रेडिएंट डिसेंट»'));
  assert.deepEqual(markProblems('मान ५ है।'), ['Devanagari digit: ५']);
  assert.deepEqual(markProblems('मान 5।'), ['danda after a digit or Latin letter: 5।']);
  assert.deepEqual(markProblems('यह मान है. फिर देखिए।'), ['full stop at the end of a sentence: है.']);
  assert.deepEqual(markProblems('मान -5 है।'), ['hyphen used as a minus sign: -5']);
  assert.deepEqual(markProblems('बहुत अच्छा!'), ['exclamation mark']);
  assert.deepEqual(markProblems('मान −5 है, 0.7 नहीं। योग-चिह्न देखिए।'), []);
  assert.equal(longSentences(`${'शब्द '.repeat(19)}है।`).length, 1);
  assert.equal(longSentences(`${'शब्द '.repeat(9)}है। ${'शब्द '.repeat(9)}है।`).length, 0);
});
