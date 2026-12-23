# Part 1: नींव (foundations)

Read `PLAN.md` and `plan/0-shared.md` first: they explain the page, the shared pieces and the marks (`«…»`, `{key=value}`, "done when"). Lesson 2.1 in `plan/2-calculus.md` is the model: every lesson page has the same shape and the same care. Words come from `plan/glossary.md`. The home machine's points are `HOME_RAW` (x = spend in thousand rupees) and `HOME` (x = spend − 4), exported by `assets/js/maths/learn.js`.

What this part is for: the six tools that every later page uses. A rule with a number in and a number out, a straight line and its slope, repeated doubling, counting the doublings, adding many things with one sign, and the number e.

| Lesson | Folder | Road | One idea |
|---|---|---|---|
| 1.1 संख्या डालिए, उत्तर निकलता है: फलन | `lessons/1-1-function/` | main, short | One input, one output |
| 1.2 सीधी रेखा कितनी खड़ी है: ढाल | `lessons/1-2-line-and-slope/` | main | Rise ÷ run |
| 1.3 बार-बार दुगुना: घातांक | `lessons/1-3-exponents/` | main, short | Multiplying again and again |
| 1.4 कितनी बार दुगुना किया: लघुगणक | `lessons/1-4-logarithm/` | main | Counting the doublings |
| 1.5 सबको जोड़ने का छोटा चिह्न: Σ | `lessons/1-5-sum-sign/` | main | One sign for a long sum |
| 1.6 लगातार बढ़त की संख्या: e | `lessons/1-6-number-e/` | main | Growth at every instant |

All of it is built in stage 2, with the page «आरंभ से पहले». In the video tables, "title only" means that the video was chosen by title and description: start it once and see that it fits. Times taken from chapter titles may be off by a few seconds.

---

## Page «आरंभ से पहले» (`pages/start/`)

Seven school basics that the course uses without explaining again. No lesson, no score, about 15 minutes. Linked from the home page above the map («स्कूल का गणित याद नहीं? यहाँ से आरंभ कीजिए») and from 1.1.

Top of the page:

> # आरंभ से पहले
> स्कूल के गणित की 7 छोटी बातें। हर एक में पहले प्रश्न है। उत्तर आता हो, तो आगे बढ़िए। न आता हो, तो नीचे की चार पंक्तियाँ पढ़िए।

Under it: «सब याद है? सीधे पाठ 1.1 पर जाइए।» Each card: title, question with a number field (cards 7: buttons and a tap), then the chip «✓ सही» or a line for the named mistake. After a wrong answer the help opens (a small drawing and at most four lines) with a second question of the same kind. Right or shown, the card counts as done. State per card: `asked`, `helped`, `done`; saved under `start` in the progress.

| # | Title | Question → answer | Named mistakes | Help (drawing; lines) | Second question → answer |
|---|---|---|---|---|---|
| 1 | «शून्य से नीचे की संख्याएँ» | «खाते में ₹300 थे। ₹500 कट गए। अब खाते में कितना है?» → {s1=−200} | 200: «₹200 कम पड़े हैं, इसलिए संख्या ऋण है: −200» · 800: «कटने पर घटाते हैं, जोड़ते नहीं।» | number line from −300 to 400, an arrow 5 steps left from 300; «शून्य से बाईं ओर की संख्याएँ ऋणात्मक हैं। 300 से 500 बाईं ओर चलिए। 0 पार होता है और आप −200 पर रुकते हैं।» | «4 − 9 कितना है?» → {s1b=−5} |
| 2 | «ऋण को घटाना और ऋण से गुणा» | «0.5 − (−0.2) कितना है?» → {s2=0.7} | 0.3: «दो ऋण चिह्न साथ आएँ, तो जोड़िए: 0.5 + 0.2» | two boxes «पास: ₹500», «उधार: ₹200», the second one is lifted away; «₹200 का उधार हट जाए, तो आपके पास ₹200 अधिक हो जाते हैं। ऋण को घटाना जोड़ने जैसा है। ऋण × ऋण = धन, और ऋण × धन = ऋण।» | «(−4) × (−4) कितना है?» → {s2b=16} |
| 3 | «पहले क्या, फिर क्या» | «2 + 3 × 4 कितना है?» → {s3=14} | 20: «गुणा पहले होता है, योग बाद में: 2 + 12» | the sum with a ring round 3 × 4; «पहले कोष्ठक के भीतर का काम। फिर गुणा और भाग। अंत में जोड़ और घटाव।» | «(2 + 3) × 4 कितना है?» → {s3b=20} |
| 4 | «प्रतिशत और दशमलव» | «0.09 कितने प्रतिशत है?» → {s4=9} | 0.9 or 90: «100 से गुणा कीजिए: दशमलव बिंदु दो स्थान दाईं ओर जाता है।» | a 10 × 10 grid with 9 cells filled; «प्रतिशत का अर्थ है 100 में से कितने। 1 = 100% और 0.09 = 100 में से 9 भाग हैं।» | «25% को दशमलव में लिखिए।» → {s4b=0.25} |
| 5 | «वर्ग और वर्गमूल» | «7 का वर्ग कितना है?» → {s5=49} | 14: «वर्ग 7 × 2 नहीं, 7 × 7 है।» | a 7 × 7 tile floor; «7 टाइल लंबे और 7 टाइल चौड़े फ़र्श में 49 टाइलें लगती हैं। वर्गमूल उलटा प्रश्न है: 49 टाइलों वाले चौकोर फ़र्श की भुजा कितनी? उत्तर 7 है।» | «81 का वर्गमूल कितना है?» → {s5b=9} |
| 6 | «अक्षर भी संख्या है» | «x = 4 हो, तो 3x + 2 कितना है?» → {s6=14} | 36: «3x का अर्थ 3 × x है। 3 और 4 को सटाकर 34 नहीं लिखते।» · 18: «पहले 3 × 4, फिर 2 जोड़िए।» | a box labelled x with the card 4 dropped into it; «अक्षर एक खाली डिब्बा है। उसमें जो संख्या रखेंगे, वही उसका मान है। 3x का अर्थ है 3 × x, गुणा का चिह्न नहीं लिखते।» | «x = 5 हो, तो 2x − 1 कितना है?» → {s6b=9} |
| 7 | «ग्राफ़ पर बिंदु» | a grid with a dot at (3, 2); «यह बिंदु कौन-सा है?» buttons «(3, 2)», «(2, 3)», «(5, 5)» → (3, 2) | (2, 3): «पहली संख्या दाएँ-बाएँ की है, दूसरी ऊपर-नीचे की।» · (5, 5): «दोनों नाप अलग रखते हैं, जोड़ते नहीं।» | the grid with an arrow 3 right and 2 up; «0 से चलिए। पहली संख्या: कितना दाएँ। दूसरी संख्या: कितना ऊपर। ऋण हो, तो बाएँ या नीचे।» | «बिंदु (−2, 1) पर छुइए।» → the grid cell nearest to (−2, 1) |

At the end: «सातों बातें हो गईं। अब पाठ 1.1 पर चलिए।» Tests: the twelve numbers above; `parseNumber` accepts «−200» typed with a hyphen or a true minus.

| Key | Call | Value | Shown as |
|---|---|---|---|
| s1 | `300 - 500` | same | −200 |
| s1b | `4 - 9` | same | −5 |
| s2 | `0.5 - (-0.2)` | same | 0.7 |
| s2b | `(-4) * (-4)` | same | 16 |
| s3 | `2 + 3 * 4` | same | 14 |
| s3b | `(2 + 3) * 4` | same | 20 |
| s4 | `0.09 * 100` | same | 9 |
| s4b | `25 / 100` | same | 0.25 |
| s5 | `square(7)` | same | 49 |
| s5b | `Math.sqrt(81)` | same | 9 |
| s6 | `3 * 4 + 2` | same | 14 |
| s6b | `2 * 5 - 1` | same | 9 |

---

## 1.1 संख्या डालिए, उत्तर निकलता है: फलन

- Folder `lessons/1-1-function/` · Stage 2 · Main road, also on the short road
- Under the title: «फलन · function · फ़ंक्शन». Time: «लगभग 25 मिनट करने में, 18 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can say what a function is (a rule that gives exactly one output for each input), find y from x, and read f(x). Needs nothing; a line above the question links to «आरंभ से पहले».

### 2. Opening question

> एक कूरियर 3 किलो का पार्सल ₹110 में और 5 किलो का ₹170 में भेजता है।
> 10 किलो का पार्सल कितने में भेजेगा? पहले अनुमान लगाइए।

Buttons: «₹{cs=280}» (both prices added), «₹{c10=320}» (right), «₹{cd=340}» (the 5 kg price doubled).

### 3. Experiment

**Picture.** Top strip: a machine: tray for x, a box showing the rule, tray for y; the number moves through the box when it changes. Below it a graph, x from −5 to 5 and y from −15 to 25 (a tick each 5). The x handle (input ring) sits on the x-axis; a thin line goes up to the point (x, y) (output square) and across to the y-axis. Every input that was tried leaves a dot, kept for each rule separately; after 5 dots the whole graph of that rule appears as a thin line.

**Controls.** (1) The x handle, −5 to 5, step 1. (2) Rule chips «x + 3», «2x», «x²», «छिपा नियम»; for the last one the box shows «?». (3) «पहले जैसा».

`START = { x: 2, rule: 'plus3', seen: { plus3: [2], twice: [], square: [], hidden: [] } }`. An input joins `seen[rule]` when the handle is released or a key is pressed. `derive(state)`: `y = RULES[rule](x)`, `dots = seen[rule].map(a => [a, RULES[rule](a)])`.

**Read-outs:** «इनपुट x: 2», «आउटपुट y: 5», «नियम: x + 3».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «नियम x² चुनिए। x = −3 डालने पर क्या निकलेगा? पहले चुनिए, फिर जाँचिए।» chips «−9», «−6», «9» | `memo.predicted !== undefined && rule === 'square' && x === -3` | predicted 9; `{rule:'square', x:-3}` | 9: «कार्य 1 पूर्ण: (−3) × (−3) = {sq=9}, क्योंकि दो ऋण मिलकर धन बनते हैं।» −9: «कार्य 1 पूर्ण: {sq=9} निकला, −9 नहीं। वर्ग पूरी संख्या −3 का होता है, चिह्न के साथ।» −6: «कार्य 1 पूर्ण: {sq=9} निकला। −6 तो −3 का दुगुना है। वर्ग में संख्या अपने-आप से गुणा होती है।» |
| 2 | «इसी नियम में ऐसे दो अलग इनपुट खोजिए जिनका आउटपुट एक ही हो।» | `seen.square` holds some a > 0 and also −a | `x:-3`, `x:3` in `square` | «कार्य 2 पूर्ण: दो इनपुट का आउटपुट एक हो सकता है। पर एक इनपुट के दो आउटपुट कभी नहीं होते।» |
| 3 | «अब ‘छिपा नियम’ चुनिए। तीन या अधिक इनपुट डालकर देखिए। फिर बताइए: 10 डालने पर क्या निकलेगा?» with a number field | `seen.hidden.length >= 3 && memo.answer === 32` | hidden with x = 0, 1, 2; answer 32 | «कार्य 3 पूर्ण: छिपा नियम 3x + 2 है। 10 पर {h10=32} निकलता है, और यह संख्या ग्राफ़ के बाहर थी।» |

Replies in task 3: {h10z=30} → «0 डालकर देखिए: वहाँ आउटपुट 0 नहीं है।» · anything else → «x को 1 बढ़ाइए। आउटपुट हर बार कितना बढ़ता है?»
Hints: 1 «बिंदु x को बाईं ओर −3 तक खिसकाइए।» · 2 «−3 का साथी शून्य के दूसरी ओर है।» · 3 «0, 1 और 2 डालिए। पहले आउटपुट का अंतर देखिए, फिर 0 वाला आउटपुट।»

**क्या हुआ**

