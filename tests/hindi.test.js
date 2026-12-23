// Word and punctuation rules (plan/glossary.md, parts B, C and F) over all Hindi text of the site.
import test from 'node:test';
import assert from 'node:assert/strict';
import { avoidList, longSentences, markProblems, wordProblems } from './hindi-rules.js';
import { hindiTexts } from './pages.js';

const AVOID = avoidList();
const TEXTS = hindiTexts();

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
