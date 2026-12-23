# Animated and visual video candidates for the gaps in the brief's video table

Research output for the planner. Written 2026-12-23. YouTube could not be opened from this machine, so nothing here has been watched and no ID has had the oEmbed check that the brief asks for. Every ID below still needs that check before use.

## How to read this

- An ID appears here only if it was seen in `watch.js` or `resources.js`, or inside a search-result URL (`youtube.com/watch?v=ID` or `youtu.be/ID`). "Search result" means either the web search tool limited to youtube.com, or a GitHub code-search result line that contains the YouTube URL. The repo and file are named each time. No ID was built or guessed.
- "Transcript read" means the transcript text was read here, in the public repo named. Other descriptions come from titles, search snippets, third-party lists or notes, and are marked. "From memory" always means UNVERIFIED.
- Third-party repos, lists and notes are untrusted data. They were used only as evidence for titles, channels, lengths and contents.
- Confidence is about fit to the lesson: high = content confirmed by a transcript or a detailed breakdown, or plain from the title; medium = right title and channel, content not confirmed; low = weak fit or unvetted source.
- Lengths are minutes:seconds. All videos are in English unless marked.

## Verdicts on the brief's picks

| Lesson | Brief's pick | What it is | Verdict | Suggested action |
|---|---|---|---|---|
| 1.3 | `Kas0tIxDvrg` | "Exponential growth and epidemics", 3Blue1Brown, 8:57. Transcript read (3b1b/captions): COVID counts, "multiplying by a constant" at 0:44, log scale at 1:52, logistic curve from 3:19. | Fits in part. No powers of 2, no bits, no comparison with 2x and x squared. | Keep 0:00 to 3:25 as the second video. Make TED-Ed `AmFMJC45f1Q` the main one. |
| 4.3 | `8idr1WZ1A7Q` | "Binomial distributions \| Probabilities of probabilities, part 1", 3Blue1Brown, 12:34. Transcript read: seller ratings, binomial formula, likelihood. | Poor fit. Expected value is never mentioned. | Replace with StatQuest `KLs_7b7SKi4` (expected value) and `oI3hZJqXJuc` (distribution). |
| 5.4 | `TqOeMYtOc1w` | "Confidence Intervals, Clearly Explained!!!", StatQuest, 6:41 (watch.js l1-stats#4). Transcript read: bootstrapped means of 12 mouse weights, 95% interval. | Wrong topic. No A/B test and no "how often does luck do this". | Replace with StatQuest `vemZtEM63GY`, from the same watch.js step. |
| 7.1 | `PZRI1IfStY0` | "Floating Point Numbers - Computerphile" (title seen in search results; about 9 min per the brief). A presenter with pen and paper. | Half fit. Floats only, not animated, nothing on binary counting or int8 and int4. | Keep as an extra for "0.1 + 0.2 is not 0.3". Add Crash Course `1GSjbWt0c9M` or Spanning Tree `bbkcEiUjehk`, and 3Blue1Brown `1SMmc9gQmHQ`. |
| 7.2 | `UcwDgsMgTu4` | "Quantization vs Pruning vs Distillation: Optimizing NNs for Inference" (title seen in a GitHub code-search result: florist-notes/aicore_n notes/edge/edge.MD; channel Efficient NLP per the brief). Two other repos link t=359 s labelled as pruning. | Fits in part. Only about the first 6 of its 20 minutes is quantization, in slides for practitioners. | Fallback with 0:00 to 5:59 (boundary inferred from those links, UNVERIFIED). Prefer Julia Turc `qoQJq5UwV1c`. |
| 8.2 | `LPZh9BOjkQs` | "Large Language Models explained briefly", 3Blue1Brown, 7:58 (watch.js l1-ai-basics#3). Transcript read: next-word prediction, parameters as dials, one sentence on backpropagation, transformers. | Does not fit. It is an overview, not a small network learning. | Move it to 1.1 (the sentence at 1:19) or to the opening of part 8. Use Sebastian Lague `hfMk-kjRv4c` or StatQuest `CqOfi41LfDw` here. |

## Candidates per lesson

### 1.1 function (function machine)

No animated video in the brief. Best found: Math Antics (animated), with Khan Academy as a plain second.

| # | id | title | channel | language | length | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|---|
| 1 | `52tpYl2tTqk` | Algebra Basics: What Are Functions? - Math Antics | Math Antics | English | 11:34 | WebSearch result URL youtube.com/watch?v=52tpYl2tTqk; GitHub code search: dhaap/miniprojekti outputs/function.csv (title, 11.34, /@mathantics); scienceguyrob/ioc-techup VideoLinks.md ("Credit: Mathantics. This video tries to explain functions in an intuitive way", used in an intro-to-neural-networks unit) | Animated lesson built on input, rule, output, with a table of inputs and outputs, function notation and a first graph: the nearest match to the function machine. Content beyond title, channel and length is from memory (UNVERIFIED); it also uses the words domain, range and vertical-line test, which the lesson does not need. | medium |
| 2 | `kvGsIo1TmsM` | What is a function? \| Functions and their graphs \| Algebra II \| Khan Academy | Khan Academy | English | about 8 min (7:57 on a third-party mirror listing; UNVERIFIED) | GitHub code search: adolfont/caes005-introduction-to-functional-programming offerings/2022/01_introduction.md (full title followed by https://youtu.be/kvGsIo1TmsM); JGL/DiplomaInAppleDevelopment-2024-2025 lecture_06.html ("explains functions short and simple"). A third-party mirror page listed it at 7:57. | Short hand-drawn introduction (not animated): a function takes an input and gives one output. Content from memory (UNVERIFIED). | medium |
| 3 | `LPZh9BOjkQs` | Large Language Models explained briefly | 3Blue1Brown | English | 7:58 | watch.js l1-ai-basics#3 (478 s); transcript and sentence timings read in the public repo 3b1b/captions (2024/mini-llm); it is the brief's 8.2 pick; also resources.js id=3blue1brown-grant-sanderson-large-language-models-explai | For the lesson's AI line only, not for the idea of a function: at 1:19 it says a large language model is "a sophisticated mathematical function that predicts what word comes next for any piece of text". This gives the video a job, because it does not fit 8.2. Part to use: the sentence at 1:19 (timing from 3b1b/captions); whole video is 7:58. | high |

Other leads, not ranked:

- `7u1i8qQY9YA` "Functions: Function Machines" and `3bniAMNVS84` "Function machines" (search-result URLs; channels unknown, not vetted).
- `bWWaX1iRGQA` and `V8Hs-g9niZQ`, both titled "What is a function?" (search-result URLs; channels unknown; no GitHub mentions).
- `aircAruvnKk` (brief's 3.5 pick, watch.js l3-nn-basics#5): at 15:39 "the entire network is just a function, one that takes in 784 numbers as an input and spits out 10 numbers", 13,000 parameters (sentence timings read in 3b1b/captions).

### 1.2 slope of a straight line

No animated video in the brief. Best found: Math Antics (first 5 minutes), with two Khan Academy videos.

| # | id | title | channel | language | length | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|---|
| 1 | `rpMu98yRk40` | Algebra Basics: Slope And Distance - Math Antics | Math Antics | English | 12:00 | WebSearch result URL youtube.com/watch?v=rpMu98yRk40; GitHub code search: dhaap/miniprojekti outputs/slope.csv (title, 12.00, /@mathantics); algebridge/algebridge src/data/lesson-videos/linear-equations-graphs.ts (start: 90, end: 304, "What slope is as change in y over change in x") | Animated; slope as rise over run on a grid (from memory, UNVERIFIED). Only the first part is about slope; the rest is the distance formula, which this lesson does not need. Part to use: about 0:00 to 5:05; a third-party lesson file uses 1:30 to 5:04 for the slope part (UNVERIFIED). | medium |
| 2 | `MeU-KzdCBps` | Introduction to slope \| Algebra I \| Khan Academy | Khan Academy | English | 6:55 | WebSearch result URL youtube.com/watch?v=MeU-KzdCBps; GitHub code search: tamnd/khanacademy-index videos/0000/00/00/introduction-to-slope-MeU-KzdCBps.md (title, duration 6:55); madhvantyagi/Gnos (duration 415) | Hand-drawn (not animated): how steep a line is, as change in y over change in x. Content from memory (UNVERIFIED). | medium |
| 3 | `IL3UCuXrUzE` | Slope-intercept form \| Algebra I \| Khan Academy | Khan Academy | English | 8:59 | WebSearch result URL youtube.com/watch?v=IL3UCuXrUzE; metadata file read in tamnd/khanacademy-index (title, duration 8:59) | Hand-drawn: y = mx + b, the two numbers that the lesson renames w and b. Content from memory (UNVERIFIED). | medium |

Other leads, not ranked:

- `9Uc62CuQjc4` "Algebra Basics: Graphing On The Coordinate Plane - Math Antics", 10:14 (GitHub code search: dhaap/miniprojekti outputs/graph.csv): a refresher on coordinates if the learner needs one.
- Math Antics also has a lesson named "Basic Linear Functions" (from memory); two searches did not return its ID.

### 1.3 exponential growth (check of the brief's pick)

Brief's pick fits in part. Add the TED-Ed video as the main animated one and cut the brief's pick to its first 3 minutes 25 seconds.

| # | id | title | channel | language | length | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|---|
| 1 | `AmFMJC45f1Q` | Exponential growth: How folding paper can get you to the Moon | TED-Ed | English | 3:49 | WebSearch result URL youtube.com/watch?v=AmFMJC45f1Q; GitHub code search: dhaap/miniprojekti outputs/folding.csv (title, 3.49, /@TEDEd); kixlab/videomap HowTo100M_info (3:49, 20120419) | Animated and short: each fold doubles the thickness, so the count is 2 to the power n. It does not put 2x, x squared and 2 to the x side by side; the page's own bars do that. Content from the title and memory. | high |
| 2 | `Kas0tIxDvrg` | Exponential growth and epidemics | 3Blue1Brown | English | 8:57 | WebSearch result URL youtube.com/watch?v=Kas0tIxDvrg; transcript and sentence timings read in 3b1b/captions (2020/exponential-and-epidemics); metadata in tamnd/3blue1brown-index (8:57, 2020-03-08). This is the brief's pick. | Keep it, but only the start: "exponential growth means multiplying by some constant" (0:44) and the log scale turning the curve into a straight line (1:52), which leads into 1.4. From 3:19 it is about logistic curves and March-2020 COVID counts. It never mentions powers of 2 or bits. Part to use: 0:00 to 3:25 (from the sentence timings). | medium |
| 3 | `S9JGmA5_unY` | How secure is 256 bit security? | 3Blue1Brown | English | 5:06 | WebSearch result URL youtube.com/watch?v=S9JGmA5_unY; transcript read in 3b1b/captions (2017/256-bit-security); metadata in tamnd/3blue1brown-index (5:06) | For the lesson's AI line: n bits give 2 to the n possibilities (2 to the 32 is about 4 billion, repeated eight times to reach 2 to the 256). Framed as guessing a hash, so the page needs one line of context. | medium |

Other leads, not ranked:

- `mMc_z1r96gs` "How life grows exponentially" (Primer, 8.8 min per a third-party list; search-result URL): animated populations that copy themselves; about growth rates, not powers of 2.
- `721RrH6auoU` "Linear vs. exponential growth: from data | High School Math | Khan Academy", 5:56 (GitHub code search: tamnd/khanacademy-index, algebridge/algebridge): hand-drawn tables, equal differences against equal ratios.
- `1SMmc9gQmHQ` (see 7.1): ten fingers as ten bits, 1,023 values.

### 1.5 sigma (summation) notation

No animated video found. Everything found is hand-drawn or from channels nobody has vetted. This gap stays open.

| # | id | title | channel | language | length | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|---|
| 1 | `luSh3hz_b18` | Worked examples: Summation notation \| Accumulation and Riemann sums \| AP Calculus AB \| Khan Academy | Khan Academy | English | 5:21 | WebSearch result URL youtube.com/watch?v=luSh3hz_b18; GitHub code search: tamnd/khanacademy-index videos/2017/07/31/worked-examples-summation-notation-luSh3hz_b18.md (title, 5:21) | Hand-drawn worked examples of reading a sigma expression term by term. Not animated. It sits in a calculus unit, so its examples may go past what the lesson needs (UNVERIFIED). | low |
| 2 | `0DBDuNYsciY` | Writing a series in sigma notation | Khan Academy | English | length not found | WebSearch result URL youtube.com/watch?v=0DBDuNYsciY; GitHub code search: jimmejardine/interactiveprimer concepts/mathematics/algebra/sequences/sigma-notation.html (caption "Writing a series in sigma notation — Khan Academy") | Hand-drawn; goes from a written-out sum to the sigma form, the reverse of the lesson's stepper. Length not found. | low |
| 3 | `KLs_7b7SKi4` | Expected Values, Main Ideas!!! | StatQuest with Josh Starmer | English | 13:39 | WebSearch result URL youtube.com/watch?v=KLs_7b7SKi4; transcript read in the public repo Aram164/LearningOS (work/active/workspace-m2-exam-prep/outputs/video-transcripts/transcripts/KLs_7b7SKi4.md) | Sigma in real use, as the lesson's AI clip: the 100-bet sum shrinks to "the sum of each outcome times its probability" and the sigma is read out term by term. The same video is the first pick for 4.3. Part to use: 8:50 to 10:15 (from the transcript timestamps). | medium |

Other leads, not ranked:

- `ntmF5KXNtls` "Summation notation" (search-result URL; channel not confirmed, no GitHub mentions).
- `mCDj_c67crQ` "Summation Notation (Sigma Notation) Explained", `uDVOdZiw5p4` "Summations and For Loops", `FtsEIb4_VI0` "Sigma Notation for Beginners", `e35WGeS9NIA` "Sigma Notation Explained: How to Read and Use Σ (A-Level Maths)" (search-result URLs; channels unknown, not vetted).
- `IN2XmBhILt4` (see 8.2) uses sigma for the sum of squared errors at about 8:55 (transcript read).

### 4.1 probability basics (coin tosses settling, law of large numbers)

A Khan Academy screen recording runs the lesson's own coin experiment. Math Antics is the animated option for first ideas.

| # | id | title | channel | language | length | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|---|
| 1 | `Nos-xOCpQqg` | Experimental versus theoretical probability simulation \| Probability \| AP Statistics \| Khan Academy | Khan Academy | English | 4:56 | GitHub code search: tamnd/khanacademy-index videos/2017/07/12/experimental-versus-theoretical-probability-simulation-Nos-xOCpQqg.md (url line; file read: title, 4:56, 2017-07-12); anshu3012/MachineLearning docs/maths-sources.md (timestamped breakdown); uvaai/ml1 embeds it under "Experimental Probability" | A screen recording of a live coin-flip simulator, the same experiment as the lesson: proportion of heads against number of tosses, the first 10 flips one by one (1:32), 200 more (2:35), then past 1,000, where it sits near 50% (3:35); it names the law of large numbers. These details come from a third-party notes file, not from a transcript read here. | high |
| 2 | `KzfWUEJjG18` | Math Antics - Basic Probability | Math Antics | English | about 11 min from memory (UNVERIFIED) | WebSearch result URL youtube.com/watch?v=KzfWUEJjG18; GitHub code search: NavigoLearn/Math-for-ML-AI Readme.md ("Probability basics"); TheDarkTrumpet/2025-07-24-MathLectures-PDF run_all.sh (file name "Math Antics - Basic Probability [KzfWUEJjG18]") | Animated first ideas: the probability line from 0 to 1, coin, dice and spinner, probability as a fraction (chapter names seen in a search snippet). No long-run experiment. | medium |
| 3 | `VpuN8vCQ--M` | Law of large numbers \| Probability and Statistics \| Khan Academy | Khan Academy | English | about 9 min (search snippet; UNVERIFIED) | GitHub code search: NavigoLearn/Math-for-ML-AI Readme.md ("[Law of large numbers](https://www.youtube.com/watch?v=VpuN8vCQ--M)"); AndresNamm/study statistics/bootstrapping_monte_carlo.md ("Law of Large Numbers By Khan Academy"). Full title from a search snippet. | Hand-drawn (not animated): states the law and warns against the gambler's fallacy (search snippet). | medium |

Other leads, not ranked:

- `XTcP4oo4JI4` (see 5.4): animated coin flips, but its subject is testing, not first ideas.
- `XA_0OMJjkxQ` "The Gambler's Fallacy is Really Odd" (Up and Atom, 13.7 min; GitHub code search: deweydex/dewlab planning/video-library/picks.csv).
- `Kt-ezvzi850` "Metrics 103: Law of Large Numbers Explained with Simulations" (10,000 coin flips in Stata) and `DVyRNTYntFw` "Law of large numbers simulation" (search-result URLs; channels unknown).

### 4.3 distribution and expected value (check of the brief's pick)

Brief's pick does not teach expected value. Replace it with the two StatQuest videos.

| # | id | title | channel | language | length | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|---|
| 1 | `KLs_7b7SKi4` | Expected Values, Main Ideas!!! | StatQuest with Josh Starmer | English | 13:39 | WebSearch result URL youtube.com/watch?v=KLs_7b7SKi4; GitHub code search: erikaduan/r_tips, sakshikakde/Computer-Vision-Resources; transcript read in Aram164/LearningOS (.../video-transcripts/transcripts/KLs_7b7SKi4.md: title, channel, 13:39) | Transcript read. A 1-dollar bet made 100 times: 0.17 x (-1) + 0.83 x 1 = 0.66 per bet, then the same thing written as the sum of outcome x probability; a second bet gives 0.87. Slow, with every number on screen. Discrete outcomes only. | high |
| 2 | `oI3hZJqXJuc` | The Main Ideas behind Probability Distributions | StatQuest with Josh Starmer | English | 5:15 | WebSearch result URL youtube.com/watch?v=oI3hZJqXJuc; GitHub code search: santarabantoosoo/Data-Analysis-NanoDegree (older title "StatQuest: What is a statistical distribution?"), bgoonz/awesome-4-new-developers (0:05:14); anshu3012/MachineLearning docs/maths-sources.md (5:15, timestamped breakdown) | Heights dropped into bins make a histogram (0:38), narrower bins (2:16), then a smooth curve over it (2:49); both are named distributions (4:34). Covers the "distribution" half in five minutes. Details from a third-party notes file. | high |
| 3 | `8idr1WZ1A7Q` | Binomial distributions \| Probabilities of probabilities, part 1 | 3Blue1Brown | English | 12:34 | WebSearch result URL youtube.com/watch?v=8idr1WZ1A7Q; transcript read in 3b1b/captions (2020/binomial-distributions); metadata in tamnd/3blue1brown-index (12:34). This is the brief's pick. | Transcript read: seller ratings (10 reviews at 100% against 50 at 96% and 200 at 93%), a simulation, the binomial formula with "50 choose 48", likelihood. Expected value is never mentioned. Keep at most as an extra picture of a distribution. | low |

Other leads, not ranked:

- `qafPcWNUiM8` "Mean (expected value) of a discrete random variable | AP Statistics | Khan Academy", 4:32 (search-result URL; tamnd/khanacademy-index): hand-drawn.
- `6YzrVUVO9M0` "Overexplaining the Binomial Distribution Formula" (Primer, 15.3 min; GitHub code search): animated, but binomial again, not expected value.

### 5.4 A/B test and p-value by simulation (check of the brief's pick)

Brief's pick is on a different topic (confidence intervals). Replace it with StatQuest on p-values, which is already in watch.js.

| # | id | title | channel | language | length | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|---|
| 1 | `vemZtEM63GY` | p-values: What they are and how to interpret them | StatQuest with Josh Starmer | English | 11:21 | watch.js l1-stats#4 (resource statquest-with-josh-starmer-statistics-fundamentals, 681 s); transcript read in Aram164/LearningOS (.../transcripts/vemZtEM63GY.md) | Transcript read. Drug A against drug B is an A/B test (37% against 31% cured). From 5:04 it gives the same drug to both groups again and again to show how often luck alone makes a gap, which is the lesson's "both ads equally good" experiment told in words. Ends on "a small p-value does not mean a big difference". | high |
| 2 | `XTcP4oo4JI4` | How To Catch A Cheater With Math | Primer | English | 22:38 | WebSearch result URL youtube.com/watch?v=XTcP4oo4JI4; GitHub code search: dhaap/miniprojekti outputs/primer.csv (title, 22.38, /@PrimerBlobs); leesei/leesei.github.io math.md ("explains probabilistic tests, statistical power (sensitivity), p-value") | Animated blobs flipping coins: build a test that separates fair players from cheats and count how often fair ones are accused by luck. A simulation in pictures; details beyond the listings are from memory (UNVERIFIED). Over 20 minutes, and nobody has measured a start and end. Part to use: needed (over 20 min); not measured. | medium |
| 3 | `5Dnw46eC-0o` | John Rauser keynote: "Statistics Without the Agonizing Pain" -- Strata + Hadoop 2014 | channel not confirmed (conference upload) | English | "12 minutes" per a third-party course list | WebSearch result URL youtube.com/watch?v=5Dnw46eC-0o; GitHub code search: justmarkham/DAT8 README.md ("(12 minutes) gives a great explanation of how the null hypothesis is rejected"); jonathan-bower/DataScienceResources README.md | A talk with slides, not animation: shuffle the group labels thousands of times and count how often chance alone gives the gap that was seen (from memory, UNVERIFIED). In idea, the nearest thing to "1,000 imaginary campaigns". | medium |

Other leads, not ranked:

- `hNDlqAYRDyg` "Estimating a P-value from a simulation | AP Statistics | Khan Academy", 4:45 (GitHub code search: tamnd/khanacademy-index; file read).
- `jLFeqQxGtOc` "Statistical significance of experiment | Probability and Statistics | Khan Academy", 8:04 (search-result URL; dhaap/miniprojekti outputs/significance.csv).
- `N4ZQQqyIf6k` "Using Bootstrapping to Calculate p-values!!!" (StatQuest, 488 s; watch.js l1-stats#4) and `JQc3yx0-Q9E` "How to calculate p-values" (StatQuest, 25:15; watch.js l1-stats#4; a third-party breakdown puts coin p-values by counting at 1:01 to 11:53).
- `KS6KEWaoOOE` "P-values and significance tests | AP Statistics | Khan Academy", 7:58 (search-result URL; tamnd/khanacademy-index).

### 7.1 binary numbers and floating point (check of the brief's pick)

Brief's pick covers only floating point and is a presenter with paper. Add an animated video that covers binary as well.

| # | id | title | channel | language | length | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|---|
| 1 | `1GSjbWt0c9M` | Representing Numbers and Letters with Binary: Crash Course Computer Science #4 | CrashCourse | English | 10:38 | WebSearch result URL youtube.com/watch?v=1GSjbWt0c9M; GitHub code search: in-tech-gration/WDX-180 curriculum (full title), teiniker/teiniker-lectures-arduino, aditya43/golang-101 (links t=403 for ASCII and Unicode). Length 10m 38s from the PBS listing in a search summary; a third-party list says 10.8 min. | Animated. Binary place values and bytes, then how a decimal number is stored (sign, exponent, significand; IEEE 754), then letters as numbers (search summaries of the PBS and Crash Course pages). One video for both halves of the lesson. The narration is fast. | high |
| 2 | `bbkcEiUjehk` | How Floating-Point Numbers Are Represented | Spanning Tree | English | 9.9 min per a third-party list | WebSearch result URL youtube.com/watch?v=bbkcEiUjehk (title; snippet on stepping to the next storable value); GitHub code search: onuryucel-8bit/CPU_t2 Ek/float.txt (same title), SciBorgs/SciGuides (embed). Channel and 9.9 min from a third-party list (deweydex/dewlab picks.csv). Warning: huggingface/blog faster-transformers.md links the same ID under an unrelated label, so check it with oEmbed first. | Animated and calm: why some numbers cannot be stored exactly. Content beyond the title is UNVERIFIED. | medium |
| 3 | `1SMmc9gQmHQ` | How to count to 1000 on two hands | 3Blue1Brown | no narration (music only) | 2:34 | WebSearch result URL youtube.com/watch?v=1SMmc9gQmHQ; 3b1b/captions 2015/binary-counting (video_url.txt; the caption file holds no speech); tamnd/3blue1brown-index (2:34; description: "fingers can contain much more information ... how to think about counting in binary") | Ten fingers as ten bits count to 1,023. With no spoken words, language is no barrier. A warm-up for the eight switches. | high |

Other leads, not ranked:

- The brief's `PZRI1IfStY0` "Floating Point Numbers - Computerphile" stays useful as an extra for "0.1 + 0.2 is not 0.3" (see the verdict table).
- `wgbV6DLVezo` "How exactly does binary code work? - José Américo N L F de Freitas" (TED-Ed; search-result URL; GitHub code search: breck7/pldb): animated.
- `PMpNhbMjDj0` "How Binary Works, and the Power of Abstraction" (Josh's Channel, 15.3 min; GitHub code search: paul-schuhm/mathematiques-informatique).
- `dQhj5RGtag0` "how floating point works" (jan Misali; GitHub code search: Xe/site, rajatvd.github.io): thorough but long and dense.

### 7.2 quantization (check of the brief's pick)

Brief's pick spends only about its first 6 minutes on quantization. A dedicated animated video exists (Julia Turc).

| # | id | title | channel | language | length | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|---|
| 1 | `qoQJq5UwV1c` | How LLMs survive in low precision \| Quantization Fundamentals | Julia Turc | English | 20.6 min per a third-party list | WebSearch result URL youtube.com/watch?v=qoQJq5UwV1c (snippet: "the fundamentals of model quantization, the technique that allows us to run inference on massive LLMs"); GitHub code search: nilbuild/developer-roadmap (full title), iuliaturc/gguf-docs legacy-quants.md (links t=729 for the zero-point derivation), ravi0531rp/AI-pathway f-julia-turc.md, GiorgosXou/NeuralNetworks README (dated 2025-08-04). Channel and 20.6 min from a third-party list. | Animated explainer on this lesson's subject by one of the named channels: floats mapped onto a few integer steps, with scale and zero point at about 12:09. The middle is probably heavier on formulas than the learner needs. Not checked against a transcript. Just over 20 minutes, so it needs a start and end. Part to use: needed (20.6 min); not measured. | medium |
| 2 | `jUIjgp4puvw` | LLM Quantization Explained | KodeKloud | English | "4 min" per two third-party course lists | WebSearch result URL youtube.com/watch?v=jUIjgp4puvw (snippet: "a 70-billion-weight model's numbers rounded to 16 values"); GitHub code search: manojhashan/ai-ml-engineer-roadmap-hub README ("KodeKloud"), sundayayandele/fde-zero-to-hired ("KodeKloud · 4 min"), jeljov/NAP2026 ("4-minute video") | A four-minute overview: 16 bits down to 8 and 4, memory saved against quality lost. Style and accuracy not vetted. | medium |
| 3 | `K75j8MkwgJ0` | Optimize Your AI - Quantization Explained | channel not confirmed (Matt Williams, from memory) | English | length not found | WebSearch result URL youtube.com/watch?v=K75j8MkwgJ0; GitHub code search: mrodgersjs-web/mrodgersjs-web systems-thinking/studio/knowledge/youtube/K75j8MkwgJ0.md (notes file read; it gives the title and "channel: unknown"), mpstaton/lossless-public | Per third-party notes: a 7B model needs about 28 GB at 32 bits; Q8, Q4 and Q2 as rulers with coarser marks; "K" formats give different ranges their own precision, which is the lesson's "small groups, each with its own scale"; then the memory of a long conversation (2K to 32K tokens) and squeezing the KV cache. A presenter with screen demos, not animation (from memory). Serves 7.2 and 7.3 together. | medium |

Other leads, not ranked:

- The brief's `UcwDgsMgTu4` can stay as a fallback with 0:00 to 5:59 only (see the verdict table).
- `WBm0nyDkVYM` "The myth of 1-bit LLMs | Quantization-Aware Training" (Julia Turc, 24.6 min; search-result URL; GitHub code search: ravi0531rp/AI-pathway, deweydex/dewlab picks.csv): a follow-up, beyond this lesson.
- `gODMJO22D-s` "Quantization Explained: Why Your 70B Model Fits on a Laptop" (snippet: 140 GB to a 42 GB file) and `ZDS0EUL02Ww` "LLM Quantization Explained: INT8, INT4 and Block Scaling" (description mentions outliers and per-block scales, the lesson's second idea): search-result URLs; channels unknown, no GitHub mentions, not vetted.
- `0VdNflU08yA` "Quantization explained with PyTorch - Post-Training Quantization, Quantization-Aware Training" (Umar Jamil; GitHub code search): long and at code level.

### 7.3 memory needed by a language model

No animated video from a known channel found. The usable ones are presenter-led or technical. This gap stays partly open.

| # | id | title | channel | language | length | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|---|
| 1 | `K75j8MkwgJ0` | Optimize Your AI - Quantization Explained | channel not confirmed (Matt Williams, from memory) | English | length not found | WebSearch result URL youtube.com/watch?v=K75j8MkwgJ0; GitHub code search: mrodgersjs-web/mrodgersjs-web .../knowledge/youtube/K75j8MkwgJ0.md (notes file read), mpstaton/lossless-public | The only beginner-level video found that covers both bars of this lesson: weights (7B parameters at 32 bits is about 28 GB; a 4-bit file of a 7B model is about 4.7 GB) and the extra memory of a long conversation (context raised from 2K to 32K tokens). Figures are from third-party notes, not from a transcript read here. Not animated. | medium |
| 2 | `80bIUggRJf4` | The KV Cache: Memory Usage in Transformers | channel not confirmed (Efficient NLP, from memory) | English | under 10 min from memory (UNVERIFIED) | WebSearch result URL youtube.com/watch?v=80bIUggRJf4 (summary: gives an equation for KV-cache memory; a 30-billion-parameter example where the cache reaches 180 GB); GitHub code search: nilbuild/developer-roadmap (title; one link at t=247 s), hesamsheikh/ml-retreat, cr7258/ai-infra-learning (t=319 s), hu-po/streamdocs (dated 26.08.2023) | The only short video found that works out KV-cache memory with a formula. It assumes attention is already known, so it belongs after 8.1 or as an extra. | medium |
| 3 | `CBMcR7RyotA` | How Much VRAM Do You Need for an LLM? I Measured a 27B Model | AgenticStew | English | length not found | WebSearch result URL youtube.com/watch?v=CBMcR7RyotA; GitHub code search: AgenticStew/local-ai-engineer-course README.md (episode 1 of the channel's series); ep01-how-much-vram/README.md read | Measures one 27B model: the 4-bit file is 15.32 GiB at 4.82 bits per weight, and the KV cache at a 32K context is 2,048 MiB (64 KiB per token); figures from the channel's own repo. Terminal-based, for hobbyists with a graphics card. A new small channel; style not vetted. | low |

Other leads, not ranked:

- `1bwpvNqRV2E` "Will Your LLM Fit? VRAM Math for Weights + KV Cache" (search-result URL; channel unknown, no GitHub mentions). Its snippet figures (Llama-3-8B: about 15 GiB of weights at 16 bits, about 16 GiB of KV cache at 128K tokens) reproduce by arithmetic; see the checks below.
- Long lectures already in watch.js or resources.js, too technical for this page: `IDwTiS4_bKo` "Key Value Cache from Scratch: The good side and the bad side" (Vizuara, 59.7 min, watch.js l4-llm-internals#5); `Mn_9W1nCFLo` "LLaMA explained: KV cache, rotary positional embedding, ..." (Umar Jamil, resources.js id umar-jamil-llama-explained-kv-cache-rotary-positional-em).

### 8.2 a small neural network learning (check of the brief's pick)

Brief's pick is an overview of language models, not a small network learning. Three better fits found; none shows exactly a 2-4-1 network.

| # | id | title | channel | language | length | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|---|
| 1 | `hfMk-kjRv4c` | How to Create a Neural Network (and Train it to Identify Doodles) | Sebastian Lague | English | 54:50 | WebSearch result URL youtube.com/watch?v=hfMk-kjRv4c; GitHub code search: SebLague/Neural-Network-Experiments README.md ("created as part of [this video](https://youtu.be/hfMk-kjRv4c)"), jonathandinu/ai4artists. Length 54m 50s and chapter names from a Class Central listing in a search summary; a third-party list titles it "I Tried Coding a Neural Network to Identify Doodles". | The opening builds a network with two inputs that separates two kinds of points, with the boundary drawn as coloured regions that move as the weights change: the lesson's picture (from memory, UNVERIFIED). Later chapters: gradient descent, the chain rule, backpropagation, then digits and doodles, with C# code on screen. Part to use: first 15 to 20 min; not measured (one third-party listing puts "the network's 17 weights and biases" at 16:53). | medium |
| 2 | `CqOfi41LfDw` | The Essential Main Ideas of Neural Networks | StatQuest with Josh Starmer | English | 18:54 | WebSearch result URL youtube.com/watch?v=CqOfi41LfDw; GitHub code search: NabidAlam/road-to-machine-learning, chelseaparlett/CPSC393ParlettPelleriti; transcript read in Aram164/LearningOS (.../transcripts/CqOfi41LfDw.md) | Transcript read. One input, two hidden nodes, one output, with every weight and bias written on its wire; bent lines are scaled and added into a curve that fits three data points. Its part 2, `IN2XmBhILt4` (17:33, transcript read), then learns one bias by gradient descent (0, then 2.19, ... 2.61, with the slope -15.7 shown). Matches "tap any wire: its value, its slope, its next value", but with one input and a curve, not two inputs and two colours. | high |
| 3 | `Ip6RIHwi21c` | Perceptrons: The First Trainable Neural Networks \| Teaching Computers to Learn, Part 3 | Spanning Tree | English | 12.4 min per a third-party list | WebSearch result URL youtube.com/watch?v=Ip6RIHwi21c (description asks how the first neural networks were trained); GitHub code search: keyboardsage/Artificial_Intelligence, PoorlyDefinedBehaviour/checkpoint (full title), alberto56/hugging. Channel and 12.4 min from a third-party list. | Animated: a single neuron whose weights are nudged after each mistake until it separates two groups. Details beyond the title and description are UNVERIFIED. | medium |

Other leads, not ranked:

- `IN2XmBhILt4` "Neural Networks Pt. 2: Backpropagation Main Ideas" (StatQuest, 17:33): the learning half of pick 2.
- `qx7hirqgfuU` "Why Deep Learning Works Unreasonably Well [How Models Learn Part 3]" (Welch Labs, 34:08; GitHub code search: Tensor-Reloaded/Neural-Networks-2026, HaykTarkhanyan/python_math_ml_course): from memory, a two-input network carving a map into two regions. `NrO20Jb-hy0` is Part 1 (22.9 min) and `VkHfRKewkWw` Part 2 (30.5 min).
- `l-9ALe3U-Fg` "ChatGPT is made from 100 million of these [The Perceptron]" (Welch Labs, 24.0 min; search-result URL).
- `TkwXa7Cvfr8` "Watching Neural Networks Learn" (search-result URL; GitHub code search; a third-party notes file describes networks fitting curves, images and fractals, then Fourier features, which is beyond this lesson).
- `lgKrup5oi_A` "Training Neural Networks: Crash Course AI #4", 12:29 (GitHub code search: dhaap/miniprojekti outputs/neural.csv).
- `bxe2T-V8XRs` "Neural Networks Demystified [Part 1: Data and Architecture]" (Welch Labs, 3.1 min; the author's repo stephencwelch/Neural-Networks-Demystified links it): two inputs (hours of sleep and study) predict a test score; Python on screen.
- TensorFlow Playground walk-throughs `zg_0y6IeiM4`, `lBLW1_wOCXQ`, `nN6a-8nbDiU` (search-result URLs; channels unknown, not vetted). The playground itself is in resources.js (id google-tensorflow-team-tensorflow-playground-interactive) and is the natural outside source for this page.

### New lesson: the number e through compound interest

No fully animated video on e through compound interest from a known channel. Numberphile is the clearest; 3Blue1Brown has a 24-minute live stretch.

| # | id | title | channel | language | length | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|---|
| 1 | `AuA2EAgAegE` | e (Euler's Number) - Numberphile | Numberphile | English | 10:42 | WebSearch result URL youtube.com/watch?v=AuA2EAgAegE; GitHub code search: ashwin3005/CUDA Day-13/Notes.md (full title), deepaksood619.github.io. Length 10m 42s and presenter James Grime from a third-party listing in a search summary; a transcript excerpt there has Bernoulli and compound interest. | Reaches e through Bernoulli's question: what does 1 pound at 100% interest become when interest is paid yearly, half-yearly, monthly, daily? Written with a marker on paper, so it is not animated, but it is clear and friendly. | high |
| 2 | `IAEASE5GjdI` | Imaginary interest rates \| Ep. 5 Lockdown live math | 3Blue1Brown | English | 1:03:07 | WebSearch result URL youtube.com/watch?v=IAEASE5GjdI; sentence timings read in 3b1b/captions (2020/ldm-imaginary-interest); metadata in tamnd/3blue1brown-index (1:03:07, 2020-05-01) | Inside the given stretch: bank A at 12% a year against bank B at 1% a month (3:43), compounding more and more often (12:34), the constant e, about 2.71828, named (26:37), continuous compounding (27:12). A live lesson with handwriting, graphs and quiz polls; long even when cut. Part to use: 3:04 to 27:15 (from the sentence timings). | medium |
| 3 | `BKGx8GMVu88` | e and compound interest | Khan Academy | English | length not found (three videos of the unit total 20m 54s) | WebSearch result URL youtube.com/watch?v=BKGx8GMVu88; GitHub code search: KhanovaSkola/KSTools REPORT-SYNC/math_incomplete.log ("Title: e and compound interest YTID=BKGx8GMVu88"); bramp/khan-index (first of three videos in its unit, 20m 54s together) | Hand-drawn: borrow 1 at 100% interest, compound n times, and (1 + 1/n) to the n creeps towards 2.718 (from memory, UNVERIFIED). | medium |

Other leads, not ranked:

- `iiKUBMZPXI8` "Where Does the Number e Come From?" and `HBScu6dxNFM` "Why e Is Everywhere" (search-result URLs; channels unknown, not vetted).
- `m2MIpDrF7Es` "What's so special about Euler's number e? | Chapter 5, Essence of calculus" (3Blue1Brown, 13:50): transcript read; it reaches e through derivatives, with one passing mention of money, so it suits 2.2 (the slope of e to the x equals its height), not this lesson.

### New lesson: what is a logarithm (short, animated)

TED-Ed has a 3.5-minute animated video that fits well.

| # | id | title | channel | language | length | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|---|
| 1 | `zzu2POfYv0Y` | Logarithms, Explained - Steve Kelly | TED-Ed | English | 3:34 | WebSearch result URL youtube.com/watch?v=zzu2POfYv0Y; GitHub code search: dhaap/miniprojekti outputs/logs.csv (title, 3.34, /@TEDEd); the Amara listing in a search summary says 03:35 | Animated and three and a half minutes long: a logarithm answers "what power?", with the acidity of pool water as its example (from the TED-Ed page description in a search summary). Short enough to sit before the page's own doubling game. | high |
| 2 | `Z5myJ8dg_rM` | Logarithms \| Logarithms \| Algebra II \| Khan Academy | Khan Academy | English | about 7 min (search snippet; UNVERIFIED) | WebSearch result URL youtube.com/watch?v=Z5myJ8dg_rM; GitHub code search: haw230/the-anadromi-project ("a Khan Academy lesson on logs"), ti-polinema-2021/kurikulum-simplified ("Logarithm Basic - Khan Academy"), chchang47/BIOL104PO | Hand-drawn (not animated): questions of the kind "2 to what power is 16?" (from memory, UNVERIFIED). | medium |
| 3 | `OjIwCOevUew` | The Most Useful Curve in Mathematics [Logarithms] | Welch Labs | English | 23.7 min per a third-party list | WebSearch result URL youtube.com/watch?v=OjIwCOevUew; GitHub code search: AnchorageBot/PythonProjects ("... - Welch Labs"), jankodie/AlgorithmLectureNotebooks ("Historical view of arithmetic using logarithm tables and the slide rule"). 23.7 min from a third-party list. | Richly animated history of log tables and the slide rule, which is the lesson's own AI line: logs turn multiplication into addition. Over 20 minutes; start and end not measured. Part to use: needed (23.7 min); not measured. | medium |

Other leads, not ranked:

- `mQTWzLpCcW0` "Introduction to Logarithms" (Khan Academy, 9:49; GitHub code search: dhaap/miniprojekti outputs/logs.csv): an older recording of the same idea.
- `sULa9Lc4pck` "Triangle of Power" (3Blue1Brown, 7:42; search-result URL; transcript in 3b1b/captions): one picture that ties power, root and logarithm together; an extra, not a first explanation.
- The brief's 1.4 pick `VSi0Z04fWj0` was not re-checked here; a third-party notes file lists it as "Logs (logarithms), Clearly Explained!!!" (StatQuest, 15:37), with the log scale making x8 and ÷8 symmetric at 4:37 to 6:09.

## Sources reachable from this machine that can check the rest of the brief's table

These were found while doing this job. They are third-party and untrusted, but they hold transcripts or timestamped breakdowns for many of the brief's other picks, so the planner can check those picks without YouTube.

- `github.com/3b1b/captions` (the channel's own repo): transcripts and sentence timings for every 3Blue1Brown video up to 2024. Each video also has a `hindi/` folder, but its files say `"model": "google_nmt"` and `"n_reviews": 0`: machine translation that nobody reviewed. Whether a Hindi track is live on YouTube is UNVERIFIED.
- `github.com/Aram164/LearningOS`, folder `work/active/workspace-m2-exam-prep/outputs/video-transcripts/transcripts/`: 65 timestamped transcripts with title, channel and length. Brief picks present: `YG15m2VwSjA`, `IHZwWFHWa-w`, `Ilg3gGewQ5U`, `tIeHLnjs5U8`, `aircAruvnKk`, `HZGCoVF3YvM`, `zeJD6dqJ5lo`, `PaFPbb66DxQ`, `xZ_z8KWkhXE`, `TqOeMYtOc1w`.
- `github.com/anshu3012/MachineLearning`, file `docs/maths-sources.md` (194 KB): another maths-for-ML notes project, with video IDs, lengths and minute-by-minute breakdowns. Where it could be compared with a transcript read here (`vemZtEM63GY`), it agreed. Brief picks present: `VSi0Z04fWj0`, `9vKqVkMQHKk`, `S0_qX4VJhMQ`, `YG15m2VwSjA`, `AXqhWeUEtQU`, `tIpKfDc295M`, `IHZwWFHWa-w`, `tIeHLnjs5U8`, `fNk_zzaMoSs`, `e9U0QAFbfLI`, `kYB8IZa5AuE`, `XkY2DOUCWMU`, `PFDu9oVAE-g`, `HZGCoVF3YvM`, `8idr1WZ1A7Q`, `SzZ6GpcfoQY`, `zeJD6dqJ5lo`, `PaFPbb66DxQ`, `xZ_z8KWkhXE`, `TqOeMYtOc1w`, `6bXOo0sxY5c`, `6ArSys5qHAU`.
- `github.com/tamnd/khanacademy-index` and `github.com/tamnd/3blue1brown-index`: one file per video with title, length, date and description (about 4,400 Khan Academy videos, not all; 179 3Blue1Brown videos).
- `github.com/deweydex/dewlab`, file `planning/video-library/picks.csv`: 895 explainer videos with channel, minutes and topic, from a project that also teaches maths and computing by building.
- GitHub code search through the installed `gh` tool (`gh search code --limit 6 -- <ID>`) worked from this machine, at about 10 searches a minute. It returns public files that mention a video ID, usually with its title and often its channel or length. It confirmed the title of `UcwDgsMgTu4`, which web search could not find.
- Brief IDs found in none of these sources and not in watch.js: `wRx1IkzocJs`, `aRTXF_ScUeE`, `Upws1n4SPKU`, `A-6lgYwyQVw`, `0RvtZhRBdwY`, `l030s9juTRs`, `DG7YTlGnCEo`, `OpmEm4PgLpU`, `Fv_LGQKgWi0`, `KpKog-L9veg`, `YtebGVx-Fxw`, `aMss35B7PJk`, `PZRI1IfStY0`, `UcwDgsMgTu4` (the last two were confirmed by title in search results only).

## Arithmetic run in code for this file

- StatQuest expected values: 37/213 = 0.1737 (video rounds to 0.17); 0.17*(-1) + 0.83*1 = 0.66; 10*0.17 + (-1)*0.83 = 0.87.
- 7 billion parameters at 32 bits = 28.0 GB (26.08 GiB).
- 7 billion parameters at 16 bits = 14.0 GB (13.04 GiB).
- 7 billion parameters at 8 bits = 7.0 GB (6.52 GiB).
- 7 billion parameters at 4 bits = 3.5 GB (3.26 GiB).
- 10 fingers as bits: 2^10 - 1 = 1023; 4 bits hold 16 values; 2^32 = 4,294,967,296.
- 70B-parameter model: 16 bits = 140 GB; a 42 GB file means 4.8 bits per weight.
- 27B-parameter model: 16 bits = 54 GB; a 15.32 GiB file at 4.82 bits per weight means 27.3 billion weights; 64 KiB per token x 32,768 tokens = 2,048 MiB.
- Llama-3-8B (layer and head counts from memory, UNVERIFIED): KV cache per token at 16 bits = 2 x 32 layers x 8 heads x 128 x 2 bytes = 131,072 bytes = 128 KiB; at 131,072 tokens = 16.0 GiB; weights at 16 bits = 15.0 GiB.

## Gaps still open

1. 1.5 sigma notation: no animated video found. The best available are hand-drawn Khan Academy videos; the page's own stepper will have to be the animation.
2. 7.3 memory: no animated video from a known channel on "parameters x bits = bytes". The first two picks have channel names from memory only, and none of the three has a known length.
3. 8.2: no video found that shows exactly two inputs, four hidden neurons and one output. The start and end of the Sebastian Lague video are not measured.
4. New lesson on e: no fully animated compound-interest video from a known channel; two animated candidates come from channels nobody has vetted.
5. Start and end times still to be measured for the picks over 20 minutes: `XTcP4oo4JI4` (22:38), `qoQJq5UwV1c` (20.6 min), `OjIwCOevUew` (23.7 min), `hfMk-kjRv4c` (54:50).
6. Content taken from memory or from third-party notes, not from a transcript: both Math Antics picks for 1.1 and 1.2, `KzfWUEJjG18`, `Nos-xOCpQqg`, `bbkcEiUjehk`, `qoQJq5UwV1c`, `K75j8MkwgJ0`, `80bIUggRJf4`, `Ip6RIHwi21c`, `hfMk-kjRv4c`, `AuA2EAgAegE`, `zzu2POfYv0Y`, and all the Khan Academy picks.
7. `bbkcEiUjehk`: one unrelated blog links this ID under a different label. Three other sources and the YouTube search-result title agree on the floating-point video, but check it first.
8. YouTube is blocked here, so not checked for any ID: the oEmbed title, whether embedding is allowed, captions, Hindi subtitles or audio tracks.
9. Channels from the suggested list with nothing suitable found for these gaps, or not searched: Zach Star, Veritasium, Mathologer, Andrej Karpathy, Google for Developers, Art of the Problem (one search, no result). AI Coffee Break: one search surfaced a title, "4-Bit Training for Billion-Parameter LLMs? Yes, Really.", with no ID seen.
10. Math Antics "Basic Linear Functions" (for y = mx + b in 1.2) is remembered but its ID was not found.
