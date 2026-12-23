// Tries what seldom happens and must still work:  node tools/check-trouble.mjs
// Only some cases, or only one language:           node tools/check-trouble.mjs storage formulas en
//
// A phone without storage, a formula file that does not arrive, very large text, a slow line, keys instead of
// a finger … tools/check-pages.mjs tries the usual things. Like that tool it needs Playwright on the machine.
import { createRequire } from 'node:module';
import { WORDS } from '../assets/js/ui/words.js';
import { BASE, startIn, startServer } from './serve.mjs';

const HOME = 'index.html';
const LESSON = 'lessons/2-1-derivative/index.html';
const SAMPLE = 'pages/kit/index.html';
const GLOSSARY = 'pages/glossary/index.html';
const AT_ONCE = 4; // so many cases run at the same time
const LANGUAGES = ['hi', 'en']; // every case is tried in both
const POINT_P = { hi: 'बिंदु P', en: 'point P' }; // the handle of lesson 2.1
const POINT_X = { hi: 'बिंदु x', en: 'point x' }; // the first handle of the sample page

/* ---------- helpers ---------- */

const press = (page, name, inside = 'main') => page.locator(inside).getByRole('button', { name, exact: true }).first().click();
const ticked = (page) => page.locator('.task.is-done').count();
const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('ganit-marg:v1') ?? '{}'));

// Everything that a screen reader was told so far, one text after the other.
const listen = (page) => page.evaluate(() => {
  window.heard = [];
  for (const place of document.querySelectorAll('[aria-live]')) {
    new MutationObserver(() => { if (place.textContent) window.heard.push(place.textContent); }).observe(place, { childList: true, characterData: true, subtree: true });
  }
});
const heard = async (page) => { await page.waitForTimeout(250); return page.evaluate(() => window.heard); };
const tidy = (text) => text.replace(/\s+/g, ' ').trim();

// Moves the handle with this name to a place, from its lower end, step by step.
async function walk(page, name, presses) {
  await page.getByRole('slider', { name, exact: true }).focus();
  await page.keyboard.press('Home');
  for (let i = 0; i < presses; i++) await page.keyboard.press('ArrowRight');
}

/* ---------- the cases: each gets open(path, wishes), fault(text) and the language it runs in ---------- */

