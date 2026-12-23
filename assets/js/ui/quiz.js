// The questions of «जाँच». Each option is a button, and each has its own explanation under it.
// The right one is marked in the page with data-right. Any number of tries is fine.
import { announce, makeStatus } from './html.js';
import { mark } from './progress.js';
import { WORDS } from './words.js';

// Brings every <div data-question> inside `section` to life.
export function initQuiz(section, { lessonId = null } = {}) {
  [...section.querySelectorAll('[data-question]')].forEach((question, number) => {
    const options = [...question.querySelectorAll('.option')];
    for (const option of options) {
      const why = option.nextElementSibling;
      const right = 'right' in option.dataset;
      why.prepend(makeStatus(right ? 'right' : 'not-yet', right ? WORDS.right : WORDS.notYet));
      option.setAttribute('aria-pressed', 'false');
      option.addEventListener('click', () => {
        for (const other of options) other.setAttribute('aria-pressed', String(other === option));
        announce(why.textContent);
        if (right && lessonId) mark(lessonId, 'quiz', number);
      });
    }
  });
}
