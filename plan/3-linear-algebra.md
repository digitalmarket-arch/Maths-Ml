# Part 3: रैखिक बीजगणित (linear algebra)

Read `PLAN.md` and `plan/0-shared.md` first: they explain the page, the shared pieces and the marks (`«…»`, `{key=value}`, "done when"). Lesson 2.1 in `plan/2-calculus.md` is the model for shape and care. Words come from `plan/glossary.md`.

What this part is for: AI turns everything into lists of numbers and multiplies them by tables of numbers. This part builds that from one arrow up to a layer of a network and the count of its numbers.

| Lesson | Folder | Road | One idea |
|---|---|---|---|
| 3.1 संख्याओं की सूची, एक तीर: सदिश | `lessons/3-1-vector/` | main | A list of numbers is also an arrow |
| 3.2 जोड़ी-जोड़ी गुणा, फिर सबका योग: अदिश गुणनफल | `lessons/3-2-dot-product/` | main | Multiply pairs, add: one number for likeness |
| 3.3 संख्याओं की तालिका जो तीर घुमाती है: आव्यूह | `lessons/3-3-matrix/` | main | A table that moves every arrow |
| 3.4 दो तालिकाओं का गुणा: आव्यूह गुणन | `lessons/3-4-matrix-multiplication/` | main | Two moves in one table; order matters |
| 3.5 एक परत में कितनी संख्याएँ: प्राचल | `lessons/3-5-layer-and-parameters/` | main | Counting the learned numbers |
| 3.6 जो तीर अपनी दिशा नहीं बदलते: आइगेन सदिश | `lessons/3-6-eigenvectors/` | side | Arrows that keep their direction |
| 3.7 कम संख्याओं में लगभग वही तालिका: निम्न-कोटि सन्निकटन | `lessons/3-7-low-rank/` | side | A big table from a few simple pieces |

Lessons 3.1 to 3.5 are built in stage 5, 3.6 and 3.7 in stage 6. Lesson 3.7 ends with the playlist box *Essence of linear algebra* (`PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab`, `plan/0-shared.md` section 10). In the video tables "title only" means: start it once and see that it fits. In this part a vector is written on one line, (3, 4); its two numbers are its parts (घटक).

---

## 3.1 संख्याओं की सूची, एक तीर: सदिश

- Folder `lessons/3-1-vector/` · Stage 5 · Main road
- Under the title: «सदिश · vector · वेक्टर». Time: «लगभग 25 मिनट करने में, 18 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader sees a list of numbers as an arrow, can find its length, and can add and stretch arrows. Needs 1.1 (points on a grid). Reminder card:

> **याद कीजिए: बिंदु (3, 4) तक कैसे पहुँचते हैं?**
> 0 से 3 दाएँ, फिर 4 ऊपर। और वर्गमूल: 5 × 5 = 25, इसलिए √25 = 5

### 2. Opening question

> आप घर से 3 किलोमीटर पूर्व गए, फिर 4 किलोमीटर उत्तर।
> अब घर से आपकी सीधी दूरी कितनी है? पहले अनुमान लगाइए।

Buttons: «7 किलोमीटर» (the path walked), «5 किलोमीटर» (right), «12 किलोमीटर» (multiplied).

### 3. Experiment

**Picture.** A grid from −5 to 5 both ways. Arrow **v** from 0 (input colour, a ring at the tip). Its two parts as dashed legs: a flat one and a standing one, each with its number. Chips add a second arrow: «2v», «−v», or «v + u» with u = (2, −1) drawn in grey from the tip of v; the result is an output-coloured arrow from 0.

**Controls.** (1) The tip of v (whole steps; arrow keys move it). (2) Chips «केवल v», «2v», «−v», «v + u». (3) «पहले जैसा».

`START = { v: [2, 1], show: 'v' }`. `derive`: `length = norm(v)`, `result` = v, `scale(v, 2)`, `scale(v, −1)` or `add(v, [2, −1])`.

**Read-outs:** «v = (2, 1)», «लंबाई: 2.24», and for a chip «परिणाम: (4, 2)».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «v को (3, 4) पर ले जाइए। उसकी लंबाई कितनी होगी? पहले चुनिए।» chips «7», «5», «12» | `memo.predicted !== undefined && v[0] === 3 && v[1] === 4` | predicted 5; `{v:[3,4]}` | 5: «कार्य 1 पूर्ण: लंबाई {len=5} है, जैसा आपने चुना था।» 7: «कार्य 1 पूर्ण: लंबाई {len=5} है। {addw=7} तो पहले दाएँ, फिर ऊपर चलने का मार्ग है। तीर सीधा जाता है।» 12: «कार्य 1 पूर्ण: लंबाई {len=5} है। {mulw=12} क्षेत्रफल जैसी संख्या है, लंबाई नहीं।» |
| 2 | «लंबाई 5 वाला एक और तीर खोजिए। वह (3, 4) न हो, और किसी अक्ष पर भी न हो।» | `length === 5 && v[0] !== 0 && v[1] !== 0 && !(v[0] === 3 && v[1] === 4)` | `{v:[-4,3]}` | «कार्य 2 पूर्ण: लंबाई वही है, दिशा अलग। सदिश में दोनों बातें होती हैं।» |
| 3 | «‘v + u’ चुनिए। v को ऐसा रखिए कि परिणाम ठीक (0, 3) पर पहुँचे।» | `show === 'sum' && result[0] === 0 && result[1] === 3` | `{v:[-2,4], show:'sum'}` | «कार्य 3 पूर्ण: (−2, 4) + (2, −1) = ({sumx=0}, {sumy=3}) है। घटक अलग-अलग जुड़ते हैं।» |

Hints: 1 «पहले चुनिए, फिर तीर की नोक को 3 दाएँ और 4 ऊपर रखिए।» · 2 «3 और 4 को अदल-बदल कीजिए, या चिह्न बदलिए।» · 3 «u दाएँ 2 और नीचे 1 ले जाता है। उससे उलटा सोचिए।»

**क्या हुआ**

1. `{v:[3,4], show:'v'}`; lights the two legs.
   > (3, 4) दो संख्याओं की सूची है, और यही एक तीर भी है। ऐसी वस्तु को **सदिश** (vector) कहते हैं। 3 और 4 उसके **घटक** (component) हैं।
2. `{v:[3,4], show:'v'}`; draws a square on each leg.
   > लंबाई पाइथागोरस के नियम से: 3 × 3 + 4 × 4 = 25, और √25 = 5 होता है। इसी को तीर की लंबाई कहते हैं।
3. `{v:[3,4], show:'double'}`; lights the longer arrow.
   > संख्या से गुणा करने पर तीर लंबा या छोटा होता है, दिशा वही रहती है: 2v = ({dx=6}, {dy=8}) है, लंबाई {dlen=10} है। ऋण संख्या दिशा उलट देती है।
4. `{v:[-2,4], show:'sum'}`; lights the path.
   > दो सदिश जोड़ने का अर्थ है: पहले एक चलिए, फिर वहीं से दूसरा। इसलिए घटक अलग-अलग जोड़ते हैं।
5. The guess. All end with: > दोनों पैदल दूरियाँ मिलकर 7 किलोमीटर हैं, पर घर से सीधी दूरी √(9 + 16) = 5 किलोमीटर है।
   - 5: > आपका अनुमान 5 किलोमीटर था, और यही सीधी दूरी है।
   - 7: > आपका अनुमान 7 किलोमीटर था। उतना आप चले थे, सीधी दूरी उससे कम है।
   - 12: > आपका अनुमान 12 था। गुणा से क्षेत्रफल मिलता है, दूरी नहीं।
   - none: > सीधा तीर सदा सबसे छोटा मार्ग होता है।

Text hidden: the arrow follows the finger, its legs show the two numbers, and arrows laid end to end give a new arrow.
Honesty line: > यहाँ दो घटक हैं, इसलिए चित्र बन सका। AI के सदिशों में सैकड़ों या हज़ारों घटक होते हैं। उनका चित्र नहीं बनता, गणना वही रहती है।

### 4. Formula

```
|\inp{v}| = \sqrt{\inp{x}^2 + \inp{y}^2}
```

> **ऐसे पढ़िए:** सदिश वी की लंबाई बराबर वर्गमूल, एक्स का वर्ग धन वाई का वर्ग।
>
> दोनों घटकों का वर्ग कीजिए, जोड़िए, फिर वर्गमूल लीजिए।

| Symbol | Meaning shown on the page |
|---|---|
| `v = (x, y)` | सदिश और उसके घटक |
| `\|v\|` | सदिश की लंबाई |
| `√` | वर्गमूल: किस संख्या का वर्ग यह है |

Live: `\sqrt{\val{x}{3}^2 + \val{y}{4}^2} = \out{\val{length}{5}}`

### 5. By hand

**Worked example.**
> v = (3, 4) और u = (1, −2) है। v + u, 2v और v की लंबाई निकालिए।

1. > v + u: (3 + 1, 4 − 2) = ({ax=4}, {ay=2})
2. > 2v: (2 × 3, 2 × 4) = (6, 8)
3. > लंबाई: √(9 + 16) = √25 = 5

**Practice.**
> एक ड्रोन पहले (2, 5) चला, फिर (4, 3), दोनों किलोमीटर में। (क) कुल सदिश क्या है? (ख) आरंभ के स्थान से सीधी दूरी कितनी है?

(क) right: ({px=6}, {py=8}), two fields; mistake (7, 7) → «पहला घटक पहले से जोड़िए, दूसरा दूसरे से।»
(ख) right: {plen=10}. Mistakes: {pa=14} → «घटक सीधे जोड़ दिए। पहले वर्ग, फिर योग, फिर वर्गमूल।» · {pb=100} → «वर्गमूल लेना शेष है।» · else → «6 × 6 + 8 × 8 निकालिए, फिर उसका वर्गमूल।»
Solution: > कुल (2 + 4, 5 + 3) = (6, 8) है। लंबाई √(36 + 64) = √100 = 10 किलोमीटर है।

### 6. Where in AI

Station `vectors`.
> AI के लिए शब्द, चित्र और ग्राहक सब संख्याओं की सूचियाँ हैं। जैसे एक ग्राहक: (12 ऑर्डर, ₹800 औसत बिल, 5 दिन पहले आया, 2 शिकायतें)। ये संख्याएँ काल्पनिक हैं।
> भाषा मॉडल पहले वाक्य को **टोकन** (token), अर्थात् शब्द या उसके टुकड़ों में बाँटता है। हर टोकन का एक लंबा सदिश होता है, जिसे **एम्बेडिंग** (embedding) कहते हैं।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `Djk9ZmGP5xM` | vector algebra class 12\| what is a vector (Hindi ) video 1 | KVS PPL | हिंदी | 9:33 | whole | «सदिश को ऐसी राशि की तरह देखिए जिसमें परिमाण भी है और दिशा भी।» | title only |
| main, animated | `fNk_zzaMoSs` | Vectors \| Chapter 1, Essence of linear algebra | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 9:52 | 0:00 to 8:10 | «देखिए कि तीर सिरे से पूँछ जोड़कर जुड़ते हैं, और संख्याओं की सूची भी एक तीर है।» | transcript read |
| extra | `OPEkYKgCrtg` | Linear Algebra in Hindi \|\| Matrices and Vectors in Machine Learning Mathematics | Unfold AI with Ajay | हिंदी (अंग्रेज़ी शब्दों के साथ) | 10:55 | whole | «देखिए कि मशीन लर्निंग में सदिश और आव्यूह कैसे लिखे जाते हैं।» | title only |
| extra | `OQWwtZupEIc` | What is Vector? Vector Kya Hai in Hindi? Vector Class 12 Maths \| Vector Class 11 Physics (Hindi me) | Toppers Village | हिंदी | 16:40 | whole | «सदिश क्या है, स्कूल के ढंग से।» | title only |

### 8. Check

**Q1** > सदिश (−6, 8) की लंबाई कितनी है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=10} | yes | «√(36 + 64) = √100 है। वर्ग करने पर ऋण चिह्न हट जाता है।» |
| {q1a=2} | no | «घटक सीधे नहीं जोड़ते। पहले वर्ग कीजिए।» |
| {q1b=14} | no | «यह दोनों पैरों पर चलने की दूरी है, सीधी लंबाई नहीं।» |

**Q2** > v को −1 से गुणा करने पर क्या होता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «लंबाई वही, दिशा उलटी» | yes | «हर घटक का चिह्न बदलता है, इसलिए तीर उलटी ओर जाता है।» |
| «तीर छोटा हो जाता है» | no | «छोटा तब होता जब 0 और 1 के बीच की संख्या से गुणा करते।» |
| «तीर लुप्त हो जाता है» | no | «वह 0 से गुणा करने पर होता है।» |

