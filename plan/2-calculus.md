# Part 2: कलन (calculus)

Read `PLAN.md` and `plan/0-shared.md` first. They explain the page layout, the shared pieces, the marks used below (`«…»`, `{key=value}`, "done when") and the rules every lesson follows. Words come from `plan/glossary.md`.

What this part is for: a model learns by asking, for each of its numbers, "if I change you a little, does the error go up or down, and how fast?" This part builds that question from one moving auto-rickshaw up to a whole network.

| Lesson | Folder | Road | One idea |
|---|---|---|---|
| 2.1 इसी क्षण की चाल: अवकलज | `lessons/2-1-derivative/` | main | The slope of a curve at one point |
| 2.2 ढाल निकालने के छोटे नियम: अवकलज के नियम | `lessons/2-2-derivative-rules/` | main | Slopes of the common functions, without measuring |
| 2.3 कड़ी से कड़ी: शृंखला नियम | `lessons/2-3-chain-rule/` | main | Slopes of machines joined in a row multiply |
| 2.4 दो दिशाओं की ढाल: प्रवणता | `lessons/2-4-gradient/` | main | With two inputs, one slope for each, and the arrow they make |
| 2.5 ढलान पर नीचे उतरना: प्रवणता अवरोहण | `lessons/2-5-gradient-descent/` | main | Walk downhill in small steps |
| 2.6 त्रुटि को पीछे की ओर बाँटना: पश्चप्रसार | `lessons/2-6-backpropagation/` | main | Send the error's slope backwards through a network |
| 2.7 छोटे टुकड़ों को जोड़ना: समाकल | `lessons/2-7-integral/` | side | Area under a curve (idea only) |

Lesson 2.1 is built in stage 1 as the sample page. Lessons 2.2 to 2.7 are built in stage 4. Lesson 2.7 ends with the playlist box of `plan/0-shared.md` section 10 (*Essence of calculus*, `PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr`).

Sanskrit note for the part name, shown on the part's row of the map: «कलन = कल् (गिनना) + अन - "गिनने की क्रिया" (शब्द पुराना, यह अर्थ नया)».

---

## 2.1 इसी क्षण की चाल: अवकलज

- Folder: `lessons/2-1-derivative/` · Stage 1 · Main road
- Title: «इसी क्षण की चाल: अवकलज». Line under it: «अवकलज · derivative · डेरिवेटिव»
- Time line: «लगभग 25 मिनट करने में, 17 मिनट देखने में»

### 1. Goal and what it needs

After this lesson the reader can say what a derivative is (the slope of a curve at one point, which is the rate of change at one instant), can find one from numbers by making a gap smaller and smaller, and no longer mixes up the height of a graph with its slope.

Needs 1.1 (function, graph) and 1.2 (slope of a line). Part 1 is built after this lesson, so 2.1 carries its own reminder card above the question. The card shows its question first; a tap opens the rest:

> **याद कीजिए: सीधी रेखा की ढाल कैसे निकालते हैं?**
> ग्राफ़ (graph) का हर बिंदु दो संख्याएँ बताता है: आड़ी रेखा पर समय, खड़ी रेखा पर दूरी।
> ढाल (slope) = ऊपर की दूरी ÷ आगे की दूरी। बिंदु (1, 2) से (3, 8) तक: 6 ऊपर, 2 आगे, इसलिए ढाल {rem=3} है।

The card has a small fixed drawing of that staircase (2 across, 6 up). Its link «पूरा पाठ: 1.2» reads «शीघ्र आ रहा है» until part 1 is built.

### 2. Opening question (प्रश्न)

> एक ऑटो-रिक्शा खड़ी थी। फिर वह चली और उसकी चाल बढ़ती गई। पहले 3 सेकंड में वह 9 मीटर चली।
> ठीक 3 सेकंड पूरे होने के क्षण पर उसका स्पीडोमीटर कितनी चाल दिखा रहा था? पहले अनुमान लगाइए।

