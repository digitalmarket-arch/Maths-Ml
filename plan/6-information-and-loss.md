# Part 6: सूचना और हानि (information and loss)

Read `PLAN.md` and `plan/0-shared.md` first: they explain the page, the shared pieces and the marks (`«…»`, `{key=value}`, "done when"). Lesson 2.1 in `plan/2-calculus.md` is the model for shape and care. Words come from `plan/glossary.md`.

What this part is for: the last two steps of a language model. Scores become probabilities (6.1), and one number says how badly the right word was missed (6.3). The side road 6.2 explains where the logarithm in that number comes from.

| Lesson | Folder | Road | One idea |
|---|---|---|---|
| 6.1 स्कोर से प्रायिकता: सॉफ़्टमैक्स | `lessons/6-1-softmax/` | main | Any scores become shares that add up to 1 |
| 6.2 औसत आश्चर्य: एन्ट्रॉपी | `lessons/6-2-entropy/` | side | Average surprise, counted in yes/no questions |
| 6.3 कितनी भूल हुई, एक संख्या में: हानि फलन | `lessons/6-3-loss/` | main | Small chance given to the truth, large loss |

Built in stage 8, before 8.1. In 6.1 and 6.3 the example words and scores are invented; the page says so. In the video tables "title only" means: start it once and see that it fits.

---

## 6.1 स्कोर से प्रायिकता: सॉफ़्टमैक्स

- Folder `lessons/6-1-softmax/` · Stage 8 · Main road
- Under the title: «सॉफ़्टमैक्स · softmax». Time: «लगभग 30 मिनट करने में, 12 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can turn three scores into probabilities by hand and says what temperature does. Needs 1.6 and 4.1. Reminder card:

> **याद कीजिए: e की घात कैसी होती है?**
> e लगभग 2.72 है। e² = 7.39, e¹ = 2.72 और e⁰ = 1 हैं। e की कोई भी घात धन ही रहती है।

### 2. Opening question

> मॉडल ने अगले शब्द के लिए तीन स्कोर दिए: चाय 2, दूध 1, पानी 0
> इन्हें प्रायिकता बनाना है। क्या हर स्कोर को कुल योग 3 से भाग देना ठीक रहेगा? पहले अनुमान लगाइए।

Buttons: «हाँ, योग 1 बन जाएगा», «नहीं, ऋण स्कोर आते ही यह टूट जाएगा» (right), «नहीं, स्कोर कभी प्रायिकता नहीं बनते».

### 3. Experiment

**Picture.** «एक कप ___» with three rows: चाय, दूध, पानी. Each row has three stations from left to right: the score on a short line from −5 to 5 (a handle), the bar e^(score ÷ T), and the share as a number. At the bottom one long bar of full width, cut into the three shares: its total length never changes. When an e-bar would leave its field it ends in an arrow with its value written.

**Controls.** (1) The three score handles, steps of 0.1. (2) Chips «तापमान T»: 0.1, 0.5, 1, 2, 5, 10. (3) Button «सबमें 3 जोड़िए» (rests when a score would pass 5). Also «पहले जैसा».

`START = { scores: [2, 1, 0], T: 1 }`. `derive`: `powers = scores.map(z => Math.exp(z / T))`, `parts = softmax(scores, T)`.

**Read-outs:** «चाय: 66.5%», «दूध: 24.5%», «पानी: 9.0%», «योग: 100%». Label: «काल्पनिक स्कोर».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «तीनों स्कोर में 3-3 जोड़ दें, तो भागों का क्या होगा? पहले चुनिए, फिर बटन दबाइए।» chips «वही रहेंगे», «तीनों बढ़ेंगे», «चाय और आगे निकलेगी» | `memo.predicted !== undefined && T === 1 && scores.join() === '5,4,3'` | predicted same; `{scores:[5,4,3]}` | same: «कार्य 1 पूर्ण: भाग वही रहे, जैसा आपने चुना था।» other: «कार्य 1 पूर्ण: भाग वही रहे। e वाले दंड तीनों बराबर गुना बढ़े, इसलिए अनुपात नहीं बदला। केवल स्कोर का अंतर गिना जाता है।» |
| 2 | «‘पहले जैसा’ दबाइए। केवल ‘चाय’ का स्कोर बदलकर उसका भाग 90% तक पहुँचाइए।» | `T === 1 && scores[1] === 1 && scores[2] === 0 && parts[0] >= 0.9` | `{scores:[3.6,1,0]}` | «कार्य 2 पूर्ण: स्कोर {score} पर भाग {part}% है। शेष दोनों शून्य कभी नहीं होते, केवल छोटे होते जाते हैं।» |
| 3 | «स्कोर फिर 2, 1, 0 कीजिए। केवल तापमान बदलकर ‘चाय’ का भाग 40% से नीचे लाइए।» | `scores.join() === '2,1,0' && parts[0] < 0.4` | `{T:10}` | «कार्य 3 पूर्ण: T = 10 पर भाग लगभग {ten=37}% है। अधिक तापमान सबको पास लाता है, पर क्रम नहीं बदलता।» |

Hints: 1 «पहले चुनिए, फिर ‘सबमें 3 जोड़िए’ दबाइए और नीचे का लंबा दंड देखिए।» · 2 «‘चाय’ की पकड़ को धीरे-धीरे दाईं ओर ले जाइए।» · 3 «तापमान बढ़ाते जाइए।»

**क्या हुआ**

