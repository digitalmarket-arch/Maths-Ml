# Part 7: संख्या और स्मृति (numbers and memory)

Read `PLAN.md` and `plan/0-shared.md` first: they explain the page, the shared pieces and the marks (`«…»`, `{key=value}`, "done when"). Lesson 2.1 in `plan/2-calculus.md` is the model for shape and care. Words come from `plan/glossary.md`.

What this part is for: why a phone can hold a model at all. How a number sits in a computer (7.1), what is lost when it gets fewer bits (7.2), and how much memory a model takes (7.3).

| Lesson | Folder | Road | One idea |
|---|---|---|---|
| 7.1 कंप्यूटर में संख्याएँ: बिट और चल बिंदु | `lessons/7-1-numbers-in-computer/` | main, short | A few switches make a number; most decimals only nearly fit |
| 7.2 संख्या को पास के खाने में बिठाना: क्वांटीकरण | `lessons/7-2-quantization/` | main, short | Fewer bits, fewer ticks, larger gaps |
| 7.3 मॉडल कितनी स्मृति लेगा: स्मृति की गणना | `lessons/7-3-memory/` | main, short | Parameters × bits ÷ 8 |

Built in stage 3, right after part 1, because these three lessons are the short road's goal. They may use only part 1; when a later word is needed (a parameter), one line explains it. Each page names one outside source under the heading «स्वयं मिलाइए»; the sources page (end of this file) lists them all. In the video tables "title only" means: start it once and see that it fits.

---

## 7.1 कंप्यूटर में संख्याएँ: बिट और चल बिंदु

- Folder `lessons/7-1-numbers-in-computer/` · Stage 3 · Main road, also on the short road
- Under the title: «बिट, बाइट · bit, byte» and «चल बिंदु संख्या · floating point · फ़्लोटिंग पॉइंट». Time: «लगभग 25 मिनट करने में, 16 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can read a row of bits as a number and knows that most decimals are stored only nearly. Needs 1.3. Reminder card:

> **याद कीजिए: 2 की घातें कैसे चलती हैं?**
> 1, 2, 4, 8, 16, 32, 64, 128: हर बार दुगुना। 2⁸ = 256 है।

### 2. Opening question

> कंप्यूटर से 0.1 + 0.2 जुड़वाया।
> क्या उत्तर ठीक 0.3 आएगा? पहले अनुमान लगाइए।

Buttons: «हाँ, ठीक 0.3», «नहीं, थोड़ा-सा अलग» (right), «कंप्यूटर दशमलव नहीं जोड़ सकता».

### 3. Experiment

**Picture.** View 1, «आठ स्विच»: eight switches, each with its place value above it (128, 64, 32, 16, 8, 4, 2, 1); a switch that is on sends its value down into the sum. View 2, «कौन-सी संख्याएँ रखी जा सकती हैं»: a line from 0 to 1 with one tick for each number the chosen kind can store. The wanted number is a ring, the stored one the nearest tick. For float16 and float32 the ticks are too many to draw, so a magnifier shows the few ticks around the wanted number and writes how wide its window is.

**Controls.** View 1: the switches. View 2: (1) chips «4 बिट का कोड», «8 बिट का कोड», «float16», «float32»; (2) chips «0.1», «0.3», «0.5». Also the view chips, «पहले जैसा».

`START = { view: 'switches', bits: [0, 0, 0, 0, 0, 1, 0, 1], kind: 'int4', want: 0.5, tried: [] }`. `derive`: `value = fromBits(bits)`, `stored = inInt(want, 4).value`, `inInt(want, 8).value`, `asFloat16(want)` or `asFloat32(want)`, `error = stored − want`.

**Read-outs:** view 1 «0 + 0 + 0 + 0 + 0 + 4 + 0 + 1 = 5»; view 2 «चाहिए: 0.5», «रखा गया: 0.5714», «अंतर: 0.0714».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «आठ स्विच से सबसे बड़ी संख्या कौन-सी बनेगी? पहले चुनिए, फिर बनाइए।» chips «128», «255», «256» | `memo.predicted !== undefined && view === 'switches' && value === 255` | predicted 255; all bits 1 | 255: «कार्य 1 पूर्ण: {max8=255}, जैसा आपने चुना था।» 256: «कार्य 1 पूर्ण: 255 बनी। कुल {all8=256} अलग संख्याएँ बनती हैं, पर उनमें एक 0 भी है।» 128: «कार्य 1 पूर्ण: 255 बनी। 128 केवल पहला स्विच है, शेष सात भी जुड़ते हैं।» |
| 2 | «अब {n77=77} बनाइए।» | `view === 'switches' && value === 77` | bits 01001101 | «कार्य 2 पूर्ण: 64 + 8 + 4 + 1 = 77 है। हर संख्या स्विचों का एक ही मेल है।» |
| 3 | «दूसरा चित्र चुनिए और 0.3 रखिए। किस प्रकार में वह ठीक-ठीक समाता है?» buttons «8 बिट का कोड», «float32», «किसी में नहीं» | `view === 'line' && want === 0.3 && tried.length === 4 && memo.answer === 'none'` | all four kinds tried with 0.3; answer none | «कार्य 3 पूर्ण: किसी में नहीं। अधिक बिट से अंतर छोटा होता है, पर 0 नहीं होता।» |

`tried` holds the kinds seen while 0.3 was wanted. Replies in task 3 for the other two: «‘रखा गया’ के सब अंक पढ़िए।»
Hints: 1 «पहले चुनिए, फिर सब स्विच चालू कर दीजिए।» · 2 «सबसे बड़ा स्थान खोजिए जो 77 से बड़ा न हो, फिर जो बचे उस पर यही कीजिए।» · 3 «0.3 चुनिए और चारों प्रकार एक-एक करके देखिए।»

**क्या हुआ**

1. view switches, value 77; lights the switches that are on.
   > कंप्यूटर में हर संख्या चालू-बंद स्विचों की पंक्ति है। एक स्विच 1 **बिट** (bit) है, और 8 बिट मिलकर 1 **बाइट** (byte) बनते हैं।
2. view line, int4, 0.3; lights the ring and the tick.
   > दशमलव संख्या को पास के चिह्न पर बिठाना पड़ता है। 4 बिट में 0.3 के स्थान पर {i4=0.2857} रखा गया, 8 बिट में {i8=0.2992} रखा गया। इन दोनों में केवल एक पूर्णांक कोड रखा जाता है, जिसे एक पैमाने से गुणा करते हैं।
3. view line, float16, 0.3; lights the magnifier.
   > **चल बिंदु संख्या** (floating point) में बिंदु खिसक सकता है: 0 के पास चिह्न घने हैं, दूर जाने पर विरल। float16 में 0.3 का रूप {f16=0.300048828125} है।
