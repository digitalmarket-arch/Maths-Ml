# गणित मार्ग: plan for a site in Hindi and English that teaches the maths behind AI

This file is the whole plan in short. The detail is in `plan/0-shared.md` (rules, look, shared code, home page, tests, publishing), `plan/glossary.md` (every word of the site) and `plan/1-…` to `plan/8-…` (every lesson in full).

## 1. सारांश (स्वामी के लिए)

**क्या बनेगा।** «गणित मार्ग»: हिंदी और अंग्रेज़ी की एक वेबसाइट, जो AI के पीछे का गणित सिखाती है। पाठक स्वयं भाषा चुनता है। इसमें 8 भाग और 36 पाठ हैं। हर पाठ में एक विचार और एक प्रयोग है, जिसे पाठक उँगली से चलाता है। सूत्र उसके बाद आता है। साइट GitHub Pages पर निःशुल्क चलेगी। निर्माण 10 चरणों में होगा, और हर चरण के बाद काम आपकी स्वीकृति के लिए रुकेगा।

**क्या बदला, और क्यों।**

1. **36 पाठ (34 नहीं)।** 1.6 (संख्या e और ln) जोड़ा, क्योंकि आगे के तीन पाठों को यह चाहिए। 8.3 जोड़ा: 8.2 का नेटवर्क कम बिट में, जिससे कम बिट का प्रभाव आँखों से दिखे।
2. **तीन मार्ग।** मुख्य मार्ग में 28 पाठ हैं। 8 पाठ «पगडंडी» हैं: वे पूरे बनेंगे, पर बाद में भी पढ़े जा सकते हैं। «सीधा मार्ग» पाँच पाठों में स्मृति की गणना तक ले जाता है।
3. **10 चरण (6 नहीं), और भाग 7 तीसरे चरण में।** छोटे चरण जाँचने में सरल हैं, और मुख्य लक्ष्य पहले बनता है।
4. **मुख्य पृष्ठ की मशीन** खर्च को «औसत से कितना अधिक या कम» के रूप में लेती है। सीधे रुपयों में वही कदम त्रुटि को बढ़ा देता है (कोड से जाँचा गया)। पाठ 2.5 में गेंद x² के वक्र पर चलती है, पहाड़ के मानचित्र पर नहीं, क्योंकि आपके जाँच-मान उसी वक्र के हैं।
5. **बेज़ प्रमेय** पहले 10,000 लोगों की गिनती से, फिर सूत्र से।
6. **स्मृति की दो गणनाएँ: कागज़ की और वास्तविक फ़ाइल की।** वास्तविक 4-बिट फ़ाइल हर भार पर लगभग 4.5 से 4.9 बिट लेती है। इसलिए 2 GB में 4 अरब नहीं, लगभग 3.3 से 3.6 अरब प्राचल आते हैं।
7. **वीडियो।** आपकी 64 ID में से 59 रखीं, 5 हटाईं, और 30 नए मुख्य वीडियो जोड़े। 4 पाठों के लिए अच्छा हिंदी वीडियो नहीं मिला, और वहाँ पृष्ठ यही कहता है।
8. **अभ्यास बढ़ाया।** आरंभ में «आरंभ से पहले» (स्कूल की 7 बातें), अंत में «अपनी जाँच», और पाँच पाठों में «एक और प्रश्न»।
9. **शब्द।** संस्कृत-मूल के शब्द चुने हैं। रोज़ के कुछ शब्द फिर भी रखे हैं (सही, गलत, कम, तेज़, कदम, खर्च, औसत), क्योंकि उनके संस्कृत रूप कठिन लगते हैं। आप कहें तो वे बदल जाएँगे।
10. **दो भाषाएँ (आपके कहने पर जोड़ी गईं)।** हर वाक्य हिंदी और अंग्रेज़ी, दोनों में है। पृष्ठ के ऊपर का बटन भाषा बदलता है, और पाठक का किया हुआ काम बना रहता है। साइट पहले हिंदी में खुलती है। हिंदी के वाक्य वही हैं जो आपने स्वीकार किए थे। आगे के हर पाठ में अंग्रेज़ी उसी समय लिखी जाएगी।

