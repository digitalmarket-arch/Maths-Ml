# Part 5: सांख्यिकी (statistics)

Read `PLAN.md` and `plan/0-shared.md` first: they explain the page, the shared pieces and the marks (`«…»`, `{key=value}`, "done when"). Lesson 2.1 in `plan/2-calculus.md` is the model for shape and care. Words come from `plan/glossary.md`.

What this part is for: many numbers are described by two (middle and spread), by a line, or by the question "could this be chance?". Lesson 5.1 is on the main road; the other three are side roads.

| Lesson | Folder | Road | One idea |
|---|---|---|---|
| 5.1 बीच का मान और फैलाव का नाप | `lessons/5-1-mean-and-spread/` | main | One number for the middle, one for the spread |
| 5.2 घंटी जैसा वक्र: प्रसामान्य बंटन | `lessons/5-2-normal-distribution/` | side | Averages of many things pile up as a bell |
| 5.3 बिंदुओं के बीच से सबसे अच्छी रेखा: समाश्रयण | `lessons/5-3-correlation-regression/` | side | The line with the smallest average squared error |
| 5.4 अंतर सच है या संयोग: A/B जाँच | `lessons/5-4-ab-test/` | side | How big a gap can chance alone make? |

Built in stage 7. The site divides by n for variance everywhere; 5.1 says so once and shows the n − 1 answer beside it. In the video tables "title only" means: start it once and see that it fits.

---

## 5.1 बीच का मान और फैलाव का नाप

- Folder `lessons/5-1-mean-and-spread/` · Stage 7 · Main road
- Under the title: «माध्य, प्रसरण, मानक विचलन · mean, variance, standard deviation · मीन, वेरिएंस, स्टैंडर्ड डेविएशन». Time: «लगभग 25 मिनट करने में, 20 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can work out the mean, the variance and the standard deviation of a few numbers by hand and say what each tells. Needs 1.5. Reminder card:

> **याद कीजिए: औसत कैसे निकालते हैं?**
> सब संख्याएँ जोड़िए, फिर गिनती से भाग दीजिए। 2, 4 और 9 का औसत 15 ÷ 3 = 5 है।

### 2. Opening question

> एक नदी की औसत गहराई 1 मीटर है।
> क्या 1.6 मीटर लंबा व्यक्ति उसे पैदल पार कर सकता है? पहले अनुमान लगाइए।

Buttons: «हाँ, 1 मीटर तो कम है», «केवल औसत से कह नहीं सकते» (right), «नहीं, कभी नहीं».

### 3. Experiment

**Picture.** A number line from 0 to 20 with eight discs; equal numbers stand on top of each other. Under the line a triangle marks the mean, where the line balances; a small flag marks the median. A soft strip runs from one standard deviation below the mean to one above. With the switch «दूरियों के वर्ग» on, each disc gets a square whose side is its distance to the mean, and beside them stands one square with their average area: its side is the standard deviation.

**Controls.** (1) The eight discs, whole steps from 0 to 20 (keys: Tab chooses a disc, arrows move it). (2) Switch «दूरियों के वर्ग». (3) «पहले जैसा».

`START = { data: [2, 4, 4, 4, 5, 5, 7, 9], squares: false }`. `derive`: `centre = mean(data)`, `middle = median(data)`, `spread = standardDeviation(data)`, `low = below(data)`.

**Read-outs:** «माध्य: {m=5}», «माध्यिका: {med=4.5}», «मानक विचलन: {sd=2}».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «9 वाले बिंदु को 17 तक ले जाइए। माध्य और माध्यिका में से कौन अधिक खिसकेगा? पहले चुनिए।» chips «माध्य», «माध्यिका», «दोनों बराबर» | `memo.predicted !== undefined && centre === 6 && data.includes(17)` | predicted mean; `{data:[2,4,4,4,5,5,7,17]}` | mean: «कार्य 1 पूर्ण: माध्य 5 से {far=6} हुआ और माध्यिका {farmed=4.5} पर ही रही, जैसा आपने चुना था।» other: «कार्य 1 पूर्ण: माध्य 5 से 6 हुआ और माध्यिका 4.5 पर ही रही। माध्य हर संख्या की दूरी गिनता है, माध्यिका केवल क्रम।» |
| 2 | «माध्य 5 ही रखिए, पर मानक विचलन 3 से अधिक कर दीजिए।» | `centre === 5 && spread > 3` | `{data:[0,4,4,4,5,5,5,13]}` | «कार्य 2 पूर्ण: बीच वही है, फैलाव बढ़ गया। केवल माध्य बताने से यह अंतर छिप जाता है।» |
| 3 | «ऐसा कीजिए कि 8 में से 7 संख्याएँ माध्य से नीचे रहें।» | `low === 7` | `{data:[2,4,4,4,5,5,5,12]}` | «कार्य 3 पूर्ण: एक बड़ी संख्या माध्य को सबसे ऊपर खींच ले गई। ‘औसत वेतन’ में भी यही होता है, इसलिए माध्यिका भी पूछिए।» |

Hints: 1 «पहले चुनिए, फिर सबसे दाएँ वाला बिंदु खिसकाइए।» · 2 «एक बिंदु बाएँ और एक उतना ही दाएँ ले जाइए।» · 3 «सात बिंदु पास रखिए और आठवें को दूर ले जाइए।»

**क्या हुआ**

1. START; lights the triangle.
   > आठों संख्याओं का योग {total=40} है और 40 ÷ 8 = 5 है। औसत का पाठ्यपुस्तक वाला नाम **माध्य** (mean) है। रेखा यहीं संतुलित होती है।
2. `{data:[2,4,4,4,5,5,7,17]}`; lights the flag.
   > क्रम में रखने पर जो बीच में आए, वह **माध्यिका** (median) है। आठ संख्याओं में बीच की दो 4 और 5 हैं, इसलिए 4.5 है। दूर की एक संख्या उसे नहीं खींचती।
3. START with squares on; lights the squares.
   > माध्य से हर दूरी का वर्ग लीजिए और उन वर्गों का औसत निकालिए। यह **प्रसरण** (variance) है: {sq=32} ÷ 8 = {va=4} आता है।
4. START with squares on; lights the strip.
   > प्रसरण का वर्गमूल **मानक विचलन** (standard deviation) है: √4 = 2 होता है। वह बताता है कि संख्याएँ माध्य से प्रायः कितनी दूर रहती हैं।
5. START; lights the disc at 9.
   > 9 माध्य से 4 ऊपर है, अर्थात् {z=2} मानक विचलन ऊपर। इस तरह ₹ और किलो जैसी अलग संख्याएँ भी एक ही पैमाने पर आ जाती हैं।
6. The guess. All end with: > नदी कहीं 0.5 मीटर और कहीं 3 मीटर गहरी हो सकती है, और औसत फिर भी 1 रहेगा। बीच के साथ फैलाव भी पूछना पड़ता है।
   - cannot say: > आपने कहा था कि औसत से कह नहीं सकते, और यही इस पाठ की बात है।
   - yes: > आपने हाँ कहा था। औसत यह नहीं बताता कि सबसे गहरा स्थान कितना गहरा है।
   - no: > आपने नहीं कहा था। हो सकता है पूरी नदी 1 मीटर ही गहरी हो। केवल औसत से दोनों बातें संभव हैं।
   - none: > एक अकेली संख्या पूरे समूह की बात नहीं कह सकती।

Text hidden: pulling one disc away drags the triangle, not the flag; squares grow and the strip widens.

### 4. Formula

