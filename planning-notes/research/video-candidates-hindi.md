# Hindi and Hinglish video candidates for the gaps in the brief's video table

Research data for the planner. Written 2026-12-23 (UTC). YouTube itself could not be opened from this machine, so nothing here was watched, and no oEmbed check was run. Every id below must still pass the brief's oEmbed check, a length check, and a listen by someone who knows Hindi.

## How to read this file

- **Where an id came from.** Only three places: (a) the owner's checked list `watch.js` (with channel and language from `resources.js`); (b) a URL inside a web-search result (`youtube.com/watch?v=ID`); (c) the page of the official 3Blue1Brown playlist "Hindi Audio Translations" as listed in a third-party index on GitHub. No id was built or guessed. A script checked every id in this file against those three sources before writing it.
- **VERIFIED** (by running code or reading a named source): everything in the columns id, title, and "where seen"; channel, language and length for `watch.js` rows; title and length for 3Blue1Brown rows.
- **UNVERIFIED**: channel and length of search-only rows (search results show a title and a URL, nothing else); the spoken language, when it rests on the title only; whether any search-only video still exists or allows embedding.
- **Confidence**: high = in the owner's checked list and the title matches the need. medium = title states the topic and Hindi clearly, or the source is the official playlist. low = level, length, channel or language is uncertain.
- Length is in minutes. A dash means the search result did not show it.
- "Why it fits" is a judgment from the title and, where it says so, from the search tool's own summary of the results. Nobody watched any video.
- The JSON file holds the same rows with the keys lesson, id, title, channel, lang, minutes (null when unknown), source, confidence, plus two extra keys: kind (candidate, english-lead, hindi-audio-on-brief-video, hindi-audio-extra) and why.
- Titles are copied from the source. Pictographs were removed from a few titles (ids: 96XStail3IE, BL5tqhorp8M, FOMMnOOU5jM).

## 0. Short answer per gap

| lesson | best lead found | state |
|---|---|---|
| 2.2 rules of derivatives | `xx6LdfCKXuE` then `2w7TMXW_rvg` (Khan Academy India Hindi style titles) | good lead; length and channel unchecked |
| 2.4 partial derivative, gradient | `rX7CxEXBnWo`, `k9bjlIVhTxg` (university lectures) | weak; no beginner video found |
| 2.5 gradient descent | window inside the brief's `Aym1Gx2wVK4`; search leads `_x2-XzOovf0`, `z3o2JtfYICA` | weak |
| 2.6 backpropagation | `83E3g9a4Psg` Krish Naik Hindi, 12.6 min, owner-checked | solved, pending the oEmbed check |
| 2.7 integral as area | `96XStail3IE` (distance as area under a speed-time graph) | fair lead; unchecked |
| 3.3 linear transformation | Hindi audio track of the brief's `kYB8IZa5AuE` (11 min); else a window in `7IV56bGTJTQ` | depends on the audio-track test |
| 3.4 matrix multiplication | `sDzJkH4pKEs`, `zLHSIdKBKUM`, `IA-IEF1Bcsc` | good leads; unchecked |
| 3.7 low-rank | LoRA part of `SrYXAd4nMvQ` (owner-checked, 26.9 min) | weak; no SVD image-compression video in Hindi |
| 6.1 softmax | `m0IUds36lu0`, `n_m4DkDz4Co` | good leads; length unchecked |
| 6.2 entropy | window in `IZnno-dKgVQ` (owner-checked, 58.5 min) | weak |
| 6.3 loss and cross-entropy | `KUrm-F8mXJQ` (11.7 min, squared error only) plus a window in `6bXOo0sxY5c` | cross-entropy part open |
| 7.2 quantization | window in the brief's `SrYXAd4nMvQ` | open; no Hindi video found |
| 7.3 model memory | Hindi set-up guides only (`tPTIG_VO8cE` and two more); English leads for the sums | open |
| 8.1 attention | `5ZgGuujZSbs` CampusX, 20.9 min, owner-checked; Hindi audio track of `eMlx5fFNoYc` | nothing at 20 min or less |
| 8.2 small network learning | `4ICE1-Eb0oM` "What is TensorFlow Playground? Explained in Hindi" | good lead; unchecked |
| new: e and compound interest | `95Lqmfdb_Jg` "e as compound interest (Hindi)" | good lead; unchecked |
| logarithms, sigma | brief's own ids confirmed by title; sigma backup `oyXwBpXH1Qg` | fine |
| reading a formula aloud | symbol-name lists only (`FOMMnOOU5jM` and two more) | open; the site may have to teach it itself |

## 1. Main finding: the brief's animated videos can be heard in Hindi

**Question asked: does 3Blue1Brown offer official Hindi audio tracks or a Hindi channel?**

