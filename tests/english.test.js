// Word and punctuation rules (plan/glossary.md, part F) over all English text of the site.
import test from 'node:test';
import assert from 'node:assert/strict';
import { englishProblems, longEnglish } from './english-rules.js';
import { allTexts } from './pages.js';

const TEXTS = allTexts('en');

test('the English follows the rules', () => {
  assert.ok(TEXTS.length > 300, `only ${TEXTS.length} English texts were found`);
  const problems = TEXTS.filter((t) => !t.anyWord).flatMap((t) => englishProblems(t.text).map((p) => `${t.where}: ${p} | ${t.text.slice(0, 70)}`));
  assert.deepEqual(problems, []);
});

test('English sentences longer than 18 words (a warning, not a fault)', (t) => {
  for (const { where, text } of TEXTS) for (const line of longEnglish(text)) t.diagnostic(`${where}: ${line}`);
});

test('the checker of the English notices each kind of fault', () => {
  assert.deepEqual(englishProblems('The slope is −5, about 0.7 metres per second. Look at ‘Slope for w’.'), []);
  for (const bad of ['This is easy.', 'Just press it.', 'Well done.', 'The color changes.', 'It doesn’t move.', "It's flat.", 'Click here.', 'Stop!', 'a; b', 'x = -5', 'one – two', 'the ढाल', '1,000,000']) {
    assert.equal(englishProblems(bad).length, 1, `${bad} ${englishProblems(bad)}`);
  }
  assert.equal(longEnglish(`${'word '.repeat(19)}end.`).length, 1);
  assert.equal(longEnglish(`${'word '.repeat(9)}end. ${'word '.repeat(9)}end.`).length, 0);
});
