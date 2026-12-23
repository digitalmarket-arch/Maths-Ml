// Every text of the site stands there in Hindi and in English, with the same numbers and the same marked words.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as glossary from '../assets/data/glossary.js';
import { LESSONS, PAGES, PARTS } from '../assets/data/lessons.js';
import { VIDEOS } from '../assets/data/videos.js';
import * as words from '../assets/js/ui/words.js';
import { findAll, hasClass, inOneLanguage, parse, textOf, tidy } from './html.js';
import { HINDI, SPOKEN, allPages, read, scriptsWithTexts, stringsIn } from './pages.js';

const PLACES = ['data-n', 'data-live', 'data-q', 'data-time', 'data-term', 'data-lesson', 'data-page', 'data-tex'];
const pages = allPages().filter((page) => page.path !== '404.html');
const isForeign = (e) => 'lang' in e.attrs;
const inPair = (e) => Boolean(e) && (hasClass(e, 'hi') || hasClass(e, 'en') || inPair(e.parent));

// The marked places of a text, each once: ['data-n t3', 'data-term slope']
function placesOf(e) {
  const found = PLACES.flatMap((name) => findAll(e, (x) => name in x.attrs).map((x) => `${name} ${x.attrs[name]}`));
  return [...new Set(found)].sort();
}

// The faults of one page tree, as short sentences.
function faultsOf(tree) {
  const faults = [];
  for (const e of findAll(tree, (x) => hasClass(x, 'hi') || hasClass(x, 'en'))) {
    const isHindi = hasClass(e, 'hi');
    const text = tidy(textOf(e));
    const family = e.parent.children.filter((c) => typeof c !== 'string');
    const other = family[family.indexOf(e) + (isHindi ? 1 : -1)];
    if (!other || !hasClass(other, isHindi ? 'en' : 'hi')) { faults.push(`no partner: ${text}`); continue; }
    if (HINDI.test(textOf(e, isForeign)) !== isHindi) faults.push(`the wrong language: ${text}`);
    if (isHindi && String(placesOf(e)) !== String(placesOf(other))) faults.push(`other numbers or marks: ${text} | ${placesOf(e)} | ${placesOf(other)}`);
  }
  for (const e of findAll(tree, (x) => !inPair(x) && !['script', 'style', 'title'].includes(x.tag))) {
    const own = e.children.filter((c) => typeof c === 'string').join(' ');
    if (isForeign(e) && e.tag !== 'html') continue;
    if (HINDI.test(own)) faults.push(`Hindi without English: ${tidy(own)}`);
    else if (/[A-Za-z]{4}/.test(own)) faults.push(`English without Hindi: ${tidy(own)}`);
  }
  for (const e of findAll(tree, () => true)) {
    for (const name of [...SPOKEN, 'data-tex']) {
      const english = e.attrs[`data-en-${name.replace('data-', '')}`];
      if (HINDI.test(e.attrs[name] ?? '') !== (english !== undefined)) faults.push(`${name} in one language only: ${e.attrs[name]}`);
      if (HINDI.test(english ?? '')) faults.push(`the wrong language: ${english}`);
    }
  }
  return faults;
}

for (const { path, tree } of pages) {
  test(`${path}: every text stands there in both languages`, () => {
    assert.deepEqual(faultsOf(tree), []);
    const [title] = findAll(tree, (e) => e.tag === 'title');
    assert.ok(HINDI.test(textOf(title)) && /^[ -~×–‘’]+$/.test(title.attrs['data-en']), 'the title');
    const { content } = findAll(tree, (e) => e.attrs.name === 'description')[0].attrs;
    assert.match(content, /[\u0900-\u097F].* · [A-Z][a-z]/, 'the description says it in Hindi, then in English');
  });
}

test('the 404 page says it in both languages at once', () => {
  const { tree } = allPages().find((page) => page.path === '404.html');
  const texts = findAll(tree, (e) => ['p', 'a', 'h1'].includes(e.tag)).map((e) => [e.attrs.lang ?? 'hi', tidy(textOf(e))]);
  assert.equal(texts.filter(([lang]) => lang === 'hi').length, texts.filter(([lang]) => lang === 'en').length);
  for (const [lang, text] of texts) assert.equal(HINDI.test(text), lang === 'hi', text);
});