4. view line, float32, 0.1; lights the magnifier.
   > 32 बिट में भी 0.1 ठीक नहीं बैठता, वहाँ {a32=0.10000000149011612} रखा है। कारण: दो की घातों से 1/10 कभी पूरा नहीं बनता। दशमलव में 1/3 के साथ भी यही होता है।
5. The guess. All end with: > साधारण कंप्यूटर 0.1 + 0.2 का उत्तर {add=0.30000000000000004} देता है। अंतर बहुत छोटा है, पर 0 नहीं है।
   - different: > आपने कहा था थोड़ा-सा अलग, और ऐसा ही है।
   - equal: > आपने ठीक 0.3 कहा था। 0.1 और 0.2 दोनों पहले से ही थोड़े बदले हुए रखे गए थे।
   - cannot: > आपने कहा था कि नहीं जोड़ सकता। जोड़ता है, पर पास की संख्याओं से।
   - none: > कंप्यूटर हर दशमलव को पास के चिह्न पर बिठाकर रखता है।

Text hidden: switches pour their values into a sum; a ring always sits a little beside its tick.

### 4. Formula

```
\out{\hi{मान}} = \sum \inp{\hi{बिट}} \times 2^{\hi{स्थान}}
```

> **ऐसे पढ़िए:** मान बराबर सिग्मा, बिट गुणा दो की घात स्थान।
>
> दाईं ओर से गिनिए: पहला स्थान 0 है, अगला 1 है, फिर 2 है। जो स्विच चालू है, उसका मान जोड़िए।

| Symbol | Meaning shown on the page |
|---|---|
| `Σ` | सिग्मा: सबको जोड़िए |
| बिट | 0 (बंद) या 1 (चालू) |
| `2^स्थान` | उस स्विच का मान: 1, 2, 4, 8 … |

«और जानना हो तो»: > float16 के 16 बिट तीन काम करते हैं: 1 बिट चिह्न, 5 बिट घात, 10 बिट अंक। 0.1 को वह 1.6 × 2⁻⁴ के पास रखता है और {a16=0.0999755859375} पाता है। 1 के बाद अगली संख्या {gap16=0.0009765625} दूर है। float16 पूर्णांकों को 2,048 तक ठीक रखता है, float32 उन्हें 1,67,77,216 तक।

### 5. By hand

**Worked example.**
> (क) 01001101 कौन-सी संख्या है? (ख) 0.30 को 8 बिट के कोड में रखिए। सबसे बड़ा मान 1 है और कोड −127 से 127 तक हैं।

1. > (क) चालू स्थान 64, 8, 4 और 1 हैं। योग 77 है।
2. > (ख) हर कोड 1/127 के बराबर है। 0.30 × 127 = {mul=38.1}
3. > निकटतम पूर्णांक {c8=38} है। यही कोड रखा जाता है।
4. > पढ़ते समय: 38 ÷ 127 = 0.2992

**Practice.**
> 00101100 कौन-सी संख्या है?

Right: {p=44}. Mistakes: {pa=52} → «आपने बाईं ओर से गिना। सबसे दायाँ स्थान 1 का है।» · {pb=3} → «आपने चालू स्विच गिने। उनके स्थानों का मान जोड़िए।» · else → «दाईं ओर से मान लिखिए: 1, 2, 4, 8, 16, 32, 64, 128»
Solution: > चालू स्थान 32, 8 और 4 हैं। 32 + 8 + 4 = 44 है।

### 6. Where in AI

Station `memory`.
> AI मॉडल अरबों संख्याओं की एक फ़ाइल है। इन सीखी हुई संख्याओं को **प्राचल** (parameter) कहते हैं। प्रायः हर संख्या 16 बिट, अर्थात् 2 बाइट लेती है।
> संख्या जितने कम बिट में रखें, मॉडल उतना छोटा होगा। यही अगले दो पाठ हैं।

«स्वयं मिलाइए»: > `float.exposed` पर ‘half’ चुनकर 0.1 लिखिए। वहाँ 0.0999755859375 दिखना चाहिए, और ‘float’ में 0.100000001490116119384765625 दिखेगा। (If that site does not open: `h-schmidt.net/FloatConverter`.)

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `LSXdxTWI5ww` | #04 Binary number system \|\| Hindi. | Quick Learn | हिंदी (अंग्रेज़ी शब्दों के साथ) | 14:07 | 0:22 to 9:21 | «हर स्थान को 2 की घात की तरह पढ़िए: 1, 2, 4, 8» | transcript read |
| main, animated | `1GSjbWt0c9M` | Representing Numbers and Letters with Binary: Crash Course Computer Science #4 | CrashCourse | अंग्रेज़ी | 10:46 | 0:00 to 6:46 | «देखिए कि 8 बिट से 256 मान बनते हैं। दशमलव संख्या चिह्न, घातांक और अंकों में बँटती है।» | transcript read |
| extra | `1oxJ9KC1QHU` | Binary Number System \| Base 2 Explained Simply | Elementrix Classes | हिंदी (अंग्रेज़ी शब्दों के साथ) | 4:29 | whole | «आधार 2 की गिनती, चार मिनट में।» | title only |
| extra | `aMss35B7PJk` | IEEE 754 Floating Point Representation 32 Bit in Hindi \| IGNOU MCS-012, mcs012 | Learn at one click | हिंदी | 12:16 | whole | «85.125 को 32 बिट में बदलते देखिए।» | transcript read |
| extra | `PZRI1IfStY0` | Floating Point Numbers - Computerphile | Computerphile | अंग्रेज़ी | 9:16 | whole | «सुनिए कि 0.1 ठीक-ठीक क्यों नहीं रखा जा सकता।» | title only |

### 8. Check

**Q1** > 4 बिट से कितनी अलग संख्याएँ बन सकती हैं?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=16} | yes | «2 × 2 × 2 × 2 = 16 मेल बनते हैं।» |
| «8» | no | «हर बिट गिनती को दुगुना करता है: 2, 4, 8, फिर 16» |
| «4» | no | «4 स्विच हैं, पर हर एक की दो अवस्थाएँ मिलकर बहुत-से मेल बनाती हैं।» |

**Q2** > 0.5 float16 में ठीक बैठता है, पर 0.1 नहीं। क्यों?

| Option | Right? | Explanation shown |
|---|---|---|
| «0.5 दो की घात है, 0.1 दो की घातों से पूरा नहीं बनता» | yes | «0.5 = 2⁻¹ है। 0.1 का दो वाला रूप कभी समाप्त नहीं होता।» |
| «0.1 बहुत छोटी संख्या है» | no | «0.0625 इससे भी छोटी है और ठीक बैठती है, क्योंकि वह 2⁻⁴ है।» |
| «0.1 में अंक अधिक हैं» | no | «दोनों में एक ही दशमलव अंक है। बात दो की घातों की है।» |