**Q3** > इनमें से सदिश कौन-सा है?

| Option | Right? | Explanation shown |
|---|---|---|
| «एक दुकान की तीन दिन की बिक्री: (40, 55, 32)» | yes | «क्रम में रखी संख्याओं की सूची सदिश है, चाहे उसका चित्र न बने।» |
| «आज का तापमान: 31» | no | «यह एक अकेली संख्या है। ऐसी संख्या को अदिश कहते हैं।» |
| «दुकान का नाम» | no | «नाम स्वयं संख्या नहीं है। उसे सदिश में बदलना पड़ता है, और AI यही करता है।» |

### 9. Known answers for the tests

| Key | Call | Value | Shown as |
|---|---|---|---|
| len | `norm([3, 4])` | same | 5 |
| addw | `3 + 4` | same | 7 |
| mulw | `3 * 4` | same | 12 |
| sumx | `add([-2, 4], [2, -1])[0]` | same | 0 |
| sumy | `add([-2, 4], [2, -1])[1]` | same | 3 |
| dx | `scale([3, 4], 2)[0]` | same | 6 |
| dy | `scale([3, 4], 2)[1]` | same | 8 |
| dlen | `norm(scale([3, 4], 2))` | same | 10 |
| ax | `add([3, 4], [1, -2])[0]` | same | 4 |
| ay | `add([3, 4], [1, -2])[1]` | same | 2 |
| px | `add([2, 5], [4, 3])[0]` | same | 6 |
| py | `add([2, 5], [4, 3])[1]` | same | 8 |
| plen | `norm(add([2, 5], [4, 3]))` | same | 10 |
| pa | `6 + 8` | same | 14 |
| pb | `6 ** 2 + 8 ** 2` | same | 100 |
| q1 | `norm([-6, 8])` | same | 10 |
| q1a | `-6 + 8` | same | 2 |
| q1b | `6 + 8` | same | 14 |

These are true (each is a test):

- `[[4, 3], [-3, 4], [-4, -3], [3, -4]].every(v => norm(v) === 5)`

Given: u = (2, −1), the walk 3 and 4, the example's vectors. The length read-out uses `formatShort(length, 2)`. No task is done at `START`; task 2 is not done at (5, 0).

### 10. Closing

> **एक पंक्ति में:** सदिश क्रम में रखी संख्याओं की सूची है, और उसे तीर की तरह देखा जा सकता है।
> **शब्द का मूल:** सदिश = स (साथ) + दिश् (दिशा) - "जिसकी दिशा हो" (आधुनिक शब्द)
> **अगला पाठ:** 3.2 जोड़ी-जोड़ी गुणा, फिर सबका योग: अदिश गुणनफल

---

## 3.2 जोड़ी-जोड़ी गुणा, फिर सबका योग: अदिश गुणनफल

- Folder `lessons/3-2-dot-product/` · Stage 5 · Main road
- Under the title: «अदिश गुणनफल · dot product · डॉट प्रॉडक्ट». Time: «लगभग 30 मिनट करने में, 18 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can work out a dot product by hand and read it as "how much do two lists point the same way". Needs 3.1. Reminder card:

> **याद कीजिए: सदिश क्या है?**
> क्रम में रखी संख्याओं की सूची, जैसे (3, 4)। उसकी लंबाई √(9 + 16) = 5 है।

### 2. Opening question

> टोकरी में 2 किलो चीनी, 1 किलो दाल और 3 साबुन हैं। दाम: चीनी ₹50, दाल ₹120, साबुन ₹40
> कुल बिल कितना होगा? पहले अनुमान लगाइए।

Buttons: «₹210» (only the prices added), «₹{bill=340}» (right), «₹{billw=1,260}» (6 things × the sum of prices).

### 3. Experiment

**Picture.** View 1, «दो तीर»: a grid from −5 to 5 with arrows **a** and **b** (tips are handles), the angle between them as an arc. Beside it a standing bar for a · b with 0 in the middle, −50 to 50: teal upward, hatched downward. Under the picture the two lists as cards, with thin lines between the matching parts and their products. View 2, «शब्दों का मानचित्र»: ten words as arrows' tips on the grid; two words can be picked; their angle and the likeness bar from −1 to 1.

**Controls.** (1) The tips of a and b (view 1), or tapping two words (view 2). (2) Button «b को उलटिए» (view 1). (3) View chips. Also «पहले जैसा».

`START = { view: 'arrows', a: [4, 2], b: [2, 4], pair: ['चाय', null] }`. `derive`: `dot`, `cos = cosine(a, b)`, `angle`; view 2 the same for the two words of `WORDS`.

**Read-outs:** view 1 «a · b: 16», «कोण: 37°»; view 2 «समानता: –». Label in view 2: «काल्पनिक संख्याएँ: वास्तविक मॉडल में हर शब्द के सैकड़ों घटक होते हैं।»

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «‘b को उलटिए’ दबाने पर a · b का क्या होगा? पहले चुनिए, फिर दबाइए।» chips «वही रहेगा», «चिह्न बदलेगा», «0 हो जाएगा» | `memo.predicted !== undefined && view === 'arrows' && dot < 0` | predicted sign; `{a:[4,2], b:[-2,-4]}` | sign: «कार्य 1 पूर्ण: {d0=16} से {d0n=−16} हुआ, जैसा आपने चुना था।» other: «कार्य 1 पूर्ण: {d0=16} से {d0n=−16} हुआ। उलटी दिशा का अर्थ है ऋण गुणनफल।» |
| 2 | «ऐसा b खोजिए कि a · b ठीक 0 हो जाए, पर कोई तीर 0 लंबाई का न हो।» | `view === 'arrows' && dot === 0 && norm(a) > 0 && norm(b) > 0` | `{a:[4,2], b:[-1,2]}` | «कार्य 2 पूर्ण: गुणनफल {zero=0} है और कोण 90° है। दोनों तीर एक-दूसरे पर **लंब** हैं।» |
| 3 | «‘शब्दों का मानचित्र’ चुनिए। ‘रेल’ के लिए ऐसा शब्द खोजिए जिसकी समानता 0.99 से अधिक हो।» | `view === 'words' && pair.includes('रेल') && cos > 0.99` | `{view:'words', pair:['रेल','बस']}` | «कार्य 3 पूर्ण: मिलते-जुलते शब्दों के तीर लगभग एक ही ओर हैं। ‘रेल’ और ‘चाय’ की समानता केवल {rc=0.52} है।» |

Hints: 1 «पहले चुनिए, फिर बटन दबाइए और दंड देखिए।» · 2 «b को ऐसे घुमाइए कि दोनों तीर कागज़ के कोने जैसे खड़े हों।» · 3 «‘रेल’ के बिंदु के सबसे पास के बिंदु छूकर देखिए।»

**क्या हुआ**

1. `{view:'arrows', a:[4,2], b:[2,4]}`; lights the matching parts.
   > पहला घटक पहले से गुणा: 4 × 2 = 8 है। दूसरा दूसरे से: 2 × 4 = 8 है। योग 16 हुआ। इस एक संख्या को **अदिश गुणनफल** (dot product) कहते हैं।
2. `{view:'arrows', a:[4,2], b:[-1,2]}`; lights the right angle.
   > दोनों तीर एक ओर हों, तो गुणनफल धन और बड़ा होता है। 90° पर वह 0 होता है। उलटी ओर हों, तो ऋण।
3. `{view:'arrows', a:[3,4], b:[4,3]}`; lights the lengths.
   > लंबे तीर गुणनफल को बड़ा कर देते हैं। केवल दिशा देखनी हो, तो दोनों लंबाइयों से भाग दीजिए। इसे **कोसाइन समानता** (cosine similarity) कहते हैं: 1 का अर्थ एक ही दिशा।
4. `{view:'words', pair:['चाय','बैंक']}`; lights the two words.
   > ‘रेल’ और ‘बस’ की समानता {rb=0.998} है, ‘रेल’ और ‘यात्रा’ की {ry=0.992} है। ‘चाय’ और ‘बैंक’ की {cb=−0.67} है। अर्थ की समानता एक संख्या बन गई।
5. The guess. All end with: > 2 × 50 + 1 × 120 + 3 × 40 = 100 + 120 + 120, अर्थात् ₹340 है। बिल भी एक अदिश गुणनफल है।
   - 340: > आपका अनुमान ₹340 था, और बिल भी यही है।
   - 210: > आपका अनुमान ₹210 था। वे केवल एक-एक वस्तु के दाम हैं, मात्रा छूट गई।
   - 1,260: > आपका अनुमान ₹1,260 था। हर मात्रा अपने दाम से गुणा होती है, सबके दाम से नहीं।
   - none: > हर मात्रा को अपने दाम से गुणा कीजिए, फिर जोड़िए।

Text hidden: two arrows close together give a tall bar, a right angle gives none, opposite arrows push it below zero.

### 4. Formula

```
\inp{a} \cdot \inp{b} = \inp{a_1}\inp{b_1} + \inp{a_2}\inp{b_2} \qquad \cos\theta = \dfrac{\inp{a} \cdot \inp{b}}{|\inp{a}|\,|\inp{b}|}
```

> **ऐसे पढ़िए:** ए डॉट बी बराबर ए एक बी एक, धन ए दो बी दो। कॉस थीटा बराबर: ऊपर ए डॉट बी, नीचे ए की लंबाई गुणा बी की लंबाई।
>
> जोड़ियों को गुणा कीजिए और जोड़िए। केवल दिशा चाहिए, तो दोनों लंबाइयों से भाग दीजिए।

| Symbol | Meaning shown on the page |
|---|---|
| `a · b` | अदिश गुणनफल: एक अकेली संख्या |
| `a₁`, `b₁` | पहले घटक |
| `θ` | थीटा: दोनों तीरों के बीच का कोण |
| `cos θ` | कोसाइन समानता: −1 से 1 तक |

Live: `\val{a1}{4} \times \val{b1}{2} + \val{a2}{2} \times \val{b2}{4} = \out{\val{dot}{16}}`

### 5. By hand

**Worked example.**
> a = (3, 4) और b = (4, 3) है। a · b और कोसाइन समानता निकालिए।

1. > जोड़ियाँ: 3 × 4 = {m1=12} और 4 × 3 = {m2=12}
2. > योग: 12 + 12 = {dt=24}
3. > लंबाइयाँ: दोनों की √25 = 5
4. > समानता: 24 ÷ (5 × 5) = {cs=0.96}, जो 1 के पास है। कोण लगभग {ang=16}° है।

**Practice.** `PRACTICE.make(seed)` gives two lists of three whole numbers from −3 to 5. The first is always:
> a = (2, −1, 3) और b = (4, 5, 1) है। a · b कितना है?

Right: {p=6}. Mistakes: {pa=16} → «ऋण चिह्न छूट गया: (−1) × 5 = −5 होता है।» · {pb=40} → «पहले जोड़ियाँ गुणा कीजिए, योग अंत में।» · else → «तीन गुणनफल निकालिए: 2 × 4, फिर (−1) × 5, फिर 3 × 1»
Solution: > 8 − 5 + 3 = 6 है।

### 6. Where in AI

Station `attention`.
> खोज और सुझाव इसी से चलते हैं: आपके प्रश्न का सदिश लीजिए और सबसे अधिक समानता वाले लेख दिखाइए।
> भाषा मॉडल का हर न्यूरॉन और उसका अवधान (पाठ 8.1) भी अदिश गुणनफल है: इनपुट की सूची × भारों की सूची।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `ZdIuRuihv6U` | Dot product of vectors in 3D [Hindi] \| Vector Algebra \| Class 12 \| Mathematics \| Khan Academy | Khan Academy India - Hindi medium | हिंदी | 12:59 | whole | «मिलते घटकों को गुणा करके जोड़िए, फिर देखिए कि कोण से उत्तर कैसे बदलता है।» | title only |
| main, animated | `e9U0QAFbfLI` | Cosine Similarity, Clearly Explained!!! | StatQuest with Josh Starmer | अंग्रेज़ी | 10:14 | 1:32 to 6:15 | «दो वाक्यांशों के बीच का कोण देखिए: कोण छोटा, तो कोसाइन 1 के पास।» | chapter titles |
| extra | `LyGKycYT2v0` | Dot products and duality \| Chapter 9, Essence of linear algebra | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 14:12 | 0:16 to 4:43 | «अदिश गुणनफल को एक तीर की दूसरे पर छाया की तरह देखिए।» | transcript read |
| extra | `TT8ManlahgE` | Linear Algebra - Machine learning Mathematics in Hindi \|\| Angle Between points & Unit Vector | Unfold AI with Ajay | हिंदी (अंग्रेज़ी शब्दों के साथ) | 9:52 | whole | «दो बिंदुओं के बीच का कोण निकलते देखिए।» | title only |

