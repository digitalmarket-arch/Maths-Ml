# Part 4: प्रायिकता (probability)

Read `PLAN.md` and `plan/0-shared.md` first: they explain the page, the shared pieces and the marks (`«…»`, `{key=value}`, "done when"). Lesson 2.1 in `plan/2-calculus.md` is the model for shape and care. Words come from `plan/glossary.md`.

What this part is for: a language model answers with probabilities, not with one word. This part teaches what a probability means, how new information changes it, and what "on average" means.

| Lesson | Folder | Road | One idea |
|---|---|---|---|
| 4.1 कितनी बार में कितनी बार: प्रायिकता | `lessons/4-1-probability/` | main | A share that shows itself only in many tries |
| 4.2 जब यह पता हो, तब कितनी प्रायिकता: बेज़ प्रमेय | `lessons/4-2-bayes/` | side | Count only the cases that fit what you know |
| 4.3 बहुत बार में औसतन जो मिले: प्रत्याशित मान | `lessons/4-3-expected-value/` | main | The balance point of a distribution |

Built in stage 6, after 3.6 and 3.7. Coins and dice: heads is चित, tails is पट, a die is पासा. All draws come from `mulberry32` with the seed in `START`; «फिर से» takes the next seed, «पहले जैसा» returns to the first. In the video tables "title only" means: start it once and see that it fits.

---

## 4.1 कितनी बार में कितनी बार: प्रायिकता

- Folder `lessons/4-1-probability/` · Stage 6 · Main road
- Under the title: «प्रायिकता · probability · प्रॉबेबिलिटी». Time: «लगभग 25 मिनट करने में, 14 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader reads a probability as "in how many out of many tries" and knows that a few tries can mislead. Needs nothing. Reminder card:

> **याद कीजिए: 100 में से 70 को और कैसे लिखते हैं?**
> 70% या 0.7 लिखते हैं। तीनों एक ही भाग बताते हैं।

### 2. Opening question

> मौसम विभाग कहता है: कल वर्षा की संभावना 70% है।
> इसका अर्थ क्या है? पहले अनुमान लगाइए।

Buttons: «कल 70% समय वर्षा होगी», «ऐसे 100 दिनों में लगभग 70 दिन वर्षा होती है» (right), «70% क्षेत्र में वर्षा होगी».

### 3. Experiment

**Picture.** A coin and the last ten results as small discs, «चि» and «प». Under it a bar from 0% to 100%: the observed share of heads as a solid fill, the coin's true share as a dashed line (for the hidden coin this line is covered by a small cloth). Below, the share after each toss as a curve; the axis marks are 1, 10, 100, 1,000, 10,000. The curve jumps at the left and settles at the right.

**Controls.** (1) Toss buttons «1 बार», «10 बार», «100 बार», «1,000 बार»; at 10,000 tosses they rest. (2) Coin chips «निष्पक्ष सिक्का», «छिपा सिक्का». (3) For the hidden coin: a marker on the bar for the reader's guess (steps of 1%) with «जाँचिए». Also «फिर से», «पहले जैसा»; for the hidden coin «नया सिक्का» takes the next of `HIDDEN`.

`START = { coin: 'fair', which: 0, seed: 1, n: 0, guess: 0.5, checked: false }`. `derive`: `p = coin === 'fair' ? 0.5 : HIDDEN[which]`, `list = tossRun(seed, n, p)`, `heads = sum(list)`, `share = heads / n`, `run = longestRun(list)`.

**Read-outs:** «उछाल: 0», «चित: 0», «चित का भाग: –».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «निष्पक्ष सिक्का 10 बार उछालिए। ठीक 5 चित आने की प्रायिकता कितनी है? पहले चुनिए।» chips «लगभग 25%», «50%», «100%» | `memo.predicted !== undefined && coin === 'fair' && n >= 10` | predicted 25; `{n:10}` | 25: «कार्य 1 पूर्ण: वह केवल {exact=24.6%} है, जैसा आपने चुना था। इस बार {h10} चित आए।» other: «कार्य 1 पूर्ण: वह केवल {exact=24.6%} है। 50% का अर्थ यह नहीं कि हर 10 में ठीक 5 आएँ। इस बार {h10} आए।» |
| 2 | «छिपा सिक्का चुनिए। उसे उछालकर चित का भाग पहचानिए। चिह्न 5% के भीतर रखिए और जाँचिए।» | `coin === 'hidden' && checked && n >= 50 && Math.abs(guess - p) <= 0.05` | `{coin:'hidden', n:1000, guess:0.7, checked:true}` | «कार्य 2 पूर्ण: छिपा भाग {p}% था और आपका {guess}%। अधिक उछाल से अनुमान कसता जाता है।» |
| 3 | «निष्पक्ष सिक्के में लगातार 5 चित आने दीजिए। अब अगली बार चित की प्रायिकता कितनी है?» buttons «50%», «50% से कम», «50% से अधिक» | `coin === 'fair' && run >= 5 && memo.answer === 'half'` | n 1000, answer half | «कार्य 3 पूर्ण: सिक्का पिछले परिणाम याद नहीं रखता। 100 उछालों में लगातार 5 चित लगभग 81% बार दिख ही जाते हैं।» |