**Q3** > 1 बाइट में कितने बिट होते हैं?

| Option | Right? | Explanation shown |
|---|---|---|
| «8» | yes | «इसीलिए 16 बिट की संख्या 2 बाइट लेती है।» |
| «2» | no | «2 एक बिट की अवस्थाओं की गिनती है: 0 और 1» |
| «256» | no | «यह 1 बाइट से बनने वाली अलग संख्याओं की गिनती है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const inInt = (x, bits) => quantizeOne(x, bits, 1);
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| max8 | `valuesWithBits(8) - 1` | same | 255 |
| all8 | `valuesWithBits(8)` | same | 256 |
| n77 | `fromBits([0, 1, 0, 0, 1, 1, 0, 1])` | same | 77 |
| i4 | `inInt(0.3, 4).value` | 0.2857142857 | 0.2857 |
| i8 | `inInt(0.3, 8).value` | 0.2992125984 | 0.2992 |
| c8 | `inInt(0.3, 8).code` | same | 38 |
| f16 | `asFloat16(0.3)` | 0.3000488281 | 0.300048828125 |
| f32 | `asFloat32(0.3)` | 0.3000000119 | 0.30000001192092896 |
| a16 | `asFloat16(0.1)` | 0.09997558594 | 0.0999755859375 |
| a32 | `asFloat32(0.1)` | 0.1000000015 | 0.10000000149011612 |
| add | `0.1 + 0.2` | 0.3 | 0.30000000000000004 |
| mul | `0.3 * 127` | same | 38.1 |
| p | `fromBits([0, 0, 1, 0, 1, 1, 0, 0])` | same | 44 |
| pa | `fromBits([0, 0, 1, 1, 0, 1, 0, 0])` | same | 52 |
| pb | `sum([0, 0, 1, 0, 1, 1, 0, 0])` | same | 3 |
| q1 | `valuesWithBits(4)` | same | 16 |
| gap16 | `asFloat16(1.001) - 1` | same | 0.0009765625 |

These are true (each is a test):

- `[asFloat16(0.3), asFloat32(0.3), inInt(0.3, 4).value, inInt(0.3, 8).value].every(v => v !== 0.3)`
- `asFloat16(0.5) === 0.5 && 0.1 + 0.2 !== 0.3`
- `asFloat16(2049) !== 2049 && asFloat32(16777217) !== 16777217`

Given: the switch rows, 0.1, 0.3, 0.5. Stored float32 value of 0.3: {f32=0.30000001192092896}. Read-outs show at most 12 decimals and then «…» (the sentences under «क्या हुआ» show all digits); the magnifier's window is ten ticks wide. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** कंप्यूटर में हर संख्या बिटों की पंक्ति है। अधिकतर दशमलव वहाँ पास की संख्या बनकर बैठते हैं।
> **शब्द का मूल:** संख्या = सम् (साथ, पूरा) + ख्या (बताना) - "गिनकर बताई गई मात्रा"
> **अगला पाठ:** 7.2 संख्या को पास के खाने में बिठाना: क्वांटीकरण

---

## 7.2 संख्या को पास के खाने में बिठाना: क्वांटीकरण

- Folder `lessons/7-2-quantization/` · Stage 3 · Main road, also on the short road
- Under the title: «क्वांटीकरण · quantization · क्वांटाइज़ेशन». Time: «लगभग 30 मिनट करने में, 10 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can put a weight into 4 bits by hand and knows what is lost and what makes the loss large. Needs 7.1. Reminder card:

> **याद कीजिए: 0.30 को 8 बिट के कोड में कैसे रखा था?**
> 0.30 × 127 = 38.1, इसलिए कोड 38 रखा। पढ़ने पर 38 ÷ 127 = 0.2992 मिला।

### 2. Opening question

> एक भाषा मॉडल की हर सीखी हुई संख्या 16 बिट की थी। ऐसी संख्या को **भार** (weight) कहते हैं।
> हर भार को लगभग 4 बिट का कर दिया, और फ़ाइल चौथाई रह गई।
> उत्तरों का क्या होगा? पहले अनुमान लगाइए।

Buttons: «मॉडल काम का नहीं रहेगा», «अधिकतर उत्तर लगभग वैसे ही रहेंगे» (right), «ठीक वही उत्तर आएँगे».

### 3. Experiment

**Picture.** A line from −0.7 to 0.7. Above it 256 weights as small discs; below it the ticks that the chosen number of bits allows. Every disc falls to its nearest tick, and a thin line shows how far it had to move. Beside it a bar «औसत अंतर». With the switch «एक बहुत बड़ा भार» one weight becomes 3.0: the line keeps its range, an arrow at the right edge says «3.0», and the ticks move far apart. With «समूह» the 256 weights stand in eight rows of 32, each row with its own ticks.

**Controls.** (1) Chips «बिट»: 8, 6, 4, 3, 2. (2) Switch «एक बहुत बड़ा भार: 3.0». (3) Switch «32-32 के समूह, हर एक का अपना पैमाना». Also «पहले जैसा».

`START = { bits: 8, giant: false, groups: false }`. `derive`: `list = giant ? GIANT : WEIGHTS`, `out` = `quantizeInGroups(list, bits, 32).values` or `quantizeList(list, bits).values`, `gap = averageGap(list, out)`, `alive` = how many of `out` are not 0.

**Read-outs:** «औसत अंतर: {g8=0.0013}», «चिह्नों की दूरी: 0.005». Label: «काल्पनिक भार».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «4 बिट चुनिए। औसत अंतर 8 बिट से कितने गुना होगा? पहले चुनिए।» chips «2», «18», «100» | `memo.predicted !== undefined && bits === 4 && !giant && !groups` | predicted 18; bits 4 | 18: «कार्य 1 पूर्ण: लगभग {ratio=18} गुना, जैसा आपने चुना था। अब भी वह केवल {g4=0.0229} है।» other: «कार्य 1 पूर्ण: लगभग 18 गुना हुआ। एक ओर 127 चिह्न थे, अब 7 हैं। बिट आधे हुए, चिह्न नहीं।» |
| 2 | «बहुत बड़ा भार चालू कीजिए। 4 बिट पर ही औसत अंतर को फिर 0.03 से नीचे लाइए।» | `giant && bits === 4 && gap < 0.03` | `{bits:4, giant:true, groups:true}` | «कार्य 2 पूर्ण: एक पैमाने पर अंतर {big4=0.1146} था, समूहों में {fix4=0.0286} है। बड़ा भार अब केवल अपने समूह को बिगाड़ता है।» |
| 3 | «समूह बंद कीजिए और 2 बिट चुनिए। 256 में से कितने भार 0 नहीं हुए?» buttons «1», «32», «128» | `giant && !groups && bits === 2 && memo.answer === 1` | `{bits:2, giant:true}`, answer 1 | «कार्य 3 पूर्ण: केवल {left=1} बचा, वही बड़ा भार। शेष सब 0 पर जा गिरे: सीखी हुई बात लुप्त हो गई।» |