1. `{rule:'plus3', x:2}`; lights the machine.
   > मशीन के भीतर एक नियम है। 2 डाला, नियम ने 3 जोड़ा, {y0=5} निकला। ऐसे नियम को **फलन** (function) कहते हैं। भीतर गई संख्या **इनपुट** (input) है, बाहर आई संख्या **आउटपुट** (output)।
2. `{rule:'twice'}`; lights the dots.
   > इनपुट और आउटपुट की हर जोड़ी से एक बिंदु बनता है। बहुत-से बिंदु मिलकर उस नियम का **ग्राफ़** (graph) बनाते हैं।
3. `{rule:'square', x:-3}`; lights the dots at −3 and 3.
   > फलन की एक ही शर्त है: हर इनपुट पर ठीक एक आउटपुट। 3 और −3 दोनों पर {sq=9} आया, यह चलेगा। 3 पर कभी 9 और कभी 10 आए, तो वह फलन नहीं है।
4. `{rule:'hidden', x:0}`; lights the box.
   > छिपे नियम में x के 1 बढ़ने पर आउटपुट 3 बढ़ा, और 0 पर वह 2 था। इन दो बातों से पूरा नियम मिल गया। अब हम वह उत्तर भी बता सकते हैं जो कभी देखा नहीं।
5. The guess. All variants end with: > कूरियर का नियम: ₹20 निश्चित हैं, और हर किलो के ₹30 लगते हैं। 10 किलो पर 30 × 10 + 20, अर्थात् ₹{c10=320} लगते हैं।
   - 320: > आपका अनुमान ₹320 था, और नियम भी यही कहता है।
   - 340: > आपका अनुमान ₹340 था: 5 किलो के दाम का दुगुना। पर दाम में ₹20 निश्चित हैं, जो दुगुने नहीं होते।
   - 280: > आपका अनुमान ₹280 था: दोनों दाम जोड़कर। वह 3 और 5 किलो के दो पार्सल का दाम है।
   - none: > आपने अनुमान नहीं लगाया था, इसलिए सीधे नियम देखिए।

Text hidden: the number goes in, changes the same way every time, and the dots fall into a line or a curve.
Honesty line: > सरल किया गया चित्र: यहाँ एक संख्या जाती है और एक निकलती है। बड़े मॉडल में हज़ारों संख्याएँ एक साथ जाती हैं।

### 4. Formula

```
\out{y} = f(\inp{x})
```

> **ऐसे पढ़िए:** वाई बराबर एफ़ एक्स।
>
> x डालिए, नियम f लगाइए, y मिल जाएगा।

| Symbol | Meaning shown on the page |
|---|---|
| `x` | इनपुट: जो संख्या भीतर डाली |
| `f` | नियम का नाम |
| `f(x)` | x डालने पर निकला आउटपुट। यह f और x का गुणा नहीं है |
| `y` | आउटपुट: जो संख्या बाहर आई |

Live: `f(\val{x}{2}) = \out{\val{y}{5}}`

### 5. By hand

**Worked example.**
> एक दुकान हर पैकेट के ₹12 और भेजने के ₹30 लेती है। नियम f(x) = 12x + 30 है। 5 पैकेट कितने के पड़ेंगे?

1. > x के स्थान पर 5 रखिए: f(5) = 12 × 5 + 30
2. > पहले गुणा: 12 × 5 = {w1=60}
3. > फिर योग: 60 + 30 = {w2=90}
4. > इसलिए 5 पैकेट ₹90 के पड़ेंगे।

**Practice.**
> बिजली के बिल में ₹120 निश्चित हैं और हर यूनिट के ₹7 लगते हैं। नियम f(x) = 7x + 120 है। 80 यूनिट का बिल कितना होगा?

Right: {p2=680}. Mistakes: {p1=560} → «निश्चित ₹120 जोड़ना शेष है।» · {pa=10,160} → «पहले 7 × 80, फिर 120 जोड़िए। 120 को गुणा में नहीं मिलाते।» · {pb=207} → «7x का अर्थ 7 × x है, 7 + x नहीं।» · else → «x के स्थान पर 80 रखिए। पहले गुणा, फिर योग।»
Solution: > 7 × 80 = 560, फिर 560 + 120 = 680 होता है। बिल ₹680 का होगा।

### 6. Where in AI

Station `network`.
> चैट करने वाला AI मॉडल भी एक फलन है। शब्द संख्याएँ बनकर भीतर जाते हैं। हर संभव अगले शब्द का एक **स्कोर** (score) बाहर आता है।
> अंतर आकार का है। हमारे छिपे नियम में केवल दो संख्याएँ थीं, बड़े मॉडल में अरबों होती हैं।
> सीखने का अर्थ भी वही है जो आपने कार्य 3 में किया: उदाहरण देखकर नियम की संख्याएँ खोजना।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `wRx1IkzocJs` | What is a function? (Hindi) | Khan Academy India | हिंदी | 12:22 | whole | «देखिए कि फलन हर इनपुट पर ठीक एक आउटपुट देता है।» | title only |
| main, animated | `52tpYl2tTqk` | Algebra Basics: What Are Functions? - Math Antics | mathantics | अंग्रेज़ी | 11:34 | 0:00 to 6:00 | «फलन-मशीन को देखिए: संख्या अंदर जाती है, नियम लगता है, संख्या बाहर आती है।» | title only |
| extra | `kvGsIo1TmsM` | What is a function? \| Functions and their graphs \| Algebra II \| Khan Academy | Khan Academy | अंग्रेज़ी | 7:57 | whole | «वही बात, हाथ से लिखकर समझाई गई है।» | title only |
| extra | `LPZh9BOjkQs` | Large Language Models explained briefly | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 7:58 | 1:10 to 1:45 | «सुनिए: भाषा-मॉडल भी एक बड़ा फलन ही है।» | chapter titles |

The end 6:00 of the animated video is a limit set for time: put it where the part with the machine and its table ends.

### 8. Check

**Q1** > f(x) = 2x + 1 हो, तो f(3) कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=7} | yes | «2 × 3 = 6, फिर 6 + 1 = 7 मिलता है।» |
| {q1a=24} | no | «2x में 2 और 3 को सटाकर 23 नहीं लिखते। 2x का अर्थ 2 × x है।» |
| {q1b=8} | no | «आपने पहले 3 + 1 किया। गुणा पहले होता है: 2 × 3, फिर 1 जोड़िए।» |

**Q2** > इनमें से कौन-सी मशीन फलन **नहीं** है?

| Option | Right? | Explanation shown |
|---|---|---|
| «3 डालने पर कभी 5 निकलता है, कभी 8» | yes | «एक इनपुट पर दो अलग आउटपुट आ रहे हैं। फलन में हर इनपुट का एक ही आउटपुट होता है।» |
| «2 और −2, दोनों पर 4 निकलता है» | no | «यह फलन है। हर इनपुट का एक ही आउटपुट है। दो इनपुट का आउटपुट समान हो सकता है।» |
| «हर इनपुट पर 7 ही निकलता है» | no | «यह भी फलन है, चाहे उबाऊ लगे। हर इनपुट पर ठीक एक आउटपुट है।» |

**Q3** > y = f(x) में f(x) का अर्थ क्या है?

| Option | Right? | Explanation shown |
|---|---|---|
| «x डालने पर नियम f से निकला आउटपुट» | yes | «इसे ‘एफ़ एक्स’ पढ़ते हैं। y उसी आउटपुट का दूसरा नाम है।» |
| «f गुणा x» | no | «यहाँ कोष्ठक गुणा नहीं बताता। वह बताता है कि नियम f में क्या डाला गया।» |
| «इनपुट का नाम» | no | «इनपुट तो x है। f(x) वह है जो नियम लगने के बाद निकला।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const RULES = { plus3: x => x + 3, twice: x => 2 * x, square: x => x * x, hidden: x => 3 * x + 2 };
const courier = kg => 30 * kg + 20, shop = n => 12 * n + 30, bill = units => 7 * units + 120;
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| c3 | `courier(3)` | same | 110 |
| c5 | `courier(5)` | same | 170 |
| c10 | `courier(10)` | same | 320 |
| cd | `2 * courier(5)` | same | 340 |
| cs | `courier(3) + courier(5)` | same | 280 |
| y0 | `RULES.plus3(2)` | same | 5 |
| sq | `RULES.square(-3)` | same | 9 |
| h10 | `RULES.hidden(10)` | same | 32 |
| h10z | `3 * 10` | same | 30 |
| w1 | `12 * 5` | same | 60 |
| w2 | `shop(5)` | same | 90 |
| p1 | `7 * 80` | same | 560 |
| p2 | `bill(80)` | same | 680 |
| pa | `(120 + 7) * 80` | 10160 | 10,160 |
| pb | `7 + 80 + 120` | same | 207 |
| q1 | `2 * 3 + 1` | same | 7 |
| q1a | `23 + 1` | same | 24 |
| q1b | `2 * (3 + 1)` | same | 8 |

These are true (each is a test):

- `[-5, -1, 0, 1, 5].map(RULES.hidden).join() === '-13,-1,2,5,17'`
- `Math.max(...[-5, 5].flatMap(x => Object.values(RULES).map(f => f(x)))) <= 25 && Math.min(...[-5, 5].flatMap(x => Object.values(RULES).map(f => f(x)))) >= -15`

Given: the three rules, the hidden rule's 3 and 2, the courier's 30 and 20, weights 3, 5, 10; the shop's 12, 30 and 5; the bill's 7, 120 and 80; the quiz numbers. No task is done at `START`; task 3 is not done with a right answer after only two inputs.

### 10. Closing

> **एक पंक्ति में:** फलन एक नियम है जो हर इनपुट पर ठीक एक आउटपुट देता है।
> **शब्द का मूल:** फलन = फल् (फल देना) + अन - "जो नियम से एक फल (परिणाम) दे" (शब्द पुराना, यह अर्थ नया)
> **अगला पाठ:** 1.2 सीधी रेखा कितनी खड़ी है: ढाल। (सीधा मार्ग: 1.3 बार-बार दुगुना: घातांक)

---

## 1.2 सीधी रेखा कितनी खड़ी है: ढाल

- Folder `lessons/1-2-line-and-slope/` · Stage 2 · Main road
- Under the title: «ढाल · slope · स्लोप». Time: «लगभग 25 मिनट करने में, 12 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can find the slope of a line from two points, say what w and b do in y = wx + b, and knows that a straight line has the same slope everywhere. Needs 1.1. Reminder card:

> **याद कीजिए: ग्राफ़ का एक बिंदु क्या बताता है?**
> एक इनपुट और उसका आउटपुट। बिंदु (2, 8) का अर्थ है: x = 2 डालने पर y = 8 निकला।

### 2. Opening question

> विज्ञापन पर ₹2,000 खर्च करने पर 8 लीड मिलीं, और ₹5,000 पर 17 लीड।
> हर ₹1,000 और खर्च करने पर कितनी लीड बढ़ती हैं? पहले अनुमान लगाइए।

First use: «लीड (lead), अर्थात् संभावित ग्राहक». Buttons: «{s=3} लीड» (right), «{ratio=3.4} लीड» (17 ÷ 5: forgets the leads that come without spending), «{rise=9} लीड» (the whole rise).

### 3. Experiment

**Picture.** Graph: x from 0 to 7 («विज्ञापन पर खर्च, हज़ार रुपये»), y from 0 to 25 («लीड»). The eight points `HOME_RAW` as ink dots. The line y = wx + b (output, thick). Two parameter diamonds on it: **b** at x = 0 and **w** at x = 5; both move only up and down, and the line turns about b when w moves. Under the line a staircase (slope colour) starts at x = 1: a flat piece «आगे: 1» and a standing piece «ऊपर: 1». Thin red bars join each dot to the line.

**Controls.** (1) Handle b, 0 to 20, step 1. (2) Handle w, −2 to 5, step 0.5. (3) Chips «आगे की दूरी: 1», «2», «4». Also «पहले जैसा».

