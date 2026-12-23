import test from 'node:test';
import assert from 'node:assert/strict';
import { findAll, hasClass, parse, textOf, tidy } from './html.js';

test('reads tags, attributes and texts into a tree', () => {
  const page = parse('<!doctype html><!-- note --><p class="big note" data-x="a > b">एक <b>दो</b><br> तीन</p>');
  const [p] = findAll(page, (e) => e.tag === 'p');
  assert.equal(p.attrs['data-x'], 'a > b');
  assert.ok(hasClass(p, 'note'));
  assert.equal(tidy(textOf(p)), 'एक दो तीन');
});

test('leaves scripts out of the text and can skip chosen elements', () => {
  const page = parse('<div>क<script>if (a < b) x();</script><span hidden>ख</span>&amp;</div>');
  assert.equal(textOf(page), 'कख&');
  assert.equal(textOf(page, (e) => 'hidden' in e.attrs), 'क&');
});

test('complains when tags are closed in the wrong order or never', () => {
  assert.throws(() => parse('<p><b>क</p></b>'), /closes/);
  assert.throws(() => parse('<p>क'), /never closed/);
});