In the first line `{h10}` is the live count of heads after ten tosses ({h10=3} with seed 1). Replies in task 3 for the other two: «क्या सिक्के को पता है कि पिछली बार क्या आया था?»
Hints: 1 «पहले चुनिए, फिर ‘10 बार’ दबाइए। ‘फिर से’ दबाकर कई बार देखिए।» · 2 «‘1,000 बार’ दबाइए और चिह्न को भरे हुए दंड के सिरे पर रखिए।» · 3 «‘100 बार’ दबाते रहिए। लगातार 5 दिखते ही प्रश्न खुल जाएगा।»

**क्या हुआ**

1. `{coin:'fair', n:10}`; lights the left end of the curve.
   > आरंभ में चित का भाग बहुत उछलता है। 10 उछालों में 3 भी आ सकते हैं और 8 भी। थोड़े प्रयोग धोखा दे सकते हैं।
2. `{coin:'fair', n:1000}`; lights the right end.
   > उछाल बढ़ने पर भाग एक जगह टिकने लगता है: 100 में {h100=53}, और 1,000 में {h1000=505} चित। जहाँ वह टिकता है, वही **प्रायिकता** (probability) है।
3. `{coin:'hidden', n:1000}`; lights the cloth coming off.
   > इसी तरह किसी अज्ञात बात की प्रायिकता नापते हैं: बार-बार देखिए और गिनिए। जितने अधिक प्रयोग, उतना पक्का अनुमान।
4. `{coin:'fair', n:100}`; lights a run.
   > लगातार 5 चित का अर्थ यह नहीं कि अब पट की बारी है। हर उछाल नया है और उसकी प्रायिकता 50% ही है।
5. The guess. All end with: > 70% एक दिन के बारे में वचन नहीं है। ऐसे बहुत-से दिन लीजिए, तो 100 में लगभग 70 में वर्षा मिलती है।
   - 100 days: > आपका उत्तर यही था, और प्रयोग भी यही दिखाता है।
   - time: > आपने समय का भाग चुना था। पर यह संख्या वर्षा की अवधि नहीं बताती।
   - area: > आपने क्षेत्र का भाग चुना था। मौसम विभाग किसी एक स्थान की संभावना बताता है।
   - none: > प्रायिकता एक बार की नहीं, बहुत बार की बात है।

Text hidden: the curve shakes wildly at first and then hugs the dashed line.

### 4. Formula

```
P = \dfrac{\out{\hi{अनुकूल परिणाम}}}{\hi{कुल परिणाम}}
```

> **ऐसे पढ़िए:** पी बराबर अनुकूल परिणाम बटा कुल परिणाम।
>
> सब परिणाम बराबर संभव हों, तो गिनिए: कितने परिणाम चाहिए, और कुल कितने हैं।

| Symbol | Meaning shown on the page |
|---|---|
| `P` | प्रायिकता: 0 (कभी नहीं) से 1 (सदा) तक |
| अनुकूल परिणाम | वे परिणाम जिन्हें हम गिन रहे हैं |
| कुल परिणाम | सब बराबर संभव परिणाम |

### 5. By hand

**Worked example.**
> एक पासा फेंका। 5 या 6 आने की प्रायिकता कितनी है?

1. > कुल परिणाम 6 हैं: 1, 2, 3, 4, 5 और 6
2. > अनुकूल परिणाम 2 हैं: 5 और 6
3. > P = 2 ÷ 6 = {d1=0.33}, अर्थात् लगभग 33%
4. > न आने की प्रायिकता: 1 − 0.33 = {d2=0.67}, क्योंकि दोनों मिलकर सदा 1 होते हैं।

**Practice.**
> डिब्बे में 3 लाल, 5 नीली और 2 हरी गोलियाँ हैं। बिना देखे एक निकाली। वह लाल न हो, इसकी प्रायिकता कितनी है?

Right: {p=0.7}. Mistakes: {pa=0.3} → «यह लाल निकलने की प्रायिकता है। प्रश्न उलटा है।» · {pb=0.5} → «केवल नीली गिनीं। हरी भी लाल नहीं है।» · else → «कुल 10 गोलियाँ हैं। उनमें से कितनी लाल नहीं हैं?»
Solution: > लाल को छोड़कर 5 + 2 = 7 गोलियाँ हैं। P = 7 ÷ 10 = 0.7 है। दूसरा ढंग: 1 − 0.3 भी यही देता है।

### 6. Where in AI

Station `next`.
> भाषा मॉडल एक शब्द नहीं देता। वह हर संभव **टोकन** (token: शब्द या उसका टुकड़ा) की प्रायिकता देता है, जैसे ‘चाय’ 60% और ‘दूध’ 25% (काल्पनिक संख्याएँ)।
> फिर उनमें से एक निकाला जाता है, जैसे भारी-हल्के सिरों वाला पासा फेंका हो। इसीलिए एक ही प्रश्न पर उत्तर बदल सकता है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `OpmEm4PgLpU` | Intro to theoretical probability- 1/2 (Hindi) | Khan Academy India | हिंदी | 8:41 | whole | «प्रायिकता को यूँ लिखिए: अनुकूल परिणाम ÷ कुल परिणाम।» | title only |
| main, animated | `Nos-xOCpQqg` | Experimental versus theoretical probability simulation \| Probability \| AP Statistics \| Khan Academy | Khan Academy | अंग्रेज़ी | 4:57 | whole | «देखिए कि उछालें बढ़ने पर चित का भाग 50% के पास ठहर जाता है।» | chapter titles |
| extra | `KzfWUEJjG18` | Math Antics - Basic Probability | mathantics | अंग्रेज़ी | 11:28 | whole | «प्रायिकता की बुनियादी बातें, चित्रों में।» | title only |