**क्या माना गया।** साइट का नाम «गणित मार्ग» है। 1 GB = 10⁹ बाइट है। साइट रिपॉज़िटरी की मुख्य शाखा (default branch) से छपेगी। बनाने वाला सत्र उसे प्रायः स्वयं नहीं छाप सकता, इसलिए वह हर चरण के अंत में एक लिंक और तीन क्लिक बताएगा।

**क्या जाँचा नहीं जा सका।** सभी 112 वीडियो और 3 प्लेलिस्ट के पते YouTube से मिला लिए गए हैं: नाम और बनाने वाला ठीक निकले। पर कोई वीडियो चलाकर नहीं देखा गया। देखने के समय लिखित पाठ (transcript) या अध्यायों से हैं, और 25 मुख्य वीडियो केवल शीर्षक देखकर चुने गए हैं। बनाने वाला उन्हें चलाकर देखेगा। शब्द NCERT की हिंदी पुस्तकों और CSTT की पुरानी शब्दावलियों से हैं, क्योंकि उनकी वेबसाइट नहीं खुलीं। सूत्र बोलने के ढंग प्रचलन से हैं: किसी हिंदी-माध्यम के गणित शिक्षक से एक बार पुष्टि करा लीजिए।

## 2. Learner, goals, way of teaching, language

**The reader.** An adult in India who reads Hindi or English, is at ease with percentages and money, has forgotten school algebra, has never written code and has only a few hours a week. Examples come from everyday business numbers in India (₹, advertising spend, leads, shop sales). The site never says who owns it.

**Goals.** After the course the reader can:

1. read a formula aloud, in Hindi or in English, and say what each symbol means;
2. explain how a model learns: error, slope, small step, repeat;
3. work out by hand a dot product, a matrix times a vector, a softmax, and one training step of one neuron;
4. work out how much memory a model needs, and what is lost when its numbers are made smaller.

The reader also trains a small network in the browser (8.2) and shrinks it (8.3). Python, data work and projects are not taught here: the site links to the owner's other course, AI Marg (`https://github.com/digitalmarket-arch/AI-ML`), for those.

**Way of teaching.** Top-down: see it work, move it by hand, name it, and only then the formula. Every lesson has the same nine pieces in the same order: प्रश्न, प्रयोग, क्या हुआ, सूत्र, हाथ से, AI में कहाँ, वीडियो, जाँच, एक पंक्ति में (Question, Experiment, What happened, Formula, By hand, Where in AI, Videos, Check, In one line).

- One idea per lesson; 30 to 45 minutes with its two main videos.
- The test of a lesson: hide all its text, and the experiment alone still gives the idea.
- The reader guesses first; the verdict comes later. The page notices each of the three tasks from the state of the experiment. A wrong answer gets an explanation of that mistake; nothing praises, scolds, scores or locks.
- A lesson that needs an earlier idea gives a two-line reminder and a link. A simplified picture says so in one line. Invented numbers carry the label «काल्पनिक संख्याएँ». Pages in parts 7 and 8 name an outside source to check against.

**Language** (full rules and the one glossary: `plan/glossary.md`).

- **Two languages, and the reader chooses.** Every text stands in Hindi and in English. A button at the top of every page shows the one or the other and keeps everything else as it is. The site opens in Hindi and remembers the choice (`plan/0-shared.md`, section 3.3).
- The English says the same as the Hindi, sentence by sentence, in plain words: "you", short sentences, British spelling, Indian grouping of digits. It uses the English term alone, and the glossary names both.
- The Hindi text is in Devanagari: short plain sentences (none over 18 words), आप with -इए verbs, digits 0 to 9, Indian grouping (1,00,000).
- Sanskrit-based words are chosen over Urdu-origin ones (प्रश्न, उत्तर, उदाहरण, परिणाम); the short list of kept everyday words is in the glossary, part A. A rare word is explained at first use.
- In the Hindi text a technical term is given in both languages the first time in each lesson: «अवकलज (derivative)». Only names from the glossary; a thing never has two names.
- The closing piece gives a Sanskrit note only where the glossary (part H) has a checked line. The English page explains the same Hindi word. No claim about ancient India anywhere.

## 3. The lessons

36 lessons. **main** = main road (28), **side** = side path «पगडंडी» (8, built in full, may be read later), ★ = short road to the memory lessons. The title on the page is the plain phrase, a colon, then the term. Folders are `lessons/<folder>/`.