```
\bar{x} = \dfrac{1}{n}\sum \inp{x_i} \qquad \sigma^2 = \dfrac{1}{n}\sum (\inp{x_i} - \bar{x})^2 \qquad \out{\sigma} = \sqrt{\sigma^2}
```

> **ऐसे पढ़िए:** एक्स बार बराबर एक बटा एन, सिग्मा एक्स आई। सिग्मा का वर्ग बराबर एक बटा एन, सिग्मा, कोष्ठक में एक्स आई ऋण एक्स बार, कोष्ठक बंद, का वर्ग। सिग्मा बराबर वर्गमूल, सिग्मा का वर्ग।
>
> पहले माध्य, फिर दूरियों के वर्गों का औसत, फिर उसका वर्गमूल।

| Symbol | Meaning shown on the page |
|---|---|
| `x̄` | एक्स बार: माध्य |
| `n` | संख्याओं की गिनती |
| `σ²` | प्रसरण |
| `σ` | छोटा सिग्मा: मानक विचलन। बड़ा Σ जोड़ने का चिह्न है, यह उससे अलग है |

Note under the table: > यह साइट n से भाग देती है। संख्याएँ किसी बड़े समूह का नमूना हों, तो कुछ पुस्तकें n − 1 से भाग देती हैं। तब यहाँ उत्तर {sd1=2.14} आता है।

### 5. By hand

**Worked example.**
> संख्याएँ 2, 4, 4, 4, 5, 5, 7, 9 हैं। माध्य और मानक विचलन निकालिए।

1. > माध्य: 40 ÷ 8 = 5
2. > दूरियाँ: −3, −1, −1, −1, 0, 0, 2 और 4
3. > वर्ग: 9, 1, 1, 1, 0, 0, 4 और 16, जिनका योग 32 है।
4. > प्रसरण: 32 ÷ 8 = 4
5. > मानक विचलन: √4 = 2

**Practice.**
> पाँच दिन की बिक्री 6, 6, 8, 10 और 10 है। (क) माध्य कितना है? (ख) मानक विचलन कितना है, दो दशमलव तक?

(क) right: {pm=8}, mistake → «योग 40 है और दिन 5 हैं।»
(ख) right: {p=1.79}. Mistakes: {pv=3.2} → «यह प्रसरण है। वर्गमूल लेना शेष है।» · {pn=2} → «आपने 4 से भाग दिया। यहाँ 5 से भाग देते हैं।» · else → «दूरियाँ −2, −2, 0, 2, 2 हैं। उनके वर्ग जोड़कर 5 से भाग दीजिए।»
Solution: > वर्ग 4, 4, 0, 4, 4 का योग 16 है। प्रसरण 16 ÷ 5 = 3.2 और मानक विचलन √3.2 लगभग 1.79 है।

### 6. Where in AI

Station `network`.
> एक इनपुट ‘आयु’ 20 से 60 तक है और दूसरा ‘मासिक व्यय’ हज़ारों में। बड़ी संख्या वाला इनपुट सीखने पर हावी हो जाता है।
> इसलिए हर इनपुट में से माध्य घटाकर मानक विचलन से भाग देते हैं। बड़े मॉडल परतों के बीच भी ऐसा ही करते हैं।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `l_YszNIJfFA` | Tutorial 5-Measure Of Dispersion- Variance And Standard Deviation In Hindi | Krish Naik Hindi | हिंदी (अंग्रेज़ी शब्दों के साथ) | 17:00 | whole | «चरण देखिए: माध्य से दूरी, उसका वर्ग, औसत, फिर वर्गमूल।» | title only |
| main, animated | `SzZ6GpcfoQY` | Calculating the Mean, Variance and Standard Deviation, Clearly Explained!!! | StatQuest with Josh Starmer | अंग्रेज़ी | 14:22 | 3:35 to 6:30 | «देखिए कि औसत लेने से पहले दूरियों का वर्ग क्यों किया जाता है।» | chapter titles |
| extra | `X48cZ6DGaSw` | Tutorial 4- Measure Of Central Tendency- Mean, Median And Mode In Hindi | Krish Naik Hindi | हिंदी (अंग्रेज़ी शब्दों के साथ) | 13:55 | whole | «माध्य, माध्यिका और बहुलक का अंतर देखिए।» | title only |

### 8. Check

**Q1** > 3, 5 और 10 का माध्य कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=6} | yes | «योग 18 है और संख्याएँ 3 हैं।» |
| {q1a=5} | no | «यह माध्यिका है, अर्थात् क्रम में बीच की संख्या।» |
| {q1b=18} | no | «यह योग है। गिनती से भाग देना शेष है।» |

**Q2** > दो कक्षाओं का माध्य 60 अंक है। पहली का मानक विचलन 5 है, दूसरी का 20 है। इसका अर्थ क्या है?

| Option | Right? | Explanation shown |
|---|---|---|
| «दूसरी में अंक अधिक बिखरे हैं» | yes | «पहली में अधिकतर विद्यार्थी 60 के पास हैं, दूसरी में बहुत ऊपर और बहुत नीचे भी।» |
| «दूसरी कक्षा अधिक अच्छी है» | no | «बीच दोनों का एक ही है। मानक विचलन अच्छाई नहीं, फैलाव नापता है।» |
| «दूसरी में विद्यार्थी अधिक हैं» | no | «विद्यार्थियों की गिनती से यह पता नहीं चलता।» |

**Q3** > सब संख्याओं में 10 जोड़ दिए। मानक विचलन का क्या होगा?

| Option | Right? | Explanation shown |
|---|---|---|
| «वही रहेगा» | yes | «सब बिंदु साथ खिसकते हैं, आपस की दूरी नहीं बदलती। हमारे आठ बिंदुओं में वह {shift=2} ही रहता है।» |
| «10 बढ़ेगा» | no | «माध्य 10 बढ़ता है। फैलाव वही रहता है।» |
| «10 गुना होगा» | no | «ऐसा जोड़ने से नहीं, 10 से गुणा करने पर होता है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const DATA = [2, 4, 4, 4, 5, 5, 7, 9];
const below = list => list.filter(v => v < mean(list)).length;
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| total | `sum(DATA)` | same | 40 |
| m | `mean(DATA)` | same | 5 |
| med | `median(DATA)` | same | 4.5 |
| sq | `sum(DATA.map(v => (v - 5) ** 2))` | same | 32 |
| va | `variance(DATA)` | same | 4 |
| sd | `standardDeviation(DATA)` | same | 2 |
| sd1 | `standardDeviation(DATA, 'n-1')` | 2.138089935 | 2.14 |
| far | `mean([2, 4, 4, 4, 5, 5, 7, 17])` | same | 6 |
| farmed | `median([2, 4, 4, 4, 5, 5, 7, 17])` | same | 4.5 |
| wide | `standardDeviation([0, 4, 4, 4, 5, 5, 5, 13])` | 3.391164992 | 3.39 |
| seven | `mean([2, 4, 4, 4, 5, 5, 5, 12])` | 5.125 | 5.1 |
| z | `(9 - 5) / 2` | same | 2 |
| pm | `mean([6, 6, 8, 10, 10])` | same | 8 |
| pv | `variance([6, 6, 8, 10, 10])` | same | 3.2 |
| p | `standardDeviation([6, 6, 8, 10, 10])` | 1.788854382 | 1.79 |
| pn | `standardDeviation([6, 6, 8, 10, 10], 'n-1')` | same | 2 |
| q1 | `mean([3, 5, 10])` | same | 6 |
| q1a | `median([3, 5, 10])` | same | 5 |
| q1b | `sum([3, 5, 10])` | same | 18 |
| shift | `standardDeviation(DATA.map(v => v + 10))` | same | 2 |

These are true (each is a test):