Three guess buttons: «3 मीटर प्रति सेकंड», «6 मीटर प्रति सेकंड», «9 मीटर प्रति सेकंड» (the right answer and two named mistakes: 3 is the average over the 3 seconds, 9 is the distance). After the tap the card shrinks to «आपका अनुमान: …» and says nothing about right or wrong. The verdict comes in step 5 of "क्या हुआ".

### 3. Experiment (प्रयोग)

**The trip (invented numbers).** One short ride of 8 seconds, `s = trip(t)` in metres:

- from 0 to 4 seconds the auto speeds up: `s = t²`;
- from 4 to 6 seconds it brakes: `s = 16 + 8(t − 4) − 2(t − 4)²`;
- from 6 seconds on it stands still: `s = 24`.

The curve is smooth: the slope is 8 on both sides of t = 4 and 0 on both sides of t = 6. `trip` is defined in this lesson's `lesson.js` (it belongs to this lesson only).

**Picture.** One stage with two graphs that share the time axis.

- Upper graph: time `t` from 0 to 8 seconds (a tick each second), distance `s` from 0 to 25 metres (a tick each 5). The curve `s = trip(t)` in the output colour, thick. Axis names inside the picture: «समय t (सेकंड)», «दूरी s (मीटर)». Three short handwritten notes (Kalam) along the curve: «तेज़ होती है», «ब्रेक», «खड़ी है».
- Point **P** on the curve at time `t` (input ring, the handle) and point **Q** on the curve at time `t + h` (small filled dot), both with their letters.
- The straight line through P and Q, drawn across the whole graph in the slope colour, dashed: the secant.
- A staircase from P to Q in the slope colour: a flat piece labelled «h» and a standing piece labelled «दूरी का अंतर».
- A round lens (about 96 px) in the free top-left corner, shown when `h ≤ 0.1`. On a phone 0.1 second is under 5 px wide and 0.01 is under 1 px, so without the lens nothing would be seen to move. The lens shows the curve and the line near P, enlarged so that Q always sits a quarter of the lens away from P. Label: «P के पास का बड़ा चित्र». As `h` shrinks, the curve inside the lens looks straighter and the line lies along it.
- Lower strip: the same time axis; slope from 0 to 10, named «ढाल = चाल (मीटर प्रति सेकंड)». It is closed at first and opens when task 1 is done; from then on the upper graph takes about 62% of the stage height and the strip the rest. A hollow dot at (`t`, current slope) follows the reader. While `h ≤ 0.01`, every visited `t` leaves a filled dot that stays (the trail).

**What the reader moves** (three controls).

1. **P**: «बिंदु P को पकड़कर खिसकाइए». `t` runs from 0 to 7 in steps of 0.1 (the handle follows only the left-right movement of the finger). Keys: ← → move 0.1; with Shift, 1; Home and End go to 0 and 7.
2. **h chips** under the stage: «h = 1», «0.5», «0.1», «0.01», «0.001». One is always chosen. On a press Q slides along the curve to its new place (it jumps when motion is reduced). `h` can never be 0, and Q is not dragged: its useful positions are too close for a finger.
3. «पहले जैसा» returns to the start and clears the trail.

**State.** `START = { t: 1, h: 1, marks: [] }`. `marks` is the list of `t` values (one decimal) visited while `h ≤ 0.01`.

`derive(state)` gives `p = [t, trip(t)]`, `q = [t + h, trip(t + h)]`, `rise = q[1] − p[1]`, `run = h`, `slope = rise ÷ run`, and `dots = marks.map(m => [m, secantSlope(trip, m, 0.01)])`.

**Read-outs above the picture** (label form, tabular digits, same frame as the finger):

> t: `t` सेकंड · h: `h` सेकंड
> दूरी का अंतर: `rise` मीटर
> ढाल: `slope` मीटर प्रति सेकंड