| No. | Title in Hindi | Title in English | Folder | Road | Stage |
|---|---|---|---|---|---|
| **भाग 1** | **नींव** | **Foundations** | | | |
| 1.1 | संख्या डालिए, उत्तर निकलता है: फलन | Put a number in, an answer comes out: function | `1-1-function` | main ★ | 2 |
| 1.2 | सीधी रेखा कितनी खड़ी है: ढाल | How steep is a straight line: slope | `1-2-line-and-slope` | main | 2 |
| 1.3 | बार-बार दुगुना: घातांक | Doubling again and again: exponents | `1-3-exponents` | main ★ | 2 |
| 1.4 | कितनी बार दुगुना किया: लघुगणक | How many times did we double: logarithm | `1-4-logarithm` | main | 2 |
| 1.5 | सबको जोड़ने का छोटा चिह्न: Σ | A short sign for adding everything: Σ | `1-5-sum-sign` | main | 2 |
| 1.6 | लगातार बढ़त की संख्या: e | The number of constant growth: e | `1-6-number-e` | main | 2 |
| **भाग 2** | **कलन** | **Calculus** | | | |
| 2.1 | इसी क्षण की चाल: अवकलज | Speed at this very moment: derivative | `2-1-derivative` | main | 1 |
| 2.2 | ढाल निकालने के छोटे नियम | Short rules for finding slopes | `2-2-derivative-rules` | main | 4 |
| 2.3 | कड़ी से कड़ी: शृंखला नियम | Link by link: chain rule | `2-3-chain-rule` | main | 4 |
| 2.4 | दो दिशाओं की ढाल: प्रवणता | Slope in two directions: gradient | `2-4-gradient` | main | 4 |
| 2.5 | ढलान पर नीचे उतरना: प्रवणता अवरोहण | Walking downhill: gradient descent | `2-5-gradient-descent` | main | 4 |
| 2.6 | त्रुटि को पीछे की ओर बाँटना: पश्चप्रसार | Sharing the error backwards: backpropagation | `2-6-backpropagation` | main | 4 |
| 2.7 | छोटे टुकड़ों को जोड़ना: समाकल | Adding up small pieces: integral | `2-7-integral` | side | 4 |
| **भाग 3** | **रैखिक बीजगणित** | **Linear algebra** | | | |
| 3.1 | संख्याओं की सूची, एक तीर: सदिश | A list of numbers, one arrow: vector | `3-1-vector` | main | 5 |
| 3.2 | जोड़ी-जोड़ी गुणा, फिर सबका योग: अदिश गुणनफल | Multiply in pairs, then add everything: dot product | `3-2-dot-product` | main | 5 |
| 3.3 | संख्याओं की तालिका जो तीर घुमाती है: आव्यूह | A table of numbers that turns arrows: matrix | `3-3-matrix` | main | 5 |
| 3.4 | दो तालिकाओं का गुणा: आव्यूह गुणन | Multiplying two tables: matrix multiplication | `3-4-matrix-multiplication` | main | 5 |
| 3.5 | एक परत में कितनी संख्याएँ: प्राचल | How many numbers in one layer: parameters | `3-5-layer-and-parameters` | main | 5 |
| 3.6 | जो तीर अपनी दिशा नहीं बदलते: आइगेन सदिश | Arrows that keep their direction: eigenvectors | `3-6-eigenvectors` | side | 6 |
| 3.7 | कम संख्याओं में लगभग वही तालिका: निम्न-कोटि सन्निकटन | Almost the same table with fewer numbers: low-rank approximation | `3-7-low-rank` | side | 6 |
| **भाग 4** | **प्रायिकता** | **Probability** | | | |
| 4.1 | कितनी बार में कितनी बार: प्रायिकता | How often, out of how many times: probability | `4-1-probability` | main | 6 |
| 4.2 | जब यह पता हो, तब कितनी प्रायिकता: बेज़ प्रमेय | How likely, once you know this: Bayes’ theorem | `4-2-bayes` | side | 6 |
| 4.3 | बहुत बार में औसतन जो मिले: प्रत्याशित मान | What you get on average over many tries: expected value | `4-3-expected-value` | main | 6 |
| **भाग 5** | **सांख्यिकी** | **Statistics** | | | |
| 5.1 | बीच का मान और फैलाव का नाप | The middle value and a measure of spread | `5-1-mean-and-spread` | main | 7 |
| 5.2 | घंटी जैसा वक्र: प्रसामान्य बंटन | A bell-shaped curve: normal distribution | `5-2-normal-distribution` | side | 7 |
| 5.3 | बिंदुओं के बीच से सबसे अच्छी रेखा: समाश्रयण | The best line through the dots: regression | `5-3-correlation-regression` | side | 7 |
| 5.4 | अंतर सच है या संयोग: A/B जाँच | A real difference or chance: A/B test | `5-4-ab-test` | side | 7 |
| **भाग 6** | **सूचना और हानि** | **Information and loss** | | | |
| 6.1 | स्कोर से प्रायिकता: सॉफ़्टमैक्स | From scores to probabilities: softmax | `6-1-softmax` | main | 8 |
| 6.2 | औसत आश्चर्य: एन्ट्रॉपी | Average surprise: entropy | `6-2-entropy` | side | 8 |
| 6.3 | कितनी भूल हुई, एक संख्या में: हानि फलन | How big was the mistake, in one number: loss function | `6-3-loss` | main | 8 |
| **भाग 7** | **संख्या और स्मृति** | **Numbers and memory** | | | |
| 7.1 | कंप्यूटर में संख्याएँ: बिट और चल बिंदु | Numbers in a computer: bits and floating point | `7-1-numbers-in-computer` | main ★ | 3 |
| 7.2 | संख्या को पास के खाने में बिठाना: क्वांटीकरण | Fitting a number into a nearby slot: quantization | `7-2-quantization` | main ★ | 3 |
| 7.3 | मॉडल कितनी स्मृति लेगा: स्मृति की गणना | How much memory a model needs: working out memory | `7-3-memory` | main ★ | 3 |
| **भाग 8** | **संगम** | **Putting it together** | | | |
| 8.1 | किस शब्द पर कितना ध्यान: अवधान | How much attention to each word: attention | `8-1-attention` | main | 8 |
| 8.2 | 17 संख्याएँ जो सीखती हैं: छोटा नेटवर्क | 17 numbers that learn: a tiny network | `8-2-tiny-network` | main | 9 |
| 8.3 | वही नेटवर्क, कम बिट में | The same network, in fewer bits | `8-3-shrink-the-network` | main | 9 |