### 8. Check

**Q1** > (1, 0, 2) · (3, 5, 4) कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=11} | yes | «1 × 3 + 0 × 5 + 2 × 4 = 3 + 0 + 8 है।» |
| {q1a=16} | no | «0 × 5 तो 0 है, 5 नहीं।» |
| {q1b=36} | no | «पहले दोनों सूचियाँ जोड़ दी गईं। जोड़ियाँ गुणा करके जोड़िए।» |

**Q2** > दो सदिशों का अदिश गुणनफल 0 है, और दोनों की लंबाई 0 नहीं है। इसका अर्थ क्या है?

| Option | Right? | Explanation shown |
|---|---|---|
| «दोनों के बीच 90° का कोण है» | yes | «एक की दिशा में दूसरे का कोई भाग नहीं है।» |
| «दोनों बराबर हैं» | no | «बराबर सदिशों का गुणनफल लंबाई का वर्ग होता है, जो धन है।» |
| «दोनों उलटी दिशा में हैं» | no | «तब गुणनफल ऋण होता।» |

**Q3** > b की लंबाई दुगुनी कर दें, दिशा वही रहे, तो क्या होगा?

| Option | Right? | Explanation shown |
|---|---|---|
| «a · b दुगुना होगा, कोसाइन समानता वही रहेगी» | yes | «समानता में लंबाई से भाग दिया जाता है, इसलिए केवल दिशा बचती है।» |
| «दोनों दुगुने होंगे» | no | «समानता 1 से ऊपर जा ही नहीं सकती।» |
| «दोनों वही रहेंगे» | no | «गुणनफल में b का हर घटक आता है, इसलिए वह दुगुना होता है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const WORDS = { 'चाय': [4, 1], 'कॉफ़ी': [4.2, 1.4], 'दूध': [3.6, 0.6], 'रोटी': [3, 1.8], 'बस': [1, 4], 'रेल': [1.3, 4.2], 'यात्रा': [0.6, 3.4], 'टिकट': [2, 3.6], 'बैंक': [-3, 2], 'ऋण': [-3.6, 1.6] };
const near = w => Object.keys(WORDS).filter(k => k !== w).sort((p, q) => cosine(WORDS[w], WORDS[q]) - cosine(WORDS[w], WORDS[p]));
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| bill | `dot([2, 1, 3], [50, 120, 40])` | same | 340 |
| billw | `sum([2, 1, 3]) * sum([50, 120, 40])` | 1260 | 1,260 |
| bills | `sum([50, 120, 40])` | same | 210 |
| d0 | `dot([4, 2], [2, 4])` | same | 16 |
| d0n | `dot([4, 2], [-2, -4])` | same | −16 |
| zero | `dot([4, 2], [-1, 2])` | same | 0 |
| rb | `cosine(WORDS['रेल'], WORDS['बस'])` | 0.9984772801 | 0.998 |
| ry | `cosine(WORDS['रेल'], WORDS['यात्रा'])` | 0.9921353345 | 0.992 |
| rc | `cosine(WORDS['रेल'], WORDS['चाय'])` | 0.5185462118 | 0.52 |
| cb | `cosine(WORDS['चाय'], WORDS['बैंक'])` | −0.672672794 | −0.67 |
| m1 | `3 * 4` | same | 12 |
| m2 | `4 * 3` | same | 12 |
| dt | `dot([3, 4], [4, 3])` | same | 24 |
| cs | `cosine([3, 4], [4, 3])` | same | 0.96 |
| ang | `angleDegrees([3, 4], [4, 3])` | 16.26020471 | 16 |
| p | `dot([2, -1, 3], [4, 5, 1])` | same | 6 |
| pa | `8 + 5 + 3` | same | 16 |
| pb | `sum([2, -1, 3]) * sum([4, 5, 1])` | same | 40 |
| q1 | `dot([1, 0, 2], [3, 5, 4])` | same | 11 |
| q1a | `3 + 5 + 8` | same | 16 |
| q1b | `3 * 12` | same | 36 |

These are true (each is a test):

- `near('रेल')[0] === 'बस' && near('चाय').slice(0, 2).sort().join() === ['कॉफ़ी', 'दूध'].sort().join() && near('बैंक')[0] === 'ऋण'`
- `Object.keys(WORDS).filter(k => k !== 'रेल' && cosine(WORDS['रेल'], WORDS[k]) > 0.99).sort().join() === ['बस', 'यात्रा'].sort().join()`
- `Math.abs(cosine([3, 4], [8, 6]) - cosine([3, 4], [4, 3])) < 1e-12`

Given: the basket, the start arrows, `WORDS`. Both ‘बस’ and ‘यात्रा’ complete task 3. The angle read-out is `Math.round(angleDegrees(a, b))`; for a zero vector it shows «–». No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** अदिश गुणनफल जोड़ियों को गुणा करके जोड़ता है और बताता है कि दो सदिश कितने एक ओर हैं।
> **शब्द का मूल:** अदिश = अ (नहीं) + दिश् (दिशा) - "जिसकी दिशा न हो" (आधुनिक शब्द)
> **अगला पाठ:** 3.3 संख्याओं की तालिका जो तीर घुमाती है: आव्यूह

---

## 3.3 संख्याओं की तालिका जो तीर घुमाती है: आव्यूह

- Folder `lessons/3-3-matrix/` · Stage 5 · Main road
- Under the title: «आव्यूह · matrix · मैट्रिक्स». Time: «लगभग 30 मिनट करने में, 11 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can multiply a matrix by a vector by hand and sees a matrix as one move applied to every arrow. Needs 3.2. Reminder card:

> **याद कीजिए: (1, 2) · (5, 6) कैसे निकालते हैं?**
> जोड़ियाँ गुणा, फिर योग: 1 × 5 + 2 × 6 = 17

### 2. Opening question

> एक मशीन तीर (1, 0) को (2, 0) पर, और (0, 1) को (0, 3) पर भेजती है। सब तीरों पर एक ही नियम लगता है।
> तीर (1, 1) कहाँ जाएगा? पहले अनुमान लगाइए।

Buttons: «(1, 1) पर ही», «(2, 3) पर» (right), «(5, 5) पर» (2 + 3 in both).

### 3. Experiment

**Picture.** A grid from −5 to 5, pale; over it a second grid that moves with the matrix. A letter «F» made of small squares sits on it (its shape shows turning and mirroring). Two thick arrows with handles at the tips: where (1, 0) lands (parameter colour, solid) and where (0, 1) lands (parameter colour, striped). Beside the picture the 2 × 2 table; its first column always equals the first arrow, its second column the second arrow: a thin line joins them. A free vector x (input) and its image (output) as thin arrows.

**Controls.** (1) The two parameter handles, whole steps from −3 to 3. (2) The tip of x. (3) Chips «घुमाना», «खिंचाव», «तिरछा करना», «चपटा करना» that move the two handles, with a smooth change. Also «पहले जैसा».

`START = { p: [1, 0], q: [0, 1], x: [2, 1] }`. `derive`: `M = [[p[0], q[0]], [p[1], q[1]]]`, `image = matVec(M, x)`, `area = det2(M)`.

**Read-outs:** the table, «x = (2, 1)», «Mx = (2, 1)».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «पहला स्तंभ (0, 1) और दूसरा (−1, 0) कीजिए। F के साथ क्या होगा? पहले चुनिए।» chips «चौथाई चक्कर घूमेगा», «दुगुना होगा», «चपटा होगा» | `memo.predicted !== undefined && p.join() === '0,1' && q.join() === '-1,0'` | predicted turn; `{p:[0,1], q:[-1,0]}` | turn: «कार्य 1 पूर्ण: पूरा चित्र चौथाई चक्कर घूम गया, जैसा आपने चुना था।» other: «कार्य 1 पूर्ण: पूरा चित्र चौथाई चक्कर घूमा। (2, 1) पहुँचा ({t1=−1}, {t2=2}) पर, लंबाई वही रही।» |
| 2 | «F को दर्पण जैसा उलटिए: दायाँ बायाँ हो जाए, पर ऊँचाई और चौड़ाई वही रहे।» | `p.join() === '-1,0' && q.join() === '0,1'` | `{p:[-1,0], q:[0,1]}` | «कार्य 2 पूर्ण: केवल पहले तीर की दिशा उलटी। इसे **दर्पण प्रतिबिंब** (reflection) कहते हैं।» |
| 3 | «पूरे चित्र को एक ही रेखा पर चपटा कर दीजिए। दोनों तीर 0 लंबाई के न हों।» | `det2(M) === 0 && norm(p) > 0 && norm(q) > 0` | `{p:[2,1], q:[2,1]}` | «कार्य 3 पूर्ण: दोनों तीर एक ही रेखा पर हैं, इसलिए सारा चित्र उसी पर आ गिरा। अब उलटकर मूल चित्र नहीं बन सकता: जानकारी खो गई।» |

Hints: 1 «पहले चुनिए। फिर ठोस तीर को सीधा ऊपर और धारीदार तीर को बाईं ओर लाइए।» · 2 «केवल पहला तीर उलटी दिशा में ले जाइए।» · 3 «दोनों तीरों को एक ही दिशा में रखिए।»

**क्या हुआ**

1. `{p:[2,0], q:[0,3], x:[1,1]}`; lights the two arrows.
   > संख्याओं की यह आयताकार तालिका **आव्यूह** (matrix) है। उसका पहला **स्तंभ** (column) बताता है कि (1, 0) कहाँ पहुँचा, और दूसरा स्तंभ कि (0, 1) कहाँ।
2. `{p:[1,3], q:[2,4], x:[1,1]}`; lights x and its image.
   > किसी भी तीर को इन दो तीरों से बनाया जाता है: x = (1, 1) का अर्थ है एक बार पहला, एक बार दूसरा। इसलिए परिणाम स्तंभों का योग है।
3. `{p:[1,3], q:[2,4], x:[1,1]}`; lights one row and x.
   > हाथ से करने का ढंग: हर **पंक्ति** (row) और x का अदिश गुणनफल लीजिए। पंक्तियाँ दो हैं, इसलिए उत्तर में भी दो संख्याएँ हैं।
4. `{p:[2,1], q:[2,1], x:[2,1]}`; lights the flat line.
   > घुमाना, खींचकर बड़ा करना, उलटना और चपटा करना: सब एक ही काम के रूप हैं। इस काम को **रूपांतरण** (transformation) कहते हैं।
5. The guess. All end with: > (1, 1) एक बार पहला तीर और एक बार दूसरा तीर है: (2, 0) + (0, 3) = ({g1=2}, {g2=3}) होता है।
   - (2, 3): > आपका अनुमान (2, 3) था, और मशीन भी वहीं ले गई।
   - (1, 1): > आपने कहा था वहीं रहेगा। पर जिन दो तीरों से वह बना है, वे दोनों बदल गए।
   - (5, 5): > आपका अनुमान (5, 5) था। 2 केवल पहले घटक पर लगता है और 3 केवल दूसरे पर।
   - none: > दो तीरों का पता हो, तो हर तीर का पता चल जाता है।

Text hidden: two arrows are pulled and the whole grid, the letter and every other arrow follow.

### 4. Formula

```
\begin{pmatrix} \prm{a} & \prm{b} \\ \prm{c} & \prm{d} \end{pmatrix} \begin{pmatrix} \inp{x} \\ \inp{y} \end{pmatrix} = \begin{pmatrix} \prm{a}\inp{x} + \prm{b}\inp{y} \\ \prm{c}\inp{x} + \prm{d}\inp{y} \end{pmatrix}
```

> **ऐसे पढ़िए:** आव्यूह गुणा सदिश: पहली पंक्ति से ए एक्स धन बी वाई, दूसरी पंक्ति से सी एक्स धन डी वाई।
>
> हर पंक्ति का सदिश से अदिश गुणनफल लीजिए। जितनी पंक्तियाँ, उत्तर में उतनी संख्याएँ।

| Symbol | Meaning shown on the page |
|---|---|
| `a b` (पहली पंक्ति) | उत्तर की पहली संख्या बनाने वाले भार |
| `c d` (दूसरी पंक्ति) | उत्तर की दूसरी संख्या बनाने वाले भार |
| `(x, y)` | वह सदिश जिस पर आव्यूह लगता है |

### 5. By hand

