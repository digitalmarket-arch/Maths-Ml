// Reads every page as text (no browser) and checks its parts, its numbers, its links and its weight.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { LESSONS, PAGES } from '../assets/data/lessons.js';
import { termByKey } from '../assets/data/glossary.js';
import { SOURCES } from '../assets/data/sources.js';
import { videoById } from '../assets/data/videos.js';
import { formatShort } from '../assets/js/maths/numbers.js';
import { writeGiven } from '../assets/js/ui/practice.js';
import { PIECES } from '../assets/js/ui/words.js';
import { findAll, hasClass, textOf, tidy } from './html.js';
import { ROOT, allPages, codeOf, filesIn, modulesOf, pathOf, read } from './pages.js';

// The script that draws a page: lab.js of a lesson or of the home page, or the only script of another page.
const labOf = (page) => pathOf(page, findAll(page.tree, (e) => e.tag === 'script' && e.attrs.type === 'module')[0].attrs.src);

const OUTSIDE = ['https://www.youtube.com/', ...SOURCES.map((s) => s.address)];

const pages = allPages();
const lessonPages = pages.filter((p) => p.path.startsWith('lessons/'));
const withData = (tree, name) => findAll(tree, (e) => name in e.attrs);

for (const page of pages) {
  test(`${page.path}: numbers come from code`, async () => {
    const code = await codeOf(page);
    const numbers = code.N?.() ?? {};
    for (const e of withData(page.tree, 'data-n')) assert.equal(tidy(textOf(e)), numbers[e.attrs['data-n']], `data-n="${e.attrs['data-n']}"`);
    const live = code.readings?.(code.START) ?? {};
    for (const e of withData(page.tree, 'data-live')) assert.equal(tidy(textOf(e)), live[e.attrs['data-live']], `data-live="${e.attrs['data-live']}"`);
    for (const e of [...withData(page.hi, 'data-tex'), ...withData(page.en, 'data-tex')]) {
      for (const m of e.attrs['data-tex'].matchAll(/\\val\{([a-z0-9-]+)\}\{([^}]*)\}/g)) assert.equal(m[2], numbers[m[1]], `\\val{${m[1]}}`);
    }
    const asked = withData(page.tree, 'data-q');
    if (asked.length) {
      const { given } = code.PRACTICE.make(1);
      for (const e of asked) assert.equal(tidy(textOf(e)), writeGiven(given[e.attrs['data-q']]), `data-q="${e.attrs['data-q']}"`);
    }
  });

  test(`${page.path}: no digit is typed by hand`, () => {
    const fromCode = (e) => ['data-n', 'data-live', 'data-q', 'data-tex', 'data-time'].some((name) => name in e.attrs);
    const lines = findAll(page.tree, (e) => ['p', 'li', 'td', 'th', 'button', 'summary', 'label', 'figcaption', 'dd', 'dt', 'span', 'strong', 'title', 'h1', 'h2', 'h3', 'a'].includes(e.tag));
    for (const line of lines) {
      const up = []; for (let e = line; e; e = e.parent) up.push(e);
      if (up.some(fromCode)) continue;
      const own = line.children.filter((c) => typeof c === 'string').join(' ');
      const isName = up.some((e) => ['h1', 'h2', 'h3', 'a', 'title'].includes(e.tag)) || hasClass(line, 'number');
      const left = isName ? own.replace(/\b[1-8]\.[1-9]\b/g, '') : own;
      assert.ok(!/[0-9]/.test(left), `«${tidy(own)}»`);
    }
  });

  test(`${page.path}: every link, term and video leads somewhere`, () => {
    for (const e of findAll(page.tree, (x) => 'href' in x.attrs || 'src' in x.attrs)) {
      const link = e.attrs.href ?? e.attrs.src;
      if (/^https?:/.test(link)) { assert.ok(OUTSIDE.some((site) => link.startsWith(site)), link); continue; }
      assert.ok(!link.startsWith('/'), `${link} must be relative`);
      if (link.startsWith('#')) { assert.ok(withData(page.tree, 'id').some((x) => x.attrs.id === link.slice(1)), link); continue; }
      const path = pathOf(page, link).replace(/\/$/, '/index.html');
      assert.ok(existsSync(new URL(path, ROOT)), `${link} is missing`);
      const lesson = LESSONS.find((l) => path === `lessons/${l.folder}/index.html`);
      if (lesson) assert.ok(lesson.built, `${link} is not built yet`);
    }
    for (const e of withData(page.tree, 'data-lesson')) assert.ok(LESSONS.some((l) => l.id === e.attrs['data-lesson']), e.attrs['data-lesson']);
    for (const e of withData(page.tree, 'data-page')) assert.ok(PAGES.some((p) => p.id === e.attrs['data-page']), e.attrs['data-page']);
    for (const e of withData(page.tree, 'data-term')) assert.ok(termByKey(e.attrs['data-term']), e.attrs['data-term']);
    for (const e of withData(page.tree, 'data-video')) {
      const row = videoById(e.attrs['data-video']) ?? assert.fail(`no row for video ${e.attrs['data-video']}`);
      if (page.path.startsWith('lessons/')) assert.ok(page.path.includes(`/${row.lesson}-`), `${row.id} belongs to ${row.lesson}`);
    }
    const ids = withData(page.tree, 'id').map((e) => e.attrs.id);
    assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [], 'an id stands twice');
  });

  test(`${page.path}: replies, predictions and steps fit to the code`, async () => {
    const code = await codeOf(page);
    const keysOf = (place, name) => withData(place, name).map((e) => e.attrs[name]);

    // Practice: every known mistake has its reply, and no reply waits for a mistake that does not exist.
    for (const box of withData(page.tree, 'data-part').filter((e) => code.PRACTICE && !e.attrs['data-part'].match(/^\d/))) {
      const name = box.attrs['data-part'];
      const known = new Set([1, 2, 3].flatMap((seed) => (code.PRACTICE.make(seed).parts[name].mistakes ?? []).map((m) => m.reply)));
      const written = keysOf(box, 'data-reply').filter((key) => key !== 'other');
      assert.deepEqual([...written].sort(), [...known].sort(), `the replies of part ${name}`);
    }
    // A task with a prediction has one line for each choice.
    for (const [i, row] of withData(page.tree, 'data-task').entries()) {
      const choices = withData(row, 'data-predict').flatMap((e) => findAll(e, (x) => x.tag === 'input').map((x) => x.attrs.value));
      assert.deepEqual(keysOf(row, 'data-when').sort(), choices.sort(), `the lines of task ${i + 1}`);
    }
    // The step player: one step for each text, one line for each guess, and only parts of the picture that exist.
    const texts = findAll(page.tree, (e) => hasClass(e, 'step-texts')).flatMap((list) => list.children.filter((c) => c.tag === 'li'));
    if (!texts.length) return;
    assert.equal(code.STEPS.length, texts.length);
    const guesses = findAll(page.tree, (e) => hasClass(e, 'guess-buttons')).flatMap((e) => findAll(e, (x) => x.tag === 'button').map((x) => x.attrs.value));
    const layers = new Set(['handles', ...[...read(labOf(page)).matchAll(/\.layer\('([a-z-]+)'/g)].map((m) => m[1])]);
    texts.forEach((text, i) => {
      const keys = keysOf(text, 'data-when');
      if (keys.length) assert.deepEqual(keys.sort(), [...guesses, 'none'].sort(), `the lines of step ${i + 1}`);
      const { light = [], ask } = code.STEPS[i];
      for (const name of light) assert.ok(layers.has(name), `step ${i + 1} lights «${name}», which no picture has`);
      if (ask) {
        const after = findAll(text, (e) => hasClass(e, 'after-answer'))[0];
        const told = withData(after, 'data-n').map((e) => tidy(textOf(e)));
        assert.ok(told.includes(formatShort(ask.answer, ask.places)), `step ${i + 1} asks for ${ask.answer}, but its text says ${told}`);
      }
    });
  });

  test(`${page.path}: the browser is told early about every module (node tools/write-preloads.mjs)`, () => {
    const told = findAll(page.tree, (e) => e.tag === 'link' && e.attrs.rel === 'modulepreload').map((e) => pathOf(page, e.attrs.href));
    assert.deepEqual(told.sort(), modulesOf(page));
  });
}