const CASES = {
  // Reading «क्या हुआ» moves the picture, but the tasks are for the reader's own hand.
  async steps(open, fault) {
    for (const path of [LESSON, SAMPLE]) {
      const page = await open(path);
      await press(page, page.say(WORDS.start));
      const all = await page.locator('.step-texts > li').count();
      for (let i = 1; i < all; i++) await press(page, page.say(WORDS.nextStep));
      if (await ticked(page)) fault(`${path}: the steps tick ${await ticked(page)} tasks`);
      if ((await saved(page)).lessons?.['2-1']?.lab?.some(Boolean)) fault(`${path}: the steps save a tick`);
    }
  },

  // The button beside a typed number answers a finger, wherever it stands on the screen.
  async answer(open, fault) {
    const page = await open(SAMPLE);
    await press(page, page.say(WORDS.start));
    await press(page, page.say(WORDS.nextStep));
    const step = page.locator('.step-texts > li.is-now');
    const button = step.getByRole('button', { name: page.say(WORDS.check) });
    for (const height of [120, 200, 260, 320, 440, 520]) {
      await step.locator('.after-answer').evaluate((line) => { line.hidden = true; });
      await step.locator('input').fill('5');
      await button.evaluate((e, y) => scrollBy(0, e.getBoundingClientRect().top - y), height);
      const { x, y, width } = await button.boundingBox();
      await page.touchscreen.tap(x + width / 2, y + 20);
      await page.waitForTimeout(100);
      if (!(await step.locator('.after-answer').isVisible())) fault(`«${page.say(WORDS.check)}» at ${height} px from the top does not answer a finger`);
    }
    // An empty field says what is missing, also to a screen reader.
    await listen(page);
    await step.locator('input').fill('');
    await page.keyboard.press('Enter');
    if (!(await heard(page)).join(' ').includes(page.say(WORDS.typeNumber))) fault(`«${page.say(WORDS.typeNumber)}» is not spoken`);
    const told = await step.locator('input').evaluate((e) => document.getElementById(e.getAttribute('aria-describedby'))?.innerText);
    if (told !== page.say(WORDS.typeNumber)) fault('the field does not name its own problem');
  },

  // A link to a piece of a lesson shows its heading under the picture, and the page remembers this piece.
  async places(open, fault) {
    for (const [width, height] of [[360, 640], [390, 750], [412, 915], [1280, 800]]) {
      const page = await open(LESSON, { width, height });
      for (const id of ['prayog', 'kya-hua', 'sutra', 'haath-se', 'ai-mein', 'jaanch']) {
        await page.goto('about:blank');
        await page.goto(page.address(`${LESSON}#${id}`), { waitUntil: 'networkidle' });
        await page.waitForTimeout(250);
        const { top, bottom, covered } = await page.evaluate((wanted) => {
          const heading = document.querySelector(`#${wanted} h2`).getBoundingClientRect();
          const dock = document.querySelector('.dock');
          const box = dock.getBoundingClientRect();
          const over = getComputedStyle(dock).position === 'sticky' && box.left < heading.right && heading.left < box.right;
          return { top: heading.top, bottom: heading.bottom, covered: over ? box.bottom : 0 };
        }, id);
        const where = `#${id} at ${width} × ${height}`;
        if (top < covered - 1 || bottom > height) fault(`${where}: the heading (${top.toFixed(0)} to ${bottom.toFixed(0)}) is behind the picture (to ${covered.toFixed(0)})`);
        const { last } = await saved(page);
        if (last?.piece !== id) fault(`${where}: the page remembers «${last?.piece}»`);
      }
    }
  },

  // A prediction counts when the browser brings it back, and when the picture was right before it.
  async prediction(open, fault) {
    const page = await open(SAMPLE, { width: 1280, height: 800 });
    const second = page.locator('[data-task]').nth(1);
    const choose = (value) => second.locator(`label:has(input[value="${value}"])`).click();
    const weightTwo = () => page.locator('#weights label').last().click();

    await walk(page, page.say(POINT_X), 10); // x = 5 finishes task 1
    await choose('4');
    await page.goto(page.address(GLOSSARY), { waitUntil: 'networkidle' });
    await page.goBack({ waitUntil: 'networkidle' });
    const kept = await second.locator('input:checked').count();
    await walk(page, page.say(POINT_X), 10);
    await weightTwo();
    if (kept && (await ticked(page)) !== 2) fault('a prediction that the browser brought back does not count');

    await page.goto('about:blank');
    await page.goto(page.address(SAMPLE), { waitUntil: 'networkidle' });
    await walk(page, page.say(POINT_X), 10);
    await weightTwo();
    if ((await ticked(page)) !== 1) fault('task 2 is ticked without a prediction');
    await choose('2');
    if ((await ticked(page)) !== 2) fault('a prediction for a picture that is already right does not count');
  },

  // «दिखाइए»: the page does not claim a choice that the reader never made; a key stops the show; the focus stays.
  async show(open, fault) {
    const page = await open(LESSON);
    const row = (i) => page.locator('[data-task]').nth(i);
    const help = async (i) => { await press(row(i), page.say(WORDS.hint), '.task-help'); await press(row(i), page.say(WORDS.show), '.task-help'); };
    const inText = () => page.evaluate(() => document.activeElement !== document.body);

    await help(0);
    await page.waitForTimeout(1000); // the show is running
    await page.getByRole('slider', { name: page.say(POINT_P) }).focus();
    for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowRight');
    const place = await page.getByRole('slider', { name: page.say(POINT_P) }).getAttribute('aria-valuetext');
    await page.waitForTimeout(2500);
    const later = await page.getByRole('slider', { name: page.say(POINT_P) }).getAttribute('aria-valuetext');
    if (later !== place) fault(`a key does not stop the show: ${place} became ${later}`);

    const showFirst = row(0).locator('.task-help').getByRole('button', { name: page.say(WORDS.show) });
    await showFirst.focus();
    await page.keyboard.press('Enter');
    await row(0).and(page.locator('.is-done')).waitFor({ timeout: 6000 });
    if (!(await inText())) fault('the focus is lost after the show of task 1');

    await help(1);
    await row(1).and(page.locator('.is-done')).waitFor({ timeout: 6000 });
    const line = await row(1).locator('.done-line.is-open').innerText();
    if (line.includes(page.say({ hi: 'चुना', en: 'you chose' }))) fault(`after the show the page says «${tidy(line)}»`);
    if (line.length < 40) fault(`after the show the page only says «${tidy(line)}»`);

    const nextLine = page.locator('.example').getByRole('button', { name: page.say(WORDS.nextLine) });
    while (await nextLine.isVisible()) { await nextLine.focus(); await page.keyboard.press('Enter'); }
    if (!(await inText())) fault('the focus is lost after the last line of the example');
  },

  // A browser that stores nothing, a full store, and a store with damaged progress.
  async storage(open, fault, language) {
    const notice = (page) => page.getByText(page.say(WORDS.noStorage)).isVisible();
    for (const path of [HOME, LESSON, SAMPLE, GLOSSARY]) {
      const page = await open(path, { before: () => Object.defineProperty(window, 'localStorage', { get() { throw new Error('not allowed'); } }) });
      if (language === 'en') await page.locator('.language-button').click(); // without storage every page opens in Hindi
      if (!(await notice(page))) fault(`${path}: nothing says that progress cannot be kept`);
    }
    const old = JSON.stringify({ lessons: { '1-1': { lab: [true, false, false], hand: null, quiz: [false, false, false], guess: null, at: '2026-12-01' } }, last: null });
    const full = await open(LESSON, {
      store: old, before: () => { Storage.prototype.setItem = () => { throw new DOMException('full', 'QuotaExceededError'); }; },
    });
    for (const option of await full.locator('.option[data-right]').all()) await option.click();
    if (!(await full.locator('#site-head .ticks .is-done').count())) fault('with a full store three right answers give no tick');
    if (!(await notice(full))) fault('with a full store nothing says that progress cannot be kept');

    const damaged = ['x', '5', '[]', '{"lessons":null}', '{"lessons":{"2-1":{}}}', '{"lessons":{"2-1":{"lab":5}},"last":{"lesson":"9-9","piece":"sutra"}}'];
    for (const store of damaged) {
      for (const path of [HOME, LESSON]) {
        const page = await open(path, { store });
        if (await page.locator('.stage-wait').count()) fault(`${path}: no picture when the store holds ${store}`);
        await page.context().close();
      }
    }
  },

  // A formula file that does not arrive: until it does, the page shows how the formula is read.
  async formulas(open, fault) {
    const page = await open(LESSON, { isRough: true });
    await page.route('**/katex.min.js', (route) => route.abort());
    await page.locator('#sutra').scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    const empty = await page.locator('[data-tex]').evaluateAll((all) => all.filter((e) => !e.textContent.trim()).length);
    if (empty) fault(`${empty} formulas are empty when their file does not arrive`);
    await page.unroute('**/katex.min.js');
    await page.locator('.formula .katex').first().waitFor({ timeout: 8000 }).catch(() => fault('the formulas are not fetched a second time'));
  },

  // Browser text at 150% and 200%: nothing is wider than the screen, and a part of the screen stays free for reading.
  async 'large-text'(open, fault) {
    for (const size of [24, 32]) {
      for (const [width, height] of [[320, 640], [360, 640], [390, 750], [1280, 800]]) {
        for (const path of [HOME, LESSON, SAMPLE, GLOSSARY, '404.html']) {
          const page = await open(path, { width, height, textSize: size });
          const { over, free, isLost } = await page.evaluate(() => {
            const root = document.documentElement;
            const dock = document.querySelector('.dock');
            const isFixed = dock && innerWidth < 900 && getComputedStyle(dock).position === 'sticky';
            const button = document.querySelector('.language-button')?.getBoundingClientRect();
            return {
              over: root.scrollWidth - root.clientWidth, free: isFixed ? 1 - dock.offsetHeight / innerHeight : 1,
              isLost: Boolean(button) && (button.width < 40 || button.left < 0 || button.right > innerWidth),
            };
          });
          const where = `${path} at ${width} px with text of ${size} px`;
          if (over > 0) fault(`${where} scrolls sideways by ${over} px`);
          if (isLost) fault(`${where}: the language button is not on the screen`);
          if (free < 0.33) fault(`${where}: only ${(100 * free).toFixed(0)}% of the screen is left for reading`);
          await page.context().close();
        }
      }
    }
  },

  // What a screen reader hears: whole steps, and two messages that come at the same moment.
  async spoken(open, fault) {
    const page = await open(SAMPLE);
    if (!(await page.locator('body > [aria-live]').count())) fault('the place for messages is missing before the first message');
    await listen(page);
    await press(page, page.say(WORDS.start));
    let before = 0;
    for (const number of [1, 2, 3]) {
      const all = await heard(page);
      const said = all.slice(before).find((text) => text.includes(`${number}/3`)) ?? ''; // the live numbers speak too
      before = all.length;
      const text = tidy((await page.locator('.step-texts > li.is-now').innerText()).split('\n')[0]);
      if (!said.includes(text)) fault(`step ${number} is spoken as «${said}» instead of «${text}»`);
      if (said.includes(page.say(WORDS.typeNumber))) fault(`step ${number}: a hidden line is spoken`);
      if (number < 3) await press(page, page.say(WORDS.nextStep));
    }
    await page.evaluate(async (address) => {
      const { announce } = await import(address);
      announce('पहली बात।');
      announce('दूसरी बात।');
    }, page.address('assets/js/ui/html.js'));
    const both = (await heard(page)).filter((text) => text.includes('बात।'));
    if (!both.includes('पहली बात। दूसरी बात।')) fault(`of two messages at one moment only «${both}» is spoken`);
  },

  // The meaning of a word stays open while a phone hides its address bar, and never covers its own word.
  async 'pop-up'(open, fault) {
    const page = await open(LESSON);
    for (const word of await page.locator('[data-term]:visible').all()) {
      await word.scrollIntoViewIfNeeded();
      await word.click();
      const [box, name] = [await page.locator('.term-box').boundingBox(), await word.boundingBox()];
      if (box && box.y < name.y + name.height && name.y < box.y + box.height) fault(`the pop-up of «${await word.innerText()}» covers its word`);
      await page.keyboard.press('Escape');
    }
    await page.locator('[data-term]:visible').first().click();
    await page.setViewportSize({ width: 360, height: 584 });
    await page.waitForTimeout(100);
    if (!(await page.locator('.term-box').count())) fault('the pop-up closes when only the height of the window changes');
    await page.setViewportSize({ width: 640, height: 360 });
    await page.waitForTimeout(100);
    if (await page.locator('.term-box').count()) fault('the pop-up stays at the wrong place when the phone is turned');
  },

  // The small menu of a phone closes with Escape and with a tap beside it.
  async menu(open, fault) {
    const page = await open(LESSON);
    const opener = page.locator('.menu-button');
    const isOpen = () => page.locator('.site-menu.is-open').count();
    await opener.click();
    await page.keyboard.press('Escape');
    if (await isOpen()) fault('Escape does not close the menu');
    if (!(await opener.evaluate((e) => e === document.activeElement))) fault('after Escape the focus does not go back to the menu button');
    if (!(await isOpen())) await opener.click();
    await page.touchscreen.tap(60, 600);
    await page.waitForTimeout(100);
    if (await isOpen()) fault('a tap beside the menu does not close it');
  },

  // On a slow line the page does not say that it failed while it is still loading. When a script is missing, it does.
  async slow(open, fault) {
    const seen = (page) => page.locator('.stage-wait').evaluateAll((all) => all.some((e) => getComputedStyle(e).visibility === 'visible'));
    const late = await open(LESSON, { waitUntil: 'commit', routes: { '**/ui/drag.js': (route) => setTimeout(() => route.continue().catch(() => {}), 7500) } });
    await late.waitForTimeout(6500);
    if (await seen(late)) fault('the page says that it failed while it is still loading');
    await late.locator('.handle').first().waitFor({ state: 'attached', timeout: 6000 }).catch(() => fault('the page does not start after a slow load'));
    const broken = await open(LESSON, { isRough: true, routes: { '**/ui/drag.js': (route) => route.abort() } });
    await broken.waitForTimeout(2500);
    if (!(await seen(broken))) fault('when a script is missing, the page does not say so');
  },

  // A first visit is in Hindi. The choice of the reader goes along from page to page, and stops nothing that runs.
  async language(open, fault, language) {
    const now = (page) => page.evaluate(() => document.documentElement.lang);
    const change = (page) => page.locator('.language-button').click();
    const other = LANGUAGES.find((one) => one !== language);
    if ((await now(await open(HOME, { language: null, locale: 'en-IN' }))) !== 'hi') fault('a first visit is not in Hindi');

    const page = await open(HOME);
    await listen(page);
    await change(page);
    if ((await now(page)) !== other) fault('the button does not change the language');
    if (!(await heard(page)).join('').includes(WORDS.nowInLanguage[other])) fault('a screen reader does not hear the new language');
    if (!(await page.evaluate(() => document.activeElement.matches('.language-button')))) fault('the button loses the focus');
    await page.goto(page.address(LESSON), { waitUntil: 'networkidle' });
    if ((await now(page)) !== other) fault('the next page has forgotten the language');
    const title = await page.title();
    if (/[\u0900-\u097F]/.test(title) !== (other === 'hi')) fault(`the title of the page is «${title}»`);
    await change(page);
    await page.goBack({ waitUntil: 'networkidle' });
    if ((await now(page)) !== language) fault('the page before does not follow the new language');

    // A page that the browser had kept whole comes back with the old language: it must look again.
    await page.evaluate((choice) => {
      localStorage.setItem('ganit-marg:language', choice);
      dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
    }, other);
    if ((await now(page)) !== other) fault('a page that comes back from the memory of the browser keeps the old language');

    // The machine of the home page goes on, and its button keeps the right name.
    const machine = await open(HOME);
    const run = machine.locator('.controls .button').nth(1);
    const error = () => machine.locator('.readouts [data-live="error"]:visible').innerText();
    const name = async () => tidy(await run.innerText());
    const first = await name();
    await run.click();
    await change(machine);
    const early = await error();
    await machine.waitForTimeout(900);
    if ((await error()) === early) fault('another language stops the machine');
    if ((await name()) !== WORDS.pause[other]) fault(`the button of the running machine says «${await name()}»`);
    await run.click();
    await change(machine);
    if ((await name()) !== first) fault(`the button of the stopped machine says «${await name()}»`);

    // A video that plays is not started again.
    const lesson = await open(LESSON, { routes: { 'https://www.youtube-nocookie.com/**': (route) => route.fulfill({ contentType: 'text/html', body: '<title>player</title>' }) } });
    await lesson.locator('.video-start').first().click();
    const player = await (await lesson.waitForSelector('.video iframe')).contentFrame();
    await player.waitForLoadState();
    await player.evaluate(() => { window.isSame = true; });
    await change(lesson);
    await lesson.waitForTimeout(300);
    if (!(await player.evaluate(() => window.isSame).catch(() => false))) fault('another language starts a running video again');

    // Without storage the button still works, for this page.
    const closed = await open(HOME, { language: null, before: () => Object.defineProperty(window, 'localStorage', { get() { throw new Error('not allowed'); } }) });
    await change(closed);
    if ((await now(closed)) !== 'en') fault('without storage the button does nothing');
  },

  // With Shift and Tab every link of the glossary stays in view under the search field.
  async 'glossary-keys'(open, fault) {
    const page = await open(GLOSSARY, { width: 1280, height: 800 });
    await page.locator('main a[href]').last().focus();
    for (let i = 0; i < 45; i++) {
      await page.keyboard.press('Shift+Tab');
      const hidden = await page.evaluate(() => {
        const here = document.activeElement;
        if (!here.closest('main') || here.closest('.search')) return null;
        const box = here.getBoundingClientRect();
        return box.top < document.querySelector('.search').getBoundingClientRect().bottom - 1 ? here.textContent : null;
      });
      if (hidden) fault(`«${hidden}» gets the focus behind the search field`);
    }
  },
};