1. `{scores:[2,1,0], T:1}`; lights the e-bars.
   > पहले हर स्कोर को e की घात बनाते हैं: {e2=7.39}, {e1=2.72} और {e0=1} मिलते हैं। ऋण स्कोर से भी धन संख्या ही बनती है।
2. the same; lights the long bar.
   > फिर हर संख्या को कुल योग {tot=11.11} से भाग देते हैं: {p1=0.665}, {p2=0.245} और {p3=0.090} भाग बनते हैं। इन दो चरणों का नाम **सॉफ़्टमैक्स** (softmax) है।
3. `{scores:[5,4,3], T:1}`; lights the unchanged parts.
   > स्कोर में 1 का अंतर, भाग में 2.72 गुना का अंतर बनता है। सब स्कोर साथ बढ़ें, तो कुछ नहीं बदलता।
4. `{scores:[2,1,0], T:0.5}`; lights the sharp bar.
   > **तापमान** (temperature) T से हर स्कोर को पहले भाग देते हैं। T = 0.5 पर चाय का भाग {half=0.867} हो जाता है। T बहुत छोटा हो, तो सारा भाग सबसे बड़े स्कोर को मिलता है।
5. The guess. All end with: > 2, 1 और −1 का योग 2 है। सीधा भाग देने पर पानी को −0.5 मिलता, जो प्रायिकता हो ही नहीं सकती। सॉफ़्टमैक्स उसे {neg=0.035} देता है।
   - breaks: > आपने कहा था कि ऋण स्कोर पर यह टूटेगा, और यही सबसे बड़ा कारण है।
   - fine: > आपने हाँ कहा था। योग तो 1 बनता है, पर 0 वाले को कभी अवसर नहीं मिलता। ऋण स्कोर पर ढंग टूट जाता है।
   - never: > आपने कहा था कि स्कोर कभी प्रायिकता नहीं बनते। उन्हें बदला जा सकता है, और यही यह पाठ है।
   - none: > ढंग ऐसा चाहिए जो हर स्कोर पर चले, ऋण पर भी।

Text hidden: pulling one score makes its piece of the long bar push the others aside; the bar's length stays.
Honesty line: > तीन दशमलव तक काटने पर भागों का योग 0.999 या 1.001 दिख सकता है। कंप्यूटर के भीतर योग 1 ही रहता है।

### 4. Formula

```
\out{P_i} = \dfrac{e^{\,\inp{z_i}/T}}{\sum_j e^{\,\inp{z_j}/T}}
```

> **ऐसे पढ़िए:** पी आई बराबर: ऊपर ई की घात ज़ेड आई बटा टी, नीचे सिग्मा जे, ई की घात ज़ेड जे बटा टी।
>
> ऊपर एक विकल्प की संख्या है, नीचे सब विकल्पों का योग। इसलिए सब भाग मिलकर 1 बनते हैं।

| Symbol | Meaning shown on the page |
|---|---|
| `zᵢ` | विकल्प i का स्कोर (logit) |
| `T` | तापमान, साधारणतः 1 |
| `Pᵢ` | विकल्प i की प्रायिकता |

### 5. By hand

**Worked example.**
> स्कोर 2, 1 और 0 हैं, T = 1 है। तीनों प्रायिकताएँ निकालिए।

1. > घातें: e² = 7.39, e¹ = 2.72 और e⁰ = 1
2. > योग: 7.39 + 2.72 + 1 = 11.11
3. > भाग: 7.39 ÷ 11.11 = 0.665, फिर 2.72 ÷ 11.11 = 0.245, फिर 1 ÷ 11.11 = 0.090
4. > जाँच: तीनों का योग 1 है।

**Practice.** `PRACTICE.make(seed)` gives three scores from 0, 1 and 2, with the small table e² = 7.39, e¹ = 2.72, e⁰ = 1 on the card. The first is always:
> स्कोर 2, 0 और 0 हैं। पहले विकल्प की प्रायिकता कितनी है? (तीन दशमलव तक)

Right: {p=0.787} (accept ±0.005). Mistakes: {pa=1} → «यह स्कोर को सीधे योग से भाग देना है। पहले e की घात बनाइए।» · 0.665 → «यह 2, 1, 0 का उत्तर है। यहाँ दूसरा स्कोर भी 0 है।» · else → «7.39, 1 और 1 जोड़िए। फिर 7.39 को योग से भाग दीजिए।»
Solution: > योग 7.39 + 1 + 1 = {ptot=9.39} है। 7.39 ÷ 9.39 = 0.787 है। शेष दोनों बराबर बँटते हैं।

### 6. Where in AI

Station `softmax`.
> भाषा मॉडल हर संभव टोकन को एक स्कोर देता है, प्रायः एक लाख से भी अधिक को। सॉफ़्टमैक्स उन्हें प्रायिकता बनाता है, और उनमें से अगला टोकन निकलता है।
> कम तापमान पर उत्तर बँधे हुए आते हैं, अधिक तापमान पर अधिक विविध। अवधान (पाठ 8.1) के भीतर भी यही सूत्र है।

