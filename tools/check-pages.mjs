// Opens every page in a real browser and tries everything on it:  node tools/check-pages.mjs
// Only some pages, screens or one language:                        node tools/check-pages.mjs home 2-1 phone-light en
//
// It needs a browser driver (Playwright) on the machine. It is a checking tool, not a part of the site.
// It cannot see whether a page looks right: afterwards look at the pictures in shots/ yourself.
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { FORMULAS, SYMBOLS, TERMS } from '../assets/data/glossary.js';
import { LESSONS, PARTS } from '../assets/data/lessons.js';
import { toCode } from '../assets/js/ui/progress.js';
import { writeGiven } from '../assets/js/ui/practice.js';
import { WORDS, lessonsDone, stoppedAt } from '../assets/js/ui/words.js';
import { ROOT, allPages, codeOf, read } from '../tests/pages.js';
import { BASE, startIn, startServer } from './serve.mjs';

const SHOTS = fileURLToPath(new URL('shots/', ROOT));
const AT_ONCE = 4; // so many pages are tried at the same time

// Every page is opened in these four ways, each time in Hindi and in English. The dark ones also ask for less motion.
const LANGUAGES = ['hi', 'en'];
const WAYS = [
  { name: 'phone-light', width: 360, height: 640, theme: 'light', phone: true },
  { name: 'phone-dark', width: 360, height: 640, theme: 'dark', phone: true },
  { name: 'laptop-light', width: 1280, height: 800, theme: 'light', phone: false },
  { name: 'laptop-dark', width: 1280, height: 800, theme: 'dark', phone: false },
];

/* ---------- what the page looks like ---------- */

// Nothing may be wider than the screen, even on the smallest one.
async function checkWidth(page, way, fault) {
  for (const width of way.phone ? [320, way.width] : [900, way.width]) {
    await page.setViewportSize({ width, height: way.height });
    await page.waitForTimeout(80);
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (extra > 0) fault(`scrolls sideways by ${extra} px at ${width} px`);
  }
}

// Everything to press is at least 44 by 44 pixels, and two controls of the experiment never touch.
async function checkTargets(page, fault) {
  const faults = await page.evaluate(() => {
    const seen = (e) => e.checkVisibility({ visibilityProperty: true });
    const name = (e) => (e.innerText ?? e.textContent).trim().slice(0, 30) || e.getAttribute('aria-label') || e.className.baseVal || e.tagName;
    const all = [...document.querySelectorAll('button, .button, .chip, summary, .handle .hit, .dock a, .field input, input[type=range]:not(.only-read)')].filter(seen);
    const small = all.map((e) => [e, e.getBoundingClientRect()]).filter(([, b]) => b.width < 43.5 || b.height < 43.5)
      .map(([e, b]) => `«${name(e)}» is only ${b.width.toFixed(0)} × ${b.height.toFixed(0)} px`);
    const controls = [...document.querySelectorAll('.dock :is(button, .chip)')].filter(seen).map((e) => [name(e), e.getBoundingClientRect()]);
    const close = controls.flatMap(([a, p], i) => controls.slice(i + 1)
      .filter(([, q]) => q.left - p.right < 7.5 && p.left - q.right < 7.5 && q.top - p.bottom < 7.5 && p.top - q.bottom < 7.5)
      .map(([b]) => `«${a}» and «${b}» stand too close together`));
    return [...small, ...close];
  });
  faults.forEach(fault);
}

// Every number is filled in and every formula is drawn and fits into its box.
async function checkTexts(page, fault) {
  await page.evaluate(() => document.querySelector('[data-tex]')?.scrollIntoView());
  await page.waitForFunction(() => [...document.querySelectorAll('[data-tex]')].every((e) => e.querySelector('.katex')), null, { timeout: 8000 })
    .catch(() => fault('a formula was not drawn'));
  const faults = await page.evaluate(() => [
    ...[...document.querySelectorAll('[data-n], [data-live], [data-q], [data-time]')].filter((e) => !e.textContent.trim() || /undefined|NaN/.test(e.textContent))
      .map((e) => `an empty number: ${JSON.stringify({ ...e.dataset })}`),
    ...[...document.querySelectorAll('.katex-error')].map((e) => `a faulty formula: ${e.textContent}`),
    ...[...document.querySelectorAll('[data-tex]')].filter((e) => e.getAttribute('role') !== 'math' || !e.getAttribute('aria-label')?.trim())
      .map((e) => `a formula without a name for screen readers: ${e.dataset.tex}`),
    ...[...document.querySelectorAll('.formula')].filter((e) => e.scrollWidth > e.clientWidth + 1)
      .map((e) => `a formula is ${e.scrollWidth - e.clientWidth} px too wide: ${e.dataset.tex}`),
  ]);
  faults.forEach(fault);
}

/* ---------- the two languages ---------- */

