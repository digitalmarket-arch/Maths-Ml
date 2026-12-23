# AI Marg — digest for the maths-site plan

Research job: study the owner's other site "AI Marg" so the plan for the Hindi maths site can link to it and learn from its labs.

**Source.** Read-only clone at `/home/user/digitalmarket-arch/ai-ml`, branch `ccr-d2e52eb0-624rlk`, HEAD `f20963e` (2026-12-23, "Add Fast track: use and change small AI apps first, learn why after"). `git status --porcelain` printed 0 lines before and after this work: nothing in the clone was changed.

**How to read the labels.**
- **V** = verified: read in the named file (line numbers given), or computed by a script kept in `<scratch>/research/aimarg-work/` (list in Appendix B).
- **U** = unverified: from memory or inference. Treat as a lead, not a fact.

**What could not be done here (blocked, not tried another way).**
- The live site `digitalmarket-arch.github.io` (proxy refused the host) and the repository page on `github.com` (HTTP 403, "GitHub access to this repository is not enabled for this session"). So the public URL is taken from the repository's own files and was not opened.
- `youtube.com`: no oEmbed check, no playback, no transcript. Every "this video matches lesson X" below is a match **by title only**.
- No vidIQ tool was called (not allowed for this job).

**Where things are in this file** (line numbers, for reading in parts). Sections 1 to 8 are the digest; Appendix A is the long table of every matching video.

| Line | Section |
|---|---|
| 33 | 1. What AI Marg teaches, where it lives, how to link to it |
| 183 | 2. How the three labs are built |
| 374 | 3. Design tokens (V: assets/css/style.css lines 1–130; ratios computed by `contrast.js`) |
| 458 | 4. `data/watch.js`: the video path |
| 557 | 5. Hindi (Devanagari) words AI Marg already uses |
| 794 | 6. Does AI Marg have an experiment for the derivative, Bayes' theorem or logarithms? |
| 816 | 7. How AI Marg embeds and checks videos, and what to reuse |
| 866 | 8. Other things in AI Marg that matter for the plan |
| 891 | Appendix A. Every video in AI Marg that matches one of our lessons |
| 1498 | Appendix B. Scratch files behind this digest |

---

## 1. What AI Marg teaches, where it lives, how to link to it

### 1.1 What it is (V: README.md lines 3–23; `node scripts/check-data.js` run on 2026-12-23)

- A free course site that "takes a complete beginner from their first line of Python to building LLM apps and AI agents", built from free videos (YouTube, NPTEL and others), "Indian teachers come first".
- Counts (README line 23): 4 levels, 27 modules, 428 resources (409 with verified links), 350 quiz questions, 81 auto-graded coding exercises, 27 labs, 18 projects, 10 Fast track projects, 180 glossary terms, 374 diagrams. The check script printed `modules 27 · resources 428 · questions 350 · exercises 81 · projects 18 · glossary 180` and "All data checks passed."
- Language: `<html lang="en">` (index.html). Lesson cards are "in simple English, with Hindi words in brackets for harder terms" (README line 23). It is **not** a Hindi site: see section 5 and section 8.
- Four ways through the same content: **Learn** (module pages with lesson cards, videos, a lab, practice, a quiz), **Play** (`#play`, the same content as a game), **Watch** (`#watch`, every recommended video as one path), **Fast track** (`#fast`, ten small projects first, theory after).
- Built as plain HTML, CSS and JavaScript with no build step and no framework (README line 381); one page (`index.html`, 110 lines) with a hash router; data in `data/*.js` on `window.AIM`; progress in `localStorage['aimarg.progress.v1']`, with optional sign-in sync.

### 1.2 Levels and modules (V: `data/course.js`, `data/labs.js`, `data/watch.js` loaded in node)

Levels: 1 Ārambha ("Beginning") — Foundations, 8–10 weeks; 2 Abhyāsa ("Practice") — Core Machine Learning, 10–12 weeks; 3 Prāvīṇya ("Proficiency") — Deep Learning & Deployment, 12–14 weeks; 4 Naipuṇya ("Mastery") — Generative AI, LLMs, Agents & Research, 14–16 weeks.

| Level | Module id | Title | Hours (course.js) | Lab id — lab title | Watch path: videos (hours) + off-site courses |
|---|---|---|---|---|---|
| 1 | `l1-ai-basics` | What is AI? (no coding) | 6 | `learn` — Teach the machine: rules vs learning | 13 (4.8 h) + 3 |
| 1 | `l1-python` | Python from Zero | 25 | `pytrace` — Step through Python | 153 (49.2 h) + 1 |
| 1 | `l1-tools` | Your AI Toolkit: Colab, Jupyter, Git & GitHub | 8 | `git` — Git branching | 14 (10.6 h) |
| 1 | `l1-stats` | Statistics & Probability for ML | 14 | `clt` — Sample means & the bell curve | 67 (21.1 h) + 2 |
| 1 | `l1-linalg-calc` | Linear Algebra & Calculus (intuition first) | 12 | `matrix` — Matrix transformations | 70 (40.7 h) |
| 1 | `l1-numpy-pandas` | Data Handling with NumPy & Pandas | 14 | `groupby` — pandas groupby: split, apply, combine | 51 (28.3 h) + 2 |
| 1 | `l1-eda-viz-sql` | EDA, Visualisation & SQL | 14 | `sql` — SQL JOINs and GROUP BY | 43 (18.7 h) + 2 |
| 2 | `l2-ml-foundations` | How Machine Learning Works | 10 | `overfit` — Underfitting vs overfitting | 18 (7.4 h) + 2 |
| 2 | `l2-regression` | Regression & Gradient Descent | 16 | `gradient` — Gradient descent | 50 (23.1 h) + 2 |
| 2 | `l2-classification` | Classification Algorithms | 16 | `knn` — K-Nearest Neighbours: loan risk map | 58 (19.3 h) + 2 |
| 2 | `l2-metrics-tuning` | Model Evaluation & Tuning | 14 | `threshold` — Threshold, confusion matrix & ₹ cost | 25 (10.1 h) |
| 2 | `l2-trees-ensembles` | Decision Trees & Ensembles | 16 | `tree` — Decision tree & forest | 74 (29.6 h) + 2 |
| 2 | `l2-unsupervised` | Unsupervised Learning | 14 | `kmeans` — K-Means: group your customers | 40 (14.3 h) + 1 |
| 2 | `l2-feature-eng` | Feature Engineering, Pipelines & Kaggle | 20 | `scaling` — Scaling, encoding and leakage | 45 (22.3 h) + 3 |
| 3 | `l3-nn-basics` | Neural Networks from Scratch | 18 | `neuralnet` — Neural network playground | 124 (57.7 h) + 1 |
| 3 | `l3-pytorch` | PyTorch (and Keras) in Practice | 16 | `trainloop` — The PyTorch training loop | 22 (48.8 h) + 1 |
| 3 | `l3-cv` | Computer Vision | 24 | `convolution` — Convolution filters & pooling | 45 (25.9 h) + 2 |
| 3 | `l3-nlp` | Natural Language Processing | 18 | `embeddings` — Word embeddings: words as vectors | 87 (47.6 h) + 1 |
| 3 | `l3-transformers` | Transformers & Hugging Face | 20 | `tokenizer` — Tokenizer (BPE) lab | 27 (23.1 h) + 2 |
| 3 | `l3-mlops` | Deployment & MLOps | 24 | `drift` — Data drift monitor | 65 (37.4 h) |
| 4 | `l4-llm-internals` | How LLMs Work (build a GPT) | 26 | `sampling` — Next-token sampling: temperature, top-k, top-p | 59 (31.5 h) |
| 4 | `l4-llm-apps` | Building LLM Apps: Prompting & RAG | 24 | `rag` — RAG retrieval: find the right chunk | 32 (29.7 h) + 3 |
| 4 | `l4-finetuning` | Fine-tuning & Aligning LLMs | 20 | `lora` — LoRA and quantisation | 14 (12.9 h) + 4 |
| 4 | `l4-agents` | AI Agents | 22 | `agent` — AI agent loop simulator | 40 (46.3 h) + 3 |
| 4 | `l4-gen-vision` | Generative Vision: GANs, VAEs & Diffusion | 18 | `diffusion` — Diffusion: noise in, picture out | 58 (36.2 h) + 2 |
| 4 | `l4-rl` | Reinforcement Learning | 20 | `qlearn` — Q-learning: the delivery rider | 46 (34.8 h) + 1 |
| 4 | `l4-research-career` | Research Skills, System Design & Career | 16 | `significance` — Is the improvement real? | 5 (6.8 h) + 3 |

Every module has exactly one lab and every lab has exactly 4 tasks (27 labs, V).

### 1.3 What AI Marg assumes, and where the maths site fits (V: `prerequisites`, `topics` in data/course.js)

- `l1-linalg-calc` prerequisites: `l1-python` and "School algebra: equations, powers, and the graph of a straight line (y = mx + c)". Its topics: vectors, dot product, norms; matrices, matrix multiplication; linear transformations, determinants; eigenvalues and eigenvectors (intuition); derivatives, partial derivatives, chain rule; gradients and why gradient descent works. All of that in 12 hours.
- `l1-stats` prerequisites: `l1-python` and "School arithmetic: fractions, percentages, squares and square roots". Topics: mean, median, mode, variance, standard deviation; normal, binomial, uniform distributions; probability rules, conditional probability, Bayes theorem; central limit theorem; sampling, confidence intervals; hypothesis testing, p-values, A/B testing; correlation vs causation. 14 hours.
- What AI Marg does not teach (V: keyword counts over all lesson text of the 27 modules in data/course.js, plus title searches of the 1,345 Watch videos, the 110 Fast track videos, the 27 lab files and the 374 figures):
  - **Never mentioned:** compound interest, exponents or exponential growth, the number e, sigma notation (0 mentions each in the lesson text; no video, lab or figure).
  - **Functions as school maths:** `f(x)` appears twice in all the lesson text, both in `l1-linalg-calc`. No video, lab or figure on what a function is or on the graph of a straight line.
  - **Integrals:** named only to be set aside. The figure `l1-linalg-calc/derivative-slope` says in its caption: "The area under a curve is a different idea, called an integral; this module does not need it."
  - **Binary and floating-point numbers:** no lesson, video, lab or figure. "Bit" in the number sense appears in one module only, `l4-finetuning` (24 mentions: 4-bit, 8-bit, 16-bit, "bits per weight"), where quantisation is described; "floating point" is never mentioned.
  - **Logarithms:** used as a tool, never taught. "log" or "ln" appears 26 times in the lesson text (9 in `l2-feature-eng`, for the log transform); there is one 8-minute video (`KzQQCtgzQbw`, "What is logarithm?") and one static figure (`l2-feature-eng/log-squeeze`).
- What it does name in lesson text, for our later parts (mentions per module): softmax 8 (`l3-nn-basics` 3, `l3-transformers` 2); cross-entropy 6 (all in `l3-nn-basics`); entropy on its own 10 (all in `l2-trees-ensembles`, for decision trees); quantisation 9 (all in `l4-finetuning`); KV cache 7 (all in `l4-llm-internals`); GGUF 2 (`l4-finetuning`); llama.cpp or Ollama 10 (`l4-llm-apps` 6, `l4-finetuning` 4).
- **One formula both sites must agree on (our lesson 7.3).** AI Marg's key term "Quantisation" in `l4-finetuning` says (V): "Memory in bytes = parameters × bits ÷ 8, because 8 bits make 1 byte. A model with 7 billion weights needs 7 × 16 ÷ 8 = 14 GB at 16-bit, 7 GB at 8-bit and 3.5 GB at 4-bit." The figure `l4-finetuning/weights-memory` repeats these numbers against two limits, "the 15 GB of a free Colab T4" and "a 6 GB laptop GPU", and notes that they are "weights only, so leave a few GB free for working memory". Recomputed here (V): 14, 7 and 3.5 are right with 1 GB = 10^9 bytes; counted in units of 2^30 bytes the same models are 13.04, 6.52 and 3.26. The plan should say which gigabyte our site uses, so a learner who meets both sites gets the same answer.
- **Consequence for the plan.** Our part 1 and our lessons 2.7 and 7.1 have no counterpart in AI Marg at all. Our parts 2 to 5 cover, slowly and in Hindi, what AI Marg's two maths modules cover in 12 + 14 = 26 hours of English text for a reader who already knows school algebra and Python. Our parts 6 to 8 overlap pieces of its level 2 to 4 modules (table in 1.6). AI Marg puts Python before the maths; our site needs no Python, so the hand-off after our lesson 8.2 is to AI Marg's Python (targets below).

### 1.4 Public URL