Formats (`formatShort`): `t` 1 decimal, `h` up to 3, `rise` up to 6, `slope` up to 3.

Small line under the stage: «काल्पनिक संख्याएँ: ऑटो 4 सेकंड तक तेज़ होती है, 2 सेकंड ब्रेक लगाती है और 24 मीटर पर रुक जाती है।»

**Three tasks** (reach a target; predict, then test; find the limit).

| # | Task text | Done when | Witness (states in order) | Line shown when done |
|---|---|---|---|---|
| 1 | «P को t = 3 पर रखिए। अब h को छोटा करते जाइए और देखिए कि ढाल किस संख्या के पास ठहरती है।» | `t === 3 && h <= 0.01` | `{t:3,h:1}`, `{t:3,h:0.1}`, `{t:3,h:0.01}` | «कार्य 1 पूर्ण: ढाल {a1=7}, {a05=6.5}, {a01=6.1}, {a001=6.01} होती गई। वह 6 के पास ठहरती है। 3 सेकंड के क्षण पर चाल 6 मीटर प्रति सेकंड है।» |
| 2 | «अब ऑटो ब्रेक लगा रही है। t = 5 पर ढाल कितनी होगी? पहले चुनिए, फिर P को वहाँ ले जाकर जाँचिए।» with prediction chips «लगभग 4», «लगभग 6», «लगभग 8» | `memo.predicted !== undefined && t === 5 && h <= 0.01` | predicted `4`; `{t:5,h:0.01}` | By prediction. 4: «कार्य 2 पूर्ण: ढाल {b5=3.98}, अर्थात् लगभग 4, जैसा आपने चुना था। ब्रेक लगने पर वक्र कम खड़ा है, इसलिए ढाल घटी।» 6: «कार्य 2 पूर्ण: ढाल {b5=3.98} निकली, लगभग 4। ढाल 6 तो t = 3 पर थी, जब ऑटो तेज़ हो रही थी।» 8: «कार्य 2 पूर्ण: ढाल {b5=3.98} निकली, लगभग 4। ढाल 8 तो t = 4 पर थी; ब्रेक लगने के बाद वह घटने लगी।» |
| 3 | «वह क्षण खोजिए जब ऑटो सबसे दूर है, पर उसकी चाल 0 है।» | `t >= 6 && Math.abs(slope) < 1e-9` | `{t:6.5,h:0.01}` | «कार्य 3 पूर्ण: यहाँ दूरी {s6=24} मीटर है, पर ढाल 0 है: ऑटो खड़ी है। ढाल ऊँचाई नहीं है। ढाल बताती है कि ऊँचाई कितनी तेज़ी से बदल रही है।» |

Hints (the «संकेत» button of each task): 1 «नीचे h के बटन दबाइए: 0.5, फिर 0.1, फिर 0.01।» · 2 «पहले तीन में से एक अनुमान चुनिए। फिर P को 5 पर ले जाइए और h = 0.01 रखिए।» · 3 «ऊपर के ग्राफ़ में वह भाग देखिए जहाँ वक्र सपाट है।»

When task 3 is done, the strip draws the whole speed line through the trail in the slope colour (it rises from 0 to 8, falls back to 0, then stays flat) with the note «चाल का ग्राफ़».

**क्या हुआ** (five steps in the step player; each sets the state and lights one part of the picture).

1. State `{t:3, h:1}`; lights P, Q and the line.
   > वक्र पर दो बिंदु लिए: P और Q। उनसे होकर जाती सीधी रेखा **छेदक रेखा** (secant) है। उसकी ढाल बताती है कि उस बीच ऑटो की औसत चाल कितनी रही: {a1=7} मीटर प्रति सेकंड।
2. State `{t:3, h:0.01}`; lights the staircase and the lens.
   > Q को P के पास लाते गए। ढाल {a1=7} से {a01=6.1}, फिर {a001=6.01} हुई। अंतर जितना छोटा, ढाल उतनी ही 6 के पास।
