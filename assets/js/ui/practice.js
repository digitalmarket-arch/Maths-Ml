// Practice by hand: a worked example that opens line by line, then a question to solve on paper.
//
// lesson.js gives PRACTICE.make(seed) → { given, parts }
//   given    the numbers of the question; they fill every <span data-q="name">
//   parts    { a: { answer, places, options, mistakes: [{ value, reply }] }, … }, one for each <div data-part="a">
//            with `options` the part shows buttons, without them a field for a typed number
import { formatShort, sameAnswer } from '../maths/numbers.js';
import { makeNumberField } from './field.js';
import { announce, focusLine, make, makeButton, makeStatus } from './html.js';
import { mark } from './progress.js';
import { WORDS } from './words.js';

// Judges an answer: 'right', the name of a known mistake, or 'other'.
export function judge({ answer, places = 2, mistakes = [] }, value) {
  const exact = Number.isFinite(value) && Math.abs(value - answer) < 0.5 * 10 ** -places * 1e-6;
  if (exact) return 'right';
  const mistake = mistakes.find((m) => sameAnswer(value, m.value, places));
  if (mistake) return mistake.reply;
  return sameAnswer(value, answer, places) ? 'right' : 'other';
}

// How a number of the question is written.
export function writeGiven(value) {
  return typeof value === 'number' ? formatShort(value, 4) : value;
}

// The worked example: each press of «अगली पंक्ति दिखाइए» opens one more line.
function initExample(example) {
  const lines = [...example.querySelectorAll('.example-lines > li')];
  let open = 1;
  const next = makeButton('button', WORDS.nextLine, () => {
    const line = lines[open];
    open += 1;
    show();
    if (next.hidden) focusLine(line);
    else announce(line);
  });
  function show() {
    lines.forEach((line, i) => { line.hidden = i >= open; });
    next.hidden = open >= lines.length;
  }
  example.append(next);
  show();
}

// One part of the question: a field or buttons, and the reply under it.
function initPart(box, onJudged) {
  const replies = [...box.querySelectorAll('[data-reply]')];
  const result = make('p', 'reply');
  const input = make('div');
  let part = null;
  let field = null;

  function answer(value) {
    const verdict = judge(part, value);
    const right = verdict === 'right';
    const line = replies.find((r) => r.dataset.reply === verdict) ?? replies.find((r) => r.dataset.reply === 'other');
    result.replaceChildren(makeStatus(right ? 'right' : 'not-yet', right ? WORDS.right : WORDS.notYet));
    if (!right && line) result.append(...line.cloneNode(true).childNodes);
    result.hidden = false;
    announce(result);
    onJudged(right);
  }

  for (const reply of replies) reply.hidden = true;
  box.append(input, result);

  return {
    // Shows a new question.
    set(next) {
      part = next;
      result.hidden = true;
      if (!part.options) {
        field ??= makeNumberField(input, { onAnswer: answer });
        field.clear();
        return;
      }
      input.className = 'row';
      input.replaceChildren(...part.options.map((value) => makeButton('button', writeGiven(value), () => answer(value))));
    },
  };
}

// Brings the piece «हाथ से» to life. `section` holds .example and .practice.
export function initPractice(section, { lessonId = null, make: makeQuestion, seed = 1 }) {
  const example = section.querySelector('.example');
  if (example) initExample(example);

  const box = section.querySelector('.practice');
  const hint = box.querySelector('.hint-line');
  const solution = box.querySelector('.solution');
  const names = [...box.querySelectorAll('[data-part]')].map((element) => element.dataset.part);
  let number = seed;
  let solved = new Set();

  const parts = names.map((name) => initPart(box.querySelector(`[data-part="${name}"]`), (right) => {
    if (!right) return;
    solved.add(name);
    if (solved.size < names.length) return;
    solution.hidden = false;
    if (lessonId) mark(lessonId, 'hand', 'done');
  }));

  const showSolution = makeButton('button', WORDS.showSolution, () => {
    solution.hidden = false;
    announce(solution);
    if (lessonId && solved.size < names.length) mark(lessonId, 'hand', 'seen');
  });
  const showHint = makeButton('button', WORDS.hint, () => {
    hint.classList.add('is-open');
    announce(hint);
    showSolution.hidden = false;
  });
  const another = makeButton('button', WORDS.oneMore, () => {
    number += 1;
    ask();
  }, 'again');

  // Shows question number `number`.
  function ask() {
    const question = makeQuestion(number);
    for (const place of box.querySelectorAll('[data-q]')) place.textContent = writeGiven(question.given[place.dataset.q]);
    names.forEach((name, i) => parts[i].set(question.parts[name]));
    solved = new Set();
    solution.hidden = true;
    showSolution.hidden = true;
    hint.classList.remove('is-open');
  }

  hint.before(make('div', 'row', showHint, showSolution, another));
  ask();
}
