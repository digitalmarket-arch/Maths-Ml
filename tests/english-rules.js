// The rules for the English texts (plan/glossary.md, part F) as small functions. tests/english.test.js runs them.

// Words that the English texts leave out: [a pattern, the reason].
const AVOID = [
  [/\b(?:easy|easily|simple|simply|obvious|obviously|trivial|just|of course|clearly)\b/i, 'tells the reader how easy it should be'],
  [/\b(?:great|well done|awesome|excellent|perfect|congratulations)\b/i, 'praise'],
  [/\b(?:math|(?:color|center|meter|kilometer|behavior|neighbor|gray|modeling|analyze)s?)\b/i, 'American spelling'],
  [/\b\w+(?:n['’]t|['’](?:ll|re|ve|d|m))\b|\b(?:it|that|there|what|here|let)['’]s\b/i, 'a short form such as «don’t»'],
  [/\bclick/i, 'a phone has no mouse: say press or touch'],
  [/\b(?:gradient of the line|steepness|incline)\b/i, 'the word is slope'],
  [/\b(?:utilize|leverage|in order to|prior to|obtain|via|e\.g\.|i\.e\.|etc)\b/i, 'a plainer word exists'],
];

// Faults in the words and marks of an English text.
export function englishProblems(text) {
  const problems = [];
  const look = (pattern, name) => { const m = text.match(pattern); if (m) problems.push(`${name}: ${m[0].trim()}`); };
  for (const [pattern, reason] of AVOID) look(pattern, reason);
  look(/[\u0900-\u097F]+/, 'Hindi without lang="hi"');
  look(/.{0,12}!/, 'exclamation mark');
  look(/.{0,12};/, 'semicolon');
  look(/(?:^|[\s(=:÷×])-\s?\d+/, 'hyphen used as a minus sign');
  look(/\s[–—]\s/, 'a dash: make two sentences or use a colon');
  look(/\b\d{1,3},\d{3},\d{3}\b/, 'not the Indian grouping');
  return problems;
}

// The sentences of an English text that have more than 18 words.
export function longEnglish(text) {
  return text.split(/[.?:](?:\s|$)/).map((s) => s.trim())
    .filter((s) => s.split(/\s+/).filter((word) => /[0-9A-Za-z]/.test(word)).length > 18);
}