3. Same state; draws the line that touches the curve at P.
   > जिस संख्या के पास ढाल ठहरती है, वही उस क्षण की चाल है। इसका नाम **अवकलज** (derivative) है। ग्राफ़ पर यह P पर वक्र की ढाल है। वहाँ वक्र को छूती रेखा **स्पर्श रेखा** (tangent) है।
4. State `{t:6.5, h:0.01}`; lights the strip.
   > हर क्षण की अपनी ढाल है। नीचे की पट्टी में वे सब बिंदु हैं: चाल पहले बढ़ी, ब्रेक पर घटी, फिर 0 हो गई। ऊपर का ग्राफ़ दूरी दिखाता है, नीचे का चाल। अर्थात् अवकलज स्वयं भी एक फलन है।
5. Shows the opening guess again. One of four lines:
   - guessed 3: > आपका अनुमान 3 मीटर प्रति सेकंड था। यह पूरे 3 सेकंड की औसत चाल है: 9 ÷ 3 = {avg=3}। आरंभ में चाल कम थी और अंत में अधिक। 3 सेकंड के क्षण पर चाल {d3=6} मीटर प्रति सेकंड थी।
   - guessed 6: > आपका अनुमान 6 मीटर प्रति सेकंड था, और ऑटो की चाल उस क्षण {d3=6} मीटर प्रति सेकंड ही थी।
   - guessed 9: > आपका अनुमान 9 था। 9 मीटर तय की हुई दूरी है, चाल नहीं। उस क्षण की चाल {d3=6} मीटर प्रति सेकंड थी।
   - no guess made: > 3 सेकंड के क्षण पर चाल {d3=6} मीटर प्रति सेकंड थी: न 3 (वह औसत है), न 9 (वह दूरी है)।

**What the picture shows with all text hidden.** Pulling Q towards P turns the line until it lies along the curve and the slope number settles; the dots below trace the speedometer of the whole ride: up, down, then flat at zero, exactly where the upper curve is highest and level.

**Honesty line** (small, under the stage, after the "invented numbers" line):

> सरल किया गया चित्र: h कभी ठीक 0 नहीं होता। हम केवल देखते हैं कि ढाल किस संख्या के पास ठहरती है।

### 4. Formula (सूत्र)

First the average over a gap, then the derivative. TeX (macros of `plan/0-shared.md` section 8):

```
\slp{\hi{औसत ढाल}} = \dfrac{\out{s(t+h)} - \out{s(t)}}{h}
```

```
\slp{\dfrac{ds}{dt}} = \lim_{h \to 0} \dfrac{\out{s(t+h)} - \out{s(t)}}{h}
```

> **ऐसे पढ़िए:** डी एस बाई डी टी बराबर सीमा, जब एच शून्य की ओर जाता है: ऊपर, टी धन एच पर एस, ऋण एस टी; नीचे एच।
>
> समय में बहुत छोटा अंतर लीजिए। उतने में दूरी जितनी बदली, उसे समय के अंतर से भाग दीजिए। अंतर जितना छोटा, उत्तर उतना ही उस क्षण की चाल के पास।

**हर प्रतीक का अर्थ**

| Symbol | Meaning shown on the page |
|---|---|
| `t` | समय, सेकंड में: इनपुट |
| `s(t)` | t सेकंड में तय दूरी, मीटर में: आउटपुट |
| `h` | समय का छोटा अंतर |
| `s(t+h) − s(t)` | उतने समय में दूरी का अंतर |
| `ds/dt` | अवकलज: t के बदलने पर s के बदलने की दर। ‘ds’ एक साथ पढ़िए: s में बहुत छोटा अंतर। इसी को f′(x) भी लिखते हैं: «एफ़ डैश एक्स» |
| `lim h → 0` | सीमा (limit): h को शून्य के पास, और पास लाने पर ढाल जिस संख्या के पास ठहरे। h कभी ठीक शून्य नहीं होता |

