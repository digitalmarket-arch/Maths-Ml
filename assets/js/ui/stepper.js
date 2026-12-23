// The step-by-step player of «क्या हुआ». Its texts stand in the page: <ol class="step-texts"><li>…
// The data of each step stands in lesson.js; a step may
//   state     put the experiment into this state
//   pick      choose one of its lines <p data-when="…">: pick() gives the key
//   ask       { answer, places }: first ask for a number, then show the line (right or wrong)
import { sameAnswer } from '../maths/numbers.js';
import { makeNumberField } from './field.js';
import { announce, make, makeButton, makeStatus } from './html.js';
import { WORDS, stepCount } from './words.js';

// Brings the steps inside `element` to life. onStep hears each step when the reader opens it.
export function makeStepper(element, { steps = [], onStep = () => {} } = {}) {
  const list = element.querySelector('.step-texts');
  const texts = [...list.children];
  let at = 0;

  const back = makeButton('button', WORDS.back, () => go(at - 1));
  const next = makeButton('button primary', WORDS.nextStep, () => go(at + 1));
  const count = make('span', 'step-count');
  const row = make('div', 'row step-row', back, count, next);
  const start = makeButton('button primary', WORDS.start, () => {
    start.remove();
    row.hidden = false;
    list.hidden = false;
    go(0);
    next.focus({ preventScroll: true });
  });
  row.hidden = true;
  list.hidden = true;
  list.before(start, row);
  texts.forEach((text, i) => { if (steps[i]?.ask) prepareQuestion(text, steps[i].ask); });

  // Shows step i and tells the experiment about it.
  function go(i) {
    if (i < 0 || i >= texts.length) return;
    at = i;
    const step = steps[i] ?? {};
    texts.forEach((text, j) => text.classList.toggle('is-now', j === i));
    const key = step.pick?.();
    for (const line of texts[i].querySelectorAll('[data-when]')) line.hidden = line.dataset.when !== String(key);
    count.textContent = stepCount(i + 1, texts.length);
    back.setAttribute('aria-disabled', String(i === 0));
    next.setAttribute('aria-disabled', String(i === texts.length - 1));
    onStep(step, i);
    announce(`${count.textContent}: ${readable(texts[i])}`);
  }

  return { go, get at() { return at; } };
}

// The text of a step without its hidden lines.
function readable(text) {
  return [...text.children].filter((part) => !part.hidden).map((part) => part.textContent).join(' ') || text.textContent;
}

// A step that asks first: its line .after-answer opens when a number was given.
function prepareQuestion(text, { answer, places = 2 }) {
  const line = text.querySelector('.after-answer');
  const place = make('div');
  line.hidden = true;
  line.before(place);
  makeNumberField(place, {
    onAnswer(value) {
      const right = sameAnswer(value, answer, places);
      line.querySelector('.status')?.remove();
      line.prepend(makeStatus(right ? 'right' : 'not-yet', right ? WORDS.right : WORDS.notYet));
      line.hidden = false;
      announce(line.textContent);
    },
  });
}