// Runs in the page, as window.readPage(): every text that a reader sees or hears now, and what is wrong with it.
// The hidden lines for screen readers are left out: they hold only the last message.
function readPage() {
  const texts = [{ text: document.title, lang: document.documentElement.lang }];
  const add = (element, text, isPicture = false) => {
    if (!text?.trim() || element.closest('script, style, .only-read[aria-live]') || !element.checkVisibility({ visibilityProperty: true })) return;
    texts.push({ text: text.replace(/\s+/g, ' ').trim(), lang: element.closest('[lang]').lang, isPicture });
  };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) add(walker.currentNode.parentElement, walker.currentNode.data, Boolean(walker.currentNode.parentElement.closest('svg')));
  for (const name of ['aria-label', 'aria-valuetext', 'placeholder', 'title']) {
    for (const element of document.querySelectorAll(`[${name}]`)) add(element, element.getAttribute(name));
  }
  const isWrong = ({ text, lang, isPicture }) => (document.documentElement.lang === 'en'
    ? /[\u0900-\u097F]/.test(text) && lang !== 'hi' // a Hindi word in an English page is marked as Hindi
    : isPicture && /[A-Za-z]{4}/.test(text));
  const seen = [...document.querySelectorAll('.hi, .en')].filter((e) => e.checkVisibility() && !e.classList.contains(document.documentElement.lang));
  return { texts: texts.map((t) => t.text), wrong: [...texts.filter(isWrong).map((t) => t.text), ...seen.map((e) => e.textContent.trim())] };
}

// The button in the header changes every word, and only the words: after two presses the page is as it was.
// A reload keeps the language that the reader chose last.
async function checkLanguage(page, language, fault, { withReload = false } = {}) {
  const button = page.locator('.language-button');
  if (!(await button.count())) return;
  const now = () => page.evaluate(() => document.documentElement.lang);
  async function look() {
    await page.waitForTimeout(200); // pictures and formulas are drawn again
    const { texts, wrong } = await page.evaluate(() => window.readPage());
    for (const text of new Set(wrong)) fault(`in «${await now()}» stands a text of the other language: ${text.slice(0, 80)}`);
    return texts;
  }
  if (withReload) {
    await button.click();
    await page.reload({ waitUntil: 'networkidle' });
    if ((await now()) === language) fault('after a reload the page has forgotten the language');
    await button.click();
  }
  const before = await look();
  await button.click();
  if ((await now()) === language) fault('the language button does nothing');
  await look();
  await button.click();
  const after = await look();
  const lost = before.filter((text) => !after.includes(text));
  const added = after.filter((text) => !before.includes(text));
  if (lost.length || added.length) fault(`another language and back changes «${lost.slice(0, 3)}» to «${added.slice(0, 3)}»`);
}

/* ---------- the experiment ---------- */

// Moves a finger over the screen, as a real touch: the browser may scroll the page with it.
async function swipe(cdp, from, dx, dy) {
  const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
  await touch('touchStart', [from]);
  for (let i = 1; i <= 8; i++) await touch('touchMove', [{ x: from.x + (dx * i) / 8, y: from.y + (dy * i) / 8 }]);
  await touch('touchEnd', []);
}

// Tries one handle by mouse, by touch and by keys. Its value must change, and the page must stay where it is.
async function checkHandle(page, cdp, handle, fault) {
  const name = await handle.getAttribute('aria-label');
  const read = () => handle.getAttribute('aria-valuetext');
  const scrolled = () => page.evaluate(() => scrollY);

  // A drag of 50 pixels, towards the side where the handle has more room.
  async function way() {
    const [now, min, max] = await handle.evaluate((e) => ['now', 'min', 'max'].map((k) => Number(e.getAttribute(`aria-value${k}`))));
    const sign = max - now > now - min ? 1 : -1;
    return (await handle.getAttribute('aria-orientation')) === 'vertical' ? [0, -50 * sign] : [50 * sign, 0];
  }
  async function middle() {
    const box = await handle.locator('.hit').boundingBox();
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  }
  async function attempt(kind, act) {
    const [value, place] = [await read(), await scrolled()];
    await act();
    if ((await read()) === value) fault(`«${name}» does not move by ${kind}`);
    if ((await scrolled()) !== place) fault(`the page scrolls when «${name}» is moved by ${kind}`);
    const [{ x, y }, box] = [await middle(), await page.locator('.stage').boundingBox()];
    if (x < box.x || x > box.x + box.width || y < box.y || y > box.y + box.height) fault(`«${name}» leaves the picture by ${kind}`);
  }

  await page.evaluate(() => document.querySelector('.dock').scrollIntoView({ block: 'start' }));
  await page.waitForTimeout(100);
  await attempt('mouse', async () => {
    const [{ x, y }, [dx, dy]] = [await middle(), await way()];
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + dx / 2, y + dy / 2);
    await page.mouse.move(x + dx, y + dy);
    await page.mouse.up();
  });
  if (cdp) await attempt('touch', async () => swipe(cdp, await middle(), ...await way()));
  await handle.focus();
  const upright = (await handle.getAttribute('aria-orientation')) === 'vertical';
  await attempt('the key Home', () => page.keyboard.press('Home'));
  await attempt('an arrow key', () => page.keyboard.press(upright ? 'ArrowUp' : 'ArrowRight'));
  await attempt('Shift and an arrow key', () => page.keyboard.press(upright ? 'Shift+ArrowUp' : 'Shift+ArrowRight'));
  await attempt('the key End', () => page.keyboard.press('End'));
}

