# Shared rules and shared pieces

Read this file after `PLAN.md` and before any lesson file. It holds everything that is true for more than one page: how to read a lesson spec, the folders, the page skeleton, the look, the shared code, the home page, the tests and the checklists. `plan/glossary.md` holds the words.

Contents: 1 How to read a lesson spec · 2 Folders and files · 3 A lesson page · 4 The look · 5 Shared interface pieces · 6 Shared maths functions · 7 A lesson's own code · 8 Formulas · 9 Numbers and text · 10 Videos · 11 Progress · 12 Home page · 13 Other pages · 14 Tests and tools · 15 Publishing · 16 Checklists

---

## 1. How to read a lesson spec

Every lesson in `plan/1-…` to `plan/8-…` has the same ten items: (1) goal and needs, (2) opening question, (3) experiment, (4) formula, (5) by hand, (6) where in AI, (7) videos, (8) three questions, (9) known answers, (10) closing line.

**Marks used in the lesson files**

| Mark | Meaning | What the builder does |
|---|---|---|
| `«…»` or a `>` quote block in Hindi | Exact Hindi text of the page | Copy it as it is. Fix only a plain typing slip, and say so in the stage report. Its English half is written while building (below). |
| `{key=value}` | A computed number. `value` is what the reader must see. | Compute it in `lesson.js` (`N()`), show it through `data-n="key"`, test it against the table in item 9. |
| a plain numeral in the text | A given number of the lesson (listed under "Given" in item 9) | Put it in `GIVEN` in `lesson.js`; it also reaches the page through `data-n`. |
| `\val{key}{value}` in TeX | A number inside a formula | See section 8. |
| "done when" | A condition on the experiment's state | Write it as a pure function in `TASKS`; test it with the witness (section 7). |
| "to confirm" | A fact that could not be checked while planning (mostly video times) | Check it in the stage; if it is wrong, fix the data and report it. |

**The English half.** The site is in Hindi and in English (section 3.3), but the lesson files hold only the Hindi text. While building a lesson, the builder writes its English half: the same sentences, the same numbers, the same marked words, by the rules at the end of part F of `plan/glossary.md`.

**What is fixed and what is free.** Fixed: the Hindi text, every number, the names of terms, the task conditions, the order of the nine pieces, the file layout, the names and signatures in section 6, the colour tokens. Free: the exact drawing of a picture inside its rules, CSS details, code inside functions, the wording of the English text inside its rules, the wording of code comments (plain English, written for a beginner who will read the file).

**If the plan is wrong.** If a number in the plan does not match what the code computes, the code's maths decides only after a second look: re-read the definition in section 6 and the lesson's item 9. If the plan is still wrong, keep the computed number, change the sentence as little as possible, and list the change in the stage report. Never type a number to make a test pass.

---

## 2. Folders and files

```
index.html                 home page: the learning machine, the doors, the map
home/                      the home page's own code: machine.js (pure: numbers, steps, tasks), machine.test.js, lab.js (picture, buttons, doors), visit.js (a reader who comes back)
404.html                   "page not found" + link home, in both languages at once (its own few styles; a small script finds the site's folder, section 15)
.nojekyll                  empty; tells GitHub Pages to serve files as they are
package.json               { "type": "module", "private": true, "scripts": { "test": "node --test" } }  no dependencies
README.md                  how to open the site on a computer, run the tests, publish
PLAN.md  plan/             this plan
assets/
  css/site.css             all styles: tokens, type, layout, pieces (one file, sections marked by comments)
  fonts/                   Mukta-Regular.woff2, Mukta-SemiBold.woff2, Baloo2-Bold.woff2, Kalam-Regular.woff2, OFL-*.txt
  vendor/katex/            katex.min.js, katex.min.css, fonts/*.woff2, LICENSE   (KaTeX 0.19.1, copied unchanged)
  icon.svg                 the small picture in the browser tab
  data/
    lessons.js             the 36 lessons and the extra pages (section 11)
    glossary.js            the terms of plan/glossary.md, part B
    videos.js              every video the site shows (section 10)
    sources.js             outside sources that pages cite
  js/
    theme-first.js         a few lines, loaded as a classic script in <head>: sets the stored language and theme before the first paint
    maths/                 pure functions, no page access (section 6); each file has a *.test.js beside it
    ui/                    pieces that touch the page (section 5)
lessons/
  2-1-derivative/
    index.html             the page: all its text lives here, in Hindi and in English (section 3.3)
    lesson.js              pure: given numbers, start state, derive, tasks, numbers for the text, practice
    lab.js                 draws the experiment and listens to finger, mouse and keys
    lesson.test.js         known answers of item 9 + the witness test
  …one folder per lesson, named as in PLAN.md
pages/
  start/                   «आरंभ से पहले»: short check of school basics (spec in plan/1-foundations.md)
  glossary/                «शब्दावली और प्रतीक»: every term, and how to read each symbol aloud (list.js draws it from glossary.js, search.js finds words)
  check/                   «अपनी जाँच»: the four hand skills, after lesson 8.3 (spec in plan/8-putting-it-together.md)
  next/                    «आगे क्या»: Python on the sister course, then the Zero to Hero videos
  sources/                 «स्रोत»
  kit/                     «नमूना पृष्ठ»: every shared piece once, for checking the look (linked from the footer)
tests/
  site.test.js             structure checks over every page (section 14)
  languages.test.js        every text stands there in both languages, with the same numbers (section 14)
  hindi.test.js            word and punctuation rules over every Hindi text (section 14)
  english.test.js          the same for every English text (section 14)
  plan.test.js             the ticks in PLAN.md agree with the folders and with lessons.js (section 14)
  glossary.test.js         glossary.js and words.js say exactly what plan/glossary.md says (parts B to E)
  pages.js, html.js, hindi-rules.js, english-rules.js, plan-tables.js, nearly.js   helpers of the tests; *.test.js beside them test the helpers and the tools
tools/
  serve.mjs                tiny static server for http://localhost:8000/ganit-marg/ (Node built-ins only)
  check-pages.mjs          opens every built page in a browser and tries it (section 14); a checking tool, not part of the site
  check-trouble.mjs        tries what seldom happens: no storage, a lost file, very large text, a slow line (section 14)
  check-videos.mjs         asks YouTube's oEmbed for every id in videos.js (section 10)
  write-preloads.mjs       writes the <link rel="modulepreload"> lines into every page; run it after a new page or a changed import
```

Names to avoid: `node --test` also runs any file called `test.js`, `test-*.js`, `*-test.js`, `*_test.js` and every file in a folder called `test`. So a tool is never called `test-videos.mjs`, and no folder is called `test`.

Rules for all files:

- Plain HTML, CSS and JavaScript modules (`<script type="module">`). No framework, no bundler, no build step, no server code, no login, no tracking, no analytics, no cookies. Nothing is loaded from another site except a YouTube player after a tap.
- Only relative links and paths (`../../assets/css/site.css`), so the site works under any address. Never start a path with `/`.
- A lesson folder holds only that lesson. A thing used by two pages moves to `assets/`.
- Maths never lives in `lab.js` or in `assets/js/ui/`. Drawing code never lives in `assets/js/maths/` or in `lesson.js`.
- Files are written for a learner to open and follow: short functions, plain names, one comment above each function saying what it does. No clever one-liners, no minified code outside `assets/vendor/`.
- Every page is opened through `http://localhost:8000/ganit-marg/` (run `node tools/serve.mjs` in the repository folder; the made-up folder name copies the shape of the published address, so a path that wrongly starts with `/` fails here too). Never test by double-clicking a file: modules and the video player fail that way.

---

## 3. A lesson page

### 3.1 The nine pieces, in order

Each piece is a `<section>` with this id and this `<h2>` (Hindi and English):

| # | id | Heading | What it holds |
|---|---|---|---|
| 1 | `prashna` | प्रश्न · Question | A real question in 2 or 3 lines and guess buttons. The guess is stored; the verdict comes later, where the lesson spec says. |
| 2 | `prayog` | प्रयोग · Experiment | The experiment: stage, controls, live read-outs, the three tasks. It fills most of the first screen. |
| 3 | `kya-hua` | क्या हुआ · What happened | 3 to 6 short steps in the step player; a step may move the experiment to a stated state. |
| 4 | `sutra` | सूत्र · Formula | The formula, how to read it aloud, the meaning of each symbol, one line "with these numbers" that follows the experiment. |
| 5 | `haath-se` | हाथ से · By hand | A worked example shown line by line, then one practice question with a different story. |
| 6 | `ai-mein` | AI में कहाँ · Where in AI | Where the idea sits in a model: the model map with one station lit, and 2 to 4 sentences. |
| 7 | `video` | वीडियो · Videos | Two main videos (one Hindi where one exists, one animated), each with one line on what to look for; extras folded away. |
| 8 | `jaanch` | जाँच · Check | Three questions. Every option has its own explanation. |
| 9 | `ek-pankti` | एक पंक्ति में · In one line | The idea in one sentence, the Sanskrit note where the glossary has one, the next lesson. |

Above piece 1: the lesson number, the title (plain phrase first, then the term), the line «term · English · English in Devanagari» (on the English page the English term, then the Hindi one), the honest time («लगभग 25 मिनट करने में, 12 मिनट देखने में»), and the reminder cards for the lessons it needs.

**Reminder card.** For each needed idea: a question first («ढाल कैसे निकालते हैं?»), a tap shows the two-line answer and a link to that lesson. Never a locked door: every lesson opens without the earlier ones.

**One idea per lesson.** If a builder feels a page needs a second experiment, the lesson spec already says so; otherwise there is one stage with one picture.

### 3.2 Layout

Phone first. The design width is 360 px; the smallest supported width is 320 px.

```
PHONE (portrait)                          LAPTOP (900 px and wider)
┌──────────────────────────┐              ┌───────────────────────────────────────────────┐
│ गणित मार्ग  [English] ◐ ☰│              │ गणित मार्ग · भाग 2 · पाठ 2.1 [English] ◐ मानचित्र │
│ 2.1  इसी क्षण की चाल     │              ├───────────────────────────────────────────────┤
│ [याद कीजिए: ढाल?]        │              │ 2.1 इसी क्षण की चाल: अवकलज                     │
│ 1 प्रश्न  (2-3 lines)     │              │ 1 प्रश्न …                      [अनुमान बटन]    │
│ [3] [6] [9]              │              ├──────────────────────────┬────────────────────┤
├──────────────────────────┤              │                          │ 2 प्रयोग: कार्य 1-3 │
│ read-outs: ढाल = 6.1      │  ← above     │        STAGE             │ 3 क्या हुआ: चरण     │
│ ┌──────────────────────┐ │    the       │   (sticky, 16:10,        │ 4 सूत्र + ऐसे पढ़िए  │
│ │       STAGE          │ │    picture   │    max 560 px high)      │                    │
│ │ (docked, rule below) │ │              │   read-outs above        │  (this column      │
│ └──────────────────────┘ │              │   controls below         │   scrolls)         │
│ [h=1][0.5][0.1][0.01]    │  ← controls  ├──────────────────────────┴────────────────────┤
│ कार्य 1 ○  कार्य 2 ○ …    │    under     │ 5 हाथ से   6 AI में कहाँ   7 वीडियो              │
├──────────────────────────┤              │ 8 जाँच     9 एक पंक्ति में   (one column, 68ch) │
│ 3 क्या हुआ  चरण 2/5       │              └───────────────────────────────────────────────┘
│ 4 सूत्र …                 │
│ 5 … 9 (plain flow)       │
└──────────────────────────┘
```

Rules:

- **First screen.** On a 360 × 640 phone the title, the question and the top of the stage are visible without scrolling; after one short scroll the read-outs, the whole stage and its controls fit in one screen and take a little over half of it. The picture is already true before the reader guesses; after the guess the question card shrinks to one line.
- **The dock.** Pieces 2, 3 and 4 sit in one container `.lab`. Inside it the stage and its control row are `position: sticky; top: 0`, so the picture stays while the tasks, the steps and the formula scroll under it. On phones the docked stage is `clamp(200px, 42svh, 340px)` high. The dock is switched off (plain flow) when the viewport is less than 560 px high, when a text field has focus (the on-screen keyboard is open), and in phone landscape. From piece 5 on, nothing is sticky.
- **Laptop.** From 900 px: two columns for pieces 2 to 4 (stage column 58%, sticky; text column 42%). Other pieces: one column, at most 68 characters wide. From 1280 px the page is centred with a maximum width of 1120 px.
- **Read-outs** (the live numbers) sit above the stage, never under the finger. They use the label form «ढाल: 6.1», not a sentence.
- **Controls** sit directly under the stage, in thumb reach. At most three controls per experiment. Every button, chip and handle is at least 44 × 44 px with at least 8 px between targets.
- **No sideways scroll** at any width from 320 px. A wide formula scrolls inside its own box.
- Touch: dragging a handle never scrolls the page; a finger on empty graph paper still scrolls it. Use the tested recipe in section 5 (CSS `touch-action` on a part of an SVG did not work).
- Never put `overflow-x: hidden` on anything around the dock: it stops the sticking. Where a guard against sideways scroll is needed, use `overflow-x: clip`.
- Inside each stage sits one plain line, removed by `lab.js` when it starts. CSS hides it until 1 second after everything has loaded (or 30 seconds, when the line never finishes), so that a slow line does not look like a fault: «प्रयोग नहीं चल रहा? पृष्ठ को फिर से खोलिए। इसे वेबसाइट के पते से खोलना है, फ़ाइल पर दो बार क्लिक करके नहीं।»
- Keyboard: every control is reachable with Tab; arrows move a handle or slider by one step, Shift + arrow by a big step, Home/End to the ends; Enter or Space presses. Focus is always visible (section 4.4).
- Screen readers: the stage has `role="group"` and a short `aria-label`; each handle is a `role="slider"` with `aria-valuetext` in the reader's language; read-outs are an `aria-live="polite"` region that speaks at most once per second.

### 3.3 Two languages on one page

The reader chooses between Hindi and English with a button in the header, on every page. The button carries the name of the other language («English» on the Hindi page, «हिंदी» on the English one). There is one page and one address for both: every text stands in the page twice, and the style sheet hides the half that `<html lang>` does not name. So a switch changes words and nothing else: the place on the page, the experiment, the ticks, the answers and a running video stay as they are.

```html
<p>
  <span class="hi">P पर दूरी <span data-n="s3">9</span> मीटर है।</span>
  <span class="en">The distance at P is <span data-n="s3">9</span> metres.</span>
</p>
<h2><span class="hi">प्रयोग</span><span class="en">Experiment</span></h2>
<div class="stage" role="group" aria-label="दूरी का ग्राफ़" data-en-aria-label="Graph of the distance">…</div>
```

1. **One element, two texts.** A paragraph, a heading, a list item, a button, a table cell exists once and holds the pair. What names or drives it (`id`, `value`, `data-task`, `data-reply` …) stands on that element. Numbers (`data-n`, `data-live`, `data-q`) and marked words (`data-term`) stand in both halves. Never write a whole block twice.
2. The Hindi half stands first, the English one directly after it. A short pair stands on one line, a long one on three.
3. What is the same in both languages (a number, `h = 0.5`, a formula without words) stands once, without a pair.
4. **Attributes** hold the Hindi, and the English stands beside them: `aria-label` and `data-en-aria-label`, the same for `placeholder` and `title`; `data-read` and `data-en-read`, `data-tex` and `data-en-tex` (section 8). The page's own title is `<title data-en="…">`. The description for search engines says both, Hindi first: `content="… · …"`.
5. **Words in a script** are a pair: `{ hi: 'बिंदु P', en: 'point P' }`. Every shared piece takes a pair wherever it takes a text. `pair((l) => …)` makes one by a rule.
6. **A picture** draws itself again after a switch, because the stage calls its `onResize` listeners. English words are often longer or shorter than the Hindi ones: look at every label at 360 px in both languages.
7. A Hindi word inside an English text carries `lang="hi"`, so that a screen reader says it in Hindi. (In texts that come from a script, `html.js` marks it by itself.)
8. **Hindi opens first.** The site does not guess from the language of the phone: many Indian phones are set to English although their owner prefers to read Hindi. The choice is remembered (section 11) and holds for all pages. `theme-first.js` sets it before the first paint.
9. After a switch the focus stays on the button, and a screen reader hears «यह पृष्ठ अब हिंदी में है।» or "This page is now in English."

`tests/languages.test.js` fails when a half is missing, stands in the wrong language, or holds other numbers or other marked words than its partner.

---

## 4. The look

**Idea: a maths notebook.** Data is written in pen; the model is drawn in colour pencil. Light theme: graph paper on a pale desk, ink text. Dark theme: slate and chalk. The experiment is the star of every page; nothing decorates. No hero banner, no stock pictures, no gradient, no drop shadow, no mascot, no stars, no confetti, no sounds, no streaks, no scores.

### 4.1 Colour tokens

Define these as CSS custom properties on `:root` (light) and `[data-theme="dark"]`. Default theme follows `prefers-color-scheme`; the header toggle («उजला रूप» / «गहरा रूप») stores the choice, and `assets/js/theme-first.js` (a classic script in `<head>`, a few lines) sets `lang` and `data-theme` before the first paint, so the page never flashes in the wrong language or theme. No other colour value may appear in lesson code.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#eef3f9` | `#151c1f` | page |
| `--stage` | `#fafcff` | `#1e282b` | experiment panel (graph paper, slate) |
| `--raised` | `#ffffff` | `#28353a` | raised panel: hairline border, no shadow |
| `--ink` | `#16213a` | `#eef0e8` | body text |
| `--muted` | `#4a5873` | `#a9b5b2` | secondary text, ticks |
| `--grid` | `#dde6f1` | `#2a373b` | minor grid lines |
| `--grid-strong` | `#bccbdf` | `#3b4b50` | major grid lines |
| `--line` | `#56657f` | `#8a9a99` | axes, control outlines |
| `--border` | `#76859f` | `#748585` | panel borders |
| `--focus` | `#16213a` | `#eef0e8` | 3 px focus ring |
| `--focus-gap` | `#fafcff` | `#151c1f` | 2 px gap inside the ring |
| `--select-bg` | `#d5dfed` | `#35464c` | selected chip: this wash + 2 px `--ink` outline |
| `--c-input` | `#225fbb` | `#4a86be` | input: marks |
| `--c-input-ink` | `#225fbb` | `#6ba8e2` | input: text |
| `--c-input-soft` | `#d9e7fe` | `#253a4e` | input: fill |
| `--c-param` | `#cb730f` | `#c89404` | parameter: marks |
| `--c-param-ink` | `#975408` | `#cf9a17` | parameter: text |
| `--c-param-soft` | `#fee0c9` | `#43361b` | parameter: fill |
| `--c-output` | `#049387` | `#1ab6a0` | output: marks |
| `--c-output-ink` | `#0a736a` | `#21b9a3` | output: text |
| `--c-output-soft` | `#c6f1ea` | `#1a4039` | output: fill |
| `--c-slope` | `#9d58f7` | `#a67afc` | slope: marks |
| `--c-slope-ink` | `#843ad9` | `#b18ffc` | slope: text |
| `--c-slope-soft` | `#eae1fe` | `#3a334d` | slope: fill |
| `--c-error` | `#c31530` | `#dc565d` | error and loss: marks |
| `--c-error-ink` | `#c31530` | `#fd797c` | error: text |
| `--c-error-soft` | `#fedddb` | `#4d2e2e` | error: fill |
| `--c-truth` | `#16213a` | `#eef0e8` | real data points (= ink) |
| `--c-class-a` | `#7e2a79` | `#ffa2f0` | class क dots |
| `--c-class-a-soft` | `#ecc1e7` | `#4a2c45` | class क region |
| `--c-class-b` | `#ffe27a` | `#f3e45e` | class ख marks |
| `--c-class-b-soft` | `#fef1a1` | `#544f1c` | class ख region |
| `--s-ok` | `#1d6a2c` | `#7edc8e` | "right": solid chip |
| `--s-ok-on` | `#ffffff` | `#151c1f` | text on that chip |
| `--s-neutral` | `#4a5873` | `#a9b5b2` | "not yet" and "hint": border |
| `--s-neutral-soft` | `#e3e9f2` | `#2c393d` | their fill |

These values were found by a computed search and passed a colour-blindness check for every pair of the five role colours, in both themes (all pairs at least 9.5 apart under simulated colour blindness, at least 16 for normal vision; body text at least 11:1). **Changing one value breaks the check.** Not tested: real phones, sunlight, print.

### 4.2 One colour per idea, and a second cue each time

The same five roles in every lesson. Colour is never the only cue: each role also has a letter or word, a marker shape and a line style.