/* ---------- running them ---------- */

let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)('playwright'));
} catch {
  console.log('NOT CHECKED: no browser on this machine');
  process.exit(3);
}

const server = await startServer(0);
const site = `http://localhost:${server.address().port}${BASE}`;
const browsers = new Map(); // one browser for each text size

// Opens a page. Wishes: width, height, textSize (px), store (the saved progress), before (runs before the page's own
// scripts), routes, waitUntil, language (null: the reader has chosen none), locale (the language of the phone);
// isRough: errors in the console are expected.
async function openPage(path, wishes, contexts, fault) {
  const { width = 360, height = 640, textSize = 16, store, before, routes = {}, waitUntil = 'networkidle', language, locale, isRough = false } = wishes;
  if (!browsers.has(textSize)) browsers.set(textSize, chromium.launch({ args: [`--blink-settings=defaultFontSize=${textSize}`] }));
  const browser = await browsers.get(textSize);
  const isPhone = width < 900;
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: isPhone, isMobile: isPhone, locale });
  contexts.push(context);
  if (language) await startIn(language, context);
  if (store) await context.addInitScript((text) => { localStorage.setItem('ganit-marg:v1', text); }, store);
  if (before) await context.addInitScript(before);
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  page.address = (to) => `${site}${to}`;
  page.say = (words) => words[language];
  page.on('pageerror', (error) => { if (!isRough || error.message.includes('Unhandled')) fault(`${path}: error: ${error.message}`); });
  if (!isRough) page.on('console', (m) => { if (m.type() === 'error') fault(`${path}: console: ${m.text()}`); });
  for (const [pattern, answer] of Object.entries(routes)) await page.route(pattern, answer);
  await page.goto(`${site}${path}`, { waitUntil });
  return page;
}