`START = { w: 1, b: 10, run: 1 }`. `derive`: `rise = w × run`, `slope = rise ÷ run`, `gaps = gapSum(w, b)`.

**Read-outs:** «w: 1», «b: 10», «ढाल = ऊपर ÷ आगे: 1 ÷ 1 = 1», «बिंदुओं से दूरियों का योग: 16». Label: «काल्पनिक संख्याएँ».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «सीढ़ी की ‘आगे की दूरी’ 1 से 4 कीजिए। ढाल बढ़ेगी, घटेगी या वही रहेगी? पहले चुनिए।» chips «बढ़ेगी», «घटेगी», «वही रहेगी» | `memo.predicted !== undefined && run === 4` | predicted «वही रहेगी»; `{w:1, b:10, run:4}` | same: «कार्य 1 पूर्ण: ऊपर की दूरी भी 4 गुना हुई, इसलिए ढाल वही रही, जैसा आपने चुना था।» other: «कार्य 1 पूर्ण: ढाल वही रही। आगे की दूरी 4 गुना हुई, तो ऊपर की दूरी भी 4 गुना हो गई।» |
| 2 | «रेखा को बिंदुओं के बीच से निकालिए। दूरियों का योग 7 या उससे कम कीजिए।» | `gapSum(w, b) <= 7` | `{w:3, b:2, run:4}` | «कार्य 2 पूर्ण: अब रेखा आठों बिंदुओं के पास से जाती है। यही काम मुख्य पृष्ठ की मशीन अपने-आप करती है।» |
| 3 | «रेखा को ऐसा कीजिए कि अधिक खर्च पर लीड घटती दिखें।» | `w < 0` | `{w:-1, b:12, run:1}` | «कार्य 3 पूर्ण: रेखा नीचे उतर रही है, इसलिए ढाल ऋणात्मक है। सपाट रेखा की ढाल 0 होती है।» |

Hints: 1 «पहले तीन में से एक चुनिए, फिर चित्र के नीचे 4 दबाइए।» · 2 «पहले b को 2 के पास लाइए, फिर w को ऊपर खिसकाइए।» · 3 «w वाले हीरे को नीचे खिसकाइए, जब तक रेखा दाईं ओर झुक न जाए।»

**क्या हुआ**

1. `{w:3, b:2, run:1}`; lights the staircase.
   > 1 आगे चलने पर रेखा जितना ऊपर जाती है, वही उसकी **ढाल** (slope) है। यहाँ हर ₹1,000 पर 3 लीड बढ़ीं, इसलिए ढाल 3 लीड प्रति ₹1,000 है।
2. `{w:3, b:2, run:4}`; lights both pieces of the staircase.
   > 4 आगे चलने पर रेखा 12 ऊपर गई। 12 ÷ 4 फिर 3 ही है। **सरल रेखा** (straight line) की ढाल हर स्थान पर एक ही होती है।
3. `{w:3, b:2, run:1}`; lights b.
   > बिना खर्च के, अर्थात् x = 0 पर, रेखा 2 पर है। यह संख्या b है। b रेखा को ऊपर-नीचे खिसकाता है, उसकी ढाल नहीं बदलता।
4. `{w:-1, b:12, run:1}`; lights w.
   > ढाल धन हो, तो रेखा चढ़ती है। ऋण हो, तो उतरती है। 0 हो, तो सपाट रहती है।
5. The guess. All end with: > दो बिंदुओं से ढाल: (17 − 8) ÷ (5 − 2), अर्थात् 3 लीड प्रति ₹1,000 है।
   - 3: > आपका अनुमान 3 लीड था, और ढाल भी यही है।
   - 3.4: > आपका अनुमान 3.4 था, जो 17 ÷ 5 करने पर आता है। पर 2 लीड तो बिना खर्च के भी आती हैं, इसलिए अंतर से गिनना पड़ता है।
   - 9: > आपका अनुमान 9 था। वह पूरे ₹3,000 पर बढ़ी लीड हैं, एक हज़ार पर नहीं।
   - none: > ढाल निकालने के लिए दोनों बिंदुओं का अंतर लीजिए।

Text hidden: the line tilts, the staircase stretches with it, and rise and run always keep the same proportion.
Honesty line: > ग्राफ़ का पैमाना बदलने पर रेखा अधिक या कम खड़ी दिखती है। ढाल संख्याओं से निकलती है, देखने से नहीं।

### 4. Formula

```
\slp{\hi{ढाल}} = \dfrac{\out{y_2} - \out{y_1}}{\inp{x_2} - \inp{x_1}} \qquad \out{y} = \prm{w}\inp{x} + \prm{b}
```
(On a phone the two formulas stand one under the other.)

> **ऐसे पढ़िए:** ढाल बराबर: ऊपर वाई दो ऋण वाई एक, नीचे एक्स दो ऋण एक्स एक। वाई बराबर डब्ल्यू एक्स धन बी।
>
> ऊपर की दूरी को आगे की दूरी से भाग दीजिए। यही भागफल रेखा के नियम में w बनकर बैठता है।

| Symbol | Meaning shown on the page |
|---|---|
| `(x₁, y₁)`, `(x₂, y₂)` | रेखा के दो बिंदु: पहला और दूसरा |
| `w` | ढाल: x के 1 बढ़ने पर y कितना बदलता है। AI में इसे **भार** (weight) कहते हैं |
| `b` | x = 0 पर y का मान। AI में इसे **बायस** (bias) कहते हैं |

Live: `\val{rise}{12} \div \val{run}{4} = \slp{\val{slope}{3}}`

### 5. By hand

**Worked example.**
> एक रेखा बिंदु (1, 2) और (3, 8) से जाती है। उसकी ढाल और उसका नियम निकालिए।

1. > ऊपर की दूरी: 8 − 2 = {wr=6}
2. > आगे की दूरी: 3 − 1 = {wn=2}
3. > ढाल: 6 ÷ 2 = {ws=3}, इसलिए w = 3
4. > b निकालिए: बिंदु (1, 2) रेखा पर है, इसलिए 2 = 3 × 1 + b, और b = {wb=−1}
5. > नियम y = 3x − 1 है। जाँच: 3 × 3 − 1 = 8, और दूसरा बिंदु भी यही कहता है।

**Practice.**
> एक टैक्सी 3 किलोमीटर के ₹75 और 8 किलोमीटर के ₹150 लेती है। (क) हर किलोमीटर की दर, अर्थात् ढाल, कितनी है? (ख) निश्चित राशि b कितनी है?

(क) right: {ps=15}. Mistakes: {pr=75} → «यह ऊपर की दूरी है। इसे आगे की दूरी (5 किलोमीटर) से भाग दीजिए।» · {pq=18.75} → «150 ÷ 8 में निश्चित राशि भी मिल गई है। दो बिंदुओं का अंतर लीजिए।» · {pi=0.07} → «ऊपर और नीचे उलट गए। रुपयों का अंतर ऊपर, किलोमीटर का अंतर नीचे।» · else → «(150 − 75) ÷ (8 − 3) कीजिए।»
(ख) right: {pb=30}; anything else → «3 किलोमीटर पर 15 × 3 रुपये दर के हैं। ₹75 में से वे घटाइए।»
Solution: > ढाल: 75 ÷ 5 = 15 रुपये प्रति किलोमीटर है। b: 75 − 15 × 3 = 30 रुपये है। नियम: y = 15x + 30

### 6. Where in AI

Station `network`.
> y = wx + b सबसे छोटा मॉडल है। w और b उसके दो **प्राचल** (parameter) हैं, अर्थात् सीखी जाने वाली संख्याएँ।
> आपने इन्हें आँख से देखकर बैठाया। मुख्य पृष्ठ की मशीन त्रुटि देखकर बैठाती है।
> बड़े मॉडल में भी यही गुणा और योग है। अंतर इतना है कि वहाँ w और b अरबों होते हैं।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `aRTXF_ScUeE` | Intro to slope (Hindi) | Khan Academy India | हिंदी | 8:17 | whole | «ध्यान दीजिए कि ढाल कैसे निकलती है: ऊपर की बढ़त ÷ आगे की दूरी।» | title only |
| main, animated | `rpMu98yRk40` | Algebra Basics: Slope And Distance - Math Antics | mathantics | अंग्रेज़ी | 12:00 | 1:30 to 5:04 | «देखिए कि बढ़त ÷ दूरी बढ़ने पर रेखा कैसे खड़ी होती जाती है।» | title only |
| extra | `MeU-KzdCBps` | Introduction to slope \| Algebra I \| Khan Academy | Khan Academy | अंग्रेज़ी | 6:55 | whole | «ढाल की वही बात, अंग्रेज़ी में।» | title only |

The Hindi video may say «प्रवणता» for slope. The window 1:30 to 5:04 of the animated one comes from a third-party note: to confirm.

### 8. Check

**Q1** > बिंदु (2, 5) और (6, 13) से जाने वाली रेखा की ढाल कितनी है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=2} | yes | «(13 − 5) ÷ (6 − 2) = 8 ÷ 4, अर्थात् 2 है।» |
| {q1r=8} | no | «यह केवल ऊपर की दूरी है। इसे आगे की दूरी 4 से भाग देना शेष है।» |
| {q1i=0.5} | no | «आपने आगे की दूरी को ऊपर की दूरी से भाग दिया। क्रम उलटा रखिए।» |

**Q2** > नियम y = 4x + 10 में x के 1 बढ़ने पर y कितना बढ़ता है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q2=4} | yes | «x के साथ 4 गुणा हो रहा है। वही ढाल है।» |
| «10» | no | «10 निश्चित भाग है। x बदलने पर वह नहीं बदलता।» |
| {q2a=14} | no | «14 तो x = 1 पर y का मान है। प्रश्न उसके बढ़ने का है।» |

**Q3** > y = wx + b में b क्या बताता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «x = 0 पर y का मान» | yes | «x = 0 रखिए: w × 0 = 0, इसलिए केवल b बचता है।» |
| «रेखा कितनी खड़ी है» | no | «वह w बताता है। b रेखा को ऊपर या नीचे खिसकाता है।» |
| «रेखा का सबसे बड़ा मान» | no | «सीधी रेखा का कोई सबसे बड़ा मान नहीं होता। b वह स्थान है जहाँ रेखा खड़ी अक्ष से मिलती है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const gapSum = (w, b) => sum(HOME_RAW.map(([x, y]) => Math.abs(w * x + b - y)));
const settings = []; for (let w = -2; w <= 5; w += 0.5) for (let b = 0; b <= 20; b++) settings.push([w, b]);
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| l2 | `line(3, 2)(2)` | same | 8 |
| l5 | `line(3, 2)(5)` | same | 17 |
| s | `slopeBetween([2, 8], [5, 17])` | same | 3 |
| rise | `17 - 8` | same | 9 |
| ratio | `17 / 5` | same | 3.4 |
| g0 | `gapSum(1, 10)` | same | 16 |
| gb | `gapSum(3, 2)` | same | 6 |
| ws | `slopeBetween([1, 2], [3, 8])` | same | 3 |
| wr | `8 - 2` | same | 6 |
| wn | `3 - 1` | same | 2 |
| wb | `lineThrough([1, 2], [3, 8]).b` | same | −1 |
| ps | `slopeBetween([3, 75], [8, 150])` | same | 15 |
| pb | `lineThrough([3, 75], [8, 150]).b` | same | 30 |
| pr | `150 - 75` | same | 75 |
| pq | `150 / 8` | same | 18.75 |
| pi | `(8 - 3) / (150 - 75)` | 0.06666666667 | 0.07 |
| q1 | `slopeBetween([2, 5], [6, 13])` | same | 2 |
| q1r | `13 - 5` | same | 8 |
| q1i | `(6 - 2) / (13 - 5)` | same | 0.5 |
| q2 | `line(4, 10)(8) - line(4, 10)(7)` | same | 4 |
| q2a | `line(4, 10)(1)` | same | 14 |