Other pages: home (`index.html`), «आरंभ से पहले» "Before you start" (`pages/start/`), «शब्दावली और प्रतीक» "Glossary and symbols" (`pages/glossary/`), «स्रोत» "Sources" (`pages/sources/`), «अपनी जाँच» "Test yourself" (`pages/check/`), «आगे क्या» "What next" (`pages/next/`), «नमूना पृष्ठ» "Sample page" (`pages/kit/`), `404.html`. After 8.3 the road goes on to Python on AI Marg, then to *Neural Networks: Zero to Hero* (which needs Python first).

## 4. Folders, files, shared pieces

Full tree and every signature: `plan/0-shared.md`, sections 2 and 5 to 7.

- `index.html`, `404.html`, `.nojekyll`, `package.json` (`"type": "module"`, no dependencies), `README.md`.
- `assets/css/site.css` (one style file) · `assets/fonts/` · `assets/vendor/katex/` · `assets/data/` (`lessons.js`, `glossary.js`, `videos.js`, `sources.js`).
- `assets/js/maths/`: pure, tested functions (`numbers`, `random`, `functions`, `calculus`, `linalg`, `probability`, `statistics`, `information`, `bits`, `network`, `learn`, `tinynet`), each with its `*.test.js`.
- `assets/js/ui/`: the shared pieces, written once: page shell, graph paper (`stage`), draggable point (`drag`), slider, chips, step-by-step player (`stepper`), task list, formula box, number field, hand practice, quiz, video box, reminder card, glossary pop-up, model map, progress, lesson map, interface words, language, motion.
- `lessons/<folder>/`: `index.html` (all text, in both languages), `lesson.js` (pure: numbers, start state, tasks), `lab.js` (drawing and input), `lesson.test.js`.
- `pages/…`, `tests/` (`site`, `languages`, `hindi`, `english`, `glossary`, `plan`), `tools/` (`serve.mjs`, `check-pages.mjs`, `check-trouble.mjs`, `check-videos.mjs`).