// The words after the command choose cases and languages. What they do not speak of is tried whole.
const words = process.argv.slice(2);
const chosen = (all) => (all.some((one) => words.includes(one)) ? all.filter((one) => words.includes(one)) : all);
const jobs = chosen(Object.keys(CASES)).flatMap((name) => chosen(LANGUAGES).map((language) => [name, language]));
let bad = 0;

async function work() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const [name, language] = job;
    const faults = [];
    const contexts = [];
    const fault = (text) => faults.push(text);
    try {
      await CASES[name]((path, wishes = {}) => openPage(path, { language, ...wishes }, contexts, fault), fault, language);
    } catch (error) {
      fault(`stopped: ${error.message.split('\n').slice(0, 3).join(' | ')}`);
    }
    await Promise.all(contexts.map((context) => context.close().catch(() => {})));
    if (faults.length) bad += 1;
    console.log(`${faults.length ? 'FAULT' : 'ok   '} ${name} ${language}${[...new Set(faults)].map((text) => `\n      ${text}`).join('')}`);
  }
}
await Promise.all(Array.from({ length: AT_ONCE }, work));
for (const browser of browsers.values()) await (await browser).close();
server.close();
console.log(bad ? `${bad} cases found faults` : 'all fine');
process.exitCode = bad ? 1 : 0;