**इन संख्याओं के साथ** (each `\val` follows the experiment's state; the fallbacks are the values at `{t:3, h:0.01}`):

```
\dfrac{\out{\val{sq}{9.0601}} - \out{\val{sp}{9}}}{\val{h}{0.01}} = \slp{\val{slope}{6.01}}
```

### 5. By hand (हाथ से)

**Worked example** (one line per press of «अगली पंक्ति दिखाइए»).

> पहले 4 सेकंड में ऑटो का नियम s = t² है। t = 3 सेकंड के क्षण पर उसकी चाल निकालिए।

1. > P पर दूरी: s(3) = 3 × 3 = {s3=9} मीटर।
2. > थोड़ा आगे, h = 0.1 लेकर: s(3.1) = 3.1 × 3.1 = {s31=9.61} मीटर।
3. > दूरी का अंतर: {s31=9.61} − {s3=9} = {d01=0.61} मीटर। समय का अंतर 0.1 सेकंड।
4. > औसत ढाल: {d01=0.61} ÷ 0.1 = {a01=6.1} मीटर प्रति सेकंड।
5. > और पास, h = 0.01 लेकर: s(3.01) = {s301=9.0601} मीटर। अंतर {d001=0.0601} मीटर। ढाल: {d001=0.0601} ÷ 0.01 = {a001=6.01} मीटर प्रति सेकंड।
6. > h = 1, 0.1 और 0.01 पर ढाल {a1=7}, {a01=6.1} और {a001=6.01} आई। ये 6 के पास ठहरती हैं। इसलिए t = 3 पर अवकलज {d3=6} मीटर प्रति सेकंड है, अर्थात् {kmh=21.6} किलोमीटर प्रति घंटा।

**Practice** (a different story; `PRACTICE.make(seed)` gives a new time on each press of «एक और प्रश्न»).

> ऊँची इमारत की छत से एक गेंद छोड़ी गई। t सेकंड में वह लगभग 5t² मीटर गिरती है। t = 3 सेकंड के क्षण पर उसकी चाल निकालिए।
> (क) h = 0.1 लेकर औसत ढाल निकालिए।
> (ख) उस क्षण का अवकलज कितना है?

Small note under it: «5t² एक अच्छा अनुमान है; ठीक मान 4.9t² के पास है।»

(क) is a typed number: right answer {pa=30.5}. (ख) is four buttons: «{pavg=15}», «{pdv=30}», «{pa=30.5}», «{ps=45}»; right answer {pdv=30}.

Replies to named mistakes in (क):

| Typed | Reply |
|---|---|
| {pd=3.05} | «यह दूरी का अंतर है। इसे h = 0.1 से भाग देना बाकी है।» |
| {ps1=48.05} | «यह 3.1 सेकंड तक गिरी दूरी है, ढाल नहीं। इसमें से 3 सेकंड की दूरी घटाइए, फिर 0.1 से भाग दीजिए।» |
| {pdv=30} | «यह अवकलज है, जब h बहुत छोटा हो। h = 0.1 पर उत्तर इससे थोड़ा अधिक आता है।» |
| {pno5=6.1} | «5 से गुणा करना रह गया: दूरी 5t² है, t² नहीं।» |
| anything else | «फिर प्रयास कीजिए: 3.1 सेकंड की दूरी में से 3 सेकंड की दूरी घटाइए, फिर उसे 0.1 से भाग दीजिए।» |

Replies in (ख): {pavg=15} → «15 तो पूरे 3 सेकंड की औसत चाल है: 45 ÷ 3। उस क्षण की चाल के लिए h छोटा कीजिए।» · {pa=30.5} → «30.5 तो h = 0.1 की औसत ढाल है। h को और छोटा कीजिए: ढाल किस संख्या के पास ठहरती है?» · {ps=45} → «45 मीटर गिरी हुई दूरी है, चाल नहीं।»

Full solution (opens after a right answer, or on «हल दिखाइए»):

> 3 सेकंड में दूरी: 5 × 3 × 3 = {ps=45} मीटर। 3.1 सेकंड में: 5 × 3.1 × 3.1 = {ps1=48.05} मीटर।
> अंतर {pd=3.05} मीटर। औसत ढाल: {pd=3.05} ÷ 0.1 = {pa=30.5} मीटर प्रति सेकंड।
> h = 0.01 पर ढाल {pa2=30.05} आती है। संख्याएँ 30 के पास ठहरती हैं, इसलिए अवकलज {pdv=30} मीटर प्रति सेकंड है।

`PRACTICE.make(seed)`: time `T = [3, 1, 4][(seed − 1) % 3]`; distance `5T²`; answers: (क) `secantSlope(ball, T, 0.1)` = 10T + 0.5, (ख) `derivative(ball, T)` = 10T; the texts above take their numbers from the generated question. T = 2 is left out on purpose: there the distance and the speed are both 20, which hides the difference between height and slope.

### 6. Where it is used in AI (AI में कहाँ)

Model map with the station `slopes` lit.

> सीखते समय मॉडल अपनी हर संख्या के लिए एक ही प्रश्न पूछता है: «इस **प्राचल** (parameter) को थोड़ा बढ़ाऊँ, तो **हानि** (loss) बढ़ेगी या घटेगी, और कितनी?»
> इसका उत्तर अवकलज है: प्राचल के बदलने पर हानि के बदलने की दर।
> ढाल ऊपर की ओर हो, तो प्राचल घटाया जाता है। ढाल नीचे की ओर हो, तो बढ़ाया जाता है। ढाल जितनी बड़ी, परिवर्तन उतना बड़ा।
> मुख्य पृष्ठ की मशीन में «w की ढाल» और «b की ढाल» यही अवकलज हैं।

The last sentence links to the home page. Plain meanings at first use come through the glossary pop-ups: प्राचल «मॉडल की सीखी जाने वाली संख्या», हानि «एक संख्या जो बताती है कि मॉडल कितना चूका».

### 7. Videos (वीडियो)

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है |
|---|---|---|---|---|---|---|---|
| main, Hindi | `1OgbZOmj-DQ` | Derivative as a concept [Hindi] \| Limits and derivatives \| Class XI \| Mathematics \| Khan Academy | Khan Academy India - Hindi medium | हिंदी | 9:28 | 0:00 to 7:40 | «देखिए कि दूसरा बिंदु पास आते-आते छेदक रेखा स्पर्श रेखा बन जाती है। इस वीडियो में ढाल को ‘प्रवणता’ कहा गया है।» |
| main, animated | `9vKqVkMQHKk` | The paradox of the derivative \| Chapter 2, Essence of calculus | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 16:50 | 0:00 to 9:44 | «सोचिए कि एक ही क्षण पर गाड़ी की चाल कैसे हो सकती है। फिर dt को छोटा होते देखिए।» |
| extra | `l030s9juTRs` | Derivative as slope of curve (Hindi) | Khan Academy India | हिंदी | 7:15 | whole | «दो हल किए हुए प्रश्न, अभ्यास के लिए।» |
| extra | `WUvTyaaNkzM` | The essence of calculus | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 17:05 | whole | «पूरे कलन की एक झलक, वृत्त के क्षेत्रफल से।» |

Evidence while planning: both mains were read as transcripts (not watched); titles and lengths from a metadata tool on 2026-12-23. The two end times (7:40, where notation and limits begin; 9:44) are to confirm by watching. The brief's Hindi pick `l030s9juTRs` assumes the idea is already known, so it became an extra.

### 8. Check (जाँच)

**Q1** (work it out).
> s = t² पर t = 2 और h = 0.1 लीजिए। औसत ढाल कितनी है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=4.1} | yes | «s(2.1) = {q1s=4.41} और s(2) = {q1p=4}। अंतर {q1d=0.41} है, और {q1d=0.41} ÷ 0.1 = {q1=4.1} मीटर प्रति सेकंड।» |
| {q1lim=4} | no | «4 अवकलज है: h बहुत छोटा होने पर ढाल यहाँ ठहरती है। h = 0.1 पर उत्तर इससे थोड़ा अधिक है।» |
| {q1d=0.41} | no | «यह केवल दूरी का अंतर है। इसे h = 0.1 से भाग देना बाकी है।» |
| {q1s=4.41} | no | «यह s(2.1) है: दूरी, ढाल नहीं।» |