«और जानना हो तो»: > दो विकल्प हों और एक का स्कोर 0 हो, तो सॉफ़्टमैक्स **सिग्मॉइड** (sigmoid) बन जाता है। वह किसी भी संख्या को 0 और 1 के बीच ले आता है (पाठ 2.2 की पर्ची)। वहाँ 90% के लिए स्कोर लगभग 2.2 चाहिए। तीन विकल्पों में, शेष दो 0 हों, तो {gap=2.89} चाहिए।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `n_m4DkDz4Co` | Softmax Activation Function in Hindi \| Deep Learning | Kota Coaching | हिंदी | 5:48 | whole | «देखिए कि कच्चे अंक ऐसे भागों में बदलते हैं जिनका योग 1 है।» | title only |
| main, animated | `KpKog-L9veg` | Neural Networks Part 5: ArgMax and SoftMax | StatQuest with Josh Starmer | अंग्रेज़ी | 14:03 | 4:21 to 10:20 | «देखिए: हर अंक पर e की घात, फिर कुल से भाग।» | chapter titles |
| extra | `wjZofJX0v4M` | Transformers, the tech behind LLMs \| Deep Learning Chapter 5 | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 27:14 | 22:22 to 26:03 | «देखिए कि तापमान बदलने पर भाग कैसे बदलते हैं।» | chapter titles |
| extra | `Z8noL_0M4tw` | Softmax Regression \|\| Multinomial Logistic Regression \|\| Logistic Regression Part 6 | CampusX | हिंदी (अंग्रेज़ी शब्दों के साथ) | 38:21 | 0:55 to 8:20 | «सॉफ़्टमैक्स को वर्गीकरण के संदर्भ में देखिए।» | chapter titles |

### 8. Check

**Q1** > तीनों स्कोर बराबर हैं: 1, 1, 1 तो पहले की प्रायिकता कितनी है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=0.33} | yes | «तीनों घातें बराबर हैं, इसलिए हर एक को तिहाई भाग मिलता है।» |
| «1» | no | «तब तो कुल 3 हो जाता। प्रायिकताओं का योग 1 रहता है।» |
| «यह T पर निर्भर है» | no | «स्कोर बराबर हों, तो T कुछ भी हो, भाग बराबर ही रहते हैं।» |

**Q2** > जिस विकल्प का स्कोर 0 है, उसकी प्रायिकता कैसी होगी?

| Option | Right? | Explanation shown |
|---|---|---|
| «0 से अधिक, क्योंकि e⁰ = 1» | yes | «सॉफ़्टमैक्स किसी को ठीक 0 नहीं देता। बहुत छोटी प्रायिकता दे सकता है।» |
| «ठीक 0» | no | «0 स्कोर का अर्थ 0 प्रायिकता नहीं है। वह दूसरे स्कोरों से तुलना पर निर्भर है।» |
| «ऋण» | no | «e की घात कभी ऋण नहीं होती, इसलिए भाग भी ऋण नहीं होता।» |

**Q3** > तापमान बहुत कम, जैसे 0.1 कर दें, तो क्या होगा?

| Option | Right? | Explanation shown |
|---|---|---|
| «लगभग सारी प्रायिकता सबसे बड़े स्कोर को मिलेगी» | yes | «2, 1, 0 पर चाय को {cold=100.0}% मिलता है। मॉडल हर बार लगभग वही शब्द चुनेगा।» |
| «सब विकल्प बराबर हो जाएँगे» | no | «वह बहुत अधिक तापमान पर होता है।» |
| «क्रम उलट जाएगा» | no | «तापमान अंतर को बड़ा या छोटा करता है, क्रम नहीं बदलता।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const shares = (scores, T = 1) => softmax(scores, T);
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| e2 | `Math.exp(2)` | 7.389056099 | 7.39 |
| e1 | `Math.exp(1)` | 2.718281828 | 2.72 |
| e0 | `Math.exp(0)` | same | 1 |
| tot | `Math.exp(2) + Math.exp(1) + 1` | 11.10733793 | 11.11 |
| p1 | `shares([2, 1, 0])[0]` | 0.6652409558 | 0.665 |
| p2 | `shares([2, 1, 0])[1]` | 0.2447284711 | 0.245 |
| p3 | `shares([2, 1, 0])[2]` | 0.09003057317 | 0.090 |
| ten | `100 * shares([2, 1, 0], 10)[0]` | 36.71654011 | 37 |
| cold | `100 * shares([2, 1, 0], 0.1)[0]` | 99.99546001 | 100.0 |
| half | `shares([2, 1, 0], 0.5)[0]` | 0.8668133322 | 0.867 |
| up | `100 * shares([3.6, 1, 0])[0]` | 90.777274 | 90.8 |
| neg | `shares([2, 1, -1])[2]` | 0.03511902696 | 0.035 |
| gap | `Math.log(9 * 2)` | 2.890371758 | 2.89 |
| p | `shares([2, 0, 0])[0]` | 0.7869860422 | 0.787 |
| ptot | `Math.exp(2) + 2` | 9.389056099 | 9.39 |
| pa | `2 / 2` | same | 1 |
| q1 | `shares([1, 1, 1])[0]` | 0.3333333333 | 0.33 |

These are true (each is a test):

- `shares([3.6, 1, 0])[0] >= 0.9 && shares([3.5, 1, 0])[0] < 0.9`
- `shares([5, 4, 3]).every((v, i) => close(v, shares([2, 1, 0])[i]))`
- `shares([2, 1, 0], 10)[0] < 0.4 && shares([2, 1, 0], 5)[0] > 0.4`
- `close(shares([1.7, 0])[0], sigmoid(1.7))`