**Worked example.**
> आव्यूह की पंक्तियाँ (1, 2) और (3, 4) हैं। उसे सदिश (5, 6) से गुणा कीजिए।

1. > पहली पंक्ति: 1 × 5 + 2 × 6 = 5 + 12 = {r1=17}
2. > दूसरी पंक्ति: 3 × 5 + 4 × 6 = 15 + 24 = {r2=39}
3. > उत्तर: (17, 39)
4. > जाँच स्तंभों से: 5 बार (1, 3) और 6 बार (2, 4), अर्थात् (5 + 12, 15 + 24)। वही उत्तर।

**Practice.** `PRACTICE.make(seed)` gives a 2 × 2 table with entries 0 to 5 and a vector with entries 1 to 6. The first is always (2 × 3):
> दो दुकानों के दाम, क्रम से चीनी, दाल, साबुन: पहली (50, 120, 40), दूसरी (52, 110, 44)। टोकरी (2, 1, 3) है। दोनों दुकानों के बिल निकालिए।

Two fields. Right: {s1=340} and {s2=346}. Mistakes for the second: {sx=206} → «आपने दाम जोड़े। हर दाम को मात्रा से गुणा भी कीजिए।» · else → «दूसरी पंक्ति लीजिए: 52 × 2 + 110 × 1 + 44 × 3»
Solution: > पहली: 100 + 120 + 120 = ₹340 है। दूसरी: 104 + 110 + 132 = ₹346 है। पहली दुकान ₹{diff=6} सस्ती है।

### 6. Where in AI

Station `network`.
> न्यूरल नेटवर्क की एक **परत** यही करती है: इनपुट सदिश को भारों के आव्यूह से गुणा, फिर बायस का योग, फिर एक मोड़ (ReLU)।
> मॉडल की जिन अरबों संख्याओं की बात होती है, वे लगभग सब ऐसे ही आव्यूहों में रखी हैं।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, animated | `kYB8IZa5AuE` | Linear transformations and matrices \| Chapter 3, Essence of linear algebra | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 10:59 | whole | «देखिए कि दोनों इकाई तीर कहाँ पहुँचते हैं, पूरी जाली उन्हीं के पीछे चलती है।» | transcript read |

No Hindi main video fits this picture; the page says: «इस चित्र को दिखाने वाला अच्छा हिंदी वीडियो हमें नहीं मिला। इस वीडियो में हिंदी आवाज़ चुनी जा सकती है।»

### 8. Check

**Q1** > पंक्तियाँ (2, 1) और (0, 3) वाला आव्यूह सदिश (4, 1) को कहाँ भेजता है?

| Option | Right? | Explanation shown |
|---|---|---|
| ({q1a=9}, {q1b=3}) | yes | «2 × 4 + 1 × 1 = 9 और 0 × 4 + 3 × 1 = 3 है।» |
| ({q1c=8}, 3) | no | «पहली पंक्ति में 1 × 1 जोड़ना छूट गया।» |
| (8, {q1d=7}) | no | «यह स्तंभ को सदिश से गुणा करने पर आया। पंक्ति लीजिए।» |

**Q2** > आव्यूह का पहला स्तंभ क्या बताता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «तीर (1, 0) कहाँ पहुँचता है» | yes | «x = 1 और y = 0 रखिए: दूसरा स्तंभ हट जाता है, पहला बच जाता है।» |
| «उत्तर की पहली संख्या» | no | «वह पहली पंक्ति से बनती है।» |
| «चित्र कितना घूमा» | no | «घुमाव दोनों स्तंभों को साथ देखने पर पता चलता है।» |

**Q3** > आव्यूह में 3 पंक्तियाँ और 5 स्तंभ हैं। वह कितने लंबे सदिश से गुणा होगा, और उत्तर कितना लंबा होगा?

| Option | Right? | Explanation shown |
|---|---|---|
| «5 से, और उत्तर 3 का» | yes | «हर पंक्ति में 5 संख्याएँ हैं, इसलिए सदिश भी 5 का चाहिए। पंक्तियाँ 3 हैं, इसलिए उत्तर 3 का है।» |
| «3 से, और उत्तर 5 का» | no | «उलटा हो गया। पंक्ति की लंबाई सदिश की लंबाई से मिलनी चाहिए।» |
| «15 से, और उत्तर 1 का» | no | «15 कुल संख्याएँ हैं। हर पंक्ति अलग से गुणा होती है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const A = [[1, 2], [3, 4]], SHOPS = [[50, 120, 40], [52, 110, 44]], BASKET = [2, 1, 3];
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| g1 | `matVec([[2, 0], [0, 3]], [1, 1])[0]` | same | 2 |
| g2 | `matVec([[2, 0], [0, 3]], [1, 1])[1]` | same | 3 |
| t1 | `matVec([[0, -1], [1, 0]], [2, 1])[0]` | same | −1 |
| t2 | `matVec([[0, -1], [1, 0]], [2, 1])[1]` | same | 2 |
| r1 | `matVec(A, [5, 6])[0]` | same | 17 |
| r2 | `matVec(A, [5, 6])[1]` | same | 39 |
| wa | `1 * 5 + 3 * 6` | same | 23 |
| wb | `2 * 5 + 4 * 6` | same | 34 |
| s1 | `matVec(SHOPS, BASKET)[0]` | same | 340 |
| s2 | `matVec(SHOPS, BASKET)[1]` | same | 346 |
| sx | `52 + 110 + 44` | same | 206 |
| diff | `matVec(SHOPS, BASKET)[1] - matVec(SHOPS, BASKET)[0]` | same | 6 |
| q1a | `matVec([[2, 1], [0, 3]], [4, 1])[0]` | same | 9 |
| q1b | `matVec([[2, 1], [0, 3]], [4, 1])[1]` | same | 3 |
| q1c | `2 * 4` | same | 8 |
| q1d | `1 * 4 + 3 * 1` | same | 7 |

These are true (each is a test):

- `add(scale([1, 3], 5), scale([2, 4], 6)).join() === matVec(A, [5, 6]).join()`
- `det2([[2, 1], [2, 1]]) === 0 && det2([[-1, 0], [0, 1]]) === -1`

Given: the start handles, the two shops, the basket. Reading the table by columns by mistake would give ({wa=23}, {wb=34}) in the worked example: the page never shows it, the test makes sure `matVec` does not. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** आव्यूह संख्याओं की तालिका है जो हर सदिश को एक ही नियम से दूसरे सदिश में बदलती है।
> **शब्द का मूल:** आव्यूह = आ + व्यूह (क्रम से जमावट) - "पंक्तियों में सजी संख्याएँ" (आधुनिक शब्द)
> **अगला पाठ:** 3.4 दो तालिकाओं का गुणा: आव्यूह गुणन

---

## 3.4 दो तालिकाओं का गुणा: आव्यूह गुणन

- Folder `lessons/3-4-matrix-multiplication/` · Stage 5 · Main road
- Under the title: «आव्यूह गुणन · matrix multiplication · मैट्रिक्स मल्टिप्लिकेशन». Time: «लगभग 25 मिनट करने में, 13 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can multiply two small matrices, knows that the order matters, and can tell from the shapes whether a product exists. Needs 3.3. Reminder card:

> **याद कीजिए: आव्यूह को सदिश से कैसे गुणा करते हैं?**
> हर पंक्ति और सदिश का अदिश गुणनफल। पंक्तियाँ (1, 2) और (3, 4), सदिश (5, 7): उत्तर (19, 43) है।

### 2. Opening question

> एक चित्र को पहले चौथाई चक्कर घुमाया, फिर दर्पण जैसा उलटा। अब क्रम बदल दीजिए: पहले उलटा, फिर घुमाया।
> क्या चित्र उसी रूप में पहुँचेगा? पहले अनुमान लगाइए।

Buttons: «हाँ, उसी रूप में», «नहीं, अलग रूप में» (right), «दोनों बार मूल चित्र मिलेगा».

### 3. Experiment

**Picture.** View 1, «तालिकाएँ»: table A on the left, B above and to the right, their product C at the corner, so that each cell of C sits where a row of A meets a column of B. Tapping a cell lights that row and column, and the products walk in one by one. View 2, «दो चालें»: the letter F twice, side by side: «पहले घुमाना, फिर उलटना» and «पहले उलटना, फिर घुमाना», each in two steps. View 3, «आकार»: two empty rectangles with their rows and columns; when the inner numbers match they click together and the outer numbers give the result.

**Controls.** (1) Tapping a cell of C (view 1), or two − / + pairs for B's rows and columns, 1 to 5 (view 3; A stays 2 × 3). (2) Button «क्रम बदलिए» (views 1 and 2). (3) View chips. Also «पहले जैसा».

`START = { view: 'tables', order: 'AB', cell: null, opened: [], bRows: 2, bCols: 2 }`. `derive`: `C = order === 'AB' ? matMul(A, B) : matMul(B, A)`, `fits = 3 === bRows`, `outShape = fits ? [2, bCols] : null`.

**Read-outs:** view 1 «यह खाना: –»; view 3 «A: 2 × 3», «B: 2 × 2», «गुणन: नहीं हो सकता».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «C की पहली पंक्ति, दूसरे स्तंभ में क्या आएगा? पहले चुनिए, फिर वह खाना छुइए।» chips «12», «22», «23» | `memo.predicted !== undefined && view === 'tables' && order === 'AB' && cell === '0,1'` | predicted 22; cell '0,1' | 22: «कार्य 1 पूर्ण: 1 × 6 + 2 × 8 = {c12=22} है, जैसा आपने चुना था।» 12: «कार्य 1 पूर्ण: वहाँ {c12=22} है। एक जैसे स्थान की संख्याएँ गुणा नहीं करते, पूरी पंक्ति और पूरा स्तंभ लेते हैं।» 23: «कार्य 1 पूर्ण: वहाँ {c12=22} है। {rowrow=23} पंक्ति को पंक्ति से गुणा करने पर आता है। B में स्तंभ लीजिए।» |
| 2 | «‘क्रम बदलिए’ दबाइए। चार में से कितने खाने पहले जैसे रहे?» buttons «0», «1», «4» | `view === 'tables' && order === 'BA' && memo.answer === 0` | order BA, answer 0 | «कार्य 2 पूर्ण: एक भी नहीं। संख्याओं में 3 × 4 = 4 × 3 है, पर आव्यूहों में क्रम बदलने से उत्तर बदलता है।» |
| 3 | «‘आकार’ चुनिए। A का आकार 2 × 3 है। B का आकार ऐसा कीजिए कि गुणन हो सके और उत्तर 2 × 4 आए।» | `view === 'shapes' && fits && outShape[1] === 4` | `{view:'shapes', bRows:3, bCols:4}` | «कार्य 3 पूर्ण: 2 × 3 और 3 × 4 में बीच के दोनों 3 मिले। बाहर के 2 और 4 उत्तर का आकार हैं।» |

Replies in task 2: 1 or 4 → «दोनों तालिकाएँ खाना-खाना मिलाकर देखिए।»
Hints: 1 «A की पहली पंक्ति (1, 2) है और B का दूसरा स्तंभ (6, 8)» · 2 «क्रम बदलने से पहले चारों संख्याएँ लिख लीजिए।» · 3 «B की पंक्तियाँ A के स्तंभों जितनी चाहिए।»

**क्या हुआ**

1. view tables, cell 0,0; lights a row and a column.
   > C का हर खाना एक अदिश गुणनफल है: A की पंक्ति और B का स्तंभ। पहला खाना: 1 × 5 + 2 × 7 = {c11=19} है।
2. view tables, the first column of B lit.
   > B का हर स्तंभ एक सदिश है। A उन सब सदिशों पर एक साथ लगता है। इसलिए **आव्यूह गुणन** (matrix multiplication) बहुत-से ‘आव्यूह × सदिश’ का एक साथ किया काम है।
3. view moves.
   > दो आव्यूह दो चालें हैं। उनका गुणनफल एक ऐसा आव्यूह है जो दोनों चालें एक बार में कर देता है। दाईं ओर वाला पहले लगता है।
4. view shapes, 2 × 3 with 3 × 4.
   > पंक्ति और स्तंभ की लंबाई बराबर न हो, तो जोड़ियाँ ही नहीं बनतीं। इसलिए बीच की दो संख्याएँ मिलनी चाहिए।
5. The guess. All end with: > घुमाकर उलटने और उलटकर घुमाने से F दो अलग रूपों में पहुँचता है। इसलिए क्रम सदा लिखना पड़ता है।
   - different: > आपने कहा था अलग रूप में, और चित्र भी यही दिखाता है।
   - same: > आपने कहा था उसी रूप में। कुछ जोड़ियों में ऐसा होता है, जैसे दो बार घुमाने में। यहाँ नहीं।
   - original: > आपने कहा था मूल चित्र मिलेगा। वह तब होता जब दूसरी चाल पहली को ठीक उलट देती।
   - none: > दोनों चित्रों को अंत में साथ रखकर देखिए।

