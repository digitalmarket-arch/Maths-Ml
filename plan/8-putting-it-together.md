# Part 8: संगम (putting it together)

Read `PLAN.md` and `plan/0-shared.md` first: they explain the page, the shared pieces and the marks (`«…»`, `{key=value}`, "done when"). Lesson 2.1 in `plan/2-calculus.md` is the model for shape and care. Words come from `plan/glossary.md`.

What this part is for: the pieces of parts 1 to 7 work together. One step of a language model by hand (8.1), a network that learns in front of the reader (8.2), and the same network in fewer bits (8.3).

| Lesson | Folder | Road | One idea |
|---|---|---|---|
| 8.1 किस शब्द पर कितना ध्यान: अवधान | `lessons/8-1-attention/` | main | Likeness becomes shares, shares mix the words |
| 8.2 17 संख्याएँ जो सीखती हैं: छोटा नेटवर्क | `lessons/8-2-tiny-network/` | main | Seventeen numbers, four steps, again and again |
| 8.3 वही नेटवर्क, कम बिट में | `lessons/8-3-shrink-the-network/` | main | Down to some number of bits almost nothing is lost, then much |

8.1 is built in stage 8 (after part 6), 8.2, 8.3 and the two pages at the end of this file in stage 9. Each lesson names one outside source under «स्वयं मिलाइए» (list: the sources page, `plan/7-numbers-and-memory.md`). All numbers of 8.2 and 8.3 come from `assets/js/maths/tinynet.js`; its known answers are in `plan/0-shared.md`, section 6.3. In the video tables "title only" means: start it once and see that it fits.

---

## 8.1 किस शब्द पर कितना ध्यान: अवधान

- Folder `lessons/8-1-attention/` · Stage 8 · Main road
- Under the title: «अवधान · attention · अटेंशन». Time: «लगभग 30 मिनट करने में, 17 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can work out, by hand, how much one word looks at three words, and what it takes from them. Needs 3.2 and 6.1. Reminder card:

> **याद कीजिए: अदिश गुणनफल और सॉफ़्टमैक्स**
> (1, 0) · (1, 1) = 1 + 0 = 1 है: दो सूचियाँ कितनी मिलती हैं।
> सॉफ़्टमैक्स स्कोर को भागों में बदलता है, जिनका योग 1 है।

### 2. Opening question

> ‘कल वर्षा होगी’ और ‘कल वर्षा हुई’: दोनों में ‘कल’ है।
> ‘कल’ का अर्थ आने वाला दिन है या बीता हुआ, यह किस शब्द से पता चलता है? पहले अनुमान लगाइए।

Buttons: «‘कल’ से ही», «‘वर्षा’ से», «‘होगी’ या ‘हुई’ से» (right).

### 3. Experiment

**Picture.** The sentence «कल वर्षा होगी» in large letters. From the chosen word a band runs to each of the three words, itself included; the band is as thick as its share, and the share stands beside it. Below, a small grid: each word's key as a fixed arrow with the word at its tip, and the query of the chosen word as an arrow with a handle. At the bottom one bar of full width, cut into the three shares.

**Controls.** (1) Tap a word of the sentence: it becomes the word that looks, and q goes to its own place: कल (1, 0), वर्षा (0, 1), होगी (1, 1). (2) The tip of the arrow q, whole steps from −4 to 4. (3) Button «‘वर्षा’ और ‘होगी’ का स्थान बदलिए». Also «पहले जैसा». View chip «मिला हुआ सदिश»: shows the three value arrows shortened by their shares and joined end to end.

`START = { word: 'कल', q: [1, 0], order: ['कल', 'वर्षा', 'होगी'], mix: false }`. `derive`: `r = look(q, order)`, `share(w)` = the weight of the word w.

**Read-outs:** «कल: 40.1%», «वर्षा: 19.8%», «होगी: 40.1%». Label: «काल्पनिक संख्याएँ, केवल दो घटक».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «‘वर्षा’ और ‘होगी’ का स्थान बदल दें, तो उनके भाग का क्या होगा? पहले चुनिए, फिर बटन दबाइए।» chips «भाग शब्द के साथ जाएगा», «भाग अपने स्थान पर रहेगा», «तीनों बराबर होंगे» | `memo.predicted !== undefined && order.join() === 'कल,होगी,वर्षा' && q.join() === '1,0'` | predicted word; swapped order | word: «कार्य 1 पूर्ण: भाग शब्द के साथ गया, जैसा आपने चुना था।» other: «कार्य 1 पूर्ण: भाग शब्द के साथ गया। अवधान केवल समानता देखता है, क्रम नहीं। इसलिए वास्तविक मॉडल शब्द का स्थान अलग से बताते हैं।» |
| 2 | «q को ऐसा घुमाइए कि ‘वर्षा’ को आधे से अधिक भाग मिले।» | `share('वर्षा') > 0.5` | `{q:[-1,1]}` | «कार्य 2 पूर्ण: ‘वर्षा’ को {part}% मिला। q जिस कुंजी की ओर मुड़े, भाग उसी को जाता है।» |
| 3 | «q की दिशा (1, 0) वाली ही रखिए, पर उसे लंबा कीजिए। ‘वर्षा’ का भाग 5% से नीचे लाइए।» | `q[1] === 0 && q[0] > 0 && share('वर्षा') < 0.05` | `{q:[4,0]}` | «कार्य 3 पूर्ण: दिशा वही, पर {l1=20}% से {l2=2.9}% रह गया। बड़े स्कोर सॉफ़्टमैक्स को तीखा कर देते हैं।» |

Hints: 1 «पहले चुनिए, फिर बटन दबाकर पट्टियों की मोटाई देखिए।» · 2 «‘वर्षा’ की कुंजी सीधी ऊपर है, पर ‘होगी’ भी ऊपर झुकी है। उससे थोड़ा हटिए।» · 3 «नोक को दाईं ओर सीधे खिसकाते जाइए।»

**क्या हुआ**

1. `{q:[1,0]}`; lights the key arrows.
   > हर शब्द के तीन सदिश बनते हैं। **क्वेरी** q (query): मैं क्या ढूँढ रहा हूँ। **कुंजी** k (key): मेरे पास क्या है। **मान-सदिश** v (value): मुझसे क्या लिया जाए।
2. the same; lights the scores.
   > ‘कल’ की q का हर शब्द की k से अदिश गुणनफल लिया: 1, 0 और 1 मिले। फिर उन्हें √2 से भाग दिया, क्योंकि सदिश में 2 घटक हैं।
3. the same; lights the bar.
   > सॉफ़्टमैक्स ने इन्हें भागों में बदला: {a1=0.401}, {a2=0.198} और {a3=0.401} मिले। इन्हें **अवधान भार** (attention weight) कहते हैं।
