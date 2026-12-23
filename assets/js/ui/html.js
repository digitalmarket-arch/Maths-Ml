// Small helpers for making parts of a page.
import { icon } from './svg.js';

// Makes one element with its class and contents: make('p', 'note', 'text or other elements', …).
export function make(tag, name = '', ...children) {
  const element = document.createElement(tag);
  if (name) element.className = name;
  element.append(...children);
  return element;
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
}

// Reads something aloud for people who use a screen reader: a text, or an element of the page without its hidden parts.
export function announce(what) {
  prepareVoice();
  waiting.push(typeof what === 'string' ? what : what.innerText);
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