Given: the three start scores, the table of powers. For the scores 3.6, 1, 0 the share is {up=90.8}%. `softmax` must subtract the largest score before taking powers, so that scores like 1,000 do not overflow. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** सॉफ़्टमैक्स हर स्कोर को e की घात बनाकर कुल से भाग देता है। भागों का योग सदा 1 रहता है।
> **अगला पाठ:** 6.3 कितनी भूल हुई, एक संख्या में: हानि फलन। चाहें तो पहले पगडंडी 6.2 देखिए।

(No Sanskrit line: the Hindi name is the English word.)

---

## 6.2 औसत आश्चर्य: एन्ट्रॉपी

- Folder `lessons/6-2-entropy/` · Stage 8 · Side road
- Under the title: «एन्ट्रॉपी · entropy». Time: «लगभग 25 मिनट करने में, 18 मिनट देखने में»
- Line under the title: «पगडंडी: इसे छोड़ने पर आगे कुछ नहीं अटकेगा।»

### 1. Goal and needs

After this lesson the reader reads entropy as the average number of yes/no questions and can work it out for a small distribution. Needs 1.4 and 4.3. Reminder card:

> **याद कीजिए: log₂ 16 कितना है?**
> 4, क्योंकि 2 को चार बार गुणा करने पर 16 आता है: 2 × 2 × 2 × 2

### 2. Opening question

> 16 बंद डिब्बों में से एक में सिक्का है। आप केवल ‘हाँ या नहीं’ वाले प्रश्न पूछ सकते हैं।
> कम से कम कितने प्रश्न पर्याप्त हैं कि सिक्का निश्चित मिल जाए? पहले अनुमान लगाइए।

Buttons: «4» (right), «8», «15».

### 3. Experiment

**Picture.** View 1, «डिब्बे»: 8, 16 or 32 boxes in a row grid, one hides a coin. A question greys out the boxes it rules out; a counter shows the questions asked. View 2, «सिक्का»: a coin whose chance of heads can be set. Two bars show the surprise of heads and of tails, as wide as their chances; the filled area of both together is the average surprise, shown as a level line.

**Controls.** View 1: (1) chips «8», «16», «32»; (2) buttons «आधे डिब्बों के बारे में पूछिए», «एक डिब्बे के बारे में पूछिए». View 2: a slider «चित की प्रायिकता» from 0.01 to 0.99, steps of 0.01. Also the view chips, «फिर से» (hides the coin again), «पहले जैसा».

`START = { view: 'boxes', boxes: 16, seed: 1, questions: [], p: 0.9 }`. `derive`: `left` = boxes still possible, `surprise = [surpriseBits(p), surpriseBits(1 − p)]`, `H = coinEntropy(p)`.

**Read-outs:** view 1 «प्रश्न: 0», «बचे डिब्बे: 16»; view 2 «चित का आश्चर्य: 0.15», «पट का आश्चर्य: 3.32», «एन्ट्रॉपी: 0.47 बिट».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «32 डिब्बे चुनिए। अब कितने प्रश्न लगेंगे? पहले चुनिए, फिर आधे-आधे में पूछकर सिक्का ढूँढिए।» chips «5», «8», «31» | `memo.predicted !== undefined && view === 'boxes' && boxes === 32 && left === 1 && questions.length === 5` | predicted 5; five halving questions | 5: «कार्य 1 पूर्ण: {q32=5} प्रश्न, जैसा आपने चुना था। डिब्बे दुगुने हुए, प्रश्न केवल एक बढ़ा।» other: «कार्य 1 पूर्ण: केवल {q32=5} प्रश्न। हर प्रश्न आधे डिब्बे हटा देता है, इसलिए दुगुने डिब्बों पर एक ही प्रश्न बढ़ता है।» |
| 2 | «‘सिक्का’ चुनिए। चित की प्रायिकता वहाँ रखिए जहाँ एन्ट्रॉपी सबसे अधिक हो।» | `view === 'coin' && close(p, 0.5)` | `{view:'coin', p:0.5}` | «कार्य 2 पूर्ण: 0.5 पर एन्ट्रॉपी ठीक {h5=1} बिट है। जब कुछ भी कहना कठिन हो, तब परिणाम सबसे अधिक बताता है।» |
| 3 | «अब एन्ट्रॉपी 0.1 बिट से नीचे लाइए।» | `view === 'coin' && H < 0.1` | `{view:'coin', p:0.99}` | «कार्य 3 पूर्ण: एन्ट्रॉपी {H} बिट है। परिणाम लगभग पहले से पता है, इसलिए उसे सुनकर कुछ नया नहीं मिलता।» |

Hints: 1 «पहले चुनिए, फिर ‘आधे डिब्बों के बारे में पूछिए’ दबाते जाइए।» · 2 «दोनों परिणाम बराबर संभव कर दीजिए।» · 3 «चित को लगभग पक्का कर दीजिए।»

**क्या हुआ**

1. boxes 16, four questions; lights the greyed halves.
   > हर अच्छा प्रश्न बचे डिब्बों को आधा करता है: 16, 8, 4, 2, 1 तो {q16=4} प्रश्न लगे। यह वही log₂ 16 है। एक ‘हाँ या नहीं’ के उत्तर को 1 **बिट** (bit) सूचना कहते हैं।
2. view coin, p 0.9; lights the narrow tall bar.
   > जो विरल है, वह अधिक चौंकाता है। **आश्चर्य** (surprise) = −log₂ p है। 0.9 वाले परिणाम का आश्चर्य {s9=0.152} है, 0.1 वाले का {s1=3.32} है।