4. `{q:[1,0], mix:true}`; lights the joined arrows.
   > अब हर v को उसके भाग से गुणा करके जोड़ते हैं। परिणाम ({m1=0.80}, {m2=0.60}) है। ‘कल’ का नया सदिश अपने आसपास के शब्दों को जानता है। यही **अवधान** (attention) है।
   > अब ‘होगी’ छुइए। उसकी q (1, 1) है, और वह सबसे अधिक भाग स्वयं को देता है: {o3=0.503}.
5. `{q:[4,0]}`; lights the thin band.
   > √d से भाग देने का कारण भी यहीं है। घटक सैकड़ों हों, तो गुणनफल बड़े हो जाते हैं। तब सारा भाग एक ही शब्द को मिलने लगता है।
6. The guess. All end with: > ‘होगी’ बताता है कि दिन आने वाला है। मॉडल को भी वह शब्द देखना पड़ता है, और अवधान यही करता है।
   - verb: > आपने अंतिम शब्द चुना था, और अर्थ वहीं से आता है।
   - itself: > आपने ‘कल’ चुना था। हिंदी में यह दोनों दिनों के लिए आता है, इसलिए अकेला पर्याप्त नहीं।
   - rain: > आपने ‘वर्षा’ चुना था। वह दोनों वाक्यों में एक जैसा है, इसलिए अंतर नहीं बता सकता।
   - none: > अर्थ प्रायः दूसरे शब्दों से खुलता है।

Steps 1, 2 and 3 end with a small link to the lesson they use: सदिश → 3.1, अदिश गुणनफल → 3.2, सॉफ़्टमैक्स → 6.1.
Text hidden: bands between words grow and shrink as one arrow turns towards or away from the others.
Honesty line: > यहाँ संख्याएँ हाथ से चुनी गई हैं। वास्तविक मॉडल में q, k और v सीखे हुए आव्यूहों से बनते हैं। GPT जैसे मॉडल केवल पहले आए शब्द देखते हैं: वहाँ ‘होगी’, ‘कल’ को देख सकता है, उलटा नहीं।

### 4. Formula

```
\hi{अवधान भार} = \operatorname{softmax}\!\left(\dfrac{\inp{q} \cdot k}{\sqrt{d}}\right)
```

> **ऐसे पढ़िए:** अवधान भार बराबर सॉफ़्टमैक्स, कोष्ठक में क्यू डॉट के, बटा वर्गमूल डी।
>
> समानता नापिए, थोड़ा छोटा कीजिए, भागों में बदलिए। फिर उन भागों से मान-सदिश मिलाइए।

| Symbol | Meaning shown on the page |
|---|---|
| `q` | क्वेरी: देखने वाला शब्द क्या ढूँढ रहा है |
| `k` | कुंजी: हर शब्द अपने बारे में क्या बताता है |
| `v` | मान-सदिश: उस शब्द से क्या लिया जाता है |
| `d` | q और k के घटकों की गिनती |
| `softmax` | स्कोर को भागों में बदलता है (पाठ 6.1) |

### 5. By hand

**Worked example.**
> q = (1, 0) है। कुंजियाँ (1, 0), (0, 1), (1, 1) हैं, और मान-सदिश भी वही हैं। भार और मिला हुआ सदिश निकालिए।

1. > गुणनफल: 1, 0 और 1
2. > √2 से भाग: {s=0.71}, 0 और 0.71
3. > e की घातें: {e1=2.03}, 1 और 2.03, जिनका योग {tot=5.06} है।
4. > भार: 0.401, 0.198 और 0.401
5. > मिला हुआ सदिश: 0.401 × (1, 0) + 0.198 × (0, 1) + 0.401 × (1, 1), लगभग (0.80, 0.60)

**Practice.** The card shows e^0.71 = 2.03 and e⁰ = 1.
> अब q = (0, 1) है, कुंजियाँ वही हैं। पहले शब्द का भार कितना है? (तीन दशमलव तक)

Right: {p=0.198} (accept ±0.005). Mistakes: {pa=0.401} → «यह दूसरे और तीसरे शब्द का भार है। पहले का गुणनफल 0 है।» · 0 → «स्कोर 0 है, पर e⁰ = 1 होता है। इसलिए भार 0 नहीं।» · 0.333 → «तीनों स्कोर बराबर नहीं हैं।» · else → «गुणनफल 0, 1, 1 हैं। √2 से भाग दीजिए, फिर सॉफ़्टमैक्स।»
Solution: > घातें 1, 2.03 और 2.03 हैं, योग 5.06 है। 1 ÷ 5.06 = 0.198 है।

### 6. Where in AI

Station `attention`.
> बड़े मॉडल में ऐसी कई इकाइयाँ साथ चलती हैं, जिन्हें **हेड** (head) कहते हैं। एक हेड क्रिया ढूँढता है, दूसरा सर्वनाम का नाम। हर परत में यह फिर से होता है।

«और जानना हो तो»: > पाठ 7.3 की बातचीत वाली स्मृति यहीं से आती है। हर परत हर टोकन के k और v सहेजती है। इसलिए बाइट = 2 × परतें × हेड × हेड का आकार × 2 हैं।
> Llama 3.2 के छोटे मॉडल में 2 × 16 × 8 × 64 × 2 = {kv=32,768} बाइट प्रति टोकन हैं। Llama 2 के 7 अरब वाले मॉडल में 2 × 32 × 32 × 128 × 2 = {kv7=5,24,288} बाइट हैं।

«स्वयं मिलाइए»: > `poloclub.github.io/transformer-explainer` पर एक वाक्य लिखिए और ‘Attention’ खोलिए। वहाँ भी q और k का गुणनफल, भाग, और सॉफ़्टमैक्स इसी क्रम में दिखेंगे। सूत्र मूल शोधपत्र arXiv 1706.03762 के भाग 3.2.1 में है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `XnGGmvpDLA0` | What is Self Attention \| Transformers Part 2 \| CampusX | CampusX | हिंदी (अंग्रेज़ी शब्दों के साथ) | 23:21 | 1:50 to 11:41 | «देखिए कि एक ही शब्द को अलग वाक्यों में अलग अर्थ क्यों चाहिए।» | chapter titles |
| main, animated | `eMlx5fFNoYc` | Attention in transformers, step-by-step \| Deep Learning Chapter 6 | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 26:10 | 4:29 to 11:08 | «देखिए कि अदिश गुणनफलों की तालिका सॉफ़्टमैक्स से गुज़रती है।» | transcript read |
| extra | `aCrALufVwZY` | [Hindi Dub] Attention in transformers, step-by-step \| DL6 | 3Blue1Brown हिंदी | हिंदी | 26:10 | 4:29 to 11:08 | «वही वीडियो हिंदी आवाज़ में।» | chapter titles |

### 8. Check

**Q1** > एक शब्द की q का दो कुंजियों से गुणनफल बराबर है। दोनों को कितना-कितना भार मिलेगा?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=0.50} | yes | «स्कोर बराबर हों, तो सॉफ़्टमैक्स बराबर बाँटता है, और योग 1 रहता है।» |
| «1» | no | «तब योग 2 हो जाता।» |
| «0» | no | «सॉफ़्टमैक्स किसी को ठीक 0 नहीं देता।» |

