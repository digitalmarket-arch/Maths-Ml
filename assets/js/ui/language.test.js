import test from 'node:test';
import assert from 'node:assert/strict';
import { inLanguage, language, pair } from './language.js';

// Runs a piece of code as on a page of this language.
function on(lang, run) {
  globalThis.document = { documentElement: { lang } };
  try { return run(); } finally { delete globalThis.document; }
}

test('the language of the page is Hindi unless the reader chose English', () => {
  assert.equal(on('hi', language), 'hi');
  assert.equal(on('en', language), 'en');
  assert.equal(on('', language), 'hi');
});

test('a pair of words gives the one of the page, and a plain text stays as it is', () => {
  const slope = { hi: 'ढाल', en: 'slope' };
  assert.equal(on('hi', () => inLanguage(slope)), 'ढाल');
  assert.equal(on('en', () => inLanguage(slope)), 'slope');
  assert.equal(on('en', () => inLanguage('w = 3')), 'w = 3');
  assert.equal(on('en', () => inLanguage(5)), 5);
});

test('pair makes a text in both languages with one rule', () => {
  const part = { hi: 'भाग', en: 'Part' };
  assert.deepEqual(pair((l) => `${part[l]} 2`), { hi: 'भाग 2', en: 'Part 2' });
});
