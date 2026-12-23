// The page shell: everything that every page of the site has.
import { LESSONS, PAGES, lessonById } from '../../data/lessons.js';
import { make, makeButton } from './html.js';
import { fillLinks, lessonAddress, mapAddress, pageAddress, siteAddress } from './link.js';
import { lessMotion } from './motion.js';
import { canStore, mark, summary } from './progress.js';
import { icon } from './svg.js';
import { closeTermsFromOutside, initTerms } from './term.js';
import { WORDS } from './words.js';

// Remembers a small choice of the reader (theme, motion). An empty value forgets it.
function keep(key, value) {
  try {
    if (value) localStorage.setItem(`ganit-marg:${key}`, value);
    else localStorage.removeItem(`ganit-marg:${key}`);
  } catch { /* the choice then lasts only for this page */ }
}

// Writes every computed number into its place in the text: <span data-n="key">.
function fillNumbers(numbers) {
  for (const place of document.querySelectorAll('[data-n]')) {
    const text = numbers[place.dataset.n];
    if (text !== undefined) place.textContent = text;
  }
}

// Writes the honest time of a lesson into its place: <span data-time="doing"> and <span data-time="watching">.
function fillTimes(lessonId) {
  const { minutes } = lessonById(lessonId);
  for (const place of document.querySelectorAll('[data-time]')) place.textContent = minutes[place.dataset.time];
}

// The three ticks of a lesson. With names they are a list to read; without, three small signs.
export function tickRow(ticks, withNames = false) {
  const row = make('ul', withNames ? 'ticks with-names' : 'ticks');
  for (const [piece, name] of [['lab', WORDS.lab], ['hand', WORDS.hand], ['quiz', WORDS.quiz]]) {
    const seen = ticks[piece] === 'seen';
    const done = !seen && Boolean(ticks[piece]);
    const state = done ? WORDS.complete : (seen ? WORDS.solutionSeen : WORDS.notYet);
    const item = make('li', done ? 'is-done' : (seen ? 'is-seen' : ''),
      ...(done ? [icon('tick')] : [make('i', 'ring')]),
      make('span', withNames ? '' : 'only-read', name),
      make('span', withNames && seen ? '' : 'only-read', ` ${seen && withNames ? `(${state})` : state}`));
    row.append(item);
  }
  return row;
}

// The button that changes between the light and the dark theme.
function themeButton() {
  const root = document.documentElement;
  const button = makeButton('head-button', '', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    keep('theme', root.dataset.theme);
    name();
  }, 'theme');
  function name() {
    const next = root.dataset.theme === 'dark' ? WORDS.light : WORDS.dark;
    button.lastChild.textContent = next;
    button.title = next;
  }
  name();
  return button;
}

// The switch «कम हलचल».
function motionSwitch() {
  const root = document.documentElement;
  const button = makeButton('switch', WORDS.lessMotion, () => {
    if (root.dataset.motion === 'less') delete root.dataset.motion;
    else root.dataset.motion = 'less';
    keep('motion', root.dataset.motion);
    button.setAttribute('aria-pressed', String(lessMotion()));
  });
  button.setAttribute('aria-pressed', String(lessMotion()));
  // When the whole device asks for less motion, the site follows it and the switch has nothing to add.
  button.disabled = lessMotion() && root.dataset.motion !== 'less';
  return button;
}