| Role | Colour | Letter or word in the picture | Marker | Line |
|---|---|---|---|---|
| input | blue | x (or the lesson's input letter) | hollow ring, 3 px stroke | thin solid, 1.5 px |
| parameter | orange | w, b | diamond with a centre dot (it is a handle) | solid, ends in the diamond |
| output | teal | y | filled square | thick solid, 3 px |
| slope | violet | ढाल (slope), Δ | right-angle step ending in an arrowhead | dashed `6 4`, 2 px |
| error, loss | red | त्रुटि (error) | I-beam bar with end caps; squares get 45° hatching | round dots, 2.5 px |
| real data | ink | none | filled ink dot with a 2 px stage-coloured ring | none |
| class क, class ख (in English a, b) | plum, yellow | क, ख (a, b) | filled circle; triangle with a 1.5 px ink outline | none |

Rules that keep this honest:

1. **Role-coloured text always carries its letter or name** («w = 0.7», never a bare orange 0.7). The text colours cannot be told apart by colour alone.
2. Marks use the strong step (`--c-…`), text the `-ink` step, fills the `-soft` step. On a soft chip, the glyph and border use `-ink`.
3. A third series of the same kind (three curves in 1.3, three bars in 6.1) is told apart by line style and a direct label, not by a new colour.
4. Class ख is always a triangle with an ink outline; never show it as plain dots beside real-data dots.
5. Labels sit inside the picture, next to the thing they name, at least 16 px. No legend box unless the lesson spec asks for one.
6. Grid lines are faint on purpose and are drawn only on `--stage`.

### 4.3 Status: right, not yet, hint

Only "right" has a colour. A wrong answer is never red, never a cross.

| State | Look | Icon and word |
|---|---|---|
| right | solid `--s-ok` chip, `--s-ok-on` text | ✓ सही · ✓ Right |
| not yet | `--s-neutral-soft` fill, dashed `--s-neutral` border, `--ink` text | ↻ अभी नहीं · ↻ Not yet |
| hint | same fill, dotted border | ? संकेत · ? Hint |

Status chips stay outside the stage and always carry icon and word. Feedback names what happened («कार्य 1 पूर्ण: ढाल 6.01 तक पहुँची।»); it never praises («शाबाश», «वाह») and never scolds.

### 4.4 Type

Four font files, all SIL Open Font License 1.1, stored in `assets/fonts/` with their licence texts. Take the sources from the `google/fonts` repository on GitHub (`ofl/mukta`, `ofl/baloo2`, `ofl/kalam`) and subset them once (commands in the README of `assets/fonts/`): Devanagari block U+0900–097F, Basic Latin, `₹ × ÷ − ± ≤ ≥ ≠ ≈ → Σ √ ∞ ∂ · ° ² ³ ½ π`, curly quotes, dashes, U+200C, U+200D, U+25CC; keep all layout features (`--layout-features='*'`), no hinting, woff2. Expected sizes: Mukta 400 about 72 KB, Mukta 600 about 77 KB, Baloo 2 700 about 82 KB (first cut a static 700 instance from the variable file), Kalam 400 about 62 KB.

| Use | Family and weight | Size / line height |
|---|---|---|
| body text | Mukta 400 | 18 px / 1.7 (never below 1.45) |
| emphasis, buttons, labels | Mukta 600 | 16 to 18 px / 1.3, at least 6 px padding above and below |
| headings | Baloo 2 700 | h1 `clamp(28px, 6vw, 40px)` / 1.4; h2 24 px / 1.4 |
| short handwritten notes inside pictures, the closing line | Kalam 400 | 18 px / 1.5 |
| formulas | KaTeX fonts; Hindi words inside formulas fall back to Mukta | 1.1 em |

- Font stack: `Mukta, "Noto Sans Devanagari", sans-serif`. `font-display: swap`. Preload only Mukta-Regular.
- Numbers that change use `font-variant-numeric: tabular-nums`. Never show a changing number in Kalam (it has no fixed-width digits).
- No clipping of Devanagari: no `overflow: hidden` on a line of text, no line height under 1.3 anywhere.
- `∇` and arrows are not in these fonts: write them only inside KaTeX or as SVG.
- Text is never smaller than 16 px. No all-capital labels, no letter-spacing on Devanagari.

### 4.5 Shapes and spacing

- Spacing steps: 4, 8, 12, 16, 24, 32, 48 px. Side padding 16 px on phones.
- The page is paper: sections are not cards. A section starts with its number in a small ink circle and the heading; a hand-ruled 1 px `--border` line closes it. The nine numbers are real order, so they are shown.
- Panels that need an edge (stage, formula box, video box, quiz option) have a 1 px `--border` line and 6 px corners. Chips and buttons have 22 px corners (full pill at 44 px height).
- Buttons: primary = `--ink` fill with `--paper` text; secondary = 1.5 px `--line` outline. Role colours are never used for buttons.
- Focus: 3 px `--focus` ring with a 2 px `--focus-gap` gap, on every focusable thing, in both themes.

### 4.6 Motion

- Nothing moves unless the reader acts. No entrance effects, no hover effects that move.
- An animation that explains (the line taking a step, a ball rolling downhill) has «चलाइए» and «रोकिए», a speed choice «चाल: धीमी, सामान्य, तेज़», and can always be stepped by hand with «अगला चरण».
- With `prefers-reduced-motion: reduce`, or the header switch «कम हलचल», animations jump to their end state and every result is still reachable step by step.
- A value never changes silently: when a control moves, a faint ghost of the previous position stays until the next move, so the reader sees what changed.

---

## 5. Shared interface pieces (`assets/js/ui/`)

Each piece is one file with one job. **The calls below are those of the finished code** (stage 1). The sample page (`pages/kit/`) uses every piece once; lesson 2.1 shows them working together, so a new lesson starts as a copy of its four files. All text stands in `index.html`, in both languages; a piece only brings it to life. All pieces work by touch, mouse and keyboard and carry labels for screen readers. **Wherever a call takes a text, it takes a pair `{ hi: '…', en: '…' }`** (section 3.3); the table writes `{ hi, en }` for it. A text that is the same in both languages (`'P'`, `'0.5'`) may stand alone.

| File | Job | Call |
|---|---|---|
| `lesson-page.js` | Everything on a lesson page except its experiment: the page shell, the guess, formulas, practice, quiz, videos and the model map. | `const { guess } = initLessonPage({ lessonId: '2-1', numbers: N(), practice: PRACTICE.make })`; `guess()` gives the chosen value or null |
| `page.js` | The shell of every page: header (site name to home, the lesson's three ticks, language button, theme switch, motion switch, map, glossary), footer (the pages that are built), previous and next lesson, filling of `data-n` and `data-time`, links, glossary pop-ups, the place where the reader stopped. The page holds `<header id="site-head">` with the site's name, `<main>` and `<footer id="site-foot">`. | `initPage({ numbers: N() })` on a page that is not a lesson |
| `language.js` | The reader's language. Keeps it, and changes what the style sheet cannot reach: attributes, the page's title and, through `onLanguage`, the words in pictures. | `language()` gives `'hi'` or `'en'`; `inLanguage(words)` one text out of a pair, for places that hold only one; `pair((l) => …)`; `setInBoth(element, 'aria-label', words)`; `onLanguage(redraw)` |
| `stage.js` | Graph paper as SVG. 1 SVG unit = 1 CSS pixel (it redraws when the box changes size), so text sizes are true. Draws grid, axes, numbers and axis names; gives scale functions and named layers. | `const st = makeStage(svg, { x: [0, 8], y: [0, 25], grid: { x: 1, y: 5 }, names: { x: { hi, en }, y: { hi, en } }, format: { x: v => … }, area: (width, height) => ({ left, top, right, bottom }) })`; then `st.X(3)`, `st.Y(9)`, `st.fromX(px)`, `st.fromY(px)`, `st.box`, `st.layer('curve', { clip: true })`, `st.curve(f)` (the path of a function), `st.light(['curve'])` (dims the other layers; `null` lights all), `st.onResize(draw)` (also runs after a change of language). `format: { x: null }` writes no numbers on that axis. |
| `drag.js` | A handle on a stage: a 44 px hit area, finger, mouse and keys, snapping, `role="slider"`. Built by the recipe under this table. A handle whose point leaves the picture waits at its edge. | `const handle = makeHandle(st, { role: 'input', label: { hi, en }, at: () => [state.t, d.p], move: (x, y) => set({ t: x }), limits: { x: [0, 7] }, snap: { x: 0.1 }, keys: { step: 0.1, big: 1 }, say: () => ({ hi, en }), onStart: byHand })`; `handle.update()` after every change |
| `slider.js` | A native range input with its label and live value in label form («दर: 0.1»). | `makeSlider(el, { label: { hi, en }, min: 0, max: 1.2, step: 0.05, value: 0.1, format: v => formatShort(v), onInput: v => set({ rate: v }) })` |
| `chips.js` | A row of pill buttons where one is chosen (a radio group). For exact values that a finger cannot set by dragging. | `const chips = makeChips(el, { label: { hi, en }, options: [{ value: 1, text: 'h = 1' }, { value: 0.5, text: '0.5' }], value: 1, onPick: h => set({ h }) })`; `chips.set(0.5)` |
| `readout.js` | The live numbers above the picture: every `<span data-live="slope">`. A screen reader hears them at most once in a second. | `const show = initReadouts(el)`; `show(readings(state))` |
| `tasks.js` | The task list: `<ol class="tasks">` with three `<li data-task>`, each with its text, a `.hint-line` and a `.done-line` (or several with `data-when`, one for each prediction made in a `data-predict` group). It adds the state mark, «संकेत» and, after the hint was opened, «दिखाइए» (plays the witness), and writes «कार्य 1 पूर्ण:» ("Task 1 done:") itself. Tasks complete in order. The experiment is never locked. | `const tasks = initTasks(el, { tasks: TASKS, witness: WITNESS, lessonId: '2-1', apply: set, onDone: draw })`; after every change `tasks.check(state, d)`; `tasks.isDone(0)`. What moves the picture without the reader (the steps of «क्या हुआ») runs inside `tasks.quietly(() => set(…))` and ticks nothing. On the home page `inOrder: false`. |
| `stepper.js` | The step player of «क्या हुआ»: one text at a time from `<ol class="step-texts">`, «पीछे» and «अगला चरण», a counter «चरण 2/5». A step may set a state, choose one of its lines (`pick`), or first ask for a number and show its line `.after-answer` after any answer (`ask`). | `makeStepper(el, { steps: [{ state: { t: 3, h: 1 } }, { ask: { answer: 6.1, places: 1 } }, { pick: () => guess() ?? 'none' }], onStep: step => set(step.state) })` |
| `guess.js` | The guess at the start: after the tap the question shrinks to one line. Nothing is said about right or wrong. | started by `lesson-page.js` |
| `formula.js` | Draws every `data-tex` with KaTeX (section 8), adds the reading for screen readers, puts live numbers into `\val`; after a change of language it draws the formulas again. | started by `lesson-page.js`; `setValues({ slope: '6.01', h: '0.01' })` |
| `practice.js` | Hand practice: opens the worked example line by line; fills `data-q`; checks a typed answer (digits in either script, commas, the rounding rule of section 9) or a pressed option; answers a named mistake with its own `<p data-reply="…">`; «संकेत», then «हल दिखाइए»; «एक और प्रश्न». | started by `lesson-page.js`; the numbers come from `PRACTICE.make(seed)` (section 7) |
| `quiz.js` | Three questions `<div data-question>`; each option is a button with its explanation `<p class="why">`; `data-right` marks the right one. Any number of tries. | started by `lesson-page.js` |
| `video.js` | The video box (section 10): every `<div class="video" data-video="ID">`. A reader of English gets the English video first. | started by `lesson-page.js` |
| `term.js` | A glossary pop-up for `<span data-term="derivative">`: the name in the reader's language, then in the other one, the plain meaning, a link to the word on the glossary page. In Hindi also the English word in Devanagari. | started by `page.js` |
| `modelmap.js` | The model map: two rows of stations with one lit. Running: `पाठ → टोकन → सदिश → [अवधान + छोटा नेटवर्क] × कई परतें → स्कोर → सॉफ़्टमैक्स → अगला टोकन`. Training: `हानि → ढालें पीछे की ओर → छोटा कदम → दोहराइए`. Each station links to its lesson and stands there in the reader's language. | `<div data-lit="slopes"></div>` in «AI में कहाँ»; station ids: `text, tokens, vectors, attention, network, scores, softmax, next, loss, slopes, step, memory` |
| `link.js` | Links between pages. `<a data-lesson="1-2">`, `<a data-lesson="1-2#jaanch">` and `<a data-page="glossary">` get their address; when the target is not built, the words «(शीघ्र आ रहा है)» ("coming soon") follow instead. | filled by `page.js`; in code: `lessonAddress('2-1', 'sutra')`, `pageAddress('glossary', 'slope')`, `mapAddress()` |
| `progress.js` | Reads and writes progress (section 11). Fires the event `progress` on the document. | `mark('2-1', 'lab', 0)`; `summary()`; `toCode()`; `addCode(text)` |
| `map.js` | The map of lessons on the home page (section 12). | `drawMap(el, summary().lessons)`; `drawShortRoad(el)` |
| `words.js` | Every interface word that more than one page uses, as a pair, copied from `plan/glossary.md` part C, and the names of the nine pieces. | `WORDS.hint` is `{ hi: 'संकेत', en: 'Hint' }`; `WORDS.reset`, `PIECES`, `stepCount(2, 5)` |
| `field.js` | A field for a typed number with its label and «जाँचिए». Used by `practice.js` and `stepper.js`. | `makeNumberField(el, { label: { hi, en }, onAnswer: value => … })` |
| `svg.js` | Helpers for drawing: an SVG element; a label as **one** `<text>` (one `<tspan>` per letter breaks Devanagari); the marks of section 4.2. | `el('circle', { cx, cy, r })`; `label(layer, { hi, en }, x, y, { role: 'slope', anchor: 'end', hand: true })`; `freeLabel(layer, 'P', [x, y], [[-9, -11], [10, 24]], { role: 'input' })` for a name that moves: it takes the first of its places where it covers no other word; `marker('param', x, y)`; `errorBar(x, y1, y2)`; `stair(x1, y1, x2, y2)`; `hideCovered(notes)`, last of all: a note by hand gives way to every other word; `icon('tick')` |
| `html.js` | Helpers for parts of a page. | `make('p', 'note', { hi, en })` puts both texts in; `makeButton('button', WORDS.reset, onPress, 'again')`; `makeStatus('right', WORDS.right)`; `announce({ hi, en })` for screen readers |
| `motion.js` | One place that knows whether motion is wanted. With less motion `tween` jumps to the end. | `lessMotion()`; `tween(400, part => …, done)`; `ticker(400, step)`; both give a function or object that stops them |
| `ruleslip.js` | «नियमों की पर्ची»: the card of slope rules that lesson 2.2 introduces, folded in later lessons. **Built with 2.2.** | `initRuleSlip(el, { open: true })` |

A reminder card needs no script: `<details class="remind"><summary>…</summary>…</details>`, the summary «याद कीजिए: …?» and "Remember: …?".

**Dragging: the recipe that was tested** (mouse, touch and keyboard, in a headless browser while planning; real phones were not tested):

- The handle is a focusable `<g tabindex="0" role="slider">` that holds the visible mark and an invisible circle of radius 22: a 44 px target, because 1 SVG unit is 1 px.
- CSS `touch-action: none` on a part of the SVG did **not** work: the browser cancelled the drag and scrolled the page. Instead give the handle a non-passive `touchstart` listener that calls `preventDefault()`.
- `pointerdown`: `setPointerCapture`, and remember the offset between pointer and handle. `pointermove`: turn the pointer into SVG units with `svg.getScreenCTM().inverse()`, apply limits and snapping, call `move`. End on both `pointerup` and `pointercancel`.
- Keys on the focused handle: arrows one step, Shift + arrow or PageUp/PageDown a big step, Home/End the ends. Call `preventDefault()` so that the page does not scroll.
- `aria-valuetext` says the value in the reader's language («t = 3 सेकंड», "t = 3 seconds"). A handle that moves in two directions also gets two visually hidden `<input type="range">`, one per direction, so that it can be used without dragging.
- `tools/check-pages.mjs` drags every handle by mouse and by touch and presses its keys; it fails unless the value changed and the page did not scroll.

Rules for every experiment (they come from studying good interactive lessons):

1. The picture already shows something true when the page opens. No "press start".
2. At most three controls. The reader moves the thing itself where possible (drag the point, not a slider that moves the point).
3. Every number updates in the same frame as the picture.
4. Exact values come from chips or steps, never from a pixel-fine drag.
5. Predict first, then reveal. Tasks are noticed from the state; the reader never presses "I did it".
6. The page never rescales an axis silently. If a value leaves the picture, an arrow and the written value show where it went.
7. Chance uses a fixed seed (section 6) so tests can repeat it; «फिर से» draws the next seeded sample, «पहले जैसा» returns to the start.
8. `«पहले जैसा»` (reset) is on every experiment and returns to `START`.
9. A task's threshold must be reachable: the witness test proves it with the page's own functions.
10. A task is never completed by setting one control to a value the text names. The usual three tasks are: predict then test; reach a target; break it or find its limit.

---

## 6. Shared maths functions (`assets/js/maths/`)

Pure functions: numbers in, numbers out, no page access, no hidden state. Each file has a test file beside it (`linalg.test.js` next to `linalg.js`) run by `node --test`. The names, parameters and results below are fixed, because lesson specs call them. The builder writes the bodies. Tests compare with `assert.equal` for whole numbers and with a tolerance of `1e-9` otherwise (`1e-6` where `exp`, `log`, `tanh` or `cos` is involved), or after rounding where the table says "shown".

### 6.1 The functions

**`numbers.js`**
- `roundTo(x, places = 0)` rounds half away from zero in decimal (`roundTo(2.675, 2)` is 2.68, `roundTo(-0.5)` is -1 … write the test first); never returns -0.
- `formatNumber(x, places = 0)` Indian grouping with exactly `places` decimals: `formatNumber(1234567.5, 1)` → `12,34,567.5`. Uses `Intl.NumberFormat('en-IN')` (Latin digits).
- `formatShort(x, places = 2)` at most `places` decimals, trailing zeros removed: 6.10 → `6.1`; a negative number starts with the true minus sign U+2212.
- `formatPercent(p, places = 1)` → `9.2%` for 0.0917.
- `clamp(x, lo, hi)`, `close(a, b, tol = 1e-9)`.
- `parseNumber(text)` reads a typed answer: accepts ०–९, commas, spaces, U+2212 and a leading `₹`; returns `NaN` for anything else. `parseNumber('२०.५')` → 20.5, `parseNumber('1,005')` → 1005, `parseNumber('−4')` → -4, `parseNumber('abc')` → NaN.
- `sameAnswer(typed, truth, places)` → true when `roundTo(typed, places) === roundTo(truth, places)`, or when the reader typed fewer decimals and their number equals the truth rounded to that many decimals (0.67 is accepted for 0.665; 0.7 is accepted; 0.66 is not). At least one decimal must stay: 31 is not accepted for 30.5, and 1 is not accepted for 0.75. Where a whole number is asked for, `places` is 0.

**`random.js`** (exact algorithms in 6.2)
- `mulberry32(seed)` → a function that returns the next number in [0, 1).
- `randomInt(rng, lo, hi)` whole number from lo to hi, both included: `lo + Math.floor(rng() * (hi - lo + 1))`.
- `randomNormal(rng)` mean 0, spread 1.
- `sampleIndex(rng, probs)` index chosen with the given probabilities (one `rng()` call; walk the running total).
- `coinTosses(rng, n, pHeads = 0.5)` number of heads in n tosses (one `rng()` call per toss; heads when `rng() < pHeads`).

**`functions.js`**
- `square(x)`, `relu(x)` (x if x > 0, else 0), `sigmoid(x)` = 1 / (1 + e^(−x)).
- `line(w, b)` → the function x ↦ w·x + b. `slopeBetween(p, q)` for points `[x, y]`. `lineThrough(p, q)` → `{ w, b }`.
- `compound(principal, ratePerYear, timesPerYear, years = 1)` = principal × (1 + rate ÷ times)^(times × years).
- `log2(x)`, `doublingsToReach(target, start = 1)` = log₂(target ÷ start), `sumOver(from, to, term)` = Σ term(i).

**`calculus.js`**
- `secantSlope(f, x, h)` = (f(x + h) − f(x)) ÷ h.
- `derivative(f, x, h = 1e-5)` central difference (f(x + h) − f(x − h)) ÷ 2h.
- `gradient(f, point, h = 1e-5)` list of central differences; `f` takes a list.
- `descentStep(point, grad, rate)` = point − rate × grad. `descentPath(gradFn, start, rate, steps)` → all points, start included.
- `riemannSum(f, a, b, n, mode = 'mid')` area by n rectangles; mode `'left' | 'right' | 'mid'`.

**`linalg.js`** (a vector is a list, a matrix is a list of rows)
- `add`, `subtract`, `scale(u, k)`, `dot(u, v)`, `norm(u)`, `cosine(u, v)`, `angleDegrees(u, v)`.
- `matVec(A, v)`, `transpose(A)`, `matMul(A, B)`, `shape(A)` → `[rows, columns]`, `shapesFit(A, B)`, `det2(A)`.
- `eigen2(A)` for a 2 × 2 matrix → `[{ value, vector }, { value, vector }]`, larger value first, unit vectors with a positive first entry; `null` when the matrix only turns (no real value).
- `svdTop(A, k, iterations = 200)` → the k strongest pieces `[{ s, u, v }]` by power iteration with a fixed start (no randomness). `lowRank(A, k)` → the matrix rebuilt from them.
- `lowRankCount(rows, cols, k)` = k × (rows + cols + 1). `meanSquaredDifference(A, B)`.

**`probability.js`**
- `bayes(prior, hitRate, falseAlarmRate)` → prior × hit ÷ (prior × hit + (1 − prior) × false alarm).
- `bayesCounts(total, prior, hitRate, falseAlarmRate)` → whole people: `{ ill, healthy, illPositive, illNegative, healthyPositive, healthyNegative, positives, answer }`, each count rounded with `Math.round`.
- `normalize(weights)`, `expectedValue(values, probs)`, `binomial(n, k)`, `binomialProbability(n, k, p)` (for n up to 1,000; lesson 5.4 has its own version through logarithms for larger n).

**`statistics.js`**
- `sum`, `mean`, `median`, `variance(xs, divideBy = 'n')` (`'n'` or `'n-1'`), `standardDeviation(xs, divideBy = 'n')`, `standardize(xs)`.
- `correlation(xs, ys)`, `bestLine(xs, ys)` → `{ w, b }`, `meanSquaredError(xs, ys, w, b)`.
- `normalDensity(x, mu = 0, sigma = 1)`, `erf(x)` (series, exact to 1e-12 for |x| < 6), `normalBelow(x, mu, sigma)`, `normalWithin(k)` = erf(k ÷ √2).
- **The site divides by n** (the whole group in front of us). Lesson 5.1 says so on the page and shows the n − 1 value once.

**`information.js`**
- `softmax(scores, temperature = 1)` (subtract the largest score before `exp`, so big scores do not overflow).
- `surpriseBits(p)` = −log₂ p. `entropyBits(probs)` (a 0 adds nothing). `logLoss(pOfTruth)` = −ln p. `squaredError(guess, truth)`. `questionsNeeded(choices)` = ⌈log₂ choices⌉.

**`bits.js`**
- `toBits(n, width = 8)` → list of 0 and 1, highest place first. `fromBits(bits)`. `valuesWithBits(n)` = 2ⁿ.
- `asFloat32(x)` = `Math.fround(x)`. `asFloat16(x)` nearest 16-bit float, ties to even (rule in 6.2).
- `levels(bits)` = 2^(bits − 1) − 1 (8 bits → 127 steps each side of zero, 4 bits → 7).
- `roundHalfAway(x)` = sign(x) × floor(|x| + 0.5). Use it, not `Math.round`, so +x and −x land on mirror levels.
- `quantizeOne(x, bits, maxAbs = 1)` → `{ code, value, step }` with step = maxAbs ÷ levels, code = roundHalfAway(x ÷ step) clamped to ±levels, value = code × step.
- `quantizeList(values, bits)` one scale for the list (maxAbs = largest |value|) → `{ values, maxAbs, step, meanSquaredError, distinct }`.
- `quantizeInGroups(values, bits, groupSize)` each group of `groupSize` neighbours gets its own scale → `{ values, scales, meanSquaredError }`.
- `GB` = 1e9 (the site's GB is 10⁹ bytes; say once that some tools show GiB = 2³⁰ bytes).
- `bytesForWeights(parameters, bitsEach)` = parameters × bits ÷ 8. `largestModel(bytes, bitsEach)` = floor(bytes × 8 ÷ bits).
- `bitsPerWeight(groupSize, bitsEach, scaleBits = 16)` = (group × bits + scaleBits) ÷ group.
- `kvBytesPerToken({ layers, kvHeads, headSize, bytesEach = 2 })` = 2 × layers × kvHeads × headSize × bytesEach. `kvCacheBytes({ …, tokens })` = that × tokens.

**`network.js`**
- `neuronStep({ x, w, b, target, rate })` for z = w·x + b and loss (z − target)² → `{ z, loss, slopeW, slopeB, newW, newB, newZ, newLoss }` with slopeW = 2(z − target)·x, slopeB = 2(z − target).
- `chainForward({ x, w1, b1, w2, b2, target })` for h = relu(w1·x + b1), y = w2·h + b2, loss (y − target)² → `{ z1, h, y, loss }`.
- `chainBackward(p)` → the same plus `{ dY, dW2, dB2, dH, dZ1, dW1, dB1 }` (dY = 2(y − target); dW2 = dY·h; dB2 = dY; dH = dY·w2; dZ1 = dH if z1 > 0 else 0; dW1 = dZ1·x; dB1 = dZ1).
- `layerParameters(inputs, neurons)` = inputs × neurons + neurons. `countParameters(sizes)` for a list such as `[2, 4, 1]`.
- `attentionWeights(query, keys)` → `{ scores, weights }` with score = query · key ÷ √(length of query), weights = softmax(scores). `attend(query, keys, values)` → also `mixed` = Σ weight × value.

**`learn.js`** (the home machine, also used in 1.2, 1.5, 2.5, 5.3)
- `lineError(points, w, b)` mean of (w·x + b − y)² over points `[x, y]`.
- `lineSlopes(points, w, b)` → `{ w: mean of 2(w·x + b − y)·x, b: mean of 2(w·x + b − y) }`.
- `lineStep(points, w, b, rate)` → `{ w: w − rate × slopes.w, b: b − rate × slopes.b }` (both slopes are taken before either number changes).
- `HOME_RAW`: the home page's points with x = spend in thousand ₹. `HOME`: the same points with x = spend − 4, the average spend. Lessons use these two names; the numbers are in section 12.

**`tinynet.js`** (lessons 8.2 and 8.3; exact rules in 6.2)
- `bandData(seed, inside = 30, outside = 30, rIn = 0.45, rOut = 0.70)` → points `{ x: [x1, x2], colour: 1 | 0 }`.
- `makeNet(seed, hidden = 4)` → `{ w1: [[a, b] × hidden], b1: [0 × hidden], w2: [hidden numbers], b2: 0 }`.
- `forward(net, x)` → `{ z1, h, z2, p }`. `lossAndSlopes(net, data)` → `{ loss, accuracy, slopes }`. `trainStep(net, data, rate)` → a new net.
- `flatten(net)` → the 17 numbers in the order w1 (row by row), b1, w2, b2. `unflatten(list, hidden = 4)`.
- `shrink(net, bits, grouping = 'one')` → a net whose numbers were rounded to `bits` (grouping `'one'`: one scale for all 17; `'layer'`: one scale for the 12 numbers of layer 1 and one for the 5 of layer 2).

### 6.2 Exact algorithms (seeded results depend on them: copy them)

```js
// random.js
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function randomNormal(rng) {            // Box-Muller
  let u = 0; while (u === 0) u = rng();
  const v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
```

- **`asFloat16(x)`**: 0, NaN and ±Infinity return themselves. Let a = |x| and e = floor(log₂ a), corrected so that 2^e ≤ a < 2^(e+1); if e < −14 use e = −14. The spacing is q = 2^(e − 10). Round a ÷ q to the nearest whole number, a tie going to the even one. The result is sign(x) × that × q; a result of 65520 or more is ±Infinity.
- **`bandData`**: `rng = mulberry32(seed)`; repeat: `x = rng() * 2 - 1`, then `y = rng() * 2 - 1`, `d = √(x² + y²)`; if `d ≤ rIn` and fewer than `inside` inner points are kept, keep it with colour 1; else if `d ≥ rOut` and fewer than `outside` outer points are kept, keep it with colour 0; else drop it. Stop when both groups are full. Points stay in the order kept.
- **`makeNet`**: `rng = mulberry32(seed)`, `u = () => rng() * 2 - 1`. Draw in this order: for each hidden neuron its two input weights (`w1[j] = [u(), u()]`), then the `hidden` output weights `w2[j] = u()`. All biases start at 0.
- **`forward`**: z1ⱼ = w1ⱼ · x + b1ⱼ; hⱼ = relu(z1ⱼ); z2 = Σ hⱼ × w2ⱼ + b2; p = sigmoid(z2) (the probability of colour 1).
- **`lossAndSlopes`**: for each point, in order: pTrue = p if colour is 1, else 1 − p; loss adds −ln(max(pTrue, 1e-12)); the point is right when (p ≥ 0.5) matches its colour; dz2 = p − colour; slope of b2 adds dz2; slope of w2ⱼ adds dz2 × hⱼ; dz1ⱼ = dz2 × w2ⱼ × (1 if z1ⱼ > 0 else 0); slope of w1ⱼ adds dz1ⱼ × x (both entries); slope of b1ⱼ adds dz1ⱼ. At the end divide the loss and every slope by the number of points.
- **`trainStep`**: compute all slopes first, then every number becomes number − rate × its slope.
- **`shrink`**: within one group, m = largest |value| (1 if all are 0), L = `levels(bits)`, step = m ÷ L, each value becomes clamp(roundHalfAway(value ÷ step), −L, L) × step. For 32 bits use `asFloat32` on each number, for 16 bits `asFloat16`.
- **`svdTop`**: for piece c (0, 1, …): start vector vⱼ = 1 + ((7j + 3c) mod 5) ÷ 10; repeat `iterations` times: u = R·v, make it unit length; v = Rᵀ·u, s = its length, make v unit length. Store `{ s, u, v }`, then subtract s × u × vᵀ from R and go on.

### 6.3 Known answers every stage keeps green

These rows go into the test files beside the functions. A lesson adds its own rows in its `lesson.test.js`.

| Call | Result | Shown as |
|---|---|---|
| `slopeBetween([1, 2], [3, 8])` | 3 | 3 |
| `secantSlope(square, 3, h)` for h = 1, 0.1, 0.01 | 7, 6.1, 6.01 (to 9 places) | 7, 6.1, 6.01 |
| `derivative(square, 3)` | 6 | 6 |
| `derivative(x => (3 * x + 1) ** 2, 1)` | 24 | 24 |
| `gradient(([x, y]) => x * x + 3 * y * y, [1, 2])` | [2, 12] | (2, 12) |
| `descentPath(([x]) => [2 * x], [4], 0.1, 10)` | 4, 3.2, 2.56, 2.048, … last 0.4294967296 | 0.4295 |
| the same with rate 1.0 | 4, −4, 4, −4, … | jumps between −4 and 4 |
| the same with rate 1.1 | 4, −4.8, 5.76, −6.912, … | grows |
| `neuronStep({ x: 2, w: 0.5, b: 1, target: 3, rate: 0.05 })` | z 2, loss 1, slopeW −4, slopeB −2, newW 0.7, newB 1.1, newLoss 0.25 | same |
| `riemannSum(x => 2 * x, 0, 3, 300)` | 9 | 9 |
| `dot([2, 1, 3], [50, 120, 40])` | 340 | 340 |
| `cosine([3, 4], [4, 3])` | 0.96 | 0.96 |
| `matMul([[1, 2], [3, 4]], [[5, 6], [7, 8]])` | [[19, 22], [43, 50]] | same |
| `matMul([[5, 6], [7, 8]], [[1, 2], [3, 4]])` | [[23, 34], [31, 46]] | same |
| `matVec([[1, 2], [3, 4]], [5, 6])` | [17, 39] | (17, 39) |
| `layerParameters(3, 4)` | 16 | 16 |
| `eigen2([[2, 1], [1, 2]])` | values 3 and 1; vectors along (1, 1) and (1, −1) | same |
| `lowRankCount(100, 100, 5)` | 1005 | 1,005 |
| `bayes(0.01, 0.9, 0.09)` | 0.091743… | 9.2% |
| `bayesCounts(10000, 0.01, 0.9, 0.09)` | ill 100, illPositive 90, healthy 9900, healthyPositive 891, positives 981 | 981 में से 90 |
| `expectedValue([1, 2, 3, 4, 5, 6], [1/6 × 6])` | 3.5 | 3.5 |
| `mean`, `standardDeviation` of 2, 4, 4, 4, 5, 5, 7, 9 | 5; 2 (÷ n); 2.138… (÷ n − 1) | 5; 2; 2.14 |
| `normalWithin(1)`, `(2)`, `(3)` | 0.682689…, 0.954499…, 0.997300… | 68.27%, 95.45%, 99.73% |
| `bestLine([1, 2, 3, 4, 5], [2, 4, 5, 4, 5])`, `correlation` | w 0.6, b 2.2; r 0.7745… | y = 0.6x + 2.2; 0.775 |
| `softmax([2, 1, 0], T)` for T = 1, 0.5, 2 | (0.6652, 0.2447, 0.0900), (0.8668, 0.1173, 0.0159), (0.5065, 0.3072, 0.1863) | (0.665, 0.245, 0.090), (0.867, 0.117, 0.016), (0.506, 0.307, 0.186) |
| `entropyBits([0.5, 0.5])`, `([0.9, 0.1])`, 16 equal | 1, 0.4690, 4 | 1, 0.469, 4 बिट |
| `logLoss(0.9)`, `(0.25)`, `(0.01)` | 0.10536, 1.38629, 4.60517 | 0.105, 1.386, 4.605 |
| `asFloat32(0.1)` | 0.100000001490116119384765625 | 0.10000000149… |
| `asFloat16(0.1)` | 0.0999755859375 | same |
| `quantizeOne(0.30, 8).value`, `quantizeOne(0.30, 4).value` | 38 ÷ 127 = 0.29921…, 2 ÷ 7 = 0.28571… | 0.2992, 0.2857 |
| `bytesForWeights(7e9, bits) / GB` for 32, 16, 8, 4 | 28, 14, 7, 3.5 | 28, 14, 7, 3.5 GB |
| `largestModel(2 * GB, 4)` | 4,000,000,000 | 4 अरब (400 करोड़) |
| `bitsPerWeight(32, 4)` | 4.5 | 4.5 |
| `kvCacheBytes({ layers: 32, kvHeads: 32, headSize: 128, tokens: 4096, bytesEach: 2 })` | 2,147,483,648 | 2.147 GB |
| `attentionWeights([1, 0], [[1, 0], [0, 1], [1, 1]]).weights` | 0.4011, 0.1978, 0.4011 | 0.401, 0.198, 0.401 |
| `countParameters([2, 4, 1])` | 17 (68 bytes as float32) | 17; 68 बाइट |
| `mulberry32(7)` first three numbers | set by the algorithm; the test stores them once from the first run and never changes them | not shown |
| `bandData(7)` | 60 points, 30 of each colour; first three (x1, x2, colour) ≈ (−0.9766, −0.8761, 0), (0.9538, 0.3981, 0), (0.0429, −0.1890, 1) | not shown |
| `makeNet(65)` flattened, 4 places | −0.7847, −0.2359, 0.2024, 0.4595, −0.3217, −0.5990, 0.9824, 0.7027, 0, 0, 0, 0, 0.1379, −0.7181, −0.6008, 0.8538, 0 | not shown |
| train `makeNet(65)` on `bandData(7)`, rate 1, full batch: right of 60 and loss after 0, 10, 20, 65, 100, 150, 300 steps | 26, 0.7284 · 49, 0.5600 · 55, 0.4439 · 57, 0.2193 · 59, 0.1251 · 60, 0.0621 · 60, 0.0228; the loss never rises | lessons 8.2, 8.3 |

If the three seeded rows (`bandData`, `makeNet`, training) do not match, the order of the random draws or of the sums differs from 6.2: fix the code, not the numbers.

---

## 7. A lesson's own code

**`lesson.js`** (pure; imported by the page and by the test):

```js
export const GIVEN = { t0: 3, … };                 // the numbers the lesson is given (item 9, "Given")
export const START = { t: 1, h: 1 };               // state when the page opens and after «पहले जैसा»
export function derive(state) { … }                // everything the picture shows, computed from the state with assets/js/maths
export const TASKS = [                             // three, in order
  { id: 'reach', done: (state, d, memo) => … },    // pure; memo is a small object the task may use to remember (for "after doing A, do B")
  …
];
export const WITNESS = [ [state, state, …], […], […] ];   // for each task, states that complete it when fed in order
export function N() { … }                          // every number the text shows: { key: 'formatted text' }, built from GIVEN with assets/js/maths; never a word, because both languages use it
export function readings(state) { … }              // the live numbers above the picture, as texts: { slope: '6.01' } fills <span data-live="slope">
export const STEPS = [ { state, … }, … ];          // what each step of «क्या हुआ» does to the picture; its texts stand in index.html
export const PRACTICE = { make(seed) { … } };      // question number `seed`: { given, parts }, see below
```

`PRACTICE.make(seed)` gives `given`, the numbers of the question (they fill every `<span data-q="name">`), and `parts`, one entry for each `<div data-part="a">`: `{ answer, places, mistakes: [{ value, reply }] }`, plus `options: […]` when the reader presses a number instead of typing it. Each `reply` names a `<p data-reply="…">` in that part; `other` answers everything else. `make(1)` is the question that stands in the page. (Where a lesson spec says `key`, write `reply`.)

In the lesson files, bare names in "Done when" (`bits === 4 && right === 60`) are fields of `state`, of what `derive` returns, or of `memo` where that is written.

**`lab.js`** has one flow and nothing else: `state` → `derive(state)` → `draw` → update read-outs and formula values → `tasks.check(state, d)`. Every control calls one `set(patch)` function that changes the state and runs this flow once.

**`lesson.test.js`** holds, at least: every row of item 9 (each `N()` key against its expected text; each known answer of `derive`); "no task is done at `START`"; "each witness completes its task"; for a lesson with a generator, the answers for the seeds that item 9 lists.

**`index.html`** holds all text in both languages (section 3.3): the nine sections, task texts and their feedback lines, hints, quiz options with their explanations, worked-example lines. Numbers in the text are `<span data-n="key">fallback</span>`: the fallback is the expected text, so the file reads well and works for a moment without code; `page.js` overwrites it from `N()`; `tests/site.test.js` fails when a fallback differs from `N()` or when a digit stands in the text of either language outside such a span. Three more spans work the same way: `data-live` (from `readings(START)`), `data-q` (from `PRACTICE.make(1)`) and `data-time` (minutes, from `lessons.js`). (Allowed outside: lesson numbers in headings and links, list numbers, digits inside `data-tex`, times inside the video box, which come from `videos.js`.)

---

## 8. Formulas

- KaTeX 0.19.1 (MIT licence), copied into `assets/vendor/katex/`: `katex.min.js`, `katex.min.css`, the 20 `fonts/*.woff2` files, `LICENSE`. `katex.min.js` is a classic script that sets the global `katex`; there is no small module build. `formula.js` adds the script and the style sheet to the page only when the first formula comes within about 800 px of the screen, then renders every formula of the page. Until then a formula box keeps a minimum height, so the page does not jump.
- A formula is `<div class="formula" data-tex="…" data-read="…Hindi reading…" data-en-read="…English reading…"></div>`. When words stand in the formula, `data-en-tex` holds it with English words. `formula.js` renders it with `output: 'html'`, sets `role="math"` and `aria-label` to the reading.

```js
const ALLOWED = /^(is-(input|param|output|slope|error)|v-[a-z0-9-]+)$/;
const KATEX_OPTIONS = {
  output: 'html', throwOnError: false,
  trust: (ctx) => ctx.command === '\\htmlClass' && ALLOWED.test(ctx.class),
  strict: (code) => (code === 'htmlExtension' ? 'ignore' : 'warn'),
  macros: {
    '\\inp': '\\htmlClass{is-input}{#1}',  '\\prm': '\\htmlClass{is-param}{#1}',
    '\\out': '\\htmlClass{is-output}{#1}', '\\slp': '\\htmlClass{is-slope}{#1}',
    '\\err': '\\htmlClass{is-error}{#1}',  '\\val': '\\htmlClass{v-#1}{#2}',
    '\\hi':  '\\rule[-0.35em]{0em}{1.3em}\\text{#1}',
    '\\two': '\\begin{gathered}\\text{#1}\\\\[-0.25em]\\text{#2}\\end{gathered}',
  },
};
```

Rules (each one was tested in a headless browser while planning):

1. Role colours come from the macros `\inp \prm \out \slp \err` and CSS (`.katex .is-slope { color: var(--c-slope-ink); }`), never from `\textcolor`.
2. Hindi inside a formula only through `\hi{…}`, and add `.katex .text { font-family: KaTeX_Main, Mukta, sans-serif; }`. Never Devanagari in maths mode. `₹` and units stand outside the formula, in the text. English words in `data-en-tex` stand in `\text{…}`; two long ones stand one below the other, `\two{average}{slope}`, because the formula of 2.1 did not fit a 360 px phone otherwise.
3. Live numbers: write `\val{key}{fallback}`; after rendering, `setValues` replaces the text of the deepest child of `.v-key`. Negative values use U+2212. The fallback is checked by `tests/site.test.js` like a `data-n` fallback.
4. Every display formula sits in a scroll box: `.formula { overflow-x: auto; overflow-y: hidden; padding-block: .5em; max-width: 100%; }`. Break long formulas by hand with `aligned`, one `=` per line, so that a line is at most about 14 em wide and fits a 360 px phone.
5. Under each formula: «ऐसे पढ़िए:» with the reading in Devanagari letter names (from `plan/glossary.md`, parts D and E), then one sentence in plain words, then the table «हर प्रतीक का अर्थ», then the line «इन संख्याओं के साथ:» whose numbers follow the experiment. In English: "Read it like this:", "Meaning of each symbol", "With these numbers".
6. Not verified while planning: real phones, Firefox, Safari, screen readers. Stage 1 checks the formula of lesson 2.1 at 360 px for sideways scroll.

---

## 9. Numbers and text

The full word rules for both languages are in `plan/glossary.md` (part F). The rules a builder trips over most:

- Digits are 0–9, never ०–९. Indian grouping: 1,00,000. Big numbers in words: हज़ार, लाख, करोड़, अरब; the international word once per lesson in brackets: «7 अरब (7 billion) प्राचल, अर्थात् 700 करोड़». In English the other way round: "7 billion (700 crore) parameters".
- The minus sign is `−` (U+2212). `×` is not the letter x. Decimal point with a leading zero: 0.7.
- `₹` before the number without a space (₹4,000); `%` right after it (25%); a space before a unit (8 बिट, 2 GB, 10 मीटर).
- A Hindi sentence ends with `।`. It never ends on a bare number or Latin letter before the `।`: end with a Hindi word («ढाल 6 मीटर प्रति सेकंड है।»).
- Live numbers appear in label form («ढाल: 6.1», "Slope: 6.1"), never inside a sentence whose grammar depends on the number. In English that includes the plural: "at t = 3", because a new question may make it "1 second".
- A typed answer is accepted in either script, with or without commas; rounding follows `sameAnswer` (section 6.1). The on-screen keyboard is the decimal one (`inputmode="decimal"`); the field is a text field, not `type="number"`. This keyboard has no minus on an iPhone. A lesson with a negative answer (2.7) therefore gives the full keyboard for **all** its questions (an option of `field.js`, made in that stage), so that the keyboard does not give away the sign.
- Each technical term, in the Hindi text: Hindi first, English in round brackets, the first time in each lesson: «**अवकलज** (derivative)», marked `<span data-term="derivative">`. In the English text the English term alone, with the same mark. Only names from the glossary; a thing never has two names.
- Invented numbers carry the label «काल्पनिक संख्याएँ» ("made-up numbers") on the picture. A simplified picture says so in one line: «सरल किया गया चित्र: …» ("Simplified picture: …").

---

## 10. Videos

**Data.** Every video is one row in `assets/data/videos.js`:

```js
{ id: '9vKqVkMQHKk', lesson: '2-1', role: 'visual',        // role: 'hindi' | 'visual' | 'extra' | 'playlist'
  title: 'The paradox of the derivative | Chapter 2, Essence of calculus', maker: '3Blue1Brown',
  spoken: 'en', hindiAudio: true,                           // spoken: 'hi' or 'en'; hindiAudio: the maker offers a Hindi audio track
  seconds: 1010, from: 0, to: 620,                          // from/to in seconds; omit both to play the whole video
  lookFor: { hi: '…one sentence: what to look for…', en: '…the same in English…' },
  checked: '2026-12-23', how: 'transcript' }                // how: 'transcript' | 'chapters' | 'metadata' ; oembed: '2026-12-23' (all passed that day); put the new date after each check
```

In the video tables of the lesson files the column "Language" gives `spoken`, and the column «इसमें क्या देखना है» gives the Hindi half of `lookFor`; the builder adds the English half.

**The box.** `<div class="video" data-video="9vKqVkMQHKk"></div>` becomes:

```
┌────────────────────────────────────────────┐
│ ▶  title                                   │  ← a button; nothing is loaded from YouTube yet
│    maker · भाषा: अंग्रेज़ी · 16:50            │
│    0:00 से 10:20 तक देखिए (लगभग 10 मिनट)     │
├────────────────────────────────────────────┤
│ इसमें क्या देखना है: …                       │
│ आवाज़ हिंदी में: ⚙ → ऑडियो ट्रैक → हिंदी       │  ← only when hindiAudio is true, and only for readers of Hindi
│ YouTube पर खोलिए ↗                          │  ← plain link to https://www.youtube.com/watch?v=ID&t=FROMs
└────────────────────────────────────────────┘
```

- **Load a player only after a tap.** Before the tap the box makes no request to YouTube: no thumbnail, no script. On tap, replace the button by
  `<iframe src="https://www.youtube-nocookie.com/embed/ID?start=FROM&end=TO&rel=0&playsinline=1&hl=LANGUAGE&autoplay=1" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen title="…the video title…"></iframe>`. (`web-share` is left out on purpose: it makes a console warning.)
  LANGUAGE is the reader's language, `hi` or `en`. When the video is spoken in the other one, add `&cc_lang_pref=LANGUAGE&cc_load_policy=1` (asks for captions in the reader's language; to confirm in stage 1 that it does no harm when a video has none).
- Each page also carries `<meta name="referrer" content="strict-origin-when-cross-origin">`. Without a referrer the player shows error 153; that is also why pages are tested at `http://localhost`, never from a double-clicked file.
- **Size.** The player is 16:9, at least 200 px high and 200 px wide, and nothing may cover it. On a phone the video box runs from edge to edge of the screen (a 360 px wide player is 202 px high); below 356 px of width it keeps `min-height: 200px`.
- **Playlists.** At the end of part 2 (on lesson 2.7) and part 3 (on lesson 3.7), one box with role `'playlist'`: `https://www.youtube-nocookie.com/embed/videoseries?list=PLAYLIST`, same attributes. Essence of calculus: `PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr`. Essence of linear algebra: `PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab`.
- **Two mains per lesson** (one Hindi where a good one exists, one animated). Their watch windows together stay near 12 to 15 minutes and never pass 20. Everything else is under a folded «अतिरिक्त वीडियो» ("Extra videos"). A reader of Hindi sees the Hindi video first, a reader of English the English one; the order is set when the page opens, because a running player must not move. Where no good Hindi video exists, a line says so above the box: «इस पाठ के लिए अच्छा हिंदी वीडियो नहीं मिला। नीचे का वीडियो अंग्रेज़ी में है। चित्र देखकर भी बात समझ आती है।» Only readers of Hindi need it, so `video.js` writes it with the class `hi` when the lesson has no row with `role: 'hindi'` (add this with the first such lesson).
- Under the videos, once per page: «पाठ वीडियो के बिना भी पूरा है। वीडियो वही बात दूसरे ढंग से दिखाते हैं।» (`WORDS.withoutVideos`)
- **Checking an id (do this for every id of the stage).** Open `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=ID&format=json`. It must answer with the title stored in `videos.js`. `node tools/check-videos.mjs` does this for all rows (or for one stage: `--stage 3`). It first asks about one id. If that request cannot leave the machine, it prints `NOT CHECKED: this machine cannot reach youtube.com`, lists the ids and ends with exit code 3. Otherwise, for each id: an answer with another title or maker prints `WRONG` (exit code 1); any other failure prints `NOT USABLE` with the status (exit code 1); no retries. On success it writes the date into the row's `oembed` field. If an id fails, find another video that fits the lesson's "what to look for" line, tell the owner in the stage report, and never leave a dead box. Then press play on each player of the stage at `http://localhost:8000` and see that it starts at the stated time. If the building environment cannot reach YouTube, say so plainly in the stage report: the owner then runs the tool on their own computer.
- **State of the checks in this plan.** On 2026-12-23 every id of the lesson files and the three playlists answered the oEmbed address with exactly the title and maker written here, which also means that embedding is allowed. No video was played: YouTube does not show its watch pages to a cloud machine. "Known from" in the lesson files says how the watch window was found: "transcript read", "chapter titles", or "title only" (25 main videos; almost all of them are watched whole). For "title only", start the player once in the stage and see that it fits; if this cannot be done on the machine, say so in the final message.

---

## 11. Progress

- Stored only in the browser: `localStorage`, four keys: `ganit-marg:v1` (progress, one JSON value), `ganit-marg:language` (`hi` or `en`; nothing means Hindi), `ganit-marg:theme` (`light` or `dark`) and `ganit-marg:motion` (`less` or nothing). The three short keys exist so that `theme-first.js` can read them before the first paint. Progress is the same in both languages. The sister course lives on the same address and has its own keys: never call `localStorage.clear()` and never touch a key that does not start with `ganit-marg:`. All access goes through `progress.js` inside `try … catch`: with storage switched off the site still works from memory and says once «इस ब्राउज़र में प्रगति सहेजी नहीं जा सकती।»
- Shape: `{ lessons: { '2-1': { lab: [true, false, false], hand: 'done' | 'seen' | null, quiz: [true, true, false], guess: '6', at: '2026-12-23' } }, last: { lesson: '2-1', piece: 'sutra' } }`.
- **Three ticks per lesson:** प्रयोग (all three tasks), हाथ से (the practice question answered; opening the solution gives the softer mark «हल देखा»), जाँच (all three questions answered right, in any number of tries). A lesson is complete with three ticks. Nothing is ever locked.
- The home page says «पिछली बार आप पाठ 2.1 के ‘सूत्र’ पर रुके थे» with a link, and offers «दोहराइए: पाठ 1.2 की जाँच» for a lesson completed seven or more days ago.
- **Moving progress between phone and laptop:** «प्रगति कोड». `toCode()` packs the ticks into a short text (24 signs in six groups of four); `fromCode(text)` merges it (a tick is never removed). Both are pure and tested (round trip, bad input returns null).
- `assets/data/lessons.js`: one row per lesson: `{ id: '2-1', number: '2.1', folder: '2-1-derivative', part: 2, title: { hi: 'इसी क्षण की चाल: अवकलज', en: 'Speed at this very moment: derivative' }, plain: { hi: 'इसी क्षण की चाल', en: 'Speed at this very moment' }, term: 'अवकलज', english: 'derivative', englishDev: 'डेरिवेटिव', road: 'main' | 'side', short: false, needs: ['1-2'], minutes: { doing: 25, watching: 12 }, stage: 1, built: true }`. A lesson with `built: false` shows on the map as «शीघ्र आ रहा है» and is not a link, so the published site never has a dead link.

---

## 12. Home page (`index.html`)

**Job:** one small machine that learns, in front of the reader, before any theory. Every part of the picture is a door to a part of the course.

**Words on the first screen**

> # गणित मार्ग
> AI के पीछे का गणित, हिंदी में। कोडिंग नहीं चाहिए, पुराना बीजगणित भी नहीं।
>
> **यह छोटी मशीन आपके सामने सीखेगी।** 8 बिंदु = 8 दिन: विज्ञापन पर खर्च और मिली लीड।

In English: "The maths behind AI, in plain English. You need no coding and no school algebra." and "**This small machine will learn in front of you.** 8 dots = 8 days: money spent on ads, and the leads that came." The English half of every other text of this section stands in `index.html`.

Label on the picture: «काल्पनिक संख्याएँ».

**Data (invented).** Eight days. Spend in thousand rupees: 2, 3, 3, 4, 4, 5, 5, 6. Leads: 7, 10, 13, 14, 15, 16, 17, 20. The average spend is ₹4,000. The machine's input is `x = spend − 4` (thousand rupees above or below the average): −2, −1, −1, 0, 0, 1, 1, 2. The line is `y = w·x + b`: `b` is the number of leads on an average day, `w` is the extra leads for each extra ₹1,000.

**Picture.** Stage with x from −3 to 3 and y from 0 to 24. The horizontal axis shows the rupee values (₹1,000 … ₹7,000) as the main tick labels and, under them in muted text, x = −3 … 3. A dashed vertical line at x = 0 is labelled «औसत खर्च ₹4,000 (x = 0)». The eight ink dots (two dots share x = −1, x = 0 and x = 1). The line in output teal. Two parameter handles (orange diamonds): `b` on the dashed line (moves up and down, steps of 1, from 0 to 24), `w` at x = 2 (moves up and down and tilts the line about the `b` handle; `w` in steps of 0.5 from −2 to 6). Red I-beam bars from each dot to the line (the gaps). Read-outs above the stage: «w: 0», «b: 0», «त्रुटि: 210.5» (in the roles' text colours, each with its letter or word).

Violet arrows beside the two handles show where the next step will put them; at the best line the picture says «ढाल लगभग 0» instead. A handle whose value leaves the picture waits at the edge with its value and a small arrow.

Under the read-outs stands one line. Before any press it says «त्रुटि = लाल दूरियों के वर्गों का औसत», afterwards it is the trail of errors.

**State.** `{ w: 0, b: 0, presses: 0, trail: [210.5] }`: `presses` counts the steps that the reader asked for; the trail holds the error at the start and after every step; moving a handle by hand starts a new trail. Error = `lineError(points, w, b)`; one press = `lineStep(points, w, b, 0.1)`.

**Controls (under the stage).** «एक कदम सुधारिए» (primary), «अपने-आप चलाइए» / «रोकिए» (one step every 0.4 s until the line rests; with reduced motion the machine goes to the end at once, because nothing may move by itself), «पहले जैसा». A folded line «मशीन यह कदम कैसे चुनती है?» opens: «ढाल बताती है कि संख्या को बढ़ाने पर त्रुटि कितनी तेज़ी से बढ़ती है। इसलिए मशीन उलटी दिशा में चलती है।», «w की ढाल: −9», «b की ढाल: −28», «कदम = 0.1 × ढाल, उलटी दिशा में», «चित्र के बैंगनी तीर यही कदम दिखाते हैं।» and a link to lesson 2.5.

**Words beside the machine.** Heading «मशीन चलाकर देखिए», then: «b बताता है कि औसत खर्च वाले दिन कितनी लीड आती हैं। w बताता है कि ₹1,000 अधिक खर्च पर कितनी लीड और आती हैं।»

**What the reader can do** (three small things; the page notices each and shows one line):

1. «w और b को पकड़कर खिसकाइए। b से रेखा ऊपर-नीचे होती है, w से झुकती है। त्रुटि को जितना हो सके, घटाइए।» Noticed when error ≤ 1.5. Line shown: «हाथ से त्रुटि {…} तक आई। सबसे अच्छी रेखा पर त्रुटि 1 है।»
2. «‘पहले जैसा’ दबाइए। फिर ‘एक कदम सुधारिए’ 3 बार दबाइए और त्रुटि को देखिए।» Noticed at 3 presses by the reader, when the line was not good at the start: the steps of «अपने-आप चलाइए» do not count here. Line: «हर कदम पर w और b थोड़ा बदले और त्रुटि घटी।» A small trail under the read-outs lists the error after each press.
3. «अब ‘अपने-आप चलाइए’ दबाइए। देखिए कि मशीन कहाँ जाकर रुकती है।» Noticed when the error is at most 1.05 (19 presses from the start). Line: «मशीन भी वहीं पहुँची: w = 3, b = 14 के पास।»

Closing lines under the machine:

> यही सीखना है: त्रुटि देखिए, ढाल देखिए, छोटा कदम लीजिए, दोहराइए।
> बिंदु एक सीध में नहीं हैं, इसलिए त्रुटि 1 पर रुकती है, 0 पर नहीं।

Folded honesty line «यह x क्या है?»: «x = उस दिन का खर्च − औसत खर्च (₹4,000), हज़ार रुपयों में। ऐसा क्यों किया, यह पाठ 2.5 में दिखता है। रुपयों में वही रेखा है: लीड = 3 × (खर्च हज़ार में) + 2।»

**Known answers** (tests in `assets/js/maths/learn.test.js`; points are the eight `[x, y]` pairs above):

| What | Value |
|---|---|
| `lineError(points, 0, 0)` | 210.5 |
| `lineSlopes(points, 0, 0)` | w: −9, b: −28 |
| after 1 press (rate 0.1) | w 0.9, b 2.8, error 133.055 |
| after 2, 3, 5, 10, 20 presses: error | 84.523, 53.9685, 22.4267, 3.2705, 1.0261 |
| after 10 presses | w 2.9153, b 12.4968 |
| first press with error ≤ 1.5; ≤ 1.1; ≤ 1.05 | 14; 17; 19 |
| best line: `bestLine(xs, ys)` | w 3, b 14; error there exactly 1 |
| by hand: (w, b) = (2, 14), (4, 14), (3, 12), (0, 14) | error 2.5, 2.5, 5, 14.5 |
| the same data in rupees (x = spend): `bestLine` | w 3, b 2 |
| in rupees from (0, 0): first slopes | w: −121, b: −28 |
| in rupees, rate 0.1 | the error grows: 1,509.055 after 1 press, 10,861.678 after 2 (used in lesson 2.5) |
| in rupees, rate 0.02 | error 15.642, 2.137, 1.2 after 3 presses, then it crawls: still 1.096 after 50 and first ≤ 1.1 at press 44 (used in lesson 2.5) |
| the two stored numbers as float32 | `bytesForWeights(2, 32)` = 8 bytes |

**The doors.** Under the machine, heading «इस मशीन के पीछे कौन-सा गणित है?», the line «किसी पंक्ति को छुइए। चित्र में मशीन का वही भाग उभरेगा।» and a list of rows (each at least 48 px high). Focusing or touching a row lights the matching part of the picture.

| Row text | Lights | Goes to |
|---|---|---|
| रेखा y = wx + b | the line | भाग 1 · नींव |
| ढाल का तीर | the slope arrows at the handles | भाग 2 · कलन |
| एक नहीं, अनेक इनपुट | the x axis | भाग 3 · रैखिक बीजगणित |
| कितना पक्का? | the dots' scatter about the line | भाग 4 · प्रायिकता और भाग 5 · सांख्यिकी |
| त्रुटि | the red bars | भाग 6 · सूचना और हानि |
| सहेजे गए w और b: 2 संख्याएँ, 8 बाइट | the read-outs | भाग 7 · संख्या और स्मृति |
| पूरी मशीन | everything | भाग 8 · संगम |

**The map.** Under the doors: all 36 lessons by part, each with its plain title, its three ticks and its time. The main road (28 lessons) is drawn solid, the 8 side paths (पगडंडी) dotted with the note «चाहें तो बाद में». The short road to the memory lessons is marked «सीधा मार्ग: 1.1 → 1.3 → 7.1 → 7.2 → 7.3». Above the map: the count «36 में से {done} पाठ पूर्ण», the honest time in three lines («पूरा मुख्य मार्ग: लगभग 19 घंटे», «सब 36 पाठ: लगभग 24 घंटे», «सप्ताह में 4 घंटे हों तो मुख्य मार्ग: 4 से 5 सप्ताह»; computed from `lessons.js`), and three small notes: «केवल स्मृति के पाठ चाहिए, तो सीधे मार्ग के पाठ पर्याप्त हैं।», what the solid and the dotted line mean, «हर पाठ में 3 गोले भरने हैं: प्रयोग, हाथ से और जाँच।» A first-time reader also sees the link «आरंभ से पहले: स्कूल की 7 बातें, 10 मिनट में». The resume line and the review offer (section 11) stand at the very top of the page, so that a returning reader needs one tap and no scrolling. Under the map, folded: «प्रगति कोड», with the reader's own code, «कॉपी कीजिए», a field for the code of another device and «जोड़िए».

**Size check.** On 360 × 640 the title, the two sentences, the read-outs and the whole stage with the step button are on the first screen.

---

## 13. Other pages

| Page | When built | What it is |
|---|---|---|
| `pages/kit/` «नमूना पृष्ठ» | stage 1 | Every shared piece once (stage with each role mark, handle, slider, chips, step player, formula box, video box, quiz, task list, status chips), in both themes. For checking the look and for later regression. |
| `pages/glossary/` «शब्दावली और प्रतीक» | stage 1 (what the built lessons use), grows each stage | Two lists from `glossary.js`. «शब्द» (id `shabd`), in dictionary order: Hindi name, English, the line «यह भी सुनेंगे: …» with the English word in Devanagari, plain meaning, Sanskrit note, first lesson («परिचय: पाठ 2.1», a link once that lesson is built). «प्रतीक» (id `prateek`): symbol, how to say it, meaning, first lesson (the glossary's part D), then «पूरे सूत्र» (part E). A search box filters as you type, by Hindi, English or the English word in Devanagari. In English the words are sorted by their English names, and each has its Hindi name beside it. Each word's id is its key, so the pop-up in a lesson leads to `#slope` and that word is marked. To add a word, add its row to `glossary.js`: the page needs no change. |
| `pages/sources/` «स्रोत» | stage 3, grows | From `sources.js`: what each page of parts 7 and 8 can be checked against, the licences of the fonts and of KaTeX, the makers of the videos. |
| `pages/start/` «आरंभ से पहले» | stage 2 | Seven small checks of school basics; spec in `plan/1-foundations.md`. |
| `pages/check/` «अपनी जाँच» | stage 9 | The four hand skills on fresh numbers; spec in `plan/8-putting-it-together.md`. |
| `pages/next/` «आगे क्या» | stage 9 | Python on the sister course, then Neural Networks: Zero to Hero; spec in `plan/8-putting-it-together.md`. |
| `404.html` | stage 1 | One line and a link home, in both languages at once: the page may stand at any address, so it uses no script of the site and cannot know the reader's choice for certain. |

---

## 14. Tests and tools

- `node --test` (Node 22 or newer, no packages) runs every `*.test.js`. It must pass before any stage is called ready.
- **`tests/site.test.js`** reads the HTML files as text (no browser) and checks, for every lesson folder: the nine section ids in order with the right headings in both languages; exactly three tasks and three quiz questions; every quiz option has an explanation; every `data-n` key exists in the lesson's `N()` and its fallback equals the value; every `\val{key}{fallback}` likewise; no digit in the text of either language outside the allowed places (section 7); every `data-term` exists in `glossary.js`; every `data-video` exists in `videos.js` for that lesson; all `href` and `src` are relative, except links to the allowed outside sites (YouTube, the sister course, the sources in `sources.js`); the lesson is in `lessons.js` with `built: true`; no built page links to an unbuilt lesson; every module a page imports, directly or through another module, has its `<link rel="modulepreload">`; the weight limits below.
- **`tests/languages.test.js`** compares the two halves of every page (section 3.3) and fails when a text has no partner, stands in the wrong language, or holds other numbers or other marked words than its partner; when an attribute is there in one language only; when a Hindi text in a script is not the `hi:` of a pair.
- **`tests/english.test.js`** reads all English text and fails on what part F of the glossary rules out: American spelling, short forms, praise, "easy" and its like, "click", an exclamation mark, a semicolon, a dash between spaces, a number of a practice question that can become 1 before a plural word. Sentences longer than 18 words are a warning, as in Hindi.
- **`tests/hindi.test.js`** reads all Hindi text of every page and fails on: a word from the avoid lists of `plan/glossary.md` (parts B and C; the English notes in those cells are stripped first); Devanagari digits; a `।` straight after a digit or Latin letter; `.` used as a sentence end in Hindi; a hyphen used as a minus sign; an exclamation mark; a word whose meaning opens on a tap (`data-term`) but not where the page uses it first (tested in both languages). It prints, as a warning list and not a failure, every sentence longer than 18 words.
- **`tests/glossary.test.js`** compares `glossary.js` and `words.js` with parts B to E of `plan/glossary.md`, in both languages.
- **`tests/plan.test.js`** reads `PLAN.md` and fails when: a ticked stage comes after an unticked one; a ticked lesson has no folder or has `built: false`; a built lesson is not ticked; the lesson table of `PLAN.md` and `lessons.js` disagree on a number, a title in either language, a folder, a road or a stage.
- **`tools/serve.mjs`**: a static file server using only Node built-ins. It serves the repository at `http://localhost:8000/ganit-marg/`, matches the case of file names exactly (as the published site does), sends `Cache-Control: no-store`, answers a missing path with `404.html`, and sends the right content types for `.html`, `.js`, `.mjs`, `.css`, `.woff2`, `.svg`, `.json`, `.png`.
- **`tools/check-pages.mjs`** is the builder's own eyes, written in stage 1 and used in every stage. It needs a browser driver (Playwright) on the machine; it is not a part of the site and `package.json` names no dependency (load it with `createRequire(import.meta.url)('playwright')`; if that fails, print `NOT CHECKED: no browser on this machine` and end with exit code 3). For every built page, at 360 × 640 and 1280 × 800, light and dark, **in Hindi and in English** (eight ways), it: waits for the fonts; fails on any text, label or picture word in the wrong language; presses the language button twice and fails when anything but the words has changed, or when the choice is forgotten after a reload; fails on a console error from the site's own files; fails on sideways scroll (`scrollWidth > clientWidth` of the root); fails on a button, chip, handle or link in the experiment smaller than 44 × 44 px; fails on an empty `data-n`; walks every handle from end to end and fails when two words of a picture lie on each other or one is cut off at the edge; works every control by mouse, by touch and by keys (section 5); presses through the step player, the practice question, the quiz and the video boxes; tries the home page, the glossary and a missing address in their own ways; and saves screenshots to `shots/` (listed in `.gitignore`). Words after the command choose a part of the work: `node tools/check-pages.mjs 2-1 phone en`. The four screens can run side by side in separate terminals. The builder then **looks at the screenshots**: nothing overlaps, nothing is cut, labels sit beside their things, both themes are readable.
- **`tools/check-trouble.mjs`** tries what seldom happens and must still work, each case a small function that runs in Hindi and in English (`node tools/check-trouble.mjs en` runs one language, `… slow` one case): the choice of language, the steps of «क्या हुआ» tick no task, the check button answers a finger at every height, a link to a piece lands under the picture and the page remembers that piece, a prediction that the browser brings back counts, no storage and damaged storage, a formula file that does not arrive, text at 200%, what a screen reader hears, a slow line, Escape and Tab. New pieces that can fail in such a way get a case here.
- `tools/check-videos.mjs`: section 10.

**Slow connection.** The first screen must be usable on a slow phone connection.

- Before any tap, a page asks for nothing from another site.
- Each page lists its modules in `<link rel="modulepreload">`, so the browser fetches them together and not one after another.
- KaTeX waits until a formula is near the screen (section 8). A video loads after its tap (section 10). Only Mukta-Regular is preloaded; the other fonts load when first used, with `font-display: swap`.
- Limits on disk, checked by `tests/site.test.js`: a lesson's `index.html` at most 90 KB (it holds two languages; packed for the journey, as GitHub Pages sends it, lesson 2.1 has 11 KB); `site.css` at most 40 KB; any one file in `assets/js/ui/` or `assets/js/maths/` at most 30 KB; a lesson's `lesson.js` and `lab.js` together at most 40 KB; the four fonts together at most 300 KB.

---

## 15. Publishing

- The site is the repository root. `.nojekyll` stops GitHub Pages from skipping files. Nothing is built. Because every path is relative, the site works under any address and from `http://localhost:8000/ganit-marg/`.
- **GitHub Pages serves the repository's default branch**, folder `/ (root)`. Find the branch's name with `git ls-remote --symref origin HEAD`. (Two branches held this plan at the same commit: `main` and the planning branch `claude/admiring-bohr-3tu0px`. **Stages are merged into `main`, and `main` is to be the default branch.** While the command still names the planning branch, the final message asks for this first: Settings → General → Default branch → `main`. In the other order the finished stage would stay behind on the old branch.)
- **Switching Pages on (once, in stage 1).** Repository **Settings → Pages → Build and deployment → Source: "Deploy from a branch" → Branch: the default branch, folder `/ (root)` → Save**. The address `https://<owner>.github.io/<repository>/` appears on that page; the first publishing can take up to 10 minutes. A building session usually cannot change repository settings. Then the final message gives the owner these clicks, in Hindi, with the names of the buttons in English as GitHub shows them.
- **Getting a stage onto the default branch.** (a) If the session may push to the default branch, it does so after all checks. (b) If the session is tied to a work branch (usual in a cloud session), it pushes the work branch and gives the owner this link: `https://github.com/<owner>/<repository>/compare/main...<work-branch>?expand=1`, with the clicks «Create pull request» → «Merge pull request» → «Confirm merge» (the plain green merge button, not "Squash"). The merge publishes the site within about 10 minutes, and the next stage starts from it. The builder does not open the pull request itself unless the owner's message asks for one. `<owner>` and `<repository>` come from `git remote get-url origin`.
- **Guard at the start of every stage.** Run `git fetch origin`. If some remote branch holds a stage that is ticked there but is not in the default branch, stop and give the owner the merge link for that branch first. Never build a stage on top of an unmerged one.
- `404.html` is served for a missing address at any depth, so a relative link in it can break. It has its own inline style and, in both languages, one line («यह पृष्ठ नहीं मिला।») and one link («मुख्य पृष्ठ पर जाइए») whose address a small inline script sets to the site's root: on a `github.io` address the first folder of the path (`/<repository>/`), otherwise `/`. This is the only page with an inline script besides the `theme-first.js` line.
- `PLAN.md`, `plan/`, `tests/` and `tools/` are served with the site and are public. That is accepted. Write nothing personal about the owner anywhere: no name, no company, no e-mail, no account names in text or code. The learner is always "the reader" (आप).

---

## 16. Checklists

### A lesson is done when

1. `node --test` passes, and the lesson's test file holds every row of its item 9 and the witness test.
2. The nine pieces are there in order; the page matches section 3.2 at 360 × 640 and 1280 × 800, in light and dark, in Hindi and in English; no sideways scroll; no console errors.
3. The experiment works by touch, mouse and keyboard; every target is at least 44 px; `«पहले जैसा»` returns to the start.
4. Each of the three tasks can be done by hand and the page notices it; a reload keeps the ticks.
5. With all text hidden, a screenshot of the stage after the tasks still shows the idea named in the lesson's "what the picture shows" line.
6. The formula renders, has its reading and symbol table, and its numbers follow the experiment.
7. The practice question accepts the right answer in both scripts, answers each named mistake with its own line, and can show the full solution.
8. Both main videos: nothing loads before the tap; after it the player starts at the stated time; each id passed the oEmbed check (or the report says it could not be run).
9. Each quiz option shows its own explanation; no red, no cross.
10. `tests/hindi.test.js`, `tests/english.test.js` and `tests/languages.test.js` pass; in the Hindi text each term has its English in brackets at first use; the builder has read the page once in each language as a beginner and fixed what stumbles.
11. With reduced motion nothing moves by itself; every animation can be paused and stepped.
12. Invented numbers and simplified pictures are labelled. In parts 7 and 8 the page names its outside source and the numbers agree with it as the lesson spec states.
13. `lessons.js` has `built: true` for the lesson and its box in `PLAN.md` is ticked; the glossary page (terms and symbols) and, from stage 3, the sources page include what the lesson added.

### A stage is done when

Every lesson of the stage passes the list above; the stage's own list in `PLAN.md` is met; `node --test`, `node tools/check-pages.mjs`, `node tools/check-trouble.mjs` and `node tools/check-videos.mjs` were run and their results are in the report; earlier pages were opened again and still work; the work is committed, the stage is ticked in `PLAN.md`, pushed and published (section 15).

### The final message of a stage (simple Hindi, short)

1. **लिंक:** the site's address; or, when the session cannot publish, the merge link and its three clicks (and in stage 1 the Pages clicks).
2. **ये तीन चीज़ें आज़माइए:** three concrete things on the new pages, each one sentence that says what to do and what should be seen (for a lesson: its third task is a good choice).
3. **जो जाँचा नहीं जा सका:** always say plainly: a real phone, Safari and Firefox, a screen reader; and, when it applies, video playback and the video-id check, with the command the owner can run.
4. **योजना में सुधार:** any change logged under "Plan corrections" in `PLAN.md`, one line each.

Then stop. The next stage starts only with the owner's next message.

### The whole-site check (stage 10)

1. **Links.** Every link on every page opens: inside the site by a script over all `href` and `src`, outside the site by hand.
2. **Videos.** Every id passes `node tools/check-videos.mjs` on that day; every player starts at its stated time; every "to confirm" time in `videos.js` is confirmed or corrected.
3. **Numbers.** `node --test` passes; every number on every page equals its code value; five pages chosen from five parts are also checked with a hand calculator against their item 9.
4. **The four goals.** «अपनी जाँच» is worked from start to end as a reader would, and each of its answers is reachable from the lessons it names.
5. **Hindi and English.** All text is read once more in both languages: no "avoid" word, no thing with two names, every term is explained at first use in each lesson, both halves say the same, the long-sentence lists are empty or each entry is explained.
6. **Hands and eyes.** The home page and two lessons are used in both languages, with the keyboard only, with less motion, in both themes, at 200% text size, and on a throttled slow connection (the first screen is usable within 5 seconds).
7. **Papers.** `README.md` tells how to open, test and publish the site; the licences of the fonts and of KaTeX are in place; «स्रोत» lists every outside source and video maker.
8. **Privacy and leftovers.** Nothing personal is in the repository (search for names, e-mail addresses, account names); no planning notes, screenshots or unused files remain.
9. **For the owner.** The final message lists what only the owner can check: real phones, Safari and Firefox, a screen reader.