for (const page of lessonPages) {
  const lesson = LESSONS.find((l) => page.path === `lessons/${l.folder}/index.html`);

  test(`${page.path}: the nine pieces, three tasks and three questions`, () => {
    const sections = findAll(page.tree, (e) => e.tag === 'section' && 'id' in e.attrs);
    const found = sections.map((s) => {
      const [hi, en] = findAll(findAll(s, (e) => e.tag === 'h2')[0], (e) => e.tag === 'span').map((e) => textOf(e));
      return [s.attrs.id, { hi, en }];
    });
    assert.deepEqual(found, Object.entries(PIECES));
    assert.equal(withData(page.tree, 'data-task').length, 3);
    const questions = withData(page.tree, 'data-question');
    assert.equal(questions.length, 3);
    const places = new Set();
    for (const q of questions) {
      const options = findAll(q, (e) => e.tag === 'li');
      assert.ok(options.length >= 2);
      places.add(options.findIndex((o) => withData(o, 'data-right').length));
      assert.equal(options.filter((o) => withData(o, 'data-right').length).length, 1, 'one right option');
      for (const o of options) assert.ok(tidy(textOf(findAll(o, (e) => hasClass(e, 'why'))[0])).length > 10, 'an explanation');
    }
    assert.ok(places.size > 1, 'the right option always stands at the same place');
  });

  test(`${page.path}: is in lessons.js, with its names and its time`, () => {
    assert.ok(lesson?.built, 'built: true is missing');
    const { doing, watching } = lesson.minutes;
    const line = (language, tag, name) => tidy(textOf(findAll(page[language], (e) => e.tag === tag && (!name || hasClass(e, name)))[0]));
    const site = { hi: 'गणित मार्ग', en: 'Ganit Marg' };
    for (const language of ['hi', 'en']) {
      assert.equal(line(language, 'h1'), `${lesson.number} ${lesson.title[language]}`);
      assert.equal(line(language, 'title'), `${lesson.number} ${lesson.title[language]} | ${site[language]}`);
    }
    assert.equal(line('hi', 'p', 'names'), [lesson.term, lesson.english, lesson.englishDev].filter(Boolean).join(' · '));
    assert.equal(line('en', 'p', 'names'), `${lesson.english} · ${lesson.term}`);
    assert.equal(line('hi', 'p', 'time'), `लगभग ${doing} मिनट करने में, ${watching} मिनट देखने में`);
    assert.equal(line('en', 'p', 'time'), `About ${doing} minutes to do, ${watching} minutes to watch`);
  });

  test(`${page.path}: is light enough`, () => {
    assert.ok(page.html.length > 0 && Buffer.byteLength(page.html) <= 90 * 1024, `${Buffer.byteLength(page.html)} bytes`);
    const code = ['lesson.js', 'lab.js'].reduce((sum, name) => sum + statSync(new URL(page.folder + name, ROOT)).size, 0);
    assert.ok(code <= 40 * 1024, `${code} bytes`);
  });
}