- `mean([0, 4, 4, 4, 5, 5, 5, 13]) === 5 && standardDeviation([0, 4, 4, 4, 5, 5, 5, 13]) > 3`
- `below([2, 4, 4, 4, 5, 5, 5, 12]) === 7 && below(DATA) < 7`

Given: the eight numbers, the five days. In task 2 the witness has spread {wide=3.39}, in task 3 mean {seven=5.1}. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** माध्य बीच बताता है और मानक विचलन बताता है कि संख्याएँ उससे कितनी दूर तक बिखरी हैं।
> **शब्द का मूल:** माध्य = मध्य (बीच) से - "बीच का"
> **अगला पाठ:** 6.1 स्कोर से प्रायिकता: सॉफ़्टमैक्स। चाहें तो पहले पगडंडियाँ 5.2, 5.3 और 5.4 देखिए।

---

## 5.2 घंटी जैसा वक्र: प्रसामान्य बंटन

- Folder `lessons/5-2-normal-distribution/` · Stage 7 · Side road
- Under the title: «प्रसामान्य बंटन · normal distribution · नॉर्मल डिस्ट्रिब्यूशन». Time: «लगभग 25 मिनट करने में, 17 मिनट देखने में»
- Line under the title: «पगडंडी: इसे छोड़ने पर आगे कुछ नहीं अटकेगा।»

### 1. Goal and needs

After this lesson the reader knows why averages pile up as a bell and can use the 68, 95, 99.7 rule. Needs 5.1. Reminder card:

> **याद कीजिए: मानक विचलन क्या बताता है?**
> संख्याएँ माध्य से प्रायः कितनी दूर रहती हैं। 2, 4, 4, 4, 5, 5, 7, 9 में माध्य 5 और मानक विचलन 2 है।

### 2. Opening question

> एक दुकान में आधे लोग कुछ नहीं लेते, और 100 में 5 लोग 12-12 वस्तुएँ ले जाते हैं।
> हर दिन 30 ग्राहकों का औसत लिखा जाता है। बहुत दिनों के औसतों का ढेर कैसा दिखेगा? पहले अनुमान लगाइए।

Buttons: «सबसे अधिक 0 पर, दाईं ओर घटता हुआ», «बीच में ऊँचा, दोनों ओर ढलता हुआ» (right), «हर जगह बराबर ऊँचा».

### 3. Experiment

**Picture.** View 1, «औसतों का ढेर»: above, four bars show how many items one customer buys (0, 1, 4, 12; shares 50%, 30%, 15%, 5%): a very lopsided picture. Below, a number line from 0 to 6 on which each average drops as a small block, so a pile grows. A thin strip marks 1 to 2. View 2, «घंटी और पट्टी»: a smooth bell; the strip under its middle part can be made 1, 1.5, 2 or 3 standard deviations wide to each side, and the share inside is filled.

**Controls.** View 1: (1) chips «कितने ग्राहकों का औसत»: 1, 5, 30, 100; (2) button «1,000 औसत निकालिए». View 2: chips «1», «1.5», «2», «3». Also the view chips, «फिर से», «पहले जैसा».

`START = { view: 'pile', size: 1, seed: 52, drawn: 0, width: 1 }`. `derive`: `list = averages(seed, size, drawn)`, `inside = between(list)`, `share = normalWithin(width)`. Changing the size clears the pile. Averages beyond 6 are stacked at the right edge with an arrow and their count.

**Read-outs:** view 1 «1 और 2 के बीच: –», «औसतों का मानक विचलन: –»; view 2 «पट्टी के भीतर: {w1=68.3%}».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «‘30’ चुनिए और 1,000 औसत निकालिए। ढेर कैसा बनेगा? पहले चुनिए।» chips «एक ओर झुका हुआ», «घंटी जैसा», «सपाट» | `memo.predicted !== undefined && view === 'pile' && size === 30 && drawn >= 1000` | predicted bell; `{size:30, drawn:1000}` | bell: «कार्य 1 पूर्ण: ढेर घंटी जैसा बना, जैसा आपने चुना था।» other: «कार्य 1 पूर्ण: ढेर घंटी जैसा बना। एक ग्राहक तिरछा है, पर 30 का औसत बीच में टिकता है।» |
| 2 | «समूह इतना बड़ा चुनिए कि 100 में कम से कम 90 औसत 1 और 2 के बीच हों।» | `view === 'pile' && drawn >= 1000 && inside >= 0.9` | `{size:100, drawn:1000}` | «कार्य 2 पूर्ण: 30 के समूह में लगभग {in30=71}% औसत भीतर थे, 100 के समूह में {in100=93}% हैं। समूह बढ़े, तो औसत कम भटकता है।» |
| 3 | «‘घंटी और पट्टी’ चुनिए। पट्टी इतनी चौड़ी कीजिए कि लगभग 95% भाग उसमें आए।» | `view === 'bell' && width === 2` | `{view:'bell', width:2}` | «कार्य 3 पूर्ण: दोनों ओर 2 मानक विचलन में {w2=95.4%} भाग आता है। दूर के मान विरल हैं, पर असंभव नहीं।» |

Hints: 1 «पहले चुनिए, फिर 30 और उसके बाद बटन दबाइए।» · 2 «समूह बदलकर हर बार 1,000 औसत निकालिए।» · 3 «चिप एक-एक करके बढ़ाइए और भरा हुआ भाग पढ़िए।»

**क्या हुआ**

1. `{size:1, drawn:1000}`; lights the lopsided pile.
   > एक-एक ग्राहक का ढेर तिरछा है: बहुत-से 0, और दूर कहीं 12
2. `{size:30, drawn:1000}`; lights the bell.
   > 30 ग्राहकों के औसत में बड़े और छोटे मान एक-दूसरे को काट देते हैं। अधिकतर औसत {mu=1.5} के पास गिरते हैं। इस घंटी जैसे आकार को **प्रसामान्य बंटन** (normal distribution) कहते हैं।
3. `{size:100, drawn:1000}`; lights the narrow bell.
   > समूह बड़ा हो, तो घंटी पतली होती है। औसतों का मानक विचलन एक ग्राहक पर {s1=2.77} है, 30 पर {s30=0.50} और 100 पर {s100=0.28} है।
4. `{view:'bell', width:2}`; lights the strip.
   > घंटी में दूरी मानक विचलन से नापते हैं: 1 के भीतर 68.3%, 2 के भीतर 95.4% और 3 के भीतर {w3=99.7%} भाग आता है।
5. The guess. All end with: > मूल ढेर कितना भी तिरछा हो, बड़े समूहों के औसत बीच में इकट्ठा होते हैं।
   - bell: > आपने बीच में ऊँचा ढेर चुना था, और वही बना।
   - lopsided: > आपने तिरछा ढेर चुना था। वह एक ग्राहक का ढेर है, 30 के औसत का नहीं।
   - flat: > आपने सपाट ढेर चुना था। पर 30 के औसत का 0 या 6 होना बहुत विरल है।
   - none: > पहले 1 और फिर 30 का ढेर बनाकर मिलाइए।

Text hidden: the same lopsided shop gives a jagged pile for one customer and a neat bell for thirty.
Honesty line: > हर ढेर घंटी जैसा नहीं होता। वेतन और वीडियो के दर्शक सदा तिरछे रहते हैं। घंटी वहाँ बनती है जहाँ बहुत-से छोटे प्रभाव मिलकर एक संख्या बनाते हैं।

### 4. Formula

```
\bar{x} \pm \sigma:\ 68\% \qquad \bar{x} \pm 2\sigma:\ 95\% \qquad \bar{x} \pm 3\sigma:\ 99.7\%
```