### 8. Check

**Q1** > 1 से 10 तक की पर्चियों में से एक निकाली। 8 या उससे बड़ी संख्या आने की प्रायिकता?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=0.3} | yes | «8, 9 और 10, अर्थात् 10 में से 3 पर्चियाँ।» |
| {q1a=0.2} | no | «8 भी गिनिए: प्रश्न ‘8 या उससे बड़ी’ का है।» |
| {q1b=0.8} | no | «यह 8 या उससे छोटी संख्या की प्रायिकता है।» |

**Q2** > निष्पक्ष सिक्के में लगातार 5 बार चित आया। अगली बार चित की प्रायिकता?

| Option | Right? | Explanation shown |
|---|---|---|
| «50%» | yes | «हर उछाल पिछले उछालों से स्वतंत्र है।» |
| «50% से कम, अब पट की बारी है» | no | «सिक्के की कोई स्मृति नहीं होती, इसलिए ‘बारी’ भी नहीं होती।» |
| «50% से अधिक, चित चल रहा है» | no | «निष्पक्ष सिक्के में लगातार आना केवल संयोग है।» |

**Q3** > एक मॉडल ने किसी उत्तर को 80% प्रायिकता दी, और वह त्रुटिपूर्ण निकला। इसका अर्थ क्या है?

| Option | Right? | Explanation shown |
|---|---|---|
| «ऐसे 100 उत्तरों में लगभग 20 चूक सकते हैं, यह उनमें से एक है» | yes | «80% पक्का वचन नहीं है। मॉडल को परखने के लिए ऐसे बहुत-से उत्तर देखने पड़ते हैं।» |
| «मॉडल की गणना टूटी हुई है» | no | «एक चूक से यह सिद्ध नहीं होता। 100 में 50 चूकें, तब संदेह कीजिए।» |
| «80% से ऊपर वाला उत्तर कभी नहीं चूकता» | no | «100% से नीचे की हर प्रायिकता में चूक संभव है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const tossRun = (seed, n, p) => { const r = mulberry32(seed); return Array.from({ length: n }, () => (r() < p ? 1 : 0)); };
const longestRun = list => list.reduce(([best, now], h) => { const next = h ? now + 1 : 0; return [Math.max(best, next), next]; }, [0, 0])[0];
const HIDDEN = [0.7, 0.35, 0.6, 0.25, 0.8];
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| exact | `binomialProbability(10, 5, 0.5)` | 0.24609375 | 24.6% |
| h10 | `sum(tossRun(1, 10, 0.5))` | same | 3 |
| h100 | `sum(tossRun(1, 100, 0.5))` | same | 53 |
| h1000 | `sum(tossRun(1, 1000, 0.5))` | same | 505 |
| d1 | `2 / 6` | 0.3333333333 | 0.33 |
| d2 | `1 - 2 / 6` | 0.6666666667 | 0.67 |
| p | `7 / 10` | same | 0.7 |
| pa | `3 / 10` | same | 0.3 |
| pb | `5 / 10` | same | 0.5 |
| q1 | `3 / 10` | same | 0.3 |
| q1a | `2 / 10` | same | 0.2 |
| q1b | `8 / 10` | same | 0.8 |

These are true (each is a test):

- `longestRun(tossRun(1, 1000, 0.5)) >= 5`
- `Math.abs(sum(tossRun(1, 1000, 0.7)) / 1000 - 0.7) < 0.05`
- `(() => { let state = [1, 0, 0, 0, 0], done = 0; for (let i = 0; i < 100; i++) { const all = sum(state); done += state[4] / 2; state = [all / 2, state[0] / 2, state[1] / 2, state[2] / 2, state[3] / 2]; } return Math.abs(done - 0.81) < 0.001; })()`

Given: the fair coin, `HIDDEN`, seed 1, the die, the ten balls. The third check is the exact chance of five heads in a row within 100 tosses. No task is done at `START`; `share` is «–» while n is 0.

### 10. Closing

> **एक पंक्ति में:** प्रायिकता वह भाग है जिस पर परिणाम बहुत-से प्रयोगों के बाद टिकता है।
> **शब्द का मूल:** प्रायिकता = प्रायः (अधिकतर, संभवतः) से प्रायिक + ता - "किसी बात के होने की संभावना" (आधुनिक शब्द)
> **अगला पाठ:** 4.3 बहुत बार में औसतन जो मिले: प्रत्याशित मान। चाहें तो पहले पगडंडी 4.2 देखिए।

---

## 4.2 जब यह पता हो, तब कितनी प्रायिकता: बेज़ प्रमेय

- Folder `lessons/4-2-bayes/` · Stage 6 · Side road
- Under the title: «सप्रतिबंध प्रायिकता · conditional probability · कंडीशनल प्रॉबेबिलिटी» and «बेज़ प्रमेय · Bayes' theorem». Time: «लगभग 25 मिनट करने में, 17 मिनट देखने में»
- Line under the title: «पगडंडी: इसे छोड़ने पर आगे कुछ नहीं अटकेगा।»

### 1. Goal and needs

After this lesson the reader can work out, by counting people, what a positive report really says. Needs 4.1. Reminder card:

> **याद कीजिए: प्रायिकता कैसे गिनते हैं?**
> अनुकूल परिणाम बटा कुल परिणाम। 100 में से 1 का अर्थ 1% है।

### 2. Opening question

