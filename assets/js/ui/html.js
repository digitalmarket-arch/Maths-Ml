// Small helpers for making parts of a page.
import { inLanguage, onLanguage } from './language.js';
import { icon } from './svg.js';

// Makes one element with its class and contents: make('p', 'note', 'text or other elements', …).
// A content may also be a pair { hi, en }: then both texts go in, and the page shows the reader's one.
export function make(tag, name = '', ...children) {
  const element = document.createElement(tag);
  if (name) element.className = name;
  element.append(...children.flatMap((child) => (child?.hi === undefined ? child : both(child))));
  return element;
}

// A text in both languages, as two elements. Each half is a text, or a list of texts and elements.
export function both(words) {
  const english = [words.en].flat().flatMap((part) => (typeof part === 'string' ? markHindi(part) : part));
  return [make('span', 'hi', ...[words.hi].flat()), make('span', 'en', ...english)];
}

// Cuts an English text at its Hindi words and marks them, so that a screen reader says them in Hindi.
function markHindi(text) {
  return text.split(/([\u0900-\u097F]+(?: [\u0900-\u097F]+)*)/).filter(Boolean).map((part) => {
    if (!/[\u0900-\u097F]/.test(part)) return part;
    const word = make('span', '', part);
    word.lang = 'hi';
    return word;
  });
}

// Makes a button with a text and, if wanted, a small picture in front of it.
export function makeButton(name, text, onPress, iconName = '') {
  const button = make('button', name, ...(iconName ? [icon(iconName)] : []), make('span', '', text));
  button.type = 'button';
  button.addEventListener('click', onPress);
  return button;
}

// Makes a status chip: 'right', 'not-yet' or 'hint'. It always has a sign and a word.
export function makeStatus(kind, text) {
  const signs = { right: icon('tick'), 'not-yet': icon('again'), hint: '?' };
  return make('span', `status ${kind}`, signs[kind], make('span', '', text));
}

let voice = null; // the hidden line that screen readers listen to
let waiting = []; // messages that are not spoken yet

// Puts the hidden line into the page. It must be there before the first message, or that one may not be heard.
export function prepareVoice() {
  if (voice) return;
  voice = make('p', 'only-read');
  voice.setAttribute('aria-live', 'polite');
  document.body.append(voice);
  onLanguage(() => { voice.textContent = ''; });
}

// Reads something aloud for people who use a screen reader: a text, a pair { hi, en }, or an element of the page
// (then without its hidden parts).
export function announce(what) {
  prepareVoice();
  waiting.push(what.innerText ?? inLanguage(what));
  if (waiting.length > 1) return; // both are spoken together
  voice.textContent = '';
  setTimeout(() => { // a short gap, so that the message is heard as new
    voice.textContent = waiting.join(' ').replace(/\s+/g, ' ').trim();
    waiting = [];
  }, 60);
}

// Moves the focus to a line of text, for a reader who works with keys and whose button has just gone.
export function focusLine(line) {
  line.tabIndex = -1;
  line.focus({ preventScroll: true });
}