Replies in task 3 for the other two: «रेखा पर देखिए: 0 के अतिरिक्त किस चिह्न पर कोई भार है?»
Hints: 1 «पहले चुनिए, फिर 4 दबाइए और दोनों अंतर मिलाइए।» · 2 «हर 32 भारों को अपना पैमाना दीजिए।» · 3 «2 बिट में केवल तीन चिह्न हैं: ऋण, 0 और धन।»

**क्या हुआ**

1. `{bits:4}`; lights the ticks.
   > सबसे बड़ा भार {top=0.644} है। 4 बिट में उससे 0 तक 7 चिह्न बनते हैं, इसलिए दो चिह्नों की दूरी {step4=0.092} है। इसे **स्तर-अंतर** (step) कहते हैं। हर भार पास के चिह्न पर बैठता है। यही **क्वांटीकरण** (quantization) है।
2. the same; lights the longest thin line.
   > किसी भार को आधे स्तर-अंतर से अधिक नहीं खिसकना पड़ता। इसलिए कम बिट का अर्थ है अधिक भूल, पर एक सीमा के भीतर।
3. `{bits:4, giant:true}`; lights the arrow at the edge.
   > एक बहुत बड़ा भार आते ही स्तर-अंतर {bigstep=0.429} हो गया। सब छोटे भार दो-तीन चिह्नों पर सिमट गए।
4. `{bits:4, giant:true, groups:true}`; lights the rows.
   > 32-32 के समूह बनाए और हर समूह को अपना पैमाना दिया। अब यह बिगाड़ एक ही पंक्ति में रुक गया। पैमाने भी सहेजने पड़ते हैं, इसलिए हर भार पर 4 नहीं, {bpw=4.5} बिट लगते हैं।
5. A small table «वास्तविक मॉडल में» (values from the source, held in `sources.js`):

   | फ़ाइल | कितनी बार पहला चुना शब्द वही रहा |
   |---|---|
   | 8 बिट (q8_0) | 97.67% |
   | लगभग 5 बिट (q4_K_M) | 91.90% |
   | लगभग 3 बिट (q2_K) | 71.14% |

   > यह Llama 3 के 8 अरब वाले मॉडल पर llama.cpp की अपनी जाँच है। गिरावट धीरे आती है, फिर एकाएक।
6. The guess. All end with: > लगभग 5 बिट पर 100 में लगभग 92 बार पहला शब्द वही रहता है। 3 बिट पर बिगाड़ दिखने लगता है।
   - mostly: > आपने कहा था अधिकतर वैसे ही रहेंगे, और नाप भी यही कहता है।
   - useless: > आपने कहा था काम का नहीं रहेगा। हर भार थोड़ा ही खिसकता है, और लाखों छोटे अंतर एक-दूसरे को काटते हैं।
   - exact: > आपने कहा था ठीक वही आएँगे। बहुत बार ऐसा होता है, पर सदा नहीं।
   - none: > हर भार थोड़ा खिसकता है। कुल प्रभाव नापकर ही पता चलता है।

Text hidden: discs drop onto fewer and fewer ticks; one giant spreads the ticks apart, rows bring them together again.

### 4. Formula

```
q = \operatorname{round}\!\left(\dfrac{\prm{w}}{s}\right) \qquad \prm{w} \approx q \times s \qquad s = \dfrac{\hi{सबसे बड़ा भार}}{2^{\,b-1} - 1}
```

> **ऐसे पढ़िए:** क्यू बराबर, डब्ल्यू बटा एस का निकटतम पूर्णांक। पढ़ते समय डब्ल्यू लगभग बराबर क्यू गुणा एस।
>
> भार को स्तर-अंतर से भाग दीजिए और पूर्णांक बनाइए। फ़ाइल में केवल q रखा जाता है। हर समूह का एक s भी रखना पड़ता है।

| Symbol | Meaning shown on the page |
|---|---|
| `w` | भार, जैसे 0.30 |
| `round` | निकटतम पूर्णांक |
| `s` | स्तर-अंतर: दो चिह्नों की दूरी |
| `q` | कोड: एक छोटा पूर्णांक |
| `b` | बिट; 4 बिट में q −7 से 7 तक चलता है |

### 5. By hand

**Worked example.**
> भार 0.30 है, समूह का सबसे बड़ा भार 1 है। 4 बिट में रखिए।

1. > स्तर-अंतर: s = 1 ÷ 7 = {s=0.1429}
2. > 0.30 ÷ s = 0.30 × 7 = {r3=2.1}, निकटतम पूर्णांक 2 है।
3. > फ़ाइल में 2 रखा जाता है। पढ़ने पर 2 × 0.1429 = {v3=0.2857} मिलता है।
4. > अंतर: {e3=0.0143}, जो आधे स्तर-अंतर से कम है।

**Practice.**
> भार 0.80 है, सबसे बड़ा भार 1 है, 4 बिट हैं। (क) कोड q कितना है? (ख) पढ़ने पर कौन-सा मान मिलेगा?

(क) right: {p=6}. Mistake 5 → «5.6 के सबसे पास 6 है, 5 नहीं।»
(ख) right: {pv=0.8571} (accept ±0.001: this question brings its own check, because `sameAnswer` would also take 0.9). Mistakes: {pw=0.7143} → «यह कोड 5 का मान है।» · 0.8 → «0.8 फ़ाइल में रखा ही नहीं गया। केवल कोड रखा गया है।» · else → «कोड को 7 से भाग दीजिए।»
Solution: > 0.80 × 7 = {r8=5.6} है, इसलिए q = 6 और मान 6 ÷ 7 = 0.8571 है। अंतर {pe=0.0571} है।

### 6. Where in AI

Station `memory`.
> फ़ोन और लैपटॉप पर चलने वाले मॉडल प्रायः इसी रूप में आते हैं। फ़ाइल के नाम में Q8, Q5 या Q4 लिखा हो, तो वह बिट की गिनती है।