> एक रोग 100 में से 1 व्यक्ति को है। एक जाँच रोगियों में 90% बार धनात्मक आती है, और स्वस्थ लोगों में भी 9% बार।
> किसी की रिपोर्ट धनात्मक आई। उसे रोग होने की प्रायिकता लगभग कितनी है? पहले अनुमान लगाइए।

Buttons: «लगभग 90%», «लगभग 50%», «लगभग 9%» (right).

### 3. Experiment

**Picture.** 10,000 small squares, 100 across and 100 down, one per person, in four blocks with a legend and whole counts: «रोगी, रिपोर्ट धनात्मक» (solid), «रोगी, रिपोर्ट ऋणात्मक» (hatched), «स्वस्थ, रिपोर्ट धनात्मक» (striped), «स्वस्थ, रिपोर्ट ऋणात्मक» (pale). The button «केवल धनात्मक रिपोर्ट रखिए» lets the two negative blocks fade away and brings the other two together as one new whole, with one bar split between them.

**Controls.** (1) Chips «रोग कितनों को»: 0.1%, 1%, 5%, 10%, 20%. (2) Chips «जाँच»: «क: रोगी 90%, स्वस्थ 9%», «ख: रोगी 99%, स्वस्थ 5%», «ग: रोगी 99%, स्वस्थ 1%» (the share with a positive report). (3) Button «केवल धनात्मक रिपोर्ट रखिए» / «सबको दिखाइए». Also «पहले जैसा».

`START = { percent: 1, test: 'a', view: 'all' }`. `derive`: `c = people(percent, test)`, `answer = c.answer`.

**Read-outs:** «रोगी: 100», «धनात्मक रिपोर्ट: –», «उनमें रोगी: –» (both filled in when only the positives are shown). Label: «काल्पनिक संख्याएँ».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «10,000 में से कितनों की रिपोर्ट धनात्मक आएगी? पहले चुनिए, फिर ‘केवल धनात्मक रिपोर्ट रखिए’ दबाइए।» chips «90», «981», «9,000» | `memo.predicted !== undefined && percent === 1 && test === 'a' && view === 'positive'` | predicted 981; view positive | 981: «कार्य 1 पूर्ण: {pos=981} लोग, जैसा आपने चुना था। उनमें केवल {tp=90} रोगी हैं।» other: «कार्य 1 पूर्ण: {pos=981} लोग। {tp=90} रोगी हैं और {fp=891} स्वस्थ, क्योंकि स्वस्थ लोग बहुत अधिक हैं।» |
| 2 | «जाँच ‘क’ ही रखिए। रोग कितना सामान्य हो कि धनात्मक रिपोर्ट वाले आधे से अधिक लोग रोगी हों? सबसे छोटा विकल्प चुनिए।» | `test === 'a' && percent === 10` | percent 10 | «कार्य 2 पूर्ण: 10% पर {a10=52.6%} होता है, 5% पर केवल {a5=34.5%} था। वही जाँच, पर अर्थ बदल गया।» |
| 3 | «रोग फिर 1% कीजिए। ऐसी जाँच चुनिए जिसमें धनात्मक रिपोर्ट का अर्थ ठीक आधा-आधा हो।» | `percent === 1 && answer === 0.5` | test c | «कार्य 3 पूर्ण: जाँच ‘ग’ में {c1=99} रोगी और 99 स्वस्थ आते हैं। 99% वाली जाँच भी यहाँ केवल {c3=50}% बताती है।» |

Hints: 1 «रोगी 100 हैं और उनमें 90%। स्वस्थ 9,900 हैं और उनमें 9%» · 2 «विकल्प एक-एक करके बढ़ाइए और दंड देखिए।» · 3 «स्वस्थ लोगों में धनात्मक रिपोर्ट जितनी कम, उतना अच्छा।»

**क्या हुआ**

1. view all; lights the two ill blocks.
   > 10,000 लोगों में 100 रोगी और {ok=9,900} स्वस्थ हैं। जाँच चलाने से पहले ही यह अंतर बहुत बड़ा है।
2. view positive; lights both blocks.
   > धनात्मक रिपोर्ट 981 लोगों की है: 90 रोगी और 891 स्वस्थ। रिपोर्ट आने के बाद हमारा ‘कुल’ बदल गया। अब केवल यही लोग गिने जाते हैं।