// A finger on empty graph paper must still scroll the page.
async function checkPaper(page, cdp, fault) {
  const free = await page.evaluate(() => {
    const dock = document.querySelector('.dock');
    dock.scrollIntoView({ block: 'start' });
    const box = document.querySelector('.stage').getBoundingClientRect();
    for (const [a, b] of [[0.8, 0.8], [0.6, 0.85], [0.9, 0.5], [0.5, 0.9]]) {
      const place = { x: box.left + a * box.width, y: box.top + b * box.height };
      if (!document.elementFromPoint(place.x, place.y).closest('.handle')) return place;
    }
    return null;
  });
  const before = await page.evaluate(() => scrollY);
  await swipe(cdp, free, 0, -120);
  await page.waitForTimeout(300);
  if ((await page.evaluate(() => scrollY)) - before < 60) fault('a finger on empty graph paper does not scroll the page');
}

// The live numbers above the picture, as one text.
async function numbersOf(page) {
  return (await page.locator('.dock [data-live]').allInnerTexts()).join(' | ');
}

// Presses every chip and button of the experiment, moves every slider, then goes back to the start.
async function checkControls(page, fault) {
  const chips = page.locator('.controls .chip');
  for (let i = 0; i < await chips.count(); i++) {
    await chips.nth(i).click();
    if (!(await chips.nth(i).locator('input').isChecked())) fault(`chip ${i + 1} cannot be chosen`);
  }
  if (await chips.count() > 1) {
    await page.keyboard.press('ArrowLeft');
    if (await chips.last().locator('input').isChecked()) fault('the chips do not listen to the arrow keys');
  }
  const sliders = page.locator('.lab input[type=range]:not(.only-read)');
  for (let i = 0; i < await sliders.count(); i++) {
    const before = await sliders.nth(i).inputValue();
    const atEnd = await sliders.nth(i).evaluate((e) => e.value === e.max);
    await sliders.nth(i).focus();
    await page.keyboard.press(atEnd ? 'ArrowLeft' : 'ArrowRight');
    if ((await sliders.nth(i).inputValue()) === before) fault(`slider ${i + 1} does not listen to the arrow keys`);
  }
  for (const button of await page.locator('.controls .button').all()) {
    const before = await numbersOf(page);
    await button.click();
    await page.waitForTimeout(700);
    if ((await numbersOf(page)) === before) fault(`«${await button.innerText()}» changes nothing`);
    if ((await button.innerText()).trim() === page.say(WORDS.pause)) await button.click();
  }
  await page.locator('.dock').getByRole('button', { name: page.say(WORDS.reset) }).click();
}

// Runs in the page, as window.badWords(): the words of the pictures that lie on each other or are cut off at the edge.
function badWords() {
  // Where the letters stand: a text box also holds empty space above and below them.
  function placeOf(text) {
    const { left, right, top, height } = text.getBoundingClientRect();
    return { left, right, top: top + height * 0.28, bottom: top + height * 0.78 };
  }
  const isOver = (p, q) => Math.min(p.right, q.right) - Math.max(p.left, q.left) > 2 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 2;
  return [...document.querySelectorAll('.stage svg')].flatMap((picture) => {
    const box = picture.getBoundingClientRect();
    if (box.height < 20 || Math.abs(picture.viewBox.baseVal.height - box.height) > 1) return []; // it opens later, or it is opening now
    const texts = [...picture.querySelectorAll('text')]
      .filter((t) => t.textContent.trim() && t.checkVisibility({ visibilityProperty: true })).map((t) => [t.textContent, placeOf(t)]);
    return texts.flatMap(([a, p], i) => [
      ...(p.left < box.left - 1 || p.right > box.right + 1 || p.top < box.top || p.bottom > box.bottom + 3 ? [`«${a}» is cut off at the edge of the picture`] : []),
      ...texts.slice(i + 1).filter(([, q]) => isOver(p, q)).map(([b]) => `«${a}» and «${b}» lie on each other`),
    ]);
  });
}