> **ऐसे पढ़िए:** एक्स बार धन-ऋण सिग्मा में 68 प्रतिशत, दो सिग्मा में 95 प्रतिशत, तीन सिग्मा में 99.7 प्रतिशत।
>
> घंटी में माध्य के दोनों ओर 1, 2 और 3 मानक विचलन तक इतना भाग आता है।

| Symbol | Meaning shown on the page |
|---|---|
| `±` | धन-ऋण: दोनों ओर |
| `σ` | मानक विचलन |
| `σ ÷ √n` | n के समूह के औसतों का मानक विचलन |

### 5. By hand

**Worked example.**
> एक समूह में लंबाई का माध्य 160 सेमी और मानक विचलन 5 सेमी है। ढेर घंटी जैसा है (काल्पनिक संख्याएँ)। 170 सेमी से लंबे लोग कितने प्रतिशत होंगे?

1. > 170 माध्य से 10 सेमी ऊपर है, अर्थात् 2 मानक विचलन।
2. > 2 मानक विचलन के भीतर लगभग 95% लोग हैं, इसलिए बाहर 5% बचे।
3. > बाहर वाले दोनों ओर बराबर हैं। ऊपर की ओर लगभग आधे, अर्थात् 2.5% रहे। अधिक सूक्ष्म गणना {hi=2.3%} देती है।

**Practice.**
> एक फ़ोन की बैटरी का समय माध्य 10 घंटे और मानक विचलन 1 घंटा है, ढेर घंटी जैसा। कितने प्रतिशत फ़ोन 8 और 12 घंटे के बीच चलेंगे?

Right: {p=95} (accept 95 to 95.5). Mistakes: 68 → «यह 9 और 11 घंटे के बीच का भाग है। 8 और 12 दो मानक विचलन दूर हैं।» · 99.7 → «वह तीन मानक विचलन का भाग है: 7 से 13 घंटे।» · else → «8 माध्य से कितने मानक विचलन दूर है?»
Solution: > 8 और 12 दोनों माध्य से 2 मानक विचलन दूर हैं, इसलिए लगभग 95% फ़ोन।

### 6. Where in AI

Station `network`.
> सीखने से पहले मॉडल के भार यादृच्छिक चुने जाते हैं। वे प्रायः 0 के आसपास की पतली घंटी से निकाले जाते हैं। दूसरा ढंग: एक छोटी सीमा में हर मान की बराबर संभावना।
> बहुत चौड़ी घंटी से बड़े भार निकलते हैं और सीखना बिगड़ जाता है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `layunsQRmYk` | Tutorial 10-Central Limit Theorem\|Statistics In Hindi | Krish Naik Hindi | हिंदी (अंग्रेज़ी शब्दों के साथ) | 8:09 | whole | «देखिए कि कई प्रतिदर्शों के औसत घंटी के आकार में जमा हो जाते हैं।» | title only |
| main, animated | `zeJD6dqJ5lo` | But what is the Central Limit Theorem? | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 31:15 | 0:00 to 8:55 | «देखिए कि पासे बढ़ाने पर उनके योग घंटी का आकार ले लेते हैं।» | transcript read |
| extra | `bcv61eKpYto` | Tutorial 9-Normal Distribution And Its Empirical Formula | Krish Naik Hindi | हिंदी (अंग्रेज़ी शब्दों के साथ) | 10:48 | whole | «घंटी वक्र और 68-95-99.7 का नियम देखिए।» | title only |

### 8. Check

**Q1** > घंटी जैसे ढेर का माध्य 50 और मानक विचलन 10 है। 60 से ऊपर कितने प्रतिशत मान होंगे?

| Option | Right? | Explanation shown |
|---|---|---|
| «लगभग 16%» | yes | «1 मानक विचलन के भीतर 68% हैं, बाहर 32% और उसका आधा ऊपर है। गणना से {q1=15.9%} आता है।» |
| «लगभग 32%» | no | «यह दोनों ओर का बाहर वाला भाग है। केवल ऊपर का आधा लीजिए।» |
| «लगभग 68%» | no | «यह 40 और 60 के बीच का भाग है।» |

**Q2** > किस ढेर के घंटी जैसा होने की संभावना सबसे अधिक है?

| Option | Right? | Explanation shown |
|---|---|---|
| «100-100 ग्राहकों के औसत बिल» | yes | «औसत में बहुत-से मान मिलते हैं, इसलिए ढेर बीच में ऊँचा बनता है।» |
| «एक-एक ग्राहक का बिल» | no | «थोड़े लोग बहुत बड़ा बिल बनाते हैं, इसलिए यह ढेर तिरछा रहता है।» |
| «एक पासे की संख्या» | no | «पासे में हर संख्या बराबर बार आती है, इसलिए ढेर सपाट होता है।» |

**Q3** > एक मान का मानक विचलन 12 है। 4-4 मानों के औसत का मानक विचलन कितना होगा?

| Option | Right? | Explanation shown |
|---|---|---|
| {q3=6} | yes | «12 ÷ √4 = 12 ÷ 2 है। समूह चार गुना हो, तो फैलाव आधा होता है।» |
| «3» | no | «4 से नहीं, उसके वर्गमूल से भाग दीजिए।» |
| «12» | no | «औसत में मान एक-दूसरे को काटते हैं, इसलिए फैलाव घटता है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const ITEMS = [0, 1, 4, 12], SHARE = [0.5, 0.3, 0.15, 0.05];
const averages = (seed, size, count) => { const r = mulberry32(seed); return Array.from({ length: count }, () => mean(Array.from({ length: size }, () => ITEMS[sampleIndex(r, SHARE)]))); };
const between = list => list.filter(v => v >= 1 && v <= 2).length / list.length;
const SPREAD = Math.sqrt(expectedValue(ITEMS.map(v => (v - 1.5) ** 2), SHARE));
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| mu | `expectedValue(ITEMS, SHARE)` | same | 1.5 |
| s1 | `SPREAD` | 2.765863337 | 2.77 |
| s30 | `SPREAD / Math.sqrt(30)` | 0.5049752469 | 0.50 |
| s100 | `SPREAD / Math.sqrt(100)` | 0.2765863337 | 0.28 |
| in30 | `100 * between(averages(52, 30, 1000))` | 71.2 | 71 |
| in100 | `100 * between(averages(52, 100, 1000))` | same | 93 |
| w1 | `normalWithin(1)` | 0.6826894921 | 68.3% |
| w2 | `normalWithin(2)` | 0.9544997361 | 95.4% |
| w3 | `normalWithin(3)` | 0.9973002039 | 99.7% |
| hi | `1 - normalBelow(170, 160, 5)` | 0.02275013195 | 2.3% |
| p | `100 * normalWithin(2)` | 95.44997361 | 95 |
| q1 | `1 - normalBelow(60, 50, 10)` | 0.1586552539 | 15.9% |
| q3 | `12 / Math.sqrt(4)` | same | 6 |

These are true (each is a test):

- `between(averages(52, 100, 1000)) >= 0.9 && between(averages(52, 30, 1000)) < 0.9 && between(averages(52, 5, 1000)) < 0.9`
- `Math.abs(normalWithin(2) - 0.95) < 0.01 && Math.abs(normalWithin(1.5) - 0.95) > 0.05`

Given: `ITEMS`, `SHARE`, seed 52, 1,000 averages at a press. For 100 averages of size 100 draw in blocks of 100 per frame, so the pile is seen growing. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** बहुत-से मानों का औसत बीच में इकट्ठा होता है, और उसका ढेर घंटी जैसा बनता है।
> **शब्द का मूल:** प्रसामान्य = प्र (बहुत) + सामान्य (साधारण) - "सबसे साधारण रूप" (आधुनिक शब्द)
> **अगला पाठ:** 5.3 बिंदुओं के बीच से सबसे अच्छी रेखा: समाश्रयण