3. the same; lights the level line.
   > विरल परिणाम चौंकाता बहुत है, पर आता कम है। इसलिए हर आश्चर्य को उसकी प्रायिकता से गुणा करके जोड़ते हैं। यह औसत आश्चर्य **एन्ट्रॉपी** (entropy) है: यहाँ {h9=0.469} बिट मिला।
4. The guess. All end with: > पहले प्रश्न से 8 डिब्बे बचते हैं, फिर 4, फिर 2, फिर 1 बचता है। इसलिए 4 प्रश्न सदा पर्याप्त हैं।
   - 4: > आपका अनुमान 4 था, और वही सबसे कम है।
   - 8: > आपका अनुमान 8 था। पहला प्रश्न ही आठ डिब्बे हटा देता है, उसके बाद भी आधे-आधे करते जाइए।
   - 15: > आपका अनुमान 15 था। वह एक-एक डिब्बे के बारे में पूछने पर लगता है।
   - none: > ऐसा प्रश्न पूछिए जो आधे डिब्बे हटा दे।

Text hidden: boxes vanish by halves; a coin that is almost sure leaves almost no filled area.
Honesty line: > ‘आश्चर्य’ यहाँ मन की भावना नहीं, केवल एक संख्या है।

### 4. Formula

```
\hi{आश्चर्य} = -\log_2 p \qquad H = \sum p\,(-\log_2 p)
```

> **ऐसे पढ़िए:** आश्चर्य बराबर ऋण लॉग पी, आधार दो। एच बराबर सिग्मा, पी गुणा ऋण लॉग पी, आधार दो।
>
> हर परिणाम का आश्चर्य निकालिए, उसे उसकी प्रायिकता से गुणा कीजिए और जोड़िए।

| Symbol | Meaning shown on the page |
|---|---|
| `p` | एक परिणाम की प्रायिकता |
| `−log₂ p` | उस परिणाम का आश्चर्य, बिट में |
| `H` | एन्ट्रॉपी: औसत आश्चर्य |

### 5. By hand

**Worked example.**
> एक सिक्के में चित 0.9 और पट 0.1 है। एन्ट्रॉपी निकालिए।

1. > आश्चर्य: चित का 0.152 और पट का 3.32 बिट
2. > भार देकर: 0.9 × 0.152 = {t9=0.137} और 0.1 × 3.32 = {t1=0.332}
3. > योग: लगभग 0.469 बिट। निष्पक्ष सिक्के के 1 बिट से आधे से भी कम।

**Practice.**
> तीन परिणामों की प्रायिकताएँ 0.5, 0.25 और 0.25 हैं। एन्ट्रॉपी कितनी है?

Right: {p=1.5}. Mistakes: {pa=1.67} → «आपने आश्चर्यों का सीधा औसत लिया। हर एक को उसकी प्रायिकता से गुणा कीजिए।» · {pb=5} → «आश्चर्य 1, 2, 2 सही हैं। जोड़ने से पहले प्रायिकता से गुणा कीजिए।» · else → «1/2 का आश्चर्य 1 है और 1/4 का 2 है।»
Solution: > 0.5 × 1 + 0.25 × 2 + 0.25 × 2 = 0.5 + 0.5 + 0.5 = 1.5 बिट है।

### 6. Where in AI

Station `loss`.
> भाषा मॉडल हर अगले शब्द पर कितना चौंका, इसी का औसत उसकी हानि है (पाठ 6.3)। वहाँ log₂ के स्थान पर ln लेते हैं, इसलिए संख्या {ln=0.693} गुना हो जाती है। बात वही रहती है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `IZnno-dKgVQ` | Decision Trees Geometric Intuition \| Entropy \| Gini impurity \| Information Gain | CampusX | हिंदी (अंग्रेज़ी शब्दों के साथ) | 58:29 | 22:15 to 29:40 | «देखिए कि मिश्रण बराबर हो तो एन्ट्रॉपी बढ़ती है, और एक ही तरह का हो तो घटती है।» | chapter titles |
| main, animated | `YtebGVx-Fxw` | Entropy (for data science) Clearly Explained!!! | StatQuest with Josh Starmer | अंग्रेज़ी | 16:35 | 1:28 to 11:41 | «देखिए कि दुर्लभ घटना में अचरज अधिक है, एन्ट्रॉपी औसत अचरज है।» | chapter titles |
| extra | `v68zYyaEmEA` | Solving Wordle using information theory | 3Blue1Brown | अंग्रेज़ी | 30:38 | 8:04 to 18:15 | «देखिए कि एक बिट की जानकारी संभावनाओं को आधा कर देती है।» | chapter titles |

### 8. Check

**Q1** > एक परिणाम 8 में से 1 बार आता है। उसका आश्चर्य कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| «3 बिट» | yes | «8 = 2 × 2 × 2 है, इसलिए −log₂ (1/8) = {q1=3} है।» |
| «8 बिट» | no | «8 विकल्पों को आधा-आधा करने में 8 प्रश्न नहीं लगते।» |
| «0.125 बिट» | no | «यह उसकी प्रायिकता है। जितनी छोटी प्रायिकता, उतना बड़ा आश्चर्य।» |

**Q2** > किस सिक्के की एन्ट्रॉपी सबसे अधिक है?

| Option | Right? | Explanation shown |
|---|---|---|
| «चित 50%» | yes | «दोनों परिणाम बराबर संभव हैं, इसलिए पहले से कुछ नहीं कह सकते।» |
| «चित 90%» | no | «यहाँ परिणाम प्रायः पहले से पता है, एन्ट्रॉपी केवल 0.469 है।» |
| «चित 100%» | no | «यहाँ परिणाम पक्का है, इसलिए एन्ट्रॉपी 0 है।» |