// Puts the handles into every place, alone and in pairs, once for each chip, and looks at the words each time.
// Only where less motion is asked for: there every change is at its end at once.
async function checkWords(page, fault) {
  if (!(await page.locator('.stage svg').count())) return;
  const faults = await page.evaluate((resetName) => {
    const found = new Map();
    const valueOf = (handle) => handle.getAttribute('aria-valuetext');
    const press = (handle, key, shiftKey) => handle.dispatchEvent(new KeyboardEvent('keydown', { key, shiftKey, bubbles: true, cancelable: true }));
    // Moves a handle from one end to the other, in small or in big steps.
    function walk(handle, isBig, visit) {
      const more = handle.getAttribute('aria-orientation') === 'vertical' ? 'ArrowUp' : 'ArrowRight';
      press(handle, 'Home');
      for (let last = null, step = 0; valueOf(handle) !== last && step < 400; step++) {
        last = valueOf(handle);
        visit();
        press(handle, more, isBig);
      }
    }
    const reset = [...document.querySelectorAll('.dock button')].find((b) => b.innerText.trim() === resetName);
    const chips = [...document.querySelectorAll('.controls .chip input')];
    const handles = [...document.querySelectorAll('.handle')];
    for (const chip of chips.length ? chips : [null]) {
      const start = () => { reset.click(); chip?.click(); };
      const look = () => {
        for (const bad of window.badWords()) {
          if (!found.has(bad)) found.set(bad, `${bad}: ${[...handles.map(valueOf), chip?.closest('.chip').innerText.trim()].filter(Boolean).join(', ')}`);
        }
      };
      handles.forEach((one, i) => {
        start();
        walk(one, false, look);
        for (const other of handles.slice(i + 1)) {
          start();
          walk(one, true, () => walk(other, true, look));
        }
      });
    }
    reset.click();
    return [...found.values()];
  }, page.say(WORDS.reset));
  faults.forEach(fault);
}

async function checkExperiment(page, way, cdp, fault) {
  if (!(await page.locator('.stage svg').count())) return;
  const start = await numbersOf(page);
  for (const handle of await page.locator('.handle').all()) await checkHandle(page, cdp, handle, fault);
  await checkControls(page, fault);
  if (way.theme === 'dark') await checkWords(page, fault);
  if ((await numbersOf(page)) !== start) fault(`«${page.say(WORDS.reset)}» does not bring back the first numbers`);
  if (cdp) await checkPaper(page, cdp, fault);
}

/* ---------- the pieces of the text ---------- */

// Opens the hint of each task and lets the page show it. The page must notice that the task is done.
async function checkTasks(page, fault) {
  const rows = await page.locator('[data-task]').all();
  for (const [i, row] of rows.entries()) {
    const button = (name) => row.locator('.task-help').getByRole('button', { name, exact: true });
    if (await row.evaluate((e) => !e.classList.contains('is-done')) && await button(page.say(WORDS.hint)).count()) {
      await button(page.say(WORDS.hint)).click();
      if (!(await row.locator('.hint-line').isVisible())) fault(`task ${i + 1}: the hint does not open`);
      await button(page.say(WORDS.show)).click();
    }
    await row.and(page.locator('.is-done')).waitFor({ timeout: 9000 }).catch(() => fault(`task ${i + 1} is not noticed`));
    if (!(await row.locator('.done-line.is-open').count())) fault(`task ${i + 1} opens no line`);
  }
}

// Walks through the step player, answers its questions, and walks back.
async function checkSteps(page, way, fault) {
  for (const player of await page.locator('.stepper').all()) {
    await player.getByRole('button', { name: page.say(WORDS.start) }).click();
    const all = await player.locator('.step-texts > li').count();
    for (let i = 1; i <= all; i++) {
      const now = player.locator('.step-texts > li.is-now');
      if (!(await player.locator('.step-count').innerText()).includes(`${i}/${all}`)) fault(`step ${i} does not open`);
      if ((await now.innerText()).trim().length < 20) fault(`step ${i} shows no text`);
      const field = now.locator('.field input');
      if (await field.count()) {
        await field.fill('1');
        await page.keyboard.press('Enter');
        if (!(await now.locator('.after-answer').isVisible())) fault(`step ${i} does not answer`);
      }
      await page.waitForTimeout(80);
      if (way.theme === 'dark') for (const bad of await page.evaluate(() => window.badWords())) fault(`step ${i}: ${bad}`);
      if (i < all) await player.getByRole('button', { name: page.say(WORDS.nextStep) }).click();
    }
    await player.getByRole('button', { name: page.say(WORDS.back) }).click();
  }
}

