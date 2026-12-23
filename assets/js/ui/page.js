// The page shell: everything that every page of the site has.
import { LESSONS, PAGES, lessonById } from '../../data/lessons.js';
import { announce, make, makeButton, prepareVoice } from './html.js';
import { language, pair, setInBoth, setLanguage } from './language.js';
import { fillLinks, lessonAddress, mapAddress, pageAddress, siteAddress } from './link.js';
import { lessMotion } from './motion.js';
import { canStore, mark, summary } from './progress.js';
import { icon } from './svg.js';
import { closeTermsFromOutside, initTerms } from './term.js';
import { WORDS } from './words.js';

// Remembers a small choice of the reader (language, theme, motion). An empty value forgets it.
function keep(key, value) {
  try {
    if (value) localStorage.setItem(`ganit-marg:${key}`, value);
    else localStorage.removeItem(`ganit-marg:${key}`);
  } catch { /* the choice then lasts only for this page */ }
}

// The remembered choice, or null.
function kept(key) {
  try {
    return localStorage.getItem(`ganit-marg:${key}`);
  } catch {
    return null;
  }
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
      make('span', withNames && seen ? '' : 'only-read', ...(seen && withNames ? [' (', state, ')'] : [' ', state])));
    row.append(item);
  }
  return row;
}

// The button that changes the language. It carries the name of the other language, written in that language.
function languageButton() {
  const button = makeButton('language-button', WORDS.otherLanguage, () => {
    setLanguage(language() === 'en' ? 'hi' : 'en');
    keep('language', language());
    announce(WORDS.nowInLanguage);
  });
  button.querySelector('.hi').lang = 'en';
  return button;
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
    button.lastChild.replaceWith(make('span', '', next));
    setInBoth(button, 'title', next);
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

// The header: site name (already in the page), where we are, language, theme, and a small menu.
function drawHead(lessonId) {
  const head = document.getElementById('site-head');
  if (lessonId) {
    const { part, number } = lessonById(lessonId);
    head.append(make('p', 'crumb', pair((l) => `${WORDS.part[l]} ${part} · ${WORDS.lesson[l]} ${number}`)));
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
  setInBoth(menu, 'aria-label', WORDS.menu);
  const glossary = PAGES.find((page) => page.id === 'glossary');
  if (glossary.built) {
    const link = make('a', '', glossary.title);
    link.href = pageAddress('glossary');
    menu.append(link);
  }
  menu.append(motionSwitch());

  const isOpen = () => menu.classList.contains('is-open');
  function setMenu(open) {
    opener.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  }
  const opener = makeButton('head-button menu-button', WORDS.menu, () => setMenu(!isOpen()), 'menu');
  opener.setAttribute('aria-controls', menu.id);
  setMenu(false);
  map.addEventListener('click', () => setMenu(false));
  document.addEventListener('pointerdown', (event) => {
    if (isOpen() && !menu.contains(event.target) && !opener.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen()) return;
    setMenu(false);
    opener.focus();
  });
  head.append(languageButton(), themeButton(), opener, menu);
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
  const row = make('nav', 'foot-links', home, ...links);
  setInBoth(row, 'aria-label', WORDS.site);
  foot.append(row);
}

// One neighbour of a lesson: a link, or its name with «शीघ्र आ रहा है».
function neighbour(lesson, name, side) {
  const inside = [make('span', 'side', name), make('span', '', `${lesson.number} `, lesson.plain)];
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
  setInBoth(row, 'aria-label', pair((l) => `${WORDS.previousLesson[l]}, ${WORDS.nextLesson[l]}`));
  if (LESSONS[here - 1]) row.append(neighbour(LESSONS[here - 1], WORDS.previousLesson, 'before'));
  row.append(home);
  if (LESSONS[here + 1]) row.append(neighbour(LESSONS[here + 1], WORDS.nextLesson, 'after'));
  document.querySelector('main').append(row);
}

// Remembers which of the nine pieces the reader is at, for "you stopped here last time":
// the last piece whose heading has come up to the top of the free part of the screen.
function rememberPlace(lessonId) {
  const pieces = [...document.querySelectorAll('main section[id]')];
  function look() {
    const covered = coveredByDock();
    const line = covered + 0.12 * (innerHeight - covered);
    const here = pieces.findLast((piece) => piece.getBoundingClientRect().top <= line);
    if (here) mark(lessonId, 'last', here.id);
  }
  let timer = 0;
  addEventListener('scroll', () => {
    clearTimeout(timer);
    timer = setTimeout(look, 150); // when the page has come to rest
  }, { passive: true });
  look();
}

/* On a phone the dock (live numbers, picture, controls) stays at the top while the text scrolls under it. */

// True when the dock stands above the text and stays there, false when it stands beside the text or scrolls away.
function isOverText(dock) {
  return !matchMedia('(min-width: 900px)').matches && getComputedStyle(dock).position === 'sticky';
}

// The height at the top of the screen that the dock covers now.
function coveredByDock() {
  const dock = document.querySelector('.dock');
  if (!dock || !isOverText(dock)) return 0;
  const { top, bottom } = dock.getBoundingClientRect();
  return top < 8 ? Math.max(0, bottom) : 0; // a link may stop a few pixels before the dock touches the edge
}

// Tells the style sheet how high the dock is, so that nothing scrolls to a place behind it. With very large
// text the dock would fill the whole screen: then it scrolls away like everything else.
function keepClearOf(dock) {
  function measure() {
    const height = dock.offsetHeight;
    dock.classList.toggle('is-tall', height > 0.67 * document.documentElement.clientHeight);
    document.documentElement.style.setProperty('--dock-height', `${isOverText(dock) ? height : 0}px`);
  }
  new ResizeObserver(measure).observe(dock);
  document.addEventListener('DOMContentLoaded', measure); // by then the experiment has added its controls
  measure();
}

// Says once that progress cannot be kept: at the start, or when saving fails later.
function tellAboutStorage() {
  if (canStore() || document.querySelector('.notice')) return;
  document.querySelector('main').append(make('p', 'notice', WORDS.noStorage));
}

// Sets up the shell. lessonId: only on lesson pages; numbers: the texts for the data-n places.
export function initPage({ lessonId = null, numbers = {} } = {}) {
  setLanguage(language()); // theme-first.js has chosen it: now the attributes follow
  addEventListener('pageshow', (event) => { // back to a page that the browser had kept: the choice may be a new one
    if (event.persisted && (kept('language') ?? language()) !== language()) setLanguage(kept('language'));
  });
  prepareVoice();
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
  tellAboutStorage();
  document.addEventListener('progress', tellAboutStorage);
}
