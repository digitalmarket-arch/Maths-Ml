// The page «शब्दावली और प्रतीक», "Glossary and symbols": every word, symbol and formula that the site uses so far.
// They all come from assets/data/glossary.js. To add a word, add it there.
import { FORMULAS, SYMBOLS, TERMS } from '../../assets/data/glossary.js';
import { lessonById } from '../../assets/data/lessons.js';
import { initFormulas } from '../../assets/js/ui/formula.js';
import { both, make } from '../../assets/js/ui/html.js';
import { language, onLanguage, pair } from '../../assets/js/ui/language.js';
import { lessonAddress, siteAddress } from '../../assets/js/ui/link.js';
import { initPage } from '../../assets/js/ui/page.js';
import { WORDS } from '../../assets/js/ui/words.js';
import { byLetter, fits } from './search.js';

const find = (selector) => document.querySelector(selector);

/* ---------- the rows ---------- */

const rows = []; // every row of the page, with the texts in which the search looks

// Makes one row and remembers it for the search.
function makeRow(name, texts, ...children) {
  const element = make('li', name, ...children);
  rows.push({ name, texts, element });
  return element;
}

// Where a word is introduced: «परिचय: पाठ 2.1». It is a link when that page is built.
function introducedIn(first) {
  const isHome = first === 'home';
  const lesson = isHome ? null : lessonById(first.replace('.', '-'));
  const isLink = isHome || lesson.built;
  const place = make(isLink ? 'a' : 'span', '', isHome ? WORDS.home : pair((l) => `${WORDS.lesson[l]} ${first}`));
  if (isLink) place.href = isHome ? siteAddress('index.html') : lessonAddress(lesson.id);
  return make('p', 'small', { hi: 'परिचय', en: 'Introduced' }, ': ', place);
}

// A formula or a symbol, for KaTeX to draw.
function makeFormula(tag, { tex, say }) {
  const box = make(tag, 'formula');
  Object.assign(box.dataset, { tex: tex.hi ?? tex, read: say.hi, enRead: say.en });
  if (tex.en) box.dataset.enTex = tex.en;
  return box;
}

// A word: its name in the reader's language, the same word in the other one, and its meaning.
function wordRow({ key, hindi, english, heard, gloss, note, first }) {
  const inEnglish = make('span', '', english);
  inEnglish.lang = 'en';
  const name = make('div', 'word-name', make('strong', '', { hi: hindi, en: english }), ' ', make('span', '', { hi: inEnglish, en: hindi }));
  if (heard) name.append(make('p', 'small hi', `${WORDS.alsoHeard.hi}: ${heard}`)); // helps only who learns in Hindi
  const text = make('div', '', make('p', '', gloss));
  if (note) text.append(make('p', 'root-word small', WORDS.rootOfWord, ': ', note));
  text.append(introducedIn(first));
  const row = makeRow('word', [hindi, english, heard], name, text);
  row.id = key;
  return row;
}

function signRow(sign) {
  const { plain, say, meaning, first } = sign;
  return makeRow('sign', [say.hi, say.en, meaning.hi, meaning.en, plain ?? sign.tex],
    make('div', 'sign-itself', plain ?? makeFormula('span', sign)),
    make('div', '', make('p', '', make('strong', '', say)), make('p', '', meaning), introducedIn(first)));
}

function formulaRow(formula) {
  const { say, meaning, first } = formula;
  return makeRow('whole-formula', [say.hi, say.en, meaning.hi, meaning.en],
    makeFormula('div', formula),
    make('p', '', make('strong', '', WORDS.read, ': '), say),
    make('p', '', meaning),
    introducedIn(first));
}

const wordRows = new Map(TERMS.map((term) => [term, wordRow(term)]));

// Puts the words into the dictionary order of the reader's language. The rows stay the same, only their places change.
function sortWords() {
  find('.words').replaceChildren(...byLetter(TERMS, language()).map(([letter, terms]) => (
    make('div', 'letter', make('h3', '', letter), make('ul', '', ...terms.map((term) => wordRows.get(term)))))));
}

sortWords();
find('.signs').append(...SYMBOLS.map(signRow));
find('.whole-formulas').append(...FORMULAS.map(formulaRow));

/* ---------- the search ---------- */

const field = find('#khoj');
const isTouch = matchMedia('(pointer: coarse)').matches;

// Shows only the rows that fit what the reader typed, and says how many there are.
function search() {
  const count = { word: 0, sign: 0, 'whole-formula': 0 };
  for (const { name, texts, element } of rows) {
    element.hidden = !fits(field.value, texts);
    if (!element.hidden) count[name] += 1;
  }
  for (const group of document.querySelectorAll('.letter, .whole, .glossary > section')) {
    group.hidden = !group.querySelector('li:not([hidden])'); // no heading without a row
  }
  const all = count.word + count.sign + count['whole-formula'];
  find('.found').replaceChildren(...both(all ? {
    hi: `शब्द: ${count.word} · प्रतीक: ${count.sign} · सूत्र: ${count['whole-formula']}`,
    en: `Words: ${count.word} · Symbols: ${count.sign} · Formulas: ${count['whole-formula']}`,
  } : {
    hi: 'यह अभी सूची में नहीं है। शब्द का केवल एक भाग लिखकर देखिए।',
    en: 'This is not in the list yet. Try typing only a part of the word.',
  }));
}

// The search field goes to the top of the screen, with the first row that fits right under it: for a reader
// who was far down the page, and on every phone, because its keyboard covers half of the screen.
field.addEventListener('input', () => {
  search();
  const above = find('.intro').getBoundingClientRect().bottom;
  if (above < 0 || isTouch) scrollBy(0, above);
});
field.addEventListener('keydown', (event) => { if (event.key === 'Enter' && isTouch) field.blur(); }); // closes a phone's keyboard

// A pop-up in a lesson leads to one word, such as #slope: the page shows that word and marks it.
function showWanted() {
  find('.is-wanted')?.classList.remove('is-wanted');
  const place = document.getElementById(location.hash.slice(1));
  if (!place) return;
  if (place.matches('.word')) place.classList.add('is-wanted');
  place.scrollIntoView();
}

search();
initPage();
initFormulas();
showWanted();
addEventListener('hashchange', showWanted);
onLanguage(() => {
  sortWords();
  search();
  find('.is-wanted')?.scrollIntoView();
});