«स्वयं मिलाइए»: > `huggingface.co/docs/hub/gguf` पर ‘Quantization Types’ की तालिका देखिए। Q4_0 में 32 भारों का एक समूह होता है, और हर भार पर 4.5 बिट पड़ते हैं। ऊपर वाली तालिका का स्रोत llama.cpp के `tools/perplexity` की README है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `SrYXAd4nMvQ` | Finetuning LLM- LoRA And QLoRA Techniques- Krish Naik Hindi | Krish Naik Hindi | हिंदी (अंग्रेज़ी शब्दों के साथ) | 26:54 | 1:27 to 5:33 | «देखिए कि भार 32 बिट से 8 या 4 बिट में जाते हैं, और क्या खोता है।» | transcript read |
| main, animated | `qoQJq5UwV1c` | How LLMs survive in low precision \| Quantization Fundamentals | Julia Turc | अंग्रेज़ी | 20:34 | 0:47 to 6:45 | «देखिए कि वास्तविक मान गिने हुए खानों में कैसे गिरते हैं।» | transcript read |
| extra | `3njmCo_gl3k` | LLM Quantization Explained: 16-Bit to 4-Bit | SKILLii | अंग्रेज़ी | 16:46 | 0:32 to 4:04 | «देखिए कि 16 मानों में गोल करने पर हर भार कितना खिसकता है।» | transcript read |
| extra | `gODMJO22D-s` | Quantization Explained: Why Your 70B Model Fits on a Laptop | TechWhistle | अंग्रेज़ी | 8:21 | 2:41 to 5:00 | «देखिए कि एक बड़ा भार बाक़ी सबके खाने बिगाड़ देता है।» | chapter titles |
| extra | `UcwDgsMgTu4` | Quantization vs Pruning vs Distillation: Optimizing NNs for Inference | Efficient NLP | अंग्रेज़ी | 19:46 | 0:38 to 5:59 | «क्वांटीकरण का छोटा परिचय।» | chapter titles |

### 8. Check

**Q1** > 3 बिट में, 0 को मिलाकर, इस ढंग से कितने चिह्न बनते हैं?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=7} | yes | «−3 से 3 तक। 3 बिट से 8 कोड बनते हैं। दोनों ओर बराबर रखने के लिए एक कोड छोड़ दिया जाता है।» |
| «3» | no | «वह बिट की गिनती है, और 2 बिट के चिह्नों की भी।» |
| «15» | no | «इतने चिह्न 4 बिट में बनते हैं।» |

**Q2** > एक समूह में एक भार शेष सब से 20 गुना बड़ा है। क्या होगा?

| Option | Right? | Explanation shown |
|---|---|---|
| «स्तर-अंतर बड़ा होगा और छोटे भार 0 के पास सिमट जाएँगे» | yes | «पैमाना सबसे बड़े भार से बनता है। इसीलिए समूह छोटे रखे जाते हैं।» |
| «केवल वही बड़ा भार बिगड़ेगा» | no | «बड़ा भार तो ठीक बैठता है। भुगतते छोटे भार हैं।» |
| «कुछ नहीं, हर भार अलग रखा जाता है» | no | «कोड अलग हैं, पर पैमाना पूरे समूह का एक है।» |

**Q3** > 16 बिट से 4 बिट करने पर क्या खोता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «हर भार की थोड़ी सूक्ष्मता» | yes | «प्राचल उतने ही रहते हैं। हर एक पास के चिह्न पर बैठ जाता है।» |
| «तीन-चौथाई प्राचल» | no | «कोई प्राचल हटाया नहीं जाता, केवल मोटा किया जाता है।» |
| «तीन-चौथाई शब्द, जो मॉडल जानता था» | no | «शब्दों की सूची वही रहती है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const WEIGHTS = (() => { const r = mulberry32(72); return Array.from({ length: 256 }, () => roundTo(randomNormal(r) * 0.25, 3)); })();
const GIANT = WEIGHTS.map((w, i) => (i === 40 ? 3 : w));
const averageGap = (list, out) => mean(list.map((w, i) => Math.abs(w - out[i])));
const gapWith = (list, bits, groups) => averageGap(list, (groups ? quantizeInGroups(list, bits, 32) : quantizeList(list, bits)).values);
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| top | `Math.max(...WEIGHTS.map(Math.abs))` | same | 0.644 |
| g8 | `gapWith(WEIGHTS, 8, false)` | 0.001263718012 | 0.0013 |
| g4 | `gapWith(WEIGHTS, 4, false)` | 0.0228984375 | 0.0229 |
| g2 | `gapWith(WEIGHTS, 2, false)` | 0.1620625 | 0.1621 |
| ratio | `gapWith(WEIGHTS, 4, false) / gapWith(WEIGHTS, 8, false)` | 18.11989485 | 18 |
| step4 | `quantizeList(WEIGHTS, 4).step` | same | 0.092 |
| big4 | `gapWith(GIANT, 4, false)` | 0.1145658482 | 0.1146 |
| bigstep | `quantizeList(GIANT, 4).step` | 0.4285714286 | 0.429 |
| fix4 | `gapWith(GIANT, 4, true)` | 0.02856082589 | 0.0286 |
| left | `quantizeList(GIANT, 2).values.filter(v => v !== 0).length` | same | 1 |
| codes | `2 * levels(4) + 1` | same | 15 |
| bpw | `bitsPerWeight(32, 4)` | same | 4.5 |
| s | `1 / levels(4)` | 0.1428571429 | 0.1429 |
| r3 | `0.3 * 7` | same | 2.1 |
| v3 | `quantizeOne(0.3, 4).value` | 0.2857142857 | 0.2857 |
| e3 | `0.3 - quantizeOne(0.3, 4).value` | 0.01428571429 | 0.0143 |
| r8 | `0.8 * 7` | same | 5.6 |
| p | `quantizeOne(0.8, 4).code` | same | 6 |
| pv | `quantizeOne(0.8, 4).value` | 0.8571428571 | 0.8571 |
| pe | `quantizeOne(0.8, 4).value - 0.8` | 0.05714285714 | 0.0571 |
| pw | `5 / 7` | 0.7142857143 | 0.7143 |
| q1 | `2 * levels(3) + 1` | same | 7 |

These are true (each is a test):

- `gapWith(GIANT, 4, false) > 0.1 && gapWith(GIANT, 4, true) < 0.03 && gapWith(WEIGHTS, 4, false) < 0.03`
- `WEIGHTS.every((w, i) => Math.abs(w - quantizeList(WEIGHTS, 4).values[i]) <= quantizeList(WEIGHTS, 4).step / 2 + 1e-12)`

Given: seed 72 for the 256 weights (rounded to three decimals; 256, so that they fill eight groups of 32), the giant at place 40, groups of 32, scales of 16 bits. With 2 bits and no giant the gap is {g2=0.1621}. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** क्वांटीकरण हर भार को पास के चिह्न पर बिठाता है: फ़ाइल छोटी होती है, सूक्ष्मता थोड़ी जाती है।
> **अगला पाठ:** 7.3 मॉडल कितनी स्मृति लेगा: स्मृति की गणना

(No Sanskrit line: the Hindi name is made from the English word.)

---

