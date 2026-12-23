# Draft design v1 for the Hindi "maths behind AI" site (to be attacked)

This is the planner's draft, written from the owner's brief and the message the builder gets at every stage (neither is in this repository).
The planner writes only `PLAN.md` and `plan/*.md` (no site code). A different model builds the site from those files, one stage per session.

## A. What the planner found wrong or weak in the brief, and the fix chosen

1. **Time.** 30–45 min per lesson cannot hold the listed videos (many are 17–130 min). Fix: each lesson has exactly two main videos with start and end times, together at most about 18 min; everything else is an extra.
2. **The number e and ln are used but never taught** (2.2 uses e^x; softmax, loss and the bell curve use e and ln). Fix: new lesson 1.6 "संख्या e और प्राकृतिक लघुगणक", reached through compound interest. It is put after 1.5 so that the brief's numbers 1.1–1.5 do not change.
3. **"What is lost when numbers are made smaller" is never shown on a whole model.** Fix: new lesson 8.3: the learner's own trained 17-number network from 8.2 is stored in 16, 8, 6, 4, 3, 2 bits; memory falls and, below about 4 bits, accuracy falls. Simulated by the planner: 16 and 8 bits lose nothing, 4 bits loses little, 3 bits 5–20 points, 2 bits breaks it.
4. **Matrix × vector by hand** is a stated outcome but no lesson owns it. Fix: 3.3 owns it (the worked example and practice of 3.3 are matrix × vector).
5. **Home machine.** Plain gradient descent on y = wx + b with x = 1..8 makes one big jump and then crawls for hundreds of steps (checked by simulation). Fix: the machine first brings x to a common scale (mean 0, spread 1), then takes ordinary gradient steps at rate 0.1; w and b are shown in the original units. Each press closes 20% of the gap; about 15 presses settle it. One line on the page says so and links to 5.1. Data (invented, flagged): spend ₹1,000…₹8,000, leads 6, 6, 8, 12, 14, 14, 16, 20; best line y = 2x + 3 (x in ₹ thousand), best error 1; start w = 0, b = 0, error 166.
6. **Bayes with 1,000 dots.** 9% of 990 is 89.1, not whole. Fix: dots are rounded to whole people (89), the answer is counted from dots (9 of 98 = 9.2%), the exact formula value (9.17%) sits in the formula box, and one line says dots are whole.
7. **Chance experiments need fixed seeds** (coin, samples, A/B, weights, network start), or tests cannot have known answers. Fix: one seeded generator (mulberry32) in the shared maths code.
8. **Float16 does not exist in Node 22** (no Float16Array, no Math.f16round), so the builder must write the rounding by hand. The planner wrote and checked one against numpy on 22,010 values.
9. **Memory numbers.** "3.5 GB at 4 bits" is weights only and ideal; real 4-bit files use about 4.5–5 bits per weight; the KV-cache formula should use the model's key/value heads; 2,147,483,648 bytes is 2.15 GB when 1 GB = 10^9. Fix: 7.3 keeps the simple formula and adds one sourced line on each.
10. **Stages too big.** The brief's stage 2 has 11–12 lessons and stage 5 has the 8–9 hardest. Fix: 8 stages: (1) shared pieces + home + 2.1; (2) part 1; (3) 2.2–2.7; (4) part 3; (5) parts 4–5; (6) parts 6–7; (7) part 8 + closing pages; (8) whole-site check.
11. **Publishing gap.** The repository is empty with no main branch; each build session starts from a fresh copy of the default branch and may push only to its own work branch. Fix: the plan says how approved work reaches the default branch (pull request or exact clicks), and that Pages publishes from the default branch with `.nojekyll`.
12. **The builder cannot reach YouTube** from its cloud machine unless the owner allows the hosts. Fix: a script checks every ID by oEmbed; if the network refuses, the builder must say "not checked" and list the videos for the owner to tap on the published site.
13. **Videos.** Of 64 IDs: 53 fit, 11 doubtful, 1 wrong (7.2 Hindi is about LoRA). `s2k1SnCeBsA` is matrix product (3.4), not dot product (3.2). 3Blue1Brown's neural-network chapters 2–4 are used in part 2 before chapter 1 (used at 3.5). Lead: 3Blue1Brown has an official "Hindi Audio Translations" playlist with the same IDs (17 of the brief's IDs); untested in an embed.
14. **"Every number from code" has no mechanism.** Fix: each lesson folder has `lesson.js` (pure: start values, every number shown in text, task checks) used by both the page and the tests; text holds `data-n="key"` placeholders; a site test fails if a key is missing.
15. **Shared storage.** This site and AI Marg share one origin on GitHub Pages, so browser storage needs its own prefix and version.
16. **Terms.** NCERT says ढाल (class 11) and प्रवणता (class 12) for slope; the brief uses ढाल = slope, प्रवणता = gradient: keep, and note it in the glossary. "कोटि" means order of a matrix in NCERT; "rank" in some glossaries is "जाति", so "निम्न-जाति" must never appear. 
17. Missing pages: symbols and how to read them aloud, glossary, sources and licences, "what next" with a self-check of the four outcomes, 404.