**Q2** > अवधान भार किस पर लगाए जाते हैं?

| Option | Right? | Explanation shown |
|---|---|---|
| «मान-सदिशों v पर, फिर उन्हें जोड़ा जाता है» | yes | «q और k केवल यह निश्चित करते हैं कि किससे कितना लेना है। लिया v जाता है।» |
| «कुंजियों k पर» | no | «कुंजी मिलान के लिए थी। मिलान के बाद v काम आता है।» |
| «शब्द के अक्षरों पर» | no | «मॉडल अक्षर नहीं, सदिश देखता है।» |

**Q3** > √d से भाग क्यों देते हैं?

| Option | Right? | Explanation shown |
|---|---|---|
| «ताकि बड़े सदिशों में स्कोर बहुत बड़े न हों और भाग एक ही शब्द को न मिल जाए» | yes | «कार्य 3 में यही देखा: लंबा q, तीखा भाग। यहाँ भाग न देते, तो ‘वर्षा’ को 0.198 के स्थान पर {raw=0.155} मिलता।» |
| «ताकि भारों का योग 1 हो» | no | «वह काम सॉफ़्टमैक्स स्वयं करता है।» |
| «ताकि शब्दों का क्रम पता चले» | no | «क्रम अलग से बताया जाता है। भाग देने से उसका संबंध नहीं।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const KEYS = { 'कल': [1, 0], 'वर्षा': [0, 1], 'होगी': [1, 1] };
const look = (q, order = ['कल', 'वर्षा', 'होगी']) => attend(q, order.map(w => KEYS[w]), order.map(w => KEYS[w]));
const LLAMA = { layers: 16, kvHeads: 8, headSize: 64 };
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| s | `1 / Math.sqrt(2)` | 0.7071067812 | 0.71 |
| e1 | `Math.exp(1 / Math.sqrt(2))` | 2.028114982 | 2.03 |
| tot | `2 * Math.exp(1 / Math.sqrt(2)) + 1` | 5.056229963 | 5.06 |
| a1 | `look([1, 0]).weights[0]` | 0.4011120927 | 0.401 |
| a2 | `look([1, 0]).weights[1]` | 0.1977758146 | 0.198 |
| a3 | `look([1, 0]).weights[2]` | 0.4011120927 | 0.401 |
| m1 | `look([1, 0]).mixed[0]` | 0.8022241854 | 0.80 |
| m2 | `look([1, 0]).mixed[1]` | 0.5988879073 | 0.60 |
| o3 | `look([1, 1]).weights[2]` | 0.5034898435 | 0.503 |
| w2 | `100 * look([-1, 1]).weights[1]` | 57.59753452 | 58 |
| l2 | `100 * look([4, 0]).weights[1]` | 2.870457074 | 2.9 |
| l1 | `100 * look([1, 0]).weights[1]` | 19.77758146 | 20 |
| p | `look([0, 1]).weights[0]` | 0.1977758146 | 0.198 |
| pa | `look([0, 1]).weights[1]` | 0.4011120927 | 0.401 |
| raw | `softmax([1, 0, 1])[1]` | 0.1553624035 | 0.155 |
| kv | `kvBytesPerToken(LLAMA)` | 32768 | 32,768 |
| kv7 | `kvBytesPerToken({ layers: 32, kvHeads: 32, headSize: 128 })` | 524288 | 5,24,288 |
| q1 | `softmax([1, 1])[0]` | 0.5 | 0.50 |

These are true (each is a test):

- `look([1, 0], ['कल', 'होगी', 'वर्षा']).weights[2] === look([1, 0]).weights[1]`
- `look([-1, 1]).weights[1] > 0.5 && look([4, 0]).weights[1] < 0.05 && look([3, 0]).weights[1] > 0.05`

Given: the three keys (also used as values), the start query, the shapes of the two models. The witness of task 2 gives ‘वर्षा’ {w2=58}%. No task is done at `START`; task 1 needs q = (1, 0).

### 10. Closing

> **एक पंक्ति में:** अवधान में हर शब्द समानता नापकर भाग बनाता है। उन्हीं भागों से वह दूसरे शब्दों का अर्थ लेता है।
> **शब्द का मूल:** अवधान = अव + धा (रखना) + अन - "मन को एक स्थान पर रखना, ध्यान"
> **अगला पाठ:** 8.2 17 संख्याएँ जो सीखती हैं: छोटा नेटवर्क

---

## 8.2 17 संख्याएँ जो सीखती हैं: छोटा नेटवर्क

- Folder `lessons/8-2-tiny-network/` · Stage 9 · Main road
- Under the title: «न्यूरल नेटवर्क · neural network». Time: «लगभग 30 मिनट करने में, 17 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader has watched a network learn and can name the four steps that repeat. Needs 2.6, 3.5 and 6.3. Reminder card:

> **याद कीजिए: एक कदम में भार कहाँ जाता है?**
> ढाल की उलटी दिशा में: नया भार = भार − दर × ढाल। हानि ढलान पर नीचे उतरती है।

### 2. Opening question

> कुछ बिंदु बीच में हैं, कुछ बाहर। एक छोटे नेटवर्क में केवल 17 संख्याएँ हैं।
> क्या वह सीख लेगा कि बिंदु भीतर है या बाहर, जबकि नियम उसे कोई नहीं बताता? पहले अनुमान लगाइए।

Buttons: «नहीं, नियम लिखकर देना होगा», «हाँ, उदाहरणों से» (right), «हाँ, पर इतनी थोड़ी संख्याओं से नहीं».

### 3. Experiment

**Picture.** Left: a square with 60 points, 30 inner ones as discs and 30 outer ones as rings; behind them a soft field of 24 × 24 cells, shaded by how sure the network is that a point there is an inner one. Right: the network itself: 2 inputs, 4 neurons, 1 output, with 12 wires and 5 bias diamonds; a wire is as thick as its weight is large, solid when positive, dashed when negative. Below: the loss as a curve over the steps.

**Controls.** (1) Buttons «एक कदम» and «चलाइए» / «रोकिए» (10 steps a second; with reduced motion 10 steps at a press). (2) Tapping a wire or a diamond: a small card shows its value, its average slope over all 60 points and where the next step takes it. (3) Chips «आरंभ: सामान्य», «आरंभ: अटकने वाला». Also «पहले जैसा».

`START = { seed: 65, steps: 0, wire: null }`; the second chip sets `seed: 2`. `derive`: `net = trained(seed, steps)` (keep the last net and take one step from it, do not start again), `right`, `loss`, `slopes`. The run stops by itself at 600 steps.