**Q2** (height is not slope).
> t = 7 सेकंड पर ऑटो 24 मीटर दूर खड़ी है। उस क्षण का अवकलज कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| «0 मीटर प्रति सेकंड» | yes | «ऑटो खड़ी है, इसलिए दूरी बदल नहीं रही। ग्राफ़ वहाँ सपाट है, और सपाट रेखा की ढाल 0 होती है।» |
| «24 मीटर प्रति सेकंड» | no | «24 मीटर दूरी है: ग्राफ़ की ऊँचाई। अवकलज ऊँचाई नहीं, ढाल है, और वहाँ ग्राफ़ सपाट है।» |
| «{avg7=3.43} मीटर प्रति सेकंड» | no | «यह 24 ÷ 7 है: पूरी यात्रा की औसत चाल। अवकलज एक क्षण की चाल है, और उस क्षण ऑटो खड़ी है।» |

**Q3** (reading the symbol).
> ds/dt को कैसे पढ़ते हैं, और इसका अर्थ क्या है?

| Option | Right? | Explanation shown |
|---|---|---|
| «डी एस बाई डी टी: समय के बहुत छोटे अंतर में दूरी का जो अंतर आए, उसे समय के उसी अंतर से भाग दीजिए।» | yes | «यही अवकलज है: उस क्षण पर दूरी के बदलने की दर।» |
| «d गुणा s, भाग d गुणा t। ऊपर-नीचे का d कट जाता है और s ÷ t बचता है।» | no | «यहाँ d कोई संख्या नहीं है जिसे काटा जाए। ‘ds’ एक साथ पढ़िए: s में बहुत छोटा अंतर।» |
| «कुल दूरी भाग कुल समय।» | no | «वह पूरी यात्रा की औसत चाल है। ds/dt एक ही क्षण की चाल बताता है।» |