test('the checker of the pairs notices each kind of fault', () => {
  const faults = (html) => faultsOf(parse(html)).map((text) => text.split(':')[0]);
  const good = '<p><span class="hi">ढाल <b data-n="a">3</b></span><span class="en">slope <b data-n="a">3</b></span></p>';
  assert.deepEqual(faults(good), []);
  assert.deepEqual(faults('<p><span class="hi">ढाल</span></p>'), ['no partner']);
  assert.deepEqual(faults('<p><span class="hi">ढाल</span><span class="en">ढाल</span></p>'), ['the wrong language']);
  assert.deepEqual(faults('<p><span class="hi">ढाल</span><span class="en">slope <i lang="hi">ढाल</i></span></p>'), []);
  assert.deepEqual(faults(good.replace('data-n="a">3</b></span></p>', 'data-n="b">3</b></span></p>')), ['other numbers or marks']);
  assert.deepEqual(faults('<p>ढाल</p>'), ['Hindi without English']);
  assert.deepEqual(faults('<p>slope</p>'), ['English without Hindi']);
  assert.deepEqual(faults('<p aria-label="ढाल"></p>'), ['aria-label in one language only']);
  assert.deepEqual(faults('<p aria-label="ढाल" data-en-aria-label="slope"></p>'), []);
});

test('a page in one language leaves the other one out', () => {
  const tree = parse('<title data-en="slope">ढाल</title><p data-read="क" data-en-read="a" aria-label="ख" data-en-aria-label="b"><i class="hi">ढाल</i><i class="en">slope</i> 3</p>');
  const look = (language) => { const [title, p] = inOneLanguage(tree, language).children; return [textOf(title), textOf(p), p.attrs['data-read'], p.attrs['aria-label']]; };
  assert.deepEqual(look('hi'), ['ढाल', 'ढाल 3', 'क', 'ख']);
  assert.deepEqual(look('en'), ['slope', 'slope 3', 'a', 'b']);
});

test('in the scripts every Hindi text has its English partner', () => {
  // Names that are Hindi in both languages, or that belong to a pair of their own (see the next test).
  const SINGLE = /\b(hindi|term|englishDev|heard)\??:\s*$|\[\s*$|,\s*$/;
  for (const path of scriptsWithTexts()) {
    const code = read(path);
    const isData = path.startsWith('assets/data/');
    for (const { before, text } of stringsIn(code)) {
      if (!HINDI.test(text)) continue;
      if (isData && /\ben:\s*$/.test(before)) continue; // it names a Hindi word, see the next test
      const isButton = /otherLanguage: \{ hi: 'English', en:\s*$/.test(before); // the button names the language that it brings
      assert.ok(/\bhi:\s*$/.test(before) || isButton || (isData && SINGLE.test(before)), `${path}: «${text}» is not the hi: of a pair`);
    }
    if (path !== 'assets/js/ui/video.js') assert.doesNotMatch(code, /\ben: ''/, `${path}: an empty English text`);
    const count = (name) => [...code.replace(/^\s*\/\/.*$/gm, '').matchAll(new RegExp(`\\b${name}: ['\`]`, 'g'))].length;
    assert.equal(count('hi'), count('en'), `${path}: hi: and en: do not match`);
  }
});

test('the words, the lessons, the glossary and the videos are there in both languages', () => {
  const isPair = (value, what, { hindiWords = false } = {}) => { // hindiWords: the English may name a Hindi word
    assert.ok(value && HINDI.test(value.hi) && value.en && (hindiWords || !HINDI.test(value.en)), `${what}: ${JSON.stringify(value)}`);
  };
  const { otherLanguage, ...others } = words.WORDS;
  assert.deepEqual(otherLanguage, { hi: 'English', en: 'हिंदी' });
  for (const [name, value] of Object.entries({ ...others, ...words.PIECES })) isPair(value, name);
  for (const value of [words.stepCount(2, 5), words.taskName(1, 3), words.taskDone(1), words.lessonsDone(1, 36),
    words.stoppedAt('2.1', 'sutra'), words.repeatQuiz('1.2'), words.aboutMinutes(600)]) isPair(value, 'a sentence');
  for (const part of PARTS) { isPair(part.name, 'part'); if (part.note) isPair(part.note, 'note', { hindiWords: true }); }
  for (const lesson of LESSONS) { isPair(lesson.title, lesson.id); isPair(lesson.plain, lesson.id); }
  for (const page of PAGES) isPair(page.title, page.id);
  for (const term of glossary.TERMS) { isPair(term.gloss, term.key); if (term.note) isPair(term.note, 'note', { hindiWords: true }); }
  for (const row of [...glossary.SYMBOLS, ...glossary.FORMULAS]) { isPair(row.say, row.tex); isPair(row.meaning, row.tex); }
  for (const video of VIDEOS) isPair(video.lookFor, video.id, { hindiWords: true });
});