## 7.3 मॉडल कितनी स्मृति लेगा: स्मृति की गणना

- Folder `lessons/7-3-memory/` · Stage 3 · Main road, also on the short road
- Under the title: «स्मृति की गणना · memory calculation · मेमोरी». Time: «लगभग 25 मिनट करने में, 4 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can work out in the head how many GB a model needs and whether it fits a phone or a laptop. Needs 7.2. Reminder card:

> **याद कीजिए: बिट से बाइट कैसे बनाते हैं?**
> 8 से भाग देकर। 16 बिट = 2 बाइट, 8 बिट = 1 बाइट, 4 बिट = आधा बाइट

### 2. Opening question

> एक फ़ोन में 8 GB स्मृति है। एक मॉडल में 7 अरब प्राचल हैं, हर एक 16 बिट में।
> क्या वह फ़ोन की स्मृति में आएगा? पहले अनुमान लगाइए।

Buttons: «हाँ, 7 GB लगेंगे», «नहीं, 14 GB लगेंगे» (right), «नहीं, 112 GB लगेंगे».

### 3. Experiment

**Picture.** View 1, «मॉडल के भार»: an axis from 0 to 16 GB that never changes, with lines at 1, 2, 8 and 16 GB. A box shows the free memory, and a block for the model slides into it or sticks out; the part that sticks out is hatched. Above it the sum in words: «7 अरब × 16 बिट ÷ 8 = 14 GB». View 2, «बातचीत की स्मृति»: for one small model (Llama 3.2, 1 अरब class, 4.5 bits) two blocks side by side: the weights, always the same, and the conversation's memory, which grows with the tokens. Its axis runs from 0 to 2 GB.

**Controls.** View 1: (1) chips «प्राचल»: 1, 2, 3, 4, 7, 13, 70 अरब; (2) chips «बिट»: 32, 16, 8, 4.5, 4; (3) chips «उपलब्ध स्मृति»: 1, 2, 8, 16 GB. View 2: chips «टोकन»: 1,024, 4,096, 8,192, 32,768, 1,31,072. Also the view chips, «पहले जैसा». A block longer than its axis ends in an arrow with its size written.

`START = { view: 'model', size: 7, bits: 16, free: 16, tokens: 1024 }`. `derive`: `need = inGB(size, bits)`, `fits = need <= free`, `chat = chatGB(tokens)`, `weights = bytesForWeights(LLAMA.parameters, 4.5) / GB`.

**Read-outs:** view 1 «चाहिए: {g16=14} GB», «समाता है»; view 2 «भार: {l45=0.70} GB», «बातचीत: 0.03 GB».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «7 अरब प्राचल 4 बिट में कितने GB लेंगे? पहले चुनिए। फिर उपलब्ध स्मृति 8 GB करके बिट 4 कीजिए।» chips «28», «3.5», «1.75» | `memo.predicted !== undefined && size === 7 && bits === 4 && free === 8` | predicted 3.5; those values | 3.5: «कार्य 1 पूर्ण: {g4=3.5} GB, जैसा आपने चुना था। अब वह 8 GB में सहज समाता है।» 28: «कार्य 1 पूर्ण: 3.5 GB लगते हैं। 28 अरब बिट हैं, बाइट बनाने के लिए 8 से भाग दीजिए।» 1.75: «कार्य 1 पूर्ण: 3.5 GB लगते हैं। 4 बिट आधा बाइट है, चौथाई नहीं।» |
| 2 | «उपलब्ध स्मृति 2 GB कीजिए। 4 बिट पर सबसे बड़ा कौन-सा मॉडल समाता है?» | `free === 2 && bits === 4 && size === 4` | `{free:2, bits:4, size:4}` | «कार्य 2 पूर्ण: 4 अरब ठीक {four=2} GB लेता है। पर वास्तविक फ़ाइल में लगभग 4.5 बिट पड़ते हैं। तब {fourr=2.25} GB लगेंगे और वह नहीं समाएगा।» |
| 3 | «‘बातचीत की स्मृति’ चुनिए। सबसे छोटा वह विकल्प खोजिए जिस पर बातचीत भारों से अधिक स्मृति ले।» | `view === 'chat' && tokens === 32768` | `{view:'chat', tokens:32768}` | «कार्य 3 पूर्ण: 32,768 टोकन पर बातचीत {c32=1.07} GB लेती है, भार 0.70 GB लेते हैं। लंबी बातचीत का भी मूल्य है।» |

Hints: 1 «7 अरब × 4 बिट = 28 अरब बिट। अब 8 से भाग दीजिए।» · 2 «आकार बढ़ाते जाइए, जब तक खंड बाहर न निकले। फिर एक पीछे।» · 3 «टोकन की चिप एक-एक करके बढ़ाइए।»

**क्या हुआ**

1. `{size:7, bits:16, free:16}`; lights the sum.
   > 16 बिट 2 बाइट है। 7 अरब × 2 बाइट = 14 अरब बाइट, अर्थात् 14 GB हुए। यहाँ 1 GB = 1 अरब बाइट है, और 7 अरब = 700 करोड़।
2. `{size:7, bits:4, free:8}`; lights the block inside the box.
   > बिट घटे, तो वही मॉडल चौथाई स्मृति में आ गया। प्राचल उतने ही हैं, हर एक छोटा है।
3. `{size:4, bits:4.5, free:2}`; lights the part that sticks out.
   > वास्तविक फ़ाइलों में हर समूह का पैमाना भी रखा जाता है। इसलिए ‘4 बिट’ की फ़ाइल लगभग 4.5 से 5 बिट प्रति भार लेती है। हाथ की गणना में थोड़ा स्थान बचाकर रखिए।
4. view chat; lights the growing block.
   > **टोकन** (token) शब्द या शब्द का टुकड़ा है। मॉडल पहले आए हर टोकन की कुछ संख्याएँ रखता है, जिससे उन्हें फिर न निकालना पड़े। इसे **KV कैश** (KV cache) कहते हैं। इस मॉडल में हर टोकन {tok=32,768} बाइट लेता है। इसका कारण पाठ 8.1 में है।
5. The guess. All end with: > 7 अरब × 16 ÷ 8 = 14 GB चाहिए, और फ़ोन में 8 हैं। 4 बिट पर वह 3.5 GB में आ सकता है।
   - 14: > आपका अनुमान 14 GB था, और गणना भी यही देती है।
   - 7: > आपका अनुमान 7 GB था। वह 8 बिट पर सही होता। 16 बिट में हर संख्या 2 बाइट लेती है।
   - 112: > आपका अनुमान 112 था। वह अरब बिट है। 8 से भाग देने पर GB बनते हैं।
   - none: > प्राचल को बिट से गुणा कीजिए, फिर 8 से भाग दीजिए।