// Works the practice question: every named mistake gets its own reply, the right answer opens the solution.
async function checkPractice(page, code, fault) {
  if (!code.PRACTICE || !(await page.locator('.practice').count())) return;
  const nextLine = page.locator('.example').getByRole('button', { name: page.say(WORDS.nextLine) });
  while (await nextLine.isVisible()) await nextLine.click();

  const { parts } = code.PRACTICE.make(1);
  for (const [name, part] of Object.entries(parts)) {
    const box = page.locator(`[data-part="${name}"]`);
    async function answer(value) {
      if (part.options) await box.getByRole('button', { name: writeGiven(value), exact: true }).click();
      else {
        await box.locator('input').fill(String(value));
        await page.keyboard.press('Enter');
      }
    }
    for (const { value } of part.mistakes ?? []) {
      await answer(value);
      if (!(await box.locator('.reply .not-yet').isVisible())) fault(`practice ${name}: ${value} is not called a mistake`);
      if ((await box.locator('.reply').innerText()).length < 25) fault(`practice ${name}: ${value} gets no explanation`);
    }
    await answer(part.answer);
    if (!(await box.locator('.reply .right').isVisible())) fault(`practice ${name}: the right answer ${part.answer} is not accepted`);
  }
  if (!(await page.locator('.solution').isVisible())) fault('the solution does not open after the right answers');

  const given = () => page.locator('.practice [data-q]').allInnerTexts();
  const first = await given();
  await page.locator('.practice').getByRole('button', { name: page.say(WORDS.oneMore) }).click();
  if (String(await given()) === String(first)) fault(`«${page.say(WORDS.oneMore)}» brings no new question`);
  if (await page.locator('.solution').isVisible()) fault('the solution of the new question is already open');
  await page.locator('.practice').getByRole('button', { name: page.say(WORDS.hint) }).click();
  await page.locator('.practice').getByRole('button', { name: page.say(WORDS.showSolution) }).click();
  if (!(await page.locator('.solution').isVisible())) fault(`«${page.say(WORDS.showSolution)}» does not open the solution`);
}

// Presses every option of every question, the right one last.
async function checkQuiz(page, fault) {
  for (const [i, question] of (await page.locator('[data-question]').all()).entries()) {
    const wrong = await question.locator('.option:not([data-right])').all();
    for (const option of [...wrong, question.locator('.option[data-right]')]) {
      await option.click();
      if ((await question.locator('.why:visible').count()) !== 1) fault(`question ${i + 1}: not exactly one explanation is open`);
    }
    if (!(await question.locator('.why:visible .right').count())) fault(`question ${i + 1}: the right option is not called right`);
  }
}

// Opens a glossary word, a reminder and the guess buttons, and closes what can be closed.
async function checkSmallPieces(page, fault) {
  for (const card of await page.locator('details').all()) {
    if (await card.getAttribute('open') === null) await card.locator('> summary').click();
    if (await card.getAttribute('open') === null) fault(`«${await card.locator('> summary').innerText()}» does not open`);
  }
  const guess = page.locator('.guess-buttons button').first();
  if (await guess.count() && await guess.isVisible()) {
    await guess.click();
    if (!(await page.locator('.guess-line').isVisible())) fault('the guess is not shown');
  }
  const word = page.locator('[data-term]:visible').first();
  if (!(await word.count())) return;
  await word.click();
  const box = await page.locator('.term-box').boundingBox();
  const width = page.viewportSize().width;
  if (!box || box.x < 0 || box.x + box.width > width) fault('the glossary pop-up does not fit on the screen');
  const link = await page.locator('.term-box a').evaluate((a) => a.href);
  if (!link.endsWith(`${BASE}pages/glossary/index.html#${await word.getAttribute('data-term')}`)) fault(`the glossary pop-up leads to ${link}`);
  await page.keyboard.press('Escape');
  if (await page.locator('.term-box').count()) fault('Escape does not close the glossary pop-up');
}

// Tries the buttons of the header.
async function checkHead(page, way, fault) {
  if (!(await page.locator('#site-head').count())) return;
  const root = (key) => page.evaluate((k) => document.documentElement.dataset[k], key);
  const theme = page.locator('#site-head .head-button').first();
  await theme.click();
  if ((await root('theme')) === way.theme) fault('the theme button does nothing');
  await theme.click();
  if (way.phone) await page.locator('.menu-button').click();
  const calm = page.getByRole('button', { name: page.say(WORDS.lessMotion) });
  if (!(await calm.isVisible())) fault('the menu does not open');
  if (await calm.isEnabled()) {
    await calm.click();
    if ((await root('motion')) !== 'less') fault('the switch for less motion does nothing');
    await calm.click();
  }
  if (way.phone) await page.locator('.menu-button').click();
}

// Taps every video box. Before the tap nothing is asked from another site.
async function checkVideos(page, asked, fault) {
  if (asked.length) fault(`asks another site before any tap: ${asked}`);
  if (await page.locator('.video').count() && !(await page.locator('main').innerText()).includes(page.say(WORDS.withoutVideos))) fault('nothing says that the lesson is complete without its videos');
  for (const box of await page.locator('.video[data-video]').all()) {
    await box.scrollIntoViewIfNeeded();
    await box.locator('.video-start').click();
    const player = box.locator('iframe');
    const src = (await player.count()) ? await player.getAttribute('src') : '';
    if (!src.startsWith('https://www.youtube-nocookie.com/embed/')) fault(`video ${await box.getAttribute('data-video')} opens no player`);
    const size = await player.boundingBox();
    if (size.width < 200 || size.height < 200) fault(`a player is only ${size.width} × ${size.height} px`);
  }
}