### 9. Known answers for the tests

Functions: `sq` = `square` and `slopeBetween` from `functions.js`; `secantSlope`, `derivative` from `calculus.js`; `trip` and `ball = t => 5 * t * t` from this lesson's `lesson.js`.

| Key | Call | Value | Shown as |
|---|---|---|---|
| rem | `slopeBetween([1, 2], [3, 8])` | 3 | 3 |
| a1, a05, a01, a001 | `secantSlope(trip, 3, h)` for h = 1, 0.5, 0.1, 0.01 | 7, 6.5, 6.1, 6.01 | same |
| d3 | `derivative(trip, 3)` | 6 | 6 |
| avg | `trip(3) / 3` | 3 | 3 |
| kmh | `derivative(trip, 3) * 3.6` | 21.6 | 21.6 |
| s3, s31, s301 | `trip(3)`, `trip(3.1)`, `trip(3.01)` | 9, 9.61, 9.0601 | same |
| d01, d001 | `trip(3.1) − trip(3)`, `trip(3.01) − trip(3)` | 0.61, 0.0601 | same |
| b5 | `secantSlope(trip, 5, 0.01)` | 3.98 | 3.98 |
| s6 | `trip(6.5)` | 24 | 24 |
| avg7 | `trip(7) / 7` | 3.428571… | 3.43 |
| ps, ps1, pd | `ball(3)`, `ball(3.1)`, `ball(3.1) − ball(3)` | 45, 48.05, 3.05 | same |
| pa, pa2, pdv | `secantSlope(ball, 3, 0.1)`, `secantSlope(ball, 3, 0.01)`, `derivative(ball, 3)` | 30.5, 30.05, 30 | same |
| pavg, pno5 | `ball(3) / 3`, `secantSlope(sq, 3, 0.1)` | 15, 6.1 | same |
| q1, q1s, q1p, q1d, q1lim | `secantSlope(sq, 2, 0.1)`, `sq(2.1)`, `sq(2)`, `sq(2.1) − sq(2)`, `derivative(sq, 2)` | 4.1, 4.41, 4, 0.41, 4 | same |

