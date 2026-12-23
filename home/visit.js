// The home page for a reader who comes back: where they stopped, what to repeat, how much is done, and the progress code.
import { LESSONS, lessonById } from '../assets/data/lessons.js';
import { announce, both, make, makeStatus } from '../assets/js/ui/html.js';
import { lessonAddress } from '../assets/js/ui/link.js';
import { drawMap } from '../assets/js/ui/map.js';
import { addCode, summary, toCode } from '../assets/js/ui/progress.js';
import { PIECES, WORDS, lessonsDone, repeatQuiz, stoppedAt } from '../assets/js/ui/words.js';

// Shows the saved progress everywhere on the page.
function showProgress() {
  const now = summary();
  drawMap(document.querySelector('.map'), now.lessons);
  document.querySelector('.map-count').replaceChildren(...both(lessonsDone(now.done, LESSONS.length)));
  document.querySelector('.code').textContent = toCode();
  document.querySelector('.first-time').hidden = now.last !== null || now.done > 0;

  const links = [];
  if (now.last && PIECES[now.last.piece]) {
    const { lesson, piece } = now.last;
    links.push([stoppedAt(lessonById(lesson).number, piece), lessonAddress(lesson, piece)]);
  }
  if (now.review) links.push([repeatQuiz(lessonById(now.review).number), lessonAddress(now.review, 'jaanch')]);
  document.querySelector('.come-back').replaceChildren(...links.map(([text, address]) => {
    const link = make('a', 'text-link', text);
    link.href = address;
    return make('li', '', link);
  }));
}

// The box «प्रगति कोड»: copy the code of this device, or type the code of another one.
function initCodeBox() {
  const box = document.querySelector('.code-box');
  const [copy, add] = box.querySelectorAll('button');
  const field = box.querySelector('input');
  const reply = box.querySelector('.code-reply');

  function answer(sign, words) {
    reply.hidden = false;
    reply.replaceChildren(sign, ...both(words));
    reply.scrollIntoView({ block: 'nearest' });
    announce(reply);
  }
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(toCode());
      answer(makeStatus('right', WORDS.complete), { hi: 'कोड कॉपी हो गया।', en: 'The code is copied.' });
    } catch { // the browser does not allow it, so the reader copies the marked text
      getSelection().selectAllChildren(box.querySelector('.code'));
      answer('', { hi: 'कोड चुना हुआ है। अब इसे कॉपी कीजिए।', en: 'The code is selected. Now copy it.' });
    }
  });
  function read() {
    if (addCode(field.value)) answer(makeStatus('right', WORDS.complete), { hi: 'प्रगति जुड़ गई।', en: 'The progress is added.' });
    else {
      answer(makeStatus('not-yet', WORDS.notYet), {
        hi: 'यह प्रगति कोड नहीं है। हर अक्षर फिर से देखिए।',
        en: 'This is not a progress code. Check every letter again.',
      });
    }
  }
  add.addEventListener('click', read);
  field.addEventListener('keydown', (event) => { if (event.key === 'Enter') read(); });
}

export function initVisit() {
  showProgress();
  initCodeBox();
  document.addEventListener('progress', showProgress);
  addEventListener('pageshow', (event) => { if (event.persisted) showProgress(); }); // back from a lesson
}