test('the shared files are light enough', () => {
  const size = (path) => statSync(new URL(path, ROOT)).size;
  assert.ok(size('assets/css/site.css') <= 40 * 1024, `site.css: ${size('assets/css/site.css')} bytes`);
  for (const path of [...filesIn('assets/js/ui/'), ...filesIn('assets/js/maths/')]) assert.ok(size(path) <= 30 * 1024, path);
  const fonts = filesIn('assets/fonts/').filter((p) => p.endsWith('.woff2'));
  assert.equal(fonts.length, 4);
  assert.ok(fonts.reduce((sum, p) => sum + size(p), 0) <= 300 * 1024);
});

test('the doors of the home page light only parts that its picture has', async () => {
  const { LIGHTS } = await import('../home/machine.js');
  const layers = [...read('home/lab.js').matchAll(/\.layer\('([a-z-]+)'/g)].map((m) => m[1]);
  for (const name of Object.values(LIGHTS).flat()) assert.ok(['numbers', 'handles', ...layers].includes(name), name);
});

test('the style sheet uses nothing that an iPhone of 2023 drops', () => {
  const css = read('assets/css/site.css').replace(/\/\*[\s\S]*?\*\//g, '');
  // Safari before 26.2 drops the whole line when a line, a style, a colour and a width stand in one «text-decoration».
  for (const [line, value] of css.matchAll(/[^-]text-decoration:\s*([^;}]+)/g)) assert.ok(!value.trim().includes(' '), line.trim());
  for (const [rule] of css.matchAll(/[^{}]+\{[^{}]*[^-]user-select:[^}]*\}/g)) assert.match(rule, /-webkit-user-select:/);
});

test('every built lesson has a page and every page is built', () => {
  assert.deepEqual(lessonPages.map((p) => p.path), LESSONS.filter((l) => l.built).map((l) => `lessons/${l.folder}/index.html`));
  const others = pages.map((p) => p.path).filter((p) => p.startsWith('pages/'));
  assert.deepEqual(others.sort(), PAGES.filter((p) => p.built).map((p) => `${p.path}index.html`).sort());
  for (const { path, title } of PAGES.filter((p) => p.built)) {
    const page = pages.find((p) => p.path === `${path}index.html`);
    for (const language of ['hi', 'en']) assert.equal(tidy(textOf(findAll(page[language], (e) => e.tag === 'h1')[0])), title[language]);
  }
});