## 5. The look

A maths notebook, not a company's landing page: graph paper and ink in the light theme, slate and chalk in the dark one. Data is drawn in pen, the model in colour pencil. The experiment is the star of every page; nothing decorates. Full tokens and rules: `plan/0-shared.md`, sections 3 and 4.

| Idea | Colour (light / dark marks) | Second cue, always present |
|---|---|---|
| input | blue `#225fbb` / `#4a86be` | letter x, hollow ring, thin line |
| parameter | orange `#cb730f` / `#c89404` | letters w, b, diamond handle |
| output | teal `#049387` / `#1ab6a0` | letter y, filled square, thick line |
| slope | violet `#9d58f7` / `#a67afc` | word ढाल (slope), step with arrowhead, dashed line |
| error, loss | red `#c31530` / `#dc565d` | word त्रुटि (error), I-beam bar, dotted line |

The five colours passed a colour-blindness check in both themes; do not change a value. Labels sit inside the picture. Only "right" has a status colour (green chip «✓ सही», "✓ Right"); a wrong answer is never red.

**Type** (fonts stored in the repository): Mukta for text and labels, Baloo 2 for headings, Kalam for short handwritten notes, KaTeX for formulas.

**Lesson page.** Phone first (360 px wide): title, reminder cards, the question; then the experiment, with its live numbers above the picture and its controls under it, in thumb reach. The picture stays docked at the top of the screen while the tasks, the steps and the formula scroll under it. Laptop (from 900 px): picture docked on the left, tasks, steps and formula on the right. The other pieces follow in one readable column. Every target is at least 44 px. Nothing moves unless the reader acts; every animation can be paused, and stays still when the system asks for less motion.

## 6. Build rules and video rules

**Build rules**

- Plain HTML, CSS and JavaScript modules. No framework, no build step, no server, no login, no tracking, no cookies. Nothing comes from another site except a YouTube player after a tap. GitHub Pages hosts it.
- One folder per lesson. Shared things are written once in `assets/`. Only relative links and paths.
- Maths functions live apart from drawing code and are tested with `node --test` against known answers. **Every number on a page comes from code, never typed by hand**: numbers in the text go through `data-n`, and a test fails on any other digit.
- **Every text has its partner in the other language**, inside the same element. A test fails when one is missing or shows other numbers.
- KaTeX 0.19.1 and the fonts are stored in the repository.
- Dragging works by finger, mouse and arrow keys. Progress is saved in the browser only.
- The code is written for a learner to open and follow: short functions, plain names, a comment above each function.
- Pages are tested through `http://localhost:8000/ganit-marg/` (`node tools/serve.mjs`), never by double-clicking a file.

**Video rules** (`plan/0-shared.md`, section 10)

- Each box shows title, maker, language, length, the part to watch and what to look for. A reader of English sees the English video first, a reader of Hindi the Hindi one, and captions are asked for in the reader's language. A player loads only after a tap, from `www.youtube-nocookie.com`.
- Two main videos per lesson (one Hindi where a good one exists, one animated), together under 20 minutes. All others are extras. Playlist boxes close part 2 (on 2.7) and part 3 (on 3.7).
- Before an id is used, it is checked through YouTube's oEmbed address (`node tools/check-videos.mjs`). If it does not answer with the stored title, the builder finds another video and tells the owner. On 2026-12-23 all 112 ids and the 3 playlists answered with the right title and maker; videos disappear, so each stage checks its own again.

## 7. Stages

One stage per building session. Each stage ends with the site published and a stop for the owner's approval.

**How a stage runs**

1. Run `git fetch origin`. If a stage is ticked on some branch that is not merged into the default branch, stop and give the owner its merge link (`plan/0-shared.md`, section 15).
2. Read this file, then the files named for the stage in the table.
3. Work on one box of the stage's list in section 8 at a time: write the tests from the lesson's known answers, build in both languages (the plan holds the Hindi text, the English half is written now, by the rules at the end of part F of `plan/glossary.md`), run the lesson checklist (`plan/0-shared.md`, section 16), commit, push, tick the box.
4. When every box of the stage is ticked, go through "done when" below, tick the stage, commit, push and publish.
5. Send the final message in simple Hindi: the link, three things to try, everything that could not be checked. Then stop.

