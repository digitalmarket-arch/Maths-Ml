// The glossary pop-up: a tap on <span data-term="derivative"> shows the word's plain meaning.
import { termByKey } from '../../data/glossary.js';
import { make, makeButton } from './html.js';
import { language, onLanguage } from './language.js';
import { pageAddress } from './link.js';
import { WORDS } from './words.js';

let box = null; // the open pop-up
let opener = null; // the word it belongs to

// Closes the pop-up. With `goBack` the keyboard returns to the word.
function close(goBack = false) {
  if (!box) return;
  box.remove();
  opener.setAttribute('aria-expanded', 'false');
  if (goBack) opener.focus();
  box = null;
  opener = null;
}

// Puts the pop-up under its word, or above it when there is no room below.
function place() {
  const word = opener.getBoundingClientRect();
  const width = document.documentElement.clientWidth;
  const left = Math.max(8, Math.min(word.left, width - box.offsetWidth - 8));
  const below = word.bottom + 8;
  const fits = below + box.offsetHeight < innerHeight;
  const top = fits ? below : Math.max(8, word.top - box.offsetHeight - 8);
  box.style.left = `${left + scrollX}px`;
  box.style.top = `${top + scrollY}px`;
}

// The name of a word in one language, marked for screen readers.
function nameIn(term, lang) {
  const name = make('span', '', lang === 'en' ? term.english : term.hindi);
  name.lang = lang;
  return name;
}

// Opens the pop-up of one word: its name in the reader's language, the same word in the other one, its meaning.
function open(word) {
  const term = termByKey(word.dataset.term);
  const [name, other] = language() === 'en' ? [nameIn(term, 'en'), nameIn(term, 'hi')] : [nameIn(term, 'hi'), nameIn(term, 'en')];
  other.className = 'term-other';

  box = make('div', 'term-box', make('p', 'term-name', name, ' ', other), make('p', 'term-gloss', term.gloss));
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', name.textContent);
  // Which other Hindi words a video may say helps only someone who learns in Hindi.
  if (term.heard) box.append(make('p', 'term-heard hi', `${WORDS.alsoHeard.hi}: ${term.heard}`));

  const link = make('a', 'text-link', WORDS.glossary);
  link.href = pageAddress('glossary', term.key);
  box.append(make('p', 'term-row', link, makeButton('button', WORDS.close, () => close(true))));

  opener = word;
  word.setAttribute('aria-expanded', 'true');
  (word.closest('p, li, table, dl, ol, ul') ?? word).after(box); // so that Tab goes from the word into the pop-up
  place();
}

// Makes every marked word inside `root` open its pop-up by tap, mouse or keys.
export function initTerms(root = document) {
  for (const word of root.querySelectorAll('[data-term]')) {
    word.tabIndex = 0;
    word.setAttribute('role', 'button');
    word.setAttribute('aria-expanded', 'false');
    const toggle = () => {
      const again = opener === word;
      close();
      if (!again) open(word);
    };
    word.addEventListener('click', toggle);
    word.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      toggle();
    });
  }
}

// Escape, a tap outside or another language closes the pop-up.
export function closeTermsFromOutside() {
  onLanguage(() => close());
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(true); });
  document.addEventListener('pointerdown', (event) => {
    if (box && !box.contains(event.target) && !opener.contains(event.target)) close();
  });
  let width = innerWidth;
  addEventListener('resize', () => { // a phone also changes the height when its address bar comes or goes
    if (innerWidth !== width) close();
    else if (box) place();
    width = innerWidth;
  });
}