Text hidden: a row and a column meet in one cell; two letters end up in different positions.

### 4. Formula

```
C_{ij} = \sum_{k} \prm{A_{ik}}\, \inp{B_{kj}} \qquad (m \times n)(n \times p) \to (m \times p)
```

> **ऐसे पढ़िए:** सी आई जे बराबर सिग्मा के, ए आई के गुणा बी के जे।
>
> C का खाना पंक्ति i और स्तंभ j में है। उसके लिए A की पंक्ति i और B के स्तंभ j का अदिश गुणनफल लीजिए।

| Symbol | Meaning shown on the page |
|---|---|
| `Cᵢⱼ` | पंक्ति i, स्तंभ j का खाना |
| `Σ` | k को चलाकर सब गुणनफल जोड़िए |
| `m × n` | आकार: m पंक्तियाँ, n स्तंभ |

### 5. By hand

**Worked example.**
> A की पंक्तियाँ (1, 2), (3, 4) और B की पंक्तियाँ (5, 6), (7, 8) हैं। AB निकालिए।

1. > B के स्तंभ पढ़िए: पहला (5, 7), दूसरा (6, 8)
2. > पहली पंक्ति: 1 × 5 + 2 × 7 = 19 और 1 × 6 + 2 × 8 = 22
3. > दूसरी पंक्ति: 3 × 5 + 4 × 7 = {c21=43} और 3 × 6 + 4 × 8 = {c22=50}
4. > इसलिए AB की पंक्तियाँ (19, 22) और (43, 50) हैं। BA करने पर ({d11=23}, {d12=34}) और ({d21=31}, {d22=46}) आता है।

**Practice.**
> P की पंक्तियाँ (2, 0), (1, 3) और Q की पंक्तियाँ (1, 4), (5, 2) हैं। PQ के चारों खाने भरिए।

Right: {p11=2}, {p12=8}, {p21=16}, {p22=10}. Mistake for the third cell: {pw=1} → «आपने एक जैसे स्थान की संख्याएँ गुणा कीं। पंक्ति (1, 3) और स्तंभ (1, 5) लीजिए।» · else, for any cell → «उस खाने की पंक्ति P से और स्तंभ Q से लीजिए।»
Solution: > पहली पंक्ति: 2 × 1 + 0 × 5 = 2 और 2 × 4 + 0 × 2 = 8 है। दूसरी: 1 × 1 + 3 × 5 = 16 और 1 × 4 + 3 × 2 = 10 है।

### 6. Where in AI

Station `network`.
> मॉडल सैकड़ों **टोकन** (token: शब्द या उसके टुकड़े) एक साथ पढ़ता है। हर टोकन का सदिश एक पंक्ति में रखते हैं। फिर पूरी तालिका भारों के आव्यूह से एक ही बार में गुणा होती है।
> AI में काम आने वाले चिप इसी एक काम के लिए बने हैं: बहुत-से गुणा और योग एक साथ।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `s2k1SnCeBsA` | Linear Algebra - Machine Learning Course in Hindi \|\| Dot Product, Matrix Multiplication | Unfold AI with Ajay | हिंदी (अंग्रेज़ी शब्दों के साथ) | 13:01 | 4:06 to 10:23 | «एक बार में एक पंक्ति और एक स्तंभ लीजिए: जोड़ियों में गुणा कीजिए और जोड़िए।» | chapter titles |
| main, animated | `XkY2DOUCWMU` | Matrix multiplication as composition \| Chapter 4, Essence of linear algebra | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 10:04 | 1:58 to 8:29 | «देखिए कि एक के बाद एक किए गए दो रूपांतरण एक ही आव्यूह बन जाते हैं।» | transcript read |
| extra | `zLHSIdKBKUM` | How to multiply 2×2 Matrix step by step in Hindi\|\|Multiplication of matrices class 11&12 | MathoSangs | हिंदी | 5:46 | whole | «2 × 2 आव्यूहों का गुणा चरण-दर-चरण देखिए।» | title only |

### 8. Check

**Q1** > 2 × 3 आकार के आव्यूह को 3 × 4 आकार के आव्यूह से गुणा किया। उत्तर का आकार क्या है?

| Option | Right? | Explanation shown |
|---|---|---|
| {qr=2} × {qc=4} | yes | «बीच के दोनों 3 मिलते हैं और हट जाते हैं। बाहर के 2 और 4 बचते हैं।» |
| «3 × 3» | no | «3 तो बीच की लंबाई है, जो अदिश गुणनफल में खप जाती है।» |
| «गुणन नहीं हो सकता» | no | «हो सकता है: पहले के 3 स्तंभ और दूसरे की 3 पंक्तियाँ बराबर हैं।» |

**Q2** > AB और BA के बारे में कौन-सी बात सही है?

| Option | Right? | Explanation shown |
|---|---|---|
| «प्रायः अलग होते हैं» | yes | «क्रम बदलने पर पंक्ति और स्तंभ की जोड़ियाँ बदल जाती हैं।» |
| «सदा बराबर होते हैं» | no | «संख्याओं में ऐसा है, आव्यूहों में नहीं। प्रयोग में एक भी खाना नहीं मिला।» |
| «BA कभी बनता ही नहीं» | no | «आकार ठीक हों, तो बनता है, पर उत्तर अलग होता है।» |

**Q3** > AB में सदिश पर कौन-सा आव्यूह पहले लगता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «B» | yes | «ABx में x, B के पास है। पहले Bx बनता है, फिर A उस पर लगता है।» |
| «A, क्योंकि वह पहले लिखा है» | no | «लिखने का क्रम उलटा है: जो सदिश के पास है, वह पहले लगता है।» |
| «दोनों साथ लगते हैं» | no | «गुणनफल एक ही आव्यूह है, पर वह पहले B और फिर A के काम के बराबर है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const A = [[1, 2], [3, 4]], B = [[5, 6], [7, 8]], AB = matMul(A, B), BA = matMul(B, A);
const P = [[2, 0], [1, 3]], Q = [[1, 4], [5, 2]], TURN = [[0, -1], [1, 0]], FLIP = [[-1, 0], [0, 1]];
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| c11 | `AB[0][0]` | same | 19 |
| c12 | `AB[0][1]` | same | 22 |
| c21 | `AB[1][0]` | same | 43 |
| c22 | `AB[1][1]` | same | 50 |
| d11 | `BA[0][0]` | same | 23 |
| d12 | `BA[0][1]` | same | 34 |
| d21 | `BA[1][0]` | same | 31 |
| d22 | `BA[1][1]` | same | 46 |
| cellw | `2 * 6` | same | 12 |
| rowrow | `1 * 7 + 2 * 8` | same | 23 |
| p11 | `matMul(P, Q)[0][0]` | same | 2 |
| p12 | `matMul(P, Q)[0][1]` | same | 8 |
| p21 | `matMul(P, Q)[1][0]` | same | 16 |
| p22 | `matMul(P, Q)[1][1]` | same | 10 |
| pw | `1 * 1` | same | 1 |
| qr | `shape(matMul(Array.from({ length: 2 }, () => [1, 1, 1]), Array.from({ length: 3 }, () => [1, 1, 1, 1])))[0]` | same | 2 |
| qc | `shape(matMul(Array.from({ length: 2 }, () => [1, 1, 1]), Array.from({ length: 3 }, () => [1, 1, 1, 1])))[1]` | same | 4 |

These are true (each is a test):

- `matMul(TURN, FLIP).join() !== matMul(FLIP, TURN).join()`
- `AB.flat().filter((v, i) => v === BA.flat()[i]).length === 0`
- `matVec(A, matVec(B, [1, 1])).join() === matVec(AB, [1, 1]).join()`

Given: A, B, P, Q, the turn and the mirror. No task is done at `START`; task 1 is not done by opening another cell.

### 10. Closing

> **एक पंक्ति में:** आव्यूह गुणन में हर खाना एक पंक्ति और एक स्तंभ का अदिश गुणनफल है। क्रम बदलने पर उत्तर बदलता है।
> **शब्द का मूल:** गुणन = गुण् (गुणा करना) + अन - "गुणा करने की क्रिया"
> **अगला पाठ:** 3.5 एक परत में कितनी संख्याएँ: प्राचल

---

## 3.5 एक परत में कितनी संख्याएँ: प्राचल

- Folder `lessons/3-5-layer-and-parameters/` · Stage 5 · Main road
- Under the title: «प्राचल · parameter · पैरामीटर». Time: «लगभग 25 मिनट करने में, 18 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can count the learned numbers of a layer and of a small network, and knows why a bend between layers is needed. Needs 3.3. Reminder card:

> **याद कीजिए: न्यूरॉन (neuron) क्या करता है?**
> हर इनपुट को उसके भार से गुणा करके जोड़ता है, फिर बायस जोड़ता है: w₁x₁ + w₂x₂ + b

### 2. Opening question

> एक परत में 3 इनपुट आते हैं और 4 न्यूरॉन हैं। हर इनपुट हर न्यूरॉन से जुड़ा है।
> इस परत में सीखी जाने वाली कितनी संख्याएँ हैं? पहले अनुमान लगाइए।

Buttons: «7» (3 + 4), «12» (forgets the biases), «16» (right).

### 3. Experiment

**Picture.** Left: a column of input rings and a column of neurons, a wire from each input to each neuron, and on each neuron a small diamond for its bias. Wires and diamonds are the parameters; a counter shows «तार» + «बायस». Right: a graph of the layer's added-up output while one input moves from −2 to 2 (all other inputs 0), drawn from `outputAt`. A switch «मोड़ (ReLU)»: on, the graph has corners; off, it is a straight line whatever the number of neurons.

**Controls.** (1) «इनपुट» − / +, 1 to 6. (2) «न्यूरॉन» − / +, 1 to 6. (3) Switch «मोड़: चालू / बंद». Also «पहले जैसा».

`START = { inputs: 1, neurons: 2, bend: true }`. `derive`: `wires = inputs × neurons`, `biases = neurons`, `total = layerParameters(inputs, neurons)`, `curve = x ↦ outputAt(x, neurons, bend)`.

**Read-outs:** «तार: 2», «बायस: 2», «कुल प्राचल: 4». Label on the graph: «काल्पनिक संख्याएँ».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «2 इनपुट और 5 न्यूरॉन की परत बनाइए। कितने प्राचल होंगे? पहले चुनिए।» chips «7», «10», «15» | `memo.predicted !== undefined && inputs === 2 && neurons === 5` | predicted 15; `{inputs:2, neurons:5}` | 15: «कार्य 1 पूर्ण: {n25=15} प्राचल हैं, जैसा आपने चुना था।» 10: «कार्य 1 पूर्ण: {n25=15} प्राचल हैं। {n25a=10} तार हैं और हर न्यूरॉन का एक बायस भी है।» 7: «कार्य 1 पूर्ण: {n25=15} प्राचल हैं। {n25b=7} तो गोलों की गिनती है। सीखी जाने वाली संख्याएँ तारों पर होती हैं।» |
| 2 | «ऐसी परत बनाइए जिसमें ठीक 30 प्राचल हों।» | `total === 30` | `{inputs:5, neurons:5}` | «कार्य 2 पूर्ण: सूत्र उलटकर भी काम करता है। 5 इनपुट, 5 न्यूरॉन और 4 इनपुट, 6 न्यूरॉन, दोनों में 30 होते हैं।» |
| 3 | «मोड़ बंद कीजिए और न्यूरॉन 6 तक बढ़ाइए। ग्राफ़ कितनी बार मुड़ा?» buttons «एक बार», «कभी नहीं», «हर न्यूरॉन पर» | `!bend && memo.flatNeurons >= 6 && memo.answer === 'never'` | bend off, neurons 6, answer never | «कार्य 3 पूर्ण: सीधी रेखाओं का योग सीधी रेखा ही है। मोड़ न हो, तो अधिक न्यूरॉन से भी नया आकार नहीं बनता।» |

Replies in task 3 for the other two: «ग्राफ़ को ध्यान से देखिए: क्या कहीं कोना बना?»
Hints: 1 «पहले चुनिए, फिर + दबाकर 2 और 5 कीजिए।» · 2 «न्यूरॉन × (इनपुट + 1) = 30 सोचिए।» · 3 «स्विच बंद करके न्यूरॉन एक-एक बढ़ाइए और दाईं ओर का ग्राफ़ देखिए।»

**क्या हुआ**