- **Base URL: `https://digitalmarket-arch.github.io/AI-ML/`**
- Evidence (V, all in the repository): README.md line 174 ("GitHub shows the address, usually `https://digitalmarket-arch.github.io/AI-ML/`"); README.md line 180 ("sign-in is live on the GitHub Pages site"); README.md line 187 (authorized domain `digitalmarket-arch.github.io`); `reminders/wrangler.toml` lines 19–20 (`ALLOWED_ORIGINS = "https://digitalmarket-arch.github.io"`, `VAPID_SUBJECT = "https://digitalmarket-arch.github.io/AI-ML/"`). Repository: `https://github.com/digitalmarket-arch/AI-ML` (`AIM.site.repo` in data/course.js; the clone's remote spells it `ai-ml`).
- **How sure:** high that this is the intended address (four independent mentions). **Not opened** (host blocked). Unknown: which branch GitHub Pages serves. README line 170 says the site files "were pushed to the branch `ccr-d2e52eb0-624rlk`" and that Pages can serve that branch or `main`. Fast track was added in the newest commit (2026-12-23), so `#fast…` links work only if the served branch has that commit.
- Use `AI-ML` in capitals exactly as the repository writes it (whether GitHub Pages also accepts `ai-ml` is U).
- **For the plan:** keep the base URL in one config value, build every AI Marg link from it plus an id from the lists in this section, and let the builder's link check compare those ids against a pinned copy of AI Marg's ids. AI Marg makes no promise that routes stay stable; an unknown route shows its "not found" view.

### 1.5 How a page is addressed (V: `route()` in assets/js/app.js lines 2557–2593; assets/js/fast.js lines 6–7 and 35; assets/js/watch.js line 34)

Hash routes only: `<base>#<route>`. Nothing after the `#` reaches the server, so every link works on a static host.

| What | Format | Example (append to the base URL) |
|---|---|---|
| A module | `#m-<moduleId>` | `#m-l1-stats` |
| A tab of a module | `#m-<moduleId>~<tab>`; tabs: `overview`, `watch`, `lab`, `practice`, `quiz`, `reflect`, `notes` | `#m-l1-linalg-calc~lab` |
| A lab | `#lab-<labId>`; all labs: `#labs` | `#lab-matrix` |
| The Python module | `#m-l1-python` | |
| First Python steps | `#fast-python` | |
| Fast track | `#fast`; one project `#fast-<project>`; one step `#fast-<project>~<step>`; own project `#fast-own` | `#fast-rent` |
| The glossary | `#glossary` (no link to a single term; the page has a search box); flash cards `#cards` | |
| A level | `#level-<1..4>`; roadmap `#roadmap` | `#level-1` |
| Projects | `#projects`; one project: `#` + its id, and every id starts with `p-` | `#p-l1-monsoon-stats` |
| Practice | `#practice`, `#playground`, one exercise `#ex-<id>` | |
| Watch mode | `#watch`, one module `#watch-<moduleId>` | `#watch-l1-stats` |
| Others | `#home`, `#start`, `#library`, `#search`, `#tests`, `#test-l<N>`, `#career`, `#faq`, `#progress`, `#account`, `#reminders`, `#play`, `#play-<moduleId>` | |

### 1.6 Link targets the maths site should use

**"Learn Python next" (after our lesson 8.2), in this order:**

1. `#fast-python` — "Your first Python words": "Eight tiny tasks, about 20 minutes", run in the browser, written for someone who has never coded (V: `AIM.fast.python` in data/fast.js). The gentlest first step.
2. `#m-l1-python` — module "Python from Zero" (25 hours; topics: variables, data types, operators; strings, lists, tuples, dicts, sets; if/else, loops; functions; errors; modules and pip; classes; files). Its lab: `#lab-pytrace` ("Step through Python"). Practice in the browser: `#practice`.
3. Then the playlist the brief names, Andrej Karpathy's *Neural Networks: Zero to Hero*, `PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ`. AI Marg holds the same playlist id (V: data/resources.js resource "Neural Networks: Zero to Hero", 18 h, used by `l3-nn-basics`, `l3-pytorch`, `l4-llm-internals`), so `#m-l3-nn-basics` is also a valid "what next" target once Python is done.

**"Data work":** `#m-l1-numpy-pandas` (Data Handling with NumPy & Pandas, 14 h, lab `#lab-groupby`); `#m-l1-eda-viz-sql` (EDA, Visualisation & SQL, 14 h, lab `#lab-sql`); `#m-l1-tools` (Colab, Jupyter, Git & GitHub, 8 h, lab `#lab-git`).

**"Projects":** `#fast` (ten projects of 2.5 to 4 hours) and `#projects` (18 larger projects of 15 to 160 hours).

| Fast track route | Title | Hours | Stage |
|---|---|---|---|
| `#fast-spam` | Spam SMS catcher | 3 | shop |
| `#fast-faq` | Shop FAQ bot | 2.5 | shop |
| `#fast-leads` | Hot-lead finder | 3.5 | shop |
| `#fast-rent` | Fair-rent estimator | 3.5 | inside |
| `#fast-digits` | Digit reader | 4 | inside |
| `#fast-names` | Name maker | 3.5 | inside |
| `#fast-notes` | Ask-my-notes bot | 4 | act |
| `#fast-agent` | Agency assistant | 4 | act |
| `#fast-groups` | Customer groups for a shop | 3 | side |
| `#fast-fabric` | Cloth pattern sorter | 3.5 | side |

Fast track projects that use the maths we teach (V: the ideas each project's videos are filed under in `data/fast/*.js`): `#fast-rent` (linear regression, mean absolute error), `#fast-digits` (what a neural network is, gradient descent), `#fast-names` (an n-gram language model, temperature and top-k), `#fast-faq` (cosine similarity), `#fast-leads` (the S-shaped curve of logistic regression). Fast track's own note says it "leaves out most of the maths and many methods on purpose" (V: data/fast.js `notes`), so our site is its natural partner: each of our lessons can end with "see it work" pointing at one of these.

| Project route | Level | Title | Hours | Modules it uses |
|---|---|---|---|---|
| `#p-l1-ipl-sql` | 1 | IPL Ball-by-Ball: A Cricket Analyst's SQL Report | 15 | l1-python, l1-tools, l1-numpy-pandas, l1-eda-viz-sql, l1-stats |
| `#p-l1-zomato-market` | 1 | Bengaluru Restaurant Market Study for a New Cloud Kitchen | 18 | l1-python, l1-numpy-pandas, l1-eda-viz-sql, l1-stats |
| `#p-l1-monsoon-stats` | 1 | Is the Monsoon Changing? A Statistical Health Check with IMD Data | 20 | l1-stats, l1-numpy-pandas, l1-eda-viz-sql, l1-python, l1-tools |
| `#p-l1-d2c-customer-analytics` | 1 | D2C Brand Growth Report: Customer Segments, Retention and a Proper A/B Test Plan | 22 | l1-numpy-pandas, l1-eda-viz-sql, l1-stats, l1-ai-basics, l1-tools |
| `#p-l2-house-price` | 2 | Fair-Price Estimator for Indian Homes | 28 | l2-ml-foundations, l2-regression, l2-feature-eng, l2-trees-ensembles, l2-metrics-tuning |
| `#p-l2-crop-advisor` | 2 | Kisan Crop Advisor: Recommend the Crop, Then Forecast the Yield | 30 | l2-ml-foundations, l2-classification, l2-regression, l2-trees-ensembles, l2-feature-eng, l2-metrics-tuning |
| `#p-l2-lead-scoring` | 2 | Lead Scoring and Nurture Segments for an Ed-Tech Client | 32 | l2-ml-foundations, l2-classification, l2-metrics-tuning, l2-unsupervised, l2-feature-eng, l2-trees-ensembles |
| `#p-l2-loan-default-rupee` | 2 | Loan Default Model Tuned for Rupee Loss, Not Accuracy | 38 | l2-ml-foundations, l2-classification, l2-metrics-tuning, l2-trees-ensembles, l2-feature-eng |
| `#p-l3-devanagari-cnn` | 3 | Devanagari Handwriting Recogniser: From a Hand-built CNN to a Live Drawing App | 35 | l3-nn-basics, l3-pytorch, l3-cv, l3-mlops |
| `#p-l3-hinglish-sentiment` | 3 | Hinglish Brand-Sentiment Monitor: Fine-tuned Transformer Served as an API | 40 | l3-nlp, l3-transformers, l3-pytorch, l3-mlops |
| `#p-l3-monsoon-forecast-mlops` | 3 | Monsoon Rain Forecaster with a Full MLOps Pipeline | 50 | l3-mlops, l3-pytorch, l3-nn-basics, l2-feature-eng |
| `#p-l3-number-plate` | 3 | Indian Number-Plate Detection and Reading, with Privacy by Design | 50 | l3-cv, l3-pytorch, l3-mlops, l1-ai-basics |
| `#p-l4-sanskrit-gpt` | 4 | Itihāsa-GPT: Train a Small GPT from Scratch on Rāmāyaṇa and Mahābhārata Ślokas | 45 | l4-llm-internals, l3-transformers, l3-pytorch, l4-research-career |
| `#p-l4-gst-rag` | 4 | GST Sahayak: A Cited and Evaluated RAG Assistant for GST Law | 55 | l4-llm-apps, l4-agents, l3-transformers, l3-mlops |
| `#p-l4-hinglish-support-lora` | 4 | Hinglish Customer-Support Model with QLoRA: Fine-tune vs Prompt vs RAG | 60 | l4-finetuning, l4-llm-apps, l4-llm-internals, l3-transformers |
| `#p-l4-agency-audit-agent` | 4 | Digital Presence Audit Agent for Local Indian Businesses | 60 | l4-agents, l4-llm-apps, l3-mlops, l4-research-career |
| `#p-l5-agency-growth-copilot` | 5 | Grand Capstone A: AI Marketing Co-pilot for Local Businesses (an Agency Product) | 150 | l4-agents, l4-llm-apps, l4-gen-vision, l4-rl, l3-mlops, l2-metrics-tuning, l2-unsupervised, l4-research-career |
| `#p-l5-kisan-voice-advisor` | 5 | Grand Capstone B: Kisan Mitra, a Voice-first Hindi Crop and Weather Advisor | 160 | l4-llm-apps, l4-agents, l4-finetuning, l3-nlp, l3-mlops, l2-classification, l2-regression, l4-research-career |

**Per part of our site: the closest AI Marg module and lab** (V for the ids and for what each lab shows, from data/labs.js summaries and a keyword count inside each lab file; the pairing itself is a judgement).

| Our part | Closest AI Marg module(s) | Closest lab(s) | Notes |
|---|---|---|---|
| 1 नींव (function, line and slope, powers, logarithm, Σ) | none teaches it; it is the stated prerequisite of `#m-l1-linalg-calc`. For the line y = wx + b in use: `#m-l2-regression` | `#lab-learn` (sort mangoes by drawing your own rule, then watch a machine learn its rule), `#lab-gradient` (a line fitted to flat prices) | No AI Marg lab or lesson for functions, exponents, logarithms or Σ. |
| 2 कलन (derivative … backprop, integral) | `#m-l1-linalg-calc` (derivatives, partial derivatives, chain rule, gradient); `#m-l2-regression` (gradient descent); `#m-l3-nn-basics` (backpropagation) | `#lab-gradient` (2.5), `#lab-neuralnet` (2.6, 8.2), `#lab-trainloop` | No lab for the derivative itself; none for the integral. |
| 3 रैखिक बीजगणित | `#m-l1-linalg-calc`; for 3.2 also `#m-l3-nlp`; for 3.7 `#m-l4-finetuning` | `#lab-matrix` (3.3, 3.4, 3.6), `#lab-embeddings` (3.1, 3.2: 50 words as 10-number vectors, cosine similarity), `#lab-neuralnet` (3.5), `#lab-lora` (3.7: low-rank B·A, rank r, "d = 4,096 and r = 8" calculator) | |
| 4 प्रायिकता | `#m-l1-stats`; Naive Bayes in `#m-l2-classification` | `#lab-clt` (sampling), `#lab-threshold` (fraud rate 1%: accuracy 99% while catching nothing — the base-rate idea behind Bayes), `#lab-sampling` (a probability for every next word) | No lab for Bayes' theorem itself. |
| 5 सांख्यिकी | `#m-l1-stats`; 5.3 `#m-l2-regression`; 5.4 `#m-l4-research-career` | `#lab-clt` (5.1, 5.2), `#lab-gradient` (5.3), `#lab-significance` (5.4: seeds, 95% confidence interval, cherry-picking), `#lab-overfit` | |
| 6 सूचना और हानि | 6.1 and 6.3 `#m-l3-nn-basics` (its lesson text names softmax and cross-entropy; topic "loss functions"); 6.1 also `#m-l2-classification` (logistic regression and the sigmoid) and `#m-l4-llm-internals` (topic "sampling: temperature, top-k, top-p"); 6.2 `#m-l2-trees-ensembles` (entropy, Gini, information gain) | `#lab-sampling` (6.1: softmax with temperature, top-k, top-p), `#lab-neuralnet` and `#lab-trainloop` (6.3: training loss) | `#lab-tree` shows Gini impurity, not entropy (word counts in tree.js: gini 13, entropy 0). No lab for entropy or cross-entropy as such. |
| 7 संख्या और स्मृति | `#m-l4-finetuning` (topic "quantisation and running models locally"; its text names GGUF, llama.cpp and Ollama); `#m-l4-llm-internals` (topic "KV cache, context length, mixture of experts (intuition)"); `#m-l4-llm-apps` (Ollama) | `#lab-lora` (7.2, 7.3: 4-bit quantisation, does a 7B model fit on a free GPU), `#lab-tokenizer` | No lesson or lab on binary or floating-point numbers. |
| 8 संगम | 8.1 `#m-l3-transformers`; 8.2 `#m-l3-nn-basics`; then `#m-l4-llm-internals` | `#lab-neuralnet` (8.2), `#lab-sampling`, `#lab-tokenizer` | Fast track `#fast-digits` and `#fast-names` are the "build it" follow-ups. |

---

## 2. How the three labs are built

All three were read in full. Line numbers below are V.

### 2.1 Facts side by side

| | `matrix.js` | `gradient.js` | `clt.js` |
|---|---|---|---|
| Size | 791 lines, 43,400 bytes (the smallest of the 27 labs) | 1,012 lines, 58,343 bytes | 1,138 lines, 55,035 bytes |
| Module and route | `l1-linalg-calc`, `#lab-matrix` | `l2-regression`, `#lab-gradient` | `l1-stats`, `#lab-clt` |
| File shape | One IIFE, "Plain classic script (ES2019), no dependencies" (lines 1–2). Constants and pure maths helpers on top (lines 37–80: `det`, `evec`, `eigen`), then one `mount(root, ctx)` closure (lines 104–782) that holds DOM building, state, drawing and events. Registers `Labs['matrix']` at the bottom. | Same shape. Pure maths at lines 108–138 (`lossAt`, `gradBatch`, `gradOne`, `fitData`, `excess`). `mount` is lines 167–1001. | Same shape. PRNG, formatters and `buildPop` on top (lines 11–119). `mount` is lines 140–1128. |
| How the DOM is made | Node by node with a small `el(tag, attrs, kids)` helper | One `root.innerHTML` template string (lines 178–241); ids get a per-mount prefix `gd<n>-` | One `innerHTML` template (lines 162–234); elements found by `data-r` / `data-s` attributes |
| Rendering | One `<canvas>`, 2D context | Two `<canvas>`: scatter plot and a loss contour map; the heat map is drawn once into an offscreen cache and reused (lines 708–727) | One `<canvas>` with two stacked histograms |
| Sharpness and resize | `dpr = Math.min(devicePixelRatio or 1, 3)` (line 449); `ResizeObserver` on the wrapper (line 753) | same (lines 353, 978) | same (lines 971, 980) |
| State | Closure variables: `m` (chosen matrix), `view` (matrix being drawn), `tv` (test vector), `source` ('user' or 'preset'), flags | One object `S` with 28 fields (lines 259–265) | One object `st` with the current run, all runs and best results (`st.run`, `st.runs`, `st.best`) |
| Animation | `requestAnimationFrame` tween from one matrix to the next | `requestAnimationFrame` stepping loop; speed ramps 8 → 25 → 90 → 300 steps per second (lines 594–597); a run pauses itself after `RUN_CAP = 5000` steps | `requestAnimationFrame` batches of samples |
| Pointer | `pointerdown/move/up/cancel/leave` on the canvas (lines 713–717); `setPointerCapture` (672); hit radius 26 px for touch, 16 px for a mouse (640); grab offset; snap to 0.1; canvas style `touch-action:none` (137) | Pointer events on both canvases (869–927): tap empty space to add a flat, drag a flat, tap the map to pick a start; hit radius 22 px touch, 12 px mouse (872); `setPointerCapture` (881, 919) | `pointerdown` draws one sample; `pointermove` reads the bar under the pointer |
| Keyboard | Four native range sliders (−3 to 3, step 0.1) repeat everything a drag can do. The canvas has `tabindex="0"`; arrow keys move only the test vector, Shift for small steps (701–712). A hint line says so (163). | Native controls only: Step, Run, Reset, learning-rate range, two mode buttons, "Add an outlier", "Reset data", a checkbox (215–236). The canvases have no `tabindex` and no key handler. | Canvas has `tabindex="0"`: Enter or Space draws a sample, ← → move a "read this bar" cursor whose value is written into a live region, Escape clears (1026–1057). Buttons do the rest. |
| ARIA | Canvas `role="img"` with an `aria-label` rewritten on every change (351: matrix rows, determinant, where the test vector lands); `aria-live="polite"` insight line (159); `role="status"` task message (251); `aria-pressed` on preset buttons (350); visually hidden " (done)" on finished tasks (380) | Canvases `role="img"` with a **fixed** `aria-label` (191, 197); one `role="status" aria-live="polite"` message box fed by `say(key, html, tone)` (202, 306–313); `aria-valuetext` on the slider (215, 934); `aria-pressed` on mode buttons (219–220, 382) | Canvas `role="img"`, `aria-label`, `aria-describedby` pointing at the hint (171); `aria-live="polite"` status line (179) |
| Focus | Focus ring drawn on the canvas wrapper only for `:focus-visible` (719–724) | Browser default on native controls | `outline-offset:-3px` on the canvas (171) |
| Reduced motion | Yes: `matchMedia('(prefers-reduced-motion: reduce)')`; the tween is skipped (267–269, 401) | **No check anywhere** in the file | Yes: the whole batch is drawn at once and the result is announced in words (144–146, 336–346) |
| Dark mode | Colours are read from CSS custom properties at draw time (471–476); redraws on the app's `themechange` event (732), a `MutationObserver` on `<html data-theme>` (733–736) and a `matchMedia` listener | Same idea; `themechange` (976) and `matchMedia` | `readColors()` (590–600); `themechange` (1088) and `matchMedia` (145) |
| When a task counts as done | `checkTasks()` (387–397) runs only after a user action (`source === 'user'`), on a slider's `change` event or on pointer-up (221, 697). Conditions are computed with tolerances, for example eigenvalues within 0.01 of 2 and 0.5. | Inside `afterStep()` (493–561): loss within 1% of the exact optimum (526–528); loss rising 3 steps in a row counts as diverging (505); 20 stochastic steps with at least 3 uphill (521); an outlier added and the line settled | `checkTasks()` (412–433): counts reached, and the SD of the sample means within 5% of σ/√n (416); a ×4 comparison of n |
| How a task is saved | Not in the lab. The lab calls `ctx.onTaskDone(id)`; the app writes `state.labs[labId][taskId] = ISO time` and saves to `localStorage['aimarg.progress.v1']` (assets/js/app.js 1063–1072). No lab file contains the word `localStorage` (V: grep over all 27). | same | same |
| Where numbers come from | `det` and `eigen` computed in code; printed with `num()` (44–48) | Exact best line and the shape of the loss bowl from closed-form least squares `fitData()`; the "too big" learning rate shown to the learner is `1 / F.l1` computed from the data (555) | Population mean and SD computed exactly from the weight table in `buildPop()` (107–119); running sums `count`, `sumD`, `sumD2` for the sample means (`newRun` 277–283, `runStats` 299, `commit` 317); the theory value is `sigma / Math.sqrt(n)` (267) |
| Randomness | none | Seeded: `mulberry32(2024)` for the 16 flats, `mulberry32(777)` for the stochastic order, `mulberry32(4242)` for random starts (21, 97, 266) | Seeded: `mulberry32(20240611)` (143) |
| Number format | `num()`: fixed decimals, no "−0", real minus sign U+2212 | `fmtIN()`: Indian digit grouping by regex (55–60); `fmtLr()` picks 2 to 4 decimals by size | `toLocaleString('en-IN')` (41–43); `sig3()`; `rupees()` |
| Language of the text | English, written inside the JavaScript | same | same |
| Tests | none | none | none |

No lab has a unit test (V: `scripts/` holds `check-data.js`, `check-fast.js`, `check-play.js`, `check-play-sync.js`, `tts-personas.test.js`; the only lab checks are "the file exists, its module exists, it has tasks", check-data.js lines 25 and 122–127; `check-play-sync.js` line 434 replaces a lab with a stub to test saving).

Across all 27 labs (V: grep): mean 1,130 lines (791 to 1,438), 1,802,513 bytes in total; `prefers-reduced-motion` appears in 11 labs and is missing in 16; a `keydown` handler is missing in 10.

### 2.2 Patterns worth reusing (short snippets, copied from the files)

**(a) The lab contract.** A lab is a plain object with a `mount(root, ctx)` function that returns `{ syncTasks, destroy }`. The app loads the file on demand (app.js 11–21) and owns saving. This keeps storage out of every experiment.

```js
// assets/js/labs/clt.js, lines 1130–1137
Labs.clt = {
  id: 'clt',
  module: 'l1-stats',
  title: 'Sample means & the bell curve',
  summary: 'Draw many random samples, average each one, and watch those averages pile up into a bell curve, even when the population itself is lopsided.',
  tasks: TASKS,
  mount: mount
};
```

```js
// assets/js/app.js, lines 1064–1072 (inside mountLab): what the lab is handed
onTaskDone: function (tid) {
  shown[tid] = true;
  if (ticks()[tid]) return;
  var all = S().labs; if (!all[meta.id] || typeof all[meta.id] !== 'object') all[meta.id] = {};
  all[meta.id][tid] = C.stamp(); // when it was done (older ticks hold true); every reader only asks whether it is set
  C.logActivity(); C.save(); C.toast('Lab task complete'); refreshSide();
  setTimeout(syncLab, 0); // saving can merge in ticks another tab saved
},
isTaskDone: function (tid) { return !!ticks()[tid]; }
```

**(b) A task is done when a computed condition holds, and only after the learner acted.** Presets and resets never tick a task.

```js
// assets/js/labs/matrix.js, lines 387–395
function checkTasks() {
  if (source !== 'user') return;
  var D = det(m), E = eigen(m);
  if (flatByUser && Math.abs(D) < 1e-6 && !isZero(m)) markDone('t1');
  if (flipByUser && D < -1e-6) markDone('t2');
  if (E.kind === 'distinct' && Math.abs(E.l1 - 2) < 0.01 && Math.abs(E.l2 - 0.5) < 0.01) markDone('t3');
  if (Math.abs(m.a) < 0.01 && Math.abs(m.d) < 0.01 && Math.abs(Math.abs(m.c) - 1) < 0.01 && Math.abs(m.b + m.c) < 0.01) markDone('t4');
  syncUI();
}
```

**(c) Number formatting helpers** (real minus sign, no "−0"; Indian grouping).

```js
// assets/js/labs/matrix.js, lines 44–48
function num(v, digits) {
  var s = (Math.abs(v) < 1e-9 ? 0 : v).toFixed(digits);
  if (Number(s) === 0) s = s.replace('-', '');
  return s.replace('-', '−');
}
```

```js
// assets/js/labs/gradient.js, lines 55–60
function fmtIN(v, d) {
  var s = Math.abs(v).toFixed(d), neg = v < 0 && parseFloat(s) !== 0;
  var i = s.indexOf('.'), ip = i < 0 ? s : s.slice(0, i), fp = i < 0 ? '' : s.slice(i);
  if (ip.length > 3) ip = ip.slice(0, -3).replace(/\B(?=(\d{2})+$)/g, ',') + ',' + ip.slice(-3);
  return (neg ? '−' : '') + ip + fp;
}
```

For a Hindi page the built-in formatter does the same job (V: run in node v22.24.0, ICU 78.3): `(1234567.5).toLocaleString('hi-IN')` gives `12,34,567.5` (Latin digits, Indian grouping); `'hi-IN-u-nu-deva'` gives `१२,३४,५६७.५`; `(15000000).toLocaleString('hi-IN', {notation:'compact'})` gives `1.5 क॰`. Browsers may differ from node (U), so the plan should fix the choice of digits in one formatter and test it.

**(d) Colours come from the page's CSS variables at draw time**, so the picture follows light and dark mode without a second palette.

```js
// assets/js/labs/clt.js, lines 590–594 (shortened to the first rows)
function readColors() {
  var cs = getComputedStyle(document.documentElement);
  function v(name, fb) { var x = cs.getPropertyValue(name); x = x ? x.trim() : ''; return x || fb; }
  return {
    bg: v('--bg', '#f4f4f9'), surface: v('--surface', '#fff'), surface2: v('--surface-2', '#ebecf5'),
```

The app announces a theme change with `document.dispatchEvent(new Event('themechange'))` (app.js line 2551, inside `applyTheme`) and each lab redraws on it.

**(e) Reduced motion: skip the animation, do the whole job, say the result in words.**

```js
// assets/js/labs/clt.js, lines 336–346
if (reduced()) {
  var total = k + pending, s = null;
  for (var i = 0; i < total; i++) {
    s = drawOne(i === total - 1);
    if (i === total - 1) st.last = lastFrom(s);
    commit(s.sum);
  }
  pending = 0;
  batchSize = 0;
  afterCommit();
  announceBatch(total);
```

**(f) A seeded random generator**, so every learner sees the same data and a test can reproduce it.

```js
// assets/js/labs/clt.js, lines 11–20
function mulberry32(seed) {
  var a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    var t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
```

**(g) Pointer handling that works for touch and mouse.**

```js
// assets/js/labs/gradient.js, lines 869–872 and 881–882
on(scanvas, 'pointerdown', function (e) {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  var p = localPt(scanvas, e), G = sGeom();
  var hit = hitPoint(p, e.pointerType === 'mouse' ? 12 : 22), added = false;
  // ...
  try { scanvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  e.preventDefault();
```

**(h) One place for listeners, one `destroy()`** (gradient.js lines 169–170 and 990–1000): `function on(el, type, fn, opts) { el.addEventListener(type, fn, opts); listeners.push([el, type, fn, opts]); }`, and `destroy()` cancels the animation frame, disconnects the `ResizeObserver` and removes every listener.

**(i) A picture that a keyboard and a screen reader can use** (the best of the three is clt.js 1026–1057): focus the picture, ← → step through its bars, and each step writes a sentence built in code, of the form `'Mean ' + value + ': ' + count + ' of ' + total + ' sample means.'`, into an `aria-live="polite"` line. matrix.js rewrites the picture's `aria-label` after every change (351). Both labs show a keyboard hint in a `.kbd-hint` line that style.css hides on touch devices (`@media (hover: none)`).

**(j) Teaching choices in the labs that are worth copying.**
- Each lab opens with a "What you are seeing" note and closes with "Why it matters in real ML" (matrix.js 123–130, 259–261).
- Four tasks per lab, each phrased as something to find out, each detected by the lab itself.
- The first screen is never empty: clt.js draws 400 samples before the learner does anything (1090–1100).
- gradient.js rescales the input so one learning rate suits both numbers being learned: "x = (sq ft − 1000) / 500. So b = predicted price of a 1,000 sq ft flat, w = lakh added per extra 500 sq ft" (lines 11–12). Without this, plain gradient descent on raw square feet looks broken. Our lessons 2.5 and 5.3 need the same care.
- gradient.js keeps both axes of the contour map at the same scale "so 'downhill' looks perpendicular to the rings" (line 334), and puts the learning rate on a log scale from 0.001 to 2 (lines 14, 73–75).
- Messages have a key so the same message is not repeated, and a tone: neutral, good, warn (`say(key, html, tone)`, gradient.js 306–313).
- Indian examples and units: flats in Pune in ₹ lakh and square feet; household income in ₹.

**(k) Outside the labs: answers written by a script, never by hand.** Fast track stores what each program prints in `outs`, and the README says these are "written by the script below, never by hand" (`node scripts/check-fast.js --write <project>`, README lines 74 and 87–91). `scripts/check-fast.js` then re-runs every program in the same Python the page uses and compares. This is the brief's "every number comes from code" rule already working in the owner's own repository.

### 2.3 Weaknesses we should not copy (each with evidence)

1. **One huge file per experiment, with maths, DOM, drawing and text mixed.** `mount()` alone is 679 lines in matrix.js (104–782), 835 in gradient.js (167–1001), 989 in clt.js (140–1128). The 27 labs average 1,130 lines. A beginner, and the owner, cannot follow or safely change one. Plan instead: small pure maths modules, a thin view per experiment, shared parts (plot, slider, task list) written once.
2. **The maths cannot be tested.** `det`, `eigen` (matrix.js 37–80), `lossAt`, `gradBatch`, `fitData` (gradient.js 108–138) and `buildPop` (clt.js 107–119) are private inside an IIFE, so nothing can import them, and there are no lab tests (section 2.1). The brief requires tested maths functions.
3. **Text painted inside the canvas.** `fillText` is called 16 times in clt.js (for example 632 the chart title, 635 "tap here to draw a sample", 754 "bell curve appears after 30 means", 801), 11 times in gradient.js (648 "Flat size (sq ft)", 776 "w (slope)", 807 "start", 819 "best", 853 "off the map") and 3 times in matrix.js. Such text cannot be selected, searched, enlarged by the reader's text settings, or read aloud (assets/js/speak.js skips `canvas`), and Devanagari drawn on a canvas depends on the device's shaping and line height (U for how well each phone does it). Use SVG `<text>` or HTML labels laid over the picture.
4. **Canvas-only pictures with gaps for keyboard and screen-reader users.** gradient.js: the two canvases have no `tabindex` and no key handler (191, 197; the word `keydown` does not occur in the file), their `aria-label` never changes, and "add a flat", "drag a flat" and "pick a start on the map" exist only as pointer actions (869–927). matrix.js: the two basis arrows can be dragged but not moved from the keyboard on the picture; only the four sliders reach them (701–712 moves the test vector only). 10 of the 27 labs have no key handler.
5. **Reduced motion ignored.** gradient.js has no `prefers-reduced-motion` check, yet its Run loop animates up to 300 steps a second (594–597). 16 of 27 labs have none. The stylesheet's global rule (style.css line 111) stops CSS animations and transitions only, not a `requestAnimationFrame` loop.
6. **Numbers typed by hand next to the code that produces them.** gradient.js line 180 "16 flats in Pune" and line 463 "Back to the original 16 flats" beside the loop `i < 16` (98); line 216 "Log scale from 0.001 to 2" beside `LR_MIN = 0.001, LR_MAX = 2` (14); the comment at line 11 "mean (~1,160) and SD (~440)". clt.js line 1100 "we already drew 400 samples of 10 households each" beside the loop `i < 400` (1093); line 75 "Most earn ₹10k–₹30k, a few earn over ₹75k" describing a weight function by hand; line 56 the constant `2.5066282746310002` typed in place of `Math.sqrt(2 * Math.PI)`. matrix.js line 11 the comment "eigenvalues 2.5 and 1, det 2.5". The typed values are right today (V: the constant equals `Math.sqrt(2*Math.PI)` exactly in node; the matrix [[2,1],[0.5,1.5]] has determinant 2.5 and eigenvalues 2.5 and 1), but they are copies that will go stale when a constant changes.
7. **English sentences inside the JavaScript**, in template strings and `innerHTML` (matrix.js 123–130, 259–261; gradient.js 180, 216, 463, 497; clt.js 75, 1100). There is no string table, so the text cannot be checked against a glossary. For a site whose glossary must give each thing one name, all visible text should live in data, not in code.
8. **The same task text kept in two places.** Each lab file carries its own `TASKS` (matrix.js 24–29) and `data/labs.js` carries them again. V: all 27 pairs are identical today, and no script compares them.
9. **Design tokens copied into the labs as fallbacks, already stale.** `'--haldi', '#e2a400'` in matrix.js line 474 and clt.js line 596 (also overfit.js and threshold.js), while the stylesheet says `--haldi: #c99200` (style.css line 17).
10. **Inline styles in the code.** `style="…"` appears 19 times in gradient.js and 22 in clt.js; matrix.js has 25 `style:` properties and 7 `style="…"`. Layout and colour decisions are scattered through logic.
11. **A focus ring that is too faint in light mode.** `:focus-visible { outline: 3px solid var(--haldi) }` (style.css line 129; matrix.js draws the same ring at line 722). `--haldi` on white is 2.76 : 1 (V, computed; section 3), under the 3 : 1 that WCAG 1.4.11 asks of a focus indicator.

---

## 3. Design tokens (V: assets/css/style.css lines 1–130; ratios computed by `contrast.js`)

The stylesheet's own description: "Palette: Indian indigo (neel) as the primary ink/accent, turmeric (haldi) for progress, vermilion (sindoor) used sparingly."

Dark values apply under `:root[data-theme="dark"]` and under `@media (prefers-color-scheme: dark)` for `:root:not([data-theme="light"])`. The dark block also sets `color-scheme: dark`. A small inline script in index.html sets `data-theme` from saved preferences before first paint. `<meta name="theme-color" content="#2d388a">`.

### 3.1 Colours

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f4f4f9` | `#0d1023` | page |
| `--surface` | `#ffffff` | `#151931` | cards |
| `--surface-2` | `#ebecf5` | `#1d2241` | code, soft panels |
| `--ink` | `#161930` | `#e8e9f6` | text |
| `--muted` | `#565b7a` | `#a2a6c6` | secondary text |
| `--line` | `#d7d9e8` | `#2b3157` | borders |
| `--field-line` | `#8a8fb0` | `#5b6396` | input borders |
| `--indigo` | `#2d388a` | `#a3adff` | links, primary buttons |
| `--indigo-soft` | `#e2e5f7` | `#232a5c` | tinted panels |
| `--on-indigo` | `#ffffff` | `#0d1023` | text on indigo |
| `--haldi` | `#c99200` | `#f3b91d` | progress, focus ring |
| `--haldi-ink` | `#845900` | `#f5c94a` | text in the haldi family |
| `--haldi-soft` | `#fbf0cf` | `#3a3011` | tinted panels |
| `--sindoor` | `#c0402c` | `#ff7a62` | sparing accent |
| `--ok` / `--ok-soft` | `#1d7a4b` / `#dcf2e6` | `#4cc58b` / `#133826` | success |
| `--warn` | `#a86400` | `#f2a83b` | warning |
| `--bad` / `--bad-soft` | `#b3261e` / `#fbe2df` | `#ff6d61` / `#3d1715` | error |
| `--series-1` … `--series-4` | `#2d388a`, `#c0402c`, `#d99a00`, `#12807f` | `#a3adff`, `#ff7a62`, `#f3b91d`, `#3cc9c4` | chart series |
| `--shadow` | `0 1px 2px rgba(22,25,48,.06), 0 6px 20px rgba(22,25,48,.06)` | `0 1px 2px rgba(0,0,0,.3), 0 8px 24px rgba(0,0,0,.25)` | cards |

Contrast ratios (WCAG formula, computed in code):

```
pair (fg on bg) | light ratio | dark ratio
--ink on --bg | 15.75 | 15.61
--ink on --surface | 17.27 | 14.33
--muted on --bg | 6.04 | 7.89
--muted on --surface | 6.62 | 7.25
--muted on --surface-2 | 5.63 | 6.49
--indigo on --bg | 9.37 | 8.95
--indigo on --surface | 10.27 | 8.21
--on-indigo on --indigo | 10.27 | 8.95
--indigo on --indigo-soft | 8.21 | 6.41
--haldi on --surface | 2.76 | 9.68
--haldi-ink on --surface | 6.16 | 10.97
--haldi-ink on --haldi-soft | 5.42 | 8.28
--sindoor on --surface | 5.24 | 6.76
--ok on --surface | 5.33 | 7.95
--bad on --surface | 6.54 | 6.26
--warn on --surface | 4.68 | 8.59
--line on --surface | 1.40 | 1.38
--field-line on --surface | 3.16 | 3.02
--series-1 on --surface | 10.27 | 8.21
--series-2 on --surface | 5.24 | 6.76
--series-3 on --surface | 2.45 | 9.68
--series-4 on --surface | 4.75 | 8.51
```

Below 3 : 1 in light mode: `--haldi` on `--surface` (2.76, the focus ring) and `--series-3` on `--surface` (2.45, a chart colour). `--line` on `--surface` is 1.40 (a decorative border). If the maths site borrows this palette, light-mode focus and chart-series colours need darker values.

### 3.2 Type

- `--font-display: "Rozha One", Georgia, "Times New Roman", serif` — used for `h1` and `h2` at weight 400.
- `--font-body: "Mukta", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.
- `--font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`.
- Sizes: `--step--1: .875rem`, `--step-0: 1.0625rem` (body), `--step-1: 1.25rem`, `--step-2: 1.6rem`, `--step-3: 2.1rem`, `--step-4: clamp(2.3rem, 5vw, 3.4rem)`.
- Body `line-height: 1.6`; headings 1.2 with `text-wrap: balance`; `.prose` is at most `68ch` wide; `.num { font-variant-numeric: tabular-nums; }`.

**Devanagari fonts: yes, loaded from Google Fonts.** index.html links `https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Mukta:wght@400;500;600;700&family=Rozha+One&display=swap`, with `preconnect` to `fonts.googleapis.com` and `fonts.gstatic.com`. V (that URL fetched on 2026-12-23 with a desktop Chrome user-agent; 27 `@font-face` blocks): it contains a `/* devanagari */` block for Mukta at 400, 500, 600 and 700 and for Rozha One at 400, each with `unicode-range: U+0900-097F, U+1CD0-1CF4, U+1CF7-1CF9, U+200C-200D, U+20A8, U+20B9, U+20F0, U+25CC, U+A830-A839, U+A8E0-A8FF, U+11B00-11B0A` and a `woff2` file on `fonts.gstatic.com`. JetBrains Mono has no Devanagari block (Latin, Cyrillic, Greek, Vietnamese only), so Hindi inside `code` falls back to another font.

Notes for a Hindi-first site: AI Marg's 1.6 line height and its sizes were chosen for English text with a few Hindi words; whether they suit full Devanagari paragraphs with stacked conjuncts and matras is not shown by this repository (U). The fonts are fetched from Google at run time, not self-hosted; a site that must work offline or on a slow connection would need them in its own repository.

### 3.3 Shape and spacing

- `--radius: 10px`, `--radius-sm: 6px`, `--gutter: 16px`, `--maxw: 1120px`.
- Gaps in use: `.stack` 16 px, `.stack-lg` 32 px, `.stack-sm` 8 px, `.row` 8 px, `.grid` 16 px with columns `minmax(min(100%, 300px), 1fr)`, `.two-col` 32 px gap with a 320 px side column (one column at 900 px and below). `main` has 28 px above and 64 px below. Header at least 60 px high. The menu collapses at `76.25em`.
- Lab layout (style.css lines 388–391): `.lab-body { display:grid; grid-template-columns:minmax(0,1fr) 300px; gap:20px }`, one column at 820 px and below; `.lab-canvas-wrap { aspect-ratio: 4 / 3; border:1px solid var(--line); border-radius:var(--radius) }`; a canvas or SVG inside fills the wrapper and has `touch-action: none`.
- Touch targets (style.css line 452): `@media (pointer: coarse) { .btn, .seg button { min-height: 44px; } .icon-btn { width: 44px; height: 44px; } }`. The code editor's text box is 16 px at 600 px and below (the usual reason is to stop iPhones zooming in on focus; the reason is U).
- Focus: `:focus-visible { outline: 3px solid var(--haldi); outline-offset: 2px; border-radius: 4px; }`.
- Motion: `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } *, *::before, *::after { animation: none !important; transition: none !important; } }`.
- Static diagrams take theme colours through CSS classes on SVG elements (style.css lines 488–495): `.f-ink`, `.f-muted`, `.f-indigo`, `.f-surface2` set `fill`; `.s-ink`, `.s-line`, `.s-indigo`, `.s-haldi`, `.s-sindoor` set `stroke`. This is a clean way to make hand-written SVG follow light and dark mode.

---

## 4. `data/watch.js`: the video path

### 4.1 Schema (V: file header, README lines 139–150, scripts/check-data.js lines 202–262)

```js
window.AIM.watch = { v: 1, built: '2026-11-17', mods: [
  { id: '<module id>', steps: [
    { r: '<resource id>', k: 'v', vids: [['<video id>', 'Title', 600]] },                    // one video
    { r: '<resource id>', k: 'l', list: '<playlist id>', vids: [[...]], also: ['<video id>'] }, // part of a playlist
    { r: '<resource id>', k: 'p', vids: [[...], [...]] },                                    // one lesson in parts
    { r: '<resource id>', k: 'x' }                                                           // a course on another site
  ] } ] };