---

## 5.3 बिंदुओं के बीच से सबसे अच्छी रेखा: समाश्रयण

- Folder `lessons/5-3-correlation-regression/` · Stage 7 · Side road
- Under the title: «समाश्रयण · regression · रिग्रेशन» and «सहसंबंध · correlation · कोरिलेशन». Time: «लगभग 25 मिनट करने में, 19 मिनट देखने में»
- Line under the title: «पगडंडी: इसे छोड़ने पर आगे कुछ नहीं अटकेगा।»

### 1. Goal and needs

After this lesson the reader can find the best line through a few points by hand, reads r, and does not take it for a cause. Needs 5.1 and 1.2. Reminder card:

> **याद कीजिए: रेखा y = wx + b में w और b क्या हैं?**
> w ढाल है: x के 1 बढ़ने पर y कितना बढ़ता है। b वह मान है जो x = 0 पर मिलता है।

### 2. Opening question

> अक्टूबर में एक दुकान ने विज्ञापन बढ़ाए, और बिक्री भी बढ़ी।
> क्या बिक्री विज्ञापन के कारण बढ़ी? पहले अनुमान लगाइए।

Buttons: «हाँ, दोनों साथ बढ़े», «कह नहीं सकते, कारण कुछ और भी हो सकता है» (right), «नहीं, विज्ञापन का कोई प्रभाव नहीं».

### 3. Experiment

**Picture.** View 1, «अपनी रेखा»: five points on a grid (x: विज्ञापन, हज़ार ₹, 0 to 6; y: बिक्री, 0 to 8), a line with a handle at each end, and from each point a real square up or down to the line; its area is the squared error. A bar shows the average area. View 2, «सहसंबंध»: the same points without the line, a read-out r on a scale from −1 to 1; the points can be moved up and down.

**Controls.** View 1: (1) the two handles, so that w and b move in steps of 0.1; (2) button «सबसे अच्छी रेखा दिखाइए», which rests until task 1 is done. View 2: (1) the points, whole steps; (2) chip «सब y 10 गुना»: the numbers on the y-axis change to 0 to 80 and a label says «अक्ष भी 10 गुना हुआ». Also the view chips, «पहले जैसा».

`START = { view: 'line', y: [2, 4, 5, 4, 5], w: 0, b: 3, times: 1 }`. `derive`: `mse = meanSquaredError(X, y, w, b)`, `best = bestLine(X, ys)`, `r = correlation(X, ys)` with `ys = y × times`.

**Read-outs:** view 1 «y = 0x + 3», «औसत वर्ग त्रुटि: {mse0=2.2}»; view 2 «r = {r=0.77}». Label: «काल्पनिक संख्याएँ».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «रेखा को हिलाकर औसत वर्ग त्रुटि 0.6 से नीचे लाइए।» | `view === 'line' && mse < 0.6` | `{w:0.6, b:2.2}` | «कार्य 1 पूर्ण: आपकी त्रुटि {mse} है। सबसे छोटी संभव त्रुटि {mse=0.48} है। अब सबसे अच्छी रेखा देखिए।» |
| 2 | «‘सहसंबंध’ चुनिए और सब y को 10 गुना कीजिए। r का क्या होगा? पहले चुनिए।» chips «वही रहेगा», «10 गुना होगा», «0 होगा» | `memo.predicted !== undefined && view === 'r' && times === 10` | predicted same; `{view:'r', times:10}` | same: «कार्य 2 पूर्ण: r {r10=0.77} ही रहा, जैसा आपने चुना था। ढाल 0.6 से {w10=6} हुई।» other: «कार्य 2 पूर्ण: r 0.77 ही रहा। r केवल यह बताता है कि बिंदु रेखा से कितने सटे हैं, इकाई से उसे अंतर नहीं पड़ता।» |
| 3 | «फिर 1 गुना कीजिए। केवल अंतिम बिंदु को नीचे ले जाकर r को ऋण कर दीजिए।» | `view === 'r' && times === 1 && r < 0 && y.slice(0, 4).join() === '2,4,5,4'` | `{view:'r', y:[2,4,5,4,1]}` | «कार्य 3 पूर्ण: एक ही बिंदु ने r को 0.77 से {r} कर दिया। थोड़े बिंदुओं पर r का विश्वास मत कीजिए।» |

Hints: 1 «पहले रेखा को बिंदुओं के बीच लाइए, फिर दायाँ सिरा थोड़ा उठाइए।» · 2 «पहले चुनिए, फिर ‘सब y 10 गुना’ दबाइए।» · 3 «सबसे दाएँ वाले बिंदु को 1 तक लाइए।»

**क्या हुआ**

1. view line, START; lights the squares.
   > हर बिंदु से रेखा तक की दूरी त्रुटि है। उसका वर्ग एक वास्तविक चौकोर है। अच्छी रेखा वह है जिसमें इन चौकोरों का औसत क्षेत्रफल सबसे छोटा हो।
2. view line, best line; lights the line.
   > सबसे अच्छी रेखा y = {w=0.6}x + {b=2.2} है। उसे खोजने का नाम **समाश्रयण** (regression) है। अब x = 6 पर अनुमान: 0.6 × 6 + 2.2 = {six=5.8} होगा।
3. view r; lights the scale.
   > **सहसंबंध** (correlation) r बताता है कि बिंदु किसी रेखा से कितने सटे हैं: 1 पूरे सटे और चढ़ते हुए, 0 कोई रेखा नहीं, −1 पूरे सटे और उतरते हुए।
4. The guess. All end with: > अक्टूबर में दीपावली भी आती है। हो सकता है त्योहार ने विज्ञापन भी बढ़वाए और बिक्री भी। साथ बढ़ना और कारण होना अलग बातें हैं।
   - cannot say: > आपने कहा था कि कारण कुछ और भी हो सकता है, और यही सावधानी चाहिए।
   - yes: > आपने हाँ कहा था। r यह दिखा सकता है कि दोनों साथ बढ़े, यह नहीं कि एक ने दूसरे को बढ़ाया।
   - no: > आपने नहीं कहा था। प्रभाव हो भी सकता है। जानने के लिए जाँच करनी होगी, जैसी पाठ 5.4 में है।
   - none: > कारण जानने का सीधा ढंग है: एक समूह को विज्ञापन दिखाइए, दूसरे को नहीं।

Text hidden: squares shrink as the line settles; one point pulled down turns the whole pattern over.

### 4. Formula

```
\out{\hat{y}} = \prm{w}\inp{x} + \prm{b} \qquad \prm{w} = \dfrac{\sum (\inp{x} - \bar{x})(y - \bar{y})}{\sum (\inp{x} - \bar{x})^2}
```

> **ऐसे पढ़िए:** वाई हैट बराबर डब्ल्यू एक्स धन बी। डब्ल्यू बराबर: ऊपर सिग्मा, एक्स का विचलन गुणा वाई का विचलन, नीचे सिग्मा, एक्स के विचलन का वर्ग।
>
> देखिए कि x और y अपने-अपने माध्य से साथ-साथ कितना हटते हैं। फिर x के अपने फैलाव से भाग दीजिए।

| Symbol | Meaning shown on the page |
|---|---|
| `ŷ` | वाई हैट: रेखा का अनुमान |
| `x − x̄` | विचलन: माध्य से दूरी, चिह्न सहित |
| `r` | सहसंबंध गुणांक, −1 से 1 तक |