1. `{inputs:3, neurons:4, bend:true}`; lights the wires.
   > हर तार पर एक भार है: 3 इनपुट × 4 न्यूरॉन = {nob=12} भार।
2. the same; lights the diamonds.
   > हर न्यूरॉन का एक बायस है, इसलिए 4 और। कुल {n34=16} हुए। सीखी जाने वाली हर संख्या **प्राचल** (parameter) कहलाती है।
3. `{inputs:1, neurons:6, bend:true}`; lights the corners.
   > न्यूरॉन के बाद एक मोड़ लगता है। **ReLU** ऋण संख्या को 0 कर देता है और धन को वैसा ही रखता है। हर न्यूरॉन ग्राफ़ में एक कोना जोड़ सकता है।
4. `{inputs:1, neurons:6, bend:false}`; lights the straight line.
   > मोड़ हटाइए, तो सब न्यूरॉन मिलकर भी एक सीधी रेखा ही बनाते हैं। इसीलिए हर परत के बाद मोड़ रखा जाता है। इसे **सक्रियण फलन** (activation function) कहते हैं।
5. The guess. All end with: > 3 × 4 भार और 4 बायस मिलकर 16 प्राचल हैं।
   - 16: > आपका अनुमान 16 था, और गिनती भी यही है।
   - 12: > आपका अनुमान 12 था। तार सही गिने, पर हर न्यूरॉन का बायस छूट गया।
   - 7: > आपका अनुमान 7 था। वे इनपुट और न्यूरॉन हैं, उनके बीच के तार नहीं।
   - none: > तार गिनिए, फिर हर न्यूरॉन का एक बायस जोड़िए।

Text hidden: wires multiply as circles are added; with the switch off the right-hand graph stays straight for ever.

### 4. Formula

```
\hi{प्राचल} = \inp{n_{\hi{इनपुट}}} \times n_{\hi{न्यूरॉन}} + n_{\hi{न्यूरॉन}}
```

> **ऐसे पढ़िए:** प्राचल बराबर इनपुट गुणा न्यूरॉन, धन न्यूरॉन।
>
> हर न्यूरॉन के पास हर इनपुट का एक भार है और अपना एक बायस है।

| Symbol | Meaning shown on the page |
|---|---|
| इनपुट × न्यूरॉन | भार: हर तार पर एक |
| + न्यूरॉन | बायस: हर न्यूरॉन का एक |

Live: `\val{inputs}{3} \times \val{neurons}{4} + \val{neurons}{4} = \prm{\val{total}{16}}`

### 5. By hand

**Worked example.**
> एक छोटे नेटवर्क में 2 इनपुट हैं। फिर 4 न्यूरॉन की **छिपी परत** (hidden layer) है, और अंत में 1 आउटपुट न्यूरॉन। कुल प्राचल गिनिए।

1. > पहली परत: 2 × 4 + 4 = {l1=12}
2. > दूसरी परत: उसका इनपुट 4 न्यूरॉन हैं। 4 × 1 + 1 = {l2=5}
3. > कुल: 12 + 5 = {net=17} प्राचल। पाठ 8.2 में यही 17 प्राचल वाला नेटवर्क आपके सामने सीखेगा।

**Practice.**
> GPT-2 नाम के भाषा मॉडल की एक परत में 768 इनपुट और 3,072 न्यूरॉन हैं। उसमें कितने प्राचल हैं?

Right: {p=23,62,368}. Mistakes: {pa=23,59,296} → «बायस जोड़ना शेष है: हर न्यूरॉन का एक, कुल 3,072» · {pb=23,60,064} → «बायस इनपुट के नहीं, न्यूरॉन के होते हैं।» · else → «768 × 3,072 निकालिए, फिर 3,072 जोड़िए। कैलकुलेटर ले सकते हैं।»
Solution: > 768 × 3,072 = 23,59,296 होता है। इसमें 3,072 जोड़ने पर 23,62,368 मिलता है, एक ही परत में।

### 6. Where in AI

Station `network`.
> GPT-2 के सबसे छोटे रूप में कुल {gpt=12,44,39,808} प्राचल हैं, अर्थात् लगभग 12 करोड़। सब ऐसी ही परतों और तालिकाओं को जोड़कर गिने जाते हैं।
> ‘7 अरब वाला मॉडल’ का अर्थ भी यही है: 7 अरब सीखी हुई संख्याएँ। वे कितनी स्मृति लेती हैं, यह पाठ 7.3 में है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `H0_3SJh4Rqs` | MLP Notation | CampusX | हिंदी (अंग्रेज़ी शब्दों के साथ) | 13:24 | whole | «दो परतों के बीच के भार और बायस गिनिए।» | title only |
| main, animated | `aircAruvnKk` | But what is a neural network? \| Deep learning chapter 1 | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 18:40 | 8:21 to 13:14 | «देखिए कि एक न्यूरॉन भार लगाकर इनपुट जोड़ता है, फिर सभी भार और बायस गिनिए।» | transcript read |
| extra | `aircAruvnKk` | But what is a neural network? \| Deep learning chapter 1 | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 18:40 | 13:26 to 15:17 | «देखिए कि पूरी परत आव्यूह × सदिश + बायस बन जाती है।» | chapter titles |

### 8. Check

**Q1** > 10 इनपुट और 5 न्यूरॉन की परत में कितने प्राचल हैं?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=55} | yes | «10 × 5 = 50 भार और 5 बायस हैं।» |
| {q1a=50} | no | «ये केवल भार हैं। हर न्यूरॉन का बायस भी गिनिए।» |
| {q1b=60} | no | «बायस 10 नहीं, 5 हैं: हर न्यूरॉन का एक।» |

**Q2** > परतों के बीच का मोड़ (ReLU) हटा दें, तो क्या होगा?

| Option | Right? | Explanation shown |
|---|---|---|
| «कितनी भी परतें हों, परिणाम एक सीधी रेखा जैसा ही रहेगा» | yes | «रेखा की रेखा भी रेखा होती है। मोड़ से ही टेढ़े आकार बनते हैं।» |
| «नेटवर्क तेज़ सीखेगा» | no | «वह केवल सीधी सीमाएँ सीख पाएगा, चाहे प्राचल कितने भी हों।» |
| «प्राचल आधे हो जाएँगे» | no | «ReLU में कोई प्राचल नहीं है। गिनती वही रहेगी।» |

**Q3** > ‘प्राचल’ किसे कहते हैं?

| Option | Right? | Explanation shown |
|---|---|---|
| «सीखी जाने वाली हर संख्या: भार और बायस» | yes | «प्रशिक्षण इन्हीं को थोड़ा-थोड़ा बदलता है।» |
| «मॉडल में डाली गई संख्याएँ» | no | «वे इनपुट हैं। वे हर प्रश्न के साथ बदलती हैं, प्राचल नहीं।» |
| «न्यूरॉन की गिनती» | no | «एक न्यूरॉन में कई प्राचल होते हैं: हर इनपुट का एक भार और एक बायस।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const NEURONS = [[2, -1, 1], [-1.5, 1, 1.2], [1, 0.5, -0.8], [-1, -1, 0.9], [0.5, 1.5, -0.6], [1.8, -2, 0.7]];
const outputAt = (x, n, bend) => sum(NEURONS.slice(0, n).map(([w, b, v]) => v * (bend ? relu(w * x + b) : w * x + b)));
const bends = (n, bend) => { const s = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5].map(x => (outputAt(x + 0.5, n, bend) - outputAt(x, n, bend)) / 0.5); return Math.max(...s) - Math.min(...s); };
const gpt2Small = 50257 * 768 + 1024 * 768 + 12 * (4 * 768 ** 2 + 4 * 768 + 8 * 768 ** 2 + 5 * 768 + 4 * 768) + 2 * 768;
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| n34 | `layerParameters(3, 4)` | same | 16 |
| nob | `3 * 4` | same | 12 |
| addw | `3 + 4` | same | 7 |
| n25 | `layerParameters(2, 5)` | same | 15 |
| n25a | `2 * 5` | same | 10 |
| n25b | `2 + 5` | same | 7 |
| t55 | `layerParameters(5, 5)` | same | 30 |
| t46 | `layerParameters(4, 6)` | same | 30 |
| l1 | `layerParameters(2, 4)` | same | 12 |
| l2 | `layerParameters(4, 1)` | same | 5 |
| net | `countParameters([2, 4, 1])` | same | 17 |
| p | `layerParameters(768, 3072)` | 2362368 | 23,62,368 |
| pa | `768 * 3072` | 2359296 | 23,59,296 |
| pb | `768 * 3072 + 768` | 2360064 | 23,60,064 |
| gpt | `gpt2Small` | 124439808 | 12,44,39,808 |
| q1 | `layerParameters(10, 5)` | same | 55 |
| q1a | `10 * 5` | same | 50 |
| q1b | `10 * 5 + 10` | same | 60 |

These are true (each is a test):

- `[1, 2, 3, 4, 5, 6].every(n => bends(n, false) < 1e-9) && [1, 2, 3, 4, 5, 6].every(n => bends(n, true) > 0.5)`
- `(() => { const s = []; for (let i = 1; i <= 6; i++) for (let n = 1; n <= 6; n++) if (layerParameters(i, n) === 30) s.push(i + 'x' + n); return s.join() === '4x6,5x5'; })()`
- `gpt2Small === 124439808`

Given: the six neurons (weight, bias, output weight), 3 and 4, 768 and 3,072, GPT-2 small's sizes (50,257 words, 1,024 positions, width 768, 12 blocks). 30 parameters are reached at (5, 5) = {t55=30} and (4, 6) = {t46=30}. The graph's range is fixed at −6 to 10. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** परत के प्राचल गिनिए: इनपुट × न्यूरॉन + न्यूरॉन। परतों के बीच का मोड़ नेटवर्क को सीधी रेखा से आगे ले जाता है।
> **अगला पाठ:** 4.1 कितनी बार में कितनी बार: प्रायिकता। चाहें तो पहले पगडंडी 3.6 और 3.7 देखिए।

(No Sanskrit line: no root for this word was confirmed.)

---

## 3.6 जो तीर अपनी दिशा नहीं बदलते: आइगेन सदिश

- Folder `lessons/3-6-eigenvectors/` · Stage 6 · Side road
- Under the title: «आइगेन सदिश · eigenvector · आइगेन वेक्टर». Time: «लगभग 20 मिनट करने में, 7 मिनट देखने में»
- Line under the title: «पगडंडी: इसे छोड़ने पर आगे कुछ नहीं अटकेगा।»

### 1. Goal and needs

After this lesson the reader can check whether a given arrow keeps its direction under a matrix and by what number it is stretched. Needs 3.3. Reminder card:

> **याद कीजिए: आव्यूह तीर के साथ क्या करता है?**
> उसे नए स्थान पर ले जाता है। पंक्तियाँ (2, 1), (1, 2) और तीर (1, 0): उत्तर (2, 1) है।

### 2. Opening question

> एक रबर की चादर को कोने से पकड़कर तिरछा खींचा गया। उस पर बने तीरों की दिशा बदल गई।
> क्या कोई तीर ऐसा भी होगा जिसकी दिशा वही रही? पहले अनुमान लगाइए।

Buttons: «कोई नहीं», «हाँ, कुछ विशेष तीर» (right), «सब तीर».

### 3. Experiment

**Picture.** A circle with an arrow **v** of length 1 from its centre; the reader turns it. From the same centre the arrow **Av** (output). Every angle that was tried leaves a pale trace of Av, so the traces form an ellipse. When v and Av lie on one line, both snap and thicken, and a label shows how many times longer Av is.

**Controls.** (1) The tip of v, turned in steps of 15°, from 0° to 345°. (2) Chips «तिरछा खिंचाव» (rows (2, 1), (1, 2)) and «चौथाई चक्कर» (rows (0, −1), (1, 0)). (3) «पहले जैसा».

`START = { matrix: 'stretch', angle: 0, tried: [0] }`. `derive`: `v = arrow(angle)`, `image = matVec(M, v)`, `turned = angle between them`, `aligned = turned < 0.01 or turned > 179.99`, `factor = dot(v, image)`.