**Read-outs:** «कदम: 0», «सही: 26 / 60», «हानि: 0.73», and once under the network «17 प्राचल, 68 बाइट».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «एक तार छुइए। कार्ड पर उसकी ढाल पढ़कर बताइए: अगले कदम में यह भार बढ़ेगा या घटेगा? फिर ‘एक कदम’ दबाइए।» chips «बढ़ेगा», «घटेगा» | `memo.direction !== undefined && wire !== null && steps >= 1` | wire first of layer 1, direction up, steps 1 | right: «कार्य 1 पूर्ण: {before} से {after} हुआ, जैसा आपने कहा था।» other: «कार्य 1 पूर्ण: {before} से {after} हुआ। ढाल {slope} थी, और कदम सदा उसकी उलटी दिशा में जाता है।» |
| 2 | «अब चलाइए और ऐसे रोकिए कि कम से कम 59 बिंदु सही हों।» | `seed === 65 && right >= 59` | `{steps:98}` | «कार्य 2 पूर्ण: {steps} कदमों में {right} सही। किसी ने नहीं बताया कि सीमा गोल है। वह 60 उदाहरणों से बनी।» |
| 3 | «‘आरंभ: अटकने वाला’ चुनिए और 300 कदम चलाइए। हानि का क्या हुआ?» buttons «0 तक पहुँची», «बीच में ठहर गई», «बढ़ने लगी» | `seed === 2 && steps >= 300 && memo.answer === 'stuck'` | `{seed:2, steps:300}`, answer stuck | «कार्य 3 पूर्ण: {s300=47} सही पर ठहर गया। 600 कदमों पर भी {s600=47} ही रहते हैं। अच्छा आरंभ भी आवश्यक है, इसलिए वास्तविक मॉडल सोच-समझकर आरंभ करते हैं।» |

Replies in task 3 for the other two: «नीचे वाली हानि की रेखा फिर देखिए।»
Hints: 1 «ढाल ऋण हो, तो भार बढ़ता है। ढाल धन हो, तो घटता है।» · 2 «‘चलाइए’ दबाइए। लगभग 100 कदम लगते हैं।» · 3 «अंतिम चिप चुनिए, चलाइए और हानि की रेखा देखिए।»

**क्या हुआ**

1. `{seed:65, steps:0}`; lights the field.
   > आरंभ में 17 प्राचल यादृच्छिक हैं, और बायस 0 हैं। 60 में से {r0=26} बिंदु सही हैं, जो अनुमान लगाने जैसा ही है। हानि {L0=0.73} है।
2. steps 1; lights the wires one after another.
   > अंतिम योग z को **सिग्मॉइड** (sigmoid) 0 और 1 के बीच की प्रायिकता p में बदलता है। यही नेटवर्क का उत्तर है।
   > हर कदम में चार काम होते हैं। पहला, आगे की गणना: हर बिंदु पर उत्तर। दूसरा, हानि: कितनी भूल हुई। तीसरा, पश्चप्रसार: हर प्राचल की ढाल। चौथा, छोटा कदम।
3. `{steps:20}` then `{steps:100}`; lights the loss curve.
   > 20 कदमों पर {r20=55} सही और हानि {L20=0.44} है। 100 पर {r100=59} सही और हानि {L100=0.13} है। सीमा धीरे-धीरे मुड़ती जाती है।
4. `{steps:300}`; lights the four sides of the border.
   > 300 कदमों पर {r300=60} सही हैं और हानि {L300=0.02} है। हर न्यूरॉन एक ओर से रोक लगाता है, और चारों मिलकर बीच को घेर लेते हैं।
   > बिंदुओं को दो श्रेणियों में रखना **वर्गीकरण** (classification) है। कितने प्रतिशत सही निकले, वह **सटीकता** (accuracy) है: यहाँ 100%.
5. The guess. All end with: > नियम किसी ने नहीं लिखा। केवल इतना बताया गया कि हर बिंदु भीतर वाला है या बाहर वाला। शेष काम ढाल ने किया।
   - examples: > आपने कहा था उदाहरणों से सीख लेगा, और वही हुआ।
   - rule: > आपने कहा था नियम देना होगा। वह साधारण प्रोग्राम का ढंग है। यहाँ नियम 17 संख्याओं में स्वयं बना।
   - too few: > आपने कहा था इतनी थोड़ी संख्याओं से नहीं। इस छोटे काम के लिए 17 पर्याप्त निकलीं।
   - none: > नेटवर्क को नियम नहीं, उदाहरण दिए जाते हैं।

Text hidden: a shapeless field closes around the discs step by step while the loss curve sinks; from another start it stops half way.
Honesty line: > यहाँ वही 60 बिंदु सिखाने और गिनने, दोनों में लगे हैं। वास्तविक मॉडल को सदा उन उदाहरणों पर परखा जाता है जो उसने सीखते समय नहीं देखे।

### 4. Formula

```
\prm{w} \leftarrow \prm{w} - \eta\, \slp{\dfrac{\partial L}{\partial w}} \qquad \slp{\dfrac{\partial L}{\partial z}} = \out{p} - y
```

> **ऐसे पढ़िए:** नया डब्ल्यू बराबर डब्ल्यू ऋण ईटा गुणा, डब्ल्यू की ओर हानि की ढाल। अंतिम योग पर हानि की ढाल बराबर पी ऋण वाई।
>
> पहला नियम हर प्राचल पर एक साथ लगता है। दूसरा बताता है कि पीछे की यात्रा कहाँ से चलती है: मिला उत्तर ऋण सही उत्तर।

| Symbol | Meaning shown on the page |
|---|---|
| `w` | 17 में से कोई एक प्राचल |
| `η` | ईटा: सीखने की दर, यहाँ 1 |
| `L` | हानि: 60 बिंदुओं की औसत भूल |
| `z` | अंतिम न्यूरॉन का योग |
| `p` | नेटवर्क का उत्तर: p = 1 ÷ (1 + e⁻ᶻ), भीतर होने की प्रायिकता |
| `y` | सही उत्तर: भीतर 1, बाहर 0 |

### 5. By hand

**Worked example.** (One step of the output neuron for one point.)
> आउटपुट न्यूरॉन के इनपुट h = (1, 2) हैं, भार (0.5, −0.5), बायस 0.5 है। सही उत्तर 1 है, दर 0.1 है।

1. > आगे: z = 0.5 × 1 − 0.5 × 2 + 0.5 = {z=0}, इसलिए p = 1 ÷ (1 + e⁰) = {p0=0.5} है। हानि −ln 0.5 = {l0=0.69} है।
2. > अंतिम ढाल: p − y = 0.5 − 1 = {g1=−0.5}
3. > भारों की ढाल: −0.5 × 1 = −0.5 और −0.5 × 2 = {g2=−1}, बायस की −0.5
4. > कदम: 0.5 + 0.05 = {n1=0.55}, फिर −0.5 + 0.1 = {n2=−0.4}, और बायस 0.55
5. > जाँच: अब z = {z1=0.3}, p = {p1=0.57} और हानि {l1=0.55} है। भूल घटी।