3. view positive; lights the split bar.
   > 981 में से 90, अर्थात् {ans=9.2%} लोग रोगी हैं। किसी जानकारी के बाद बची प्रायिकता को **सप्रतिबंध प्रायिकता** (conditional probability) कहते हैं। इसे उलटने का नियम **बेज़ प्रमेय** (Bayes' theorem) है।
4. percent 10; lights the change.
   > रोग जितना सामान्य हो, धनात्मक रिपोर्ट उतनी भारी पड़ती है। इसलिए ‘जाँच कितनी अच्छी है’ के साथ ‘रोग कितनों को है’ भी पूछना पड़ता है।
5. The guess. All end with: > रोग विरल था, इसलिए धनात्मक रिपोर्ट वालों में अधिकतर स्वस्थ निकले। उत्तर लगभग 9% है।
   - 9%: > आपका अनुमान लगभग 9% था, और गिनती भी यही कहती है।
   - 90%: > आपने 90% चुना था। वह रोगियों में धनात्मक आने का भाग है। प्रश्न उलटा था: धनात्मक में रोगी कितने?
   - 50%: > आपने 50% चुना था। हो या न हो, इन दोनों का भार बराबर नहीं है।
   - none: > पहले सब धनात्मक गिनिए, फिर उनमें रोगी गिनिए।

Text hidden: a small solid block sits beside a large striped one, and only these two remain.
Honesty line: > ये संख्याएँ काल्पनिक हैं। डॉक्टर लक्षण देखकर ही जाँच करवाते हैं, इसलिए वास्तविक प्रायिकता अलग होती है। अपनी रिपोर्ट का अर्थ डॉक्टर से पूछिए।

### 4. Formula

```
P(A \mid B) = \dfrac{P(B \mid A)\; P(A)}{P(B)}
```

> **ऐसे पढ़िए:** पी ए, दिया है बी, बराबर: ऊपर पी बी, दिया है ए, गुणा पी ए, नीचे पी बी।
>
> A रोग है, B धनात्मक रिपोर्ट। ऊपर वे लोग हैं जो रोगी भी हैं और धनात्मक भी। नीचे सब धनात्मक लोग हैं।

| Symbol | Meaning shown on the page |
|---|---|
| `P(A \| B)` | B पता होने पर A की प्रायिकता |
| `\|` | ‘दिया है’: इसके बाद की बात हमें पता है |
| `P(A)` | जानकारी आने से पहले की प्रायिकता |

### 5. By hand

**Worked example.**
> ऊपर वाले रोग की गणना 10,000 लोगों में कीजिए।

1. > रोगी 1%, अर्थात् 100 हैं। स्वस्थ 9,900 हैं।
2. > रोगी और धनात्मक: 100 का 90% = 90
3. > स्वस्थ और धनात्मक: 9,900 का 9% = 891
4. > 90 ÷ (90 + 891) = 90 ÷ 981 = 9.2%

**Practice.**
> 1,000 पूछताछ में 10% लोग अंत में खरीदते हैं। एक साधन खरीदने वालों में 80% पर और न खरीदने वालों में 20% पर ‘पक्का ग्राहक’ लिखता है। जिस पर यह लिखा है, वह कितने प्रतिशत संभावना से खरीदेगा?

Right: {p=31} (accept 30 to 31). Mistakes: 80 → «यह खरीदने वालों में से चिह्नित लोगों का भाग है। प्रश्न उलटा है।» · 10 → «यह चिह्न देखने से पहले की प्रायिकता है।» · else → «पहले गिनिए: 100 खरीदने वाले और 900 न खरीदने वाले। दोनों में से कितनों पर लिखा गया?»
Solution: > खरीदने वाले 100 हैं, उनमें {l1=80} पर लिखा गया। शेष 900 में {l2=180} पर लिखा गया। 80 ÷ {l3=260} लगभग 31% है। पहले 10% था, इसलिए चिह्न काम का है, पर पक्का नहीं।

### 6. Where in AI

Station `next`.
> भाषा मॉडल की हर प्रायिकता सप्रतिबंध है: ‘अब तक के शब्द दिए हैं, तो अगला **टोकन** (token) क्या होगा?’ पहले के शब्द बदलिए, सब प्रायिकताएँ बदल जाती हैं।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `Fv_LGQKgWi0` | Bayes Theorem Explained with Solved Example in Hindi ll Machine Learning Course | 5 Minutes Engineering | हिंदी | 11:08 | whole | «पहचानिए कि कौन-सी प्रायिकता दी गई है और कौन-सी पूछी गई है।» | title only |
| main, animated | `lG4VkPoG3ko` | The medical test paradox, and redesigning Bayes' rule | 3Blue1Brown | अंग्रेज़ी | 21:14 | 0:00 to 5:49 | «गिनिए: 1,000 महिलाओं में 9 सही और 89 गलत पॉज़िटिव, अर्थात् लगभग 11 में 1» | transcript read |
| extra | `HZGCoVF3YvM` | Bayes theorem, the geometry of changing beliefs | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 15:11 | 0:00 to 7:50 | «देखिए कि नया प्रमाण पुराने अनुमान को कैसे बदलता है।» | transcript read |
| extra | `VQl5_K7V44g` | Bayes Theorem Introduction: Probability [In Hindi] | HeyBSP | हिंदी | 9:56 | whole | «बेज़ प्रमेय एक उदाहरण से, हिंदी में।» | title only |

### 8. Check

**Q1** > आधे ईमेल अवांछित हैं। ‘मुफ़्त’ शब्द 80% अवांछित और 20% सामान्य ईमेल में आता है। ‘मुफ़्त’ वाला ईमेल कितने प्रतिशत संभावना से अवांछित है?

| Option | Right? | Explanation shown |
|---|---|---|
| 80% | yes | «100 में 50 अवांछित हैं, उनमें 40 में यह शब्द है। सामान्य 50 में 10 में है। 40 ÷ 50 = {q1=80}% है।» |
| «50%» | no | «यह शब्द देखने से पहले की प्रायिकता है।» |
| «20%» | no | «यह सामान्य ईमेल में शब्द आने का भाग है।» |

**Q2** > P(रोग | धनात्मक) और P(धनात्मक | रोग) के बारे में कौन-सी बात सही है?

| Option | Right? | Explanation shown |
|---|---|---|
| «दोनों अलग हैं और बहुत दूर हो सकते हैं» | yes | «हमारे उदाहरण में एक 9.2% है और दूसरा 90%।» |
| «दोनों सदा बराबर हैं» | no | «कुल बदल जाता है: एक में सब धनात्मक गिने जाते हैं, दूसरे में सब रोगी।» |
| «दोनों का योग 1 है» | no | «योग 1 तब होता है जब दोनों एक ही ‘कुल’ के दो भाग हों।» |

**Q3** > वही जाँच ‘क’, पर रोग 1,000 में से 1 को है। धनात्मक रिपोर्ट का अर्थ क्या होगा?

| Option | Right? | Explanation shown |
|---|---|---|
| «रोग की प्रायिकता और कम, लगभग 1%» | yes | «रोगी घटे, पर स्वस्थ लोगों की धनात्मक रिपोर्टें लगभग उतनी ही रहीं। गणना से {rare=1%} आता है।» |
| «वही 9%, क्योंकि जाँच वही है» | no | «जाँच वही है, पर लोगों का मिश्रण बदल गया।» |
| «90%» | no | «वह रोगियों के भीतर का भाग है, जो कभी नहीं बदला।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const TESTS = { a: [0.9, 0.09], b: [0.99, 0.05], c: [0.99, 0.01] };
const people = (percent, test) => bayesCounts(10000, percent / 100, ...TESTS[test]);
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| ill | `people(1, 'a').ill` | same | 100 |
| ok | `people(1, 'a').healthy` | 9900 | 9,900 |
| tp | `people(1, 'a').illPositive` | same | 90 |
| fp | `people(1, 'a').healthyPositive` | same | 891 |
| pos | `people(1, 'a').positives` | same | 981 |
| ans | `people(1, 'a').answer` | 0.09174311927 | 9.2% |
| a5 | `people(5, 'a').answer` | 0.3448275862 | 34.5% |
| a10 | `people(10, 'a').answer` | 0.5263157895 | 52.6% |
| t10 | `people(10, 'a').illPositive` | same | 900 |
| pos10 | `people(10, 'a').positives` | 1710 | 1,710 |
| c1 | `people(1, 'c').illPositive` | same | 99 |
| c2 | `people(1, 'c').positives` | same | 198 |
| c3 | `100 * people(1, 'c').answer` | same | 50 |
| l1 | `bayesCounts(1000, 0.1, 0.8, 0.2).illPositive` | same | 80 |
| l2 | `bayesCounts(1000, 0.1, 0.8, 0.2).healthyPositive` | same | 180 |
| l3 | `bayesCounts(1000, 0.1, 0.8, 0.2).positives` | same | 260 |
| p | `100 * bayes(0.1, 0.8, 0.2)` | 30.76923077 | 31 |
| q1 | `100 * bayes(0.5, 0.8, 0.2)` | same | 80 |
| rare | `bayes(0.001, 0.9, 0.09)` | 0.009910802775 | 1% |

These are true (each is a test):

- `[0.1, 1, 5].every(v => people(v, 'a').answer < 0.5) && people(10, 'a').answer > 0.5`
- `people(1, 'c').answer === 0.5 && people(1, 'b').answer < 0.5`

Given: 10,000 people, the five shares, `TESTS`, the practice's 10%, 80%, 20%. At 10%: {t10=900} of {pos10=1,710}. With test ग: 99 of {c2=198}. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** नई जानकारी मिलने पर केवल वही लोग गिनिए जो उससे मेल खाते हैं, फिर भाग निकालिए।
> **शब्द का मूल:** सप्रतिबंध = स (साथ) + प्रतिबंध (रोक, बंधन) - "किसी बंधन के साथ"
> **अगला पाठ:** 4.3 बहुत बार में औसतन जो मिले: प्रत्याशित मान

---

## 4.3 बहुत बार में औसतन जो मिले: प्रत्याशित मान

- Folder `lessons/4-3-expected-value/` · Stage 6 · Main road
- Under the title: «प्रत्याशित मान · expected value · एक्सपेक्टेड वैल्यू». Time: «लगभग 25 मिनट करने में, 13 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can work out an expected value and see it as the balance point of a distribution. Needs 4.1 and 1.5. Reminder card:

> **याद कीजिए: Σ (सिग्मा) क्या कहता है?**
> सब पदों को जोड़िए। और प्रायिकता 0.3 का अर्थ है 10 में लगभग 3 बार।

### 2. Opening question

> एक साधारण पासा हज़ारों बार फेंका और सब संख्याओं का औसत निकाला।
> औसत किस संख्या के पास पहुँचेगा? पहले अनुमान लगाइए।

Buttons: «3», «3.5» (right), «6».

### 3. Experiment

**Picture.** «एक दिन में कितने ऑर्डर» from 0 to 5: over each number a stack of blocks, ten blocks in all, each worth 10%. The stacks stand on a plank; a triangle under the plank marks where it balances. When a block moves, the plank tips for a moment and the triangle slides to the new balance point. Draws fall as small dots onto the numbers, and a thin line shows their average so far.

**Controls.** (1) The blocks: drag one to another number, or tap a stack and then the target; with keys, arrows choose and Enter picks up and drops. (2) Draw buttons «10 बार», «1,000 बार». (3) «पहले जैसा». Moving a block clears the draws.

`START = { blocks: [1, 2, 3, 2, 1, 1], held: null, seed: 1, drawn: 0 }`. `derive`: `probs = blocks ÷ 10`, `centre = balance(blocks)`, `average = drawMany(seed, blocks, drawn)`.

**Read-outs:** «संतुलन बिंदु: {s0=2.3}», «नमूनों का औसत: –». Label: «काल्पनिक संख्याएँ».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «0 का इकलौता खंड उठाकर 5 पर रखिए। संतुलन बिंदु कितना खिसकेगा? पहले चुनिए।» chips «0.1», «0.5», «5» | `memo.predicted !== undefined && blocks.join() === '0,2,3,2,1,2'` | predicted 0.5; those blocks | 0.5: «कार्य 1 पूर्ण: 2.3 से {s1=2.8} हुआ, जैसा आपने चुना था। दूरी 5 थी और भाग 0.1, गुणनफल 0.5 है।» other: «कार्य 1 पूर्ण: 2.3 से 2.8 हुआ, अर्थात् 0.5 खिसका। दूरी 5 को भाग 0.1 से गुणा कीजिए।» |
| 2 | «संतुलन बिंदु ठीक 3 पर लाइए, पर 3 के ऊपर एक भी खंड न रहे।» | `close(centre, 3) && blocks[3] === 0` | `{blocks:[1,2,2,0,1,4]}` | «कार्य 2 पूर्ण: औसत 3 है, पर 3 कभी आता ही नहीं। संतुलन बिंदु कोई संभव परिणाम हो, यह आवश्यक नहीं।» |
| 3 | «पहले 10 बार निकालिए, फिर 1,000 बार। नमूनों का औसत संतुलन बिंदु से 0.1 के भीतर लाइए।» | `memo.small && drawn >= 1000 && Math.abs(average - centre) <= 0.1` | small seen; drawn 1000 | «कार्य 3 पूर्ण: 10 बार में औसत दूर रह सकता है, 1,000 बार में वह संतुलन बिंदु से चिपक जाता है।» |

`memo.small` becomes true when 10 draws were made on the present blocks.
Hints: 1 «पहले चुनिए, फिर 0 का खंड छूकर 5 को छुइए।» · 2 «3 के दोनों खंड दूर ले जाइए, फिर दूसरी ओर से संतुलन बनाइए।» · 3 «‘10 बार’ और फिर ‘1,000 बार’ दबाइए।»

**क्या हुआ**

1. START; lights the stacks.
   > हर संख्या के ऊपर उसकी प्रायिकता रखी है, और सब मिलकर 1 हैं। इस पूरी सूची को **बंटन** (distribution) कहते हैं।
2. `{blocks:[0,2,3,2,1,2]}`; lights the far block.
   > जो परिणाम दूर है, वह औसत को अधिक खींचता है। हर मान अपनी प्रायिकता जितना भारी है। संतुलन बिंदु को **प्रत्याशित मान** (expected value) कहते हैं।
3. drawn 10 then 1,000; lights the thin line.
   > थोड़े नमूनों का औसत उछलता है। बहुत नमूनों का औसत प्रत्याशित मान पर आ टिकता है। यहाँ 10 बार में {d10=2.9} आया, और 1,000 बार में {d1000=2.27} आया।
4. The guess. All end with: > पासे की छह संख्याएँ बराबर भारी हैं। उनका संतुलन बिंदु {die=3.5} है, 3 और 4 के ठीक बीच।
   - 3.5: > आपका अनुमान 3.5 था, और वही संतुलन बिंदु है।
   - 3: > आपका अनुमान 3 था। 6 का आधा 3 है, पर पासा 1 से चलता है, 0 से नहीं।
   - 6: > आपका अनुमान 6 था। वह सबसे बड़ी संख्या है, औसत वहाँ नहीं पहुँच सकता।
   - none: > औसत वहीं टिकता है जहाँ पटरी संतुलित होती है।

Text hidden: a plank tips and its support slides; dots gather and their line comes to rest above the support.

### 4. Formula

```
E[X] = \sum \inp{x}\, P(\inp{x})
```

> **ऐसे पढ़िए:** ई एक्स बराबर सिग्मा, एक्स गुणा पी एक्स।
>
> हर मान को उसकी प्रायिकता से गुणा कीजिए और सब जोड़िए।

| Symbol | Meaning shown on the page |
|---|---|
| `E[X]` | प्रत्याशित मान: बहुत बार में औसतन कितना |
| `x` | एक संभव मान |
| `P(x)` | उस मान की प्रायिकता |

Live: the six products and their sum, `\out{\val{centre}{2.3}}`.

### 5. By hand

**Worked example.**
> एक दुकान हर ग्राहक को एक पर्ची देती है। 10 में से 6 पर ₹0, 3 पर ₹100 और 1 पर ₹500 की छूट है। हर ग्राहक पर औसतन कितनी छूट जाती है?

1. > प्रायिकताएँ: 0.6, 0.3 और 0.1
2. > गुणनफल: 0 × 0.6 = 0, फिर 100 × 0.3 = {e2=30}, फिर 500 × 0.1 = {e3=50}
3. > योग: ₹{ev=80} प्रति ग्राहक। 1,000 ग्राहकों पर लगभग ₹80,000 का प्रबंध रखना होगा।

**Practice.**
> ₹20 की एक पर्ची है। 100 में से 1 पर्ची पर ₹1,000 मिलते हैं, शेष पर कुछ नहीं। मूल्य घटाकर हर पर्ची पर औसतन कितना लाभ या घाटा है?

Right: {p=−10}. Mistakes: 10 → «₹10 तो औसत पुरस्कार है। पर्ची का मूल्य भी घटाइए।» · 980 → «यह केवल जीतने वाले का लाभ है। वह 100 में 1 बार आता है।» · else → «1,000 × 0.01 निकालिए, फिर 20 घटाइए।»
Solution: > औसत पुरस्कार 1,000 × 0.01 = ₹{win=10} है। ₹20 देने पर औसतन ₹10 का घाटा है। बहुत-सी पर्चियाँ लेने से घाटा निश्चित होता जाता है।

### 6. Where in AI

Station `loss`.
> प्रशिक्षण में मॉडल हर उदाहरण पर कुछ भूल करता है। लक्ष्य उस भूल का औसत घटाना है, अर्थात् उसका प्रत्याशित मान।
> सब उदाहरण एक साथ नहीं देखे जाते। एक छोटे समूह का औसत पूरे औसत का अनुमान बन जाता है, जैसे प्रयोग के नमूने।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `H2Ji-Q4MfqU` | Mathematical Expectation, Variance Of Continuous & Discrete Random Variable | Dr.Gajendra Purohit | हिंदी (अंग्रेज़ी शब्दों के साथ) | 12:48 | 1:10 to 6:20 | «प्रत्याशित मान को यूँ देखिए: हर मान × उसकी प्रायिकता, फिर सबका योग।» | chapter titles |
| main, animated | `KLs_7b7SKi4` | Expected Values, Main Ideas!!! | StatQuest with Josh Starmer | अंग्रेज़ी | 13:39 | 0:20 to 8:02 | «निकालिए कि 1 डॉलर की एक शर्त औसतन कितने की पड़ती है।» | chapter titles |
| extra | `oI3hZJqXJuc` | The Main Ideas behind Probability Distributions | StatQuest with Josh Starmer | अंग्रेज़ी | 5:15 | whole | «देखिए कि खानों में बँटे माप एक वक्र बन जाते हैं।» | chapter titles |

### 8. Check

**Q1** > बंटन में सब प्रायिकताओं का योग कितना होता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «सदा 1» | yes | «कोई न कोई परिणाम आएगा ही, इसलिए सब भाग मिलकर पूरा 1 बनते हैं।» |
| «प्रत्याशित मान जितना» | no | «प्रत्याशित मान में हर प्रायिकता मान से गुणा होती है। वह अलग संख्या है।» |
| «मानों की गिनती जितना» | no | «मान कितने भी हों, भाग मिलकर 1 ही रहते हैं।» |

**Q2** > 70% बार 0 और 30% बार 10 आता है। प्रत्याशित मान कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q2=3} | yes | «0 × 0.7 + 10 × 0.3 = 3 है।» |
| {q2a=5} | no | «यह 0 और 10 का सीधा औसत है। 0 अधिक बार आता है, इसलिए वह अधिक भारी है।» |
| «0» | no | «0 सबसे अधिक बार आता है, पर औसत में 10 का भी योगदान है।» |

