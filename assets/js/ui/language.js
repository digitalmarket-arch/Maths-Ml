// The reader's language: Hindi or English. Every text stands in the page in both languages, as
// <span class="hi">…</span><span class="en">…</span>, and the style sheet hides the one that <html lang> does
// not name. This file keeps the choice, and changes what a style sheet cannot reach: attributes, the title of
// the page, and (through onLanguage) the words inside pictures.

// Attributes that a reader sees or hears. In a page the English stands beside them: data-en-aria-label="…"
const SPOKEN = ['aria-label', 'placeholder', 'title'];

const listeners = [];

// The language of the page now: 'hi' or 'en'.
export function language() {
  return document.documentElement.lang === 'en' ? 'en' : 'hi';
}

// One text out of a pair { hi, en }, for places that hold only one: pictures, attributes, the voice of a screen
// reader. A text that is the same in both languages stays as it is.
export function inLanguage(words) {
  return words?.hi === undefined ? words : words[language()];
}

// Makes a pair with one rule: pair((l) => `${WORDS.part[l]} 2`) → { hi: 'भाग 2', en: 'Part 2' }
export function pair(rule) {
  return { hi: rule('hi'), en: rule('en') };
}

// Gives an element an attribute in both languages.
export function setInBoth(element, name, words) {
  element.setAttribute(name, inLanguage(words));
  if (words.hi === undefined) return;
  element.setAttribute(`data-hi-${name}`, words.hi);
  element.setAttribute(`data-en-${name}`, words.en);
}

// Runs `listener` each time the reader changes the language.
export function onLanguage(listener) {
  listeners.push(listener);
}

// Puts the attributes and the title of the page into the language of the page.
function changeAttributes() {
  for (const name of SPOKEN) {
    for (const element of document.querySelectorAll(`[data-en-${name}]`)) {
      const hi = element.getAttribute(`data-hi-${name}`) ?? element.getAttribute(name);
      setInBoth(element, name, { hi, en: element.getAttribute(`data-en-${name}`) });
    }
  }
  const title = document.querySelector('title');
  title.dataset.hi ??= title.textContent;
  title.textContent = title.dataset[language()];
}

// Shows the page in one language: 'hi' or 'en'.
export function setLanguage(next) {
  document.documentElement.lang = next;
  changeAttributes();
  for (const listener of listeners) listener();
}
