// Formulas, drawn by KaTeX. A formula in a page is
//   <div class="formula" data-tex="…" data-read="how to read it in Hindi" data-en-read="… in English"></div>
// A formula with words in it also has data-en-tex: the same formula with English words.
// KaTeX is large, so it is fetched only when the first formula comes near the screen.
import { language, onLanguage } from './language.js';
import { siteAddress } from './link.js';

const NEAR = '800px';
const TRIES = [0, 3000, 12000]; // a weak line may lose the file: milliseconds to wait before each try

// Only these class names may come out of a formula: the five ideas and the live numbers.
const ALLOWED = /^(is-(input|param|output|slope|error)|v-[a-z0-9-]+)$/;

const OPTIONS = {
  output: 'html',
  throwOnError: false,
  trust: (context) => context.command === '\\htmlClass' && ALLOWED.test(context.class),
  strict: (code) => (code === 'htmlExtension' ? 'ignore' : 'warn'),
  macros: {
    '\\inp': '\\htmlClass{is-input}{#1}',
    '\\prm': '\\htmlClass{is-param}{#1}',
    '\\out': '\\htmlClass{is-output}{#1}',
    '\\slp': '\\htmlClass{is-slope}{#1}',
    '\\err': '\\htmlClass{is-error}{#1}',
    '\\val': '\\htmlClass{v-#1}{#2}', // a live number: \val{slope}{6.01}
    '\\hi': '\\rule[-0.35em]{0em}{1.3em}\\text{#1}', // Hindi words inside a formula
    '\\two': '\\begin{gathered}\\text{#1}\\\\[-0.25em]\\text{#2}\\end{gathered}', // two long words, one below the other
  },
};

let live = {}; // the newest live numbers, also for formulas that are not drawn yet

// Fetches one file by putting a <script> or a <link> into the page. A file that did not come is taken out again.
function fetchFile(tag, attributes) {
  return new Promise((resolve, reject) => {
    const file = Object.assign(document.createElement(tag), attributes);
    file.onload = resolve;
    file.onerror = () => {
      file.remove();
      reject(new Error('a file of the formulas did not arrive'));
    };
    document.head.append(file);
  });
}

// Fetches KaTeX and its style sheet, once for the whole page.
let fetched = null;
function fetchKatex() {
  fetched ??= Promise.all([
    fetchFile('link', { rel: 'stylesheet', href: siteAddress('assets/vendor/katex/katex.min.css') }),
    fetchFile('script', { src: siteAddress('assets/vendor/katex/katex.min.js') }),
  ]).catch((error) => {
    fetched = null; // so that it can be tried again
    throw error;
  });
  return fetched;
}

const pause = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

// Draws one formula. A <div> stands on its own line, a <span> stands inside a text.
// A short sign such as t needs no data-read: its name is the text that stood there before.
export function renderFormula(box) {
  box.dataset.read ??= box.textContent;
  globalThis.katex.render(inWords(box, 'tex'), box, { ...OPTIONS, displayMode: box.tagName === 'DIV' });
  box.setAttribute('role', 'math');
  box.setAttribute('aria-label', inWords(box, 'read'));
  if (box.scrollWidth > box.clientWidth + 1) box.tabIndex = 0; // a wide formula can be scrolled with the keys
}

// data-tex or data-read of a formula in the reader's language. Without an English one, one serves both.
function inWords(box, name) {
  return (language() === 'en' && box.getAttribute(`data-en-${name}`)) || box.getAttribute(`data-${name}`);
}

// Puts the live numbers into the formulas: { slope: '6.01', h: '0.01' }
export function setValues(values) {
  live = { ...live, ...values };
  for (const [key, text] of Object.entries(values)) {
    for (const place of document.querySelectorAll(`.formula .v-${key}`)) {
      // KaTeX may split a number into several signs (− and 5): the first one takes the whole text.
      const signs = [...place.querySelectorAll('.mord')].filter((part) => part.children.length === 0);
      signs[0].textContent = text;
      for (const rest of signs.slice(1)) rest.remove();
    }
  }
}

// Draws all formulas of the page as soon as the first one comes near the screen.
export function initFormulas(root = document) {
  const boxes = [...root.querySelectorAll('[data-tex]')];

  async function draw() {
    for (const wait of TRIES) {
      await pause(wait);
      try {
        await fetchKatex();
      } catch { // until the file arrives, the reader sees how the formula is read
        for (const box of boxes) if (!box.textContent) box.textContent = inWords(box, 'read');
        continue;
      }
      boxes.forEach(renderFormula);
      setValues(live);
      return;
    }
  }
  const watcher = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    watcher.disconnect();
    draw();
  }, { rootMargin: NEAR });
  for (const box of boxes) watcher.observe(box);
  onLanguage(() => {
    if (!globalThis.katex) return;
    boxes.filter((box) => box.dataset.enRead).forEach(renderFormula);
    setValues(live);
  });
}