```

- A video is always `[YouTube id, title, seconds]`. README line 150 allows a length of 0 for "not known"; no video in the file has 0 (V: counted). **There is no `from`/`to` in watch.js.** Cut times exist only in Fast track (`data/fast/*.js`), where a video is `{ id, title, by, lang, secs, from?, to? }` (README line 83).
- The channel and the language are not in watch.js. They come from the step's resource `r` in `data/resources.js` (`creator`, `language`; language is one of `hindi`, `hinglish`, `indian-english`, `english`). So a language below is the language AI Marg gives the **whole resource** (a playlist or a channel's course), not a check of each video.
- `also` lists videos that an earlier module already plays.

### 4.2 Totals (V: counted in node)

- 27 modules, 222 steps (42 single videos, 132 playlist parts, 3 lessons in parts, 45 courses on other sites), **1,345 videos, 1,345 different ids, 738.0 hours**, 26 "also" references.
- By resource language: hinglish 589, indian-english 578, english 171, hindi 7. The seven `hindi` videos are five from "Optimisation for Machine Learning: Theory and Implementation (Hindi)" (IIT faculty, in `l2-regression`), one Docker course and one reinforcement-learning lecture. **The brief's "Hindi" is AI Marg's `hinglish`:** all 21 Hindi-column mentions in the brief that are in watch.js (20 different ids) carry the label `hinglish` (V), as do the resources of CampusX, Krish Naik Hindi, codebasics Hindi, Digital Daru, Dr. Gajendra Purohit and 5 Minutes Engineering. Of the 19 ids from the brief's other column that are in watch.js, 18 are `english` and 1 is `indian-english`.
- Fast track adds 110 video entries of its own (data/fast/*.js); 34 of them are named in this digest.

### 4.3 What "checked in November 2026" means (V: README lines 137 and 373–377)

- "The path was made once, by a script, from the module notes and the YouTube playlists… a curator read every recommended video and playlist and the module's note about it, and picked exactly the videos the note recommends… a second reviewer then checked every pick against the note." "The path made on 17 November 2026 has 1,345 videos (about 738 hours)… The video lengths come from the playlists' public pages on YouTube and from YouTube's own player."
- Resource links: "A link marked **verified** was seen exactly in a search result or a creator's own GitHub page in **October 2026**."
- So an id in watch.js existed on YouTube with that title and length on 17 November 2026 and was chosen for a module. The README does not say every video was watched to the end, and it gives no check date for the Fast track videos (added with the newest commit).
- `scripts/check-data.js` checks the **format** only (11-character ids, no id twice, order, no Devanagari in titles). It makes no network request; no script in the repository asks YouTube whether a video still exists.

### 4.4 The brief's 64 ids against AI Marg (V: `brief_ids.js`, `brief_everywhere.js`)

The brief's table holds 65 mentions of 64 different ids (`s2k1SnCeBsA` is used for 3.2 and 3.4).

- **39 are in `data/watch.js`** (so they carry the 17 November 2026 check). For all 41 mentions that AI Marg holds (these 39, one of them used twice, plus the Fast track one), the length in AI Marg's data rounds to exactly the minutes the brief gives (V: compared by script, 0 mismatches).
- **1 is only in Fast track**: `e9U0QAFbfLI` (lesson 3.2; filed in `#fast-faq` as "Cosine similarity, clearly explained", StatQuest with Josh Starmer, english, 614 s, no cut times).
- **1 is only in `data/resources.js`**: `WUvTyaaNkzM` (lesson 2.1) is the first video of the resource "Essence of Calculus", but the Watch path plays only four other videos of that playlist (`9vKqVkMQHKk`, `S0_qX4VJhMQ`, `YG15m2VwSjA`, `CfW845LNObM`).
- **23 are nowhere in AI Marg**, so nothing in this repository vouches for them: `wRx1IkzocJs` (1.1), `aRTXF_ScUeE` (1.2), `Upws1n4SPKU` and `Kas0tIxDvrg` (1.3), `A-6lgYwyQVw` and `VSi0Z04fWj0` (1.4), `0RvtZhRBdwY` (1.5), `l030s9juTRs` (2.1), `AXqhWeUEtQU` and `tIpKfDc295M` (2.4), `rfG8ce4nNh0` (2.7), `DG7YTlGnCEo` (3.7), `OpmEm4PgLpU` (4.1), `Fv_LGQKgWi0` (4.2), `8idr1WZ1A7Q` (4.3), `SzZ6GpcfoQY` (5.1), `KpKog-L9veg` (6.1), `YtebGVx-Fxw` and `v68zYyaEmEA` (6.2), `6ArSys5qHAU` (6.3), `aMss35B7PJk` and `PZRI1IfStY0` (7.1), `UcwDgsMgTu4` (7.2). All of part 1 and all of 7.1 are in this group, as is every id the brief credits to Khan Academy (9 ids).
- The two playlists the brief wants as extras are AI Marg's own list ids: Essence of Calculus `PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr` and Essence of Linear Algebra `PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab` (V: `list` fields in the `l1-linalg-calc` steps).

**Two brief ids whose AI Marg title does not match the lesson they are given for:**

- 5.4 (samples and A/B tests): `TqOeMYtOc1w` is titled "Confidence Intervals, Clearly Explained!!!" in watch.js. Closer titles that AI Marg already holds: `eiIhTbFP0ls` "Simple explanation of A/B Testing" (349 s, indian-english; the English twin of the brief's Hindi pick `Vif1U1FLUeQ`) and `vemZtEM63GY` "p-values: What they are and how to interpret them" (681 s, StatQuest).
- 7.2 (quantization): `SrYXAd4nMvQ` is titled "Finetuning LLM- LoRA And QLoRA Techniques- Krish Naik Hindi". The title names LoRA and QLoRA, not quantization, so by title it fits 3.7 at least as well as 7.2. The one AI Marg video with "Quantization" in its title is `6S59Y0ckTm4` "Part 1-Road To Learn Finetuning LLM With Custom Data-Quantization,LoRA,QLoRA Indepth Intuition" (1,975 s, Krish Naik, indian-english).

### 4.5 Shortlist per lesson

Left: each id the brief gives and where AI Marg holds it. Right: other videos in AI Marg that match the lesson by title and are not in the brief (a few picks per lesson; the complete list is Appendix A). Language codes: hi = `hindi`, hing = `hinglish`, in-en = `indian-english`, en = `english`.

| Lesson | Brief ids and where AI Marg holds them | Other owner-checked candidates in AI Marg (not in the brief) |
|---|---|---|
| 1.1 | `wRx1IkzocJs` → **not in AI Marg** | none found |
| 1.2 | `aRTXF_ScUeE` → **not in AI Marg** | none found |
| 1.3 | `Upws1n4SPKU` → **not in AI Marg**<br>`Kas0tIxDvrg` → **not in AI Marg** | none found |
| 1.4 | `A-6lgYwyQVw` → **not in AI Marg**<br>`VSi0Z04fWj0` → **not in AI Marg** | `KzQQCtgzQbw` 7:52 in-en — What is logarithm? ¦ Math, Statistics for data science, machine lea… (codebasics; l1-stats) |
| 1.5 | `0RvtZhRBdwY` → **not in AI Marg** | none found |
| 2.1 | `l030s9juTRs` → **not in AI Marg**<br>`WUvTyaaNkzM` → resources.js only (first video of the Essence of Calculus playlist), not in the watch path<br>`9vKqVkMQHKk` → watch.js l1-linalg-calc, 1010 s | `-siBIGUREjw` 2:25:48 hing — Session on Differential Calculus (CampusX; l1-linalg-calc)<br>`CfW845LNObM` 14:26 en — The other way to visualize derivatives ¦ Chapter 12, Essence of cal… (3Blue1Brown; l1-linalg-calc)<br>`YTWUicjqul0` 40:45 in-en — Lecture 31: Basic Concepts of Calculus-I (IIT Roorkee; l1-linalg-calc) |
| 2.2 | `4c12ll5y1QE` → watch.js l1-linalg-calc, 3817 s<br>`S0_qX4VJhMQ` → watch.js l1-linalg-calc, 1054 s | `awjXaFR1jOM` 5:57 hing — Derivative of Sigmoid Function (CampusX; l2-classification) |
| 2.3 | `k3B8ZoxTpOk` → watch.js l1-linalg-calc, 728 s<br>`YG15m2VwSjA` → watch.js l1-linalg-calc, 956 s | `_rVPkUag1YU` 21:08 in-en — Lecture 11 - Understand Chain Rule: The backbone of Neural Networks (Vizuara; l3-nn-basics) |
| 2.4 | `AXqhWeUEtQU` → **not in AI Marg**<br>`tIpKfDc295M` → **not in AI Marg** | `Utvna4t0NmA` 24:56 in-en — Lecture 10 - Partial Derivatives and Gradient in Neural Networks (Vizuara; l3-nn-basics)<br>`GoJoNFBuCJ8` 33:55 in-en — W9_L2: Partial derivatives (Prof. Sarang Sane, IIT Madras - B.S. Degree Programme; l1-linalg-calc)<br>`0H7ca6dFvQ8` 29:24 in-en — W10_L1: The direction of steepest ascent/descent (Prof. Sarang Sane, IIT Madras - B.S. Degree Programme; l1-linalg-calc) |
| 2.5 | `Aym1Gx2wVK4` → watch.js l2-regression, 1722 s<br>`IHZwWFHWa-w` → watch.js l1-linalg-calc, 1233 s; also Fast track #fast-digits, which plays only 181–678 s | `vtOI7NgXMQQ` 9:35 hing — Gradient descent: how a model makes its error smaller (Gate Smashers; Fast track #fast-digits, plays 0–443 s)<br>`ORyfPJypKuU` 1:57:56 hing — Gradient Descent From Scratch ¦ End to End Gradient Descent ¦ Gradi… (CampusX; l1-linalg-calc)<br>`sDv4f4s2SB8` 23:54 en — Gradient Descent, Step-by-Step (Josh Starmer; l2-regression)<br>`pHarJN7Wo0M` 11:10 in-en — Deep Learning(CS7015): Lec 5.3 Contours Maps (Prof. Mitesh M. Khapra, IIT Madras; l3-nn-basics) |
| 2.6 | `6M1wWQmcUjQ` → watch.js l3-nn-basics, 3259 s<br>`Ilg3gGewQ5U` → watch.js l3-nn-basics, 767 s<br>`tIeHLnjs5U8` → watch.js l3-nn-basics, 618 s | `83E3g9a4Psg` 12:33 hing — Tutorial 4-Backward Propogation And Weight Updation Formula In ANN-… (Krish Naik Hindi; l3-nn-basics)<br>`DSqgn2lAN1M` 13:52 in-en — Deep Learning(CS7015): Lec 4.4 Backpropagation (Intuition) (Prof. Mitesh M. Khapra, IIT Madras; l3-nn-basics)<br>`iE1lccrHfok` 34:01 in-en — Lecture 12 - Backpropagation from scratch on a single neuron (Vizuara; l3-nn-basics) |
| 2.7 | `rfG8ce4nNh0` → **not in AI Marg** | none found |
| 3.1 | `OPEkYKgCrtg` → watch.js l1-linalg-calc, 655 s<br>`fNk_zzaMoSs` → watch.js l1-linalg-calc, 592 s | `mQewAJb8oJ8` 1:31:58 hing — Supercharge Your ML Journey: Mastering Vectors in Linear Algebra - … (CampusX; l1-linalg-calc)<br>`1So2VV9Tm_A` 33:10 in-en — W1_L1: Vectors (Prof. Sarang Sane, IIT Madras - B.S. Degree Programme; l1-linalg-calc)<br>`k7RM-ot2NWY` 9:59 en — Linear combinations, span, and basis vectors ¦ Chapter 2, Essence o… (3Blue1Brown; l1-linalg-calc) |
| 3.2 | `s2k1SnCeBsA` → watch.js l1-linalg-calc, 781 s<br>`e9U0QAFbfLI` → Fast track only (#fast-faq), 614 s | `L_MMg3xys8o` 4:11 hing — Cosine similarity with examples (5 Minutes Engineering; Fast track #fast-faq)<br>`m_CooIRM3UI` 12:28 in-en — Cosine similarity, cosine distance explained ¦ Math, Statistics for… (codebasics; l1-stats; Fast track plays 0–448 s)<br>`TT8ManlahgE` 9:52 hing — Linear Algebra - Machine learning Mathematics in Hindi ¦¦ Angle Bet… (Digital Daru; l1-linalg-calc)<br>`LyGKycYT2v0` 14:12 en — Dot products and duality ¦ Chapter 9, Essence of linear algebra (3Blue1Brown; l1-linalg-calc) |
| 3.3 | `7IV56bGTJTQ` → watch.js l1-linalg-calc, 7801 s<br>`kYB8IZa5AuE` → watch.js l1-linalg-calc, 659 s | `Y8UjSNSMeZ4` 2:26:34 hing — Linear Algebra Part 2 ¦ Matrices (CampusX; l1-linalg-calc)<br>`Ip3X9LOh2dk` 10:03 en — The determinant ¦ Chapter 6, Essence of linear algebra (3Blue1Brown; l1-linalg-calc)<br>`rHLEWRxRGiM` 4:46 en — Three-dimensional linear transformations ¦ Chapter 5, Essence of li… (3Blue1Brown; l1-linalg-calc) |
| 3.4 | `s2k1SnCeBsA` → watch.js l1-linalg-calc, 781 s<br>`XkY2DOUCWMU` → watch.js l1-linalg-calc, 604 s | `Y8UjSNSMeZ4` 2:26:34 hing — Linear Algebra Part 2 ¦ Matrices (CampusX; l1-linalg-calc) |
| 3.5 | `H0_3SJh4Rqs` → watch.js l3-nn-basics, 804 s<br>`aircAruvnKk` → watch.js l3-nn-basics, 1120 s; also Fast track #fast-digits, which plays only 162–694 s | `EYeF2e2IKEo` 11:20 hing — Introduction to neural networks with an example (Gate Smashers; Fast track #fast-digits)<br>`7MuiScUkboE` 15:31 hing — Forward Propagation ¦ How a neural network predicts output? (CampusX; l3-nn-basics)<br>`sb0uglcqO2Y` 6:50 in-en — 75 - Image Segmentation using U-Net - Part 3 (What are trainable pa… (DigitalSreeni; l3-cv)<br>`ER2It2mIagI` 11:01 in-en — Neural Network Simply Explained ¦ Deep Learning Tutorial 4 (Tensorf… (codebasics; l3-nn-basics) |
| 3.6 | `4q28ywG0RZM` → watch.js l1-linalg-calc, 1110 s<br>`PFDu9oVAE-g` → watch.js l1-linalg-calc, 1036 s | `5HDkRG5gQHM` 1:40:43 hing — Session on Eigen Vectors and Eigen Values ¦ Week 29 ¦ DSMP (CampusX; l1-linalg-calc)<br>`vsb_Y4rNBCc` 32:52 in-en — Lecture 09: Eigenvalues and Eigenvectors (IIT Roorkee; l1-linalg-calc)<br>`HMOI_lkzW08` 6:05 en — StatQuest: PCA main ideas in only 5 minutes!!! (Josh Starmer; l2-unsupervised) |
| 3.7 | `DG7YTlGnCEo` → **not in AI Marg**<br>`eNQioelqxHo` → watch.js l1-linalg-calc, 1863 s | `SrYXAd4nMvQ` 26:54 hing — Finetuning LLM- LoRA And QLoRA Techniques- Krish Naik Hindi (Krish Naik Hindi; l4-finetuning)<br>`l5a_uKnbEr4` 22:44 in-en — Part 2-LoRA,QLoRA Indepth Mathematical Intuition- Finetuning LLM Mo… (Krish Naik; l4-finetuning)<br>`igG1egOAsRM` 30:05 in-en — Lecture12: Singular Value Decomposition (IIT Roorkee; l1-linalg-calc)<br>`zHTe9ehehX8` 31:30 in-en — Lecture 15: Python Implementation of SVD and Low - rank Approximation (IIT Roorkee; l1-linalg-calc) |
| 4.1 | `OpmEm4PgLpU` → **not in AI Marg** | none found |
| 4.2 | `Fv_LGQKgWi0` → **not in AI Marg**<br>`HZGCoVF3YvM` → watch.js l1-stats, 911 s | `9sbYn15Y7MI` 9:47 hing — Naive Bayes Classifier Algorithm Explained with Solved Numerical in… (5 Minutes Engineering; l2-classification)<br>`jS1CKhALUBQ` 15:55 in-en — Tutorial 48- Naive Bayes' Classifier Indepth Intuition- Machine Lea… (Krish Naik; l2-classification) |
| 4.3 | `V3iEsLPAD68` → watch.js l1-stats, 480 s<br>`8idr1WZ1A7Q` → **not in AI Marg** | `H2Ji-Q4MfqU` 12:48 hing — Mathematical Expectation, Variance Of Continuous & Discrete Random … (Dr. Gajendra Purohit; l1-stats)<br>`7MJ3b_J_ZCE` 18:38 hing — Random Variable, Probability Mass Function, Distribution Function (Dr. Gajendra Purohit; l1-stats)<br>`gT26Y_VJmOM` 16:34 hing — Binomial Distribution ¦ Mean & Variance ¦ Moment Generating Function (Dr. Gajendra Purohit; l1-stats)<br>`IAu27ADpbqw` 30:59 hing — Tutorial 16-Probability Density,Probability Mass & Cumulative Densi… (Krish Naik Hindi; l1-stats) |
| 5.1 | `X48cZ6DGaSw` → watch.js l1-stats, 835 s<br>`l_YszNIJfFA` → watch.js l1-stats, 1020 s<br>`SzZ6GpcfoQY` → **not in AI Marg** | `OES4fdLEHkw` 12:07 hing — Tutorial 6-Percentiles And Quartiles In Hindi (Krish Naik Hindi; l1-stats)<br>`yCDevFTNbC0` 8:16 in-en — What is Standard Deviation and Mean Absolute Deviation ¦ Math, Stat… (codebasics; l1-stats)<br>`t4LOv9h-FJM` 18:54 in-en — Median, Mean, Mode, Percentile ¦ Math, Statistics for data science,… (codebasics; l1-stats) |
| 5.2 | `bcv61eKpYto` → watch.js l1-stats, 648 s<br>`layunsQRmYk` → watch.js l1-stats, 489 s<br>`zeJD6dqJ5lo` → watch.js l1-stats, 1875 s | `okhrFgaUwio` 19:48 in-en — Normal Distribution and Z Score ¦ Math, Statistics for data science… (codebasics; l1-stats)<br>`rzFX5NWojp0` 5:13 en — The Normal Distribution, Clearly Explained!!! (StatQuest with Josh Starmer; l1-stats)<br>`S8YrED3mf5s` 12:00 hing — Normal Distribution ¦ Mean and Variance of Normal Distribution (Dr. Gajendra Purohit; l1-stats) |
| 5.3 | `bZAHcsIw1wQ` → watch.js l2-regression, 869 s<br>`PaFPbb66DxQ` → watch.js l2-regression, 562 s; also Fast track #fast-rent<br>`xZ_z8KWkhXE` → watch.js l1-stats, 1153 s | `zUQr6HAAKp4` 11:01 hing — Linear regression with real-life examples (Gate Smashers; Fast track #fast-rent)<br>`UZPfbG0jNec` 33:36 hing — Simple Linear Regression ¦ Code + Intuition ¦ Simplest Explanation … (CampusX; l2-regression)<br>`7ArmBVF2dCs` 27:27 en — Linear Regression, Clearly Explained!!! (Josh Starmer; l2-regression)<br>`sk2HUh7gpZs` 12:20 hing — R sqaured And Adjusted R squared Machine Learning In Hindi¦Krish Na… (Krish Naik; l2-metrics-tuning) |
| 5.4 | `Vif1U1FLUeQ` → watch.js l1-stats, 405 s<br>`TqOeMYtOc1w` → watch.js l1-stats, 402 s | `eiIhTbFP0ls` 5:49 in-en — Simple explanation of A/B Testing (codebasics; l1-stats)<br>`vemZtEM63GY` 11:21 en — p-values: What they are and how to interpret them (StatQuest with Josh Starmer; l1-stats)<br>`pZ1d32ar_iY` 14:10 hing — Tutorial 14-What Is Hypothesis Testing Explained In Hindi¦Krish Naik (Krish Naik Hindi; l1-stats)<br>`KgkBxLtXDQU` 15:54 hing — Tutorial 2- What is Population And Sample And Sampling Techniques I… (Krish Naik Hindi; l1-stats)<br>`LuEVx8K9i4Y` 18:14 hing — Tutorial 20-Confidence Interval And Margin of Error- Krish Naik Hindi (Krish Naik Hindi; l1-stats) |
| 6.1 | `Z8noL_0M4tw` → watch.js l2-classification, 2301 s<br>`KpKog-L9veg` → **not in AI Marg** | `ehO0-6i9qD4` 40:44 hing — Logistic Regression Part 3 ¦ Sigmoid Function ¦ 100 Days of ML (CampusX; l2-classification)<br>`oG1FPVnY0pI` 26:32 in-en — Temperature Scaling in Large Language Models (LLMs) (Vizuara; l4-llm-internals)<br>`30VRxh22twE` 13:44 hi — How the model picks a word, temperature and top-k (Logic by Tewatia (Hindi); Fast track #fast-names, plays 17–458 s)<br>`hqiSmC3-Ktw` 9:39 hing — What temperature does in an AI chatbot (Aman Srivastava; Fast track #fast-names) |
| 6.2 | `YtebGVx-Fxw` → **not in AI Marg**<br>`v68zYyaEmEA` → **not in AI Marg** | `IZnno-dKgVQ` 58:29 hing — Decision Trees Geometric Intuition ¦ Entropy ¦ Gini impurity ¦ Info… (CampusX; l2-trees-ensembles)<br>`sbvv-uQmwVY` 44:28 in-en — Deep Learning(CS7015): Lec 4.10 Information content, Entropy & cros… (Prof. Mitesh M. Khapra, IIT Madras; l3-nn-basics)<br>`1IQOtJ4NI_0` 8:58 in-en — Tutorial 37: Entropy In Decision Tree Intuition (Krish Naik; l2-trees-ensembles) |
| 6.3 | `6bXOo0sxY5c` → watch.js l2-classification, 1743 s<br>`6ArSys5qHAU` → **not in AI Marg** | `gb5nm_3jBIo` 59:56 hing — Loss Functions in Deep Learning ¦ Deep Learning ¦ CampusX (CampusX; l3-nn-basics)<br>`E1yyaLRUnLo` 24:37 in-en — Loss or Cost Function ¦ Deep Learning Tutorial 11 (Tensorflow Tutor… (codebasics; l3-nn-basics)<br>`QgfINhYPnH0` 44:03 in-en — Lecture 8 - Coding the cross entropy loss in Python (from scratch) (Vizuara; l3-nn-basics)<br>`BfKanl1aSG0` 10:23 en — Logistic Regression Details Pt 2: Maximum Likelihood (Josh Starmer; l2-classification) |
| 7.1 | `aMss35B7PJk` → **not in AI Marg**<br>`PZRI1IfStY0` → **not in AI Marg** | none found |
| 7.2 | `SrYXAd4nMvQ` → watch.js l4-finetuning, 1614 s<br>`UcwDgsMgTu4` → **not in AI Marg** | `6S59Y0ckTm4` 32:55 in-en — Part 1-Road To Learn Finetuning LLM With Custom Data-Quantization,L… (Krish Naik; l4-finetuning)<br>`wN07Wwtp6LE` 17:06 in-en — The Era of 1-bit LLMs-All Large Language Models are in 1.58 Bits (Krish Naik; l4-finetuning) |
| 7.3 | (brief gives none) | `IDwTiS4_bKo` 59:42 in-en — Key Value Cache from Scratch: The good side and the bad side (Vizuara; l4-llm-internals)<br>`YcAYmIFtA0o` 2:49:41 hing — Ollama Masterclass 2026: Run Powerful Local LLMs with Ollama (3-Hou… (CampusX; l4-llm-apps)<br>`G3-JgHckzjw` 1:01:33 in-en — Coding the 124 million parameter GPT-2 model (Vizuara; l4-llm-internals) |
| 8.1 | `XnGGmvpDLA0` → watch.js l3-transformers, 1401 s<br>`eMlx5fFNoYc` → watch.js l3-transformers, 1570 s | `5ZgGuujZSbs` 20:52 hing — Self Attention Geometric Intuition ¦ How to Visualize Self Attentio… (CampusX; l3-transformers)<br>`-tCKPl_8Xb8` 1:23:24 hing — Self Attention in Transformers ¦ Deep Learning ¦ Simple Explanation… (CampusX; l3-transformers)<br>`wjZofJX0v4M` 27:14 en — Transformers, the tech behind LLMs ¦ Deep Learning Chapter 5 (3Blue1Brown; l3-transformers)<br>`PSs6nxngL6k` 15:51 en — Attention for Neural Networks, Clearly Explained!!! (StatQuest with Josh Starmer; l3-nlp)<br>`UjdRN80c6p8` 1:19:08 in-en — Lecture 15: Coding the self attention mechanism with key, query and… (Vizuara; l3-transformers) |
| 8.2 | `LPZh9BOjkQs` → watch.js l1-ai-basics, 478 s; also Fast track #fast-names | `EYeF2e2IKEo` 11:20 hing — Introduction to neural networks with an example (Gate Smashers; Fast track #fast-digits)<br>`QkFUUfLxd4o` 20:35 in-en — 20 minutes summary: Building, training and testing neural networks … (Vizuara; l3-nn-basics)<br>`CaFMTvAy38Q` 1:41:53 in-en — Neural Networks in 100 minutes: Coded from scratch (Vizuara; l3-nn-basics)<br>`3xPT2Pk0Jds` 28:40 hing — Build a handwritten digit reader with a neural network (CampusX; Fast track #fast-digits)<br>`VMj-3S1tku0` 2:25:52 en — The spelled-out intro to neural networks and backpropagation: build… (Andrej Karpathy; l3-nn-basics)<br>`Jq3jcvPe15o` 1:00:47 hi — Build your own mini GPT from scratch (Code With Aarohi Hindi; Fast track #fast-names) |

What this shows the planner:

- **Lessons where AI Marg has nothing by title:** 1.1, 1.2, 1.3, 1.5, 2.7, 4.1 (only two courses on other sites), 7.1. For these the brief's ids, none of which are in AI Marg, are the only candidates and need their own check.
- **The brief's own gaps** (V: counted from its table): no Hindi-column id for 2.4, 2.7, 3.7, 6.2, 7.3, 8.2; no animated or English id for 1.1, 1.2, 1.5, 4.1, 7.3.
- **Of those, lessons where AI Marg offers an Indian-taught video** (nothing for 2.7): 2.4 (`Utvna4t0NmA`, `GoJoNFBuCJ8`, `0H7ca6dFvQ8`, all indian-english), 3.7 (`SrYXAd4nMvQ` hinglish; `l5a_uKnbEr4` indian-english), 6.2 (`IZnno-dKgVQ` hinglish, 58 minutes; `sbvv-uQmwVY`, `1IQOtJ4NI_0` indian-english), 7.3 (`IDwTiS4_bKo`, `G3-JgHckzjw` indian-english; `YcAYmIFtA0o` hinglish, 2 h 50 min), 8.2 (`EYeF2e2IKEo` hinglish, 11 minutes; `Jq3jcvPe15o` hindi, 61 minutes).
- **Cut times the owner already chose** (Fast track; the brief asks for a start and end on long videos): `IHZwWFHWa-w` 181–678 s, `aircAruvnKk` 162–694 s, `vsWrXfO3wWw` 297–660 s, `m_CooIRM3UI` 0–448 s, `vtOI7NgXMQQ` 0–443 s, `J_LnPL3Qg70` 0–208 s, `Ti7c-Hz7GSM` 92–461 s, `zM4VZR0px8E` 0–498 s, `30VRxh22twE` 17–458 s, `Vc2C1NZkH0E` 28–427 s.
- **Short Hindi-medium videos that only Fast track holds:** `L_MMg3xys8o` cosine similarity (251 s, 5 Minutes Engineering), `vtOI7NgXMQQ` gradient descent (575 s, Gate Smashers), `EYeF2e2IKEo` neural networks (680 s, Gate Smashers), `zUQr6HAAKp4` linear regression (661 s, Gate Smashers), `hqiSmC3-Ktw` temperature (579 s), `30VRxh22twE` temperature and top-k (824 s, labelled `hindi`).

The full table of every matching video is **Appendix A** at the end of this file.

---

## 5. Hindi (Devanagari) words AI Marg already uses

### 5.1 Where Hindi appears (V: `hindi_terms.js`, `gloss.js`, greps)

- `data/glossary.js`: 180 entries with keys `term, simple, example, moduleId` only. **No entry contains any Devanagari.** The glossary is English.
- `data/course.js` `keyTerms`: 106 of 270 key terms have a field `hi`, written as "Devanagari, roman", for example `"hi": "चर, char"`.
- Lesson text: 675 bracket glosses of the form `english word (देवनागरी, roman)` (V: counted with AI Marg's own pattern, scripts/check-data.js line 29): 599 in `data/course.js` and 76 in `data/examples/*.js`; 254 different Hindi words. Table 5b below is a selection of the maths and AI words among them; table 5c lists ten that the first scan missed.
- Rule (README line 314): Hindi words appear in brackets, in both scripts, only for harder words; "Hindi is not allowed anywhere else in the course text", and `scripts/check-data.js` reports any that is (lines 29–39: one regular expression for the bracket, one for `keyTerms[].hi`). Video titles must have no Devanagari.
- The markup never says the bracket text is Hindi: `lang="hi"` occurs 0 times in `index.html` and `assets/js/*.js` (only `lang="sa"` for the Sanskrit level names), and the page is `<html lang="en">`.

### 5.2 Register: everyday paraphrase, not textbook terms

AI Marg's Hindi words are plain-language paraphrases chosen so an English-reading learner gets the idea. They are not the terms of Hindi-medium maths textbooks. Examples (V): Derivative → बदलाव की दर; Standard deviation → औसत फैलाव; Distribution → बँटवारा; Normal distribution → घंटी जैसा बँटवारा; Conditional probability → शर्त वाली संभावना; probability → संभावना; Norm → लंबाई; Loss function → गलती का माप; Entropy → अनिश्चितता.

The brief asks for terms from the government glossary or NCERT Hindi textbooks, with one glossary so "a thing never has two names", and gives अवकलज (derivative) as its example. So **AI Marg's words cannot be the glossary terms.** They are useful in a different role: as the plain-words explanation placed beside the formal term, for instance "अवकलज (derivative), यानी बदलाव की दर". Textbook equivalents such as मानक विचलन, बंटन, प्रसामान्य बंटन are from memory (U); the Hindi-terms research job must supply and source them.

Two AI Marg words clash with the formal vocabulary and need a decision in the glossary:

- **संभावना** for probability. The brief itself names part 4 प्रायिकता (V: brief line 85), so the two sites already use different words for the same thing. A learner who moves between them will meet both; the glossary entry for प्रायिकता should mention संभावना as the everyday word.
- **सीमा**. AI Marg uses it for "threshold" (key term in `l2-classification`) and for an everyday "limit" (5 bracket glosses: "an age limit", "token limit", "step limit" and two more). In calculus the same word is the usual name for the limit of a function (U). If our lesson 2.1 uses सीमा for a limit, it must not also use it for a threshold.

**5a. Key terms with a Hindi form** (`keyTerms[].hi` in data/course.js; all 106 of them, in module order)

| English key term | Hindi as used in AI Marg (Devanagari, roman) | module |
|---|---|---|
| Artificial Intelligence (AI) | कृत्रिम बुद्धि, kritrim buddhi | l1-ai-basics |
| Supervised learning | निगरानी में सीखना, nigrani mein seekhna | l1-ai-basics |
| Unsupervised learning | बिना निगरानी सीखना, bina nigrani seekhna | l1-ai-basics |
| Reinforcement learning | कोशिश करके सीखना, koshish karke seekhna | l1-ai-basics |
| Bias (in AI) | पक्षपात, pakshpaat | l1-ai-basics |
| DPDP Act 2023 | डेटा सुरक्षा कानून, data suraksha kanoon | l1-ai-basics |
| Variable | चर, char | l1-python |
| Data type | डेटा का प्रकार, data ka prakaar | l1-python |
| List | सूची, soochi | l1-python |
| Loop | दोहराव, dohraav | l1-python |
| Class | साँचा, saancha | l1-python |
| Branch | शाखा, shakha | l1-tools |
| Merge | मिलाना, milana | l1-tools |
| Repository (repo) | भंडार, bhandaar | l1-tools |
| Standard deviation | औसत फैलाव, ausat phailaav | l1-stats |
| Distribution | बँटवारा, bantwara | l1-stats |
| Normal distribution | घंटी जैसा बँटवारा, ghanti jaisa bantwara | l1-stats |
| Conditional probability | शर्त वाली संभावना, shart wali sambhavna | l1-stats |
| Confidence interval | भरोसे का दायरा, bharose ka daayra | l1-stats |
| Norm | लंबाई, lambai | l1-linalg-calc |
| Derivative | बदलाव की दर, badlaav ki dar | l1-linalg-calc |
| groupby | समूह बनाना, samooh banana | l1-numpy-pandas |
| merge / join | जोड़ना, jodna | l1-numpy-pandas |
| Missing value (NaN) | खाली जगह, khaali jagah | l1-numpy-pandas |
| Datetime | तारीख और समय, tareekh aur samay | l1-numpy-pandas |
| EDA (exploratory data analysis) | डेटा की खोजबीन, data ki khojbeen | l1-eda-viz-sql |
| Outlier | अलग थलग, alag thalag | l1-eda-viz-sql |
| JOIN | जोड़ना, jodna | l1-eda-viz-sql |
| GROUP BY | समूह बनाना, samooh banana | l1-eda-viz-sql |
| Label (target) | सही जवाब, sahi jawaab | l2-ml-foundations |
| Training set | अभ्यास वाला डेटा, abhyaas wala data | l2-ml-foundations |
| Validation set | जाँच वाला डेटा, jaanch wala data | l2-ml-foundations |
| Test set | आखिरी परीक्षा, aakhiri pariksha | l2-ml-foundations |
| Underfitting | कम सीखना, kam seekhna | l2-ml-foundations |
| Overfitting | रट्टा मारना, ratta maarna | l2-ml-foundations |
| Bias-variance trade-off | समझौता, samjhauta | l2-ml-foundations |
| Data leakage | जवाब का रिसाव, jawaab ka risaav | l2-ml-foundations |
| Baseline model | सीधा सादा मॉडल, seedha saada model | l2-ml-foundations |
| Weight (coefficient) | वज़न, vazan | l2-regression |
| Learning rate | सीखने की दर, seekhne ki dar | l2-regression |
| MAE | औसत गलती, ausat galti | l2-regression |
| Classifier | छाँटने वाला, chhantne wala | l2-classification |
| Threshold | सीमा, seema | l2-classification |
| Decision boundary | फ़ैसले की रेखा, faisle ki rekha | l2-classification |
| K-Nearest Neighbours (KNN) | सबसे पास के पड़ोसी, sabse paas ke padosi | l2-classification |
| Euclidean distance | सीधी दूरी, seedhi doori | l2-classification |
| One-vs-rest | एक बनाम बाकी, ek banaam baaki | l2-classification |
| Cross-validation | बारी बारी से जाँच, baari baari se jaanch | l2-metrics-tuning |
| Class imbalance | असंतुलन, asantulan | l2-metrics-tuning |
| Decision tree | फ़ैसले का पेड़, faisle ka ped | l2-trees-ensembles |
| Gini impurity | मिलावट, milavat | l2-trees-ensembles |
| Entropy | अनिश्चितता, anishchitata | l2-trees-ensembles |
| Information gain | जानकारी का फ़ायदा, jankari ka fayda | l2-trees-ensembles |
| Pruning | छँटाई, chhantai | l2-trees-ensembles |
| Early stopping | समय पर रुकना, samay par rukna | l2-trees-ensembles |
| Clustering | समूह बनाना, samooh banana | l2-unsupervised |
| Centroid | केंद्र, kendra | l2-unsupervised |
| Elbow method | कोहनी वाला तरीका, kohni wala tareeka | l2-unsupervised |
| Dendrogram | पेड़ जैसा चित्र, ped jaisa chitra | l2-unsupervised |
| Anomaly | असामान्य मामला, asamanya maamla | l2-unsupervised |
| Ordinal encoding | क्रम वाला कोड, kram wala code | l2-feature-eng |
| Lag feature | पिछला आँकड़ा, pichhla aankda | l2-feature-eng |
| Rolling feature | चलता औसत, chalta ausat | l2-feature-eng |
| Loss function | गलती का माप, galti ka maap | l3-nn-basics |
| Learning rate | सीखने की दर, seekhne ki dar | l3-nn-basics |
| Vanishing gradient | गायब होती ढलान, gayab hoti dhalaan | l3-nn-basics |
| Epoch | दौर, daur | l3-pytorch |
| Data augmentation | डेटा बढ़ाना, data badhaana | l3-cv |
| Object detection | चीज़ें ढूँढना, cheezein dhoondhna | l3-cv |
| Segmentation | हिस्सों में बाँटना, hisson mein baantna | l3-cv |
| Tokenisation | टुकड़ों में बाँटना, tukdon mein baantna | l3-nlp |
| Bag of words | शब्दों का थैला, shabdon ka thaila | l3-nlp |
| Attention | ध्यान, dhyaan | l3-nlp |
| Self-attention | आपसी ध्यान, aapsi dhyaan | l3-transformers |
| Positional encoding | जगह की पहचान, jagah ki pehchaan | l3-transformers |
| Fine-tuning | थोड़ा और सिखाना, thoda aur sikhana | l3-transformers |
| WordPiece | शब्द के टुकड़े, shabd ke tukde | l3-transformers |
| Docker container | डिब्बा, dibba | l3-mlops |
| Data drift | डेटा में बदलाव, data mein badlaav | l3-mlops |
| Latency | देरी, deri | l3-mlops |
| Token | टुकड़ा, tukda | l4-llm-internals |
| Next-token prediction | अगले टुकड़े का अनुमान, agle tukde ka anumaan | l4-llm-internals |
| BPE (byte-pair encoding) | जोड़ी मिलाना, jodi milana | l4-llm-internals |
| Scaling laws | बढ़ने के नियम, badhne ke niyam | l4-llm-internals |
| Temperature | तापमान, taapmaan | l4-llm-internals |
| API key | गुप्त चाबी, gupt chaabi | l4-llm-apps |
| Chunking | टुकड़े करना, tukde karna | l4-llm-apps |
| Hallucination | मनगढ़ंत जवाब, mangadhant jawaab | l4-llm-apps |
| Structured output | तय ढाँचा, tay dhaancha | l4-llm-apps |
| Fine-tuning | थोड़ा और सिखाना, thoda aur sikhana | l4-finetuning |
| Instruction tuning | निर्देश मानना सिखाना, nirdesh maanna sikhana | l4-finetuning |
| Catastrophic forgetting | पुराना भूल जाना, purana bhool jaana | l4-finetuning |
| Benchmark | कसौटी, kasauti | l4-finetuning |
| Tool | औज़ार, auzaar | l4-agents |
| Agent memory | याद, yaad | l4-agents |
| Guardrail | सुरक्षा घेरा, suraksha ghera | l4-agents |
| Prompt injection | छिपी चाल, chhipi chaal | l4-agents |
| Agent and environment | सीखने वाला और माहौल, seekhne wala aur mahaul | l4-rl |
| Reward | इनाम, inaam | l4-rl |
| Policy | नीति, neeti | l4-rl |
| Exploration vs exploitation | नया आज़माना या पुराना दोहराना, naya aazmana ya purana dohrana | l4-rl |
| Ablation study | एक एक हिस्सा हटाकर जाँच, ek ek hissa hatakar jaanch | l4-research-career |
| Reproducibility | नतीजे दोहराना, nateeje dohrana | l4-research-career |
| Latency | देरी, deri | l4-research-career |
| Portfolio | काम के नमूने, kaam ke namoone | l4-research-career |
| LUT (Letter of Undertaking) | वचन पत्र, vachan patra | l4-research-career |

**5b. Bracket glosses in lesson text** (pattern `english word (देवनागरी, roman)`; chosen from the 244 Hindi words that follow a plain English word; the maths and AI ones are below)

| English (headword) | Hindi as used in AI Marg | roman | times used | English words just before the bracket (from the data) |
|---|---|---|---|---|
| average | औसत | ausat | 12 | the ordinary average / with the average |
| spread | फैलाव | phailaav | 7 | and a spread / is their spread |
| gap / difference | अंतर | antar | 9 | if the gap / that big gap |
| skewed | एकतरफ़ा | ektarfa | 3 | average for skewed / it for skewed |
| probability | संभावना | sambhavna | 6 | into a probability / as a probability |
| distribution | बँटवारा | bantwara | 3 | lessons on distributions / learn to split |
| population | आबादी | aabadi | 1 | pick a population |
| luck / chance | किस्मत | kismat | 5 | bigger than luck / down by luck |
| die | पासा | paasa | 1 | rolling a die |
| confounder | छिपी वजह | chhipi vajah | 2 | a confounder |
| assumption (null hypothesis) | धारणा | dhaarna | 3 | 'no difference' assumption / the main assumptions |
| change | बदलाव | badlaav | 1 | maths of change |
| length (of a vector) | लंबाई | lambai | 1 | a vector's length |
| stretch | खींचना | kheenchna | 1 | stretch |
| rotate | घुमाना | ghumana | 1 | it rotates |
| squeeze | दबाना | dabana | 1 | squeezes |
| direction | दिशा | disha | 3 | as a direction / a direction |
| uphill | चढ़ाई | chadhai | 1 | it points uphill |
| slope | ढलान | dhalaan | 3 | is the slope / no useful slope |
| valley | घाटी | ghaati | 1 | a narrow valley |
| area | क्षेत्रफल | kshetraphal | 2 | say how area / shape or area |
| similar | मिलता जुलता | milta julta | 2 | the most similar / vectors sound similar |
| shape (of an array) | आकार | aakaar | 7 | check the shapes / are the shapes |
| learning rate | सीखने की दर | seekhne ki dar | 5 | the learning rate / a learning rate |
| order | क्रम | kram | 4 | the order / a real order |
| compare | तुलना | tulna | 8 | compare / the system compares |
| group | समूह | samooh | 5 | rows into groups / in some groups |
| outlier | अलग थलग | alag thalag | 2 | to spot outliers / lessons on outliers |
| unit | इकाई | ikaai | 1 | and units |
| hidden | छिपा हुआ | chhipa hua | 2 | a hidden / means hidden |
| memorising (overfitting) | रट्टा मारना | ratta maarna | 16 | student who memorises / underfitting and overfitting |
| forecast | पूर्वानुमान | poorvanumaan | 2 | electricity demand forecasts / shows flood forecasts |
| prediction | अनुमान | anumaan | 12 | into a prediction / make a prediction |
| estimate | अंदाज़ा | andaaza | 8 | work and estimate / sample to estimate |
| weight | वज़न | vazan | 8 | by its weight / and its weights |
| limit / threshold | सीमा | seema | 5 | an age limit / model's token limit |
| category | श्रेणी | shreni | 1 | predicting a category |
| scale | पैमाना | paimana | 2 | a similar scale / the same scale |
| curved | घुमावदार | ghumavdar | 3 | draw a curved / other is curved |
| straight line | सीधी रेखा | seedhi rekha | 1 | a straight line |
| distance | दूरी | doori | 3 | the word distance / on the distance |
| rare | दुर्लभ | durlabh | 3 | class is rare / is rare |
| benchmark | कसौटी | kasauti | 2 | you a benchmark / called benchmarks |
| share / fraction | हिस्सा | hissa | 3 | the same share / the share |
| trade-off | समझौता | samjhauta | 4 | is the trade-off / the trade-off |
| sample | नमूना | namoona | 4 | different random sample / own random sample |
| with replacement | वापस रखना | wapas rakhna | 1 | with replacement |
| cause | कारण | kaaran | 1 | not the cause |
| centre | केंद्र | kendra | 1 | its nearest centre |
| memory | याद | yaad | 4 | it from memory / a running memory |
| layer | परत | parat | 3 | arranged in layers / made of layers |
| unstable | अस्थिर | asthir | 1 | or becomes unstable |
| wobble | डगमगाना | dagmagana | 1 | wobbles |
| grid | जाली | jaali | 1 | is a grid |
| pieces (tokens, patches) | टुकड़े | tukde | 4 | into small patches / into small pieces |
| neighbour | पड़ोसी | padosi | 1 | from its neighbours |
| attention | ध्यान | dhyaan | 1 | how much attention |
| experiment | प्रयोग | prayog | 1 | notes which experiment |
| precision (16-bit) | बारीकी | bareeki | 1 | in 16-bit precision |
| epoch / round | दौर | daur | 1 | every few epochs |
| seed | बीज | beej | 2 | and the seed / the seed |
| error | गलती | galti | 15 | also handle errors / a python error |
| loss | नुकसान | nuksaan | 3 | made a loss / bias could harm |
| step | कदम | kadam | 9 | one step / one small step |
| total | कुल | kul | 2 | the grand total / group and total |
| remainder / residual | बचा हुआ | bacha hua | 4 | for the remainder / plot residuals |
| accuracy | सटीकता | sateekta | 8 | accuracy / one big accuracy |
| rule | नियम | niyam | 8 | numpy's rule / writes every rule |
| example | उदाहरण | udaharan | 5 | give one example / write one example |
| reward | इनाम | inaam | 4 | rewards / gets a reward |
| evidence | सबूत | saboot | 3 | is itself proof / with new evidence |
| mixed (impurity) | मिला हुआ | mila hua | 1 | measures how mixed |
| imbalanced | असंतुलित | asantulit | 1 | make imbalanced |
| importance | अहमियत | ahmiyat | 1 | model's own importance |
| meaning | मतलब | matlab | 5 | a similar meaning / away the meaning |
| edge | किनारा | kinara | 1 | pick out edges |
| blurry | धुंधला | dhundhla | 1 | a little blurry |
| majority | बहुमत | bahumat | 1 | the majority |
| intuition | सहज समझ | sahaj samajh | 1 | you need intuition |
| random shuffle | फेंटना | phentna | 6 | ndo not shuffle / shuffle |
| leakage | रिसाव | risaav | 1 | that is leakage |

**5c. Ten more glosses, found after an emphasised term** (the scan behind table 5b looked for a plain English word before the bracket and missed these)

| English term (as emphasised in the lesson text) | Hindi as used in AI Marg | roman | times |
|---|---|---|---|
| query | सवाल | sawaal | 1 |
| supervised learning | निगरानी में सीखना | nigrani mein seekhna | 1 |
| miss | चूक | chook | 1 |
| decision tree | फ़ैसले का पेड़ | faisle ka ped | 1 |
| Unsupervised learning | बिना निगरानी सीखना | bina nigrani seekhna | 1 |
| vanishing gradient | गायब होती ढलान | gayab hoti dhalaan | 1 |
| data contamination | मिलावट | milavat | 1 |
| Reinforcement learning | कोशिश करके सीखना | koshish karke seekhna | 1 |
| environment | माहौल | mahaul | 1 |
| policy | नीति | neeti | 1 |

Worth noticing in these tables (V: the English words found before each bracket): one everyday Hindi word often covers two ideas that the maths keeps apart. ढलान is "slope" (3 times) and also stands in for "gradient" ("vanishing gradient" is गायब होती ढलान). अनुमान is both "prediction" and "guess" (12 uses). गलती is both a model's "error" and a person's "mistake" (15 uses). Our glossary has to give each idea its own term where a lesson needs to tell them apart.

---

## 6. Does AI Marg have an experiment for the derivative, Bayes' theorem or logarithms?

**Confirmed: no.** (V: grep over all 27 files in `assets/js/labs/`, and the 27 lab entries in `data/labs.js`.)

- **Derivative:** no lab file contains "derivative", "tangent" or "secant". The nearest experiments use a slope without teaching it: `gradient` (walks downhill on a loss map) and `neuralnet`.
- **Bayes' theorem:** "bayes" occurs in no lab file ("posterior" appears only in maths comments of `diffusion.js`, lines 222 and 256). The nearest is `threshold`, whose first task sets the fraud rate to 1% and shows accuracy of 99% while catching nothing: the base-rate effect, not Bayes' rule.
- **Logarithms:** "logarithm" appears only inside explanatory sentences of two unrelated labs (`drift.js` line 262, the PSI formula; `embeddings.js` line 404, the TF-IDF formula). `gradient` uses a log-scale slider but does not teach logs.

What AI Marg does have for these three is **static diagrams**, not experiments (V: `assets/figures/<moduleId>.js`, `window.AIFigures[moduleId] = [{ id, after, title, caption, alt, svg }]`, 374 figures in 27 files):

- `l1-linalg-calc/derivative-slope` "A derivative is the slope at one point." (f(x) = x², tangents at x = 1 with slope 2 and at x = 3 with slope 6); `l1-linalg-calc/chain-rule` "The chain rule multiplies the slopes of each step."; `l1-linalg-calc/slope-and-steps` "The slope points uphill, so step the other way."; `l1-linalg-calc/gd-loop`; `l3-nn-basics/backprop-chain`.
- `l1-stats/given-shrinks` "'Given' shrinks the group you divide by."; `l1-stats/bayes-test` "Why a positive test is often a false alarm."; `l2-classification/nb-words` "How Naive Bayes scores one SMS."
- `l2-feature-eng/log-squeeze` "A log transform squeezes huge prices together."
- Others close to our lessons: `l1-linalg-calc/vectors-as-arrows`, `transform-grid` ("What a 2×2 matrix does to a square."), `matrix-multiply` ("Matrix multiplication is many dot products."), `eigen-arrows` ("An eigenvector keeps its direction."); `l1-stats/sd-spread`, `normal-rule` ("The 68-95-99.7 rule for a bell curve."), `p-value-tail` ("A p-value is a tail area under 'just luck'."), `ci-from-sample`, `mean-vs-median`, `die-average` ("The average of many rolls settles near 3.5."); `l2-trees-ensembles/gini-vs-entropy` ("Gini and entropy: two scores for "how mixed"."); `l3-nn-basics/count-params` ("Counting the parameters of an MLP."), `output-loss-pairs` ("Match the output layer and the loss to the question."); `l3-transformers/attention-by-hand` ("Self-attention by hand: query, key and value."); `l4-finetuning/lora-small-matrices` ("LoRA trains two thin strips, not the whole grid."), `quantise-levels` ("Quantisation is rounding to fewer levels."), `weights-memory` ("Check your memory maths."); `l4-llm-internals/kv-cache` ("The KV cache saves work, but costs memory."), `temperature-bars` ("Temperature sharpens or flattens the chances.").
- No figure title or caption mentions floating point; "integral" appears once (the sentence quoted in section 1.3); "binary" once, as "binary cross-entropy" in `l3-nn-basics/output-loss-pairs`, whose caption pairs a yes/no question with one sigmoid neuron and several classes with softmax (V: keyword count over all 374 titles and captions).

The figure format is worth copying for our own still pictures: each has a title that states the point as a sentence, a caption, a long `alt` text that describes the picture in full (279 to 554 characters in the ones listed above), and SVG that takes its colours from CSS classes (section 3.3). README line 12 says every lesson card has at least one, and that they were "checked by a second reviewer who recomputed the numbers".

One limit to note: AI Marg forbids Devanagari inside a drawing (`scripts/check-data.js` line 146: "no Devanagari inside the drawing"). So its 374 figures give no evidence of how Devanagari labels behave inside SVG; that has to be tested for our site.

---

## 7. How AI Marg embeds and checks videos, and what to reuse

### 7.1 What the README says (V)

- Watch mode "plays the videos with YouTube's player API (the privacy-enhanced youtube-nocookie.com player that Learn already uses), and sends nothing anywhere else" (line 387).
- "YouTube often refuses to play embedded videos on pages opened as files (it needs a proper web address)" (line 176). The README's way to preview is a local web server (`python -m http.server 8000`, then `http://localhost:8000`; lines 260–263), or GitHub Pages. This agrees with the brief's rule to test at `http://localhost`.
- A video counts as watched "when most of it (80%) was really played here (skipping ahead does not count…)", or when the learner presses "Mark as watched" (line 131).
- "A video that cannot play here (its owner allows YouTube only, or it was removed): the player says so, with **Open on YouTube** and **Skip to next**… If its owner allows YouTube only, the list then marks it 'plays on YouTube only' on this device." (line 130).
- Links were verified by being "seen exactly in a search result or a creator's own GitHub page in October 2026"; unconfirmed ones carry a chip and a "Search YouTube" button (lines 373–377). The video path was built on 17 November 2026 and reviewed by a second reviewer (line 137).
- **The README describes no oEmbed check, and none exists in the code** (V: the string `oembed` occurs 0 times in `assets/js/*.js` and `scripts/*.js`). The brief's oEmbed rule is new work for our plan.

### 7.2 What the code does (V: assets/js/core.js lines 495–572; assets/js/watch.js lines 34–45, 655–680, 846–874)

- **Load on tap (facade).** `playerHTML(r)` renders a `<button class="player-facade" data-action="play" aria-label="Play: <title>">` showing the thumbnail `https://i.ytimg.com/vi/<id>/hqdefault.jpg`; the player is created only when it is pressed. This is the brief's "load a player only when I tap it". Note that the thumbnail itself is a request to a Google host before any tap; a site that wants no third-party request before the tap must draw its own placeholder.
- **The iframe.**

```js
// assets/js/core.js, lines 528–534 (plainPlayer)
var f = document.createElement('iframe');
f.src = src;
f.title = r.title;
f.loading = 'lazy';
f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
f.referrerPolicy = 'strict-origin-when-cross-origin';
f.allowFullscreen = true;
```

  The source is `https://www.youtube-nocookie.com/embed/<id>?rel=0&autoplay=1` (plus `&start=<s>`); a playlist is `…/embed/videoseries?list=<listId>`. The referrer policy is the one the brief requires; it is set in two places (core.js line 533, watch.js line 874).
- **The tracked player.** `ensureYT(ms)` loads `https://www.youtube.com/iframe_api` once, with a 20-second limit, and falls back to the plain iframe if the script is blocked or slow. Then `new YT.Player(holder, { host: 'https://www.youtube-nocookie.com', videoId, playerVars: { autoplay, rel: 0, playsinline: 1, start, end } })`. `end` is how Fast track plays only a part (`vars.end = Math.floor(hooks.end)`, core.js line 668).
- **Errors.** `var CANT = { 2: 1, 5: 1, 100: 1, 101: 1, 150: 1 }` (watch.js line 44, commented "YouTube's errors for a video that cannot play here"). On 101 or 150 the video is remembered on this device as "plays on YouTube only". The card offers "Open on YouTube ↗" and "Skip to next". **Error 153, which the brief names, is not in this list**, so AI Marg's error card does not appear for it. (What YouTube means by each code — 2 a bad id, 5 a player error, 100 removed or private, 101 and 150 embedding not allowed — is from memory: U.)
- **Opened as a file.** When `location.protocol === 'file:'`, Watch mode shows: 'Opened as a file: YouTube may refuse to play videos here. Use "Open on YouTube", or publish the site on GitHub Pages (see README).' (watch.js line 320).
- **Honest progress.** Only seconds really played are counted (Watch mode samples every 2 s and saves every 10 s, watch.js lines 36–37); 80% of the video, or of the cut part, marks it watched (`MOST = 0.8`, core.js line 573).
- **A link out with the start time.** Fast track's "Open on YouTube" link is `https://www.youtube.com/watch?v=<id>&t=<from>s` (fast.js line 642).
- **Metadata shown beside a Fast track video:** title, maker, a language chip and "watch m:ss to m:ss" (fast.js line 640). This is the brief's "show the title, maker, language and length".

### 7.3 What the check scripts do (V)

- `node scripts/check-data.js` (394 lines; also `npm run build` and `npm run lint`): loads `data/*.js` as the browser does and checks ids, fields, links' shape, languages, the Watch path's format, and that the text of Fast track, Play, Watch and the reminders has no Devanagari (its error message says "plain English only"). For videos it checks: an id is 11 characters of `[A-Za-z0-9_-]`; no id twice in the path; `also` ids were played earlier; lengths are whole seconds; a Fast track part has `0 <= from < to <= secs`; `lang` is one of the four values. **No network.**
- `node scripts/check-fast.js`: runs every Fast track program in Pyodide and compares with the saved outputs.
- `node scripts/check-play.js`, `node scripts/check-play-sync.js`: the rules and the saving of Play mode. `check-play.js` "runs itself twice, with TZ=UTC and TZ=Asia/Kolkata, because XP is dated by the learner's local day" (its header, lines 5–6). Any date logic in our site (a streak, "last opened") deserves the same two-time-zone test.
- There is no continuous-integration workflow in the clone (no `.github/workflows`).

### 7.4 What our plan should reuse, and what it must add

Reuse: the facade button; `youtube-nocookie.com` with `referrerpolicy="strict-origin-when-cross-origin"`; `playsinline`; `start` and `end` for cut times; the "Open on YouTube" link that carries `&t=`; the "this video cannot play here" card with a way forward; the `file:` warning; a data check that every id is 11 characters, used once, with whole-second lengths and a valid `from`/`to`; video data kept as data (`{ id, title, by, lang, secs, from, to }`), not in page text.

Add (AI Marg has none of these): an oEmbed check script that fetches each id's title and fails when it is missing or different (the brief's rule), run by the builder where YouTube can be reached; handling of error 153; a stored "last checked" date per video; a size rule of at least 200 × 200 px in 16:9.

---

## 8. Other things in AI Marg that matter for the plan

### 8.1 Read aloud (V: assets/js/speak.js, 723 lines; assets/js/server-config.js)

- On GitHub Pages only the device's own voices are used: `window.AIM_SERVER = null` in `server-config.js`; the Gemini voice path (`/api/tts`) needs the optional `server.js`.
- Voice choice by score: for Hindi, a voice whose language is `hi-IN` scores 100, any other `hi…` 80; names containing natural, neural, online, enhanced or premium get +20, "google" +10 (speak.js `score()`). When no Hindi voice exists, the utterance still gets `lang = 'hi-IN'`.
- Text is cut into pieces at `. ! ? ; : ।` (the Hindi full stop is already in the list) and at most 180 characters (speak.js lines 200–210); a timer moves on to the next piece when a piece never reports its end (`4000 + length × 120 / rate` ms, line 440); speech stops on `hashchange` and `pagehide`; the voice list is re-read on `voiceschanged`.
- Symbols are turned into words before speaking (`tidy()`, speak.js lines 148–158): `×` → "times", `÷` → "divided by", a leading `−` → "minus", `≈` → "about", `≤` → "at most", `≥` → "at least", `≠` → "is not", `²` → "squared", `³` → "cubed", arrows → "then". **These are English words.** A Hindi maths site needs its own table (गुणा, भाग, ऋण, लगभग and so on), and more symbols: Σ, √, ∂, fractions, powers, subscripts. This is real design work for the plan, not something to copy.
- Never read aloud (speak.js lines 218–219): `button, input, select, textarea, nav, svg, pre, script, style, noscript, iframe, canvas, video, audio, .visually-hidden, .tts-skip, [aria-hidden="true"], [hidden]` and the site's own header, tabs, footer and progress bars. So anything drawn in a canvas or an SVG is silent, and so is `.visually-hidden` text; a picture needs a sentence of its own in the visible page text. `.tts-skip` is a ready-made opt-out class.
- The message when the device has no voice is worth reusing in Hindi: 'This browser has no reading voice. On an Android phone, install or update "Speech Services by Google". On a computer, try Chrome or Edge.'
- A comment in speak.js (lines 86–88) records a real constraint: iPhones only speak right after a tap, so reading must start inside the tap handler.

### 8.2 "Hinglish" switch (V: assets/js/hinglish.js, 465 lines)

It rewrites the English page into Roman-script Hinglish with about 115 phrase rules (for example "for example" → "jaise ki") and, on a server, a Gemini rewrite. It produces no Devanagari, and a comment (lines 228–229) explains why: mixing scripts inside a sentence makes browser speech switch voices mid-sentence. Nothing here is reusable for a site written in Devanagari, but the warning carries over. A possible rule for our site (a suggestion, not something AI Marg does): keep each spoken sentence in one script where possible, and give the read-aloud code a Hindi way to say an English term or a symbol instead of handing a Latin-script word to the Hindi voice. How Hindi voices pronounce Latin-script words on real phones is U and needs a device test.

### 8.3 Smaller reusable ideas

- A pre-paint inline script that sets `data-theme` from saved preferences, so there is no flash of the wrong theme (index.html).
- A skip link, `aria-current="page"` on the active nav link, `.visually-hidden`, and a route change that moves focus to the page heading.
- Progress under one versioned key (`aimarg.progress.v1`); lab ticks stored as times; when two tabs or devices meet, a tick from either side is kept (core.js lines 302–305).
- Fast track's lesson rhythm for a video (README line 43): "a question first, then a short video by an Indian teacher (with two other choices…), then a question about a new case." This fits the brief's two-column video table (a Hindi pick and an animated or English one).

---

## Appendix A. Every video in AI Marg that matches one of our lessons

How this table was made (V: `make_table.js`): each lesson has a title pattern; every one of the 1,345 Watch videos whose title matches is listed, after removing false matches by hand (for example "Support **Vector** Machine", "Confusion **Matrix**", "Column **Transformer**", "Exp**lora**tory"). Titles, seconds, makers, languages and modules are copied from the data by the script, not typed. Rows are sorted by language (hindi, hinglish, indian-english, english), then by length. "B 2.5" in the last column means the id is in the brief's table for lesson 2.5. Fast track entries follow where a Fast track idea matches the lesson; their titles are AI Marg's own wording, not YouTube's.

Totals: 317 table rows; 321 different Watch ids named in the tables and the notes under them; 34 Fast track ids. All 39 brief ids that are in watch.js appear.

Reminder: a match is by title. Nobody watched these for the maths site, and language is the resource's label.

#### 1.1 Functions (maths)

_No matching video in data/watch.js._

No maths-function video in watch.js or Fast track. Programming functions only (useful as the bridge to Python, not for this lesson):
- `dyvxxJSGUsE` 978 s (16:18) — Functions in Python ¦ Python Tutorial - Day #20 — CodeWithHarry (Haris Ali Khan), hinglish, l1-python
- `dME1WAwl8eg` 1042 s (17:22) — Tutorial 15- Importance Of Functions¦Python In Hindi¦Krish Naik — Krish Naik Hindi, hinglish, l1-python
- `OvTH-7ESoRA` 3708 s (1:01:48) — Lecture 6 : Functions & Recursion in Python ¦ Python Full Course — Shradha Khapra (Apna College), hinglish, l1-python

#### 1.2 Straight line and slope

_No matching video in data/watch.js._

No school-level line or slope video. The nearest are the "fit a line y = mx + b to data" videos listed under 5.3.

#### 1.3 Exponents, exponential growth, e, compound interest

_No matching video in data/watch.js._

None in watch.js or Fast track (titles searched for: exponent, exponential growth, compound, Euler, power). The only "exponential" titles are probability distributions (see 4.3).

#### 1.4 Logarithms

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `KzQQCtgzQbw` | 472 (7:52) | What is logarithm? ¦ Math, Statistics for data science, machine learning | codebasics (Dhaval Patel) | indian-english | l1-stats |  |

Adjacent (use logs, do not teach them):
- `1_y4dZKiz48` 593 s (9:53) — Tutorial 11- Log Normal Distribution Explained In Hindi — Krish Naik Hindi, hinglish, l1-stats
- `xtTX69JZ92w` 404 s (6:44) — Log normal distribution ¦ Math, Statistics for data science, machine learning — codebasics (Dhaval Patel), indian-english, l1-stats
- `cTjj3LE8E90` 1933 s (32:13) — Function Transformer ¦ Log Transform ¦ Reciprocal Transform ¦ Square Root Transform — CampusX (Nitish Singh), hinglish, l2-feature-eng

#### 1.5 Sigma notation

_No matching video in data/watch.js._

None. Only a code video on array sums:
- `rtFpq608aEo` 1528 s (25:28) — Lecture 5 - Broadcasting and array summation in Python — Vizuara, indian-english, l3-nn-basics

#### 2.1 Derivative

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `4c12ll5y1QE` | 3817 (1:03:37) | Calculus Full Course in Hindi - Machine Learning by Digital Daru🍺 | Digital Daru | hinglish | l1-linalg-calc | B 2.2 |
| `-siBIGUREjw` | 8748 (2:25:48) | Session on Differential Calculus | CampusX (Nitish Singh) | hinglish | l1-linalg-calc |  |
| `NMCom1iSIkQ` | 1331 (22:11) | Lecture 34 : Basic Concepts of Calculus-IV | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc |  |
| `KEobfSb-_kc` | 1634 (27:14) | Lecture 36: Calculus in Python | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc |  |
| `5cQwVs6UcCE` | 1699 (28:19) | Lecture 32: Basic Concepts of Calculus-II | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc |  |
| `fEP5yqdwArE` | 1877 (31:17) | Lecture 35 : Basic Concepts of Calculus-V | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc |  |
| `1lmZIAN2vb0` | 2214 (36:54) | Lecture 33: Basic Concepts of Calculus-III | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc |  |
| `YTWUicjqul0` | 2445 (40:45) | Lecture 31: Basic Concepts of Calculus-I | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc |  |
| `CfW845LNObM` | 866 (14:26) | The other way to visualize derivatives ¦ Chapter 12, Essence of calculus | 3Blue1Brown (Grant Sanderson) | english | l1-linalg-calc |  |
| `9vKqVkMQHKk` | 1010 (16:50) | The paradox of the derivative ¦ Chapter 2, Essence of calculus | 3Blue1Brown (Grant Sanderson) | english | l1-linalg-calc | B 2.1 |

Adjacent (tangents for functions of several variables):
- `9yeyc472W5Q` 2454 s (40:54) — W10_L2: Tangents for scalar-valued multivariable functions — Prof. Sarang Sane, IIT Madras - B.S. Degree Programme, indian-english, l1-linalg-calc
- `bz1gtPvNIAg` 2168 s (36:08) — W10_L3: Finding the tangent hyper(plane) — Prof. Sarang Sane, IIT Madras - B.S. Degree Programme, indian-english, l1-linalg-calc

#### 2.2 Derivative rules

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `awjXaFR1jOM` | 357 (5:57) | Derivative of Sigmoid Function | CampusX (Nitish Singh) | hinglish | l2-classification |  |
| `4c12ll5y1QE` | 3817 (1:03:37) | Calculus Full Course in Hindi - Machine Learning by Digital Daru🍺 | Digital Daru | hinglish | l1-linalg-calc | B 2.2 |
| `0OHLbVEOq04` | 113 (1:53) | Deep Learning(CS7015): Lec 4.9 Derivative of the activation function | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `S0_qX4VJhMQ` | 1054 (17:34) | Derivative formulas through geometry ¦ Chapter 3, Essence of calculus | 3Blue1Brown (Grant Sanderson) | english | l1-linalg-calc | B 2.2 |

#### 2.3 Chain rule

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `k3B8ZoxTpOk` | 728 (12:08) | Tutorial 5-Chain Rule Of Derivative In Backward Propogation-Krish Naik Hindi | Krish Naik (Krish Naik Hindi channel) | hinglish | l1-linalg-calc | B 2.3 |
| `_rVPkUag1YU` | 1268 (21:08) | Lecture 11 - Understand Chain Rule: The backbone of Neural Networks | Vizuara | indian-english | l3-nn-basics |  |
| `YG15m2VwSjA` | 956 (15:56) | Visualizing the chain rule and product rule ¦ Chapter 4, Essence of calculus | 3Blue1Brown (Grant Sanderson) | english | l1-linalg-calc | B 2.3 |

#### 2.4 Partial derivative and gradient

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `Utvna4t0NmA` | 1496 (24:56) | Lecture 10 - Partial Derivatives and Gradient in Neural Networks | Vizuara | indian-english | l3-nn-basics |  |
| `0H7ca6dFvQ8` | 1764 (29:24) | W10_L1: The direction of steepest ascent/descent | Prof. Sarang Sane, IIT Madras - B.S. Degree Programme | indian-english | l1-linalg-calc |  |
| `MfrAPZRrqxw` | 1891 (31:31) | W9_L1: Multivariable functions : visualization | Prof. Sarang Sane, IIT Madras - B.S. Degree Programme | indian-english | l1-linalg-calc |  |
| `GoJoNFBuCJ8` | 2035 (33:55) | W9_L2: Partial derivatives | Prof. Sarang Sane, IIT Madras - B.S. Degree Programme | indian-english | l1-linalg-calc |  |
| `uhUqybTaGns` | 2310 (38:30) | W9_L3: Directional derivatives | Prof. Sarang Sane, IIT Madras - B.S. Degree Programme | indian-english | l1-linalg-calc |  |
| `2eYER90_4wA` | 2486 (41:26) | W9_L6: Directional derivatives in terms of the gradient | Prof. Sarang Sane, IIT Madras - B.S. Degree Programme | indian-english | l1-linalg-calc |  |

Beyond the lesson (second derivatives):
- `SNAyzb35MAc` 1915 s (31:55) — W11_L1: Higher order partial derivatives and the hessian matrix — Prof. Sarang Sane, IIT Madras - B.S. Degree Programme, indian-english, l1-linalg-calc
- `XJH8RJ5m3OU` 1761 s (29:21) — W11_L2: The hessian matrix & local extrema for f(x,y) — Prof. Sarang Sane, IIT Madras - B.S. Degree Programme, indian-english, l1-linalg-calc

#### 2.5 Gradient descent

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `kGb5SKzKrUk` | 1278 (21:18) | Variants of Gradient Descent -3 | IIT faculty | hindi | l2-regression |  |
| `31r6cSTJO_4` | 2193 (36:33) | Variants of Gradient Descent -1 | IIT faculty | hindi | l2-regression |  |
| `_EWprtYxDPs` | 2306 (38:26) | Variants of Gradient Descent -2 | IIT faculty | hindi | l2-regression |  |
| `PimT5JPHrxY` | 3214 (53:34) | Gradient Descent -2 | IIT faculty | hindi | l2-regression |  |
| `_scscQ4HVTY` | 1330 (22:10) | Mini-Batch Gradient Descent | CampusX (Nitish Singh) | hinglish | l2-regression |  |
| `Aym1Gx2wVK4` | 1722 (28:42) | Hindi Machine Learning Tutorial 4 - Gradient Descent and Cost Function | Codebasics Hindi (Dhaval Patel) | hinglish | l2-regression | B 2.5 |
| `ABrrSwMYWSg` | 2202 (36:42) | Logistic Regression Part 5 ¦ Gradient Descent & Code From Scratch | CampusX (Nitish Singh) | hinglish | l2-classification |  |
| `7z6yXpYk7sw` | 2273 (37:53) | Gradient Descent in Neural Networks ¦ Batch vs Stochastics vs Mini Batch Gradient Descent | CampusX (Nitish Singh) | hinglish | l3-nn-basics |  |
| `V7KBAa_gh4c` | 2975 (49:35) | Stochastic Gradient Descent | CampusX (Nitish Singh) | hinglish | l2-regression |  |
| `Jyo53pAyVAM` | 3889 (1:04:49) | Batch Gradient Descent with Code Demo ¦ Simple Explanation in Hindi | CampusX (Nitish Singh) | hinglish | l2-regression |  |
| `ORyfPJypKuU` | 7076 (1:57:56) | Gradient Descent From Scratch ¦ End to End Gradient Descent ¦ Gradient Descent Animation | CampusX (Nitish Singh) | hinglish | l1-linalg-calc |  |
| `joKs2EJ9Z8w` | 551 (9:11) | Deep Learning(CS7015): Lec 5.1 & Lec 5.2 Recap: Learning Parameters: Guess Work, Gradient Descent | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `pHarJN7Wo0M` | 670 (11:10) | Deep Learning(CS7015): Lec 5.3 Contours Maps | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `Vc-jG_LdOLw` | 852 (14:12) | Deep Learning(CS7015): Lec 5.6 Stochastic And Mini-Batch Gradient Descent | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `RmobQRYxu0g` | 1548 (25:48) | Lecture 44: Steepest Descent method | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc |  |
| `vsWrXfO3wWw` | 1706 (28:26) | Machine Learning Tutorial Python - 4: Gradient Descent and Cost Function | Codebasics (Dhaval Patel) | indian-english | l2-regression |  |
| `N9rKiaiStAI` | 1863 (31:03) | Lecture 22 - Coding Optimizers in Neural Networks: Gradient Descent | Vizuara | indian-english | l3-nn-basics |  |
| `giZD8yzXEZ4` | 1881 (31:21) | Deep Learning(CS7015): Lec 3.4 Learning Parameters: Gradient Descent | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `IU5fuoYBTAM` | 2207 (36:47) | Stochastic Gradient Descent vs Batch Gradient Descent vs Mini Batch Gradient Descent ¦DL Tutorial 14 | codebasics (Dhaval Patel) | indian-english | l3-nn-basics |  |
| `pXGBHV3y8rs` | 2494 (41:34) | Gradient Descent For Neural Network ¦ Deep Learning Tutorial 12 (Tensorflow2.0, Keras & Python) | codebasics (Dhaval Patel) | indian-english | l3-nn-basics |  |
| `vo_fUOk-IKk` | 7524 (2:05:24) | Deep Learning with PyTorch Live Course - Tensors, Gradient Descent & Linear Regression (Part 1 of 6) | Aakash N S (Jovian), published by freeCodeCamp.org | indian-english | l3-pytorch |  |
| `vMh0zPT0tLI` | 653 (10:53) | Stochastic Gradient Descent, Clearly Explained!!! | Josh Starmer (StatQuest) | english | l2-regression |  |
| `IHZwWFHWa-w` | 1233 (20:33) | Gradient descent, how neural networks learn ¦ Deep Learning Chapter 2 | 3Blue1Brown (Grant Sanderson) | english | l1-linalg-calc | B 2.5 |
| `sDv4f4s2SB8` | 1434 (23:54) | Gradient Descent, Step-by-Step | Josh Starmer (StatQuest) | english | l2-regression |  |

Beyond the lesson (momentum, Nesterov, adaptive rates, ridge, optimality proofs):
- `vVS4csXRlcQ` 2305 s (38:25) — SGD with Momentum Explained in Detail with Animations ¦ Optimizers in Deep Learning Part 2 — CampusX (Nitish Singh), hinglish, l3-nn-basics
- `ewN0vFYFJ7A` 1125 s (18:45) — Deep Learning(CS7015): Lec 5.4 Momentum based Gradient Descent — Prof. Mitesh M. Khapra, IIT Madras (NPTEL), indian-english, l3-nn-basics
- `sV9aiEsXanE` 719 s (11:59) — Deep Learning(CS7015): Lec 5.5 Nesterov Accelerated Gradient Descent — Prof. Mitesh M. Khapra, IIT Madras (NPTEL), indian-english, l3-nn-basics
- `FKCV76N9Ys0` 2448 s (40:48) — Deep Learning(CS7015): Lec 5.9 Gradient Descent with Adaptive Learning Rate — Prof. Mitesh M. Khapra, IIT Madras (NPTEL), indian-english, l3-nn-basics
- `Fci_wwMp8G8` 1123 s (18:43) — Ridge Regression Part 3 ¦ Gradient Descent ¦ Regularized Linear Models — CampusX (Nitish Singh), hinglish, l2-regression
- `y_-TH_UHRLg` 1892 s (31:32) — Proof of Second Order Optimality Condition, Gradient Methods — IIT faculty, hindi, l2-regression

Fast track — data/fast/*.js; first number = whole video, `from`–`to` = the part AI Marg plays; titles are AI Marg's own wording:
- `vtOI7NgXMQQ` 575 s (9:35), from 0 to 443 (7:23 played) — Gradient descent: how a model makes its error smaller — Gate Smashers, hinglish — #fast-digits — not in watch.js
- `vsWrXfO3wWw` 1706 s (28:26), from 297 to 660 (6:03 played) — Gradient descent and how it works — codebasics, indian-english — #fast-digits — also in watch.js (l2-regression)
- `IHZwWFHWa-w` 1233 s (20:33), from 181 to 678 (8:17 played) — How neural networks learn: error and small steps — 3Blue1Brown, english — #fast-digits — B 2.5 — also in watch.js (l1-linalg-calc)

#### 2.6 Backpropagation

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `k3B8ZoxTpOk` | 728 (12:08) | Tutorial 5-Chain Rule Of Derivative In Backward Propogation-Krish Naik Hindi | Krish Naik (Krish Naik Hindi channel) | hinglish | l1-linalg-calc | B 2.3 |
| `83E3g9a4Psg` | 753 (12:33) | Tutorial 4-Backward Propogation And Weight Updation Formula In ANN- Krish Naik Hindi | Krish Naik Hindi | hinglish | l3-nn-basics |  |
| `6xO-x8y0YSY` | 2421 (40:21) | Backpropagation Part 3 ¦ The Why ¦ Complete Deep Learning Playlist | CampusX (Nitish Singh) | hinglish | l3-nn-basics |  |
| `BECZ0UB5AR0` | 3258 (54:18) | PyTorch Autograd ¦ Video 3 ¦ CampusX | CampusX (Nitish Singh) | hinglish | l3-pytorch |  |
| `6M1wWQmcUjQ` | 3259 (54:19) | Backpropagation in Deep Learning ¦ Part 1 ¦ The What? | CampusX (Nitish Singh) | hinglish | l3-nn-basics | B 2.6 |
| `ma6hWrU-LaI` | 3596 (59:56) | Backpropagation Part 2 ¦ The How ¦ Complete Deep Learning Playlist | CampusX (Nitish Singh) | hinglish | l3-nn-basics |  |
| `Qdh4NEkQRuo` | 359 (5:59) | Deep Learning(CS7015): Lec 4.8 Backpropagation: Pseudo code | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `PmqHkytaRSU` | 765 (12:45) | Lecture 17 - Backpropagation on the ReLU activation class | Vizuara | indian-english | l3-nn-basics |  |
| `DirgOcmERwA` | 765 (12:45) | Deep Learning(CS7015): Lec 4.7 Backpropagation: Computing Gradients w.r.t. Parameters | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `DSqgn2lAN1M` | 832 (13:52) | Deep Learning(CS7015): Lec 4.4 Backpropagation (Intuition) | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `JSfRBOWp3Es` | 1028 (17:08) | Deep Learning(CS7015): Lec 4.5 Backpropagation: Computing Gradients w.r.t. the Output Units | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `MDVVUY-sftQ` | 1262 (21:02) | Deep Learning(CS7015): Lec 4.6 Backpropagation: Computing Gradients w.r.t. Hidden Units | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `ea7njAlmKcY` | 1330 (22:10) | Lecture 20 - Build the entire backpropagation pipeline for neural networks ¦ No PyTorch, Tensorflow | Vizuara | indian-english | l3-nn-basics |  |
| `UOgFWMLrWcA` | 1379 (22:59) | Lecture 16 - Coding Backpropagation building blocks in Python | Vizuara | indian-english | l3-nn-basics |  |
| `QXAmRT3mvFk` | 1591 (26:31) | Lecrure 18 - Implementing backpropagation on the cross entropy loss function | Vizuara | indian-english | l3-nn-basics |  |
| `LcnJXM-XcTE` | 1688 (28:08) | Lecture 19 - Combined backpropagation on softmax activation and cross entropy loss | Vizuara | indian-english | l3-nn-basics |  |
| `sjbs-usnjIY` | 1708 (28:28) | Lecture 15 - Finding derivatives of inputs in backpropagation and why we need them | Vizuara | indian-english | l3-nn-basics |  |
| `wLLuNyZM8Sw` | 1811 (30:11) | Lecture 13 - Backpropagation through an entire layer of neurons: from scratch | Vizuara | indian-english | l3-nn-basics |  |
| `iE1lccrHfok` | 2041 (34:01) | Lecture 12 - Backpropagation from scratch on a single neuron | Vizuara | indian-english | l3-nn-basics |  |
| `cuveqaYX1bw` | 2368 (39:28) | Lecture 14 - Role of matrices in backpropagation | Vizuara | indian-english | l3-nn-basics |  |
| `tIeHLnjs5U8` | 618 (10:18) | Backpropagation calculus ¦ Deep Learning Chapter 4 | 3Blue1Brown (Grant Sanderson) | english | l3-nn-basics | B 2.6 |
| `Ilg3gGewQ5U` | 767 (12:47) | Backpropagation, intuitively ¦ Deep Learning Chapter 3 | 3Blue1Brown (Grant Sanderson) | english | l3-nn-basics | B 2.6 |
| `q8SA3rM6ckI` | 6924 (1:55:24) | Building makemore Part 4: Becoming a Backprop Ninja | Andrej Karpathy | english | l3-pytorch |  |
| `VMj-3S1tku0` | 8752 (2:25:52) | The spelled-out intro to neural networks and backpropagation: building micrograd | Andrej Karpathy | english | l3-nn-basics |  |

Beyond the lesson (backpropagation inside CNNs and RNNs):
- `RvCCFttGFMY` 2181 s (36:21) — Backpropagation in CNN ¦ Part 1 ¦ Deep Learning — CampusX (Nitish Singh), hinglish, l3-cv
- `OoSDzOodY3Y` 2607 s (43:27) — CNN Backpropagation Part 2 ¦ How Backpropagation works on Convolution, Maxpooling and Flatten Layers — CampusX (Nitish Singh), hinglish, l3-cv
- `pp6LPJuw0Po` 1243 s (20:43) — 03 Backpropagation in CNNs — Prof. Vineeth N Balasubramanian, IIT Hyderabad (NPTEL), indian-english, l3-cv
- `OvCz1acvt-k` 2038 s (33:58) — How Backpropagation works in RNN ¦ Backpropagation Through Time — CampusX (Nitish Singh), hinglish, l3-nlp
- `Xeb6OjnVn8g` 864 s (14:24) — Deep Learning(CS7015): Lec 13.3 Backpropagation through time — Prof. Mitesh M. Khapra, IIT Madras (NPTEL), indian-english, l3-nlp
- `1vB7VjB20cc` 2928 s (48:48) — Day 7-BackPropogration In Recurrent Neural Network And NLP Application¦Krish Naik — Krish Naik, indian-english, l3-nlp

#### 2.7 Integral

_No matching video in data/watch.js._

No integral lesson in watch.js or Fast track. Adjacent (area under the normal curve; density to cumulative):
- `JeX5omyI6Aw` 1250 s (20:50) — Normal Distribution ¦ Normal Distribution Table & Area Under Curve ¦ Examples — Dr. Gajendra Purohit (MathsCare), hinglish, l1-stats
- `PJ5tTEiBthI` 1195 s (19:55) — Normal Distribution ¦ Normal Distribution Table & Area Under Curve ¦ Examples Part-II — Dr. Gajendra Purohit (MathsCare), hinglish, l1-stats
- `l0ecMiNUZu8` 1282 s (21:22) — Random Variable, Probability Density Function, Cumulative Distribution Function — Dr. Gajendra Purohit (MathsCare), hinglish, l1-stats
- `IAu27ADpbqw` 1859 s (30:59) — Tutorial 16-Probability Density,Probability Mass & Cumulative Density Function Staitistics In Hindi — Krish Naik Hindi, hinglish, l1-stats

#### 3.1 Vectors

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `OPEkYKgCrtg` | 655 (10:55) | Linear Algebra in Hindi ¦¦ Matrices and Vectors in Machine Learning Mathematics | Digital Daru | hinglish | l1-linalg-calc | B 3.1 |
| `mQewAJb8oJ8` | 5518 (1:31:58) | Supercharge Your ML Journey: Mastering Vectors in Linear Algebra - Part 1 | CampusX (Nitish Singh) | hinglish | l1-linalg-calc |  |
| `1So2VV9Tm_A` | 1990 (33:10) | W1_L1: Vectors | Prof. Sarang Sane, IIT Madras - B.S. Degree Programme | indian-english | l1-linalg-calc |  |
| `fNk_zzaMoSs` | 592 (9:52) | Vectors ¦ Chapter 1, Essence of linear algebra | 3Blue1Brown (Grant Sanderson) | english | l1-linalg-calc | B 3.1 |
| `k7RM-ot2NWY` | 599 (9:59) | Linear combinations, span, and basis vectors ¦ Chapter 2, Essence of linear algebra | 3Blue1Brown (Grant Sanderson) | english | l1-linalg-calc |  |

Adjacent ("word vectors" in NLP code libraries; words as vectors is the application):
- `vyohzuTkty8` 824 s (13:44) — Word vectors in Spacy overview: NLP Tutorial For Beginners - S2 E8 — Codebasics, indian-english, l3-nlp
- `0r2NJdalzDw` 878 s (14:38) — Word vectors in Gensim overview: NLP Tutorial For Beginners - S2 E10 — Codebasics, indian-english, l3-nlp
- `Do8cVbx-HOs` 491 s (8:11) — Text Representation Using Word Embeddings: NLP Tutorial For Beginners - S2 E7 — Codebasics, indian-english, l3-nlp

Fast track (word embeddings: words as vectors) — data/fast/*.js; first number = whole video, `from`–`to` = the part AI Marg plays; titles are AI Marg's own wording:
- `95eQCwQpS4k` 570 s (9:30) — What word embeddings are — Gate Smashers, hinglish — #fast-notes — not in watch.js
- `Do8cVbx-HOs` 491 s (8:11) — Word embeddings for beginners — codebasics, indian-english — #fast-notes — also in watch.js (l3-nlp)
- `lPTcTh5sRug` 215 s (3:35) — How AI turns words into points — BlackBoard AI, english — #fast-notes — not in watch.js

#### 3.2 Dot product and cosine similarity

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `TT8ManlahgE` | 592 (9:52) | Linear Algebra - Machine learning Mathematics in Hindi ¦¦ Angle Between points & Unit Vector | Digital Daru | hinglish | l1-linalg-calc |  |
| `s2k1SnCeBsA` | 781 (13:01) | Linear Algebra - Machine Learning Course in Hindi ¦¦ Dot Product, Matrix Multiplication | Digital Daru | hinglish | l1-linalg-calc | B 3.2, 3.4 |
| `m_CooIRM3UI` | 748 (12:28) | Cosine similarity, cosine distance explained ¦ Math, Statistics for data science, machine learning | codebasics (Dhaval Patel) | indian-english | l1-stats |  |
| `mK_PfqM88OY` | 2421 (40:21) | Lecture 2 - The beauty of numpy and dot product in coding neurons and layers | Vizuara | indian-english | l3-nn-basics |  |
| `LyGKycYT2v0` | 852 (14:12) | Dot products and duality ¦ Chapter 9, Essence of linear algebra | 3Blue1Brown (Grant Sanderson) | english | l1-linalg-calc |  |

Adjacent (the dot product inside attention):
- `r7mAt0iVqwo` 3042 s (50:42) — Scaled Dot Product Attention ¦ Why do we scale Self Attention? — CampusX (Nitish Singh), hinglish, l3-transformers

Fast track — data/fast/*.js; first number = whole video, `from`–`to` = the part AI Marg plays; titles are AI Marg's own wording:
- `L_MMg3xys8o` 251 s (4:11) — Cosine similarity with examples — 5 Minutes Engineering, hinglish — #fast-faq — not in watch.js
- `m_CooIRM3UI` 748 s (12:28), from 0 to 448 (7:28 played) — Cosine similarity: how alike are two documents? — codebasics, indian-english — #fast-faq — also in watch.js (l1-stats)
- `e9U0QAFbfLI` 614 s (10:14) — Cosine similarity, clearly explained — StatQuest with Josh Starmer, english — #fast-faq — B 3.2 — not in watch.js

#### 3.3 Matrices and linear transformations

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `OPEkYKgCrtg` | 655 (10:55) | Linear Algebra in Hindi ¦¦ Matrices and Vectors in Machine Learning Mathematics | Digital Daru | hinglish | l1-linalg-calc | B 3.1 |
| `7IV56bGTJTQ` | 7801 (2:10:01) | Linear Algebra Part 3 ¦ Matrices Intuition | CampusX (Nitish Singh) | hinglish | l1-linalg-calc | B 3.3 |
| `Y8UjSNSMeZ4` | 8794 (2:26:34) | Linear Algebra Part 2 ¦ Matrices | CampusX (Nitish Singh) | hinglish | l1-linalg-calc |  |
| `Scs9rp7SMfQ` | 1458 (24:18) | Lecture 10: Special matrices and Properties | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc |  |
| `wejxX0YYYg4` | 1575 (26:15) | W1_L5: Determinants ¦ part 2 | Prof. Sarang Sane, IIT Madras - B.S. Degree Programme | indian-english | l1-linalg-calc |  |
| `lVX2mih3mcQ` | 1664 (27:44) | W6_L1: Linear transformations, ordered bases & matrices | Prof. Sarang Sane, IIT Madras - B.S. Degree Programme | indian-english | l1-linalg-calc |  |
| `uO3mocPU9Q4` | 1713 (28:33) | W2_L1: Determinants ¦ part 3 | Prof. Sarang Sane, IIT Madras - B.S. Degree Programme | indian-english | l1-linalg-calc |  |
| `A3fxp49I4U8` | 1807 (30:07) | W1_L4: Determinants ¦ part 1 | Prof. Sarang Sane, IIT Madras - B.S. Degree Programme | indian-english | l1-linalg-calc |  |
| `rnIDlZnrCc0` | 1907 (31:47) | W1_L2: Matrices | Prof. Sarang Sane, IIT Madras - B.S. Degree Programme | indian-english | l1-linalg-calc |  |
| `ORWbVJ54hW8` | 2104 (35:04) | W7_L1: Equivalence & similarity of matrices | Prof. Sarang Sane, IIT Madras - B.S. Degree Programme | indian-english | l1-linalg-calc |  |
| `VviJTNbznjE` | 2305 (38:25) | Lecture 02 : Basics of Matrix Algebra | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc |  |
| `rHLEWRxRGiM` | 286 (4:46) | Three-dimensional linear transformations ¦ Chapter 5, Essence of linear algebra | 3Blue1Brown (Grant Sanderson) | english | l1-linalg-calc |  |
| `Ip3X9LOh2dk` | 603 (10:03) | The determinant ¦ Chapter 6, Essence of linear algebra | 3Blue1Brown (Grant Sanderson) | english | l1-linalg-calc |  |
| `kYB8IZa5AuE` | 659 (10:59) | Linear transformations and matrices ¦ Chapter 3, Essence of linear algebra | 3Blue1Brown (Grant Sanderson) | english | l1-linalg-calc | B 3.3 |

#### 3.4 Matrix multiplication

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `s2k1SnCeBsA` | 781 (13:01) | Linear Algebra - Machine Learning Course in Hindi ¦¦ Dot Product, Matrix Multiplication | Digital Daru | hinglish | l1-linalg-calc | B 3.2, 3.4 |
| `Y8UjSNSMeZ4` | 8794 (2:26:34) | Linear Algebra Part 2 ¦ Matrices | CampusX (Nitish Singh) | hinglish | l1-linalg-calc |  |
| `XkY2DOUCWMU` | 604 (10:04) | Matrix multiplication as composition ¦ Chapter 4, Essence of linear algebra | 3Blue1Brown (Grant Sanderson) | english | l1-linalg-calc | B 3.4 |

#### 3.5 A neural network layer and counting parameters

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `H0_3SJh4Rqs` | 804 (13:24) | MLP Notation | CampusX (Nitish Singh) | hinglish | l3-nn-basics | B 3.5 |
| `7MuiScUkboE` | 931 (15:31) | Forward Propagation ¦ How a neural network predicts output? | CampusX (Nitish Singh) | hinglish | l3-nn-basics |  |
| `FKJeFvDgyTA` | 1376 (22:56) | Tutorial 2 -What Is Perceptron Single Layered Neural Network- Krish Naik Hindi | Krish Naik Hindi | hinglish | l3-nn-basics |  |
| `qw7wFGgNCSU` | 2266 (37:46) | Multi Layer Perceptron ¦ MLP Intuition | CampusX (Nitish Singh) | hinglish | l3-nn-basics |  |
| `X7iIKPoZ0Sw` | 2314 (38:34) | What is a Perceptron? Perceptron Vs Neuron ¦ Perceptron Geometric Intuition | CampusX (Nitish Singh) | hinglish | l3-nn-basics |  |
| `sb0uglcqO2Y` | 410 (6:50) | 75 - Image Segmentation using U-Net - Part 3 (What are trainable parameters?) | DigitalSreeni (Dr. Sreenivas Bhattiprolu) | indian-english | l3-cv |  |
| `4gm4sXPndUY` | 417 (6:57) | Deep Learning(CS7015): Lec 4.2 Learning Paramters of Feedforward Neural Networks (Intuition) | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `LxXGgf5zWXA` | 421 (7:01) | L23: Pre-training & parameters ¦ transformer architecture & scale | IIT Madras | indian-english | l4-llm-internals |  |
| `ER2It2mIagI` | 661 (11:01) | Neural Network Simply Explained ¦ Deep Learning Tutorial 4 (Tensorflow2.0, Keras & Python) | codebasics (Dhaval Patel) | indian-english | l3-nn-basics |  |
| `NxwM_eI0Qvk` | 788 (13:08) | Lecture 3 - Coding multiple neural network layers and stacking them together | Vizuara | indian-english | l3-nn-basics |  |
| `r1cUcSgGbAI` | 873 (14:33) | Lecture 7 - Coding one neural network forward pass in Python (no loss) | Vizuara | indian-english | l3-nn-basics |  |
| `VhRtaziEWd4` | 1009 (16:49) | What is a neuron? ¦ Deep Learning Tutorial 3 (Tensorflow Tutorial, Keras & Python) | codebasics (Dhaval Patel) | indian-english | l3-nn-basics |  |
| `AASR9rOzhhA` | 1126 (18:46) | Deep Learning(CS7015): Lec 4.1 Feedforward Neural Networks (a.k.a multilayered network of neurons) | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `qFMpq46hEjE` | 1524 (25:24) | Lecture 4 - Implementing the Dense Layer Class in Python | Vizuara | indian-english | l3-nn-basics |  |
| `nlQ34O8mfws` | 1578 (26:18) | L16: Generative pre-trained transformer ¦ decoder only architecture & parameter analysis | IIT Madras | indian-english | l4-llm-internals |  |
| `zrKpz9-AZ_E` | 1717 (28:37) | Lecture 1 - Neural Network from Scratch: Coding Neurons and Layers | Vizuara | indian-english | l3-nn-basics |  |
| `mK_PfqM88OY` | 2421 (40:21) | Lecture 2 - The beauty of numpy and dot product in coding neurons and layers | Vizuara | indian-english | l3-nn-basics |  |
| `G3-JgHckzjw` | 3693 (1:01:33) | Coding the 124 million parameter GPT-2 model | Vizuara | indian-english | l4-llm-internals |  |
| `aircAruvnKk` | 1120 (18:40) | But what is a neural network? ¦ Deep learning chapter 1 | 3Blue1Brown (Grant Sanderson) | english | l3-nn-basics | B 3.5 |

Fast track — data/fast/*.js; first number = whole video, `from`–`to` = the part AI Marg plays; titles are AI Marg's own wording:
- `EYeF2e2IKEo` 680 s (11:20) — Introduction to neural networks with an example — Gate Smashers, hinglish — #fast-digits — not in watch.js
- `ER2It2mIagI` 661 s (11:01) — Neural network simply explained — codebasics, indian-english — #fast-digits — also in watch.js (l3-nn-basics)
- `aircAruvnKk` 1120 s (18:40), from 162 to 694 (8:52 played) — What is a neural network? Reading a handwritten digit — 3Blue1Brown, english — #fast-digits — B 3.5 — also in watch.js (l3-nn-basics)

#### 3.6 Eigenvectors (and PCA, their main use)

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `4q28ywG0RZM` | 1110 (18:30) | Eigen Values and Eigen Vectors in Machine Learning ¦¦ Dimensionality Reduction in Hindi 2021 | Digital Daru | hinglish | l1-linalg-calc | B 3.6 |
| `iRbsBi5W0-c` | 2034 (33:54) | Principle Component Analysis (PCA) ¦ Part 1 ¦ Geometric Intuition | CampusX (Nitish Singh) | hinglish | l2-unsupervised |  |
| `tofVCUDrg4M` | 2606 (43:26) | Principle Component Analysis(PCA) ¦ Part 3 ¦ Code Example and Visualization | CampusX (Nitish Singh) | hinglish | l2-unsupervised |  |
| `tXXnxjj2wM4` | 3377 (56:17) | Principle Component Analysis (PCA) ¦ Part 2 ¦ Problem Formulation and Step by Step Solution | CampusX (Nitish Singh) | hinglish | l2-unsupervised |  |
| `5HDkRG5gQHM` | 6043 (1:40:43) | Session on Eigen Vectors and Eigen Values ¦ Week 29 ¦ DSMP | CampusX (Nitish Singh) | hinglish | l1-linalg-calc |  |
| `QdBy02ExhGI` | 750 (12:30) | Principle Component Analysis (PCA) using sklearn and python | Krish Naik | indian-english | l2-unsupervised |  |
| `OFyyWcw2cyM` | 1146 (19:06) | Dimensional Reduction¦ Principal Component Analysis | Krish Naik | indian-english | l2-unsupervised |  |
| `8klqIM9UvAc` | 1449 (24:09) | Machine Learning Tutorial Python - 19: Principal Component Analysis (PCA) with Python Code | Codebasics (Dhaval Patel) | indian-english | l2-unsupervised |  |
| `x9pNERc7Tac` | 1679 (27:59) | Lecture 11: Spectral Decomposition | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc |  |
| `vsb_Y4rNBCc` | 1972 (32:52) | Lecture 09: Eigenvalues and Eigenvectors | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc |  |
| `H99JRtDDnvk` | 5311 (1:28:31) | PCA Indepth Geometric And Mathematical InDepth Intuition ML Algorithms | Krish Naik | indian-english | l2-unsupervised |  |
| `HMOI_lkzW08` | 365 (6:05) | StatQuest: PCA main ideas in only 5 minutes!!! | Josh Starmer (StatQuest) | english | l2-unsupervised |  |
| `oRvgq966yZg` | 500 (8:20) | StatQuest: PCA - Practical Tips | Josh Starmer (StatQuest) | english | l2-unsupervised |  |
| `Lsue2gEM9D0` | 697 (11:37) | StatQuest: PCA in Python | Josh Starmer (StatQuest) | english | l2-unsupervised |  |
| `PFDu9oVAE-g` | 1036 (17:16) | Eigenvectors and eigenvalues ¦ Chapter 14, Essence of linear algebra | 3Blue1Brown (Grant Sanderson) | english | l1-linalg-calc | B 3.6 |
| `FgakZw6K1QQ` | 1318 (21:58) | StatQuest: Principal Component Analysis (PCA), Step-by-Step | Josh Starmer (StatQuest) | english | l2-unsupervised |  |

#### 3.7 SVD, low rank, LoRA

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `SrYXAd4nMvQ` | 1614 (26:54) | Finetuning LLM- LoRA And QLoRA Techniques- Krish Naik Hindi | Krish Naik Hindi | hinglish | l4-finetuning | B 7.2 |
| `05L1tSvzWHs` | 101 (1:41) | Deep Learning(CS7015): Lec 10.3 (Part-2) SVD for learning word representations (Contd.) | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nlp |  |
| `MBcnPueElDU` | 256 (4:16) | Deep Learning(CS7015): Lec 10.10 Relation between SVD and Word2Vec | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nlp |  |
| `SSpSk1Io52w` | 881 (14:41) | Deep Learning(CS7015): Lec 10.3 SVD for learning word representations | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nlp |  |
| `IZXNgu4dW70` | 1081 (18:01) | Fine-tune Gemma models With Custom Data in Keras using LoRA | Krish Naik | indian-english | l4-finetuning |  |
| `l5a_uKnbEr4` | 1364 (22:44) | Part 2-LoRA,QLoRA Indepth Mathematical Intuition- Finetuning LLM Models | Krish Naik | indian-english | l4-finetuning |  |
| `Vg3dS-NLUT4` | 1605 (26:45) | Steps By Step Tutorial To Fine Tune LLAMA 2 With Custom Dataset Using LoRA And QLoRA Techniques | Krish Naik | indian-english | l4-finetuning |  |
| `igG1egOAsRM` | 1805 (30:05) | Lecture12: Singular Value Decomposition | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc |  |
| `MXbkQ0CkYS4` | 1833 (30:33) | Lecture 13: SVD : Properties and Applications | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc |  |
| `eNQioelqxHo` | 1863 (31:03) | Lecture 14: Low Rank Approximations | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc | B 3.7 |
| `zHTe9ehehX8` | 1890 (31:30) | Lecture 15: Python Implementation of SVD and Low - rank Approximation | IIT Roorkee (NPTEL): Prof. Sanjeev Kumar and Prof. S. K. Gupta | indian-english | l1-linalg-calc |  |
| `6S59Y0ckTm4` | 1975 (32:55) | Part 1-Road To Learn Finetuning LLM With Custom Data-Quantization,LoRA,QLoRA Indepth Intuition | Krish Naik | indian-english | l4-finetuning |  |
| `SHY034_kMs0` | 3791 (1:03:11) | LLMs ¦ Parameter Efficient Fine-Tuning (PEFT) ¦ Lec 14.1 | IIT Delhi | indian-english | l4-finetuning |  |

#### 4.1 Probability basics

_No matching video in data/watch.js._

No coin-and-dice level video by title in watch.js or Fast track. For this topic the path points to two courses on other sites (step kind "x": no video ids, cannot be embedded): "Introduction to Probability & Statistics (in Hindi)", Prof. Abhay Gopal Bhatt, Indian Statistical Institute Delhi (NPTEL/SWAYAM), https://onlinecourses.nptel.ac.in/noc25_ma123/preview ; and Khan Academy "Statistics and Probability", https://www.khanacademy.org/math/statistics-probability .

#### 4.2 Conditional probability and Bayes

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `ZDzO0AXkP44` | 324 (5:24) | Naive Bayes Variants : Gaussian Naive Bayes Explained in Hindi | 5 Minutes Engineering | hinglish | l2-classification |  |
| `ZxbF0qDe-pw` | 444 (7:24) | Naive Bayes Variants : Bernoulli Naive Bayes l Bernoulli Distribution Explained in Hindi | 5 Minutes Engineering | hinglish | l2-classification |  |
| `8vv9julkQEA` | 522 (8:42) | Naive Bayes Variants : Multinomial Naive Bayes l Multinomial Distribution Explained in Hindi | 5 Minutes Engineering | hinglish | l2-classification |  |
| `9sbYn15Y7MI` | 587 (9:47) | Naive Bayes Classifier Algorithm Explained with Solved Numerical in Hindi ¦ Machine Learning Course | 5 Minutes Engineering | hinglish | l2-classification |  |
| `mzPHmNm_NrM` | 648 (10:48) | Naive Bayes Classifier ll Data Mining And Warehousing Explained with Solved Example in Hindi | 5 Minutes Engineering | hinglish | l2-classification |  |
| `C8DLKwVRQeE` | 975 (16:15) | Joint Probability Distribution , Joint PMF, Marginal PMF, Statistical Independence | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `L0zWnBrjhng` | 1245 (20:45) | Joint Probability Distribution , Joint PMF, Marginal PMF, Bivariate RV | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `nHIUYwN-5rM` | 688 (11:28) | Machine Learning Tutorial Python - 15: Naive Bayes Classifier Algorithm Part 2 | Codebasics (Dhaval Patel) | indian-english | l2-classification |  |
| `temQ8mHpe3k` | 790 (13:10) | Tutorial 49- How To Apply Naive Bayes' Classifier On Text Data (NLP)- Machine Learning | Krish Naik | indian-english | l2-classification |  |
| `PPeaRc-r1OI` | 818 (13:38) | Machine Learning Tutorial Python - 14: Naive Bayes Classifier Algorithm Part 1 | Codebasics (Dhaval Patel) | indian-english | l2-classification |  |
| `jS1CKhALUBQ` | 955 (15:55) | Tutorial 48- Naive Bayes' Classifier Indepth Intuition- Machine Learning | Krish Naik | indian-english | l2-classification |  |
| `H3EjCKtlVog` | 566 (9:26) | Gaussian Naive Bayes, Clearly Explained!!! | Josh Starmer (StatQuest) | english | l2-classification |  |
| `HZGCoVF3YvM` | 911 (15:11) | Bayes theorem, the geometry of changing beliefs | 3Blue1Brown (Grant Sanderson) | english | l1-stats | B 4.2 |
| `O2L2Uv9pdDA` | 912 (15:12) | Naive Bayes, Clearly Explained!!! | Josh Starmer (StatQuest) | english | l2-classification |  |

Only `HZGCoVF3YvM` teaches Bayes' theorem itself; the Naive Bayes rows are the classifier built on it; the "joint probability" rows are a formal university treatment.

Fast track (n-gram models: the chance of the next word given the words before it, which is conditional probability in use) — data/fast/*.js; first number = whole video, `from`–`to` = the part AI Marg plays; titles are AI Marg's own wording:
- `_kuthWjN2DI` 521 s (8:41) — N-gram language models — Gate Smashers, hinglish — #fast-names — not in watch.js
- `Vc2C1NZkH0E` 1013 s (16:53), from 28 to 427 (6:39 played) — N-gram language model: the idea and the maths — Learn With Yash Agrawal, indian-english — #fast-names — not in watch.js
- `5263Xqr1YCc` 660 s (11:00) — N-gram model: one, two or three words in a row — Perfect Computer Engineer, hindi — #fast-names — not in watch.js

#### 4.3 Distributions and expected value

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `v6M1-ljpSg4` | 460 (7:40) | Poisson Distribution ¦ Fitting of Poisson Distribution ¦ Example | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `V3iEsLPAD68` | 480 (8:00) | Statistics And Probability ¦ Overview Of Random Variable & Probability Distribution | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats | B 4.3 |
| `zfTMpoFKNEg` | 491 (8:11) | Tutorial 12- Power Law Distribution Explained In Hindi | Krish Naik Hindi | hinglish | l1-stats |  |
| `SF2dLUB6t28` | 528 (8:48) | Tutorial 13- Pareto Distribution Stats Explained In Hindi | Krish Naik Hindi | hinglish | l1-stats |  |
| `z5gongqrMv8` | 581 (9:41) | Exponential Distribution ¦ Mean & Variance ¦ Moment Generating Function | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `1_y4dZKiz48` | 593 (9:53) | Tutorial 11- Log Normal Distribution Explained In Hindi | Krish Naik Hindi | hinglish | l1-stats |  |
| `onFv73Btdno` | 634 (10:34) | Poisson Distribution ¦ Proof Binomial Tends to Poisson Distribution | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `raySzcgcBFk` | 643 (10:43) | Poisson Distribution ¦ Poisson Distribution Examples with Solutions | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `mYFygtQrDxc` | 648 (10:48) | Uniform Distribution ¦ Rectangular Distribution ¦ Mean & Variance ¦ Moment Generating Function | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `H2Ji-Q4MfqU` | 768 (12:48) | Mathematical Expectation, Variance Of Continuous & Discrete Random Variable | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `pkpe4aMGRg8` | 781 (13:01) | Poisson Distribution ¦ Mean & Variance ¦ Moment Generating Function | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `Nhw5qGKZm5o` | 845 (14:05) | Binomial Distribution ¦ Fitting of Binomial Distribution ¦ Examples | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `gT26Y_VJmOM` | 994 (16:34) | Binomial Distribution ¦ Mean & Variance ¦ Moment Generating Function | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `7MJ3b_J_ZCE` | 1118 (18:38) | Random Variable, Probability Mass Function, Distribution Function | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `l0ecMiNUZu8` | 1282 (21:22) | Random Variable, Probability Density Function, Cumulative Distribution Function | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `IAu27ADpbqw` | 1859 (30:59) | Tutorial 16-Probability Density,Probability Mass & Cumulative Density Function Staitistics In Hindi | Krish Naik Hindi | hinglish | l1-stats |  |
| `xtTX69JZ92w` | 404 (6:44) | Log normal distribution ¦ Math, Statistics for data science, machine learning | codebasics (Dhaval Patel) | indian-english | l1-stats |  |

#### 5.1 Mean, variance and standard deviation

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `OES4fdLEHkw` | 727 (12:07) | Tutorial 6-Percentiles And Quartiles In Hindi | Krish Naik Hindi | hinglish | l1-stats |  |
| `X48cZ6DGaSw` | 835 (13:55) | Tutorial 4- Measure Of Central Tendency- Mean, Median And Mode In Hindi | Krish Naik Hindi | hinglish | l1-stats | B 5.1 |
| `l_YszNIJfFA` | 1020 (17:00) | Tutorial 5-Measure Of Dispersion- Variance And Standard Deviation In Hindi | Krish Naik Hindi | hinglish | l1-stats | B 5.1 |
| `yCDevFTNbC0` | 496 (8:16) | What is Standard Deviation and Mean Absolute Deviation ¦ Math, Statistics for data science, ML | codebasics (Dhaval Patel) | indian-english | l1-stats |  |
| `t4LOv9h-FJM` | 1134 (18:54) | Median, Mean, Mode, Percentile ¦ Math, Statistics for data science, machine learning | codebasics (Dhaval Patel) | indian-english | l1-stats |  |
| `LZzq1zSL1bs` | 19712 (5:28:32) | Complete Statistics For Data Science In 6 hours By Krish Naik | Krish Naik | indian-english | l1-stats |  |

#### 5.2 Normal distribution and central limit theorem

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `layunsQRmYk` | 489 (8:09) | Tutorial 10-Central Limit Theorem¦Statistics In Hindi | Krish Naik Hindi | hinglish | l1-stats | B 5.2 |
| `bcv61eKpYto` | 648 (10:48) | Tutorial 9-Normal Distribution And Its Empirical Formula | Krish Naik Hindi | hinglish | l1-stats | B 5.2 |
| `S8YrED3mf5s` | 720 (12:00) | Normal Distribution ¦ Mean and Variance of Normal Distribution | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `Hdhnq9Oyryc` | 920 (15:20) | Normal Distribution ¦ Moment Generating Function ¦ Mean & Variance By MGF | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `PJ5tTEiBthI` | 1195 (19:55) | Normal Distribution ¦ Normal Distribution Table & Area Under Curve ¦ Examples Part-II | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `JeX5omyI6Aw` | 1250 (20:50) | Normal Distribution ¦ Normal Distribution Table & Area Under Curve ¦ Examples | Dr. Gajendra Purohit (MathsCare) | hinglish | l1-stats |  |
| `okhrFgaUwio` | 1188 (19:48) | Normal Distribution and Z Score ¦ Math, Statistics for data science, machine learning | codebasics (Dhaval Patel) | indian-english | l1-stats |  |
| `rzFX5NWojp0` | 313 (5:13) | The Normal Distribution, Clearly Explained!!! | StatQuest with Josh Starmer | english | l1-stats |  |
| `zeJD6dqJ5lo` | 1875 (31:15) | But what is the Central Limit Theorem? | 3Blue1Brown (Grant Sanderson) | english | l1-stats | B 5.2 |

#### 5.3 Correlation and regression

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `KUrm-F8mXJQ` | 700 (11:40) | Mean Sqaured Error, Mean Absolute Error And RMSE In Hindi- Linear Regression ¦ Krish Naik Hindi | Krish Naik (Krish Naik Hindi channel) | hinglish | l2-metrics-tuning |  |
| `sk2HUh7gpZs` | 740 (12:20) | R sqaured And Adjusted R squared Machine Learning In Hindi¦Krish Naik Hindi | Krish Naik (Krish Naik Hindi channel) | hinglish | l2-metrics-tuning |  |
| `QpgJgiB8u7M` | 787 (13:07) | Hindi Machine Learning Tutorial 3 - Linear Regression Multiple Variables | Codebasics Hindi (Dhaval Patel) | hinglish | l2-regression |  |
| `bZAHcsIw1wQ` | 869 (14:29) | Hindi Machine Learning Tutorial 2 - Linear Regression Single Variable | Codebasics Hindi (Dhaval Patel) | hinglish | l2-regression | B 5.3 |
| `VmZWXzxmNrE` | 961 (16:01) | Multiple Linear Regression ¦ Part 3 ¦ Code From Scratch | CampusX (Nitish Singh) | hinglish | l2-regression |  |
| `EmSNAtcHLm8` | 1058 (17:38) | What are the main Assumptions of Linear Regression? ¦ Top 5 Assumptions of Linear Regression | CampusX (Nitish Singh) | hinglish | l2-regression |  |
| `ashGekqstl8` | 1257 (20:57) | Multiple Linear Regression ¦ Geometric Intuition & Code | CampusX (Nitish Singh) | hinglish | l2-regression |  |
| `bRl2IXIjuqE` | 1410 (23:30) | Linear Regression Practical Implementation In Hindi | Krish Naik (Krish Naik Hindi channel) | hinglish | l2-regression |  |
| `UZPfbG0jNec` | 2016 (33:36) | Simple Linear Regression ¦ Code + Intuition ¦ Simplest Explanation in Hindi | CampusX (Nitish Singh) | hinglish | l2-regression |  |
| `Ti7c-Hz7GSM` | 2636 (43:56) | Regression Metrics ¦ MSE, MAE & RMSE ¦ R2 Score & Adjusted R2 Score | CampusX (Nitish Singh) | hinglish | l2-regression |  |
| `NU37mF5q8VE` | 2891 (48:11) | Multiple Linear Regression ¦ Part 2 ¦ Mathematical Formulation From Scratch | CampusX (Nitish Singh) | hinglish | l2-regression |  |
| `jerPVDaHbEA` | 3140 (52:20) | Simple Linear Regression Algorithm Indepth Maths Intuition With Notes In Hindi | Krish Naik (Krish Naik Hindi channel) | hinglish | l2-regression |  |
| `dXHIDLPKdmA` | 3211 (53:31) | Simple Linear Regression ¦ Mathematical Formulation ¦ Coding from Scratch | CampusX (Nitish Singh) | hinglish | l2-regression |  |
| `J_LnPL3Qg70` | 848 (14:08) | Machine Learning Tutorial Python - 3: Linear Regression Multiple Variables | Codebasics (Dhaval Patel) | indian-english | l2-regression |  |
| `FndwYNcVe0U` | 873 (14:33) | Tutorial 2- Feature Selection-How To Drop Features Using Pearson Correlation | Krish Naik | indian-english | l2-feature-eng |  |
| `8jazNUpO3lQ` | 914 (15:14) | Machine Learning Tutorial Python - 2: Linear Regression Single Variable | Codebasics (Dhaval Patel) | indian-english | l2-regression |  |
| `NAPhUDjgG_s` | 960 (16:00) | Tutorial 28-MultiCollinearity In Linear Regression- Part 2 | Krish Naik | indian-english | l2-regression |  |
| `5rvnlZWzox8` | 1191 (19:51) | Multiple Linear Regression using python and sklearn | Krish Naik | indian-english | l2-regression |  |
| `1-OGRohmH2s` | 1455 (24:15) | Tutorial 26- Linear Regression Indepth Maths Intuition- Data Science | Krish Naik | indian-english | l2-regression |  |
| `PaFPbb66DxQ` | 562 (9:22) | The Main Ideas of Fitting a Line to Data (The Main Ideas of Least Squares and Linear Regression.) | Josh Starmer (StatQuest) | english | l2-regression | B 5.3 |
| `xZ_z8KWkhXE` | 1153 (19:13) | Pearson's Correlation, Clearly Explained!!! | StatQuest with Josh Starmer | english | l1-stats | B 5.3 |
| `7ArmBVF2dCs` | 1647 (27:27) | Linear Regression, Clearly Explained!!! | Josh Starmer (StatQuest) | english | l2-regression |  |

Fast track — data/fast/*.js; first number = whole video, `from`–`to` = the part AI Marg plays; titles are AI Marg's own wording:
- `zUQr6HAAKp4` 661 s (11:01) — Linear regression with real-life examples — Gate Smashers, hinglish — #fast-rent — not in watch.js
- `J_LnPL3Qg70` 848 s (14:08), from 0 to 208 (3:28 played) — A home price as a sum of several things — codebasics, indian-english — #fast-rent — also in watch.js (l2-regression)
- `PaFPbb66DxQ` 562 s (9:22) — How the best line is found — StatQuest with Josh Starmer, english — #fast-rent — B 5.3 — also in watch.js (l2-regression)
- `Ti7c-Hz7GSM` 2636 s (43:56), from 92 to 461 (6:09 played) — Mean absolute error, step by step — CampusX, hinglish — #fast-rent — also in watch.js (l2-regression)
- `Wk8vycBT4qM` 511 s (8:31) — From total error to mean absolute error — Greg Hogg, english — #fast-rent — not in watch.js
- `SH4soR1O7fY` 364 s (6:04) — Scores for a model that guesses numbers — Mahesh Huddar, indian-english — #fast-rent — not in watch.js

#### 5.4 A/B testing, p-values, sampling

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `Vif1U1FLUeQ` | 405 (6:45) | Simple explanation of A/B Testing In Hindi | codebasics Hindi | hinglish | l1-stats | B 5.4 |
| `WHcLmwegpCg` | 644 (10:44) | Tutorial 25 -Variance Ratio Test Hypothesis Testing In Stats- Krish Naik hindi | Krish Naik Hindi | hinglish | l1-stats |  |
| `9dgTSB8uEM4` | 812 (13:32) | Tutorial 18-Hypothesis Testing And Statistical Analysis Using T Test | Krish Naik Hindi | hinglish | l1-stats |  |
| `pZ1d32ar_iY` | 850 (14:10) | Tutorial 14-What Is Hypothesis Testing Explained In Hindi¦Krish Naik | Krish Naik Hindi | hinglish | l1-stats |  |
| `8BxVMGn3c3o` | 923 (15:23) | Tutorial 19- Type 1 And Type 2 Error In Statistics-Krish Naik Hindi | Krish Naik Hindi | hinglish | l1-stats |  |
| `KgkBxLtXDQU` | 954 (15:54) | Tutorial 2- What is Population And Sample And Sampling Techniques In Hindi? | Krish Naik Hindi | hinglish | l1-stats |  |
| `LuEVx8K9i4Y` | 1094 (18:14) | Tutorial 20-Confidence Interval And Margin of Error- Krish Naik Hindi | Krish Naik Hindi | hinglish | l1-stats |  |
| `O47boiErNwI` | 1395 (23:15) | Tutorial 21- Chi Square test simply Explained In Stats- Krish Naik Hindi | Krish Naik Hindi | hinglish | l1-stats |  |
| `7234-lDesHI` | 1536 (25:36) | Tutorial 17-Hypothesis Testing And Statistical Analysis Using Z test | Krish Naik Hindi | hinglish | l1-stats |  |
| `eiIhTbFP0ls` | 349 (5:49) | Simple explanation of A/B Testing | codebasics (Dhaval Patel) | indian-english | l1-stats |  |
| `fb8BSFr0isg` | 836 (13:56) | What is Hypothesis Testing ? Math, Statistics for data science, machine learning | codebasics (Dhaval Patel) | indian-english | l1-stats |  |
| `KEofcJ1tfkI` | 400 (6:40) | StatQuickie: Thresholds for Significance | StatQuest with Josh Starmer | english | l1-stats |  |
| `TqOeMYtOc1w` | 402 (6:42) | Confidence Intervals, Clearly Explained!!! | StatQuest with Josh Starmer | english | l1-stats | B 5.4 |
| `bsZGt-caXO4` | 426 (7:06) | StatQuest: One or Two Tailed P-Values | StatQuest with Josh Starmer | english | l1-stats |  |
| `N4ZQQqyIf6k` | 488 (8:08) | Using Bootstrapping to Calculate p-values!!! | StatQuest with Josh Starmer | english | l1-stats |  |
| `vemZtEM63GY` | 681 (11:21) | p-values: What they are and how to interpret them | StatQuest with Josh Starmer | english | l1-stats |  |
| `JQc3yx0-Q9E` | 1515 (25:15) | How to calculate p-values | StatQuest with Josh Starmer | english | l1-stats |  |

#### 6.1 Softmax (and sigmoid, temperature)

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `Z8noL_0M4tw` | 2301 (38:21) | Softmax Regression ¦¦ Multinomial Logistic Regression ¦¦ Logistic Regression Part 6 | CampusX (Nitish Singh) | hinglish | l2-classification | B 6.1 |
| `ehO0-6i9qD4` | 2444 (40:44) | Logistic Regression Part 3 ¦ Sigmoid Function ¦ 100 Days of ML | CampusX (Nitish Singh) | hinglish | l2-classification |  |
| `7I2JedT-gZA` | 581 (9:41) | L18: Sampling strategies : top-P | IIT Madras | indian-english | l4-llm-internals |  |
| `KamH3uGraoI` | 686 (11:26) | L22: Sampling strategies - top-K generation explained | IIT Madras | indian-english | l4-llm-internals |  |
| `X4RmokyD3U8` | 750 (12:30) | Deep Learning(CS7015): Lec 3.1 Sigmoid Neuron | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `ioe1eeEWU0I` | 810 (13:30) | Deep Learning(CS7015): Lec 10.7 Hierarchical softmax | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nlp |  |
| `EhU32O7DkA4` | 1414 (23:34) | Top-k sampling in Large Language Models | Vizuara | indian-english | l4-llm-internals |  |
| `oG1FPVnY0pI` | 1592 (26:32) | Temperature Scaling in Large Language Models (LLMs) | Vizuara | indian-english | l4-llm-internals |  |
| `hMkRDNzH9vs` | 1610 (26:50) | Deep Learning(CS7015): Lec 4.3 Output functions and Loss functions | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `LcnJXM-XcTE` | 1688 (28:08) | Lecture 19 - Combined backpropagation on softmax activation and cross entropy loss | Vizuara | indian-english | l3-nn-basics |  |

Fast track (the S-shaped curve, and temperature) — data/fast/*.js; first number = whole video, `from`–`to` = the part AI Marg plays; titles are AI Marg's own wording:
- `r8OjlgWpAI0` 601 s (10:01) — Logistic regression with an easy example — Gate Smashers, hinglish — #fast-leads — not in watch.js
- `zM4VZR0px8E` 1159 s (19:19), from 0 to 498 (8:18 played) — Will this person buy insurance? The S-shaped curve — codebasics, indian-english — #fast-leads — also in watch.js (l2-classification)
- `yIYKR4sgzI8` 528 s (8:48) — Logistic regression, the main idea — StatQuest with Josh Starmer, english — #fast-leads — also in watch.js (l2-classification)
- `hqiSmC3-Ktw` 579 s (9:39) — What temperature does in an AI chatbot — Aman Srivastava, hinglish — #fast-names — not in watch.js
- `IWSutLJbURU` 308 s (5:08) — Temperature explained in 5 minutes — KodeKloud, english — #fast-names — not in watch.js
- `30VRxh22twE` 824 s (13:44), from 17 to 458 (7:21 played) — How the model picks a word, temperature and top-k — Logic by Tewatia (Hindi), hindi — #fast-names — not in watch.js

#### 6.2 Entropy

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `IZnno-dKgVQ` | 3509 (58:29) | Decision Trees Geometric Intuition ¦ Entropy ¦ Gini impurity ¦ Information Gain | CampusX (Nitish Singh) | hinglish | l2-trees-ensembles |  |
| `1IQOtJ4NI_0` | 538 (8:58) | Tutorial 37: Entropy In Decision Tree Intuition | Krish Naik | indian-english | l2-trees-ensembles |  |
| `FuTRucXB9rA` | 760 (12:40) | Tutorial 38- Decision Tree Information Gain | Krish Naik | indian-english | l2-trees-ensembles |  |
| `sbvv-uQmwVY` | 2668 (44:28) | Deep Learning(CS7015): Lec 4.10 Information content, Entropy & cross entropy | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |

Adjacent (information gain used to choose features):
- `81JSbXZ26Ls` 1024 s (17:04) — Tutorial 3- Feature Selection-How To Select Features Using Information Gain For Classification In ML — Krish Naik, indian-english, l2-feature-eng
- `i-MF3CXWWEM` 991 s (16:31) — Tutorial 4- Feature Selection-Perform Feature Selection Using Information Gain For Regression In ML — Krish Naik, indian-english, l2-feature-eng

#### 6.3 Cross-entropy and loss functions

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `Aym1Gx2wVK4` | 1722 (28:42) | Hindi Machine Learning Tutorial 4 - Gradient Descent and Cost Function | Codebasics Hindi (Dhaval Patel) | hinglish | l2-regression | B 2.5 |
| `6bXOo0sxY5c` | 1743 (29:03) | Logistic Regression Part 4 ¦ Loss Function ¦ Maximum Likelihood ¦ Binary Cross Entropy | CampusX (Nitish Singh) | hinglish | l2-classification | B 6.3 |
| `2_gCL5RAkHc` | 3553 (59:13) | Perceptron Loss Function ¦ Hinge Loss ¦ Binary Cross Entropy ¦ Sigmoid Function | CampusX (Nitish Singh) | hinglish | l3-nn-basics |  |
| `gb5nm_3jBIo` | 3596 (59:56) | Loss Functions in Deep Learning ¦ Deep Learning ¦ CampusX | CampusX (Nitish Singh) | hinglish | l3-nn-basics |  |
| `E1yyaLRUnLo` | 1477 (24:37) | Loss or Cost Function ¦ Deep Learning Tutorial 11 (Tensorflow Tutorial, Keras & Python) | codebasics (Dhaval Patel) | indian-english | l3-nn-basics |  |
| `QXAmRT3mvFk` | 1591 (26:31) | Lecrure 18 - Implementing backpropagation on the cross entropy loss function | Vizuara | indian-english | l3-nn-basics |  |
| `hMkRDNzH9vs` | 1610 (26:50) | Deep Learning(CS7015): Lec 4.3 Output functions and Loss functions | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `LcnJXM-XcTE` | 1688 (28:08) | Lecture 19 - Combined backpropagation on softmax activation and cross entropy loss | Vizuara | indian-english | l3-nn-basics |  |
| `vsWrXfO3wWw` | 1706 (28:26) | Machine Learning Tutorial Python - 4: Gradient Descent and Cost Function | Codebasics (Dhaval Patel) | indian-english | l2-regression |  |
| `QgfINhYPnH0` | 2643 (44:03) | Lecture 8 - Coding the cross entropy loss in Python (from scratch) | Vizuara | indian-english | l3-nn-basics |  |
| `sbvv-uQmwVY` | 2668 (44:28) | Deep Learning(CS7015): Lec 4.10 Information content, Entropy & cross entropy | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nn-basics |  |
| `7TKCrt--bWI` | 3374 (56:14) | Measuring the LLM loss function | Vizuara | indian-english | l4-llm-internals |  |
| `BfKanl1aSG0` | 623 (10:23) | Logistic Regression Details Pt 2: Maximum Likelihood | Josh Starmer (StatQuest) | english | l2-classification |  |

#### 7.1 Binary and floating point numbers

_No matching video in data/watch.js._

None in watch.js or Fast track (titles searched for: binary number, floating, float32, bits and bytes). The only near topic is 16-bit versus 4-bit numbers inside the quantization videos under 7.2.

#### 7.2 Quantization

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `SrYXAd4nMvQ` | 1614 (26:54) | Finetuning LLM- LoRA And QLoRA Techniques- Krish Naik Hindi | Krish Naik Hindi | hinglish | l4-finetuning | B 7.2 |
| `wN07Wwtp6LE` | 1026 (17:06) | The Era of 1-bit LLMs-All Large Language Models are in 1.58 Bits | Krish Naik | indian-english | l4-finetuning |  |
| `l5a_uKnbEr4` | 1364 (22:44) | Part 2-LoRA,QLoRA Indepth Mathematical Intuition- Finetuning LLM Models | Krish Naik | indian-english | l4-finetuning |  |
| `Vg3dS-NLUT4` | 1605 (26:45) | Steps By Step Tutorial To Fine Tune LLAMA 2 With Custom Dataset Using LoRA And QLoRA Techniques | Krish Naik | indian-english | l4-finetuning |  |
| `6S59Y0ckTm4` | 1975 (32:55) | Part 1-Road To Learn Finetuning LLM With Custom Data-Quantization,LoRA,QLoRA Indepth Intuition | Krish Naik | indian-english | l4-finetuning |  |

#### 7.3 Model memory, GGUF, KV cache, running LLMs locally

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `YcAYmIFtA0o` | 10181 (2:49:41) | Ollama Masterclass 2026: Run Powerful Local LLMs with Ollama (3-Hour Full Course) ¦ CampusX | CampusX (Nitish Singh) | hinglish | l4-llm-apps |  |
| `LxXGgf5zWXA` | 421 (7:01) | L23: Pre-training & parameters ¦ transformer architecture & scale | IIT Madras | indian-english | l4-llm-internals |  |
| `nlQ34O8mfws` | 1578 (26:18) | L16: Generative pre-trained transformer ¦ decoder only architecture & parameter analysis | IIT Madras | indian-english | l4-llm-internals |  |
| `5CJA1Hbutqc` | 1621 (27:01) | 2-Langchain Series-Building Chatbot Using Paid And Open Source LLM's using Langchain And Ollama | Krish Naik | indian-english | l4-llm-apps |  |
| `kx3rETIxo4Q` | 2155 (35:55) | Understand Grouped Query Attention (GQA) ¦ The final frontier before latent attention | Vizuara | indian-english | l4-llm-internals |  |
| `Z6B51Odtn-Y` | 2264 (37:44) | Multi-Query Attention Explained ¦ Dealing with KV Cache Memory Issues Part 1 | Vizuara | indian-english | l4-llm-internals |  |
| `IDwTiS4_bKo` | 3582 (59:42) | Key Value Cache from Scratch: The good side and the bad side | Vizuara | indian-english | l4-llm-internals |  |
| `G3-JgHckzjw` | 3693 (1:01:33) | Coding the 124 million parameter GPT-2 model | Vizuara | indian-english | l4-llm-internals |  |

No video with GGUF or llama.cpp in its title.

#### 8.1 Attention and transformers

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `5ZgGuujZSbs` | 1252 (20:52) | Self Attention Geometric Intuition ¦ How to Visualize Self Attention ¦ CampusX | CampusX (Nitish Singh) | hinglish | l3-transformers |  |
| `o4ZVA0TuDRg` | 1355 (22:35) | Why is Self Attention called "Self"? ¦ Self Attention Vs Luong Attention in Depth Lecture ¦ CampusX | CampusX (Nitish Singh) | hinglish | l3-transformers |  |
| `XnGGmvpDLA0` | 1401 (23:21) | What is Self Attention ¦ Transformers Part 2 ¦ CampusX | CampusX (Nitish Singh) | hinglish | l3-transformers | B 8.1 |
| `smOnJtCevoU` | 2047 (34:07) | Cross Attention in Transformers ¦ 100 Days Of Deep Learning ¦ CampusX | CampusX (Nitish Singh) | hinglish | l3-transformers |  |
| `bX2QwpjsmuA` | 2307 (38:27) | What is Multi-head Attention in Transformers ¦ Multi-head Attention v Self Attention ¦ Deep Learning | CampusX (Nitish Singh) | hinglish | l3-transformers |  |
| `rj5V6q6-XUM` | 2484 (41:24) | Attention Mechanism in 1 video ¦ Seq2Seq Networks ¦ Encoder Decoder Architecture | CampusX (Nitish Singh) | hinglish | l3-nlp |  |
| `FtsMOzlwxws` | 2712 (45:12) | Transformer Inference ¦ How Inference is done in Transformer? ¦ Deep Learning ¦ CampusX | CampusX (Nitish Singh) | hinglish | l3-transformers |  |
| `DI2_hrAulYo` | 2906 (48:26) | Transformer Decoder Architecture ¦ Deep Learning ¦ CampusX | CampusX (Nitish Singh) | hinglish | l3-transformers |  |
| `r7mAt0iVqwo` | 3042 (50:42) | Scaled Dot Product Attention ¦ Why do we scale Self Attention? | CampusX (Nitish Singh) | hinglish | l3-transformers |  |
| `0hZT4_fHfNQ` | 3153 (52:33) | Bahdanau Attention Vs Luong Attention | CampusX (Nitish Singh) | hinglish | l3-nlp |  |
| `Vs87qcdm8l0` | 3298 (54:58) | Transformer Architecture ¦ Part 1 Encoder Architecture ¦ CampusX | CampusX (Nitish Singh) | hinglish | l3-transformers |  |
| `BjRVS2wTtcA` | 3605 (1:00:05) | Introduction to Transformers ¦ Transformers Part 1 | CampusX (Nitish Singh) | hinglish | l3-transformers |  |
| `m6onaKFzF94` | 3654 (1:00:54) | Masked Self Attention ¦ Masked Multi-head Attention in Transformer ¦ Transformer Decoder | CampusX (Nitish Singh) | hinglish | l3-transformers |  |
| `-tCKPl_8Xb8` | 5004 (1:23:24) | Self Attention in Transformers ¦ Deep Learning ¦ Simple Explanation with Code! | CampusX (Nitish Singh) | hinglish | l3-transformers |  |
| `zqbgsiKBSRI` | 158 (2:38) | Deep Learning(CS7015): Lec 15.3 (Part-2) Attention Mechanism (Contd.) | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nlp |  |
| `eFcTbCA0Dqg` | 402 (6:42) | L13: Transformers for language modelling ¦ encoder only decoder only & encoder decoder architectures | IIT Madras | indian-english | l4-llm-internals |  |
| `IYeveGivlCg` | 444 (7:24) | L17: Decoding strategies ¦ deterministic & stochastic approaches in transformers | IIT Madras | indian-english | l4-llm-internals |  |
| `rPZuLvDdsyo` | 608 (10:08) | L14: Causal language modelling ¦ decoder only transformers & autoregressive text generation | IIT Madras | indian-english | l4-llm-internals |  |
| `nlQ34O8mfws` | 1578 (26:18) | L16: Generative pre-trained transformer ¦ decoder only architecture & parameter analysis | IIT Madras | indian-english | l4-llm-internals |  |
| `yInilk6x-OY` | 1658 (27:38) | Deep Learning(CS7015): Lec 15.3 Attention Mechanism | Prof. Mitesh M. Khapra, IIT Madras (NPTEL) | indian-english | l3-nlp |  |
| `cPaBCoNdCtE` | 1939 (32:19) | Lecture 17: Multi Head Attention Part 1 - Basics and Python code | Vizuara | indian-english | l3-transformers |  |
| `dvH6lFGhFrs` | 2706 (45:06) | Coding the entire LLM Transformer Block | Vizuara | indian-english | l4-llm-internals |  |
| `XN7sevVxyUM` | 3085 (51:25) | Lecture 13: Introduction to the Attention Mechanism in Large Language Models (LLMs) | Vizuara | indian-english | l3-transformers |  |
| `h94TQOK7NRA` | 3355 (55:55) | Lecture 16: Causal Self Attention Mechanism ¦ Coded from scratch in Python | Vizuara | indian-english | l3-transformers |  |
| `K5u9eEaoxFg` | 3673 (1:01:13) | Lecture 18: Multi Head Attention Part 2 - Entire mathematics explained | Vizuara | indian-english | l3-transformers |  |
| `UjdRN80c6p8` | 4748 (1:19:08) | Lecture 15: Coding the self attention mechanism with key, query and value matrices | Vizuara | indian-english | l3-transformers |  |
| `eSRhpYLerw4` | 4762 (1:19:22) | Lecture 14: Simplified Attention Mechanism - Coded from scratch in Python ¦ No trainable weights | Vizuara | indian-english | l3-transformers |  |
| `SMZQrJ_L1vo` | 4764 (1:19:24) | Live -Transformers Indepth Architecture Understanding- Attention Is All You Need | Krish Naik | indian-english | l3-transformers |  |
| `PSs6nxngL6k` | 951 (15:51) | Attention for Neural Networks, Clearly Explained!!! | StatQuest with Josh Starmer | english | l3-nlp |  |
| `eMlx5fFNoYc` | 1570 (26:10) | Attention in transformers, step-by-step ¦ Deep Learning Chapter 6 | 3Blue1Brown (Grant Sanderson) | english | l3-transformers | B 8.1 |
| `wjZofJX0v4M` | 1634 (27:14) | Transformers, the tech behind LLMs ¦ Deep Learning Chapter 5 | 3Blue1Brown (Grant Sanderson) | english | l3-transformers |  |
| `RQowiOF_FvQ` | 3991 (1:06:31) | Stanford CS231N ¦ Spring 2025 ¦ Lecture 8: Attention and Transformers | Stanford Online (Fei-Fei Li's group) | english | l3-cv |  |

#### 8.2 A small neural network that learns (training end to end)

| id | secs (m:ss) | title (as in watch.js) | by | language | module | brief? |
|---|---|---|---|---|---|---|
| `CabHrf9eOVs` | 654 (10:54) | Neural Network Training on GPU ¦ Video 8 ¦ CampusX | CampusX (Nitish Singh) | hinglish | l3-pytorch |  |
| `PQCE9ChuIDY` | 803 (13:23) | Implement Neural Network In Python ¦ Deep Learning Tutorial 13 (Tensorflow2.0, Keras & Python) | codebasics (Dhaval Patel) | indian-english | l3-nn-basics |  |
| `sPlBSyJeDqA` | 1174 (19:34) | Lecture 21 - Coding the entire neural network forward backward pass in Python | Vizuara | indian-english | l3-nn-basics |  |
| `QkFUUfLxd4o` | 1235 (20:35) | 20 minutes summary: Building, training and testing neural networks from scratch | Vizuara | indian-english | l3-nn-basics |  |
| `UdvpeR6-IM0` | 1966 (32:46) | Hands on Neural Networks Project: California Housing Dataset | Vizuara | indian-english | l3-nn-basics |  |
| `iqQgED9vV7k` | 2199 (36:39) | Neural Network For Handwritten Digits Classification ¦ Deep Learning Tutorial 7 (Tensorflow2.0) | codebasics (Dhaval Patel) | indian-english | l3-pytorch |  |
| `adEmo0Lqsto` | 2795 (46:35) | Hands on Neural Networks Project: MNIST Fashion Dataset | Vizuara | indian-english | l3-nn-basics |  |
| `CaFMTvAy38Q` | 6113 (1:41:53) | Neural Networks in 100 minutes: Coded from scratch | Vizuara | indian-english | l3-nn-basics |  |
| `LPZh9BOjkQs` | 478 (7:58) | Large Language Models explained briefly | 3Blue1Brown (Grant Sanderson) | english | l1-ai-basics | B 8.2 |
| `TCH_1BHY58I` | 4540 (1:15:40) | Building makemore Part 2: MLP | Andrej Karpathy | english | l3-pytorch |  |
| `kCc8FmEb1nY` | 6980 (1:56:20) | Let's build GPT: from scratch, in code, spelled out. | Andrej Karpathy | english | l4-llm-internals |  |
| `PaCmpygFfXo` | 7065 (1:57:45) | The spelled-out intro to language modeling: building makemore | Andrej Karpathy | english | l3-pytorch |  |
| `VMj-3S1tku0` | 8752 (2:25:52) | The spelled-out intro to neural networks and backpropagation: building micrograd | Andrej Karpathy | english | l3-nn-basics |  |

Fast track — data/fast/*.js; first number = whole video, `from`–`to` = the part AI Marg plays; titles are AI Marg's own wording:
- `3xPT2Pk0Jds` 1720 s (28:40) — Build a handwritten digit reader with a neural network — CampusX, hinglish — #fast-digits — not in watch.js
- `uTBtEx8G3Ds` 2205 s (36:45) — Build an app that reads the digit you draw — Tutorial Horizon, indian-english — #fast-digits — not in watch.js
- `uTSGHBsvplg` 418 s (6:58) — What is a large language model? — codebasics Hindi, hinglish — #fast-names — not in watch.js
- `67_aMPDk2zw` 257 s (4:17) — What is a large language model? (in English) — codebasics, indian-english — #fast-names — not in watch.js
- `LPZh9BOjkQs` 478 s (7:58) — Large language models, briefly and with pictures — 3Blue1Brown, english — #fast-names — B 8.2 — also in watch.js (l1-ai-basics)
- `PaCmpygFfXo` 7065 s (1:57:45) — Build a name maker, letter by letter — Andrej Karpathy, english — #fast-names — also in watch.js (l3-pytorch)
- `Jq3jcvPe15o` 3647 s (1:00:47) — Build your own mini GPT from scratch — Code With Aarohi Hindi, hindi — #fast-names — not in watch.js

---

## Appendix B. Scratch files behind this digest

All in `<scratch>/research/aimarg-work/`:

- `load.js` (loads AI Marg's `data/*.js` in a node `vm`), `dump_watch.js` → `watch_rows.json` (1,345 rows: module, step, kind, resource, list, id, title, seconds, creator, language).
- `brief_ids.js` → `brief_ids.json` (65 mentions from the brief's table); `brief_everywhere.js` (where each id occurs in the clone).
- `fast_scan.js` → `fast_vids.json` (110 Fast track videos with `from`/`to`).
- `kw_scan.js`, `kw2.txt`, `kw3.txt` (keyword scans of all titles); `show.js` (print a module's videos).
- `make_table.js` → `videos_table.md` (Appendix A); `make_short.js` → `shortlist.md` (section 4.5); `make_hindi.js`, `hindi_terms.js` → `hindi_gloss.json`, `hindi_table.md` (section 5).
- `contrast.js` → `contrast.txt` (section 3.1); `labs_all.txt` (titles, summaries and tasks of all 27 labs).
- `dl/fonts.css` (the Google Fonts stylesheet fetched for section 3.2).