**Practice.**
> एक और बिंदु पर p = 0.5 आया, पर सही उत्तर 0 है। एक भार 0.5 है, उसका इनपुट h = 2 है, दर 0.1 है। नया भार कितना होगा?

Right: {p=0.4}. Mistakes: {pa=0.6} → «आप ढाल की दिशा में गए। उलटी दिशा में जाइए।» · {pb=0.45} → «h से गुणा करना छूट गया: ढाल 0.5 × 2 है।» · else → «ढाल = (p − y) × h, फिर भार में से दर × ढाल घटाइए।»
Solution: > ढाल (0.5 − 0) × 2 = 1 है। नया भार 0.5 − 0.1 × 1 = 0.4 है।

### 6. Where in AI

Station `step`.
> बड़े भाषा मॉडल भी इन्हीं चार कामों से सीखते हैं। अंतर केवल गिनती का है: यहाँ {n=17} प्राचल और 60 बिंदु, वहाँ अरबों प्राचल और अरबों शब्द।
> 32 बिट में ये 17 संख्याएँ {by=68} बाइट लेती हैं। अगले पाठ में इन्हें और छोटा करेंगे।

«स्वयं मिलाइए»: > `playground.tensorflow.org` खोलिए। गोल वाला डेटा, एक छिपी परत, 4 न्यूरॉन और ReLU चुनकर चलाइए। वहाँ भी सीमा इसी तरह बीच को घेरती है, और कभी-कभी अटकती भी है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `4ICE1-Eb0oM` | What is TensorFlow Playground ? \|Explained in Hindi \| | Suvhradip Ghosh | हिंदी | 8:37 | whole | «देखिए कि सीखते समय रंगीन क्षेत्र बिंदुओं के हिसाब से मुड़ता जाता है।» | title only |
| main, animated | `hfMk-kjRv4c` | I Tried Coding a Neural Network to Identify Doodles | Sebastian Lague | अंग्रेज़ी | 54:51 | 0:00 to 7:45 | «देखिए कि भार और बायस दो तरह के बिंदुओं के बीच की सीमा को खिसकाते हैं।» | chapter titles |
| extra | `CqOfi41LfDw` | The Essential Main Ideas of Neural Networks | StatQuest with Josh Starmer | अंग्रेज़ी | 18:54 | 2:01 to 7:54 | «देखिए कि हर तार पर उसका भार और बायस लिखा है।» | chapter titles |

### 8. Check

**Q1** > एक कदम में चार कामों का सही क्रम कौन-सा है?

| Option | Right? | Explanation shown |
|---|---|---|
| «आगे की गणना, हानि, ढालें, कदम» | yes | «पहले उत्तर, फिर भूल का नाप, फिर हर प्राचल की ढाल, अंत में बदलना।» |
| «कदम, हानि, ढालें, आगे की गणना» | no | «ढाल पता न हो, तो कदम किस ओर लेंगे?» |
| «हानि, आगे की गणना, कदम, ढालें» | no | «उत्तर बने बिना हानि नहीं निकल सकती।» |

**Q2** > एक प्राचल की ढाल −0.3 है और दर 1 है। अगले कदम में वह कैसे बदलेगा?

| Option | Right? | Explanation shown |
|---|---|---|
| «0.3 बढ़ेगा» | yes | «w − 1 × (−0.3) = w + 0.3 है।» |
| «0.3 घटेगा» | no | «ऋण ढाल का अर्थ है कि बढ़ाने पर हानि घटती है।» |
| «−0.3 हो जाएगा» | no | «ढाल नया मान नहीं है, केवल दिशा और तेज़ी बताती है।» |

**Q3** > अटकने वाले आरंभ से क्या पता चलता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «ढाल नीचे ले जाती है, पर सदा सबसे नीचे तक नहीं» | yes | «हानि {sL=0.46} पर धीमी पड़ गई और 600 कदमों पर भी {sL6=0.45} ही है।» |
| «ढाल का नियम टूटा हुआ है» | no | «हर कदम में हानि घटी है, केवल बहुत थोड़ी।» |
| «बिंदु बदल गए थे» | no | «बिंदु वही 60 हैं। केवल आरंभ के प्राचल अलग हैं।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const POINTS = bandData(7);
const trained = (seed, steps) => { let net = makeNet(seed); for (let i = 0; i < steps; i++) net = trainStep(net, POINTS, 1); return net; };
const look = (seed, steps) => { const r = lossAndSlopes(trained(seed, steps), POINTS); return { right: Math.round(60 * r.accuracy), loss: r.loss, slopes: r.slopes }; };
const FIRST59 = Array.from({ length: 301 }, (_, i) => i).find(i => look(65, i).right >= 59);
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| r0 | `look(65, 0).right` | same | 26 |
| L0 | `look(65, 0).loss` | 0.7283810707 | 0.73 |
| r20 | `look(65, 20).right` | same | 55 |
| L20 | `look(65, 20).loss` | 0.443893126 | 0.44 |
| r100 | `look(65, 100).right` | same | 59 |
| L100 | `look(65, 100).loss` | 0.1251070256 | 0.13 |
| r300 | `look(65, 300).right` | same | 60 |
| L300 | `look(65, 300).loss` | 0.0227986912 | 0.02 |
| f59 | `FIRST59` | same | 98 |
| s300 | `look(2, 300).right` | same | 47 |
| s600 | `look(2, 600).right` | same | 47 |
| sL | `look(2, 300).loss` | 0.460208893 | 0.46 |
| sL6 | `look(2, 600).loss` | 0.4537171494 | 0.45 |
| n | `countParameters([2, 4, 1])` | same | 17 |
| by | `countParameters([2, 4, 1]) * 4` | same | 68 |
| wa | `makeNet(65).w1[0][0]` | −0.7847278584 | −0.785 |
| wg | `look(65, 0).slopes.w1[0][0]` | −0.004906054796 | −0.005 |
| z | `0.5 * 1 - 0.5 * 2 + 0.5` | same | 0 |
| p0 | `sigmoid(0)` | same | 0.5 |
| l0 | `logLoss(sigmoid(0))` | 0.6931471806 | 0.69 |
| g1 | `sigmoid(0) - 1` | same | −0.5 |
| g2 | `(sigmoid(0) - 1) * 2` | same | −1 |
| n1 | `0.5 - 0.1 * (sigmoid(0) - 1)` | same | 0.55 |
| n2 | `-0.5 - 0.1 * (sigmoid(0) - 1) * 2` | same | −0.4 |
| z1 | `0.55 - 0.4 * 2 + 0.55` | same | 0.3 |
| p1 | `sigmoid(0.3)` | 0.5744425168 | 0.57 |
| l1 | `logLoss(sigmoid(0.3))` | 0.5543552445 | 0.55 |
| p | `0.5 - 0.1 * 0.5 * 2` | same | 0.4 |
| pa | `0.5 + 0.1 * 0.5 * 2` | same | 0.6 |
| pb | `0.5 - 0.1 * 0.5` | same | 0.45 |