Text hidden: a block sticks out of its box until the bits are cut; a second block grows with every token.
Honesty line: > फ़ोन की पूरी स्मृति मॉडल को नहीं मिलती। फ़ोन का अपना तंत्र और दूसरे ऐप भी उसी में रहते हैं, इसलिए लगभग आधी मानकर चलिए।

### 4. Formula

```
\hi{स्मृति (बाइट)} = \dfrac{\prm{\hi{प्राचल}} \times \hi{बिट}}{8}
```

> **ऐसे पढ़िए:** स्मृति बराबर प्राचल गुणा बिट, बटा आठ।
>
> सब संख्याओं के बिट गिनिए। 8 बिट का 1 बाइट, इसलिए 8 से भाग दीजिए।

| Symbol | Meaning shown on the page |
|---|---|
| प्राचल | सीखी हुई संख्याओं की गिनती, जैसे 7 अरब |
| बिट | हर संख्या के बिट: 32, 16, 8, 4.5 या 4 |
| 8 | 1 बाइट में 8 बिट |

Live: `\dfrac{\val{size}{7} \times \val{bits}{16}}{8} = \out{\val{need}{14}}\ \text{GB}` (अरब प्राचल सीधे GB देते हैं)

### 5. By hand

**Worked example.**
> Llama 3.2 के छोटे मॉडल में {par=1,23,58,14,400} प्राचल हैं। (क) 16 बिट में कितनी स्मृति? (ख) 4.5 बिट में? (ग) 4,096 टोकन की बातचीत में?

1. > (क) 1,23,58,14,400 × 16 ÷ 8 = {bytes=2,47,16,28,800} बाइट, अर्थात् लगभग {l16=2.47} GB
2. > (ख) 1,23,58,14,400 × 4.5 ÷ 8, लगभग 0.70 GB
3. > (ग) 4,096 × 32,768 बाइट, लगभग {c4=0.13} GB
4. > मन में गणना: 1.24 अरब × 2 बाइट, लगभग 2.5 GB है। इतना पर्याप्त है।

**Practice.**
> एक मॉडल में 3 अरब प्राचल हैं। (क) 8 बिट में कितने GB? (ख) 4 बिट में कितने GB?

(क) right: {pa=3}. Mistake {pc=24} → «ये अरब बिट हैं। 8 से भाग देना शेष है।»
(ख) right: {pb=1.5}. Mistake {pd=12} → «ये अरब बिट हैं। 8 से भाग देना शेष है।» · else → «8 बिट में 1 बाइट, 4 बिट में आधा बाइट।»
Solution: > 8 बिट में हर प्राचल 1 बाइट लेता है, इसलिए 3 GB लगते हैं। 4 बिट में आधा, इसलिए 1.5 GB

### 6. Where in AI

Station `memory`.
> मॉडल चलने के लिए काम वाली स्मृति (RAM) में आना चाहिए। वह मेज़ जैसी है: जिस पर काम हो रहा है, वही ऊपर। भंडार (storage) अलमारी है: वहाँ फ़ाइल रखी रहती है, पर वहाँ काम नहीं होता।
> 2 GB की मेज़ पर 4 बिट में {big=400} करोड़ प्राचल आते हैं। 4.5 बिट में लगभग {bigr=356} करोड़ आते हैं, और 1 GB में लगभग {bigh=178} करोड़।
> बातचीत की स्मृति बड़े मॉडल में और बड़ी होती है। Llama 2 के 7 अरब वाले मॉडल में 4,096 टोकन पर {kvg=2.15} GB लगते हैं।

«स्वयं मिलाइए»: > `huggingface.co/bartowski/Qwen2.5-1.5B-Instruct-GGUF` पर फ़ाइलों के आकार देखिए। इस मॉडल में लगभग 154 करोड़ प्राचल हैं। 16 बिट की फ़ाइल लगभग {qwen=3.09} GB होनी चाहिए। Q4_K_M की फ़ाइल 0.99 GB है, अर्थात् लगभग {qbits=5.1} बिट प्रति भार।

Note on the page: > कुछ साधन GB के स्थान पर GiB दिखाते हैं, जो 1,07,37,41,824 बाइट है। इसलिए वही फ़ाइल वहाँ थोड़ी छोटी दिखती है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, animated | `K75j8MkwgJ0` | Optimize Your AI - Quantization Explained | Matt Williams | अंग्रेज़ी | 12:10 | 1:01 to 5:11 | «हिसाब लगाइए: 7 अरब संख्याएँ × 4 बाइट = 28 GB» | transcript read |
| extra | `I96t23gFTXg` | How Much RAM Do You Need to Run a Local LLM? | ML Guy | अंग्रेज़ी | 8:43 | 0:00 to 4:24 | «देखिए: प्राचल × बाइट, और फिर बातचीत की स्मृति।» | chapter titles |
| extra | `80bIUggRJf4` | The KV Cache: Memory Usage in Transformers | Efficient NLP | अंग्रेज़ी | 8:33 | 4:07 to 8:33 | «देखिए कि KV कैश कितनी स्मृति लेता है।» | chapter titles |

The page says above the table: «इस विषय का कोई अच्छा छोटा हिंदी वीडियो हमें नहीं मिला।»

### 8. Check

**Q1** > 13 अरब प्राचल, 4 बिट: कितने GB?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=6.5} | yes | «13 × 4 ÷ 8 = 52 ÷ 8 है।» |
| {q1a=52} | no | «ये अरब बिट हैं। 8 से भाग दीजिए।» |
| «13» | no | «वह 8 बिट पर होता, जब हर प्राचल 1 बाइट लेता।» |

**Q2** > मॉडल की फ़ाइल 5 GB है। लैपटॉप के भंडार में 200 GB रिक्त हैं, पर काम वाली स्मृति 4 GB है। क्या वह ठीक से चलेगा?

| Option | Right? | Explanation shown |
|---|---|---|
| «नहीं, काम वाली स्मृति छोटी है» | yes | «हर शब्द के लिए सब भार पढ़े जाते हैं। वे मेज़ पर न हों, तो काम बहुत धीमा हो जाता है।» |
| «हाँ, भंडार में बहुत स्थान है» | no | «भंडार फ़ाइल रखता है, गणना वहाँ नहीं होती।» |
| «हाँ, 5 और 4 लगभग बराबर हैं» | no | «5 GB पहले ही अधिक है, और बातचीत की स्मृति ऊपर से चाहिए।» |

**Q3** > वही मॉडल, पर बातचीत दुगुनी लंबी हुई। स्मृति में क्या बढ़ेगा?

