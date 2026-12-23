// Checks that PLAN.md, the folders and assets/data/lessons.js tell the same story.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { LESSONS, PAGES, PARTS } from '../assets/data/lessons.js';

const ROOT = new URL('../', import.meta.url);
const PLAN = readFileSync(new URL('PLAN.md', ROOT), 'utf8');

// The rows of the lesson table: | 2.1 | title in Hindi | title in English | `folder` | road | stage |
function tableRows(plan) {
  const row = /^\| (\d\.\d) \| (.+?) \| (.+?) \| `(.+?)` \| (main|side)( ★)? \| (\d+) \|$/gm;
  return [...plan.matchAll(row)].map((m) => (
    { number: m[1], title: { hi: m[2], en: m[3] }, folder: m[4], road: m[5], short: Boolean(m[6]), stage: Number(m[7]) }));
}

// The tick boxes of section 8: { ticked, text }, in the order they stand in.
function boxes(plan) {
  return [...plan.matchAll(/^- \[([ x])\] (.+)$/gm)].map((m) => ({ ticked: m[1] === 'x', text: m[2] }));
}

// A stage may only be ticked when every stage before it is ticked.
function stageProblems(plan) {
  const stages = boxes(plan).filter((b) => /^Stage \d+:/.test(b.text));
  const firstOpen = stages.findIndex((s) => !s.ticked);
  if (firstOpen === -1) return [];
  return stages.slice(firstOpen).filter((s) => s.ticked).map((s) => `ticked too early: ${s.text}`);
}

// A lesson or page is ticked exactly when it is built, and a built one has its folder.
function tickProblems(plan, lessons, pages, exists) {
  const problems = [];
  const items = [
    ...lessons.map((l) => ({ name: l.number, built: l.built, path: `lessons/${l.folder}/index.html` })),
    ...pages.map((p) => ({ name: `«${p.title.hi}»`, built: p.built, path: `${p.path}index.html` })),
  ];
  for (const item of items) {
    const box = boxes(plan).find((b) => !b.text.startsWith('Stage') && (b.text === item.name
      || b.text.endsWith(`Lesson ${item.name}`) || (item.name[0] === '«' && b.text.includes(item.name))));
    if (!box) { problems.push(`no box for ${item.name}`); continue; }
    if (box.ticked && !item.built) problems.push(`${item.name} is ticked but not built`);
    if (!box.ticked && item.built) problems.push(`${item.name} is built but not ticked`);
    if (item.built && !exists(item.path)) problems.push(`${item.name} is built but ${item.path} is missing`);
  }
  return problems;
}

const onDisk = (path) => existsSync(new URL(path, ROOT));

test('stages are ticked in order', () => assert.deepEqual(stageProblems(PLAN), []));

test('a lesson or page is ticked exactly when it is built', () => {
  assert.deepEqual(tickProblems(PLAN, LESSONS, PAGES, onDisk), []);
});

test('the lesson table and lessons.js agree', () => {
  const ours = LESSONS.map(({ number, title, folder, road, short, stage }) => ({ number, title, folder, road, short, stage }));
  assert.deepEqual(ours, tableRows(PLAN));
  assert.equal(LESSONS.length, 36);
});

test('the names of the parts and the pages and lessons.js agree', () => {
  const inPlan = [...PLAN.matchAll(/^\| \*\*भाग (\d)\*\* \| \*\*(.+?)\*\* \| \*\*(.+?)\*\* \|/gm)]
    .map((m) => ({ number: Number(m[1]), name: { hi: m[2], en: m[3] } }));
  assert.deepEqual(PARTS.map(({ number, name }) => ({ number, name })), inPlan);
  for (const { title, path } of PAGES) assert.ok(PLAN.includes(`«${title.hi}» "${title.en}" (\`${path}\`)`), title.hi);
});

test('ids, titles and needs inside lessons.js fit together', () => {
  const ids = new Set(LESSONS.map((l) => l.id));
  for (const l of LESSONS) {
    assert.equal(l.id, l.number.replace('.', '-'));
    assert.ok(l.folder.startsWith(`${l.id}-`), l.folder);
    assert.equal(l.part, Number(l.number[0]));
    for (const language of ['hi', 'en']) {
      const [title, plain] = [l.title[language], l.plain[language]];
      assert.ok(title === plain || title.startsWith(`${plain}: `), title);
    }
    for (const need of l.needs) assert.ok(ids.has(need), `${l.id} needs ${need}`);
  }
});

test('the checks themselves notice faults', () => {
  assert.deepEqual(stageProblems('- [ ] Stage 1: a\n- [x] Stage 2: b'), ['ticked too early: Stage 2: b']);
  const lesson = { number: '1.1', folder: '1-1-function', built: false };
  assert.deepEqual(tickProblems('- [x] 1.1', [lesson], [], () => true), ['1.1 is ticked but not built']);
  assert.deepEqual(tickProblems('- [ ] 1c Lesson 1.1', [{ ...lesson, built: true }], [], () => true), ['1.1 is built but not ticked']);
  assert.deepEqual(tickProblems('- [x] 1.1', [{ ...lesson, built: true }], [], () => false),
    ['1.1 is built but lessons/1-1-function/index.html is missing']);
});