These are true (each is a test):

- `settings.filter(([w, b]) => gapSum(w, b) <= 7).length >= 1`
- `settings.every(([w, b]) => gapSum(w, b) >= 6)`

Given: `HOME_RAW`; the line 3x + 2 of the question; the points of the examples; the chips 1, 2, 4. `gapSum(3, 2)` is {gb=6}, the smallest value on the handles' grid. `slope` in `derive` is `w` itself when `run` is any chip. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** ढाल बताती है कि 1 आगे बढ़ने पर रेखा कितना ऊपर या नीचे जाती है।
> **शब्द का मूल:** रेखा = लिख् (खरोंचना, लकीर खींचना) से - "खींची हुई लकीर"
> **अगला पाठ:** 1.3 बार-बार दुगुना: घातांक। अब बढ़त सीधी रेखा में नहीं रहेगी।

---

## 1.3 बार-बार दुगुना: घातांक

- Folder `lessons/1-3-exponents/` · Stage 2 · Main road, also on the short road
- Under the title: «घातांक · exponent · एक्सपोनेंट». Time: «लगभग 25 मिनट करने में, 15 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can work out a power such as 2⁵, tells adding (2n) from repeated multiplying (2ⁿ), and knows that n bits hold 2ⁿ values. Needs 1.1. Reminder card:

> **याद कीजिए: वर्ग का अर्थ क्या है?**
> संख्या का अपने-आप से गुणा। 5² = 5 × 5 = 25, और छोटा 2 बताता है कि 5 दो बार लिखा गया।

### 2. Opening question

> एक संदेश आज 1 व्यक्ति के पास है। हर दिन उसे जानने वालों की संख्या दुगुनी हो जाती है।
> 20 दिन बाद लगभग कितने लोग जानेंगे? पहले अनुमान लगाइए।

Buttons: «लगभग 40» (adds 2 a day), «लगभग 400» (20 squared), «लगभग 10 लाख» (right: {big=10,48,576}).

### 3. Experiment

**Picture.** Three bars side by side on one fixed scale from 0 to 100: `2n` («2 जोड़ते जाइए»), `n²` («n का वर्ग»), `2ⁿ` («दुगुना करते जाइए»). The scale never changes: a bar that leaves the picture ends in an arrow with its value. Under the bars a strip with **n switches** (0 to 8 of them) and beside it all their on-off patterns as tiny squares: 1, 2, 4, 8 … 256 squares; each new switch doubles the field, the new half drawn in a lighter tone for a moment.

**Controls.** (1) The n handle on an axis from −3 to 10, step 1, with − and + buttons. (2) «पहले जैसा». For n < 0 the strip shows one square being halved.

`START = { n: 1 }`. `derive`: `add = 2n`, `sq = n²`, `pow = 2ⁿ`, `patterns = 2ⁿ` when 0 ≤ n ≤ 8.

**Read-outs:** «n: 1», «2n: 2», «n²: 1», «2ⁿ: 2».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «n = 3 पर तीनों दंड लगभग बराबर हैं। n = 5 पर सबसे ऊँचा कौन होगा? पहले चुनिए, फिर जाँचिए।» chips «2n», «n²», «2ⁿ» | `memo.predicted !== undefined && n === 5` | predicted `pow`; `{n:5}` | pow: «कार्य 1 पूर्ण: मान {a5=10}, {s5=25} और {p5=32} आए। दुगुना करने वाला आगे निकल गया, जैसा आपने चुना था।» other: «कार्य 1 पूर्ण: मान {a5=10}, {s5=25} और {p5=32} आए। 2ⁿ आगे निकल गया, क्योंकि हर बार पूरी राशि दुगुनी होती है।» |
| 2 | «वह पहला n खोजिए जहाँ 2ⁿ, n² के दस गुने से भी अधिक हो जाए।» | `n >= 1 && 2 ** n > 10 * n * n` | `{n:10}` | «कार्य 2 पूर्ण: n = 10 पर 2ⁿ = {p10=1,024}, जबकि n² केवल {s10=100} है।» |
| 3 | «n को 0 से नीचे ले जाइए। क्या 2ⁿ कभी 0 या उससे कम होता है?» | `n <= -3` | `{n:-3}` | «कार्य 3 पूर्ण: मान हर बार आधा हुआ: {m1=0.5}, {m2=0.25}, {m3=0.125} और आगे भी। वह छोटा होता जाता है, पर 0 कभी नहीं बनता।» |

Hints: 1 «n को 5 तक ले जाइए और तीनों दंड देखिए।» · 2 «n को एक-एक बढ़ाइए। n² का दस गुना मन में रखिए।» · 3 «n को बाईं ओर अंत तक ले जाइए।»

**क्या हुआ**

1. `{n:3}`; lights 2n and 2ⁿ.
   > 2n में हर बार 2 **जुड़ता** है: 2, 4, 6 और आगे। 2ⁿ में हर बार 2 से **गुणा** होता है: 2, 4, 8 और आगे। आरंभ में दोनों पास-पास रहते हैं।
2. `{n:10}`; lights the arrow of 2ⁿ.
   > फिर गुणा आगे भागता है, क्योंकि हर बार पहले से बड़ी राशि दुगुनी होती है। इसे **चरघातांकी वृद्धि** (exponential growth) कहते हैं।
3. `{n:4}`; lights the switches.
   > एक **बिट** (bit) एक स्विच है, जो 0 या 1 होता है। हर नया स्विच स्थितियों की संख्या दुगुनी कर देता है। 4 स्विच की {q1=16} स्थितियाँ बनती हैं।
4. `{n:-2}`; lights the bar of 2ⁿ.
   > n घटाने पर मान आधा होता जाता है: 2, 1, 0.5, 0.25 और आगे। इसलिए 2⁰ = 1 है, और ऋण घातांक का अर्थ है बार-बार आधा करना।
5. The guess. All end with: > 20 दिन में 20 बार दुगुना हुआ: 2²⁰ = 10,48,576, अर्थात् लगभग साढ़े दस लाख लोग।
   - 10 lakh: > आपका अनुमान लगभग 10 लाख था, और उत्तर उसके पास ही है।
   - 40: > आपका अनुमान लगभग 40 था। वह तब होता जब हर दिन केवल 2 नए लोग जुड़ते।
   - 400: > आपका अनुमान लगभग 400 था। वह 20 का वर्ग है। दुगुना करना उससे बहुत तेज़ बढ़ता है।
   - none: > मन इस बढ़त को छोटा आँकता है, इसलिए गिनकर देखना पड़ता है।

Text hidden: two bars climb in steps, the third leaves the picture; the field of squares doubles with each switch.

### 4. Formula

```
2^{\inp{n}} = \underbrace{2 \times 2 \times \dots \times 2}_{\inp{n}\ \hi{बार}} \qquad 2^{m} \times 2^{n} = 2^{m+n}
```

> **ऐसे पढ़िए:** दो की घात एन। दूसरा सूत्र: दो की घात एम, गुणा दो की घात एन, बराबर दो की घात एम धन एन।
>
> छोटी संख्या n बताती है कि 2 को कितनी बार गुणा में लिखना है। दो ऐसे गुणनफल मिलाएँ, तो बारियाँ जुड़ जाती हैं।

| Symbol | Meaning shown on the page |
|---|---|
| `2` | **आधार** (base): जिसका बार-बार गुणा हो रहा है |
| `n` | **घातांक** (exponent): कितनी बार |
| `2ⁿ` | 2 की n-वीं **घात** (power) |
| `2⁰`, `2⁻¹` | 2⁰ = 1; 2⁻¹ = आधा |

Live: `2^{\val{n}{5}} = \out{\val{pow}{32}}`

### 5. By hand

**Worked example.**
> 2³ × 2² निकालिए, और देखिए कि घातांक कैसे जुड़ते हैं।

1. > 2³ = 2 × 2 × 2 = {w3=8}
2. > 2² = 2 × 2 = {w2=4}
3. > गुणनफल: 8 × 4 = {ww=32}
4. > कुल पाँच बार 2 लिखा गया: 2 × 2 × 2 × 2 × 2 = 2⁵ = 32, इसलिए 3 + 2 = 5

**Practice.**
> एक ऐप के 50 उपयोगकर्ता हैं। हर महीने उनकी संख्या 3 गुना हो जाती है। 4 महीने बाद कितने होंगे?

Right: {pr=4,050}. Mistakes: {pa=600} → «आपने 3 × 4 किया। 3 गुना चार बार होता है: 3 × 3 × 3 × 3» · {pb=1,350} → «यह 3 महीने की संख्या है। एक बार और 3 से गुणा कीजिए।» · {pc=12,150} → «यह 5 महीने की संख्या है।» · {pf=81} → «अब 50 से गुणा करना शेष है।» · else → «50 को 3 से चार बार गुणा कीजिए।»
Solution: > 3⁴ = 3 × 3 × 3 × 3 = 81, और 50 × 81 = 4,050 उपयोगकर्ता होंगे।

### 6. Where in AI

Station `memory`.
> कंप्यूटर हर संख्या को बिट में रखता है। n बिट से 2ⁿ अलग मान बनते हैं: 4 बिट से 16, 8 बिट से {v8=256}, और 16 बिट से {v16=65,536} मान।
> इसलिए 4 बिट वाला प्राचल केवल 16 में से एक मान हो सकता है। भाग 7 में देखेंगे कि मॉडल इससे कैसे छोटा होता है, और क्या खोता है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `Upws1n4SPKU` | Exponentiation warmup (Hindi) \| Class 7 (India) \| Khan Academy | Khan Academy India | हिंदी | 10:46 | whole | «घात को बार-बार के गुणा की तरह देखिए: 2 × 2 × 2 = 2³» | title only |
| main, animated | `AmFMJC45f1Q` | Exponential growth: How folding paper can get you to the Moon | TED-Ed | अंग्रेज़ी | 3:49 | whole | «तहें गिनिए: हर तह पर मोटाई दुगुनी होती है।» | title only |
| extra | `Kas0tIxDvrg` | Exponential growth and epidemics | 3Blue1Brown | अंग्रेज़ी | 8:57 | 0:00 to 3:25 | «देखिए कि हर दिन एक ही गुणा लगने पर गिनती कैसे उछलती है।» | chapter titles |

### 8. Check

**Q1** > 2⁴ कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| 16 | yes | «2 × 2 × 2 × 2: पहले 4, फिर 8, फिर 16 मिलता है।» |
| {q1a=8} | no | «यह 2 × 4 है। घात में 2 चार बार गुणा होता है।» |
| {q1b=6} | no | «यह 2 + 4 है। घातांक जोड़ने को नहीं, बार-बार गुणा करने को कहता है।» |

**Q2** > एक स्विच बढ़ाने पर स्थितियों की संख्या पर क्या प्रभाव पड़ता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «दुगुनी हो जाती है» | yes | «हर पुरानी स्थिति अब दो बार गिनी जाती है: नया स्विच बंद, और नया स्विच चालू।» |
| «2 बढ़ जाती है» | no | «1 स्विच से 2, 2 से 4, 3 से 8 स्थितियाँ बनती हैं। अंतर हर बार बढ़ता है।» |
| «1 बढ़ जाती है» | no | «स्विच 1 बढ़ा, स्थितियाँ नहीं। नया स्विच हर पुरानी स्थिति के साथ जुड़ता है।» |

**Q3** > 2ⁿ को कैसे पढ़ते हैं, और इसका अर्थ क्या है?

| Option | Right? | Explanation shown |
|---|---|---|
| «दो की घात एन: 2 का n बार आपस में गुणा» | yes | «n = 3 हो, तो 2 × 2 × 2 = 8 मिलता है।» |
| «दो गुणा एन: 2 को n से गुणा» | no | «वह 2n है। ऊपर लिखी छोटी संख्या बताती है कि गुणा कितनी बार करना है।» |
| «एन की घात दो: n का वर्ग» | no | «वह n² है। यहाँ नीचे 2 है और ऊपर n है।» |