// Every link inside the site leads to a page and, with a #, to a place on it.
async function checkLinks(page, fault) {
  const links = await page.evaluate(() => [...new Set([...document.links].map((a) => a.href))].filter((h) => h.startsWith(location.origin)));
  const place = await page.context().newPage();
  for (const link of links) {
    const answer = await place.goto(link, { waitUntil: 'load' });
    if (answer && answer.status() !== 200) fault(`${link} answers ${answer.status()}`);
    const id = decodeURIComponent(new URL(link).hash.slice(1));
    if (id && !(await place.locator(`[id="${id}"]`).count())) fault(`${link}: there is no such place`);
  }
  await place.close();
}

/* ---------- the home page ---------- */

// Title, sentences, live numbers, picture and the first button are all on the first screen.
async function checkFirstScreen(page, fault) {
  const low = await page.evaluate(() => {
    const seen = [...document.querySelectorAll('h1, main > p, .readouts, .stage, .controls .button.primary')];
    return Math.max(0, ...seen.map((e) => e.getBoundingClientRect().bottom - innerHeight));
  });
  if (low > 0) fault(`the first screen is ${low.toFixed(0)} px too high`);
}

// Does the three things that the page asks for: by hand, step by step, by itself.
async function checkMachine(page, fault) {
  const done = (i) => page.locator('[data-task]').nth(i).and(page.locator('.is-done'));
  const noticed = (i, ms) => done(i).waitFor({ timeout: ms }).catch(() => fault(`task ${i + 1} is not noticed`));
  const [step, run] = await page.locator('.controls .button').all();
  const reset = page.locator('.dock').getByRole('button', { name: page.say(WORDS.reset) });

  await reset.click();
  for (const [name, presses] of [['b', 14], ['w', 6]]) {
    await page.getByRole('slider', { name, exact: true }).focus();
    for (let i = 0; i < presses; i++) await page.keyboard.press('ArrowUp');
  }
  await noticed(0, 500);
  const small = page.say({ hi: 'त्रुटि 1 तक', en: 'the error to 1.' });
  if (!(await page.locator('[data-task]').first().innerText()).includes(small)) fault('task 1 does not say how small the error became');

  await reset.click();
  for (let i = 0; i < 3; i++) await step.click();
  await noticed(1, 500);
  if (!(await page.locator('.trail').innerText()).includes('53.968')) fault('the trail does not list the error of the third press');

  await reset.click();
  await run.click();
  await noticed(2, 12000);
  if ((await run.innerText()).trim() === page.say(WORDS.pause)) await run.click();
  const rest = await numbersOf(page);
  await page.waitForTimeout(700);
  if ((await numbersOf(page)) !== rest) fault(`«${page.say(WORDS.pause)}» does not stop the machine`);
  await reset.click();
}

// Each door lights its own parts of the picture and leads to a place on the map.
async function checkDoors(page, lights, fault) {
  const doors = await page.locator('.door').all();
  if (doors.length !== 7) fault(`${doors.length} doors instead of 7`);
  for (const door of doors) {
    const name = await door.innerText();
    await door.click();
    const lit = await page.locator('.stage .layer:not(.is-dim)').evaluateAll((all) => all.map((e) => e.dataset.layer));
    const wanted = lights[await door.getAttribute('value')].filter((part) => part !== 'numbers');
    if (String(lit.sort()) !== String(wanted.sort())) fault(`«${name}» lights ${lit} instead of ${wanted}`);
  }
}

// The map shows every lesson once; only a built lesson is a link.
async function checkMap(page, fault) {
  const count = (selector) => page.locator(`#manchitra ${selector}`).count();
  const built = LESSONS.filter((lesson) => lesson.built).length;
  const sides = LESSONS.filter((lesson) => lesson.road === 'side').length;
  const wanted = { '.root-word': PARTS.filter((part) => part.note).length, '.stop': LESSONS.length, '.stop a': built, '.stop .soon': LESSONS.length - built, '.stop.is-side': sides, '.stop .ticks': built };
  for (const [selector, number] of Object.entries(wanted)) {
    if ((await count(selector)) !== number) fault(`the map has ${await count(selector)} × ${selector} instead of ${number}`);
  }
}

