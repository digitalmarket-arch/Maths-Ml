// Searching the glossary, and putting its words in dictionary order. Nothing here touches the page.

// A text in its plainest spelling, so that a small difference does not hide a word:
// ग्राफ़ = ग्राफ, जाँच = जांच, बिन्दु = बिंदु, Slope = slope.
export function plain(text) {
  return text.normalize('NFD').toLowerCase()
    .replace(/[\u093C\u200C\u200D]/g, '') // the dot under a letter, and signs that nobody sees
    .replace(/\u0901/g, '\u0902') // ँ becomes ं
    .replace(/[ङञणनम]\u094D(?=[क-म])/g, '\u0902') // so does a half ङ, ञ, ण, न or म before one of क … म
    .replace(/\s+/g, ' ').trim();
}

// True when one of the texts holds what the reader typed.
export function fits(typed, texts) {
  return texts.some((text) => plain(text).includes(plain(typed)));
}

// The words in dictionary order, in groups by their first letter: [['अ', [term, …]], ['आ', [term, …]], …]
// language 'hi' uses the Hindi names, 'en' the English ones: [['A', [term, …]], …]
export function byLetter(terms, language) {
  const nameOf = (term) => (language === 'en' ? term.english : term.hindi);
  const order = new Intl.Collator(language);
  const groups = new Map();
  for (const term of [...terms].sort((a, b) => order.compare(nameOf(a), nameOf(b)))) {
    const letter = plain(nameOf(term))[0].toUpperCase();
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter).push(term);
  }
  return [...groups];
}