### 9. Known answers for the tests

| Key | Call | Value | Shown as |
|---|---|---|---|
| big | `2 ** 20` | 1048576 | 10,48,576 |
| add20 | `2 * 20` | same | 40 |
| sq20 | `20 ** 2` | same | 400 |
| a5 | `2 * 5` | same | 10 |
| s5 | `5 ** 2` | same | 25 |
| p5 | `2 ** 5` | same | 32 |
| p10 | `2 ** 10` | 1024 | 1,024 |
| s10 | `10 ** 2` | same | 100 |
| m1 | `2 ** -1` | same | 0.5 |
| m2 | `2 ** -2` | same | 0.25 |
| m3 | `2 ** -3` | same | 0.125 |
| w3 | `2 ** 3` | same | 8 |
| w2 | `2 ** 2` | same | 4 |
| ww | `2 ** 3 * 2 ** 2` | same | 32 |
| pr | `50 * 3 ** 4` | 4050 | 4,050 |
| pf | `3 ** 4` | same | 81 |
| pa | `50 * 3 * 4` | same | 600 |
| pb | `50 * 3 ** 3` | 1350 | 1,350 |
| pc | `50 * 3 ** 5` | 12150 | 12,150 |
| q1 | `2 ** 4` | same | 16 |
| q1a | `2 * 4` | same | 8 |
| q1b | `2 + 4` | same | 6 |
| v8 | `valuesWithBits(8)` | same | 256 |
| v16 | `valuesWithBits(16)` | 65536 | 65,536 |

These are true (each is a test):

- `[1, 2, 3, 4, 5, 6, 7, 8, 9].every(n => 2 ** n <= 10 * n * n) && 2 ** 10 > 10 * 10 * 10`

Given: base 2, the 20 days, the practice's 50, 3 and 4, bits 4, 8, 16. Task 2 is done at n = 10 only (the check above covers 1 to 9). No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** घातांक बताता है कि एक संख्या कितनी बार आपस में गुणा हुई। ऐसी बढ़त बहुत तेज़ होती है।
> **शब्द का मूल:** घातांक = घात (बार-बार गुणा) + अंक (संख्या) - "घात बताने वाली संख्या" (आधुनिक शब्द)
> **अगला पाठ:** 1.4 कितनी बार दुगुना किया: लघुगणक। (सीधा मार्ग: 7.1 कंप्यूटर में संख्याएँ: बिट और चल बिंदु)

---

## 1.4 कितनी बार दुगुना किया: लघुगणक

- Folder `lessons/1-4-logarithm/` · Stage 2 · Main road
- Under the title: «लघुगणक · logarithm · लॉगरिद्म». Time: «लगभग 30 मिनट करने में, 13 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader reads log₂ as "how many doublings from 1", knows that it is negative below 1, and sees why logarithms turn multiplying into adding. Needs 1.3. Reminder card:

> **याद कीजिए: 2⁵ का अर्थ क्या है?**
> 1 को 5 बार दुगुना करने पर 2, 4, 8, 16, 32 मिलते हैं। छोटी संख्या 5 बताती है कि कितनी बार दुगुना हुआ।

### 2. Opening question

> आपके पास ₹1 लाख हैं। मान लीजिए राशि बार-बार दुगुनी होती है।
> ₹1 करोड़ तक पहुँचने में कितनी बार दुगुना करना होगा? पहले अनुमान लगाइए।

Buttons: «लगभग 7 बार» (right: {need=6.64}), «लगभग 50 बार» (100 ÷ 2), «लगभग 100 बार» (100 times as much, so 100 times).

### 3. Experiment

**Picture.** Two rulers, one above the other, with the same marker on both.
- Upper ruler, **ordinary scale**: 0 to 1,024, marks every 128. The marker leaps farther each time.
- Lower ruler, **log scale**: marks ⅛, ¼, ½, 1, 2, 4 … 1,024 at equal distances (14 marks, 24 px apart on a phone). Under each mark its count of doublings: −3 … 10. The marker takes one equal step each time.
- Second view, «पट्टी से गुणा»: the lower ruler stays; a second strip with marks 1, 2, 4 … 128 lies on it and slides sideways, snapping to whole steps.

**Controls.** (1) Buttons «दुगुना» and «आधा» (view 1), or the strip as a handle and its marks as buttons (view 2). (2) View chips «दुगुना कीजिए», «पट्टी से गुणा»; the second chip is there from the start. (3) «पहले जैसा».

`START = { view: 'double', k: 0, offset: 0, read: null }`. `derive`: `value = 2 ** k`, `log = k`; in view 2 `product = 2 ** (offset + read)`. Limits: k from −3 to 10; offset 0 to 5; read 0 to 7 (the strip's marks 2⁰ to 2⁷).

**Read-outs:** view 1 «मान: 1», «कितनी बार दुगुना: 0»; view 2 «पट्टी सरकी: 0», «पट्टी का निशान: 1», «नीचे का निशान: 1».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «1 से चलकर 1,000 के पार जाइए। कितनी बार दुगुना करना होगा? पहले चुनिए।» chips «10», «50», «500» | `memo.predicted !== undefined && view === 'double' && k === 10` | predicted 10; `{view:'double', k:10}` | 10: «कार्य 1 पूर्ण: 10 बार में {t10=1,024} आ गया, जैसा आपने चुना था।» other: «कार्य 1 पूर्ण: केवल 10 बार में {t10=1,024} आ गया। दुगुना करना इतनी तेज़ी से बढ़ाता है।» |
| 2 | «अब 1 से नीचे जाइए, सबसे छोटे निशान तक। गिनती कैसी हो गई?» | `view === 'double' && k === -3` | `{view:'double', k:-3}` | «कार्य 2 पूर्ण: मान {eighth=0.125} और गिनती {lm3=−3} है। ऋण चिह्न कहता है: 3 बार आधा किया।» |
| 3 | «‘पट्टी से गुणा’ चुनिए। बिना गुणा किए 8 × 32 निकालिए: पट्टी का 1, नीचे के 8 पर लाइए। फिर पट्टी का 32 छुइए।» | `view === 'strip' && offset === 3 && read === 5` | `{view:'strip', offset:3, read:5}` | «कार्य 3 पूर्ण: {a=3} कदम और {b=5} कदम मिलकर {ab=8} कदम हुए। आठवें कदम पर {prod=256} लिखा है, और यही 8 × 32 है।» |

Hints: 1 «‘दुगुना’ दबाते जाइए और ऊपर का मान देखिए।» · 2 «‘आधा’ दबाइए। 1 के बाद भी दबाते रहिए।» · 3 «पट्टी को पकड़कर दाईं ओर 3 निशान सरकाइए।»

**क्या हुआ**

1. `{view:'double', k:3}`; lights the lower ruler from 1 to 8.
   > 1 से 8 तक 3 बार दुगुना करना पड़ा। यह गिनती 3 ही 8 का **लघुगणक** (logarithm) है, आधार 2 पर। घातांक पूछता है ‘कितना बना?’, लघुगणक पूछता है ‘कितनी बार?’
2. `{view:'double', k:10}`; lights both rulers.
   > ऊपर के साधारण पैमाने पर छलाँग बढ़ती गई। नीचे के **लघुगणकीय पैमाने** (log scale) पर हर कदम बराबर रहा। वहाँ बराबर दूरी का अर्थ है बराबर गुना।
3. `{view:'double', k:-3}`; lights the marks below 1.
   > 1 का लघुगणक 0 है: एक बार भी दुगुना नहीं करना पड़ा। 1 से छोटी संख्या का लघुगणक ऋण होता है। 0 तक कोई नहीं पहुँचता।
4. `{view:'strip', offset:3, read:5}`; lights the two lengths end to end.
   > पट्टी सरकाने पर दो लंबाइयाँ जुड़ीं, पर उत्तर गुणा का मिला। लघुगणक गुणा को योग में बदल देता है। कंप्यूटर भी इसी से लंबे गुणा संभालते हैं।
5. The guess. All end with: > ₹1 लाख से ₹1 करोड़ का अर्थ है 100 गुना। 6 बार में {six=64} गुना होता है और 7 बार में {seven=128} गुना, इसलिए लगभग 6.64 बार चाहिए।
   - 7: > आपका अनुमान लगभग 7 बार था, और उत्तर 6 और 7 के बीच है।
   - 50: > आपका अनुमान लगभग 50 था। 100 को 2 से भाग देने पर 50 आता है, पर यहाँ बार-बार गुणा हो रहा है।
   - 100: > आपका अनुमान लगभग 100 था। वह तब होता जब हर बार केवल ₹1 लाख जुड़ते।
   - none: > यहाँ प्रश्न ‘कितना’ का नहीं, ‘कितनी बार’ का है।

Text hidden: one marker runs away on the upper ruler and walks in equal steps on the lower one; two lengths laid end to end point at the product.
Honesty line: > यहाँ केवल पूरे कदम दिखाए हैं। बीच की संख्याओं के लघुगणक दशमलव वाले होते हैं, जैसे log₂ 100 = 6.64

### 4. Formula

```
\log_2 \inp{8} = \out{3} \iff 2^{\out{3}} = \inp{8} \qquad \log_2 (a \times b) = \log_2 a + \log_2 b
```

> **ऐसे पढ़िए:** लॉग आठ, आधार दो, बराबर तीन। दूसरा सूत्र: ए गुणा बी का लॉग बराबर ए का लॉग धन बी का लॉग।
>
> लघुगणक बताता है कि 1 को कितनी बार दुगुना करने पर वह संख्या मिलेगी।

| Symbol | Meaning shown on the page |
|---|---|
| `log₂` | आधार 2 का लघुगणक: कितनी बार दुगुना |
| `8` | जिस संख्या तक पहुँचना है |
| `3` | उत्तर: दुगुना करने की गिनती |
| `⇔` | दोनों ओर एक ही बात, दो ढंग से |

Live: `\log_2 \val{value}{8} = \out{\val{k}{3}}`

### 5. By hand

**Worked example.**
> log₂ 32 और log₂ ¼ निकालिए। फिर log₂ (8 × 32) बिना गुणा किए निकालिए।

1. > 1 को दुगुना करते जाइए: 2, 4, 8, 16, 32 तक। पाँच बार हुआ, इसलिए log₂ 32 = {w32=5}
2. > ¼ के लिए आधा कीजिए: ½, ¼। दो बार आधा, इसलिए log₂ ¼ = {wq=−2}
3. > log₂ (8 × 32) = log₂ 8 + log₂ 32 = 3 + 5 = 8
4. > जाँच: 8 × 32 = 256, और 2⁸ भी 256 है।

**Practice.**
> एक दुकान के 5 नियमित ग्राहक थे। हर वर्ष उनकी संख्या दुगुनी हुई और अंत में 160 हो गई। इसमें कितने वर्ष लगे?

Right: {pr=5}. Mistakes: {pf=32} → «यह बताता है कि संख्या 32 गुना हुई। अब पूछिए: 32 तक पहुँचने में कितनी बार दुगुना करना पड़ा?» · {pd=155} → «यह कितने ग्राहक बढ़े, यह है। हर वर्ष दुगुना हुआ, इसलिए घटाने से नहीं चलेगा।» · {ph=16} → «32 को 2 से भाग नहीं देना है। 1 से 32 तक दुगुना करने की गिनती कीजिए।» · else → «5, 10, 20… लिखिए और हर दुगुने पर एक वर्ष गिनिए।»
Solution: > 160 ÷ 5 = 32 गुना हुआ। 1, 2, 4, 8, 16, 32 में 5 बार दुगुना हुआ, इसलिए log₂ 32 = 5 वर्ष लगे।

### 6. Where in AI

Station `loss`.
> भाषा मॉडल हर अगले शब्द को 0.1 जैसी एक **प्रायिकता** (probability) देता है। दस शब्दों की प्रायिकताएँ गुणा करें, तो 0.0000000001 जैसी नन्ही संख्या बनती है।
> लघुगणक लेने पर यह लंबा गुणा सीधा योग बन जाता है। इसीलिए मॉडल की **हानि** (loss) एक लघुगणक है। वह पाठ 6.3 में आती है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `A-6lgYwyQVw` | Intro to logarithms (Hindi) | Khan Academy India | हिंदी | 7:36 | whole | «एक ही प्रश्न पूछते रहिए: 2 की कौन-सी घात 16 देती है?» | transcript read |
| main, animated | `VSi0Z04fWj0` | Logs (logarithms), Clearly Explained!!! | StatQuest with Josh Starmer | अंग्रेज़ी | 15:37 | 0:30 to 6:12 | «देखिए कि लघुगणक-पैमाने पर बराबर कदम का अर्थ बराबर गुणा है।» | transcript read |
| extra | `VSi0Z04fWj0` | Logs (logarithms), Clearly Explained!!! | StatQuest with Josh Starmer | अंग्रेज़ी | 15:37 | 9:49 to 12:06 | «देखिए कि गुणा करना घातों को जोड़ना बन जाता है।» | transcript read |

### 8. Check

**Q1** > log₂ 16 कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=4} | yes | «1 → 2 → 4 → 8 → 16: चार बार दुगुना हुआ।» |
| {q1a=8} | no | «यह 16 ÷ 2 है। लघुगणक भाग नहीं, दुगुना करने की गिनती है।» |
| «32» | no | «यह 16 का दुगुना है। प्रश्न है: 1 से 16 तक कितनी बार दुगुना हुआ?» |