| Option | Right? | Explanation shown |
|---|---|---|
| «केवल बातचीत वाला भाग» | yes | «भार उतने ही रहते हैं। हर नया टोकन अपनी संख्याएँ जोड़ता है।» |
| «भार और बातचीत दोनों» | no | «भार सीखते समय बनते हैं, बातचीत से नहीं बढ़ते।» |
| «कुछ नहीं» | no | «मॉडल पिछले टोकनों की संख्याएँ याद रखता है, इसलिए स्मृति बढ़ती है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const inGB = (billions, bits) => bytesForWeights(billions * 1e9, bits) / GB;
const LLAMA = { parameters: 1235814400, layers: 16, kvHeads: 8, headSize: 64 };
const chatGB = tokens => kvCacheBytes({ ...LLAMA, tokens }) / GB;
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| g32 | `inGB(7, 32)` | same | 28 |
| kvg | `kvCacheBytes({ layers: 32, kvHeads: 32, headSize: 128, tokens: 4096 }) / GB` | 2.147483648 | 2.15 |
| bigh | `largestModel(1 * GB, 4.5) / 1e7` | 177.7777777 | 178 |
| g16 | `inGB(7, 16)` | same | 14 |
| g8 | `inGB(7, 8)` | same | 7 |
| g4 | `inGB(7, 4)` | same | 3.5 |
| wrongb | `7 * 16` | same | 112 |
| four | `inGB(4, 4)` | same | 2 |
| fourr | `inGB(4, 4.5)` | same | 2.25 |
| threer | `inGB(3, 4.5)` | 1.6875 | 1.69 |
| par | `LLAMA.parameters` | 1235814400 | 1,23,58,14,400 |
| bytes | `bytesForWeights(LLAMA.parameters, 16)` | 2471628800 | 2,47,16,28,800 |
| l16 | `bytesForWeights(LLAMA.parameters, 16) / GB` | 2.4716288 | 2.47 |
| l45 | `bytesForWeights(LLAMA.parameters, 4.5) / GB` | 0.6951456 | 0.70 |
| tok | `kvBytesPerToken(LLAMA)` | 32768 | 32,768 |
| c4 | `chatGB(4096)` | 0.134217728 | 0.13 |
| c32 | `chatGB(32768)` | 1.073741824 | 1.07 |
| pa | `inGB(3, 8)` | same | 3 |
| pb | `inGB(3, 4)` | same | 1.5 |
| pc | `3 * 8` | same | 24 |
| pd | `3 * 4` | same | 12 |
| q1 | `inGB(13, 4)` | same | 6.5 |
| q1a | `13 * 4` | same | 52 |
| big | `largestModel(2 * GB, 4) / 1e7` | same | 400 |
| bigr | `largestModel(2 * GB, 4.5) / 1e7` | 355.5555555 | 356 |
| qwen | `bytesForWeights(1543.7e6, 16) / GB` | 3.0874 | 3.09 |
| qbits | `0.986e9 * 8 / 1543.7e6` | 5.109801127 | 5.1 |

These are true (each is a test):

- `kvCacheBytes({ layers: 32, kvHeads: 32, headSize: 128, tokens: 4096 }) === 2147483648`
- `inGB(4, 4) <= 2 && inGB(7, 4) > 2 && inGB(4, 4.5) > 2 && inGB(3, 4.5) < 2`
- `chatGB(32768) > bytesForWeights(LLAMA.parameters, 4.5) / GB && chatGB(8192) < bytesForWeights(LLAMA.parameters, 4.5) / GB`

Given: the seven sizes, the bits, the free memory, `LLAMA` (16 blocks, 8 key and value heads of 64, 2 bytes each), 1,543.7 million parameters and 0.986 GB for the outside check. At 32 bits 7 अरब needs {g32=28} GB; at 4.5 bits 3 अरब needs {threer=1.69} GB. No task is done at `START`: `free` starts at 16.

### 10. Closing

> **एक पंक्ति में:** प्राचल × बिट ÷ 8 = बाइट, और लंबी बातचीत उसके ऊपर अलग से स्मृति लेती है।
> **शब्द का मूल:** स्मृति = स्मृ (स्मरण करना, मन में रखना) + ति - "जो मन में रखा गया"
> **अगला पाठ:** 8.1 किस शब्द पर कितना ध्यान: अवधान। «सीधा मार्ग» से आए हैं, तो 1.2 से मुख्य मार्ग पर लौटिए।

---

## Page «स्रोत» (`pages/sources/`)

Built in stage 3 and extended by each later stage. Everything on it comes from `assets/js/data/sources.js`; the lesson pages of parts 7 and 8 read the same file for their «स्वयं मिलाइए» lines, so a link is written once.

Opening lines:
> इस साइट की हर संख्या को आप बाहर भी जाँच सकते हैं। यहाँ लिखा है कि किस पृष्ठ को किससे मिलाना है।
> जो संख्याएँ ‘काल्पनिक’ लिखी हैं, वे केवल समझाने के लिए बनाई गई हैं।

**Table 1, «पाठ और उनके स्रोत»** (columns: पाठ, क्या मिलाइए, कहाँ):

| Lesson | What to compare | Where | Stage |
|---|---|---|---|
| 7.1 | 0.1 as float16 and float32 | `float.exposed`, or `h-schmidt.net/FloatConverter`; the standard is IEEE 754 | 3 |
| 7.2 | 32 weights per group, 4.5 bits | `huggingface.co/docs/hub/gguf`, "Quantization Types" | 3 |
| 7.2 | the table of three qualities | `github.com/ggml-org/llama.cpp`, `tools/perplexity/README.md` | 3 |
| 7.3 | file sizes of one small model | `huggingface.co/bartowski/Qwen2.5-1.5B-Instruct-GGUF` | 3 |
| 3.7 | LoRA's two thin tables | arXiv 2106.09685 | 6 |
| 8.1 | the attention formula; the picture | arXiv 1706.03762, section 3.2.1; `poloclub.github.io/transformer-explainer` | 8 |
| 8.2 | a small network that learns | `playground.tensorflow.org` | 9 |
| 8.3 | quality against bits in a real model | `github.com/ggml-org/llama.cpp`, `tools/perplexity/README.md` | 9 |

**Table 2, «वीडियो किसने बनाए»:** made from the videos in the lesson files: the channel, how many videos, a link to the channel. One line above it: > वीडियो YouTube पर अपने बनाने वालों के हैं। यहाँ केवल उनका पता है, प्रति नहीं।

**Table 3, «अक्षर और सूत्र»:** Mukta, Baloo 2 and Kalam (SIL Open Font License 1.1) and KaTeX (MIT), each with a link to the licence text kept in the repository (`assets/fonts/`, `assets/vendor/katex/`).

**«संस्कृत मूल»:** the dictionaries named in `plan/glossary.md`, part H.

Tests: every link starts with `https://`; every lesson of parts 7 and 8 that is built has at least one row; every video in the lesson files is counted once in table 2.
