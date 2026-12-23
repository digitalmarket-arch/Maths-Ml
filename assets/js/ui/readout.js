// The live numbers above a picture: every <span data-live="key"> gets the text of its key.
import { make } from './html.js';
import { onLanguage } from './language.js';

const QUIET = 1000; // a screen reader hears the numbers at most once in this many milliseconds

// Gives a function show({ key: text }) for the live numbers inside `element`.
export function initReadouts(element) {
  const places = [...element.querySelectorAll('[data-live]')];
  const voice = make('p', 'only-read');
  voice.setAttribute('aria-live', 'polite');
  element.after(voice);
  onLanguage(() => { voice.textContent = ''; });
  let timer = 0;
  let first = true;

  return function show(texts) {
    for (const place of places) place.textContent = texts[place.dataset.live];
    if (first) { // the numbers of the start are read with the page
      first = false;
      return;
    }
    if (timer) return;
    timer = setTimeout(() => {
      timer = 0;
      voice.textContent = [...element.children].map((line) => line.innerText.trim()).join(', ');
    }, QUIET);
  };
}