**Read-outs:** «v का कोण: 0°», «कितना मुड़ा: 27°», «कितने गुना: –».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «v को 45° पर, अर्थात् (1, 1) की दिशा में रखिए। वह कितने गुना लंबा होगा? पहले चुनिए।» chips «2 गुना», «3 गुना», «4 गुना» | `memo.predicted !== undefined && matrix === 'stretch' && angle % 180 === 45` | predicted 3; angle 45 | 3: «कार्य 1 पूर्ण: दिशा वही रही और तीर {l1=3} गुना हुआ, जैसा आपने चुना था।» other: «कार्य 1 पूर्ण: दिशा वही रही और तीर {l1=3} गुना हुआ: (1, 1) से ({a1=3}, {a2=3}) बना।» |
| 2 | «एक और दिशा है जो नहीं मुड़ती। उसे खोजिए।» | `matrix === 'stretch' && angle % 180 === 135` | angle 135 | «कार्य 2 पूर्ण: इस दिशा में तीर ठीक {l2=1} गुना, अर्थात् वैसा ही रहा। दोनों दिशाएँ एक-दूसरे पर लंब हैं।» |
| 3 | «‘चौथाई चक्कर’ चुनिए और 12 अलग कोण जाँचिए। न मुड़ने वाले कितने तीर मिले?» buttons «0», «1», «2» | `matrix === 'turn' && tried.length >= 12 && memo.answer === 0` | matrix turn, 12 angles, answer 0 | «कार्य 3 पूर्ण: एक भी नहीं। घुमाने वाला आव्यूह हर तीर को {turn=90}° मोड़ता है। हर आव्यूह के पास ऐसी दिशा नहीं होती।» |

Hints: 1 «पहले चुनिए, फिर तीर को 45° तक घुमाइए।» · 2 «पहली दिशा से 90° आगे देखिए।» · 3 «एक-एक करके 12 स्थानों पर रुकिए और ‘कितना मुड़ा’ पढ़िए।»

**क्या हुआ**

1. angle 0; lights both arrows.
   > यह आव्यूह लगभग हर तीर को मोड़ देता है। (1, 0) पहुँचा ({c1=2}, {c2=1}) पर, और उसकी दिशा बदल गई।
2. angle 45; lights the label.
   > पर (1, 1) की दिशा नहीं बदली, केवल लंबाई 3 गुना हुई। ऐसे तीर को **आइगेन सदिश** (eigenvector) कहते हैं, और 3 को उसका **आइगेन मान** (eigenvalue)।
3. angle 135; lights the ellipse.
   > इन दो दिशाओं में देखें, तो पूरा आव्यूह केवल दो खिंचाव है: एक ओर 3 गुना, दूसरी ओर 1 गुना। कठिन दिखने वाला काम सरल हो जाता है।
4. The guess. All end with: > चादर को तिरछा खींचने पर दो दिशाएँ नहीं मुड़ीं: खिंचाव की दिशा, और उस पर लंब दिशा।
   - some: > आपने कहा था कुछ विशेष तीर, और चित्र में दो दिशाएँ मिलीं।
   - no arrow: > आपने कहा था कोई नहीं। घुमाने में यह सही है, खिंचाव में नहीं।
   - all: > आपने कहा था सब। वह तब होता जब चादर हर ओर बराबर फैलती।
   - none: > चित्र में देखिए कि किन कोणों पर दोनों तीर मिल जाते हैं।

Text hidden: two arrows usually split apart, and at two places they click together.

### 4. Formula

```
\prm{A}\inp{v} = \lambda \inp{v}
```

> **ऐसे पढ़िए:** ए वी बराबर लैम्डा वी।
>
> आव्यूह A इस सदिश की दिशा नहीं बदलता। वह इसे केवल λ गुना लंबा या छोटा करता है।

| Symbol | Meaning shown on the page |
|---|---|
| `A` | आव्यूह |
| `v` | वह सदिश जिसकी दिशा नहीं बदलती (0 सदिश नहीं गिनते) |
| `λ` | लैम्डा: कितने गुना |

### 5. By hand

**Worked example.**
> A की पंक्तियाँ (2, 1) और (1, 2) हैं। जाँचिए कि (1, −1) आइगेन सदिश है या नहीं।

1. > पहली पंक्ति: 2 × 1 + 1 × (−1) = {b1=1}
2. > दूसरी पंक्ति: 1 × 1 + 2 × (−1) = {b2=−1}
3. > उत्तर (1, −1) है, वही सदिश। इसलिए हाँ, और आइगेन मान 1 है।

**Practice.**
> A की पंक्तियाँ (4, 1) और (2, 3) हैं। (1, 1) आइगेन सदिश है। उसका आइगेन मान कितना है?

Right: {gl=5}. Mistakes: {gs=10} → «दोनों घटक मत जोड़िए। देखिए कि (1, 1) कितने गुना हुआ।» · 1 → «दिशा वही रही, पर लंबाई बदली।» · else → «A × (1, 1) निकालिए और उसे (1, 1) से मिलाइए।»
Solution: > 4 + 1 = {g1=5} और 2 + 3 = {g2=5} है। (5, 5) = 5 × (1, 1), इसलिए आइगेन मान 5 है।

### 6. Where in AI

Station `vectors`.
> सैकड़ों स्तंभों वाले डेटा में सबसे अधिक फैलाव किस दिशा में है? वह दिशा एक आइगेन सदिश होती है। इस विधि को PCA (principal component analysis) कहते हैं।
> इस मार्ग के आगे के किसी पाठ को इसकी आवश्यकता नहीं है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `4q28ywG0RZM` | Eigen Values and Eigen Vectors in Machine Learning \|\| Dimensionality Reduction in Hindi 2021 | Unfold AI with Ajay | हिंदी (अंग्रेज़ी शब्दों के साथ) | 18:30 | 15:05 to 17:30 | «उस तीर पर ध्यान दीजिए जिसकी केवल लंबाई बदलती है, दिशा नहीं।» | transcript read |
| main, animated | `PFDu9oVAE-g` | Eigenvectors and eigenvalues \| Chapter 14, Essence of linear algebra | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 17:16 | 1:10 to 5:40 | «उन तीरों को खोजिए जो जाली के हिलने पर भी अपनी ही रेखा पर रहते हैं।» | transcript read |
| extra | `4q28ywG0RZM` | Eigen Values and Eigen Vectors in Machine Learning \|\| Dimensionality Reduction in Hindi 2021 | Unfold AI with Ajay | हिंदी (अंग्रेज़ी शब्दों के साथ) | 18:30 | 5:28 to 15:05 | «आइगेन मान हाथ से निकलते देखिए।» | transcript read |

### 8. Check

**Q1** > A की पंक्तियाँ (4, 0) और (0, 2) हैं। (1, 0) का आइगेन मान कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=4} | yes | «(1, 0) पहुँचा (4, 0) पर: वही दिशा, 4 गुना।» |
| «2» | no | «वह (0, 1) की दिशा का आइगेन मान है।» |
| «6» | no | «दोनों संख्याएँ जोड़ी नहीं जातीं। हर दिशा का अपना मान है।» |

**Q2** > आइगेन सदिश पर आव्यूह लगाने से क्या बदलता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «केवल लंबाई (या उलटी दिशा, यदि मान ऋण हो)» | yes | «तीर उसी रेखा पर रहता है।» |
| «केवल दिशा» | no | «ठीक उलटा: रेखा वही रहती है।» |
| «कुछ भी नहीं» | no | «ऐसा केवल तब होता है जब आइगेन मान 1 हो।» |

**Q3** > क्या हर आव्यूह का कोई न मुड़ने वाला तीर होता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «नहीं, जैसे चौथाई चक्कर में एक भी नहीं» | yes | «वहाँ हर तीर 90° मुड़ता है।» |
| «हाँ, सदा दो होते हैं» | no | «दो हो सकते हैं, पर घुमाने वाले आव्यूह में एक भी नहीं है।» |
| «हाँ, 0 लंबाई वाला तीर» | no | «0 सदिश की कोई दिशा ही नहीं होती, इसलिए उसे नहीं गिनते।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const S = [[2, 1], [1, 2]], TURN = [[0, -1], [1, 0]], G = [[4, 1], [2, 3]];
const arrow = deg => [Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180)];
const turnedBy = (M, deg) => angleDegrees(arrow(deg), matVec(M, arrow(deg)));
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| a1 | `matVec(S, [1, 1])[0]` | same | 3 |
| a2 | `matVec(S, [1, 1])[1]` | same | 3 |
| l1 | `eigen2(S)[0].value` | same | 3 |
| l2 | `eigen2(S)[1].value` | same | 1 |
| b1 | `matVec(S, [1, -1])[0]` | same | 1 |
| b2 | `matVec(S, [1, -1])[1]` | same | −1 |
| c1 | `matVec(S, [1, 0])[0]` | same | 2 |
| c2 | `matVec(S, [1, 0])[1]` | same | 1 |
| g1 | `matVec(G, [1, 1])[0]` | same | 5 |
| g2 | `matVec(G, [1, 1])[1]` | same | 5 |
| gl | `eigen2(G)[0].value` | same | 5 |
| gs | `5 + 5` | same | 10 |
| q1 | `4` | same | 4 |
| turn | `turnedBy(TURN, 30)` | same | 90 |

These are true (each is a test):

- `turnedBy(S, 45) < 1e-5 && turnedBy(S, 135) < 1e-5`
- `[0, 15, 30, 60, 75, 90, 105, 120, 150, 165].every(d => turnedBy(S, d) > 5)`
- `eigen2(TURN) === null`

Given: the three matrices, steps of 15°. `aligned` is true for the first matrix at 45°, 135°, 225°, 315° only. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** आइगेन सदिश वह तीर है जिसे आव्यूह मोड़ता नहीं, केवल लंबा या छोटा करता है।
> **अगला पाठ:** 3.7 कम संख्याओं में लगभग वही तालिका: निम्न-कोटि सन्निकटन। मुख्य मार्ग पर 4.1 कितनी बार में कितनी बार: प्रायिकता।

(No Sanskrit line: आइगेन comes from German *eigen*, "one's own"; the page may say «आइगेन जर्मन शब्द है, अर्थ: अपना।»)

---

## 3.7 कम संख्याओं में लगभग वही तालिका: निम्न-कोटि सन्निकटन

- Folder `lessons/3-7-low-rank/` · Stage 6 · Side road
- Under the title: «निम्न-कोटि सन्निकटन · low-rank approximation · लो-रैंक». Time: «लगभग 25 मिनट करने में, 12 मिनट देखने में»
- Line under the title: «पगडंडी: इसे छोड़ने पर आगे कुछ नहीं अटकेगा।»

### 1. Goal and needs

After this lesson the reader knows that a big table can often be rebuilt from a few simple pieces (one column times one row each) and can count the numbers saved. Needs 3.4. Reminder card:

> **याद कीजिए: आव्यूह गुणन में खाना कैसे बनता है?**
> पंक्ति और स्तंभ के अदिश गुणनफल से। एक स्तंभ (10 संख्याएँ) और एक पंक्ति (10 संख्याएँ) मिलकर पूरी 10 × 10 तालिका बना सकते हैं।

(The second half of the card is shown only after the opening question was answered.)

### 2. Opening question

> पहाड़ों की 10 × 10 तालिका में 100 संख्याएँ हैं। हमें वह तालिका फिर से बनानी है।
> क्या केवल 20 संख्याएँ सहेजकर पूरी तालिका बन सकती है? पहले अनुमान लगाइए।

Buttons: «नहीं, पूरी 100 चाहिए», «हाँ, 20 पर्याप्त हैं» (right), «आधी, अर्थात् 50 चाहिए».

### 3. Experiment

**Picture.** Left the original picture as 100 × 100 grey squares, right the rebuilt one. Under them the pieces used so far: thin strips, each with a standing column and a lying row. A counter bar: numbers stored against 10,000. Three pictures: «सिक्का» (a coin with the digit 1, made by the formula in item 9), «पहाड़े» (10 × 10), «यादृच्छिक धब्बे».

**Controls.** (1) Chips for the number of pieces: «1», «2», «5», «10», «20». (2) Chips for the picture. (3) Tapping a square shows its true and its rebuilt value. Also «पहले जैसा».

`START = { picture: 'coin', pieces: 1 }`. `derive`: `rebuilt = lowRank(P, pieces)`, `stored = lowRankCount(rows, cols, pieces)`, `gap = meanSquaredDifference(P, rebuilt)`. Compute each picture's 20 pieces once and add them up; do not repeat the search at every tap.