**If the plan is wrong:** follow `plan/0-shared.md`, section 1, and add a line under "Plan corrections" (section 9). The lesson list, the Hindi wording beyond typing slips, the names of terms, the approved look and the choice of videos belong to the owner: propose a change, do not make it.

| Stage | Builds | Read before building |
|---|---|---|
| 1 | Shared pieces, home page, lesson 2.1, sample page, glossary page, 404 | `plan/0-shared.md` (all), `plan/glossary.md` (parts A, C to F and H in full; in B the rows the pages use), `plan/2-calculus.md` (head and 2.1) |
| 2 | «आरंभ से पहले», lessons 1.1 to 1.6 | `plan/1-foundations.md` |
| 3 | Lessons 7.1 to 7.3, sources page | `plan/7-numbers-and-memory.md` |
| 4 | Lessons 2.2 to 2.7 | `plan/2-calculus.md` |
| 5 | Lessons 3.1 to 3.5 | `plan/3-linear-algebra.md` |
| 6 | Lessons 3.6, 3.7, 4.1 to 4.3 | `plan/3-linear-algebra.md`, `plan/4-probability.md` |
| 7 | Lessons 5.1 to 5.4 | `plan/5-statistics.md` |
| 8 | Lessons 6.1 to 6.3, 8.1 | `plan/6-information-and-loss.md`, `plan/8-putting-it-together.md` (8.1) |
| 9 | Lessons 8.2, 8.3, «अपनी जाँच», «आगे क्या» | `plan/8-putting-it-together.md` |
| 10 | Whole-site check | this file, `plan/0-shared.md` (sections 14 to 16) |

From stage 2 on, also read again `plan/0-shared.md` (sections 1, 3, 7 to 10, 16) and, in `plan/glossary.md`, parts C to F and the rows of the stage's lessons in parts B and H.

**Done when: every stage**

- `node --test` passes, with every known answer of each new lesson in its test file.
- `node tools/check-trouble.mjs` passes: what seldom happens must still work.
- `node tools/check-pages.mjs` passes for every built page at 360 px and 1280 px, light and dark, in Hindi and in English: no console error, no sideways scroll, every control works by mouse, touch and keys. The builder has looked at the screenshots.
- `node tools/check-videos.mjs` passes for the stage's ids and each new player was started once; or the final message says plainly that this could not be checked.
- Every new page meets "A lesson is done when" (`plan/0-shared.md`, section 16) and was read once from top to bottom in each language, as a beginner would.
- Pages of earlier stages were opened again and still pass.
- The stage is ticked, committed, pushed and published, and the final message is sent.

**Done when: each stage's own list**

1. **Stage 1.** The sample page shows every shared piece in both themes. Home page: on a 360 × 640 screen the title, both sentences, the live numbers, the whole picture and the step button fit on the first screen; from w = 0, b = 0 the error reads 210.5; one press gives w 0.9, b 2.8, error 133.055; press 19 is the first with error at most 1.05; each of the seven doors lights its part of the picture; the map shows 36 lessons, 35 of them as «शीघ्र आ रहा है». One press on the language button changes every text of the page, keeps what the reader has done, and holds on the next page. Lesson 2.1 has all nine pieces and the page notices its three tasks. GitHub Pages is on and the site opens at its address, or the owner has the exact clicks. **The owner's approval of this stage fixes the look**: later stages do not change colours, type, layout or shared pieces without asking.
2. **Stage 2.** «आरंभ से पहले» and lessons 1.1 to 1.6 are built. The reminder card of 2.1 links to 1.2. The door «रेखा» opens part 1.
3. **Stage 3.** Lessons 7.1 to 7.3 are built; each names its outside source, and the numbers the spec marks for comparison agree with it. The short road 1.1 → 1.3 → 7.1 → 7.2 → 7.3 can be walked with every link alive.
4. **Stage 4.** Lessons 2.2 to 2.7 are built; 2.7 ends with the *Essence of calculus* playlist box; the home page's line «मशीन यह कदम कैसे चुनती है?» links to 2.5.
5. **Stage 5.** Lessons 3.1 to 3.5 are built; «एक और प्रश्न» on 3.2 and 3.3 gives new questions whose answers the tests check.
6. **Stage 6.** Lessons 3.6, 3.7 and 4.1 to 4.3 are built; 3.7 ends with the *Essence of linear algebra* playlist box.
7. **Stage 7.** Lessons 5.1 to 5.4 are built; 5.1 says that the site divides by n.
8. **Stage 8.** Lessons 6.1 to 6.3 and 8.1 are built; «एक और प्रश्न» works on 6.1; the links from 7.3 to 8.1 are alive.
9. **Stage 9.** Lessons 8.2 and 8.3, «अपनी जाँच» and «आगे क्या» are built. Training in 8.2 repeats the seeded table of `plan/0-shared.md`, section 6.3. No lesson shows «शीघ्र आ रहा है» any more.
10. **Stage 10: whole-site check.** Every item of "The whole-site check" (`plan/0-shared.md`, section 16) is done and reported: links, videos, numbers, the four goals, Hindi and English, keyboard and slow connection, licences, privacy.