## B. Lesson list (36 = the brief's 34 + 1.6 + 8.3)

Each line: number, Hindi name (English), experiment in one line. Changes from the brief are marked NEW or CHANGED.

**1 नींव** — 1.1 फलन (function): rule machine x → y, switch rule, guess a hidden rule; every pair also drops a dot on a graph. · 1.2 सरल रेखा और ढाल (line, slope): drag a line through points, staircase shows rise ÷ run; y = wx + b. · 1.3 घातांक और चरघातांकी वृद्धि (powers): bars for 2x, x², 2^x; stepping left of 0 halves (2^-1); n switches give 2^n patterns. · 1.4 लघुगणक (logarithm): count doublings to reach a number; ordinary scale against log scale; two sliding log rulers multiply by adding. · 1.5 योग-चिह्न Σ और सूचकांक (sum sign): step i = 1, 2, 3 and watch the total grow; then x_i × w_i. · 1.6 NEW संख्या e और प्राकृतिक लघुगणक (e and ln): ₹1 at 100% interest added n times a year: 2, 2.25, 2.44, 2.61 … 2.718; ln as "how long until it reaches x".

**2 कलन** — 2.1 अवकलज (derivative): curve s = t² (auto-rickshaw from rest), drag P, slide Q to P, secant becomes tangent, lower graph draws the slope at every x. · 2.2 अवकलज के नियम: square of side x grows by dx: two strips and a corner give 2x; then x³; then e^x whose slope equals its height. · 2.3 शृंखला नियम: gears in a row multiply ratios; then two function machines in a row, (3x + 1)². · 2.4 आंशिक अवकलज और प्रवणता: contour map of x² + 3y², two slice views, the gradient arrow. · 2.5 प्रवणता अवरोहण: ball steps downhill on the same map; step-size slider: crawl, good, jump out. · 2.6 पश्चप्रसार: one neuron with numbers on its wires (x = 2, w = 0.5, b = 1, target 3); forward lights left to right, backward returns slopes; then a chain of two one-neuron layers where the learner fills one missing slope. CHANGED: "two layers" is a chain one number wide, because vectors come only in part 3. · 2.7 समाकल (idea only): speed–time graph, bars get thinner, area gives distance.

**3 रैखिक बीजगणित** — 3.1 सदिश: drag an arrow, add tip to tail, then a customer as a list of four numbers. · 3.2 अदिश गुणनफल और समानता: turn two arrows, watch dot product and angle; ten words on a plane (invented), tap one to find its nearest. CHANGED: the grocery bill becomes the worked example, not a third scene. · 3.3 आव्यूह और रूपांतरण: drag where the two unit arrows land, the grid and a drawing follow; turn, stretch, mirror, flatten. CHANGED: owns matrix × vector by hand. · 3.4 आव्यूह गुणन: tap a cell of the answer, its row and column light up; shape checker; swap order. · 3.5 न्यूरल परत और प्राचल: choose inputs and neurons, wires and count appear; switch ReLU off and two layers collapse to one. · 3.6 आइगेन सदिश: turn an arrow until its image lies along it. · 3.7 निम्न-कोटि सन्निकटन: a 100 × 100 picture made by code, rebuilt from 1, 2, 5, 10, 20 layers, with a counter of numbers stored.

**4 प्रायिकता** — 4.1 प्रायिकता: toss 10, 100, 10,000 coins, bars settle. · 4.2 सप्रतिबंध प्रायिकता और बेज़ प्रमेय: 1,000 dots, rare illness, test; sliders; answer by counting dots. · 4.3 बंटन और प्रत्याशित मान: drag bars that always total 1; balance point; draw samples.

**5 सांख्यिकी** — 5.1 माध्य, प्रसरण, मानक विचलन: drag points on a number line; balance point, squares, outlier against median. · 5.2 प्रसामान्य बंटन: averages of samples from lopsided data make a bell; shade 1, 2, 3 standard deviations. · 5.3 सहसंबंध और समाश्रयण: drag points, best line moves, errors as real squares; try to beat it with your own line; the cause trap. · 5.4 प्रतिदर्श और A/B जाँच: two ads (50 and 62 clicks in 1,000 views); 1,000 imaginary campaigns where both are equal; how often luck gives this gap (about 270 times in 1,000).

**6 सूचना और हानि** — 6.1 सॉफ़्टमैक्स: three score sliders, bars total 1, temperature. · 6.2 एन्ट्रॉपी: rain chance and surprise −log₂ p; find a hidden number in 16 with yes/no questions. · 6.3 हानि फलन: next-word bars, pick the true word, loss −ln p; compare with squared error.