**Q3** > विरल परिणाम का आश्चर्य बड़ा है, फिर भी 99% वाले सिक्के की एन्ट्रॉपी छोटी क्यों है?

| Option | Right? | Explanation shown |
|---|---|---|
| «क्योंकि वह विरल परिणाम 100 में 1 बार ही आता है» | yes | «औसत में उसका भार बहुत कम है। कुल एन्ट्रॉपी {h99=0.08} बिट बनती है।» |
| «क्योंकि विरल परिणाम का आश्चर्य 0 है» | no | «उसका आश्चर्य लगभग 6.6 बिट है, जो बहुत बड़ा है।» |
| «क्योंकि सिक्के में दो ही परिणाम हैं» | no | «निष्पक्ष सिक्के में भी दो ही हैं, पर एन्ट्रॉपी 1 है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const coinEntropy = p => entropyBits([p, 1 - p]);
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| q16 | `questionsNeeded(16)` | same | 4 |
| q32 | `questionsNeeded(32)` | same | 5 |
| s9 | `surpriseBits(0.9)` | 0.1520030934 | 0.152 |
| s1 | `surpriseBits(0.1)` | 3.321928095 | 3.32 |
| h9 | `coinEntropy(0.9)` | 0.4689955936 | 0.469 |
| t9 | `0.9 * surpriseBits(0.9)` | 0.1368027841 | 0.137 |
| t1 | `0.1 * surpriseBits(0.1)` | 0.3321928095 | 0.332 |
| h5 | `coinEntropy(0.5)` | same | 1 |
| h99 | `coinEntropy(0.99)` | 0.0807931359 | 0.08 |
| p | `entropyBits([0.5, 0.25, 0.25])` | same | 1.5 |
| pa | `mean([1, 2, 2])` | 1.666666667 | 1.67 |
| pb | `sum([1, 2, 2])` | same | 5 |
| ln | `Math.log(2)` | 0.6931471806 | 0.693 |
| q1 | `surpriseBits(1 / 8)` | same | 3 |

These are true (each is a test):

- `coinEntropy(0.99) < 0.1 && coinEntropy(0.98) > 0.1`
- `[0.3, 0.45, 0.55, 0.8].every(p => coinEntropy(p) < 1)`

Given: 8, 16 and 32 boxes, seed 1 for the hiding place, the start chance 0.9. `surpriseBits(0)` does not exist: the slider never reaches 0 or 1. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** एन्ट्रॉपी औसत आश्चर्य है: जितना कम पहले से पता हो, उतनी अधिक।
> **अगला पाठ:** 6.3 कितनी भूल हुई, एक संख्या में: हानि फलन

(No Sanskrit line: the Hindi name is the English word.)

---

## 6.3 कितनी भूल हुई, एक संख्या में: हानि फलन

- Folder `lessons/6-3-loss/` · Stage 8 · Main road
- Under the title: «हानि फलन · loss function · लॉस फ़ंक्शन». Time: «लगभग 25 मिनट करने में, 17 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can work out the loss of a prediction by hand and says why a confident mistake costs much more. Needs 1.6 and 4.1; 6.1 helps. Reminder card:

> **याद कीजिए: ln क्या पूछता है?**
> e की कौन-सी घात यह संख्या देगी? ln 1 = 0 है। 0 और 1 के बीच की संख्या का ln ऋण होता है, जैसे ln 0.5 = −0.693

### 2. Opening question

> दो विक्रेताओं ने कहा: यह ग्राहक खरीदेगा। पहला 60% पक्का था, दूसरा 99% पक्का।
> ग्राहक ने नहीं खरीदा। किसकी भूल बड़ी गिनी जाए? पहले अनुमान लगाइए।

Buttons: «दोनों की बराबर», «99% वाले की» (right), «60% वाले की».

### 3. Experiment

**Picture.** «भारत की राजधानी ___» with three bars: दिल्ली (the right word, with a tick), मुंबई, चेन्नई. The bar of the right word has a handle; the other two share what is left. Beside it the curve of −ln p over p from 0 to 1 with a moving point: low at the right, climbing steeply at the left. Below, one bar «हानि» from 0 to 5; with the switch on, a second pale bar «वर्ग त्रुटि» on the same scale.

**Controls.** (1) The handle: p of the right word, 0.01 to 1 in steps of 0.01. (2) Switch «वर्ग त्रुटि भी दिखाइए». (3) «पहले जैसा».

`START = { p: 0.4, compare: false }`. `derive`: `loss = logLoss(p)`, `square = squared(p)`, `choices = Math.exp(loss)`.