## 8. Progress

The builder ticks a lesson when it is done, and a stage when all its boxes and its "done when" list are done.

**Stages**

- [ ] Stage 1: shared pieces, home page, lesson 2.1
- [ ] Stage 2: «आरंभ से पहले», part 1
- [ ] Stage 3: part 7
- [ ] Stage 4: rest of part 2
- [ ] Stage 5: part 3, lessons 3.1 to 3.5
- [ ] Stage 6: lessons 3.6, 3.7 and part 4
- [ ] Stage 7: part 5
- [ ] Stage 8: part 6 and lesson 8.1
- [ ] Stage 9: lessons 8.2, 8.3, «अपनी जाँच», «आगे क्या»
- [ ] Stage 10: whole-site check

**Lessons and pages** (in building order)

Stage 1
- [x] 1a Look, page shell, the whole maths library with its known-answer tests (`assets/js/maths/`, `plan/0-shared.md` section 6), tools and tests (`site.css`, `page.js`, `serve.mjs`, `check-pages.mjs`, the three test files)
- [x] 1b Shared pieces and «नमूना पृष्ठ» (`pages/kit/`)
- [x] 1c Lesson 2.1
- [x] 1d Home page: machine, doors, map
- [x] 1e «शब्दावली और प्रतीक», `404.html`, `README.md`, publishing
- [x] 1f Two languages: every text in Hindi and in English, with the button at the top of every page

Stage 2
- [ ] «आरंभ से पहले»
- [ ] 1.1
- [ ] 1.2
- [ ] 1.3
- [ ] 1.4
- [ ] 1.5
- [ ] 1.6

Stage 3
- [ ] 7.1
- [ ] 7.2
- [ ] 7.3
- [ ] «स्रोत»

Stage 4
- [ ] 2.2
- [ ] 2.3
- [ ] 2.4
- [ ] 2.5
- [ ] 2.6
- [ ] 2.7

Stage 5
- [ ] 3.1
- [ ] 3.2
- [ ] 3.3
- [ ] 3.4
- [ ] 3.5

Stage 6
- [ ] 3.6
- [ ] 3.7
- [ ] 4.1
- [ ] 4.2
- [ ] 4.3

Stage 7
- [ ] 5.1
- [ ] 5.2
- [ ] 5.3
- [ ] 5.4

Stage 8
- [ ] 6.1
- [ ] 6.2
- [ ] 6.3
- [ ] 8.1

Stage 9
- [ ] 8.2
- [ ] 8.3
- [ ] «अपनी जाँच»
- [ ] «आगे क्या»

## 9. Plan corrections

The builder adds one line here for each place where the plan was wrong and what was done: stage, file, what, why.

