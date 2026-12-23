// The search of the glossary: what the reader types, and what is found.
import test from 'node:test';
import assert from 'node:assert/strict';
import { TERMS } from '../../assets/data/glossary.js';
import { byLetter, fits, plain } from './search.js';

const found = (typed) => TERMS.filter((t) => fits(typed, [t.hindi, t.english, t.heard])).map((t) => t.key);

test('a word is found by its Hindi, its English and the way one hears it', () => {
  for (const typed of ['ढाल', 'slope', 'स्लोप']) assert.ok(found(typed).includes('slope'), typed);
  assert.deepEqual(found('zzz'), []);
});

test('a part of a word is enough, and an empty field finds everything', () => {
  assert.ok(found('अवक').includes('derivative'));
  assert.ok(found('deriv').includes('derivative'));
  assert.equal(found('').length, TERMS.length);
  assert.equal(found('   ').length, TERMS.length);
});

test('small differences in spelling do not hide a word', () => {
  assert.equal(plain(' Slope  '), 'slope');
  assert.equal(plain('ग्राफ़'), plain('ग्राफ'), 'with and without the dot');
  assert.equal(plain('बिन्दु'), plain('बिंदु'), 'a half letter for the nasal sound');
  assert.equal(plain('अङ्क'), plain('अंक'));
  assert.equal(plain('जाँच'), plain('जांच'));
  assert.notEqual(plain('मान'), plain('माध्य'));
});

test('the words stand in dictionary order, in groups by their first letter', () => {
  const groups = byLetter(TERMS, 'hi');
  const letters = groups.map(([letter]) => letter);
  assert.equal(new Set(letters).size, letters.length, 'a letter stands twice');
  assert.deepEqual(letters, [...letters].sort(new Intl.Collator('hi').compare));
  assert.equal(groups.flatMap(([, terms]) => terms).length, TERMS.length);
  for (const [letter, terms] of groups) for (const t of terms) assert.ok(plain(t.hindi).startsWith(letter), t.hindi);
  assert.equal(letters[0], 'अ');
});

test('for a reader of English the words stand in the order of the English alphabet', () => {
  const groups = byLetter(TERMS, 'en');
  const letters = groups.map(([letter]) => letter);
  assert.deepEqual(letters, [...new Set(letters)].sort());
  assert.ok(letters.every((letter) => /^[A-Z]$/.test(letter)), String(letters));
  assert.equal(groups.flatMap(([, terms]) => terms).length, TERMS.length);
  for (const [letter, terms] of groups) for (const t of terms) assert.equal(t.english[0].toUpperCase(), letter, t.english);
});