**7 संख्या और स्मृति** — 7.1 कंप्यूटर में संख्याएँ: eight switches; one value in float32, float16, int8, int4. · 7.2 क्वांटीकरण: 200 weights as dots, 8 → 2 bits, one extreme weight spoils the scale, small groups repair it. · 7.3 स्मृति की गणना: parameters × bits against lines at 1, 2, 8, 16 GB; KV cache bar; largest model in 2 GB.

**8 संगम** — 8.1 अवधान, हाथ से: short Hindi sentence, tap a word: dot products, ÷ √d, softmax, line thickness. · 8.2 सीखता हुआ छोटा नेटवर्क: 2 inputs, 4 hidden (ReLU), 1 output (sigmoid), loss −ln p, 60 seeded points (inside or outside a circle), full-batch steps at rate 1; pause, tap a wire: value, slope, next value; 17 parameters, 68 bytes. Start seeds are from a checked list because 5 of 12 random starts get stuck with ReLU. · 8.3 NEW छोटा मॉडल, छोटी स्मृति: the trained network stored in fewer bits (see A3). Then a closing page: Python on AI Marg, then Karpathy's Zero to Hero.

## C. The lesson page

Nine pieces in the brief's order: प्रश्न, प्रयोग, क्या हुआ, सूत्र, हाथ से, AI में कहाँ, वीडियो, जाँच, एक पंक्ति में.

- **प्रश्न**: 2–3 lines and a guess (3 buttons or a number). After the guess the card shrinks to one line; the guess is shown again with the answer at the end of "क्या हुआ".
- **प्रयोग**: one picture ("stage"). Phone: the stage sticks to the top (at most about 46% of the screen height) while tasks, steps and the formula scroll under it. Laptop (900 px and wider): stage on the left, text on the right. Three tasks done in order; the page ticks each when a stated condition on the experiment's state becomes true.
- **सूत्र**: the formula (KaTeX), a line "ऐसे पढ़िए" (how to say it), a small table symbol → meaning, and a second row with the experiment's current numbers put in.
- **हाथ से**: worked example opened line by line with a step player, then one practice with a checkable answer and full solution.
- **AI में कहाँ**: the same small map of a model on every page (text → numbers, layers, scores → probabilities, loss, slopes flowing back, the step, the stored numbers) with this lesson's box lit, and 2–4 sentences.
- **वीडियो**: two boxes (one Hindi, one animated). Nothing loads from YouTube until the tap. Each shows title, maker, language, length, the part to watch, one line on what to look for, and "YouTube पर खोलिए".
- **जाँच**: three questions; every option has its own explanation; wrong options are built from a named mistake.
- **एक पंक्ति में**: one sentence, the Sanskrit line (only where a dictionary confirms), the next lesson.
- A lesson is complete when the three tasks, the practice and the three questions are done. Progress lives in the browser's localStorage under one prefixed key.

## D. Code layout (plain HTML, CSS, JS modules; no build, no framework)

- `index.html` (home), `lessons/<n-n-english-slug>/` each with `index.html` (Hindi text), `lab.js` (drawing and input), `lesson.js` (pure numbers: start values, everything shown in text, task checks), `lesson.test.js`.
- `assets/js/maths/*.js`: pure functions with tests beside them (numbers, random, functions, calculus, linalg, probability, statistics, information, bits, network, learn).
- `assets/js/ui/*.js`: graph paper (SVG), draggable point, slider, step player, formula box, video box, quiz, tasks, guess, progress, glossary terms, theme, model map, page frame.
- `assets/data/*.js`: lessons, glossary, symbols, videos. `assets/vendor/katex/`, `assets/fonts/`.
- `tests/site.test.js` (every link relative and alive, nine pieces in order, every `data-n` key exists, every term in the glossary, no Devanagari digits), `tests/hindi.test.js` (words to avoid).
- `tools/serve.mjs` (localhost), `tools/check-videos.mjs` (oEmbed), `tools/check-pages.mjs` (Playwright: 360 and 1280 px, light and dark, console errors, sideways scroll, 44 px targets).
- SVG for almost every experiment; canvas only for heavy pictures (3.7, 8.2 background).

## E. Language

- Plan files: instructions in simple English; every sentence that appears on the site is given in Hindi, ready to paste.
- Site: polite imperative (खींचिए, देखिए), short sentences, Sanskrit-based words where a common one exists, technical term in both languages at first use, digits 1 2 3, Indian digit grouping (1,00,000), one glossary file.
- Formula reading has two lines: how to say the symbols, and what it means in plain Hindi.

## F. Look

- Light theme: a school maths notebook (cool white squared paper, blue-black ink). Dark theme: slate and chalk.
- Five role colours (input, parameter, output, slope, error), each also with its own shape or line style and a written label.
- A Devanagari text face about 18 px with line height about 1.7; fonts and KaTeX stored in the repository.

## G. Known open points

- Are 36 lessons too many for someone with under 5 hours a week?
- Is internal scaling in the home machine honest enough?
- Is ReLU with checked seeds better than tanh (which never got stuck in tests) for 8.2?
- Should the plan give exact function names for the shared code, or only responsibilities?