**Q2** > log₂ (⅛) कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| −3 | yes | «1 → ½ → ¼ → ⅛: तीन बार आधा हुआ। आधा करना उलटा दुगुना है, इसलिए चिह्न ऋण है।» |
| «3» | no | «गिनती सही है, पर दिशा उलटी है। ⅛ तो 1 से छोटा है, इसलिए लघुगणक ऋण होगा।» |
| «1 से छोटी संख्या का लघुगणक नहीं होता» | no | «होता है, और वह ऋण होता है। लघुगणक केवल 0 और ऋण संख्याओं का नहीं होता।» |

**Q3** > लघुगणकीय पैमाने पर 10, 100 और 1,000 के निशान कैसे लगे होंगे?

| Option | Right? | Explanation shown |
|---|---|---|
| «बराबर दूरी पर» | yes | «हर बार 10 गुना हुआ। इस पैमाने पर बराबर गुना का अर्थ बराबर दूरी है।» |
| «100 और 1,000 के बीच की दूरी 10 गुना» | no | «ऐसा साधारण पैमाने पर होता है। लघुगणकीय पैमाने पर हर गुना एक बराबर कदम है।» |
| «तीनों लगभग एक ही जगह» | no | «साधारण पैमाने पर छोटे निशान चिपक जाते हैं। लघुगणकीय पैमाना उन्हें फैलाकर दिखाता है।» |

### 9. Known answers for the tests

| Key | Call | Value | Shown as |
|---|---|---|---|
| ratio | `10000000 / 100000` | same | 100 |
| need | `doublingsToReach(10000000, 100000)` | 6.64385619 | 6.64 |
| six | `2 ** 6` | same | 64 |
| seven | `2 ** 7` | same | 128 |
| half | `100 / 2` | same | 50 |
| t10 | `2 ** 10` | 1024 | 1,024 |
| eighth | `2 ** -3` | same | 0.125 |
| lm3 | `log2(1 / 8)` | same | −3 |
| a | `log2(8)` | same | 3 |
| b | `log2(32)` | same | 5 |
| ab | `log2(8) + log2(32)` | same | 8 |
| prod | `8 * 32` | same | 256 |
| w32 | `log2(32)` | same | 5 |
| wq | `log2(1 / 4)` | same | −2 |
| pr | `doublingsToReach(160, 5)` | same | 5 |
| pf | `160 / 5` | same | 32 |
| pd | `160 - 5` | same | 155 |
| ph | `32 / 2` | same | 16 |
| q1 | `log2(16)` | same | 4 |
| q1a | `16 / 2` | same | 8 |
| ten | `(0.1 ** 10).toFixed(10)` | same | 0.0000000001 |

These are true (each is a test):

- `log2(1024) === 10 && log2(1 / 8) === -3`
- `2 ** 9 < 1000 && 2 ** 10 > 1000`

Given: ₹1 lakh and ₹1 crore, the practice's 5 and 160, 8 and 32. `log2` returns whole numbers exactly for 2⁻³ to 2¹⁰. Task 3 is not done with offset 5 and read 3 pressed before the chip «पट्टी से गुणा»; offset 5 with read 3 gives the same product and shows «यह भी 256 है: क्रम बदलने से अंतर नहीं पड़ता। अब 8 पर रखकर कीजिए।» No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** लघुगणक बताता है कि 1 से उस संख्या तक कितनी बार दुगुना करना पड़ा। वह गुणा को योग बना देता है।
> **शब्द का मूल:** लघुगणक = लघु (छोटा, हल्का) + गणक (गिनने वाला) - "गणना को छोटा करने वाला" (आधुनिक शब्द)
> **अगला पाठ:** 1.5 सबको जोड़ने का छोटा चिह्न: Σ

---

## 1.5 सबको जोड़ने का छोटा चिह्न: Σ

- Folder `lessons/1-5-sum-sign/` · Stage 2 · Main road
- Under the title: «योग-चिह्न · sum sign · समेशन (सिग्मा)». Time: «लगभग 30 मिनट करने में, 10 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can read Σ with its index and limits, write a long sum out, and work out the mean squared error of the home machine by hand. Needs 1.2 (the gap between a dot and a line). Reminder card:

> **याद कीजिए: रेखा और बिंदु के बीच की दूरी क्या बताती है?**
> रेखा का बताया मान और वास्तविक मान कितने अलग हैं। रेखा 14 कहे और वास्तविक मान 16 हो, तो अंतर 14 − 16 = −2 है।

### 2. Opening question

> सात दिन में 4, 7, 3, 6, 5, 8 और 9 लीड आईं। पहले दिन का i = 1 है और सातवें का i = 7
> चौथे से छठे दिन तक कुल कितनी लीड आईं? मन में जोड़कर चुनिए।

Buttons: «{mid=19}» (right), «{idx=15}» (4 + 5 + 6: added the day numbers), «{all=42}» (all seven days).

### 3. Experiment

**Picture.** Seven bars (leads per day, input colour) with i = 1 … 7 under them. A bracket under the axis marks the chosen part. A pointer stands on the current i; the bars already added are filled, the others hollow. On the right one tall bar, the running total (output colour), grows by exactly the height of the bar just added. Above the picture the formula itself, large, as live text: lower limit, upper limit and term change with the controls, and the lit term matches the lit bar.

**Controls.** (1) Two handles on the bracket: from and to. (2) Buttons «i बढ़ाइए» and «पीछे». (3) Chips for the term «xᵢ», «xᵢ²», «xᵢ × wᵢ» (for the last one a row of weights 2, 1, 3, 1, 2, 1, 1 appears under the bars). Also «पहले जैसा».

`START = { term: 'x', from: 1, to: 7, i: 1 }`; moving a handle sets `i = from`. `derive`: `total = sumOver(from, i, TERMS[term])`, `finished = i === to`, `mean = total ÷ (to − from + 1)` when finished.

**Read-outs:** «i: 1», «इस बार जुड़ा: 4», «अब तक का योग: 4». Label: «काल्पनिक संख्याएँ».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «चौथे से छठे दिन तक का योग बनाइए।» | `term === 'x' && from === 4 && to === 6 && i === 6` | `{term:'x', from:4, to:6, i:6}` | «कार्य 1 पूर्ण: 6 + 5 + 8 करने पर 19 आया। i केवल स्थान बताता है। जुड़ता वह है जो उस स्थान पर लिखा है।» |
| 2 | «पद को xᵢ² कीजिए और सातों दिन जोड़िए। योग कितना होगा? पहले चुनिए।» chips «84», «280», «1,764» | `memo.predicted !== undefined && term === 'sq' && from === 1 && to === 7 && i === 7` | predicted 280; `{term:'sq', from:1, to:7, i:7}` | 280: «कार्य 2 पूर्ण: योग {sq=280} है: पहले हर मान का वर्ग, फिर योग।» 84: «कार्य 2 पूर्ण: योग {sq=280} है। {dbl=84} तो हर मान का दुगुना जोड़ने पर आता। वर्ग दुगुना नहीं है।» 1764: «कार्य 2 पूर्ण: योग {sq=280} है। {sqall=1,764} पूरे योग का वर्ग है। यहाँ पहले वर्ग होता है, फिर योग।» |
| 3 | «पद को xᵢ × wᵢ कीजिए। लगातार दिनों का ऐसा भाग खोजिए जिसका योग ठीक 24 हो।» | `term === 'xw' && i === to && total === 24` | `{term:'xw', from:1, to:3, i:3}` | «कार्य 3 पूर्ण: हर मान को उसके भार से गुणा किया, फिर जोड़ा। न्यूरॉन भी यही करता है।» |

Hints: 1 «नीचे के दो सिरे खिसकाकर 4 और 6 पर रखिए, फिर ‘i बढ़ाइए’ दबाइए।» · 2 «पहले तीन में से एक चुनिए। फिर एक-एक दंड जोड़ते जाइए।» · 3 «पहले तीन दिन जोड़कर देखिए।»

**क्या हुआ**

1. `{term:'x', from:1, to:7, i:3}`; lights i and the third bar.
   > i एक गिनती है: पहला स्थान, दूसरा, तीसरा। इसे **सूचकांक** (index) कहते हैं। xᵢ का अर्थ है i-वें स्थान पर लिखी संख्या, इसलिए x₃ = 3 है।
2. `{term:'x', from:4, to:6, i:6}`; lights the limits in the formula.
   > Σ कहता है: नीचे लिखी संख्या से ऊपर लिखी संख्या तक चलिए, और हर बार का **पद** (term) जोड़िए।
3. `{term:'sq', from:1, to:7, i:7}`; lights the term.
   > पद बदलिए, तो काम बदल जाता है। Σ वही रहता है। पहले पद पूरा निकालते हैं, फिर जोड़ते हैं।
4. `{term:'x', from:1, to:7, i:7}`; draws the mean as a dashed line.
   > योग को गिनती से भाग दें, तो औसत मिलता है: 42 ÷ 7, अर्थात् {avg=6} लीड प्रतिदिन। औसत भी एक योग ही है, अंत में एक भाग के साथ।
5. The guess. All end with: > चौथे से छठे दिन: x₄ + x₅ + x₆ = 6 + 5 + 8, अर्थात् 19 लीड।
   - 19: > आपका अनुमान 19 था, और योग भी यही है।
   - 15: > आपका अनुमान 15 था, जो 4 + 5 + 6 से बनता है। ये दिनों के क्रमांक हैं, लीड नहीं।
   - 42: > आपका अनुमान 42 था। वह सातों दिन का योग है। प्रश्न बीच के तीन दिन का था।
   - none: > ध्यान दीजिए: क्रमांक नहीं जोड़ते, उस स्थान की संख्या जोड़ते हैं।

Text hidden: the pointer walks, a bar fills, the tall bar grows by that much; the symbol's limits move with the bracket.

### 4. Formula

```
\out{S} = \sum_{i=1}^{n} \inp{x_i} \qquad \hi{औसत त्रुटि} = \err{\dfrac{1}{n} \sum_{i=1}^{n} e_i^2}
```

> **ऐसे पढ़िए:** एस बराबर सिग्मा, आई बराबर एक से एन तक, एक्स आई। दूसरा: एक बटा एन, सिग्मा, ई आई का वर्ग।
>
> i को 1 से n तक चलाइए और हर बार का पद जोड़ते जाइए।

