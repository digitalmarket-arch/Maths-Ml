// The task list of an experiment. The page notices each task from the state of the picture,
// so the reader never has to press "I did it". The experiment itself is never locked.
import { announce, focusLine, make, makeButton } from './html.js';
import { lessMotion, ticker } from './motion.js';
import { load, mark } from './progress.js';
import { icon } from './svg.js';
import { WORDS, taskDone, taskName } from './words.js';

const PLAY_PAUSE = 900; // milliseconds between two states when «दिखाइए» shows a task

// Watches the tasks and knows nothing about the page. Each task is { done: (state, d, memo) => true or false }.
// Each task has its own memo, an object in which it may remember something, such as a prediction.
// done() may be asked twice about the same state, so it must not count how often it is asked.
// inOrder: a task is watched only when all tasks before it are finished.
export function watchTasks(tasks, { finished = [], inOrder = true } = {}) {
  const done = tasks.map((_, i) => Boolean(finished[i]));
  const memos = tasks.map(() => ({}));

  // Gives the number of the task that this state finishes, or -1.
  function check(state, d) {
    for (let i = 0; i < tasks.length; i++) {
      if (done[i]) continue;
      if (tasks[i].done(state, d, memos[i])) {
        done[i] = true;
        return i;
      }
      if (inOrder) return -1;
    }
    return -1;
  }
  return { check, memos, finished: done };
}

// Brings the rows <li data-task> inside `element` to life.
//   tasks, witness   from lesson.js; witness[i] lists the states that finish task i
//   apply            puts one of these states into the experiment
//   lessonId         where the ticks are saved (left out: they are not saved)
//   onDone           hears the number of each task that was just finished
export function initTasks(element, { tasks, witness = [], apply, lessonId = null, inOrder = true, onDone = () => {} }) {
  const rows = [...element.querySelectorAll('[data-task]')];
  const saved = lessonId ? load().lessons[lessonId]?.lab : [];
  const watch = watchTasks(tasks, { finished: saved, inOrder });
  let last = null; // the last state that was looked at
  let isQuiet = false; // true while something other than the reader moves the picture

  /* ---------- how a row looks ---------- */

  const signs = rows.map((row, i) => {
    const sign = make('span', 'task-mark');
    row.classList.add('task');
    row.prepend(sign);
    for (const line of row.querySelectorAll('.done-line')) line.prepend(make('strong', '', taskDone(i + 1), ': '));
    return sign;
  });

  function refresh() {
    const hadFocus = rows.findIndex((row) => row.querySelector('.task-help')?.contains(document.activeElement));
    const current = watch.finished.indexOf(false);
    rows.forEach((row, i) => {
      const done = watch.finished[i];
      const now = !done && (i === current || !inOrder);
      row.classList.toggle('is-done', done);
      row.classList.toggle('is-now', now);
      const name = make('span', 'only-read', taskName(i + 1, rows.length), ...(done ? [', ', WORDS.complete] : []));
      signs[i].replaceChildren(name, done ? icon('tick') : picture(i + 1));
      const help = row.querySelector('.task-help');
      if (help) help.hidden = !now;
    });
    // The buttons of a finished task go away. For a reader who works with keys, the focus moves to its line.
    if (hadFocus !== -1 && watch.finished[hadFocus]) focusLine(rows[hadFocus].querySelector('.done-line.is-open'));
  }

  // The number in the ring, for the eyes only.
  function picture(number) {
    const shown = make('span', '', String(number));
    shown.setAttribute('aria-hidden', 'true');
    return shown;
  }

  // Opens the line of a finished task. A row may have several, one for each prediction.
  function openLine(i, key) {
    const lines = [...rows[i].querySelectorAll('.done-line')];
    let line = lines.find((l) => !('when' in l.dataset) || l.dataset.when === String(key));
    if (!line) { // after a reload the page no longer knows the prediction
      line = make('p', 'done-line', taskDone(i + 1));
      rows[i].append(line);
    }
    line.classList.add('is-open');
    return line;
  }

  /* ---------- noticing ---------- */

  function check(state, d) {
    if (isQuiet) return;
    last = [state, d];
    for (let i = watch.check(state, d); i !== -1; i = watch.check(state, d)) { // one state may finish two tasks
      announce(openLine(i, tasks[i].say?.(state, d, watch.memos[i])));
      if (lessonId) mark(lessonId, 'lab', i);
      refresh();
      onDone(i);
    }
  }

  // Runs something that moves the picture without the reader, such as a step of «क्या हुआ»: it ticks no task.
  function quietly(run) {
    isQuiet = true;
    run();
    isQuiet = false;
  }

  /* ---------- predictions, hints, showing ---------- */

  function predict(i, value) {
    watch.memos[i].predicted = value;
    if (last) check(...last); // the picture may already be in the right state
  }

  // Plays the states that finish task i. A touch or a key of the reader stops the show.
  let stopShow = () => {};
  function play(i) {
    stopShow();
    const moves = [...witness[i]];
    function next() {
      const move = moves.shift();
      if (!move) return false;
      if (move.remember) {
        if (watch.memos[i].predicted === undefined) {
          rows[i].classList.add('is-shown'); // hides the words «जैसा आपने चुना था»
          rows[i].querySelector(`[data-predict] input[value="${move.remember.predicted}"]`).checked = true;
          predict(i, move.remember.predicted);
        }
      } else apply(move);
      return moves.length > 0;
    }
    if (lessMotion()) {
      while (next());
      return;
    }
    if (!next()) return;
    const show = ticker(PLAY_PAUSE, next);
    stopShow = () => {
      show.stop();
      for (const event of ['pointerdown', 'keydown']) document.removeEventListener(event, stopShow);
    };
    for (const event of ['pointerdown', 'keydown']) document.addEventListener(event, stopShow);
  }

  rows.forEach((row, i) => {
    for (const input of row.querySelectorAll('[data-predict] input')) {
      input.addEventListener('change', () => predict(i, input.value));
    }
    // When the reader comes back to the page, the browser may bring their choice back: at once or a little later.
    const readBack = () => {
      const kept = row.querySelector('[data-predict] input:checked');
      if (kept) predict(i, kept.value);
    };
    readBack();
    addEventListener('pageshow', readBack);
    const hint = row.querySelector('.hint-line');
    if (hint) {
      const show = makeButton('button', WORDS.show, () => play(i), 'play');
      show.hidden = true;
      const ask = makeButton('button', WORDS.hint, () => {
        const open = hint.classList.toggle('is-open');
        ask.setAttribute('aria-expanded', String(open));
        if (open) announce(hint);
        show.hidden = false;
      });
      ask.setAttribute('aria-expanded', 'false');
      hint.before(make('div', 'row task-help', ask, show));
    }
    if (watch.finished[i]) openLine(i);
  });
  refresh();

  return { check, quietly, isDone: (i) => watch.finished[i] };
}