// The header: site name (already in the page), where we are, theme, and a small menu.
function drawHead(lessonId) {
  const head = document.getElementById('site-head');
  if (lessonId) {
    const { part, number } = lessonById(lessonId);
    head.append(make('p', 'crumb', `${WORDS.part} ${part} · ${WORDS.lesson} ${number}`));
    let ticks = tickRow(summary().lessons[lessonId]);
    head.append(ticks);
    document.addEventListener('progress', () => {
      const fresh = tickRow(summary().lessons[lessonId]);
      ticks.replaceWith(fresh);
      ticks = fresh;
    });
  }
  const map = make('a', '', WORDS.map);
  map.href = mapAddress();
  const menu = make('nav', 'site-menu', map);
  menu.id = 'site-menu';
  menu.setAttribute('aria-label', WORDS.menu);
  const glossary = PAGES.find((page) => page.id === 'glossary');
  if (glossary.built) {
    const link = make('a', '', glossary.title);
    link.href = pageAddress('glossary');
    menu.append(link);
  }
  menu.append(motionSwitch());

  const opener = makeButton('head-button menu-button', WORDS.menu, () => {
    const open = opener.getAttribute('aria-expanded') !== 'true';
    opener.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  }, 'menu');
  opener.setAttribute('aria-expanded', 'false');
  opener.setAttribute('aria-controls', menu.id);
  map.addEventListener('click', () => { if (opener.getAttribute('aria-expanded') === 'true') opener.click(); });
  head.append(themeButton(), opener, menu);
}

// The footer: links to the pages that are built.
function drawFoot() {
  const foot = document.getElementById('site-foot');
  const links = PAGES.filter((page) => page.built).map((page) => {
    const link = make('a', '', page.title);
    link.href = pageAddress(page.id);
    return link;
  });
  const home = make('a', '', WORDS.home);
  home.href = siteAddress('index.html');
  foot.append(make('nav', 'foot-links', home, ...links));
}

// One neighbour of a lesson: a link, or its name with «शीघ्र आ रहा है».
function neighbour(lesson, name, side) {
  const inside = [make('span', 'side', name), make('span', '', `${lesson.number} ${lesson.plain}`)];
  if (!lesson.built) return make('p', `neighbour ${side}`, ...inside, make('span', 'soon', WORDS.comingSoon));
  const link = make('a', `neighbour ${side}`, ...inside);
  link.href = lessonAddress(lesson.id);
  return link;
}

// The previous lesson, the home page and the next lesson, at the end of a lesson.
function drawNeighbours(lessonId) {
  const here = LESSONS.findIndex((lesson) => lesson.id === lessonId);
  const home = make('a', 'neighbour home', WORDS.home);
  home.href = siteAddress('index.html');
  const row = make('nav', 'neighbours');
  row.setAttribute('aria-label', `${WORDS.previousLesson}, ${WORDS.nextLesson}`);
  if (LESSONS[here - 1]) row.append(neighbour(LESSONS[here - 1], WORDS.previousLesson, 'before'));
  row.append(home);
  if (LESSONS[here + 1]) row.append(neighbour(LESSONS[here + 1], WORDS.nextLesson, 'after'));
  document.querySelector('main').append(row);
}

// Remembers which of the nine pieces the reader is at, for "you stopped here last time".
function rememberPlace(lessonId) {
  const watcher = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) mark(lessonId, 'last', entry.target.id);
  }, { rootMargin: '-55% 0px -40% 0px' });
  for (const section of document.querySelectorAll('main section[id]')) watcher.observe(section);
}

// Tells the style sheet how high the dock is, so that nothing scrolls to a place behind it.
function keepClearOf(dock) {
  const measure = () => document.documentElement.style.setProperty('--dock-height', `${dock.offsetHeight}px`);
  new ResizeObserver(measure).observe(dock);
  measure();
}

// Sets up the shell. lessonId: only on lesson pages; numbers: the texts for the data-n places.
export function initPage({ lessonId = null, numbers = {} } = {}) {
  fillNumbers(numbers);
  fillLinks();
  drawHead(lessonId);
  drawFoot();
  initTerms();
  closeTermsFromOutside();
  const dock = document.querySelector('.dock');
  if (dock) keepClearOf(dock);
  if (lessonId) {
    fillTimes(lessonId);
    drawNeighbours(lessonId);
    rememberPlace(lessonId);
  }
  if (!canStore()) document.querySelector('main').append(make('p', 'notice', WORDS.noStorage));
}