**Read-outs:** «सही शब्द की प्रायिकता: 40%», «हानि: {start=0.92}». Label: «काल्पनिक प्रायिकताएँ».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «अब हानि 0.92 है। सही शब्द को केवल 1% मिले, तो हानि लगभग कितनी होगी? पहले चुनिए।» chips «1», «4.6», «100» | `memo.predicted !== undefined && close(p, 0.01)` | predicted 4.6; `{p:0.01}` | 4.6: «कार्य 1 पूर्ण: हानि {l99=4.61} है, जैसा आपने चुना था।» other: «कार्य 1 पूर्ण: हानि 4.61 है। प्रायिकता 40 गुना घटी, हानि लगभग {ratio=5} गुना बढ़ी।» |
| 2 | «हानि को 0.1 से नीचे लाइए।» | `loss < 0.1` | `{p:0.91}` | «कार्य 2 पूर्ण: सही शब्द को {p}% मिला। 100% पर हानि ठीक 0 होती है।» |
| 3 | «वर्ग त्रुटि चालू कीजिए। वह जगह खोजिए जहाँ हानि 3 से अधिक हो। वर्ग त्रुटि वहाँ कितनी है?» | `compare && loss > 3` | `{p:0.04, compare:true}` | «कार्य 3 पूर्ण: वर्ग त्रुटि केवल {square} है। वह 1 से ऊपर जा ही नहीं सकती, इसलिए पक्के झूठ को रोक नहीं पाती।» |

Hints: 1 «पहले चुनिए, फिर दिल्ली का दंड पूरा नीचे ले जाइए।» · 2 «दंड को ऊपर उठाते जाइए और हानि पढ़िए।» · 3 «स्विच चालू करके दंड को 4% से नीचे ले जाइए।»

**क्या हुआ**

1. `{p:0.9}`; lights the curve's right end.
   > सही शब्द को अधिक प्रायिकता मिले, तो हानि छोटी रहती है। 90% पर वह {a9=0.105} है और 100% पर 0
2. `{p:0.01}`; lights the steep left end.
   > जैसे-जैसे सही शब्द की प्रायिकता 0 के पास जाती है, हानि बिना सीमा के बढ़ती है। भूल पर जितना पक्का विश्वास, उतनी बड़ी हानि।
3. `{p:0.25}`; lights the read-out.
   > हानि = −ln p को **हानि फलन** (loss function) कहते हैं। इसका पूरा नाम क्रॉस-एन्ट्रॉपी हानि (cross-entropy loss) है। मॉडल जितना कम चौंके, हानि उतनी कम।
4. `{p:0.25}`; lights the choices.
   > एक और अर्थ: 25% का अर्थ है कि मॉडल मानो {e25=4} बराबर विकल्पों में उलझा था। 1% पर मानो {e01=100} विकल्पों में।
5. The guess. All end with: > खरीदने वाले पक्ष को 99% देने पर ‘नहीं खरीदेगा’ को 1% बचा। उसकी हानि 4.61 है। 60% वाले ने 40% बचाया था, इसलिए उसकी हानि {l60=0.92} है।
   - 99%: > आपने 99% वाले को चुना था, और हानि भी यही कहती है।
   - equal: > आपने बराबर कहा था। केवल सही या गलत गिनें, तो बराबर है। पर कितना पक्का कहा था, यह भी गिना जाता है।
   - 60%: > आपने 60% वाले को चुना था। उसने अपनी शंका बताई थी, इसलिए उसकी हानि कम है।
   - none: > केवल भूल नहीं, भूल पर कितना विश्वास था, यह भी नापिए।

Text hidden: the point climbs the steep left wall as the right word's bar shrinks, while the pale bar stops short.

### 4. Formula

```
\err{L} = -\ln \out{p}
```

> **ऐसे पढ़िए:** हानि बराबर ऋण एल एन पी।
>
> p वह प्रायिकता है जो मॉडल ने सही उत्तर को दी। कई शब्द हों, तो हर शब्द की हानि का औसत लीजिए।

| Symbol | Meaning shown on the page |
|---|---|
| `L` | हानि: 0 से ऊपर, जितनी छोटी उतना अच्छा |
| `p` | सही उत्तर को मिली प्रायिकता |
| `ln` | प्राकृतिक लघुगणक, आधार e |

### 5. By hand

**Worked example.**
> मॉडल ने एक वाक्य के दो सही शब्दों को 0.9 और 0.25 प्रायिकता दी। औसत हानि निकालिए।

1. > पहले शब्द की हानि: −ln 0.9 = 0.105
2. > दूसरे शब्द की हानि: −ln 0.25 = {a25=1.386}
3. > योग {both=1.492} है और औसत {avg=0.746} है।
4. > जाँच: दोनों शब्द साथ सही होने की प्रायिकता 0.9 × 0.25 = {prod=0.225} है, और −ln 0.225 भी 1.492 है। ln गुणा को योग में बदल देता है।

**Practice.**
> दो सही शब्दों को 0.5 और 0.8 प्रायिकता मिली। औसत हानि कितनी है? कार्ड पर −ln 0.5 = 0.693 और −ln 0.8 = 0.223 लिखा है।

Right: {p=0.458} (accept ±0.005). Mistakes: {pa=0.916} → «यह दोनों का योग है। 2 से भाग देना शेष है।» · {pb=0.431} → «आपने पहले प्रायिकताओं का औसत लिया। पहले हर शब्द की हानि निकालिए।» · else → «दोनों हानियाँ जोड़िए और 2 से भाग दीजिए।»
Solution: > {h5=0.693} + {h8=0.223} = 0.916 है। 2 से भाग देने पर 0.458 मिलता है।

### 6. Where in AI

Station `loss`.
> भाषा मॉडल का प्रशिक्षण यही है: अरबों शब्दों पर इस हानि का औसत थोड़ा-थोड़ा नीचे लाना। हर भार की ढाल इसी हानि से निकलती है (पाठ 2.6)।

