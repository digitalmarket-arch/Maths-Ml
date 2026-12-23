// Word and punctuation rules (plan/glossary.md, part F) over all English text of the site.
import test from 'node:test';
import assert from 'node:assert/strict';
import { writeGiven } from '../assets/js/ui/practice.js';
import { englishProblems, longEnglish } from './english-rules.js';
import { findAll, tidy, textOf } from './html.js';
import { allPages, allTexts, codeOf } from './pages.js';

const TEXTS = allTexts('en');

test('the English follows the rules', () => {
  assert.ok(TEXTS.length > 300, `only ${TEXTS.length} English texts were found`);
  const problems = TEXTS.filter((t) => !t.anyWord).flatMap((t) => englishProblems(t.text).map((p) => `${t.where}: ${p} | ${t.text.slice(0, 70)}`));
  assert.deepEqual(problems, []);
});

test('English sentences longer than 18 words (a warning, not a fault)', (t) => {
  for (const { where, text } of TEXTS) for (const line of longEnglish(text)) t.diagnostic(`${where}: ${line}`);
});

// Hindi says «1 सेकंड» and «3 सेकंड», English says "1 second" but "3 seconds". So a number of the practice that may
// become 1 stands without its unit: "at t = 3".
test('no «1 seconds» in a practice question', async () => {
  for (const page of allPages()) {
    const { PRACTICE } = await codeOf(page);
    if (!PRACTICE) continue;
    const rounds = [1, 2, 3, 4, 5, 6].map((seed) => PRACTICE.make(seed).given);
    for (const place of findAll(page.en, (e) => 'data-q' in e.attrs)) {
      if (!rounds.some((given) => writeGiven(given[place.attrs['data-q']]) === '1')) continue;
      const next = place.parent.children[place.parent.children.indexOf(place) + 1];
      assert.ok(typeof next !== 'string' || !/^ (?!is\b|has\b)\w+s\b/.test(next), `${page.path}: ${tidy(textOf(place.parent)).slice(0, 90)}`);
    }
  }
});

test('the checker of the English notices each kind of fault', () => {
  assert.deepEqual(englishProblems('The slope is −5, about 0.7 metres per second. Look at ‘Slope for w’.'), []);
  for (const bad of ['This is easy.', 'Just press it.', 'Well done.', 'The color changes.', 'It doesn’t move.', "It's flat.", 'Click here.', 'Stop!', 'a; b', 'x = -5', 'one – two', 'the ढाल', '1,000,000']) {
    assert.equal(englishProblems(bad).length, 1, `${bad} ${englishProblems(bad)}`);
  }
  assert.equal(longEnglish(`${'word '.repeat(19)}end.`).length, 1);
  assert.equal(longEnglish(`${'word '.repeat(9)}end. ${'word '.repeat(9)}end.`).length, 0);
});
