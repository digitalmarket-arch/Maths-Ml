// The guess at the start of a lesson. After the tap the question shrinks to one line,
// and nothing is said about right or wrong: the lesson answers later.
import { announce, make, makeButton } from './html.js';
import { load, mark } from './progress.js';
import { WORDS } from './words.js';

// Brings the guess buttons <button value="6"> inside `section` to life.
// Gives a function that tells the current guess, or null.
export function initGuess(section, { lessonId = null } = {}) {
  const question = section.querySelector('.guess-question');
  const buttons = [...question.querySelectorAll('.guess-buttons button')];
  let guess = lessonId ? load().lessons[lessonId]?.guess ?? null : null;

  const shown = make('strong');
  const line = make('p', 'row guess-line', make('span', '', WORDS.yourGuess, ': ', shown), makeButton('button', WORDS.open, () => {
    line.hidden = true;
    question.hidden = false;
    buttons[0].focus();
  }));
  section.append(line);

  // Shows the question, or only the line with the guess.
  function show() {
    const chosen = buttons.find((button) => button.value === guess);
    question.hidden = Boolean(chosen);
    line.hidden = !chosen;
    if (chosen) shown.replaceChildren(...chosen.cloneNode(true).childNodes);
  }
  for (const button of buttons) {
    button.addEventListener('click', () => {
      guess = button.value;
      if (lessonId) mark(lessonId, 'guess', guess);
      show();
      announce(line.firstChild);
      line.querySelector('button').focus({ preventScroll: true });
    });
  }
  show();
  return () => guess;
}