**Q3** > एक परिवार में औसतन 1.8 बच्चे हैं। क्या यह संभव है?

| Option | Right? | Explanation shown |
|---|---|---|
| «हाँ, औसत कोई संभव मान हो, यह आवश्यक नहीं» | yes | «कार्य 2 में भी 3 पर एक खंड नहीं था, फिर भी औसत 3 था।» |
| «नहीं, बच्चे पूर्णांक में होते हैं» | no | «एक परिवार में पूर्णांक होते हैं, पर बहुत परिवारों का औसत बीच में पड़ सकता है।» |
| «केवल तब, जब आधे परिवारों में 1.8 हों» | no | «किसी भी परिवार में 1.8 बच्चे नहीं होते।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const VALUES = [0, 1, 2, 3, 4, 5];
const balance = blocks => expectedValue(VALUES, blocks.map(b => b / 10));
const drawMany = (seed, blocks, n) => { const r = mulberry32(seed), p = blocks.map(b => b / 10); return mean(Array.from({ length: n }, () => sampleIndex(r, p))); };
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| s0 | `balance([1, 2, 3, 2, 1, 1])` | same | 2.3 |
| s1 | `balance([0, 2, 3, 2, 1, 2])` | same | 2.8 |
| d10 | `drawMany(1, [1, 2, 3, 2, 1, 1], 10)` | same | 2.9 |
| d1000 | `drawMany(1, [1, 2, 3, 2, 1, 1], 1000)` | 2.269 | 2.27 |
| ev | `expectedValue([0, 100, 500], [0.6, 0.3, 0.1])` | same | 80 |
| e2 | `100 * 0.3` | same | 30 |
| e3 | `500 * 0.1` | same | 50 |
| plain | `mean([0, 100, 500])` | same | 200 |
| p | `1000 * 0.01 - 20` | same | −10 |
| win | `1000 * 0.01` | same | 10 |
| die | `expectedValue([1, 2, 3, 4, 5, 6], Array(6).fill(1 / 6))` | same | 3.5 |
| q2 | `expectedValue([0, 10], [0.7, 0.3])` | same | 3 |
| q2a | `mean([0, 10])` | same | 5 |

These are true (each is a test):

- `close(balance([1, 2, 2, 0, 1, 4]), 3)`
- `Math.abs(drawMany(1, [1, 2, 3, 2, 1, 1], 1000) - balance([1, 2, 3, 2, 1, 1])) <= 0.1`

Given: the start blocks, seed 1, the shop's discounts, the ticket. The plain average of 0, 100 and 500 would be {plain=200}: the page does not show it. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** प्रत्याशित मान हर मान को उसकी प्रायिकता जितना भार देकर निकाला गया औसत है।
> **शब्द का मूल:** प्रत्याशित = प्रत्याशा (प्रति + आशा) + इत - "जिसकी आशा की गई"
> **अगला पाठ:** 5.1 बीच का मान और फैलाव का नाप। भाग 4 पूर्ण हुआ।