- VERIFIED by reading `github.com/tamnd/3blue1brown-index` (an unofficial index built from public YouTube data; commit dated 2026-04-09): that index lists, under the 3Blue1Brown channel (channel id `UCYO_jab_esuFRV4b17AJtAw`), a playlist named **"Hindi Audio Translations"**, id `PLZHQObOWTQDNwUA5K8jpc5GSl335bX2vD`, with **82 videos** (26 h 53 min). The id starts with `PLZHQObOWTQD`, like the channel's "Essence of calculus" playlist `PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr` seen in a search-result URL, which supports that it is the channel's own playlist (inference). Sister playlists exist for Spanish (81), French (40) and Russian (34). The search tool's summary of the channel's own playlists page (`youtube.com/c/3blue1brown/playlists`) also quoted a playlist called "Hindi Audio Translations" (with "40 videos" beside it; that count is ambiguous in the summary).
- The playlist holds the **same video ids** as the English originals (for example `aircAruvnKk`, `9vKqVkMQHKk`). So the Hindi is an extra audio track on the original video, not a separate upload. This is an inference from the ids and the playlist name; it was not confirmed by playing a video.
- **17 of the brief's animated ids are in that playlist** (table below). Three 3Blue1Brown ids in the brief are not: `Kas0tIxDvrg` (1.3), `8idr1WZ1A7Q` (4.3), `v68zYyaEmEA` (6.2).
- VERIFIED earlier in this run by reading `github.com/3b1b/captions` (data dated 2024-11-30): Hindi title and subtitle translation files exist for 147 video folders, among them the calculus, linear-algebra and neural-network chapters the brief uses. The few files read were Google machine translations with 0 or 1 human reviews. The repository holds no audio files. So Hindi subtitles are a second route: the documented embed parameters `cc_load_policy=1`, `cc_lang_pref=hi` and `hl=hi` ask the player for Hindi captions (documented behaviour per the search summary of Google's player-parameters page; whether Hindi captions are live on each video is UNVERIFIED). A public repository `3b1b/dubbing` exists (its README only describes a web app).
- From search-result summaries only (pages not opened, UNVERIFIED): the 3Blue1Brown "About" page says translators are working on dubs for several languages including Hindi; a channel `youtube.com/@3Blue1Brown-Hindi` describes itself as the Hindi version of 3Blue1Brown (whether it is official is not established); a video "[Hindi Dub] Attention in transformers, step-by-step" (`aCrALufVwZY`) exists on some channel.
- **Not known, must be tested by the builder on a real phone and laptop:** whether the embedded player (`youtube-nocookie.com/embed/ID`) offers the audio-track menu, and which track it plays first. A search of the documented player parameters found none that selects an audio track; `hl` and `cc_lang_pref` are documented for the interface and captions only. From memory (UNVERIFIED): multi-audio videos show "Audio track" under the gear icon, and YouTube picks the first track from the viewer's own language settings. The plan should therefore (1) test this, (2) put a one-line Hindi instruction under such a video ("gear icon, Audio track, Hindi"), and (3) keep a Hindi-original video beside it where one exists.
- Whether these dubs are human or machine voices, and how good the Hindi is, is not known.

### 1a. The brief's animated videos that are in the Hindi audio playlist

| lesson | id | title | length (min) |
|---|---|---|---|
| 2.1 | `WUvTyaaNkzM` | The essence of calculus | 17.1 |
| 2.1 | `9vKqVkMQHKk` | The paradox of the derivative \| Chapter 2, Essence of calculus | 16.8 |
| 2.2 | `S0_qX4VJhMQ` | Derivative formulas through geometry \| Chapter 3, Essence of calculus | 17.6 |
| 2.3 | `YG15m2VwSjA` | Visualizing the chain rule and product rule \| Chapter 4, Essence of calculus | 15.9 |
| 2.5 | `IHZwWFHWa-w` | Gradient descent, how neural networks learn \| Deep Learning Chapter 2 | 20.6 |
| 2.6 | `Ilg3gGewQ5U` | Backpropagation, intuitively \| Deep Learning Chapter 3 | 12.8 |
| 2.6 | `tIeHLnjs5U8` | Backpropagation calculus \| Deep Learning Chapter 4 | 10.3 |
| 2.7 | `rfG8ce4nNh0` | Integration and the fundamental theorem of calculus \| Chapter 8, Essence of calculus | 20.8 |
| 3.1 | `fNk_zzaMoSs` | Vectors \| Chapter 1, Essence of linear algebra | 9.9 |
| 3.3 | `kYB8IZa5AuE` | Linear transformations and matrices \| Chapter 3, Essence of linear algebra | 11.0 |
| 3.4 | `XkY2DOUCWMU` | Matrix multiplication as composition \| Chapter 4, Essence of linear algebra | 10.1 |
| 3.5 | `aircAruvnKk` | But what is a neural network? \| Deep learning chapter 1 | 18.7 |
| 3.6 | `PFDu9oVAE-g` | Eigenvectors and eigenvalues \| Chapter 14, Essence of linear algebra | 17.3 |
| 4.2 | `HZGCoVF3YvM` | Bayes theorem, the geometry of changing beliefs | 15.2 |
| 5.2 | `zeJD6dqJ5lo` | But what is the Central Limit Theorem? | 31.2 |
| 8.1 | `eMlx5fFNoYc` | Attention in transformers, step-by-step \| Deep Learning Chapter 6 | 26.2 |
| 8.2 | `LPZh9BOjkQs` | Large Language Models explained briefly | 8.0 |

### 1b. Other videos in that playlist that fit this site (not in the brief)

| lesson | id | title | length (min) | use |
|---|---|---|---|---|
| new: e and compound interest | `m2MIpDrF7Es` | What's so special about Euler's number e? \| Chapter 5, Essence of calculus | 13.8 | Animated view of e with a Hindi audio track. It reaches e through derivatives of exponentials, not through compound interest, so it suits a spot after lesson 2.2. |
| 2.7 | `FnJqaIESC2s` | What does area have to do with slope? \| Chapter 9, Essence of calculus | 12.7 | Follow-up to the integration chapter (area and slope); an extra, harder than the lesson needs. |
| 3.2 | `LyGKycYT2v0` | Dot products and duality \| Chapter 9, Essence of linear algebra | 14.2 | Dot product, animated, with a Hindi track. The brief's 3.2 has an English StatQuest video in that column. |
| 3.3 | `rHLEWRxRGiM` | Three-dimensional linear transformations \| Chapter 5, Essence of linear algebra | 4.8 | Linear transformations in three dimensions, under 5 minutes. |
| 3.3 | `v8VSDg_WQlA` | Nonsquare matrices as transformations between dimensions \| Chapter 8, Essence of linear algebra | 4.5 | Non-square matrices change the number of dimensions, under 5 minutes; useful before layers and low-rank ideas. |
| 8.1 | `wjZofJX0v4M` | Transformers, the tech behind LLMs \| Deep Learning Chapter 5 | 27.2 | Tokens, embeddings and the transformer as a whole; the chapter before the attention video. |
| 8.1 | `9-Jl0dxWQs8` | How might LLMs store facts \| Deep Learning Chapter 7 | 22.7 | Where a model may store facts (the layers between attention blocks); an extra. |

The "use" notes in table 1b describe the content from memory of these well-known videos (UNVERIFIED); ids, titles and lengths are from the index.

Source for both tables: playlist 'Hindi Audio Translations' (PLZHQObOWTQDNwUA5K8jpc5GSl335bX2vD) on the 3Blue1Brown channel, as listed in github.com/tamnd/3blue1brown-index, snapshot 2026-04-09. The full parsed list of 82 is in `<scratch>/research/hindi-video-tmp/3b1b_hindi_playlist.json`.

## 2. Candidates per lesson

### 2.2

Need: Rules of derivatives. Brief has `4c12ll5y1QE` Digital Daru, 64 min. Wanted: 20 min or less.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `xx6LdfCKXuE` | Basic derivative rules (Hindi) | Khan Academy India - Hindi (INFERRED from the title style "(Hindi)"/"[Hindi]"; channel not shown in the result) | hindi | - | search-result URL https://www.youtube.com/watch?v=xx6LdfCKXuE (in 5 result lists) | Power rule with the constant and sum rules on polynomials; title is the Hindi version of the Khan Academy lesson "Basic derivative rules". Seen in five separate result lists. | medium |
| `2w7TMXW_rvg` | Differentiating polynomials (Hindi) | Khan Academy India - Hindi (INFERRED from the title style "(Hindi)"/"[Hindi]"; channel not shown in the result) | hindi | - | search-result URL https://www.youtube.com/watch?v=2w7TMXW_rvg (in 5 result lists) | One worked example: differentiate a polynomial term by term. Good "by hand" companion to the rule video. | medium |
| `bvYtZVPeKr0` | Proof of the power rule for positive integer powers (Hindi) | Khan Academy India - Hindi (INFERRED from the title style "(Hindi)"/"[Hindi]"; channel not shown in the result) | hindi | - | search-result URL https://www.youtube.com/watch?v=bvYtZVPeKr0 (in 3 result lists) | Why the power rule holds for whole-number powers. Optional depth, heavier algebra. | low |

Hindi audio track (section 1): `S0_qX4VJhMQ` Derivative formulas through geometry | Chapter 3, Essence of calculus (17.6 min).

Note: Lengths of the three search candidates are not known; the English originals of such Khan Academy lessons are a few minutes each (memory, UNVERIFIED).

Also seen (backups, not ranked): `JnzvdoacJEA` Differentiation - 4 || PRODUCT RULE - Derivative of Product of Functions || in HINDI (search result; channel and length not shown); `eLm0nSXd0Kw` Proof of the power rule for square root function (Hindi) (search result; channel and length not shown); `-4ftO_B1USY` Derivatives of trigonometric f(x)(Hinglish)| Limits and derivatives (search result; channel and length not shown); `gB7LrQHPBik` Power Rule Of Derivatives Part 1 (search result; channel and length not shown); `awjXaFR1jOM` Derivative of Sigmoid Function (CampusX (Nitish Singh), hinglish, 6.0 min; owner's watch.js).

### 2.4

Need: Partial derivative and gradient. Brief has no Hindi video.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `rX7CxEXBnWo` | 6]Partial Derivative (In Hindi) | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=rX7CxEXBnWo (in 2 result lists) | Plain introduction to the partial derivative (hold one variable still). Looks like an engineering-maths lecture; level and length unknown. | low |
| `k9bjlIVhTxg` | Vector Calculus - Concept of Gradient in Hindi | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=k9bjlIVhTxg (in 2 result lists) | Idea of the gradient as a vector. Vector-calculus lecture; may be symbol heavy for this learner. | low |
| `pAb1autRHGA` | Partial Differentiation in Hindi | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=pAb1autRHGA (in 2 result lists) | Partial differentiation explained in Hindi; channel, level and length unknown. | low |

Note: No Hindi video aimed at a beginner or an ML learner was found; all hits are university engineering-maths lectures. A playlist "Partial Differentiation" by Dr. Gajendra Purohit (`PLU6SqdYcYsfLuIJdHwY92aGBg5-uRHBOb`, a playlist id, not a video) also appeared. The 3Blue1Brown gradient-descent video `IHZwWFHWa-w` (Hindi audio track) shows the gradient as the steepest direction on a surface.

Also seen (backups, not ranked): `LEv7pAwWmAE` Calculus-Partial Derivatives with examples in (Hindi/Urdu) (search result; channel and length not shown); `gZvwaqOTYk8` PARTIAL DIFFERENTIAL 01 (search result; channel and length not shown); `nGtcraRuCz8` First and second order Partial Derivative in Hindi/Urdu (search result; channel and length not shown); `CrWjGSbIySI` Electromagnetics || Partial and Total Derivative in Physics || आंशिक व सम्पूर्ण अवकलज || in Hindi (search result; channel and length not shown); `0H5y5lcjWDQ` Partial Derivatives and Continuity Multivariable Calculus in Hindi Urdu Lecture 19 (search result; channel and length not shown); `GoJoNFBuCJ8` W9_L2: Partial derivatives (Prof. Sarang Sane, IIT Madras - B.S. Degree Programme, indian-english, 33.9 min; owner's watch.js); `0H7ca6dFvQ8` W10_L1: The direction of steepest ascent/descent (Prof. Sarang Sane, IIT Madras - B.S. Degree Programme, indian-english, 29.4 min; owner's watch.js).

### 2.5

Need: Gradient descent. Brief has `Aym1Gx2wVK4` Codebasics Hindi, 29 min (28.7 in watch.js). Wanted: 20 min or less.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `_x2-XzOovf0` | Gradient descent algorithm (neural networks) explanation with derivation in Hindi | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=_x2-XzOovf0 (in 6 result lists) | Gradient descent for neural networks with the update rule derived; may be derivation heavy; length unknown. | low |
| `z3o2JtfYICA` | What is Gradient Descent? Topic # 15 Urdu\|Hindi | not shown in the search result | hindi-urdu (per title) | - | search-result URL https://www.youtube.com/watch?v=z3o2JtfYICA (in 2 result lists) | Beginner "what is gradient descent" in Urdu/Hindi (search summary: how loss is brought down step by step); length unknown. | low |
| `m7bouq6hpcM` | 11 - Mean Square Error Gradient Descent (Hindi) - हिंदी | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=m7bouq6hpcM (in 1 result list) | Gradient descent on mean squared error, Hindi marked twice in the title; part 11 of a numbered series; length unknown. | low |

Hindi audio track (section 1): `IHZwWFHWa-w` Gradient descent, how neural networks learn | Deep Learning Chapter 2 (20.6 min).

Note: Nothing short and clearly right was confirmed. Safest route: keep `Aym1Gx2wVK4` (owner-checked) with a start-end window, plus the Hindi audio track of `IHZwWFHWa-w`. The owner's list has no plain gradient-descent video in Hindi under 20 minutes.

Also seen (backups, not ranked): `MXIvJdS2_AM` Gradient Descent and its types (search result; channel and length not shown); `s_SQ2TXKZDI` Feature Scaling Kya hoti hai - Cost Function and Gradient Descent Machine Learning Tutorial in Hindi (search result; channel and length not shown); `lctAOWcoj24` Stochastic Gradient Descent (SGD) Explained (search result; channel and length not shown); `sUM5Wsl-slA` Gradient Descent in Deep Learning Explained (search result; channel and length not shown); `_scscQ4HVTY` Mini-Batch Gradient Descent (CampusX (Nitish Singh), hinglish, 22.2 min; owner's watch.js); `kGb5SKzKrUk` Variants of Gradient Descent -3 (IIT faculty, hindi, 21.3 min; owner's watch.js).

### 2.6

Need: Backpropagation. Brief has `6M1wWQmcUjQ` CampusX, 54 min. Wanted: 20 min or less.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `83E3g9a4Psg` | Tutorial 4-Backward Propogation And Weight Updation Formula In ANN- Krish Naik Hindi | Krish Naik Hindi | hinglish | 12.6 | owner's watch.js, module l3-nn-basics, resource krish-naik-hindi-deep-learning-playlist-in-hindi | Backward pass and the weight-update formula in 12.6 minutes; same series as the brief's 2.3 video (Tutorial 5, chain rule). Also appeared in a search result. Best short replacement for the 54-minute video. | high |
| `yHQ5-8WXBs8` | Backpropagation for one neuron, one input, one training example (in Hindi) | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=yHQ5-8WXBs8 (in 2 result lists) | Chain rule on the smallest possible network (one neuron, one input, one example): exactly the "by hand" step of this lesson. Channel and length unknown. | medium |
| `0_2nA_WoSmE` | back propagation neural network with example in Hindi and How it works? | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=0_2nA_WoSmE (in 2 result lists) | Backpropagation with a worked example in Hindi; channel and length unknown. | low |

Hindi audio track (section 1): `Ilg3gGewQ5U` Backpropagation, intuitively | Deep Learning Chapter 3 (12.8 min); `tIeHLnjs5U8` Backpropagation calculus | Deep Learning Chapter 4 (10.3 min).

Also seen (backups, not ranked): `tjGP6yB1Qcs` Backpropagation for logistic regression, one training example (in Hindi) (search result; channel and length not shown); `b3AAwCX3TrA` Backpropagation vectorized over m training examples (in Hindi) (search result; channel and length not shown); `AWhboi1aTxI` #3. Backpropagation Solved Example Train Neural network predict output Updates Weights by Dr. Mahesh (search result; channel and length not shown); `mwjpD5Kh7b4` Backpropagation algorithm with solved example in machine learning |Backpropagation explained|Lec-41 (search result; channel and length not shown).

### 2.7

Need: Integral as area under a curve, the idea only. Brief has no Hindi video.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `96XStail3IE` | Displacement is area under Velocity - Time curve \|\| in HINDI for Class 11 | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=96XStail3IE (in 1 result list) | Distance travelled as the area under a speed-time graph: the everyday picture this lesson needs, taught for Class 11. | medium |
| `MRxLRsbFFjw` | INTEGRATION using the FIRST Principle \|\| Basic Mathematics for PHYSICS - 7 \|\| Class 11 | not shown in the search result | hindi (per search summary, not in the title) | - | search-result URL https://m.youtube.com/watch?v=MRxLRsbFFjw (in 2 result lists) | Integration from first principles (adding thin strips) in a "basic maths for physics" series; Hindi per the search summary. | low |
| `n-LjfvEVWgs` | समाकलन क्या है? परिचय what is integration l samakalan kya hota hai l Aapka pathshala l #integration | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=n-LjfvEVWgs (in 1 result list) | Title in Hindi: "what is integration? introduction". School-level intro; may lean on formulas rather than area. | low |

Hindi audio track (section 1): `rfG8ce4nNh0` Integration and the fundamental theorem of calculus | Chapter 8, Essence of calculus (20.8 min); `FnJqaIESC2s` What does area have to do with slope? | Chapter 9, Essence of calculus (12.7 min).

Note: No Khan Academy India Hindi introduction to integrals was found in several searches. The brief's animated video `rfG8ce4nNh0` has a Hindi audio track.

Also seen (backups, not ranked): `qjdE-Pt_aeY` Definite Integral- Concept & Calculating Area bounded by Curve in Hindi (search result; channel and length not shown); `3W0SewZkIUU` अवकलन और समाकलन (search result; channel and length not shown); `LFrgGNX7z2E` Hindi : Area Under Simple Curves - Application of Integrals - Ch 8 - CBSE Class 12th Math (search result; channel and length not shown); `BL5tqhorp8M` Area Under Curve Complete in 18 Minutes (search result; channel and length not shown); `gD_sKdwjLxs` Definite Integral| Basic explanation in hindi, Short tricks, Formulae, Class+1,+2,Competitive Exams (search result; channel and length not shown); `d_n-zwDzcOQ` Samakalan (Integration), समाकलन, समाकलन्, समाकलन हिन्दी में, (search result; channel and length not shown); `JeX5omyI6Aw` Normal Distribution | Normal Distribution Table & Area Under Curve | Examples (Dr. Gajendra Purohit (MathsCare), hinglish, 20.8 min; owner's watch.js).

### 3.3

Need: Matrix as a linear transformation. Brief has `7IV56bGTJTQ` CampusX, 130 min. Wanted: 20 min or less.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `dp1Vr0odlM4` | 2D Transformation (Translation,Rotation,Scaling) in computer graphics in hindi Lec-30 | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=dp1Vr0odlM4 (in 1 result list) | Matrices that scale and rotate points of a 2D shape (computer-graphics course). Shows "a matrix moves points", but also covers translation, which is not a linear transformation. | low |
| `XjV8DVJtzoQ` | Matrix Representation of Linear Transformation | not shown in the search result | hindi (per search summary, not in the title) | - | search-result URL https://www.youtube.com/watch?v=XjV8DVJtzoQ (in 2 result lists) | Matrix of a linear transformation with examples; Hindi per the search summary. Likely an abstract university treatment. | low |
| `HPNV3oS-Ogs` | linear transformations | not shown in the search result | hindi-urdu (per search summary) | - | search-result URL https://www.youtube.com/watch?v=HPNV3oS-Ogs (in 1 result list) | Linear and matrix transformations in Urdu/Hindi (full title seen in the search summary). Level and length unknown. | low |

Hindi audio track (section 1): `kYB8IZa5AuE` Linear transformations and matrices | Chapter 3, Essence of linear algebra (11.0 min); `rHLEWRxRGiM` Three-dimensional linear transformations | Chapter 5, Essence of linear algebra (4.8 min); `v8VSDg_WQlA` Nonsquare matrices as transformations between dimensions | Chapter 8, Essence of linear algebra (4.5 min).

Note: Best answer is not a new video: the brief's animated `kYB8IZa5AuE` (11 min) has a Hindi audio track. Otherwise give a start-end window inside `7IV56bGTJTQ`. No short Hindi video with the "grid moves" picture was found.

Also seen (backups, not ranked): `56KMcaHR-YU` Homogeneous Coordinate and Matrix Representation of 2D Transformation Computer Graphics Lec-41 (search result; channel and length not shown); `70cIMZq9PqA` 6.3- Rotation In 2 Dimensional Geometric Transformation In Computer Graphics In Hindi (search result; channel and length not shown); `r3X_euL7Mlw` #28 Lec-28 Successive Transformation in Computer Graphics-In Hindi (search result; channel and length not shown).

### 3.4

Need: Matrix multiplication, row times column. Brief reuses the 3.2 video `s2k1SnCeBsA`.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `sDzJkH4pKEs` | Matrix Multiplication in Hindi | KclAcademy (per search summary; UNVERIFIED) | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=sDzJkH4pKEs (in 6 result lists) | Step-by-step row-times-column multiplication; seen in six result lists (search summary names the channel KclAcademy). | medium |
| `zLHSIdKBKUM` | How to multiply 2×2 Matrix step by step in Hindi\|\|Multiplication of matrices class 11&12 | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=zLHSIdKBKUM (in 1 result list) | Multiplying two 2 by 2 matrices step by step: the smallest case, right for a first "by hand" exercise. | medium |
| `IA-IEF1Bcsc` | आव्यूह का गुणा।multiplication of matrix।aavyuh ka guna kaise karen। matrix multiplication।class 12। | not shown in the search result | hindi (Devanagari title) | - | search-result URL https://www.youtube.com/watch?v=IA-IEF1Bcsc (in 1 result list) | Matrix multiplication taught with the Hindi school terms (title uses the word for matrix in Devanagari), Class 12. | medium |

Hindi audio track (section 1): `XkY2DOUCWMU` Matrix multiplication as composition | Chapter 4, Essence of linear algebra (10.1 min).

Note: Many Hindi school-level videos exist; the three listed are the clearest by title. Khan Academy India has Hindi/Hinglish videos on properties of matrix multiplication (see backups) but no Hindi "intro to matrix multiplication" was found.

Also seen (backups, not ranked): `gOzwpWARipY` Matrix Multiplication in hindi (Part-1) (search result; channel and length not shown); `Zyqixm7wrEc` Matrix Multiplication with Example in Hindi (search result; channel and length not shown); `0yEoxguEphE` आव्यूह का गुणा। Matrix multiply ।Aavuh ka guna karna sikhen। Matrix ka multiply karna sikhen। (search result; channel and length not shown); `KghH8fIBUNs` 3x3 matrix Multiplication In Hindi (search result; channel and length not shown); `LJdgzf4MnjE` matrix multiplication l aabyahu ka guna l tricks l class 12th maths l mathematics l Hindi (search result; channel and length not shown); `7Olrf6FUqEs` Quick matrix multiplication हिंदी |Assure correct answer |Complete knowledge 11,12 CBSC (search result; channel and length not shown); `dS4QkCQ_Bp4` Multiplication Of Matrices (search result; channel and length not shown); `CD2EcUv5aRw` Evaluating expressions using matrix multiplication(Hinglish)| Matrices| Grade 12| Math| Khan Academy (search result; channel and length not shown); `eKYvFK4CqgI` Distributive property of matrix multiplication[Hindi] |Matrices |Class 12| Mathematics |Khan Academy (search result; channel and length not shown); `-xn0w--iXn8` Distributive property of matrix multiplication (Hinglish)| Matrices (search result; channel and length not shown); `mVhgmb-vhfE` Solving for matrix given product (Hinglish)| Matrices (search result; channel and length not shown); `aKhhYguY0DQ` Matrix multiplication (part 1) (search result; channel and length not shown); `7i0rxZYRS2o` Introduction to Matrices [Hindi] (search result; channel and length not shown).

### 3.7

Need: Low-rank approximation (SVD, image compression, or the LoRA idea). Brief has no Hindi video.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `SrYXAd4nMvQ` | Finetuning LLM- LoRA And QLoRA Techniques- Krish Naik Hindi | Krish Naik Hindi | hinglish | 26.9 | owner's watch.js, module l4-finetuning, resource krish-naik-hindi-finetuning-llm-lora-and-qlora-technique | The only owner-checked Hindi video that explains the LoRA idea (two thin matrices in place of one big one). It is already the brief's 7.2 video, so use a start-end window for the LoRA part here. | medium |
| `x0PZktutT9s` | Why LLM Fine-tuning? Compare LoRA vs QLoRA in Hindi - EP02 | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=x0PZktutT9s (in 1 result list) | Why fine-tune, and LoRA against QLoRA, in Hindi (episode 2 of a series). Channel and length unknown. | low |
| `qVmnc2d-Gvs` | Intuition of Components of Singular Value Decomposition ( SVD ) in Urdu / Hindi | not shown in the search result | hindi-urdu (per title) | - | search-result URL https://www.youtube.com/watch?v=qVmnc2d-Gvs (in 2 result lists) | Intuition for the three parts of a singular value decomposition, Urdu/Hindi. No image-compression demo is promised by the title. | low |

Note: No Hindi video on image compression with SVD was found.

Also seen (backups, not ranked): `EZ6lRyshXZI` Singular Value Decomposition (Urdu/Hindi) (search result; channel and length not shown); `zpjDcJLGr4Q` Singular Value Decomposition in Hindi SVD Rectangular Matrices Solved Example by Vidya Mahesh Huddar (search result; channel and length not shown); `iRbsBi5W0-c` Principle Component Analysis (PCA) | Part 1 | Geometric Intuition (CampusX (Nitish Singh), hinglish, 33.9 min; owner's watch.js); `l5a_uKnbEr4` Part 2-LoRA,QLoRA Indepth Mathematical Intuition- Finetuning LLM Models (Krish Naik, indian-english, 22.7 min; owner's watch.js); `6S59Y0ckTm4` Part 1-Road To Learn Finetuning LLM With Custom Data-Quantization,LoRA,QLoRA Indepth Intuition (Krish Naik, indian-english, 32.9 min; owner's watch.js).

### 6.1

Need: Softmax. Brief has `Z8noL_0M4tw` CampusX, 38 min (38.4 in watch.js). Wanted: 20 min or less.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `m0IUds36lu0` | Softmax activation (in Hindi) | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=m0IUds36lu0 (in 1 result list) | Softmax as the output step for many classes; from the same "(in Hindi)" series as the one-neuron backpropagation video. Length unknown. | medium |
| `n_m4DkDz4Co` | Softmax Activation Function in Hindi | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=n_m4DkDz4Co (in 2 result lists) | Softmax formula with a worked example (per search summary), part of a Hindi machine-learning series. Length unknown. | medium |

Note: Fallback: a start-end window inside `Z8noL_0M4tw` (owner-checked).

Also seen (backups, not ranked): `LdNtHgenMmI` Activation Functions in Hindi (search result; channel and length not shown); `pmx04o_cBZs` Activation functions: Sigmoid, Tanh, ReLU, Leaky ReLU (in Hindi) (search result; channel and length not shown); `PAHui7lchMs` Hindi Machine Learning Tutorial 9 - Logistic Regression (Multiclass Classification) (Codebasics Hindi (Dhaval Patel), hinglish, 10.8 min; owner's watch.js).

### 6.2

Need: Entropy and information. Brief has no Hindi video.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `IZnno-dKgVQ` | Decision Trees Geometric Intuition \| Entropy \| Gini impurity \| Information Gain | CampusX (Nitish Singh) | hinglish | 58.5 | owner's watch.js, module l2-trees-ensembles, resource campusx-nitish-singh-100-days-of-machine-learning-days-1 | Owner-checked Hinglish explanation of entropy as "how mixed a set is" inside a decision-tree lesson. 58.5 minutes, so it needs a start-end window for the entropy part. | medium |
| `ZJdVYR-_Ybw` | Entropy , Mutual information , Rate of information in ITC (Hindi) | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=ZJdVYR-_Ybw (in 3 result lists) | Entropy, mutual information and information rate from a communication-engineering course (ITC). Formal, but it is the information-theory meaning. | low |
| `JJ7yJq1N-I0` | Entropy and Information Rate example in ITC (Hindi) | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=JJ7yJq1N-I0 (in 2 result lists) | A worked entropy and information-rate example from the same ITC series: usable for the "by hand" part. | low |

Note: Searches for "entropy" in Hindi mostly return physics (thermodynamic) entropy; those were left out. The brief's 3Blue1Brown video for this lesson, `v68zYyaEmEA`, is NOT in the Hindi audio playlist.

Also seen (backups, not ranked): `pi1XA8j5dcY` Calculate Source Entropy and Information Rate (search result; channel and length not shown); `LmbSt0MrP9c` [In Hindi] What is Entropy? (search result; channel and length not shown); `CDRj3fShCr4` information Gain (search result; channel and length not shown); `0dNZ9FP0l94` Information theory || Mathematical Preliminaries for lossless compression || full explanation. (search result; channel and length not shown); `0mTrLgQa8I0` [SARAL GYAN] : Decision Tree Classifier Part-2 (search result; channel and length not shown).

### 6.3

Need: Loss function and cross-entropy. Brief has `6bXOo0sxY5c` CampusX, 29 min (29.1 in watch.js). Wanted: 20 min or less.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `KUrm-F8mXJQ` | Mean Sqaured Error, Mean Absolute Error And RMSE In Hindi- Linear Regression \| Krish Naik Hindi | Krish Naik (Krish Naik Hindi channel) | hinglish | 11.7 | owner's watch.js, module l2-metrics-tuning, resource krish-naik-krish-naik-hindi-channel-machine-learning-pla | Owner-checked, 11.7 minutes: squared-error style losses (MSE, MAE, RMSE). Covers the "what is a loss" half only, not cross-entropy. | medium |
| `8TJIvRzP1pA` | Loss Functions Masterclass | not shown in the search result | hinglish (per search summary; UNVERIFIED) | - | search-result URL https://www.youtube.com/watch?v=8TJIvRzP1pA (in 1 result list) | Covers MSE, MAE, binary and categorical cross-entropy (per search summary, description partly in Hindi). "Masterclass" suggests it is long; language unconfirmed. | low |
| `KGBUhwCCl6M` | 41 Logistic Regression - Log Loss & Binary Cross Entropy Cost Function | not shown in the search result | unknown | - | search-result URL https://www.youtube.com/watch?v=KGBUhwCCl6M (in 1 result list) | Log loss / binary cross-entropy cost with its derivation. Language NOT confirmed by the result. | low |

Note: No short Hindi video on cross-entropy itself was found in six searches. Fallback: a start-end window inside `6bXOo0sxY5c` (owner-checked).

Also seen (backups, not ranked): `098Q3Nmce4A` Loss Functions (Deep Learning) (search result; channel and length not shown); `7YQBh0gFZ00` Loss Functions (Deep Learning) (search result; channel and length not shown); `y2jDgKYpFsw` Loss Function in Regression (search result; channel and length not shown); `_ZjAtHtYirk` Gradient Descent (search result; channel and length not shown); `gb5nm_3jBIo` Loss Functions in Deep Learning | Deep Learning | CampusX (CampusX (Nitish Singh), hinglish, 59.9 min; owner's watch.js); `2_gCL5RAkHc` Perceptron Loss Function | Hinge Loss | Binary Cross Entropy | Sigmoid Function (CampusX (Nitish Singh), hinglish, 59.2 min; owner's watch.js).

### 7.2

Need: Quantization. Brief has `SrYXAd4nMvQ` Krish Naik Hindi, 27 min (26.9 in watch.js). Wanted: 20 min or less.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `x0PZktutT9s` | Why LLM Fine-tuning? Compare LoRA vs QLoRA in Hindi - EP02 | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=x0PZktutT9s (in 1 result list) | Only Hindi hit that touches quantization (through QLoRA). Not a quantization lesson. | low |
| `wN07Wwtp6LE` | The Era of 1-bit LLMs-All Large Language Models are in 1.58 Bits | Krish Naik | indian-english | 17.1 | owner's watch.js, module l4-finetuning, resource krish-naik-finetuning-llm-playlist | Owner-checked and under 20 minutes, on models stored in very few bits. Indian English, not Hindi. | low |

Note: No Hindi video on quantization alone was found in six searches (all results English). Fallback: a start-end window inside `SrYXAd4nMvQ`.

Also seen (backups, not ranked): `l5a_uKnbEr4` Part 2-LoRA,QLoRA Indepth Mathematical Intuition- Finetuning LLM Models (Krish Naik, indian-english, 22.7 min; owner's watch.js); `6S59Y0ckTm4` Part 1-Road To Learn Finetuning LLM With Custom Data-Quantization,LoRA,QLoRA Indepth Intuition (Krish Naik, indian-english, 32.9 min; owner's watch.js).

### 7.3

Need: How much memory a model needs. Brief has no video in either column.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `tPTIG_VO8cE` | Ollama Tutorial in Hindi | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=tPTIG_VO8cE (in 1 result list) | Running a model on your own computer with Ollama, in Hindi. Set-up walkthrough; no evidence that it does the "parameters times bits" sum. | low |
| `jRKVICXncRk` | How to Run AI Models Locally on Your PC - Ollama Tutorial for Beginners in Hindi | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=jRKVICXncRk (in 1 result list) | Beginner guide in Hindi to running AI models locally on a PC. Same limit: set-up, not memory arithmetic. | low |
| `7RLqiZBdTIY` | Ollama Install, Setup & Tutorial for Beginners, in Hindi - Windows Local LLM Full Guide | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=7RLqiZBdTIY (in 1 result list) | Install and first run of a local LLM on Windows, in Hindi. Same limit. | low |

English leads (not Hindi; for the empty second column):

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `s6zEpSFS5G8` | What do 7B and 70B mean? | not shown in the search result | english | - | search-result URL https://www.youtube.com/watch?v=s6zEpSFS5G8 (in 2 result lists) | English. "What do 7B and 70B mean?": parameter counts explained; seen in two result lists. | low |
| `I96t23gFTXg` | How Much RAM Do You Need to Run a Local LLM? | not shown in the search result | english | - | search-result URL https://www.youtube.com/watch?v=I96t23gFTXg (in 1 result list) | English. How much RAM a local LLM needs. | low |
| `gODMJO22D-s` | Quantization Explained: Why Your 70B Model Fits on a Laptop | not shown in the search result | english | - | search-result URL https://www.youtube.com/watch?v=gODMJO22D-s (in 1 result list) | English. Why a quantized 70B model fits on a laptop (search summary: 140 GB down to about 42 GB). | low |

Note: Hindi results are all "install Ollama and run a model" guides. No Hindi video doing the parameters-times-bits arithmetic was found. English leads are listed separately so the empty second column can be filled.

Also seen (backups, not ranked): `SWuW2j8t1WA` Running AI Locally (search result; channel and length not shown); `aj4WvUC1EYA` Ollama Installation + Run LLM in Python (search result; channel and length not shown); `YcAYmIFtA0o` Ollama Masterclass 2026: Run Powerful Local LLMs with Ollama (3-Hour Full Course) | CampusX (CampusX (Nitish Singh), hinglish, 169.7 min; owner's watch.js); `stv07wqcWLs` What Do 8B, 70B and 2T Mean? LLM Parameters Explained (search result; channel and length not shown); `Ardknu0JEpI` LLM Quantization Explained: How Many Bits Does a Model Need? (search result; channel and length not shown); `3njmCo_gl3k` LLM Quantization Explained: 16-Bit to 4-Bit (search result; channel and length not shown); `ecX3To06aA0` Understanding Model Parameters: 8B vs 70B Explained (search result; channel and length not shown).

### 8.1

Need: Attention. Brief has `XnGGmvpDLA0` CampusX, 23 min (23.4 in watch.js). Wanted: 20 min or less.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `5ZgGuujZSbs` | Self Attention Geometric Intuition \| How to Visualize Self Attention \| CampusX | CampusX (Nitish Singh) | hinglish | 20.9 | owner's watch.js, module l3-transformers, resource campusx-nitish-singh-100-days-of-deep-learning-ann-to-rn | Owner-checked picture-based explanation of self-attention, 20.9 minutes (0.9 over the 20-minute target). Closest short Hindi option. In the owner's list it comes later than the brief's XnGGmvpDLA0 in the same CampusX playlist (after an 83-minute lesson), so it may lean on those videos. | medium |
| `aCrALufVwZY` | [Hindi Dub] Attention in transformers, step-by-step | not shown in the search result | hindi dub | - | search-result URL https://www.youtube.com/watch?v=aCrALufVwZY (in 1 result list) | A Hindi dub of the 3Blue1Brown attention video on some channel (uploader not shown; possibly the "3Blue1Brown - Hindi" channel). Probably about 26 minutes like the original. | low |

Hindi audio track (section 1): `eMlx5fFNoYc` Attention in transformers, step-by-step | Deep Learning Chapter 6 (26.2 min); `wjZofJX0v4M` Transformers, the tech behind LLMs | Deep Learning Chapter 5 (27.2 min); `9-Jl0dxWQs8` How might LLMs store facts | Deep Learning Chapter 7 (22.7 min).

Note: Nothing in Hindi at 20 minutes or less was found. The brief's animated `eMlx5fFNoYc` has a Hindi audio track (26 min).

Also seen (backups, not ranked): `o4ZVA0TuDRg` Why is Self Attention called "Self"? | Self Attention Vs Luong Attention in Depth Lecture | CampusX (CampusX (Nitish Singh), hinglish, 22.6 min; owner's watch.js); `-tCKPl_8Xb8` Self Attention in Transformers | Deep Learning | Simple Explanation with Code! (CampusX (Nitish Singh), hinglish, 83.4 min; owner's watch.js).

### 8.2

Need: A small neural network learning (for example TensorFlow Playground). Brief has no Hindi video.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `4ICE1-Eb0oM` | What is TensorFlow Playground ? \|Explained in Hindi | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=4ICE1-Eb0oM (in 3 result lists) | Hindi tour of TensorFlow Playground, the exact tool named in the gap. Seen in three result lists. Channel and length unknown. | medium |
| `7MuiScUkboE` | Forward Propagation \| How a neural network predicts output? | CampusX (Nitish Singh) | hinglish | 15.5 | owner's watch.js, module l3-nn-basics, resource campusx-nitish-singh-100-days-of-deep-learning-ann-to-rn | Owner-checked, 15.5 minutes: how numbers flow forward through a small network. Related, but it is not a "watch it learn" demo. | low |
| `lBLW1_wOCXQ` | Neural Networks Explained Visually \|\| TensorFlow Playground Tutorial \|\| Rahul Inchal | not shown in the search result | unknown | - | search-result URL https://www.youtube.com/watch?v=lBLW1_wOCXQ (in 3 result lists) | Visual TensorFlow Playground tutorial by an Indian presenter. Language NOT confirmed by the result. | low |

Hindi audio track (section 1): `LPZh9BOjkQs` Large Language Models explained briefly (8.0 min).

Note: Google's Machine Learning Crash Course has Hindi pages with playground exercises (developers.google.com/machine-learning/crash-course/...?hl=hi appeared in a search result; not opened). The brief's `LPZh9BOjkQs` has a Hindi audio track.

Also seen (backups, not ranked): `qw7wFGgNCSU` Multi Layer Perceptron | MLP Intuition (CampusX (Nitish Singh), hinglish, 37.8 min; owner's watch.js); `X7iIKPoZ0Sw` What is a Perceptron? Perceptron Vs Neuron | Perceptron Geometric Intuition (CampusX (Nitish Singh), hinglish, 38.6 min; owner's watch.js).

### new: e and compound interest

Need: Possible new lesson.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `95Lqmfdb_Jg` | e as compound interest (Hindi) | Khan Academy India - Hindi (INFERRED from the title style "(Hindi)"/"[Hindi]"; channel not shown in the result) | hindi | - | search-result URL https://www.youtube.com/watch?v=95Lqmfdb_Jg (in 1 result list) | Exactly the proposed lesson: e reached by compounding interest more and more often. Title style of Khan Academy India Hindi. | medium |
| `m2MIpDrF7Es` | What's so special about Euler's number e? \| Chapter 5, Essence of calculus | 3Blue1Brown | english video with an official Hindi audio track (dub); track choice in an embed UNTESTED | 13.8 | playlist 'Hindi Audio Translations' (PLZHQObOWTQDNwUA5K8jpc5GSl335bX2vD) on the 3Blue1Brown channel, as listed in github.com/tamnd/3blue1brown-index, snapshot 2026-04-09 | Animated view of e with a Hindi audio track. It reaches e through derivatives of exponentials, not through compound interest, so it suits a spot after lesson 2.2. | medium |

Note: English Khan Academy originals appear in the backups. The brief's 1.3 animated video `Kas0tIxDvrg` is NOT in the Hindi audio playlist.

Also seen (backups, not ranked): `qEB6y4DklNY` Introduction to compound interest and e (search result; channel and length not shown); `XOaWIUuKRQw` 𝑒 and compound interest (search result; channel and length not shown).

### 1.5 sigma notation (extra)

Need: Sigma notation. Brief has `0RvtZhRBdwY`; a search result confirmed its title as "Summation notation (Hindi)".

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `oyXwBpXH1Qg` | Summation Notation [Hindi] | Khan Academy India - Hindi (INFERRED from the title style "(Hindi)"/"[Hindi]"; channel not shown in the result) | hindi | - | search-result URL https://www.youtube.com/watch?v=oyXwBpXH1Qg (in 1 result list) | Second Hindi version of the summation-notation lesson (search summary: carries Khan Academy text). Backup for the brief's 0RvtZhRBdwY. | medium |
| `fMNDkazS2Bg` | PART 4(B) SUMMATION NOTATION (HINDI) | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=fMNDkazS2Bg (in 1 result list) | Another Hindi sigma-notation lesson, part 4(B) of a series. Channel and length unknown. | low |

### new: reading a formula aloud

Need: Possible new lesson or part of 1.5.

| id | title | channel | language | length (min) | where seen | why it fits | confidence |
|---|---|---|---|---|---|---|---|
| `FOMMnOOU5jM` | Maths important sign\| गणित के महत्वपूर्ण चिन्ह Part_2#Pi#om#Sigma#Thita | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=FOMMnOOU5jM (in 1 result list) | Names of maths symbols in Hindi including sigma, pi, omega, theta (per title tags and search summary). A list of names, not practice in reading a formula. | low |
| `xHaULA7eCrk` | महत्वपूर्ण गणितीय संकेत एवं नाम(हिंदी) \|\| Mathematical symbols name with meaning in Hindi | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=xHaULA7eCrk (in 1 result list) | Important mathematical symbols with their names and meaning, Hindi title. Same limit. | low |
| `pb0GXAh-L34` | Maths All Symbols Name In Hindi & English l गणित के संकेत और उनका नाम l ganit ke symbols l #symbol | not shown in the search result | hindi (per title) | - | search-result URL https://www.youtube.com/watch?v=pb0GXAh-L34 (in 1 result list) | All maths symbols with Hindi and English names. Same limit. | low |

Note: No Hindi video that teaches reading a formula aloud was found; only lists of symbol names (exam-prep style). In the owner's list, `H0_3SJh4Rqs` (MLP Notation, CampusX, 13.4 min) is already the brief's 3.5 video.

Also seen (backups, not ranked): `CBKcorx8Ck4` Mathematical Symbols Name In Hindi & English (search result; channel and length not shown); `ifTl7QNcQlI` गणित के चिन्ह (search result; channel and length not shown); `_pgEpd0_xGk` All Math symbols in hindi (search result; channel and length not shown); `XF2GmkC-ZS4` MATH Symbols : Useful list of mathematical Symbols in hindi (search result; channel and length not shown); `YuH_qItzG68` Mathematical Symbols with names || Math Symbols name in hindi, Mathematics all Symbols name with PDF (search result; channel and length not shown).

### Logarithm basics (extra)

No new id. A search result confirmed the title of the brief's `A-6lgYwyQVw` as "Intro to logarithms (Hindi)". A playlist "Logarithmic functions" (`PL7eKoJuwryW5-lHVtd8CnL-7SKzTyAvxD`, a playlist id) appeared in results; its id starts like the playlist "Khan for Educators (Hindi)" (`PL7eKoJuwryW4NvmzHKjZfEaFKXvhrqMGa`), which suggests the Khan Academy India Hindi channel (inference, UNVERIFIED). The builder can take more logarithm lessons from that playlist once YouTube is reachable.

### 2.1 (extra, not a gap)

Also seen: `1OgbZOmj-DQ` Derivative as a concept [Hindi] (search result; channel and length not shown). It may be a second Hindi version of the brief's `l030s9juTRs`.

## 3. Facts from the owner's list that help with start-end windows

The brief asks for a start and end time for any video over 20 minutes. These long Hindi videos are owner-checked, so a window inside them is the lowest-risk way to meet the 20-minute target where no short video was confirmed. Lengths below are computed from the seconds in `watch.js`.

| lesson | id | title | channel | length (min) |
|---|---|---|---|---|
| 2.5 | `Aym1Gx2wVK4` | Hindi Machine Learning Tutorial 4 - Gradient Descent and Cost Function | Codebasics Hindi (Dhaval Patel) | 28.7 |
| 2.6 | `6M1wWQmcUjQ` | Backpropagation in Deep Learning \| Part 1 \| The What? | CampusX (Nitish Singh) | 54.3 |
| 3.3 | `7IV56bGTJTQ` | Linear Algebra Part 3 \| Matrices Intuition | CampusX (Nitish Singh) | 130.0 |
| 6.1 | `Z8noL_0M4tw` | Softmax Regression \|\| Multinomial Logistic Regression \|\| Logistic Regression Part 6 | CampusX (Nitish Singh) | 38.4 |
| 6.2 | `IZnno-dKgVQ` | Decision Trees Geometric Intuition \| Entropy \| Gini impurity \| Information Gain | CampusX (Nitish Singh) | 58.5 |
| 6.3 | `6bXOo0sxY5c` | Logistic Regression Part 4 \| Loss Function \| Maximum Likelihood \| Binary Cross Entropy | CampusX (Nitish Singh) | 29.1 |
| 7.2 / 3.7 | `SrYXAd4nMvQ` | Finetuning LLM- LoRA And QLoRA Techniques- Krish Naik Hindi | Krish Naik Hindi | 26.9 |
| 7.3 | `YcAYmIFtA0o` | Ollama Masterclass 2026: Run Powerful Local LLMs with Ollama (3-Hour Full Course) \| CampusX | CampusX (Nitish Singh) | 169.7 |
| 8.1 | `XnGGmvpDLA0` | What is Self Attention \| Transformers Part 2 \| CampusX | CampusX (Nitish Singh) | 23.4 |

The start and end times themselves could not be worked out here (no transcripts, YouTube blocked).

Other facts, all VERIFIED by code over the two data files: `watch.js` has 1,345 videos in 27 modules (589 Hinglish, 7 Hindi, 578 Indian English, 171 English by the `resources.js` language tag). 25 of the 64 video ids in the brief's table are not in `watch.js` (by channel as named in the brief: Khan Academy India 7 of 7; StatQuest 6 of 9; 3Blue1Brown 5 of 20; Khan Academy 2 of 2; Luis Serrano 1 of 1; 5 Minutes Engineering 1 of 1; Learn at one click 1 of 1; Computerphile 1 of 1; Efficient NLP 1 of 1), so "owner-checked" does not cover them. The missing ids: `wRx1IkzocJs`, `aRTXF_ScUeE`, `Upws1n4SPKU`, `Kas0tIxDvrg`, `A-6lgYwyQVw`, `VSi0Z04fWj0`, `0RvtZhRBdwY`, `l030s9juTRs`, `WUvTyaaNkzM`, `AXqhWeUEtQU`, `tIpKfDc295M`, `rfG8ce4nNh0`, `e9U0QAFbfLI`, `DG7YTlGnCEo`, `OpmEm4PgLpU`, `Fv_LGQKgWi0`, `8idr1WZ1A7Q`, `SzZ6GpcfoQY`, `KpKog-L9veg`, `YtebGVx-Fxw`, `v68zYyaEmEA`, `6ArSys5qHAU`, `aMss35B7PJk`, `PZRI1IfStY0`, `UcwDgsMgTu4`. (`WUvTyaaNkzM` does appear in `resources.js` as the video of one resource.) `resources.js` also names three Hindi playlists that `watch.js` does not list video by video: Dr. Gajendra Purohit "Calculus - Engineering Mathematics for GATE" (`PLU6SqdYcYsfIiBE81kdYJiXDdZ2JdVKGS`), the Krish Naik Hindi deep-learning playlist (`PLTDARY42LDV4Ic6ZPHIh_CdlPwkKDJmpk`, only Tutorials 2 and 4 are in `watch.js`), and the Digital Daru linear-algebra playlist (`PLPzjifo9TUNWV8VNjq4MYuNUxuqk3pq11`).

## 4. Method and limits

- 114 web searches were run, most limited to youtube.com. The search tool is US-based and leans English; Hindi videos surfaced best with one quoted phrase per query and the suffixes "(Hindi)", "[Hindi]", "(Hinglish)" or "in Hindi". Searching for a video id itself returns nothing useful, so ids could not be cross-checked that way.
- A search result gives a title and a URL. Where a channel name or a language is quoted "per search summary", it comes from the tool's own written summary of the results, which is weaker evidence than the title.
- The one upload date seen: the search metadata for `yHQ5-8WXBs8` said "2709 days ago", which is about 2019-07-24 if counted from 2026-12-23 (approximate).
- Not used: YouTube, its oEmbed endpoint, vidIQ, any blocked site. archive.org had no record for the four ids tried.
- Working files: `<scratch>/research/hindi-video-tmp/hits.tsv` (search log), `<scratch>/research/hindi-video-tmp/seen_titles.json` (every id seen in a search result with its title, URL and query), `<scratch>/research/hindi-video-tmp/watch_flat.json` (the owner's list, flattened).

## 5. Gaps still open

- **Audio-track test.** Nobody has confirmed that the Hindi track plays, or can be chosen, inside an embedded player. Until that is tested, section 1 is a lead, not a solution.
- **2.4 partial derivative and gradient.** Only university-style lectures found; none aimed at a beginner. No Khan Academy India Hindi video on this was found.
- **2.5 gradient descent, 20 minutes or less.** Three low-confidence search hits with unknown length. Otherwise use a window in `Aym1Gx2wVK4`.
- **2.7 integral as area.** One good-looking Class 11 hit (`96XStail3IE`); no Khan Academy India Hindi intro found.
- **3.3 linear transformation, short and in Hindi.** No Hindi-original video with the right picture. Depends on the audio-track test or on a window in the 130-minute video.
- **3.7 low-rank approximation.** No Hindi video on SVD image compression. LoRA is covered only inside the 27-minute Krish Naik Hindi video.
- **6.2 entropy and information.** No beginner Hindi video; engineering-course lectures or a window in a 58.5-minute decision-tree video.
- **6.3 cross-entropy, short and in Hindi.** Not found.
- **7.2 quantization, short and in Hindi.** Not found.
- **7.3 model memory.** No Hindi video does the arithmetic; Hindi hits are set-up guides. English leads only.
- **8.1 attention, 20 minutes or less.** Closest is `5ZgGuujZSbs` at 20.9 minutes.
- **Reading a formula aloud.** No such Hindi lesson found; only lists of symbol names. The site may need to teach this itself.
- **For every search-only id:** channel, length, whether it still exists, whether it allows embedding, and the quality of the Hindi are all unchecked.
- **Start and end times** for the long owner-checked videos are not worked out.
