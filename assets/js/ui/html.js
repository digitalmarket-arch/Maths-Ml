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

let voice = null;

// Reads a new line of feedback aloud for people who use a screen reader.
export function announce(text) {
  if (!voice) {
    voice = make('p', 'only-read');
    voice.setAttribute('aria-live', 'polite');
    document.body.append(voice);
  }
  voice.textContent = '';
  setTimeout(() => { voice.textContent = text.replace(/\s+/g, ' ').trim(); }, 60); // a short gap, so that it is heard as new
}