These are true (each is a test):

- `look(65, 300).right === 60 && look(65, FIRST59).right >= 59`
- `look(2, 300).right < 50 && look(2, 600).right < 50`
- `[0, 50, 100, 150, 200, 250].every(i => look(65, i + 50).loss < look(65, i).loss)`

Given: `bandData(7)`, starts 65 (सामान्य) and 2 (अटकने वाला), rate 1, ReLU, the example's numbers. The first wire starts at {wa=−0.785} with average slope {wg=−0.005}, so it grows. 59 right is first reached at step {f59=98}. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** आगे की गणना, हानि, ढाल, छोटा कदम: इन्हें बार-बार दोहराने से संख्याएँ सीखती हैं।
> **अगला पाठ:** 8.3 वही नेटवर्क, कम बिट में

(No Sanskrit line: the title has no term with a confirmed root.)

---

## 8.3 वही नेटवर्क, कम बिट में

- Folder `lessons/8-3-shrink-the-network/` · Stage 9 · Main road
- Under the title: «क्वांटीकरण का फल · the same network in fewer bits». Time: «लगभग 25 मिनट करने में, 2 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader has seen for themselves where fewer bits are free and where they begin to cost. Needs 7.2 and 8.2. Reminder card:

> **याद कीजिए: क्वांटीकरण क्या करता है?**
> हर भार को पास के चिह्न पर बिठाता है। 4 बिट में, 0 के दोनों ओर 7-7 चिह्न होते हैं।

### 2. Opening question

> 8.2 का सीखा हुआ नेटवर्क 60 में से 60 बिंदु सही बताता है। उसकी 17 संख्याएँ 32 बिट की थीं।
> कितने बिट तक घटाने पर भी वह सब 60 सही रखेगा? पहले अनुमान लगाइए।

Buttons: «16 तक», «8 तक», «4 तक» (right).

### 3. Experiment

**Picture.** Two squares side by side, on a narrow screen one above the other: left the full network's field with the 60 points, right the shrunk one; points it now gets wrong wear a cross. Between them a line with the 17 numbers above and the allowed ticks below, a thin line joining each number to its tick. A small file grows or shrinks with the bytes.

**Controls.** (1) Chips «बिट»: 16, 8, 6, 5, 4, 3, 2. (2) Switch «हर परत का अपना पैमाना». (3) «पहले जैसा».

`START = { bits: 16, grouping: 'one' }`. `derive`: `small = shrink(NET, bits, grouping)`, `right`, `loss`, `bytes = 17 × bits / 8` (the scales are counted in a line below: 2 or 4 bytes more).

**Read-outs:** «संख्याएँ: {b16=34} बाइट», «सही: 60 / 60», «हानि: {full=0.023}».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «8 बिट चुनिए: संख्याओं की स्मृति 32 बिट की चौथाई रह जाएगी। कितने बिंदु सही रहेंगे? पहले चुनिए।» chips «60», «45», «30» | `memo.predicted !== undefined && bits === 8` | predicted 60; bits 8 | 60: «कार्य 1 पूर्ण: {r8=60} सही, जैसा आपने चुना था। {b32=68} बाइट से {b8=17} बाइट, और हानि {L8=0.023} ही रही।» other: «कार्य 1 पूर्ण: 60 सही रहे। 68 बाइट से 17 बाइट, और हानि 0.023 ही रही।» |
| 2 | «सबसे कम बिट खोजिए जिस पर सब 60 बिंदु अब भी सही हों। पैमाना एक ही रखिए।» | `grouping === 'one' && bits === 4 && memo.lower` | bits 3 or 2 seen, then 4 | «कार्य 2 पूर्ण: 4 बिट पर {r4=60} सही हैं, 3 बिट पर {r3=54} रह जाते हैं। गिरावट धीरे नहीं, एकाएक आती है।» |
| 3 | «3 बिट पर ही रहिए। गलत बताए गए बिंदु घटाकर केवल 1 कर दीजिए।» | `bits === 3 && right === 59` | `{bits:3, grouping:'layer'}` | «कार्य 3 पूर्ण: दूसरी परत की संख्याएँ बड़ी थीं, इसलिए पहली परत के चिह्न विरल हो गए थे। अपना पैमाना मिला, तो {r3l=59} सही हो गए।» |

`memo.lower` becomes true when 3 or 2 bits were seen with one scale.
Hints: 1 «पहले चुनिए, फिर 8 दबाइए।» · 2 «बिट घटाते जाइए, जब तक किसी बिंदु पर × न लगे। फिर एक पीछे आइए।» · 3 «स्विच ‘हर परत का अपना पैमाना’ चालू कीजिए।»

**क्या हुआ**

1. `{bits:8}`; lights the file.
   > 8 बिट पर चिह्न इतने घने हैं कि हर संख्या लगभग अपने स्थान पर रहती है। स्मृति चौथाई, उत्तर वही।
2. `{bits:4}`; lights the thin lines.
   > 4 बिट पर संख्याएँ थोड़ी खिसकीं। हानि 0.023 से {L4=0.043} हुई: नेटवर्क कम पक्का है, पर हर बिंदु अब भी सही ओर है।
3. `{bits:3}`; lights the crosses.
   > 3 बिट पर सीमा खिसककर कुछ बिंदुओं को पार कर गई। हानि {L3=0.24} हो गई। 2 बिट पर केवल {r2=36} सही बचते हैं, लगभग अनुमान जैसा।
4. `{bits:3, grouping:'layer'}`; lights the two rows of ticks.
   > पहली परत की सबसे बड़ी संख्या {top1=3.62} है, दूसरी की {top=4.95} है। अपना-अपना पैमाना देने पर हानि {L3l=0.048} रह गई।
5. The guess. All end with: > यह नेटवर्क 4 बिट तक सब 60 सही रखता है। कारण: उसे बारीक संख्याएँ नहीं, सही ओर की सीमा चाहिए।
   - 4: > आपका अनुमान 4 बिट था, और वही निकला।
   - 8: > आपका अनुमान 8 बिट था। वहाँ सब ठीक है, और नीचे भी स्थान बचा था।
   - 16: > आपका अनुमान 16 बिट था। वहाँ तो हानि बदली भी नहीं।
   - none: > घटाकर देखिए कि पहला × कब लगता है।

Text hidden: a sharp picture stays the same for several taps, then crosses appear at once.
Honesty line: > इस नेटवर्क में केवल 17 संख्याएँ हैं, इसलिए हर एक का भार बड़ा है। बड़े मॉडल में अरबों हैं और वे एक-दूसरे की भूल ढक लेते हैं। उनके लिए सीमा नापकर ही पता चलती है।

### 4. Formula

```
\hi{बाइट} = \dfrac{\prm{17} \times \hi{बिट}}{8} \qquad \prm{w} \approx q \times s
```