### 5. By hand

**Worked example.**
> बिंदु (1, 2), (2, 4), (3, 5), (4, 4), (5, 5) हैं। सबसे अच्छी रेखा निकालिए।

1. > माध्य: x का 3 और y का 4
2. > विचलनों के गुणनफल: 4, 0, 0, 0 और 2, जिनका योग {sxy=6} है।
3. > x के विचलनों के वर्ग: 4, 1, 0, 1 और 4, जिनका योग {sxx=10} है।
4. > w = 6 ÷ 10 = 0.6
5. > रेखा माध्यों से होकर जाती है: b = 4 − 0.6 × 3 = 2.2

**Practice.**
> बिंदु (1, 2), (2, 2), (3, 5) हैं। सबसे अच्छी रेखा का w कितना है?

Right: {p=1.5}. Mistakes: {pa=3} → «यह ऊपर वाला योग है। x के विचलनों के वर्गों के योग से भाग दीजिए।» · else → «माध्य 2 और 3 हैं। विचलन x में −1, 0, 1 और y में −1, −1, 2 हैं।»
Solution: > गुणनफलों का योग 1 + 0 + 2 = 3 है। x के वर्गों का योग 2 है। w = 3 ÷ 2 = 1.5 है, और b = 3 − 1.5 × 2 = {pb=0} है।

### 6. Where in AI

Station `network`.
> यह रेखा एक न्यूरॉन ही है: w भार और b बायस। यहाँ सबसे अच्छे w और b एक सूत्र से मिल गए।
> लाखों प्राचल और मोड़ वाले नेटवर्क के लिए ऐसा कोई सूत्र नहीं है। वहाँ छोटे-छोटे कदमों से उतरना पड़ता है (पाठ 2.5)।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `ZX5SKNE6sws` | #Regression (hindi) \|\| प्रतिगमन समाश्रयण \|\| Difference between Correlation & Regression | STUDY 24 Udaipur | हिंदी | 14:13 | whole | «अंतर पहचानिए: सहसंबंध बताता है कितना मज़बूत, समाश्रयण बताता है कौन-सी रेखा।» | title only |
| main, animated | `PaFPbb66DxQ` | The Main Ideas of Fitting a Line to Data (The Main Ideas of Least Squares and Linear Regression.) | StatQuest with Josh Starmer | अंग्रेज़ी | 9:22 | 1:09 to 5:56 | «देखिए कि रेखा घूमते-घूमते वहाँ रुकती है जहाँ त्रुटियों के वर्गों का योग सबसे कम है।» | chapter titles |
| extra | `xZ_z8KWkhXE` | Pearson's Correlation, Clearly Explained!!! | StatQuest with Josh Starmer | अंग्रेज़ी | 19:13 | 1:30 to 4:26 | «देखिए कि सहसंबंध का अर्थ कारण नहीं होता।» | chapter titles |
| extra | `DmAzT-Mz51g` | Linear Regression: Explained in HINDI | SaghirTeach | हिंदी-उर्दू | 6:13 | whole | «रैखिक समाश्रयण का छोटा परिचय।» | title only |
| extra | `bZAHcsIw1wQ` | Hindi Machine Learning Tutorial 2 - Linear Regression Single Variable | codebasics Hindi | हिंदी (अंग्रेज़ी शब्दों के साथ) | 14:29 | whole | «वही विचार कोड लिखकर, कोड जानने वालों के लिए।» | title only |

### 8. Check

**Q1** > सबसे अच्छी रेखा y = 0.5x + 3 है। x = 10 पर अनुमान कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=8} | yes | «0.5 × 10 + 3 = 5 + 3 है।» |
| {q1a=5.5} | no | «अंत में 3 जोड़िए, 0.5 नहीं।» |
| {q1b=13} | no | «x को ढाल 0.5 से गुणा करना छूट गया।» |

**Q2** > दो स्तंभों का r = 0.95 है। इससे क्या सिद्ध होता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «दोनों लगभग एक सीधी रेखा पर साथ बढ़ते हैं» | yes | «r केवल यही नापता है। कारण जानने के लिए अलग जाँच चाहिए।» |
| «पहला दूसरे का कारण है» | no | «दोनों किसी तीसरी बात से भी बढ़ सकते हैं, जैसे त्योहार से।» |
| «ढाल 0.95 है» | no | «ढाल इकाई पर निर्भर है, r नहीं। वे अलग संख्याएँ हैं।» |

**Q3** > त्रुटियों का वर्ग क्यों लेते हैं, सीधे क्यों नहीं जोड़ते?

| Option | Right? | Explanation shown |
|---|---|---|
| «ऊपर और नीचे की त्रुटियाँ एक-दूसरे को काट देतीं» | yes | «+2 और −2 का योग 0 है, जबकि रेखा दोनों से चूकी है। वर्ग सदा धन रहता है।» |
| «वर्ग लेने से त्रुटि छोटी हो जाती है» | no | «1 से बड़ी त्रुटि का वर्ग और बड़ा होता है। यही बड़ी त्रुटि को भारी बनाता है।» |
| «इससे r बढ़ जाता है» | no | «r बिंदुओं से बनता है, हमारे नापने के ढंग से नहीं बदलता।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const X = [1, 2, 3, 4, 5], Y = [2, 4, 5, 4, 5];
const BEST = bestLine(X, Y);
const withLast = y => correlation(X, [2, 4, 5, 4, y]);
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| mse0 | `meanSquaredError(X, Y, 0, 3)` | same | 2.2 |
| w | `BEST.w` | same | 0.6 |
| b | `BEST.b` | same | 2.2 |
| mse | `meanSquaredError(X, Y, 0.6, 2.2)` | same | 0.48 |
| r | `correlation(X, Y)` | 0.7745966692 | 0.77 |
| w10 | `bestLine(X, Y.map(y => 10 * y)).w` | same | 6 |
| r10 | `correlation(X, Y.map(y => 10 * y))` | 0.7745966692 | 0.77 |
| r1 | `withLast(1)` | −0.1924500897 | −0.19 |
| sxy | `sum(X.map((x, i) => (x - 3) * (Y[i] - 4)))` | same | 6 |
| sxx | `sum(X.map(x => (x - 3) ** 2))` | same | 10 |
| six | `0.6 * 6 + 2.2` | same | 5.8 |
| p | `bestLine([1, 2, 3], [2, 2, 5]).w` | same | 1.5 |
| pb | `bestLine([1, 2, 3], [2, 2, 5]).b` | same | 0 |
| pa | `1 + 0 + 2` | same | 3 |
| q1 | `0.5 * 10 + 3` | same | 8 |
| q1a | `0.5 * 10 + 0.5` | same | 5.5 |
| q1b | `10 + 3` | same | 13 |

These are true (each is a test):

- `withLast(1) < 0 && withLast(3) > 0 && Math.abs(withLast(2)) < 1e-9`
- `meanSquaredError(X, Y, 0.6, 2.2) < meanSquaredError(X, Y, 0.7, 2.2) && meanSquaredError(X, Y, 0.6, 2.2) < meanSquaredError(X, Y, 0.6, 2.1)`

Given: the five points, the flat start line y = 3, the practice's three points. With the last point at 1, r is {r1=−0.19}; at 2 it is exactly 0. If all y are equal, r does not exist: show «–». No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** समाश्रयण वह रेखा खोजता है जिसकी औसत वर्ग त्रुटि सबसे छोटी हो। r बताता है कि बिंदु रेखा से कितने सटे हैं।
> **शब्द का मूल:** समाश्रयण = सम् + आ + श्रि (सहारा लेना) + अन - "एक का दूसरे पर टिकना" (शब्द पुराना, यह अर्थ नया)
> **अगला पाठ:** 5.4 अंतर सच है या संयोग: A/B जाँच