// A reader who comes back finds the place where they stopped, and can bring ticks from another device.
async function checkReturn(page, fault) {
  const has = async (text) => (await page.locator('main').innerText()).includes(text);
  if (!(await has(page.say({ hi: 'आरंभ से पहले', en: 'Before you start' })))) fault('a first-time reader does not see «आरंभ से पहले»');
  await page.evaluate(() => localStorage.setItem('ganit-marg:v1', JSON.stringify({ lessons: {}, last: { lesson: '2-1', piece: 'sutra' } })));
  await page.reload({ waitUntil: 'networkidle' });
  if (!(await has(page.say(stoppedAt('2.1', 'sutra'))))) fault('the place where the reader stopped is not shown');

  const all = { lab: [true, true, true], hand: 'done', quiz: [true, true, true], guess: null, at: '2026-01-01' };
  const box = page.locator('.code-box');
  await box.locator('summary').click();
  const reply = box.locator('.code-reply');
  await box.locator('.button').first().click();
  await reply.waitFor({ timeout: 1000 }).catch(() => fault('the copy button of the progress code gives no answer'));
  const field = box.locator('input');
  await field.fill('1234');
  await page.keyboard.press('Enter');
  if (!(await box.locator('.not-yet').isVisible())) fault('a wrong progress code gets no answer');
  const place = await reply.boundingBox();
  if (place.y < 0 || place.y + place.height > page.viewportSize().height) fault('the answer to a progress code is outside the screen');
  await field.fill(toCode({ lessons: { '1-2': all, '2-1': all }, last: null }));
  await page.keyboard.press('Enter');
  if (!(await box.locator('.right').isVisible())) fault('a right progress code gets no answer');
  if (!(await has(page.say(lessonsDone(2, LESSONS.length))))) fault('the ticks of a progress code do not arrive on the map');
}

async function checkHome(page, code, fault) {
  await checkMachine(page, fault);
  await checkDoors(page, code.LIGHTS, fault);
  await checkMap(page, fault);
}

/* ---------- the glossary, and an address that does not exist ---------- */

// Every word and symbol is there, the search keeps only what fits, and #tangent leads to that word.
async function checkGlossary(page, address, fault) {
  const words = () => page.locator('.word:visible').evaluateAll((all) => all.map((e) => e.id).sort().join(' '));
  const everything = TERMS.map((term) => term.key).sort().join(' ');
  const field = page.getByRole('searchbox');
  if ((await words()) !== everything) fault('the page does not show every word of the glossary');
  if ((await page.locator('.sign').count()) !== SYMBOLS.length) fault('the page does not show every symbol');
  if ((await page.locator('.whole-formula').count()) !== FORMULAS.length) fault('the page does not show every formula');

  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  if ((await page.locator('.search').boundingBox()).y < -1) fault('the search field does not follow the reader down the page');
  for (const [typed, wanted] of [['slope', 'slope'], ['स्लोप', 'slope'], ['रेखा', 'secant tangent'], ['डेल्टा', ''], ['zzz', '']]) {
    await field.fill('');
    await field.focus();
    await page.keyboard.type(typed);
    if ((await words()) !== wanted) fault(`the search for «${typed}» finds «${await words()}»`);
    if (wanted) {
      const row = await page.locator('.word:visible').first().boundingBox();
      if (row.y < 0 || row.y > page.viewportSize().height / 2) fault(`the search for «${typed}» leaves its result outside the screen`);
    }
  }
  if (!(await page.locator('.found').innerText()).includes(page.say({ hi: 'सूची में नहीं है', en: 'not in the list' }))) fault('a search without result says nothing');
  if (await page.locator('main h2:visible').count()) fault('a search without result leaves empty headings');
  await field.fill('डेल्टा');
  if ((await page.locator('.sign:visible').count()) !== 1) fault('the search does not find the symbol «डेल्टा»');
  await field.fill('');
  if ((await words()) !== everything) fault('an empty search does not bring all words back');

  await page.goto(`${address}#tangent`, { waitUntil: 'networkidle' });
  const [row, search] = [await page.locator('.word.is-wanted#tangent').boundingBox(), await page.locator('.search').boundingBox()];
  if (!row || row.y < search.y + search.height - 1 || row.y > page.viewportSize().height / 2) fault('#tangent does not lead to the word');
}

// A missing address, however deep, shows 404.html. Its links lead home, also on a github.io address.
async function checkMissing(context, origin, fault) {
  await context.route('https://someone.github.io/**', (route) => route.fulfill({ status: 404, contentType: 'text/html; charset=utf-8', body: read('404.html') }));
  const tab = await context.newPage();
  for (const [address, home] of [
    [`${origin}${BASE}lessons/9-9-nothing/deeper/index.html`, `${origin}/`],
    ['https://someone.github.io/Some-Site/a/b/c.html', 'https://someone.github.io/Some-Site/'],
  ]) {
    await tab.goto(address);
    for (const name of ['मुख्य पृष्ठ पर जाइए', 'Go to the home page']) {
      const link = tab.getByRole('link', { name });
      const leads = (await link.count()) ? await link.evaluate((a) => a.href) : 'nowhere';
      if (leads !== home) fault(`on ${address} the link «${name}» leads to ${leads}`);
    }
  }
  await tab.close();
}

/* ---------- one page, one way ---------- */