- Stage 1, `plan/0-shared.md` 6.3: `softmax([2, 1, 0], 2)` starts with 0.5065, not 0.5064 (the value is 0.50648…; a rounding slip).
- Stage 1, `plan/2-calculus.md` 2.1: nine short wordings were changed because they broke the site's own text rules (a danda right after a digit or a Latin letter looks like a 1; no semicolons). Later lesson files hold the same slip in places; `tests/hindi.test.js` finds it, and a small word before the danda («वाला», «है», «के पास») cures it.
- Stage 1, `plan/2-calculus.md` 2.1: one line that says what P, Q and h are, and a hint for the practice question, were missing. Both were added.
- Stage 1, `plan/0-shared.md` 12: the course takes about 19 hours on the main road and 24 in all, not 17 and 22. The page adds up the minutes in the lesson files.
- Stage 1, `plan/0-shared.md` 12: with reduced motion «अपने-आप चलाइए» goes to the best line at once, not one step per press. Otherwise two buttons would do the same and the third task would need 19 presses.
- Stage 1, `plan/0-shared.md` 12: the line «पिछली बार आप … पर रुके थे» stands at the top of the page, not above the map: one tap instead of a long scroll.
- Stage 1, `plan/0-shared.md` 12: words that the page needs but the plan did not have were written and are now in section 12: what त्रुटि, w and b are, the texts of the three tasks, the line above the doors, the notes at the map, the box «प्रगति कोड».
- Stage 1, `plan/0-shared.md` 2: the home page has code of its own, so it got a folder, `home/`, built like a lesson (numbers apart from drawing, with tests).
- Stage 1, `plan/0-shared.md` 5: the table of shared pieces now shows the calls of the finished code. A few small files were added so that each file keeps one job (`lesson-page.js`, `guess.js`, `readout.js`, `link.js`, `html.js`). `remind.js` was not needed: a `<details>` card opens without a script.
- Stage 1, `plan/0-shared.md` 7: `lesson.js` also gives `readings` (the live numbers) and `STEPS`; three more kinds of number places exist (`data-live`, `data-q`, `data-time`), all of them compared with the code by the tests.
- Stage 1, `plan/0-shared.md` 11: the progress code has 24 signs, not about 21. The last two notice a slip in typing.
- Stage 1, `plan/2-calculus.md` 2.1: the plain meaning of हानि now reads as in the glossary, which decides.
- Stage 1, `plan/glossary.md` C: the words that the interface needed and the list did not have were added at its end (search, menu, progress code, model map).
- Stage 1, `plan/0-shared.md` 5 and 14: words in a picture may not lie on each other. A name that moves tries several places (`freeLabel`), a note by hand gives way (`hideCovered`), and `check-pages` tries every handle position. `hindi.test.js` now also fails when a word is explained only after its first use.
- Stage 1, `plan/0-shared.md` 15: a stage is merged into `main`, and the owner first makes `main` the default branch. In the old order (merge into the planning branch, change the default later) stage 1 would have stayed behind on the old branch.
- Stage 1, `plan/0-shared.md` 6.1: `sameAnswer` took a whole number for an answer with decimals (31 for 30.5 in lesson 2.1). At least one decimal must stay now.
- Stage 1, `plan/0-shared.md` 7: the steps of «क्या हुआ» moved the picture and thereby ticked the reader's tasks. A lab now runs them inside `tasks.quietly(…)`.
- Stage 1, `plan/0-shared.md` 12: the second task of the home page counts only the reader's own presses, and only when the line was not good before.
- Stage 1, `plan/0-shared.md` 3: the line «प्रयोग नहीं चल रहा?» came after 5 seconds even while a slow line was still loading. Now it waits until everything has loaded.
- Stage 1, `plan/2-calculus.md` 2.1: the first hint said «नीचे h के बटन», but on a laptop the buttons stand beside the text. It says «चित्र के नीचे» now.
- Stage 1, `plan/0-shared.md` 14: `tools/check-trouble.mjs` was added: it tries what seldom happens (no storage, a lost file, very large text, a slow line, keys).
- Stage 1, `plan/0-shared.md` 3.3 (new): the owner asked for the site in Hindi and in English, and the reader chooses. The plan was made for Hindi alone, so every part of it that speaks of text now speaks of both. The Hindi sentences did not change.
- Stage 1, `plan/0-shared.md` 10: `language: 'अंग्रेज़ी'` in a video row became `spoken: 'en'`, because the box says it in two languages. A reader of English gets the English video first and captions in English.
- Stage 1, `plan/0-shared.md` 14: an `index.html` may have 90 KB instead of 60, because it holds two languages. Packed for the journey lesson 2.1 has 11 KB (7 KB with Hindi alone), less than one of the fonts.
- Stage 1, `plan/0-shared.md` 8: the formula of 2.1 did not fit a phone with English words. `\two{average}{slope}` sets two words one below the other.
- Stage 1, `plan/glossary.md` C: nothing compared the words on the buttons with the word list. The list has an English column now, and `tests/glossary.test.js` compares both languages.