---

## 5.4 अंतर सच है या संयोग: A/B जाँच

- Folder `lessons/5-4-ab-test/` · Stage 7 · Side road
- Under the title: «A/B जाँच · A/B test · ए/बी टेस्ट». Time: «लगभग 25 मिनट करने में, 14 मिनट देखने में»
- Line under the title: «पगडंडी: इसे छोड़ने पर आगे कुछ नहीं अटकेगा।»

### 1. Goal and needs

After this lesson the reader asks "how often would chance alone make this gap?" before trusting a test, and can check it with a small rule. Needs 4.1 and 5.1. Reminder card:

> **याद कीजिए: थोड़े प्रयोग क्या कर सकते हैं?**
> धोखा दे सकते हैं। निष्पक्ष सिक्का भी 10 उछालों में 7 चित दिखा सकता है।

### 2. Opening question

> विज्ञापन A को 1,000 लोगों ने देखा और 50 ने छुआ। विज्ञापन B को भी 1,000 ने देखा, और 62 ने छुआ।
> क्या B सच में अधिक अच्छा है? पहले अनुमान लगाइए।

Buttons: «हाँ, 12 अधिक छुए गए», «अभी नहीं कह सकते» (right), «नहीं, A अधिक अच्छा है».

### 3. Experiment

**Picture.** «हम जानते हैं कि दोनों विज्ञापन एक जैसे हैं: दोनों को हर 1,000 में औसतन 56 लोग छूते हैं।» A button runs the whole test again and again; each run drops one small block on a line of gaps (B − A), 0 in the middle. Two movable fences stand at the same distance to the left and to the right, at first at 12; blocks outside the fences are coloured and counted.

**Controls.** (1) Buttons «1 जाँच», «100 जाँच», «1,000 जाँच». (2) The fence (moving one moves both), whole steps. (3) Chips «हर विज्ञापन 1,000 बार दिखाइए», «10,000 बार»: changing it clears the blocks, sets the fence to the same share (12 or 120), and changes the numbers on the line from −40…40 to −160…160 with the label «रेखा अब 4 गुना लंबी है». Also «फिर से», «पहले जैसा».

`START = { views: 1000, runs: 0, seed: 1, fence: 12 }`. `derive`: `gaps = campaigns(seed, runs, views)`, `outside = atLeast(gaps, fence)`, `share = outside / runs`. 1,000 runs with 10,000 views draw 2 crore random numbers: do 50 runs per frame.

**Read-outs:** «जाँचें: 0», «बाड़ के बाहर: –».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «दोनों विज्ञापन एक जैसे हैं। 1,000 जाँचें चलाइए। कितनी जाँचों में अंतर 12 या अधिक दिखेगा? पहले चुनिए।» chips «लगभग 10», «लगभग 100», «लगभग 260» | `memo.predicted !== undefined && views === 1000 && runs >= 1000 && fence === 12` | predicted 260; `{runs:1000}` | 260: «कार्य 1 पूर्ण: {outside} जाँचों में, जैसा आपने चुना था। सूक्ष्म गणना {exact=263} कहती है।» other: «कार्य 1 पूर्ण: {outside} जाँचों में। विज्ञापन एक जैसे थे, फिर भी लगभग चौथाई बार इतना अंतर दिखा।» |
| 2 | «बाड़ इतनी दूर ले जाइए कि 100 में 5 से कम जाँचें बाहर रहें। सबसे पास की ऐसी जगह खोजिए।» | `views === 1000 && runs >= 1000 && share < 0.05 && atLeast(gaps, fence - 1) / runs >= 0.05` | `{runs:1000, fence:21}` | «कार्य 2 पूर्ण: बाड़ {fence} पर है। 1,000-1,000 दर्शकों में इससे छोटा अंतर संयोग से आता रहता है।» |
| 3 | «अब हर विज्ञापन 10,000 बार दिखाइए और 1,000 जाँचें चलाइए। 500 और 620, अर्थात् 120 का अंतर कितनी बार दिखा?» | `views === 10000 && runs >= 1000 && fence === 120` | `{views:10000, runs:1000, fence:120}` | «कार्य 3 पूर्ण: 1,000 में {outside} बार। प्रतिशत वही था, पर दर्शक दस गुना। अब संयोग से इतना अंतर लगभग नहीं बनता।» |

Hints: 1 «पहले चुनिए, फिर ‘1,000 जाँच’ दबाइए।» · 2 «बाड़ को एक-एक करके बाहर खिसकाइए और प्रतिशत पढ़िए।» · 3 «10,000 चुनिए। बाड़ अपने-आप 120 पर जाएगी।»

**क्या हुआ**

1. `{runs:1000, fence:12}`; lights the coloured blocks.
   > विज्ञापन एक जैसे थे, फिर भी 1,000 जाँचों में {seen=275} बार अंतर 12 या अधिक दिखा। उनमें {ahead=138} बार B आगे था। इसलिए 50 और 62 से कुछ सिद्ध नहीं होता।
2. the same; lights the read-out.
   > दोनों एक जैसे हों, तब भी इतना या इससे बड़ा अंतर दिख सकता है। उसकी प्रायिकता को **p-मान** (p-value) कहते हैं। यहाँ वह लगभग 0.26 है। प्रायः 0.05 से नीचे आने पर ही अंतर को गंभीर मानते हैं।
3. `{views:10000, runs:1000, fence:120}`; lights the empty outside.
   > दर्शक बढ़ें, तो संयोग का फैलाव प्रतिशत में घटता है। वही 1.2 प्रतिशत अंक का अंतर अब विश्वास के योग्य है। जितने लोगों को देखा गया, उस समूह को **प्रतिदर्श** (sample) कहते हैं।
4. The guess. All end with: > B अधिक अच्छा हो सकता है, पर 1,000-1,000 दर्शकों से यह सिद्ध नहीं हुआ। उत्तर है: जाँच चलने दीजिए।
   - not yet: > आपने कहा था कि अभी नहीं कह सकते, और 1,000 जाँचें भी यही कहती हैं।
   - yes: > आपने हाँ कहा था। एक जैसे विज्ञापनों में भी चौथाई बार ऐसा अंतर दिखा।
   - no: > आपने A को चुना था। B के आगे होने से A का अच्छा होना भी सिद्ध नहीं होता।
   - none: > पहले देखिए कि संयोग अकेले कितना अंतर बना सकता है।

Text hidden: identical ads throw a wide pile of gaps; with ten times the viewers the same fence stays empty outside.

### 4. Formula

```
p = P\big(|B - A| \ge 12 \;\big|\; \hi{दोनों एक जैसे}\big) \qquad z = \dfrac{B - A}{\sqrt{A + B}}
```

> **ऐसे पढ़िए:** पी बराबर: अंतर 12 या अधिक होने की प्रायिकता, दिया है कि दोनों एक जैसे हैं। ज़ेड बराबर: ऊपर बी ऋण ए, नीचे वर्गमूल ए धन बी।
>
> दूसरा सूत्र हाथ की छोटी जाँच है। z का 2 से बड़ा होना संयोग से 100 में 5 से कम बार होता है।

| Symbol | Meaning shown on the page |
|---|---|
| `A`, `B` | दोनों विज्ञापनों पर कितने लोगों ने छुआ |
| `p` | p-मान |
| `z` | अंतर, संयोग के फैलाव में नापा हुआ |

