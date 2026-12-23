// Formulas, drawn by KaTeX. A formula in a page is
//   <div class="formula" data-tex="…" data-read="how to read it in Hindi"></div>
// KaTeX is large, so it is fetched only when the first formula comes near the screen.
import { siteAddress } from './link.js';

const NEAR = '800px';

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
  },
};

let live = {}; // the newest live numbers, also for formulas that are not drawn yet

// Fetches KaTeX and its style sheet once.
let fetched = null;
function fetchKatex() {
  fetched ??= new Promise((resolve, reject) => {
    const style = document.createElement('link');
    Object.assign(style, { rel: 'stylesheet', href: siteAddress('assets/vendor/katex/katex.min.css') });
    const script = document.createElement('script');
    Object.assign(script, { src: siteAddress('assets/vendor/katex/katex.min.js'), onload: resolve, onerror: reject });
    document.head.append(style, script);
  });
  return fetched;
}

// Draws one formula. A <div> stands on its own line, a <span> stands inside a text.
export function renderFormula(box) {
  globalThis.katex.render(box.dataset.tex, box, { ...OPTIONS, displayMode: box.tagName === 'DIV' });
  if (box.dataset.read) {
    box.setAttribute('role', 'math');
    box.setAttribute('aria-label', box.dataset.read);
  }
  if (box.scrollWidth > box.clientWidth + 1) box.tabIndex = 0; // a wide formula can be scrolled with the keys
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
  const watcher = new IntersectionObserver(async (entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    watcher.disconnect();
    await fetchKatex();
    boxes.forEach(renderFormula);
    setValues(live);
  }, { rootMargin: NEAR });
  for (const box of boxes) watcher.observe(box);
}