| Symbol | Meaning shown on the page |
|---|---|
| `Σ` | सिग्मा: सब पद जोड़िए |
| `i = 1` (नीचे), `n` (ऊपर) | कहाँ से कहाँ तक |
| `xᵢ` | i-वें स्थान की संख्या |
| `eᵢ` | i-वें बिंदु पर त्रुटि: बताया मान ऋण वास्तविक मान |
| `1/n` | गिनती से भाग: इसी से औसत बनता है |

Live: `\sum_{i=\val{from}{4}}^{\val{to}{6}} \inp{x_i} = \out{\val{total}{19}}`

### 5. By hand

**Worked example.** (The number on the home page, by hand.)
> मुख्य पृष्ठ की मशीन w = 0 और b = 0 से आरंभ करती है। इसलिए वह हर दिन 0 लीड बताती है। वास्तविक लीड 7, 10, 13, 14, 15, 16, 17 और 20 थीं। उसकी औसत वर्ग त्रुटि निकालिए।

1. > त्रुटि eᵢ = बताया मान − वास्तविक मान। पहले दिन 0 − 7 = −7, दूसरे दिन −10, और इसी तरह आगे।
2. > हर त्रुटि का वर्ग: 49, 100, 169, 196, 225, 256, 289, 400
3. > वर्ग क्यों? ताकि ऋण और धन त्रुटियाँ एक-दूसरे को काट न दें, और बड़ी भूल अधिक गिनी जाए।
4. > योग: Σ eᵢ² = {wsum=1,684}
5. > औसत: 1,684 ÷ 8, अर्थात् {werr=210.5} है। मुख्य पृष्ठ पर आरंभ में यही त्रुटि लिखी है।

**Practice.**
> सीखने के बाद मशीन w = 3 और b = 14 पर पहुँचती है। अब त्रुटियाँ 1, 1, −2, 0, −1, 1, 0 और 0 हैं। औसत वर्ग त्रुटि कितनी है?

Right: {perr=1}. Mistakes: {pzero=0} → «आपने त्रुटियाँ सीधे जोड़ दीं: ऋण और धन कट गए। पहले वर्ग कीजिए।» · {psum=8} → «यह वर्गों का योग है। इसे 8 से भाग देना शेष है।» · {pabs=0.75} → «आपने वर्ग नहीं किया: (−2) का वर्ग 4 होता है, 2 नहीं।» · else → «हर संख्या का वर्ग कीजिए, सब जोड़िए, फिर 8 से भाग दीजिए।»
Solution: > वर्ग 1, 1, 4, 0, 1, 1, 0 और 0 हैं। उनका योग 8 है, और 8 ÷ 8 करने पर 1 मिलता है। त्रुटि 210.5 से घटकर 1 रह गई।

### 6. Where in AI

Station `network`.
> न्यूरॉन (neuron) गुणा-जोड़ करने वाली छोटी इकाई है। वह हर इनपुट को उसके **भार** (weight) से गुणा करके जोड़ता है: Σ xᵢwᵢ। आपने कार्य 3 में यही किया।
> मॉडल की औसत त्रुटि भी एक Σ है: हर उदाहरण की त्रुटि का योग, गिनती से भाग। सीखने में यही एक संख्या घटाई जाती है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `0RvtZhRBdwY` | Summation notation (Hindi) | Khan Academy India | हिंदी | 5:00 | whole | «Σ को बोलकर पढ़िए: i कहाँ से आरंभ, कहाँ तक, और क्या जुड़ रहा है।» | title only |
| main, animated | `luSh3hz_b18` | Worked examples: Summation notation \| Accumulation and Riemann sums \| AP Calculus AB \| Khan Academy | Khan Academy | अंग्रेज़ी | 5:21 | whole | «हर पद पर नज़र रखिए जब योग को पूरा खोलकर लिखा जाता है।» | title only |
| extra | `oyXwBpXH1Qg` | Summation Notation [Hindi] \| Sequences and Series \| Grade 11 \| Maths \| Khan Academy | Khan Academy India - Hindi medium | हिंदी | 6:29 | whole | «Σ की वही बात, कक्षा 11 के उदाहरणों से।» | title only |

### 8. Check

**Q1** > x = (5, 3, 6, 2, 8) हो, तो i = 2 से 4 तक xᵢ का योग कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=11} | yes | «दूसरी, तीसरी और चौथी संख्या: 3 + 6 + 2 = 11 है।» |
| {q1i=9} | no | «यह 2 + 3 + 4 है: स्थानों के क्रमांक। उन स्थानों की संख्याएँ जोड़िए।» |
| {q1a=24} | no | «यह पाँचों का योग है। नीचे और ऊपर की सीमा देखिए: केवल 2 से 4 तक।» |

**Q2** > दो त्रुटियाँ 3 और −3 हैं। उनकी औसत वर्ग त्रुटि कितनी है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q2=9} | yes | «वर्ग 9 और 9 हैं। उनका औसत भी 9 है।» |
| {q2z=0} | no | «सीधा औसत 0 आता है, जैसे कोई भूल हुई ही न हो। इसी से बचने के लिए वर्ग करते हैं।» |
| {q2s=18} | no | «यह वर्गों का योग है। दो त्रुटियाँ हैं, इसलिए 2 से भाग दीजिए।» |

**Q3** > Σ xᵢwᵢ (i = 1 से 3 तक) को खोलकर कैसे लिखेंगे?

| Option | Right? | Explanation shown |
|---|---|---|
| «x₁w₁ + x₂w₂ + x₃w₃» | yes | «पढ़िए: सिग्मा, आई बराबर एक से तीन तक, एक्स आई डब्ल्यू आई। हर जोड़ी गुणा, फिर योग।» |
| «(x₁ + x₂ + x₃) × (w₁ + w₂ + w₃)» | no | «यहाँ पहले योग हुआ, फिर गुणा। Σ में पहले हर पद बनता है, फिर योग होता है।» |
| «x₃w₃» | no | «यह केवल अंतिम पद है। Σ 1 से 3 तक के सब पद जोड़ता है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const LEADS = [4, 7, 3, 6, 5, 8, 9], WEIGHTS = [2, 1, 3, 1, 2, 1, 1];
const TERMS = { x: i => LEADS[i - 1], sq: i => LEADS[i - 1] ** 2, xw: i => LEADS[i - 1] * WEIGHTS[i - 1] };
const total = (term, from, to) => sumOver(from, to, TERMS[term]);
const errorsAt = (w, b) => HOME.map(([x, y]) => w * x + b - y);
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| mid | `total('x', 4, 6)` | same | 19 |
| idx | `sumOver(4, 6, i => i)` | same | 15 |
| all | `total('x', 1, 7)` | same | 42 |
| sq | `total('sq', 1, 7)` | same | 280 |
| sqall | `total('x', 1, 7) ** 2` | 1764 | 1,764 |
| dbl | `2 * total('x', 1, 7)` | same | 84 |
| avg | `total('x', 1, 7) / 7` | same | 6 |
| xw | `total('xw', 1, 3)` | same | 24 |
| xw2 | `total('xw', 4, 6)` | same | 24 |
| wsum | `sum(errorsAt(0, 0).map(square))` | 1684 | 1,684 |
| werr | `lineError(HOME, 0, 0)` | same | 210.5 |
| psum | `sum(errorsAt(3, 14).map(square))` | same | 8 |
| perr | `lineError(HOME, 3, 14)` | same | 1 |
| pzero | `sum(errorsAt(3, 14))` | same | 0 |
| pabs | `mean(errorsAt(3, 14).map(Math.abs))` | same | 0.75 |
| q1 | `3 + 6 + 2` | same | 11 |
| q1i | `sumOver(2, 4, i => i)` | same | 9 |
| q1a | `sum([5, 3, 6, 2, 8])` | same | 24 |
| q2 | `mean([3, -3].map(square))` | same | 9 |
| q2s | `sum([3, -3].map(square))` | same | 18 |
| q2z | `mean([3, -3])` | same | 0 |

These are true (each is a test):

- `errorsAt(3, 14).join() === '1,1,-2,0,-1,1,0,0'`
- `errorsAt(0, 0).map(e => e * e).join() === '49,100,169,196,225,256,289,400'`
- `(() => { let n = 0; for (let a = 1; a <= 7; a++) for (let b = a; b <= 7; b++) if (total('xw', a, b) === 24) n++; return n >= 1; })()`

Given: `LEADS`, `WEIGHTS`, the home points, the quiz lists. Another part with total 24 is days 4 to 6 ({xw2=24}); days 1 to 3 give {xw=24}. The errors at (3, 14) and their squares at (0, 0) are fixed by the two checks above. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** Σ कहता है: सूचकांक को नीचे की सीमा से ऊपर की सीमा तक चलाइए और हर बार का पद जोड़िए।
> **शब्द का मूल:** योग = युज् (जोड़ना) + अ - "जोड़"
> **अगला पाठ:** 1.6 लगातार बढ़त की संख्या: e

---

## 1.6 लगातार बढ़त की संख्या: e

- Folder `lessons/1-6-number-e/` · Stage 2 · Main road
- Under the title: «संख्या e · the number e · ई». Time: «लगभग 25 मिनट करने में, 17 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader knows where e ≈ 2.718 comes from (growth that is added at every instant), what ln asks, and the three values e⁰, e⁻¹, e² that softmax will need. Needs 1.3 and 1.4. Reminder card:

> **याद कीजिए: लघुगणक क्या पूछता है?**
> कितनी बार? log₂ 8 = 3, क्योंकि 1 को 3 बार दुगुना करने पर 8 मिलता है।

### 2. Opening question

> ₹100 पर वर्ष में एक बार 100% ब्याज मिले, तो वर्ष के अंत में ₹200 होते हैं।
> यही ब्याज हर दिन थोड़ा-थोड़ा जुड़े, और ब्याज पर भी ब्याज मिले, तो लगभग कितना होगा? पहले अनुमान लगाइए।

Small line: «100% ब्याज काल्पनिक है। इससे गणना छोटी रहती है।» Buttons: «₹200 ही», «लगभग ₹271» (right: {n365=271.46}), «लगभग ₹36,500» ({daily=36,500}: 100 × 365).

### 3. Experiment

**Picture.** Graph: time 0 to 2 years, rupees 0 to 800. A staircase shows the amount: it jumps n times a year. In each jump the interest on the first ₹100 is dark and the interest on earlier interest is a lighter slice on top. A thin output curve behind it is growth at every instant. On the curve a handle **m** («कितने गुना»); dashed lines go from it to both axes.

**Controls.** (1) Chips: «वर्ष में ब्याज कितनी बार: 1», «2», «4», «12», «365», «10 लाख». (2) Handle m on the curve, from 1.0 to 7.0, step 0.1. (3) «पहले जैसा».

`START = { n: 1, m: 2 }`. `derive`: `oneYear = 100 × (1 + 1/n)ⁿ`, `time = ln m`.

**Read-outs:** «एक वर्ष बाद: ₹200», «2 गुना होने में: 0.69 वर्ष».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «ब्याज हर महीने जुड़े (12), तो एक वर्ष बाद लगभग कितना होगा? पहले चुनिए।» chips «₹112», «₹261», «₹1,200» | `memo.predicted !== undefined && n === 12` | predicted 261; `{n:12, m:2}` | 261: «कार्य 1 पूर्ण: ₹{n12=261.30}, जैसा आपने चुना था। अधिक बार जोड़ने से राशि बढ़ी, पर बहुत नहीं।» other: «कार्य 1 पूर्ण: ₹{n12=261.30} हुए। ब्याज 12 टुकड़ों में बँटा, इसलिए हर टुकड़ा छोटा है। लाभ केवल ब्याज पर ब्याज का है।» |
| 2 | «ब्याज जोड़ने की गिनती बढ़ाते जाइए। राशि किस संख्या के पास ठहरती है?» | `n >= 1000000` | `{n:1000000, m:2}` | «कार्य 2 पूर्ण: पहले ₹{n365=271.46}, फिर ₹{n6=271.83} हुए। राशि ₹272 के पार नहीं जाती। ठहरने का स्थान ₹{lim=271.83} है।» |
| 3 | «वक्र पर बिंदु m खिसकाइए। ठीक 1 वर्ष में राशि कितने गुना होती है?» | `Math.abs(Math.log(m) - 1) < 0.02` | `{n:1000000, m:2.7}` | «कार्य 3 पूर्ण: लगभग 2.7 गुना, 1 वर्ष में। यही संख्या e है: {e=2.718}» |