Note under the table: > यह छोटी जाँच दो बातों पर टिकी है। दोनों बराबर बार दिखाए गए हों, और छूने वाले दर्शकों का छोटा भाग हों।

### 5. By hand

**Worked example.**
> A को 50 और B को 62 लोगों ने छुआ, दोनों 1,000 बार दिखे। z निकालिए।

1. > अंतर: 62 − 50 = 12
2. > संयोग का फैलाव: √(50 + 62) = √112, लगभग {root=10.6}
3. > z = 12 ÷ 10.6, लगभग {z=1.13}
4. > यह 2 से छोटा है। इसलिए अभी निर्णय नहीं।

**Practice.**
> अब दोनों 10,000 बार दिखे। A को 500 और B को 620 लोगों ने छुआ। z कितना है, दो दशमलव तक?

Right: {p=3.59} (accept 3.5 to 3.7). Mistakes: 1.13 → «यह पहले वाली जाँच का उत्तर है। नई संख्याएँ रखिए।» · {pa=0.11} → «नीचे वर्गमूल लेना शेष है।» · else → «अंतर 120 है और नीचे √1,120 है।»
Solution: > √1,120 लगभग {rootp=33.5} है। 120 ÷ 33.5 लगभग 3.59 है। यह 2 से बहुत बड़ा है, इसलिए B पर विश्वास किया जा सकता है।

### 6. Where in AI

Station `loss`.
> मॉडल A ने 100 प्रश्नों में 71 सही किए और मॉडल B ने 74 सही किए। क्या B अधिक अच्छा है? यही प्रश्न यहाँ भी है।
> मॉडलों की तुलना करते समय पूछिए: कितने प्रश्नों पर, और क्या अंतर संयोग से बड़ा है?

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `Vif1U1FLUeQ` | Simple explanation of A/B Testing In Hindi | codebasics Hindi | हिंदी (अंग्रेज़ी शब्दों के साथ) | 6:45 | whole | «देखिए कि दो रूप दो समूहों को दिखाए जाते हैं और किस बात की तुलना होती है।» | title only |
| main, animated | `vemZtEM63GY` | p-values: What they are and how to interpret them | StatQuest with Josh Starmer | अंग्रेज़ी | 11:21 | 0:00 to 7:07 | «पूछिए: केवल संयोग से इतना अंतर कितनी बार आ जाएगा?» | chapter titles |

### 8. Check

**Q1** > p-मान 0.26 का अर्थ क्या है?

| Option | Right? | Explanation shown |
|---|---|---|
| «दोनों एक जैसे हों, तब भी 100 में लगभग 26 बार इतना अंतर दिखेगा» | yes | «इसलिए ऐसा अंतर देखकर चौंकना नहीं चाहिए।» |
| «B के अधिक अच्छा होने की प्रायिकता 26% है» | no | «यह सबसे सामान्य भ्रम है। p-मान ‘दोनों एक जैसे हैं’ मानकर निकाला जाता है।» |
| «B, A से 26% अधिक अच्छा है» | no | «p-मान अंतर का आकार नहीं बताता।» |

**Q2** > निर्णय पक्का करने का सही ढंग कौन-सा है?

| Option | Right? | Explanation shown |
|---|---|---|
| «पहले से निश्चित गिनती तक अधिक दर्शक आने देना» | yes | «प्रतिदर्श बड़ा हो, तो संयोग का भाग छोटा होता है।» |
| «जैसे ही B आगे निकले, जाँच रोक देना» | no | «बार-बार झाँककर रुकने से संयोग वाला अंतर ही पकड़ में आता है।» |
| «केवल B के आँकड़े देखना» | no | «तुलना के बिना यह पता ही नहीं चलता कि B अलग है या नहीं।» |

**Q3** > A को 100 में 5 और B को 100 में 10 लोगों ने छुआ। B दुगुना है। क्या यह पक्का है?

| Option | Right? | Explanation shown |
|---|---|---|
| «नहीं, z लगभग 1.3 है» | yes | «5 ÷ √15 = {q3=1.3} है, जो 2 से छोटा है। छोटी गिनती में दुगुना भी संयोग हो सकता है।» |
| «हाँ, दुगुना तो बहुत बड़ा अंतर है» | no | «प्रतिशत बड़ा है, पर लोग केवल 5 और 10 हैं।» |
| «हाँ, क्योंकि दर्शक बराबर थे» | no | «बराबर दर्शक आवश्यक हैं, पर पर्याप्त नहीं। उनकी गिनती भी बड़ी चाहिए।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const RATE = 0.056;
const campaigns = (seed, count, views) => { const r = mulberry32(seed); return Array.from({ length: count }, () => { const a = coinTosses(r, views, RATE), b = coinTosses(r, views, RATE); return b - a; }); };
const atLeast = (gaps, g) => gaps.filter(v => Math.abs(v) >= g).length;
const ONE = campaigns(1, 1000, 1000), TEN = campaigns(1, 1000, 10000);
const edge = Array.from({ length: 60 }, (_, g) => g).find(g => atLeast(ONE, g) < 50);
const logFact = (() => { const l = [0]; for (let i = 1; i <= 10000; i++) l.push(l[i - 1] + Math.log(i)); return l; })();
const clicks = (n, k) => Math.exp(logFact[n] - logFact[k] - logFact[n - k] + k * Math.log(RATE) + (n - k) * Math.log(1 - RATE));
const chance = (n, g) => { const q = Array.from({ length: Math.min(n, 1200) }, (_, k) => clicks(n, k)); let s = 0; for (let a = 0; a < q.length; a++) for (let b = 0; b < q.length; b++) if (Math.abs(a - b) >= g) s += q[a] * q[b]; return s; };
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| seen | `atLeast(ONE, 12)` | same | 275 |
| ahead | `ONE.filter(v => v >= 12).length` | same | 138 |
| exact | `1000 * chance(1000, 12)` | 262.9766426 | 263 |
| edge | `edge` | same | 21 |
| edge5 | `Array.from({ length: 60 }, (_, g) => g).find(g => chance(1000, g) < 0.05)` | same | 21 |
| ten | `atLeast(TEN, 120)` | same | 0 |
| tenp | `chance(10000, 120)` | 0.0002385591641 | 0.0002 |
| root | `Math.sqrt(50 + 62)` | 10.58300524 | 10.6 |
| z | `12 / Math.sqrt(50 + 62)` | 1.133893419 | 1.13 |
| rootp | `Math.sqrt(500 + 620)` | 33.46640106 | 33.5 |
| p | `120 / Math.sqrt(500 + 620)` | 3.585685828 | 3.59 |
| pa | `120 / 1120` | 0.1071428571 | 0.11 |
| q3 | `5 / Math.sqrt(15)` | 1.290994449 | 1.3 |

These are true (each is a test):

- `atLeast(ONE, edge) < 50 && atLeast(ONE, edge - 1) >= 50`

Given: 1,000 and 10,000 views, 50 and 62, `RATE`. By exact calculation the 5% fence for 1,000 views is {edge5=21}; seed 1 shows {edge=21}. With 10,000 views the exact chance of 120 or more is {tenp=0.0002}, and seed 1 shows {ten=0}. The two exact values come from `chance`, which the page does not need. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** अंतर पर विश्वास करने से पहले पूछिए कि संयोग अकेले इतना अंतर कितनी बार बना देता।
> **शब्द का मूल:** प्रतिदर्श = प्रति + दर्श (दृश्, देखना) - "देखने के लिए लिया गया छोटा भाग" (शब्द पुराना, यह अर्थ नया)
> **अगला पाठ:** 6.1 स्कोर से प्रायिकता: सॉफ़्टमैक्स। भाग 5 पूर्ण हुआ।