«और जानना हो तो»: > सॉफ़्टमैक्स के बाद यह हानि लगाने पर हर स्कोर की ढाल बहुत छोटी बनती है: मिली प्रायिकता ऋण सही मान (1 या 0)।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `6bXOo0sxY5c` | Logistic Regression Part 4 \| Loss Function \| Maximum Likelihood \| Binary Cross Entropy | CampusX | हिंदी (अंग्रेज़ी शब्दों के साथ) | 29:03 | 4:48 to 17:45 | «देखिए कि प्रायिकताओं का गुणा लघुगणकों का योग बनता है, फिर उस पर ऋण चिह्न लगता है।» | transcript read |
| main, animated | `6ArSys5qHAU` | Neural Networks Part 6: Cross Entropy | StatQuest with Josh Starmer | अंग्रेज़ी | 9:31 | 1:48 to 5:41 | «सही उत्तर को मिली प्रायिकता लीजिए और उसका ऋण लघुगणक निकालिए।» | chapter titles |
| extra | `6ArSys5qHAU` | Neural Networks Part 6: Cross Entropy | StatQuest with Josh Starmer | अंग्रेज़ी | 9:31 | 5:41 to 8:13 | «देखिए कि वर्ग-त्रुटि की जगह यह हानि क्यों चुनी जाती है।» | chapter titles |

### 8. Check

**Q1** > मॉडल ने सही शब्द को 100% प्रायिकता दी। हानि कितनी है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=0} | yes | «ln 1 = 0 है। इससे कम हानि हो ही नहीं सकती।» |
| «1» | no | «1 प्रायिकता है, हानि नहीं।» |
| «100» | no | «हानि प्रतिशत में नहीं नापी जाती, और अच्छे उत्तर पर वह घटती है।» |

**Q2** > सही शब्द की प्रायिकता 0.5 से घटकर 0.1 हो गई। हानि का क्या हुआ?

| Option | Right? | Explanation shown |
|---|---|---|
| «0.69 से 2.30 हो गई» | yes | «−ln 0.1 = {q2=2.30} है। सही शब्द को कम मिले, तो हानि बढ़ती है।» |
| «0.5 से 0.1 हो गई» | no | «ये प्रायिकताएँ हैं। हानि उलटी दिशा में चलती है।» |
| «वही रही, क्योंकि सही शब्द वही है» | no | «हानि सही शब्द को मिली प्रायिकता से बनती है, जो बदल गई।» |

**Q3** > दो मॉडल 100 में 90 प्रश्न सही करते हैं, पर पहले की औसत हानि कम है। इसका अर्थ क्या है?

| Option | Right? | Explanation shown |
|---|---|---|
| «पहला अपनी भूल पर कम पक्का, या सही उत्तर पर अधिक पक्का है» | yes | «हानि केवल सही और गलत नहीं गिनती, विश्वास भी नापती है।» |
| «पहले ने अधिक प्रश्न सही किए» | no | «दोनों ने 90 ही सही किए। हानि कुछ और भी देखती है।» |
| «पहला मॉडल छोटा है» | no | «हानि से मॉडल का आकार पता नहीं चलता।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const squared = p => (1 - p) ** 2;
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| l60 | `logLoss(0.4)` | 0.9162907319 | 0.92 |
| l99 | `logLoss(0.01)` | 4.605170186 | 4.61 |
| start | `logLoss(0.4)` | 0.9162907319 | 0.92 |
| ratio | `logLoss(0.01) / logLoss(0.4)` | 5.025883189 | 5 |
| s1 | `squared(0.01)` | 0.9801 | 0.98 |
| s4 | `squared(0.4)` | same | 0.36 |
| a9 | `logLoss(0.9)` | 0.1053605157 | 0.105 |
| a25 | `logLoss(0.25)` | 1.386294361 | 1.386 |
| both | `logLoss(0.9 * 0.25)` | 1.491654877 | 1.492 |
| prod | `0.9 * 0.25` | same | 0.225 |
| avg | `mean([logLoss(0.9), logLoss(0.25)])` | 0.7458274384 | 0.746 |
| e25 | `Math.exp(logLoss(0.25))` | same | 4 |
| e01 | `Math.exp(logLoss(0.01))` | same | 100 |
| h5 | `logLoss(0.5)` | 0.6931471806 | 0.693 |
| h8 | `logLoss(0.8)` | 0.2231435513 | 0.223 |
| p | `mean([logLoss(0.5), logLoss(0.8)])` | 0.4581453659 | 0.458 |
| pa | `logLoss(0.5) + logLoss(0.8)` | 0.9162907319 | 0.916 |
| pb | `logLoss(0.65)` | 0.4307829161 | 0.431 |
| q1 | `logLoss(1)` | same | 0 |
| q2 | `logLoss(0.1)` | 2.302585093 | 2.30 |

These are true (each is a test):

- `logLoss(0.91) < 0.1 && logLoss(0.9) > 0.1`
- `logLoss(0.04) > 3 && squared(0.04) < 1 && logLoss(0.05) < 3`

Given: the start chance 0.4, the two sellers' 60% and 99%. At p = 0.4 the squared error is {s4=0.36}, at 0.01 it is {s1=0.98}. The slider stops at 0.01, so the loss bar never leaves 0 to 5. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** हानि = −ln p: सही उत्तर को जितनी कम प्रायिकता, उतनी बड़ी हानि।
> **शब्द का मूल:** हानि = हा (छोड़ना) + नि - "जो छूट गया, घाटा"
> **अगला पाठ:** 7.1 कंप्यूटर में संख्याएँ: बिट और चल बिंदु। भाग 6 पूर्ण हुआ।