Hints: 1 «पहले तीन में से एक चुनिए, फिर 12 दबाइए।» · 2 «365 दबाइए, फिर ‘10 लाख’। अंतर देखिए।» · 3 «बिंदु को ऊपर खिसकाइए, जब तक नीचे का समय 1 वर्ष न हो जाए।»

**क्या हुआ**

1. `{n:2, m:2}`; lights the two jumps.
   > वर्ष में दो बार 50% जुड़ा। दूसरी बार ब्याज ₹150 पर लगा, इसलिए अंत में ₹{n2=225} हुए। हल्का भाग ब्याज पर मिला ब्याज है: **चक्रवृद्धि ब्याज** (compound interest)।
2. `{n:12, m:2}`; lights the staircase.
   > अधिक बार जोड़ने पर सीढ़ियाँ छोटी और अधिक होती जाती हैं। राशि ₹{n4=244.14} और फिर ₹261.30 होती है, पर बढ़त हर बार पहले से कम मिलती है।
3. `{n:1000000, m:2.7}`; lights the curve and e.
   > हर क्षण जोड़ने पर राशि 2.718 गुना पर ठहरती है। इस संख्या का नाम **e** है। लगातार बढ़ने वाली हर वस्तु में यह मिलती है।
4. `{n:1000000, m:2}`; lights the time axis.
   > उलटा प्रश्न: 2 गुना होने में कितना समय? {l2=0.69} साल। 3 गुना होने में? {l3=1.10} साल। यह उलटा उत्तर **प्राकृतिक लघुगणक** (natural logarithm) है, जिसे ln लिखते हैं।
5. The guess. All end with: > हर दिन जोड़ने पर ₹271.46 होते हैं, और इससे आगे बढ़त लगभग रुक जाती है।
   - 271: > आपका अनुमान लगभग ₹271 था, और उत्तर भी यही है।
   - 200: > आपका अनुमान ₹200 था। वह तब सही है जब ब्याज वर्ष के अंत में एक ही बार जुड़े।
   - 36,500: > आपका अनुमान ₹36,500 था। हर दिन 100% नहीं जुड़ता, उसका 365वाँ भाग ही जुड़ता है।
   - none: > अधिक बार जोड़ने से राशि बढ़ती है, पर एक सीमा तक ही।

Text hidden: the stairs get finer and lie down on the curve; the end height stops growing.

### 4. Formula

```
\left(1 + \dfrac{1}{\inp{n}}\right)^{\inp{n}} \longrightarrow \out{e} \approx 2.718 \qquad \ln e^{x} = x
```

> **ऐसे पढ़िए:** कोष्ठक में एक धन एक बटा एन, कोष्ठक बंद, पूरे की घात एन। एन बढ़ने पर यह ई की ओर जाता है। दूसरा: एल एन, ई की घात एक्स, बराबर एक्स।
>
> बढ़त को छोटे-छोटे टुकड़ों में बाँटिए और हर टुकड़े पर भी बढ़त लीजिए। एक वर्ष में राशि लगभग 2.718 गुना होगी।

| Symbol | Meaning shown on the page |
|---|---|
| `n` | वर्ष में ब्याज कितनी बार जुड़ा |
| `e` | एक निश्चित संख्या, लगभग 2.718 |
| `eˣ` | x वर्ष की लगातार बढ़त: राशि इतने गुना |
| `ln` | उलटा प्रश्न: इतने गुना होने में कितना समय? |

Live: `\left(1 + \tfrac{1}{\val{n}{12}}\right)^{\val{n}{12}} = \out{\val{growth}{2.613}}`

Small table on the page, «बाद में काम आएगी»: `e⁰ = 1`, `e¹ = 2.718`, `e² = 7.39`, `e⁻¹ = 0.37`.

### 5. By hand

**Worked example.**
> ₹100 पर 100% ब्याज वर्ष में 4 बार जुड़ता है। वर्ष के अंत में कितना होगा?

1. > हर बार 100% का चौथाई, अर्थात् 25% जुड़ता है। राशि हर बार 1.25 गुना होती है।
2. > दो बार बाद: 1.25 × 1.25 = {g4a=1.5625} गुना
3. > चार बार बाद: 1.5625 × 1.5625 = {g4=2.4414} गुना
4. > इसलिए ₹100 के ₹244.14 होंगे। एक बार जोड़ने पर ₹200 और दो बार जोड़ने पर {g2=2.25} गुना, अर्थात् ₹225 थे।

**Practice.**
> (क) ₹100 पर 100% ब्याज वर्ष में 3 बार जुड़े, तो अंत में कितने रुपये होंगे? (ख) e² लगभग 7.39 है। तो ln 7.39 लगभग कितना है?

(क) right: {p3=237.04} (accepted to 0 decimals: 237). Mistakes: {p3a=133.33} → «यह पहली बार के बाद की राशि है। दो बार और बढ़ाइए।» · {p3b=177.78} → «यह दूसरी बार के बाद की राशि है। एक बार और।» · 200 → «आपने ब्याज पर ब्याज नहीं गिना। हर बार राशि 4/3 गुना होती है।» · else → «100 को 4/3 से तीन बार गुणा कीजिए।»
(ख) right: {ln739=2}; else → «ln पूछता है: e की कौन-सी घात से यह संख्या मिली?»
Solution: > हर बार राशि 4/3 गुना होती है: 100 → 133.33 → 177.78 → 237.04 रुपये। (ख) में e की घात 2 है, इसलिए ln का उत्तर 2 है।

### 6. Where in AI

Station `softmax`.
> मॉडल के कच्चे स्कोर ऋण भी हो सकते हैं। eˣ हर संख्या को धन बना देता है, इसलिए सॉफ़्टमैक्स (पाठ 6.1) इसी से बनता है।
> हानि का सूत्र (पाठ 6.3) ln से बनता है। और eˣ की ढाल स्वयं eˣ के बराबर होती है (पाठ 2.2)। इसीलिए AI में e बार-बार मिलता है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `95Lqmfdb_Jg` | e as compound interest (Hindi) | Khan Academy India | हिंदी | 11:46 | whole | «देखिए कि ब्याज जितनी बार जुड़ता है, रकम 2.718 के उतने पास पहुँचती है।» | title only |
| main, animated | `AuA2EAgAegE` | e (Euler's Number) - Numberphile | Numberphile | अंग्रेज़ी | 10:42 | 0:00 to 5:00 | «देखिए कि 100% ब्याज पर 1 पाउंड कैसे बढ़ता है जब ब्याज बार-बार जोड़ा जाता है।» | title only |
| extra | `BKGx8GMVu88` | e and compound interest \| Interest and debt \| Finance & Capital Markets \| Khan Academy | Khan Academy | अंग्रेज़ी | 11:38 | whole | «ब्याज से e तक की वही कहानी, अंग्रेज़ी में।» | title only |

### 8. Check

**Q1** > ln e³ कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=3} | yes | «ln पूछता है: e की कौन-सी घात? यहाँ घात 3 है।» |
| {q1a=20.09} | no | «यह स्वयं e³ है। ln उलटा प्रश्न पूछता है: घात कौन-सी थी?» |
| {e=2.718} | no | «यह e है। ln e = 1 होता है, और ln e³ = 3» |

**Q2** > ब्याज हर क्षण जुड़ने लगे, तो एक वर्ष बाद राशि का क्या होगा?

| Option | Right? | Explanation shown |
|---|---|---|
| «लगभग 2.718 गुना पर ठहर जाएगी» | yes | «टुकड़े अधिक होते हैं, पर हर टुकड़ा उतना ही छोटा होता है। इसलिए राशि एक सीमा पर ठहरती है।» |
| «बिना सीमा बढ़ती जाएगी» | no | «हर बार जुड़ने वाला ब्याज भी छोटा होता जाता है। चित्र में ₹272 कभी पार नहीं हुआ।» |
| «2 गुना ही रहेगी» | no | «2 गुना तब, जब ब्याज एक ही बार जुड़े। ब्याज पर मिला ब्याज उसे आगे ले जाता है।» |

**Q3** > e⁰ कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| {e0=1} | yes | «0 समय में कोई बढ़त नहीं हुई: राशि जितनी थी उतनी, अर्थात् 1 गुना।» |
| «0» | no | «0 गुना का अर्थ होगा सब लुप्त। बिना बढ़त राशि 1 गुना रहती है।» |
| «2.718» | no | «यह e¹ है: एक पूरे वर्ष की बढ़त।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const after = n => 100 * compound(1, 1, n);
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| n1 | `after(1)` | same | 200 |
| n2 | `after(2)` | same | 225 |
| n4 | `after(4)` | 244.140625 | 244.14 |
| n12 | `after(12)` | 261.303529 | 261.30 |
| n365 | `after(365)` | 271.4567482 | 271.46 |
| n6 | `after(1e6)` | 271.8280469 | 271.83 |
| lim | `100 * Math.E` | 271.8281828 | 271.83 |
| wrong12 | `100 + 12` | same | 112 |
| lin12 | `100 * 12` | 1200 | 1,200 |
| daily | `100 * 365` | 36500 | 36,500 |
| e | `Math.E` | 2.718281828 | 2.718 |
| l2 | `Math.log(2)` | 0.6931471806 | 0.69 |
| l3 | `Math.log(3)` | 1.098612289 | 1.10 |
| g2 | `(1 + 1 / 2) ** 2` | same | 2.25 |
| g4a | `1.25 ** 2` | same | 1.5625 |
| g4 | `1.25 ** 4` | 2.44140625 | 2.4414 |
| p3 | `after(3)` | 237.037037 | 237.04 |
| p3a | `100 * (1 + 1 / 3)` | 133.3333333 | 133.33 |
| p3b | `100 * (1 + 1 / 3) ** 2` | 177.7777778 | 177.78 |
| e0 | `Math.exp(0)` | same | 1 |
| e2 | `Math.exp(2)` | 7.389056099 | 7.39 |
| em1 | `Math.exp(-1)` | 0.3678794412 | 0.37 |
| ln739 | `Math.log(7.39)` | 2.000127735 | 2 |
| q1 | `Math.log(Math.exp(3))` | same | 3 |
| q1a | `Math.exp(3)` | 20.08553692 | 20.09 |

These are true (each is a test):

- `[1, 2, 4, 12, 365, 1e6].every((n, i, a) => i === 0 || after(n) > after(a[i - 1]))`
- `Math.abs(Math.log(2.7) - 1) < 0.02 && Math.abs(Math.log(2.6) - 1) > 0.02 && Math.abs(Math.log(2.8) - 1) > 0.02`
- `Math.abs(after(1e6) - 100 * Math.E) < 0.001`

Given: ₹100, 100%, the chips, m = 2, 3, 2.7. The largest chip is 10⁶: beyond about 10¹² the computed value drifts because of rounding, so no larger n is offered. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** e वह संख्या है जो हर क्षण होती बढ़त से बनती है। ln बताता है कि उतने गुना होने में कितना समय लगा।
> **शब्द का मूल:** संख्या = सम् (साथ, पूरा) + ख्या (बताना) - "गिनकर बताई गई मात्रा"
> **अगला पाठ:** 2.1 इसी क्षण की चाल: अवकलज। भाग 1 पूर्ण हुआ।
