// The colours of the style sheet: every text can be read, in the light and in the dark look.
import test from 'node:test';
import assert from 'node:assert/strict';
import { read } from './pages.js';

const css = read('assets/css/site.css');

// The colours of one look: { ink: '#16213a', … }
function colours(selector) {
  const start = css.indexOf(`${selector} {\n  color-scheme`);
  const block = css.slice(start, css.indexOf('}', start));
  return Object.fromEntries([...block.matchAll(/--([a-z-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
}

// How bright a colour is, and how strongly two colours differ (the rule of WCAG: text needs at least 4.5).
function brightness(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(one, other) {
  const [low, high] = [brightness(one), brightness(other)].sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
}

for (const [look, selector] of [['light', ':root'], ['dark', '[data-theme="dark"]']]) {
  const c = colours(selector);
  // [colour of the text, the colours it stands on, the least difference]
  const pairs = [
    ['ink', ['paper', 'stage', 'raised', 'select-bg', 's-neutral-soft'], 7],
    ['muted', ['paper', 'stage', 'raised'], 4.5],
    ...['input', 'param', 'output', 'slope', 'error'].map((role) => [`c-${role}-ink`, ['paper', 'stage', 'raised'], 4.5]),
    ['c-param-ink', ['c-param-soft'], 4.5],
    ['s-ok-on', ['s-ok'], 4.5],
    ['paper', ['ink'], 7], // the words of the main button
    ['border', ['paper', 'raised'], 3], ['line', ['paper', 'stage', 'raised'], 3], ['focus', ['paper', 'stage'], 3],
  ];
  test(`the ${look} look: every text stands out from its ground`, () => {
    for (const [text, grounds, least] of pairs) {
      for (const ground of grounds) {
        const found = contrast(c[text], c[ground]);
        assert.ok(found >= least, `${text} on ${ground}: ${found.toFixed(2)} instead of at least ${least}`);
      }
    }
  });
}