**Read-outs:** «टुकड़े: 1», «सहेजी संख्याएँ: {n1=201}», «औसत वर्ग अंतर: {g1=0.0219}».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «सिक्के को 5 टुकड़ों से बनाइए। कितनी संख्याएँ सहेजनी होंगी? पहले चुनिए।» chips «500», «1,005», «10,000» | `memo.predicted !== undefined && picture === 'coin' && pieces === 5` | predicted 1005; pieces 5 | 1,005: «कार्य 1 पूर्ण: {n5=1,005}, जैसा आपने चुना था: हर टुकड़े में 100 + 100 + 1 संख्याएँ हैं।» other: «कार्य 1 पूर्ण: {n5=1,005} संख्याएँ लगीं। हर टुकड़े में 100 का स्तंभ, 100 की पंक्ति और एक मात्रा है।» |
| 2 | «सबसे कम टुकड़ों में सिक्के का औसत वर्ग अंतर 0.001 से नीचे लाइए।» | `picture === 'coin' && pieces === 10` | pieces 10 | «कार्य 2 पूर्ण: 10 टुकड़ों पर अंतर {g10=0.0009} है। {all=10,000} के स्थान पर {n10=2,010} संख्याएँ लगीं।» |
| 3 | «ऐसा चित्र खोजिए जो 20 टुकड़ों से भी ठीक नहीं बनता।» | `picture === 'speckle' && pieces === 20` | picture speckle, pieces 20 | «कार्य 3 पूर्ण: अंतर अब भी {s20=0.039} है। धब्बों में कोई दोहराव नहीं, इसलिए थोड़े टुकड़ों में वे नहीं समाते।» |

Hints: 1 «पहले चुनिए, फिर 5 दबाइए।» · 2 «5 पर अंतर देखिए, फिर एक चिप आगे जाइए।» · 3 «तीसरा चित्र चुनिए और टुकड़े बढ़ाते जाइए।»

**क्या हुआ**

1. `{picture:'tables', pieces:1}`; lights the column and the row.
   > पहाड़ों की तालिका एक स्तंभ और एक पंक्ति से पूरी बन जाती है। दोनों में 1 से 10 लिखे हैं। हर खाना उनका गुणा है। ऐसा एक स्तंभ-पंक्ति जोड़ा एक **सरल टुकड़ा** है।
2. `{picture:'coin', pieces:1}`; lights the first piece.
   > सिक्के का चित्र एक टुकड़े से नहीं बनता, पर धुँधला रूप दिख जाता है। हर नया टुकड़ा वह जोड़ता है जो सबसे अधिक छूटा था।
3. `{picture:'coin', pieces:10}`; lights the counter.
   > 10 टुकड़ों पर आँख को अंतर कठिनाई से दिखता है। इसे **निम्न-कोटि सन्निकटन** (low-rank approximation) कहते हैं। यहाँ कोटि का अर्थ गुणवत्ता नहीं, सरल टुकड़ों की गिनती है।
4. `{picture:'speckle', pieces:20}`; lights the bad copy.
   > यह विधि तभी काम करती है जब तालिका में दोहराव हो। यादृच्छिक धब्बों में नहीं होता।
5. The guess. All end with: > एक स्तंभ की 10 और एक पंक्ति की 10 संख्याएँ हैं, कुल {tn=20} हुईं। छठी पंक्ति और सातवें स्तंभ का खाना 6 × 7 = {t67=42} अपने-आप बन जाता है।
   - yes: > आपने कहा था 20 पर्याप्त हैं, और तालिका पूरी बन गई।
   - 100: > आपने कहा था पूरी 100 चाहिए। वे 100 संख्याएँ स्वतंत्र नहीं हैं, एक ही नियम से बनी हैं।
   - 50: > आपने कहा था 50 चाहिए। इससे भी कम में काम हो जाता है।
   - none: > तालिका का हर खाना अपनी पंक्ति और स्तंभ से बनता है।

Text hidden: a blurred coin sharpens as strips are added; the speckled picture never does.

### 4. Formula

```
\prm{A} \approx s_1 u_1 v_1^{\mathsf T} + \dots + s_k u_k v_k^{\mathsf T} \qquad \hi{संख्याएँ} = k\,(m + n + 1)
```

> **ऐसे पढ़िए:** ए लगभग बराबर पहला टुकड़ा, धन दूसरा, इसी तरह के-वें टुकड़े तक। संख्याएँ बराबर के गुणा, कोष्ठक में एम धन एन धन एक।
>
> हर टुकड़ा एक स्तंभ, एक पंक्ति और एक मात्रा है। k टुकड़े जोड़िए, तो बड़ी तालिका के पास की तालिका मिलती है।

| Symbol | Meaning shown on the page |
|---|---|
| `u`, `v` | एक टुकड़े का स्तंभ और पंक्ति |
| `s` | उस टुकड़े की मात्रा: कितना गहरा |
| `k` | टुकड़ों की गिनती, अर्थात् कोटि (rank) |
| `m`, `n` | तालिका की पंक्तियाँ और स्तंभ |

### 5. By hand

**Worked example.** (How LoRA counts.)
> एक मॉडल के आव्यूह में 4,096 × 4,096 भार हैं। उसमें छोटा सुधार सिखाना है। सुधार को 4,096 × 8 और 8 × 4,096 की दो पतली तालिकाओं में रखते हैं। कितनी संख्याएँ सीखनी होंगी?

1. > पूरी तालिका: 4,096 × 4,096 = {full=1,67,77,216}
2. > दो पतली तालिकाएँ: 2 × 4,096 × 8 = {lora=65,536}
3. > अनुपात: लगभग {pct=0.39} प्रतिशत। यहाँ मात्राएँ s अलग नहीं रखते, वे तालिकाओं में ही घुली रहती हैं।

**Practice.**
> 1,000 × 500 की तालिका को 4 टुकड़ों में, दो पतली तालिकाओं से रखना है (मात्राएँ अलग नहीं)। कितनी संख्याएँ सहेजनी होंगी?

Right: {p=6,000}. Mistakes: {pa=20,00,000} → «पंक्तियों और स्तंभों को गुणा नहीं, योग कीजिए: हर टुकड़े में 1,000 + 500» · 1,500 → «यह एक टुकड़े की गिनती है। 4 टुकड़े हैं।» · else → «हर टुकड़ा: 1,000 का स्तंभ और 500 की पंक्ति।»
Solution: > 4 × (1,000 + 500) = 6,000 है। पूरी तालिका में {pf=5,00,000} संख्याएँ थीं, इसलिए केवल {ppct=1.2%} सहेजनी पड़ीं।

### 6. Where in AI

Station `memory`.
> LoRA नाम की विधि इसी से चलती है। बड़े मॉडल को नया काम सिखाने के लिए उसके सब भार नहीं बदले जाते। केवल एक छोटा निम्न-कोटि सुधार सीखा जाता है।
> ध्यान दीजिए: LoRA मॉडल को छोटा नहीं करता। मूल मॉडल वही रहता है, सुधार की फ़ाइल छोटी होती है।

Source line on the page: «स्रोत: LoRA, arXiv 2106.09685».

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `SrYXAd4nMvQ` | Finetuning LLM- LoRA And QLoRA Techniques- Krish Naik Hindi | Krish Naik Hindi | हिंदी (अंग्रेज़ी शब्दों के साथ) | 26:54 | 13:30 to 20:30 | «देखिए कि 3 × 3 की तालिका 3 × 1 और 1 × 3 से बन जाती है: 9 संख्याओं की जगह 6» | transcript read |
| main, animated | `DG7YTlGnCEo` | Singular Value Decomposition (SVD) and Image Compression | Luis Serrano Academy | अंग्रेज़ी | 28:56 | 23:57 to 28:56 | «देखिए कि कुछ ही परतों से तस्वीर कैसे लौट आती है।» | chapter titles |
| extra | `eNQioelqxHo` | Lecture 14: Low Rank Approximations | IIT Roorkee July 2018 | अंग्रेज़ी | 31:03 | whole | «विषय पर विश्वविद्यालय का पूरा व्याख्यान।» | title only |

Then the playlist box *Essence of linear algebra*.

### 8. Check

**Q1** > 100 × 100 की तालिका को 5 टुकड़ों में, मात्राओं सहित रखने में कितनी संख्याएँ लगती हैं?

| Option | Right? | Explanation shown |
|---|---|---|
| 1,005 | yes | «5 × (100 + 100 + 1) है। मात्राएँ अलग न रखें, तो {two5=1,000} लगती हैं।» |
| 500 | no | «हर टुकड़े में स्तंभ के साथ पंक्ति भी होती है।» |
| 10,000 | no | «यह पूरी तालिका है। टुकड़ों का लाभ यही है कि इतनी नहीं लगतीं।» |

**Q2** > किस तालिका को थोड़े टुकड़ों में रखना संभव नहीं है?

| Option | Right? | Explanation shown |
|---|---|---|
| «जिसकी हर संख्या यादृच्छिक चुनी गई हो» | yes | «उसमें कोई दोहराव नहीं, इसलिए हर संख्या अलग रखनी पड़ती है।» |
| «पहाड़ों की तालिका» | no | «वह तो एक ही टुकड़े से बन जाती है।» |
| «जिसकी सब पंक्तियाँ एक जैसी हों» | no | «तब एक पंक्ति और एक स्तंभ पर्याप्त हैं।» |

**Q3** > LoRA क्या सहेजता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «मूल मॉडल में किया जाने वाला छोटा सुधार» | yes | «सुधार दो पतली तालिकाओं का गुणनफल है, जो मूल भारों में जुड़ता है।» |
| «पूरे मॉडल का छोटा रूप» | no | «मॉडल छोटा करने का काम क्वांटीकरण करता है (पाठ 7.2)। LoRA को मूल मॉडल भी चाहिए।» |
| «प्रशिक्षण के उदाहरण» | no | «उदाहरण नहीं, केवल सीखी हुई संख्याएँ सहेजी जाती हैं।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const coin = Array.from({ length: 100 }, (_, r) => Array.from({ length: 100 }, (_, c) => { const x = (c - 49.5) / 50, y = (r - 49.5) / 50, d = Math.hypot(x, y); if (Math.abs(x) < 0.12 && Math.abs(y) < 0.3) return 0.1; if (d < 0.5) return 0.9 - 0.3 * y; if (d < 0.8) return 0.55 + 0.25 * x; return 0.275 - 0.125 * y; }));
const tables = Array.from({ length: 10 }, (_, r) => Array.from({ length: 10 }, (_, c) => (r + 1) * (c + 1)));
const speckle = (() => { const rng = mulberry32(37); return Array.from({ length: 100 }, () => Array.from({ length: 100 }, () => rng())); })();
const gap = (P, k) => meanSquaredDifference(P, lowRank(P, k));
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| all | `100 * 100` | 10000 | 10,000 |
| n1 | `lowRankCount(100, 100, 1)` | same | 201 |
| n5 | `lowRankCount(100, 100, 5)` | 1005 | 1,005 |
| n5a | `5 * 100` | same | 500 |
| n10 | `lowRankCount(100, 100, 10)` | 2010 | 2,010 |
| two5 | `5 * (100 + 100)` | 1000 | 1,000 |
| g1 | `gap(coin, 1)` | 0.0219315981 | 0.0219 |
| g5 | `gap(coin, 5)` | 0.002310624263 | 0.0023 |
| g10 | `gap(coin, 10)` | 0.0008889148566 | 0.0009 |
| s20 | `gap(speckle, 20)` | 0.03924665495 | 0.039 |
| tn | `10 + 10` | same | 20 |
| t67 | `tables[5][6]` | same | 42 |
| full | `4096 * 4096` | 16777216 | 1,67,77,216 |
| lora | `2 * 4096 * 8` | 65536 | 65,536 |
| pct | `100 * (2 * 4096 * 8) / (4096 * 4096)` | 0.390625 | 0.39 |
| p | `4 * (1000 + 500)` | 6000 | 6,000 |
| pf | `1000 * 500` | 500000 | 5,00,000 |
| pa | `4 * 1000 * 500` | 2000000 | 20,00,000 |
| ppct | `4 * 1500 / (1000 * 500)` | 0.012 | 1.2% |

These are true (each is a test):

- `[2, 5, 10, 20].every((k, i, a) => gap(coin, k) < gap(coin, i ? a[i - 1] : 1))`
- `gap(coin, 5) > 0.001 && gap(coin, 10) < 0.001`
- `gap(tables, 1) < 1e-20`

Given: the coin's formula, seed 37 for the speckles, LoRA's 4,096 and 8, the practice's 1,000, 500, 4. With 5 pieces the coin's gap is {g5=0.0023}. The times table rebuilt from one piece is the same table (third check). No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** जिस तालिका में दोहराव हो, वह थोड़े-से सरल टुकड़ों से लगभग वैसी ही बन जाती है।
> **शब्द का मूल:** सन्निकटन = सम् (भली-भाँति) + निकट (पास) + अन - "ठीक मान के पास पहुँचना" (आधुनिक शब्द)
> **अगला पाठ:** 4.1 कितनी बार में कितनी बार: प्रायिकता। भाग 3 पूर्ण हुआ।