> **ऐसे पढ़िए:** बाइट बराबर सत्रह गुणा बिट, बटा आठ। डब्ल्यू लगभग बराबर क्यू गुणा एस।
>
> पहला सूत्र बताता है कितना बचा, दूसरा बताता है कितना खिसका। दोनों पहले आ चुके हैं: पाठ 7.3 और 7.2 में।

| Symbol | Meaning shown on the page |
|---|---|
| 17 | इस नेटवर्क के प्राचल |
| `w` | उनमें से कोई एक |
| `q` | फ़ाइल में रखा छोटा पूर्णांक |
| `s` | स्तर-अंतर: दो चिह्नों की दूरी |

### 5. By hand

**Worked example.** (One real weight of this network.)
> एक भार {w=3.62} है। नेटवर्क की सबसे बड़ी संख्या 4.95 है। उसे 4 बिट में रखिए।

1. > स्तर-अंतर: 4.95 ÷ 7 = {st=0.71}
2. > 3.62 ÷ 0.71 = {qv=5.1}, निकटतम पूर्णांक {q=5} है।
3. > पढ़ने पर: 5 × 0.71, लगभग {back=3.54} मिला। भार 0.1 से भी कम खिसका।
4. > पूरी फ़ाइल: 17 × 4 ÷ 8 = {b4=8.5} बाइट, और पैमाने के लिए 2 बाइट।

**Practice.**
> इसी नेटवर्क की 17 संख्याएँ 6 बिट में रखें, तो कितने बाइट लगेंगे (पैमाना छोड़कर)?

Right: {p=12.75} (accept 12.8 and 13). Mistakes: {pa=102} → «ये बिट हैं। 8 से भाग देना शेष है।» · {pb=22.7} → «गुणा बिट से और भाग 8 से होता है, उलटा नहीं।» · else → «17 × 6 निकालिए, फिर 8 से भाग दीजिए।»
Solution: > 17 × 6 = 102 बिट, और 102 ÷ 8 = 12.75 बाइट होते हैं।

### 6. Where in AI

Station `memory`.
> पाठ 7.2 की तालिका में भी यही आकार था: 8 बिट पर लगभग कोई अंतर नहीं, 4 से 5 बिट पर थोड़ा, 3 बिट के नीचे बहुत। छोटे नेटवर्क और बड़े मॉडल में ढंग वही है, सीमा अलग है।

«स्वयं मिलाइए»: > llama.cpp के `tools/perplexity` की README में Llama 3 के 8 अरब वाले मॉडल की पूरी तालिका है। वहाँ देखिए कि q8_0, q4_K_M और q2_K में भूल कैसे बढ़ती है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, animated | `3njmCo_gl3k` | LLM Quantization Explained: 16-Bit to 4-Bit | SKILLii | अंग्रेज़ी | 16:46 | 13:40 to 15:50 | «सुनिए कि कम बिट की कीमत शुद्धता में क्या है, और 4 बिट फिर भी क्यों चलता है।» | transcript read |
| extra | `gODMJO22D-s` | Quantization Explained: Why Your 70B Model Fits on a Laptop | TechWhistle | अंग्रेज़ी | 8:21 | 5:26 to 6:44 | «देखिए कि छोटा करने पर क्या खोता है।» | chapter titles |
| extra | `WBm0nyDkVYM` | The myth of 1-bit LLMs \| Quantization-Aware Training | Julia Turc | अंग्रेज़ी | 24:37 | 1:05 to 5:20 | «सुनिए कि भार को लगभग 1.58 बिट में कैसे रखा जाता है।» | chapter titles |

The page says above the table: «इस विषय का कोई अच्छा छोटा हिंदी वीडियो हमें नहीं मिला।»

### 8. Check

**Q1** > 32 बिट से 8 बिट करने पर इस नेटवर्क की संख्याएँ कितनी स्मृति लेंगी?

| Option | Right? | Explanation shown |
|---|---|---|
| «चौथाई: 17 बाइट» | yes | «8, 32 का चौथाई है। प्राचल 17 ही रहते हैं।» |
| «आधी: 34 बाइट» | no | «वह 16 बिट पर होता।» |
| «उतनी ही: 68 बाइट» | no | «वह 32 बिट की फ़ाइल है।» |

**Q2** > 4 बिट पर 60 में 60 सही रहे, फिर भी हानि थोड़ी बढ़ी। क्यों?

| Option | Right? | Explanation shown |
|---|---|---|
| «हर बिंदु सही ओर है, पर नेटवर्क पहले जितना पक्का नहीं» | yes | «हानि विश्वास भी नापती है (पाठ 6.3)। गिनती केवल सही और गलत देखती है।» |
| «हानि की गणना गलत है» | no | «दोनों नाप ठीक हैं, वे अलग प्रश्न पूछते हैं।» |
| «कुछ बिंदु हटा दिए गए» | no | «बिंदु वही 60 हैं।» |

**Q3** > इस प्रयोग से बड़े मॉडल के बारे में क्या नहीं कहा जा सकता?

| Option | Right? | Explanation shown |
|---|---|---|
| «कि उसकी सीमा भी ठीक 4 बिट होगी» | yes | «हर मॉडल और हर विधि की सीमा अलग है। उसे नापना पड़ता है।» |
| «कि कम बिट से फ़ाइल छोटी होती है» | no | «यह तो सीधी गणना है और हर मॉडल पर लागू है।» |
| «कि बहुत कम बिट पर उत्तर बिगड़ते हैं» | no | «वास्तविक मॉडल की तालिका में भी यही दिखता है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const POINTS = bandData(7);
const NET = (() => { let net = makeNet(65); for (let i = 0; i < 300; i++) net = trainStep(net, POINTS, 1); return net; })();
const test = (bits, grouping = 'one') => { const r = lossAndSlopes(shrink(NET, bits, grouping), POINTS); return { right: Math.round(60 * r.accuracy), loss: r.loss }; };
const TOP = Math.max(...flatten(NET).map(Math.abs));
const STEP = TOP / levels(4);
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| full | `lossAndSlopes(NET, POINTS).loss` | 0.0227986912 | 0.023 |
| b32 | `17 * 32 / 8` | same | 68 |
| b16 | `17 * 16 / 8` | same | 34 |
| b8 | `17 * 8 / 8` | same | 17 |
| b4 | `17 * 4 / 8` | same | 8.5 |
| r8 | `test(8).right` | same | 60 |
| L8 | `test(8).loss` | 0.02283967541 | 0.023 |
| r4 | `test(4).right` | same | 60 |
| L4 | `test(4).loss` | 0.04279411163 | 0.043 |
| r3 | `test(3).right` | same | 54 |
| L3 | `test(3).loss` | 0.2397644346 | 0.24 |
| r3l | `test(3, 'layer').right` | same | 59 |
| L3l | `test(3, 'layer').loss` | 0.04761501621 | 0.048 |
| r2 | `test(2).right` | same | 36 |
| top | `TOP` | 4.95213853 | 4.95 |
| top1 | `Math.max(...flatten(NET).slice(0, 12).map(Math.abs))` | 3.619198761 | 3.62 |
| w | `flatten(NET)[3]` | 3.619198761 | 3.62 |
| st | `STEP` | 0.7074483614 | 0.71 |
| qv | `flatten(NET)[3] / STEP` | 5.115848673 | 5.1 |
| q | `roundHalfAway(flatten(NET)[3] / STEP)` | same | 5 |
| back | `roundHalfAway(flatten(NET)[3] / STEP) * STEP` | 3.537241807 | 3.54 |
| p | `17 * 6 / 8` | same | 12.75 |
| pa | `17 * 6` | same | 102 |
| pb | `17 * 8 / 6` | 22.66666667 | 22.7 |