async function tryPage(browser, origin, page, way, language) {
  const faults = [];
  const fault = (text) => faults.push(text);
  const context = await browser.newContext({
    viewport: { width: way.width, height: way.height }, hasTouch: way.phone, isMobile: way.phone,
    colorScheme: way.theme, reducedMotion: way.theme === 'dark' ? 'reduce' : 'no-preference',
  });
  // The players themselves are not tried here: an empty page stands in for YouTube.
  await context.route('https://www.youtube-nocookie.com/**', (route) => route.fulfill({ contentType: 'text/html', body: '<title>player</title>' }));
  await context.addInitScript({ content: `window.badWords = ${badWords}; window.readPage = ${readPage};` });
  if (language !== 'hi') await startIn(language, context); // Hindi needs no choice
  const tab = await context.newPage();
  tab.setDefaultTimeout(5000);
  tab.say = (words) => words[language];
  const asked = [];
  tab.on('request', (r) => { if (!r.url().startsWith(origin) && !/^(data|blob):/.test(r.url())) asked.push(r.url()); });
  tab.on('response', (r) => { if (r.status() >= 400 && page.path !== '404.html') fault(`${r.url()} answers ${r.status()}`); });
  tab.on('pageerror', (e) => fault(`error: ${e.message}`));
  tab.on('console', (m) => { if (['error', 'warning'].includes(m.type())) fault(`console: ${m.text()}`); });

  const address = `${origin}${BASE}${page.path}`;
  const shot = (name, full) => tab.screenshot({ path: `${SHOTS}${page.path.replace(/\/?index\.html$/, '').replaceAll('/', '-') || 'home'}-${way.name}-${language}-${name}.png`, fullPage: full });
  const code = await codeOf(page);
  const isHome = page.path === 'index.html';
  try {
    await tab.goto(address, { waitUntil: 'networkidle' });
    await tab.evaluate(() => document.fonts.ready);
    await shot('1-first', false);
    if (isHome) await checkFirstScreen(tab, fault);
    await checkWidth(tab, way, fault);
    await checkTargets(tab, fault);
    await checkTexts(tab, fault);
    await checkLanguage(tab, language, fault, { withReload: true });
    await checkHead(tab, way, fault);
    await checkExperiment(tab, way, way.phone ? await context.newCDPSession(tab) : null, fault);
    await checkSmallPieces(tab, fault);
    if (isHome) await checkHome(tab, code, fault);
    if (page.path === 'pages/glossary/index.html') await checkGlossary(tab, address, fault);
    if (page.path === '404.html') await checkMissing(context, origin, fault);
    await checkTasks(tab, fault);
    await checkSteps(tab, way, fault);
    await checkPractice(tab, code, fault);
    await checkQuiz(tab, fault);
    if (way.theme === 'dark') await checkWords(tab, fault); // again, now that every graph is open
    await checkLanguage(tab, language, fault); // again, now that every answer is open
    await checkTargets(tab, fault);
    await checkWidth(tab, way, fault);
    await tab.evaluate(() => scrollTo(0, 0));
    await shot('2-tried', true);
    await checkVideos(tab, asked, fault);
    if (way.name === 'phone-light' && language === 'hi') await checkLinks(tab, fault);
    if (isHome) await checkReturn(tab, fault);
    if (page.path.startsWith('lessons/')) {
      await tab.reload({ waitUntil: 'networkidle' });
      const kept = await tab.locator('.task.is-done').count();
      if (kept !== 3) fault(`after a reload only ${kept} tasks are ticked`);
      if ((await tab.locator('#site-head .ticks .is-done').count()) !== 3) fault('after a reload the three ticks of the lesson are not all there');
    }
  } catch (error) {
    fault(`stopped: ${error.message.split('\n').slice(0, 4).join(' | ')}`);
    await shot('9-stopped', false).catch(() => {});
  }
  await context.close();
  return [...new Set(faults)];
}

/* ---------- all pages ---------- */

let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)('playwright'));
} catch {
  console.log('NOT CHECKED: no browser on this machine');
  process.exit(3);
}

// The words after the command choose languages, screens and pages. What they do not speak of is tried whole.
const words = process.argv.slice(2);
function chosen(all, fits) {
  const found = all.filter((one) => words.some((word) => fits(one, word)));
  return found.length ? found : all;
}
const languages = chosen(LANGUAGES, (language, word) => language === word);
const ways = chosen(WAYS, (way, word) => way.name.includes(word));
const pages = chosen(allPages(), (page, word) => !LANGUAGES.includes(word) && (page.path === 'index.html' ? 'home' : page.path).includes(word));
await mkdir(SHOTS, { recursive: true });
const server = await startServer(0);
const origin = `http://localhost:${server.address().port}`;
const browser = await chromium.launch();
const jobs = pages.flatMap((page) => ways.flatMap((way) => languages.map((language) => ({ page, way, language }))));
let bad = 0;

async function work() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const faults = await tryPage(browser, origin, job.page, job.way, job.language);
    if (faults.length) bad += 1;
    console.log(`${faults.length ? 'FAULT' : 'ok   '} ${job.page.path} ${job.way.name} ${job.language}${faults.map((text) => `\n      ${text}`).join('')}`);
  }
}
await Promise.all(Array.from({ length: AT_ONCE }, work));
await browser.close();
server.close();
console.log(bad ? `${bad} tries found faults` : `all fine; now look at the pictures in ${SHOTS}`);
process.exitCode = bad ? 1 : 0;
