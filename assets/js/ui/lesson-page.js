// Starts everything on a lesson page except its experiment, which lives in the lesson's own lab.js.
import { initFormulas } from './formula.js';
import { initGuess } from './guess.js';
import { drawModelMap } from './modelmap.js';
import { initPage } from './page.js';
import { initPractice } from './practice.js';
import { initQuiz } from './quiz.js';
import { initVideos } from './video.js';

// lessonId '2-1', numbers: N() of the lesson, practice: PRACTICE.make of the lesson.
// Gives { guess }: a function that tells the reader's guess.
export function initLessonPage({ lessonId, numbers, practice }) {
  const map = document.querySelector('[data-lit]');
  drawModelMap(map, { lit: map.dataset.lit });
  initVideos();
  initPage({ lessonId, numbers });
  initFormulas();
  initPractice(document.getElementById('haath-se'), { lessonId, make: practice });
  initQuiz(document.getElementById('jaanch'), { lessonId });
  keepClearOfDock();
  return { guess: initGuess(document.getElementById('prashna'), { lessonId }) };
}

// Tells the style sheet how high the dock is, so that nothing scrolls to a place behind it.
export function keepClearOfDock() {
  const dock = document.querySelector('.dock');
  const measure = () => document.documentElement.style.setProperty('--dock-height', `${dock.offsetHeight}px`);
  new ResizeObserver(measure).observe(dock);
  measure();
}