These are true (each is a test):

- `test(16).right === 60 && test(8).right === 60 && test(6).right === 60 && test(5).right === 60 && test(4).right === 60 && test(3).right < 60 && test(2).right < 60`
- `test(3, 'layer').right === 59 && test(2, 'layer').right < 50`

Given: the network of 8.2 after 300 steps. The page may store its 17 numbers, but a test trains it again and compares. No task is done at `START`; task 2 needs `memo.lower`.

### 10. Closing

> **एक पंक्ति में:** बिट घटाने पर स्मृति उसी अनुपात में घटती है। उत्तर एक सीमा तक टिकते हैं, फिर एकाएक बिगड़ते हैं।
> **शब्द का मूल:** संगम = सम् (साथ) + गम् (जाना) - "साथ आकर मिलना"
> **अगला पाठ:** ‘अपनी जाँच’। भाग 8 और पूरा मार्ग यहाँ पूर्ण हुआ।

---

## Page «अपनी जाँच» (`pages/check/`)

Built in stage 9. The owner's four goals, each tried on fresh numbers. No timer, no marks in public: the result is kept only on the device (`ganit-marg:check`). Every miss shows one line and a link to its lesson; «फिर से» clears one section.

Opening lines:
> यहाँ चार काम हैं, वही जिनके लिए यह मार्ग बना है। कागज़ और कलम साथ रखिए।
> जो न बने, उसके पास पाठ का पता लिखा है। इसमें कोई समय-सीमा नहीं है।

**A. «सूत्र पढ़िए और चिह्नों के नाम बताइए».** Five formulas, one at a time: the slope 2x (2.1), the sum sign (1.5), the matrix times a vector (3.3), softmax (6.1), the loss −ln p (6.3). The reader reads aloud, presses «पढ़कर दिखाइए», sees the reading of that lesson (from `glossary.js`, never typed again) and marks «ठीक पढ़ा» or «फिर देखूँगा». Then one symbol of the formula lights up and three names are offered.

**B. «मॉडल कैसे सीखता है».**
1. Four cards in a shuffled order, to be put in a row: «आगे की गणना», «हानि», «ढालें (पश्चप्रसार)», «छोटा कदम». Miss → 8.2.
2. > x² पर x = 5 से चलिए, दर 0.2 है। अगले तीन मान लिखिए।
   Right: {d1=3}, {d2=1.8}, {d3=1.08}. Miss → 2.5.
3. > वही आरंभ, पर दर 1.1 है। क्या होगा? Options: «मान बढ़ते हुए दूर जाएँगे» (right: {bad=−6}, then {bad2=7.2}), «और शीघ्र 0 पर पहुँचेगा», «वहीं रुका रहेगा». Miss → 2.5.

**C. «हाथ से चार गणनाएँ».**
1. > (2, 3, −1) · (4, 0, 5) कितना है?
   Right: {dot=3}. Miss → 3.2.
2. > आव्यूह की पंक्तियाँ (1, 0, 2) और (3, 1, 1) हैं। सदिश (2, 4, 1) से गुणा कीजिए।
   Right: ({mv1=4}, {mv2=11}). Miss → 3.3.
3. > स्कोर 2 और 0 हैं। पहले की प्रायिकता? (e² = 7.39)
   Right: {sm=0.881} (accept ±0.005). Miss → 6.1.
4. > एक न्यूरॉन: x = 2, w = 2, b = 1, लक्ष्य मान 3, दर 0.1 है। एक कदम के बाद w और b कितने हैं?
   Right: w = {nw=1.2}, b = {nb=0.6} (`neuronStep`, the squared error of one example, as in 2.6). Miss → 2.6.

**D. «स्मृति और कम बिट».**
1. > 5 अरब प्राचल, 4 बिट: कितने GB?
   Right: {gb=2.5}. Miss → 7.3.
2. > 4 GB में, 8 बिट पर, कितने अरब प्राचल आ सकते हैं?
   Right: {most=4}. Miss → 7.3.
3. > भार 0.45 है, सबसे बड़ा 1 है, 4 बिट हैं। कोड और पढ़ने पर मान?
   Right: {code=3} and {val=0.429} (accept ±0.002). Miss → 7.2.
4. > बिट घटाने पर कौन-सी बात सही है? Options: «कुछ बिट तक अंतर छोटा रहता है, फिर एकाएक बढ़ता है» (right), «हर बिट पर उतनी ही भूल बढ़ती है», «प्राचल घट जाते हैं». Miss → 8.3.

Closing line when all four sections are done:
> चारों काम पूरे हुए। अब ‘आगे क्या’ देखिए।

Tests: the answers above from the maths library; every miss link leads to a built lesson; the page works with the keyboard alone.

---

## Page «आगे क्या» (`pages/next/`)

Built in stage 9. One screen of text and two large links.

> आपने गणित देख लिया। अब इसे स्वयं लिखकर चलाने का समय है, और उसके लिए Python चाहिए।

1. **«पहला पड़ाव: Python»** → the Python lessons of AI Marg (address in `PLAN.md`):
   > वहाँ Python आरंभ से सिखाई जाती है। सूची, दोहराव और फलन आ जाएँ, तो यहाँ के सूत्र कोड में लिखकर देखिए।
2. **«दूसरा पड़ाव: Neural Networks: Zero to Hero»** (Andrej Karpathy, English, playlist `PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ`):
   > पहले Python आना चाहिए, नहीं तो यह कठिन लगेगा। इसके वीडियो एक से चार घंटे के हैं, इसलिए टुकड़ों में देखिए।

   | वीडियो | यहाँ का कौन-सा पाठ काम आएगा |
   |---|---|
   | micrograd | 2.3 शृंखला नियम, 2.6 पश्चप्रसार |
   | makemore | 4.1 प्रायिकता, 6.3 हानि फलन |
   | Let's build GPT | 8.1 अवधान, 6.1 सॉफ़्टमैक्स |

Last line: > बीच में कुछ भूल जाएँ, तो यहाँ लौट आइए। हर पाठ अकेला भी पढ़ा जा सकता है।

Test: both links open; the page says plainly that Python comes first.