All are shown with `formatShort(x, 4)` except `avg7` (2 places). Raw results carry tiny floating-point tails (`secantSlope(sq, 3, 0.1)` is 6.100000000000012), so tests compare after rounding to 6 places.

Given (in `GIVEN`): the times 2, 3, 5, 7 and the gaps 1, 0.5, 0.1, 0.01, 0.001; 9 metres in 3 seconds (the question); the trip's rule numbers 4, 6, 8, 16, 2, 24; the ball's 5 and 4.9; the reminder's points (1, 2) and (3, 8) with 6 up and 2 across; the prediction choices 4, 6, 8; 45 ÷ 3 and 24 ÷ 7 as written in two explanations.

More checks for `lesson.test.js`:

- `trip`: values at t = 0, 1, 2, 3, 4, 5, 5.5, 6, 7, 8 are 0, 1, 4, 9, 16, 22, 23.5, 24, 24, 24.
- `secantSlope(trip, t, 0.01)` for t = 0 … 7: 0.01, 2.01, 4.01, 6.01, 7.98, 3.98, 0, 0. `derivative(trip, t)` at t = 1, 2, 3, 4.5, 5, 6.5: 2, 4, 6, 6, 4, 0.
- At t = 5: h = 1, 0.5, 0.1, 0.01, 0.001 give 2, 3, 3.8, 3.98, 3.998. At t = 6 and t = 7 every h gives exactly 0. `secantSlope(trip, 5.9, 0.1)` is 0.2 (so task 3 is not done at 5.9).
- From behind at t = 3 (not shown on the page): h = −1, −0.1, −0.01 give 5, 5.9, 5.99.
- `derive({ t: 3, h: 0.01, marks: [] })` gives `rise` 0.0601 and `slope` 6.01.
- No task is done at `START`. Each witness completes its task. Task 1 is not done at `{t:3,h:0.1}` or `{t:2,h:0.01}`. Task 2 is not done without a prediction. Task 3 is not done at `{t:5.9,h:0.1}`.
- `t` reached by repeated 0.1 steps is rounded to one decimal after each step, so `t === 3` and `t >= 6` hold exactly.
- The chips can set `h` only to 1, 0.5, 0.1, 0.01 or 0.001. A trail dot is added only while `h ≤ 0.01`.
- Practice: seeds 1, 2, 3 give T = 3, 1, 4 with answers (30.5, 30), (10.5, 10), (40.5, 40). The checker accepts 30.5, `३०.५` and 30.50; it names the mistake for 3.05, 48.05, 30 and 6.1.

### 10. Closing (एक पंक्ति में)

> **एक पंक्ति में:** अवकलज बताता है कि ठीक एक क्षण पर कोई मात्रा किस दर से बदल रही है; ग्राफ़ पर यह उस बिंदु पर वक्र की ढाल है।
>
> **शब्द का मूल:** अवकलज = अवकल (अव + कल्, गिनना) + ज (से जन्मा) - "अवकलन से मिला फलन" (आधुनिक शब्द)
>
> **अगला पाठ:** 2.2 ढाल निकालने के छोटे नियम: बिना नापे ढाल कैसे निकालें।

Until stage 4 is built, the next-lesson link reads «शीघ्र आ रहा है», and the page offers the home page instead.
