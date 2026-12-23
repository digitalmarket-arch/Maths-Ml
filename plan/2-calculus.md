# Part 2: कलन (calculus)

Read `PLAN.md` and `plan/0-shared.md` first. They explain the page layout, the shared pieces, the marks used below (`«…»`, `{key=value}`, "done when") and the rules every lesson follows. Words come from `plan/glossary.md`.

What this part is for: a model learns by asking, for each of its numbers, "if I change you a little, does the error go up or down, and how fast?" This part builds that question from one moving auto-rickshaw up to a whole network.

| Lesson | Folder | Road | One idea |
|---|---|---|---|
| 2.1 इसी क्षण की चाल: अवकलज | `lessons/2-1-derivative/` | main | The slope of a curve at one point |
| 2.2 ढाल निकालने के छोटे नियम | `lessons/2-2-derivative-rules/` | main | Slopes of the common functions, without measuring |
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
- A round lens (about 96 px) in the free top-left corner, shown when `h ≤ 0.1`. On a phone 0.1 second is under 5 px wide and 0.01 is under 1 px, so without the lens nothing would be seen to move. The lens shows the curve and the line near P, enlarged so that Q always sits a quarter of the lens away from P. Label, in two short lines to the right of the lens: «P के पास का बड़ा चित्र». As `h` shrinks, the curve inside the lens looks straighter and the line lies along it.
- Lower strip: the same time axis; slope from 0 to 10, named «ढाल = चाल (मीटर प्रति सेकंड)». It is closed at first and opens when task 1 is done; from then on the upper graph takes about 62% of the stage height and the strip the rest. A hollow dot at (`t`, current slope) follows the reader. While `h ≤ 0.01`, every visited `t` leaves a filled dot that stays (the trail).

**What the reader moves** (three controls). First line of the section: «बिंदु P को पकड़कर खिसकाइए। बिंदु Q उससे h सेकंड आगे है। h को चित्र के नीचे के बटनों से बदलिए।»

1. **P**: `t` runs from 0 to 7 in steps of 0.1 (the handle follows only the left-right movement of the finger). Keys: ← → move 0.1; with Shift, 1; Home and End go to 0 and 7.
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
| 2 | «अब ऑटो ब्रेक लगा रही है। t = 5 पर ढाल कितनी होगी? पहले चुनिए, फिर P को वहाँ ले जाकर जाँचिए।» with prediction chips «लगभग 4», «लगभग 6», «लगभग 8» | `memo.predicted !== undefined && t === 5 && h <= 0.01` | predicted `4`; `{t:5,h:0.01}` | By prediction. 4: «कार्य 2 पूर्ण: ढाल {b5=3.98}, अर्थात् लगभग 4, जैसा आपने चुना था। ब्रेक लगने पर वक्र कम खड़ा है, इसलिए ढाल घटी।» 6: «कार्य 2 पूर्ण: ढाल {b5=3.98} निकली, अर्थात् 4 के पास। ढाल 6 तो t = 3 पर थी, जब ऑटो तेज़ हो रही थी।» 8: «कार्य 2 पूर्ण: ढाल {b5=3.98} निकली, अर्थात् 4 के पास। ढाल 8 तो t = 4 पर थी। ब्रेक लगने के बाद वह घटने लगी।» |
| 3 | «वह क्षण खोजिए जब ऑटो सबसे दूर है, पर उसकी चाल 0 है।» | `t >= 6 && Math.abs(slope) < 1e-9` | `{t:6.5,h:0.01}` | «कार्य 3 पूर्ण: यहाँ दूरी {s6=24} मीटर है, पर ढाल 0 है: ऑटो खड़ी है। ढाल ऊँचाई नहीं है। ढाल बताती है कि ऊँचाई कितनी तेज़ी से बदल रही है।» |

Hints (the «संकेत» button of each task): 1 «चित्र के नीचे h के बटन दबाइए: 0.5, फिर 0.1, फिर 0.01 वाला।» · 2 «पहले तीन में से एक अनुमान चुनिए। फिर P को 5 पर ले जाइए और h = 0.01 रखिए।» · 3 «ऊपर के ग्राफ़ में वह भाग देखिए जहाँ वक्र सपाट है।»

When task 3 is done, the strip draws the whole speed line through the trail in the slope colour (it rises from 0 to 8, falls back to 0, then stays flat) with the note «चाल का ग्राफ़».

**क्या हुआ** (five steps in the step player; each sets the state and lights one part of the picture).

1. State `{t:3, h:1}`; lights P, Q and the line.
   > वक्र पर दो बिंदु P और Q लिए। उनसे होकर जाती सीधी रेखा **छेदक रेखा** (secant) है। उसकी ढाल बताती है कि उस बीच ऑटो की औसत चाल कितनी रही: {a1=7} मीटर प्रति सेकंड।
2. State `{t:3, h:0.01}`; lights the staircase and the lens.
   > Q को P के पास लाते गए। ढाल {a1=7} से {a01=6.1}, फिर {a001=6.01} हुई। अंतर जितना छोटा, ढाल उतनी ही 6 के पास।
3. Same state; draws the line that touches the curve at P.
   > जिस संख्या के पास ढाल ठहरती है, वही उस क्षण की चाल है। इसका नाम **अवकलज** (derivative) है। ग्राफ़ पर यह P पर वक्र की ढाल है। वहाँ वक्र को छूती रेखा **स्पर्श रेखा** (tangent) है।
4. State `{t:6.5, h:0.01}`; lights the strip.
   > हर क्षण की अपनी ढाल है। नीचे की पट्टी में वे सब बिंदु हैं: चाल पहले बढ़ी, ब्रेक पर घटी, फिर 0 हो गई। ऊपर का ग्राफ़ दूरी दिखाता है, नीचे का चाल। अर्थात् अवकलज स्वयं भी एक फलन है।
5. Shows the opening guess again. One of four lines:
   - guessed 3: > आपका अनुमान 3 मीटर प्रति सेकंड था। यह पूरे 3 सेकंड की औसत चाल है: 9 ÷ 3 = {avg=3} मीटर प्रति सेकंड। आरंभ में चाल कम थी और अंत में अधिक। 3 सेकंड के क्षण पर चाल {d3=6} मीटर प्रति सेकंड थी।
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

Small note under it: «5t² एक अच्छा अनुमान है। ठीक मान 4.9t² के पास है।» Hint: «3 और 3.1 सेकंड की दूरी अलग-अलग निकालिए। फिर उनके अंतर को 0.1 से भाग दीजिए।»

(क) is a typed number: right answer {pa=30.5}. (ख) is four buttons: «{pavg=15}», «{pdv=30}», «{pa=30.5}», «{ps=45}»; right answer {pdv=30}.

Replies to named mistakes in (क):

| Typed | Reply |
|---|---|
| {pd=3.05} | «यह दूरी का अंतर है। इसे h = 0.1 से भाग देना शेष है।» |
| {ps1=48.05} | «यह 3.1 सेकंड तक गिरी दूरी है, ढाल नहीं। इसमें से 3 सेकंड की दूरी घटाइए, फिर 0.1 से भाग दीजिए।» |
| {pdv=30} | «यह अवकलज है, जब h बहुत छोटा हो। h = 0.1 पर उत्तर इससे थोड़ा अधिक आता है।» |
| {pno5=6.1} | «5 से गुणा करना रह गया: दूरी 5t² है, t² नहीं।» |
| anything else | «फिर प्रयास कीजिए: 3.1 सेकंड की दूरी में से 3 सेकंड की दूरी घटाइए, फिर उसे 0.1 से भाग दीजिए।» |

Replies in (ख): {pavg=15} → «45 ÷ 3 = 15 तो पूरे 3 सेकंड की औसत चाल है। उस क्षण की चाल के लिए h छोटा कीजिए।» · {pa=30.5} → «30.5 तो h = 0.1 की औसत ढाल है। h को और छोटा कीजिए: ढाल किस संख्या के पास ठहरती है?» · {ps=45} → «45 मीटर गिरी हुई दूरी है, चाल नहीं।»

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

The last sentence links to the home page. Plain meanings at first use come through the glossary pop-ups: प्राचल «मॉडल की सीखी जाने वाली संख्या», हानि «उत्तर कितना बुरा, इसकी एक संख्या».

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
| {q1=4.1} | yes | «s(2.1) = {q1s=4.41} और s(2) = {q1p=4} है। अंतर {q1d=0.41} है, और {q1d=0.41} ÷ 0.1 = {q1=4.1} मीटर प्रति सेकंड।» |
| {q1lim=4} | no | «4 अवकलज है: h बहुत छोटा होने पर ढाल यहाँ ठहरती है। h = 0.1 पर उत्तर इससे थोड़ा अधिक है।» |
| {q1d=0.41} | no | «यह केवल दूरी का अंतर है। इसे h = 0.1 से भाग देना शेष है।» |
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
| «d गुणा s को d गुणा t से भाग। ऊपर-नीचे का d कट जाता है और s ÷ t बचता है।» | no | «यहाँ d कोई संख्या नहीं है जिसे काटा जाए। ‘ds’ एक साथ पढ़िए: s में बहुत छोटा अंतर।» |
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

> **एक पंक्ति में:** अवकलज बताता है कि ठीक एक क्षण पर कोई मात्रा किस दर से बदल रही है। ग्राफ़ पर यह उस बिंदु पर वक्र की ढाल है।
>
> **शब्द का मूल:** अवकलज = अवकल (अव + कल्, गिनना) + ज (से जन्मा) - "अवकलन से मिला फलन" (आधुनिक शब्द)
>
> **अगले पाठ में:** बिना नापे ढाल कैसे निकालें।

The next lesson itself («2.2 ढाल निकालने के छोटे नियम») stands in the row of neighbours under it. Until stage 4 is built it reads «शीघ्र आ रहा है» there, and the page offers the home page instead.

---

## 2.2 ढाल निकालने के छोटे नियम

- Folder `lessons/2-2-derivative-rules/` · Stage 4 · Main road
- Under the title: «अवकलज के नियम · derivative rules · डेरिवेटिव रूल्स». Time: «लगभग 25 मिनट करने में, 15 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can write the slope of x², of cx + k and of a sum without measuring, knows why the slope of x² is 2x, and knows that eˣ is its own slope. Needs 2.1 and 1.6. Reminder card:

> **याद कीजिए: अवकलज (derivative) क्या है?**
> एक बिंदु पर वक्र की ढाल। 2.1 में x² की ढाल x = 3 पर हमने छोटा अंतर लेकर निकाली थी: 6 के पास।

### 2. Opening question

> एक चौकोर खेत की भुजा 3 मीटर है। हर भुजा थोड़ी-सी बढ़ती है।
> क्षेत्रफल, भुजा की बढ़त का लगभग कितने गुना बढ़ेगा? पहले अनुमान लगाइए।

Buttons: «3 गुना» (one side only), «{sq3=6} गुना» (right), «9 गुना» (the area itself).

### 3. Experiment

**Picture.** View 1, «वर्ग»: a square of side x drawn with its corner at the lower left. The growth is drawn on it: a strip on the right and a strip on top (slope colour, each x long and dx wide) and the small corner square dx × dx (grey). When dx is too small to see, a round lens over the corner shows it 20 times larger, labelled «20 गुना बड़ा करके». View 2, «aˣ का वक्र»: the curve y = aᵗ for t from 0 to 2 (y to 16), a point at t = 1, a tangent there, and two standing bars beside it: «ऊँचाई» and «ढाल».

**Controls.** (1) Handle: the square's side x, 1 to 5, step 1 (view 1), or the base a, 1.5 to 4, step 0.1 (view 2). (2) Chips dx «1», «0.5», «0.1», «0.01» (view 1 only). (3) View chips. Also «पहले जैसा».

`START = { view: 'square', x: 3, dx: 1, a: 2 }`. `derive`: `growth = (x + dx)² − x²`, `ratio = growth ÷ dx` (= 2x + dx), `height = a`, `slope = a × ln a`, `share = ln a`.

**Read-outs:** view 1 «भुजा x: 3», «बढ़त dx: 1», «क्षेत्रफल की बढ़त ÷ dx: 7»; view 2 «आधार a: 2», «ढाल ÷ ऊँचाई: {k2=0.69}».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «भुजा 3 रखिए और dx को 0.01 कीजिए। बढ़त ÷ dx किसके पास पहुँचेगा? पहले चुनिए।» chips «3», «6», «9» | `memo.predicted !== undefined && view === 'square' && x === 3 && dx === 0.01` | predicted 6; `{view:'square', x:3, dx:0.01}` | 6: «कार्य 1 पूर्ण: {r001=6.01} मिला, जैसा आपने चुना था। दो पट्टियाँ हैं, हर एक 3 लंबी।» other: «कार्य 1 पूर्ण: {r001=6.01} मिला। बढ़त दो ओर होती है: 3 लंबी दो पट्टियाँ, इसलिए 6» |
| 2 | «अब ऐसी भुजा खोजिए कि बढ़त ÷ dx लगभग 10 हो जाए (9.95 से 10.05 के बीच)।» | `view === 'square' && Math.abs(ratio - 10) <= 0.05` | `{view:'square', x:5, dx:0.01}` | «कार्य 2 पूर्ण: x = 5 पर {task2=10.01} मिला। हर बार उत्तर 2x के पास आता है।» |
| 3 | «‘aˣ का वक्र’ चुनिए। आधार a ऐसा खोजिए कि ढाल और ऊँचाई बराबर हो जाएँ।» | `view === 'power' && Math.abs(Math.log(a) - 1) < 0.02` | `{view:'power', a:2.7}` | «कार्य 3 पूर्ण: a लगभग 2.7 पर दोनों बराबर हैं। यह वही e है जो पाठ 1.6 में मिला था।» |

Hints: 1 «पहले एक उत्तर चुनिए, फिर dx को 0.01 कीजिए।» · 2 «dx को 0.01 रहने दीजिए और भुजा बदलिए।» · 3 «a को 2 से 3 की ओर ले जाइए। ‘ढाल ÷ ऊँचाई’ 1 होना चाहिए।»

**क्या हुआ**

1. `{view:'square', x:3, dx:1}`; lights the two strips.
   > भुजा बढ़ी तो दो पट्टियाँ जुड़ीं, हर एक की लंबाई x है। इसलिए बढ़त में 2x आता है। कोने का छोटा वर्ग अलग से जुड़ता है।
2. `{view:'square', x:3, dx:0.01}`; lights the corner.
   > dx छोटा करने पर पट्टियाँ {strips=0.06} की हैं, पर कोना केवल {corner=0.0001} का है। कोना पट्टियों से बहुत तेज़ी से लुप्त होता है। बचता है 2x
3. `{view:'square', x:5, dx:0.01}`; lights the read-out.
   > यही **अवकलज का नियम** (derivative rule) है: x² की ढाल 2x होती है। अब हर बार नापना नहीं पड़ता, x रखिए और ढाल पढ़िए।
4. `{view:'power', a:2.7}`; lights the two bars.
   > aˣ की ढाल अपनी ऊँचाई के अनुपात में होती है: a = 2 पर 0.69 गुना, a = 3 पर {k3=1.10} गुना। ठीक 1 गुना a = e पर है। इसलिए eˣ की ढाल स्वयं eˣ है।
5. The guess. All end with: > खेत की भुजा 3 है। इसलिए क्षेत्रफल भुजा की बढ़त का लगभग 2 × 3, अर्थात् 6 गुना बढ़ता है।
   - 6: > आपका अनुमान 6 गुना था, और चित्र भी यही दिखाता है।
   - 3: > आपका अनुमान 3 गुना था। वह एक पट्टी है। खेत दो ओर बढ़ता है।
   - 9: > आपका अनुमान 9 गुना था। 9 तो खेत का क्षेत्रफल है, उसके बढ़ने की दर नहीं।
   - none: > दो पट्टियाँ गिनिए: वही इस प्रश्न का उत्तर है।

Text hidden: two strips grow on the square, the corner vanishes; two bars become equal at one place.
Honesty line: > सरल किया गया चित्र: लेंस में कोना 20 गुना बड़ा दिखाया है। वास्तव में वह पट्टियों के सामने दिखता भी नहीं।

### 4. Formula

```
\slp{\dfrac{d}{dx}\, x^2} = 2x
```

> **ऐसे पढ़िए:** डी बाई डी एक्स, एक्स का वर्ग, बराबर दो एक्स।
>
> x² की ढाल हर बिंदु पर x की दुगुनी है। x = 3 पर ढाल 6 है।

| Symbol | Meaning shown on the page |
|---|---|
| `d/dx` | ‘x के बदलने पर कितनी तेज़ी से’: ढाल निकालने का चिह्न |
| `x²` | वह फलन जिसकी ढाल चाहिए |
| `2x` | उस बिंदु की ढाल |

**The rule slip** («नियमों की पर्ची»), a card on the page, folded in later lessons under the same name (component `ruleSlip`, in `assets/js/components/`): > याद नहीं करना है। यह पर्ची हर उस पाठ में खुलेगी जहाँ इसका काम है।

| फलन | उसकी ढाल | एक पंक्ति में |
|---|---|---|
| निश्चित संख्या k | 0 | «जो बदलता नहीं, उसकी ढाल 0 है।» |
| cx + k | c | «सीधी रेखा की ढाल हर जगह c है।» |
| x² | 2x | «दो पट्टियाँ।» |
| x³ | 3x² | «घन के तीन फलक बढ़ते हैं।» |
| c × f(x) | c × f की ढाल | «बाहर की गुणा वैसी ही रहती है।» |
| f(x) + g(x) | दोनों ढालों का योग | «योग की ढाल, ढालों का योग।» |
| eˣ | eˣ | «ढाल और ऊँचाई बराबर।» |
| ln x | 1/x | «x जितना बड़ा, ढाल उतनी कम।» |
| सिग्मॉइड s | s(1 − s) | «बीच में सबसे अधिक: {sig=0.25}» |
| ReLU | 0 या 1 | «0 से नीचे 0, ऊपर 1» |

### 5. By hand

**Worked example.**
> f(x) = x² + 5x + 7 है। x = 2 पर ढाल निकालिए।

1. > x² की ढाल 2x है। x = 2 पर वह 4 है।
2. > 5x की ढाल 5 है, चाहे x कुछ भी हो।
3. > 7 निश्चित संख्या है, उसकी ढाल 0 है।
4. > योग: 4 + 5 + 0 = {w1=9}
5. > ध्यान दीजिए: f(2) = {w1h=21} है। वह ऊँचाई है, ढाल नहीं।

**Practice.**
> एक दुकान x घंटे काम करे, तो खर्च f(x) = 4x² + 3x + 9 रुपये होता है। x = 2 पर खर्च कितनी तेज़ी से बढ़ रहा है, अर्थात् ढाल कितनी है?

Label: «काल्पनिक संख्याएँ». Right: {p1=19}. Mistakes: {pb=31} → «यह x = 2 पर खर्च है। प्रश्न उसके बढ़ने की दर का है।» · {pa=7} → «बाहर की गुणा 4 छूट गई। 4x² की ढाल 4 × 2x है।» · {pc=28} → «9 निश्चित संख्या है। उसकी ढाल 0 है, उसे मत जोड़िए।» · else → «हर पद की ढाल अलग निकालिए: 4 × 2x, फिर 3, फिर 0»
Solution: > 4x² की ढाल 4 × 2x = 8x है, जो x = 2 पर 16 है। 3x की ढाल 3 और 9 की ढाल 0 है। योग 19 रुपये प्रति घंटा है।

### 6. Where in AI

Station `slopes`.
> सीखने के लिए मॉडल को अपने हर प्राचल की ढाल चाहिए। छोटा अंतर लेकर नापें, तो हर प्राचल के लिए पूरा मॉडल फिर से चलाना पड़ेगा।
> नियम यह काम बचाते हैं: त्रुटि के वर्ग की ढाल, सिग्मॉइड की ढाल, ReLU की ढाल सब इसी पर्ची से आती हैं।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `xx6LdfCKXuE` | Basic derivative rules (Hindi) \| Limits and derivatives \| Class XI \| Mathematics \| Khan Academy | Khan Academy India - Hindi medium | हिंदी | 8:20 | whole | «घात का नियम पकड़िए: घात नीचे लाइए और उसमें से एक घटाइए।» | title only |
| main, animated | `S0_qX4VJhMQ` | Derivative formulas through geometry \| Chapter 3, Essence of calculus | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 17:34 | 1:37 to 7:45 | «देखिए कि वर्ग दो पतली पट्टियों से बढ़ता है: 2x यहीं से आता है।» | transcript read |
| extra | `m2MIpDrF7Es` | What's so special about Euler's number e? \| Chapter 5, Essence of calculus | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 13:50 | 0:00 to 8:48 | «देखिए कि e^t की ढाल उसकी अपनी ऊँचाई के बराबर है।» | transcript read |

### 8. Check

**Q1** > x² की ढाल x = 7 पर कितनी है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=14} | yes | «नियम 2x है: 2 × 7 = 14» |
| {q1v=49} | no | «49 तो x² की ऊँचाई है। ढाल 2x होती है।» |
| «7» | no | «यह एक ही पट्टी है। वर्ग दो ओर बढ़ता है, इसलिए 2x लेते हैं।» |

**Q2** > नियम f(x) = x² + 100 में 100 जोड़ने से x = 3 पर ढाल पर क्या प्रभाव पड़ता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «कोई नहीं, ढाल 6 ही रहती है» | yes | «पूरा वक्र 100 ऊपर सरक गया। उसका झुकाव वही रहा।» |
| «ढाल 106 हो जाती है» | no | «निश्चित संख्या की ढाल 0 है। वह ऊँचाई बढ़ाती है, ढाल नहीं।» |
| «ढाल 100 गुना हो जाती है» | no | «100 जोड़ा गया है, गुणा नहीं किया गया। केवल गुणा ढाल को बदलता।» |

**Q3** > eˣ की विशेषता क्या है?

| Option | Right? | Explanation shown |
|---|---|---|
| «उसकी ढाल हर जगह उसकी ऊँचाई के बराबर है» | yes | «इसीलिए आधार e लेने पर सूत्र छोटे रहते हैं। 2ˣ में हर बार 0.69 का गुणा साथ चलता।» |
| «उसकी ढाल हर जगह 1 है» | no | «ऐसा x में होता है। eˣ जितना ऊँचा, उतना ही खड़ा होता जाता है।» |
| «उसकी ढाल 2x है» | no | «वह x² का नियम है। यहाँ x घातांक में बैठा है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const grow = (x, dx) => ((x + dx) ** 2 - x ** 2) / dx;
const ratio = a => derivative(t => a ** t, 1) / a;
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| r1 | `grow(3, 1)` | same | 7 |
| r01 | `grow(3, 0.1)` | same | 6.1 |
| r001 | `grow(3, 0.01)` | same | 6.01 |
| corner | `roundTo(0.01 * 0.01, 6)` | same | 0.0001 |
| strips | `2 * 3 * 0.01` | same | 0.06 |
| task2 | `grow(5, 0.01)` | same | 10.01 |
| k2 | `Math.log(2)` | 0.6931471806 | 0.69 |
| k3 | `Math.log(3)` | 1.098612289 | 1.10 |
| sq3 | `derivative(square, 3)` | same | 6 |
| w1 | `derivative(x => x * x + 5 * x + 7, 2)` | same | 9 |
| w1h | `2 * 2 + 5 * 2 + 7` | same | 21 |
| p1 | `derivative(x => 4 * x * x + 3 * x + 9, 2)` | same | 19 |
| pa | `2 * 2 + 3` | same | 7 |
| pb | `4 * 4 + 3 * 2 + 9` | same | 31 |
| pc | `derivative(x => 4 * x * x + 3 * x + 9, 2) + 9` | same | 28 |
| sig | `derivative(sigmoid, 0)` | same | 0.25 |
| q1 | `derivative(x => x ** 2, 7)` | same | 14 |
| q1v | `7 ** 2` | same | 49 |

These are true (each is a test):

- `Math.abs(derivative(x => x ** 3, 2) - 12) < 1e-6 && Math.abs(derivative(Math.log, 2) - 0.5) < 1e-6`
- `[1, 2, 3, 4, 5].every(x => [1, 0.5, 0.1, 0.01].every(dx => Math.abs(grow(x, dx) - (2 * x + dx)) < 1e-9))`
- `Math.abs(ratio(2) - Math.log(2)) < 1e-6 && Math.abs(ratio(3) - Math.log(3)) < 1e-6`
- `Math.abs(derivative(sigmoid, 1) - sigmoid(1) * (1 - sigmoid(1))) < 1e-9`

Given: side 3, dx 1 / 0.5 / 0.1 / 0.01, bases 2, 3, 2.7, the polynomials of the examples. At x = 3 the read-out for dx = 1, 0.1, 0.01 is 7, {r01=6.1}, 6.01. `ratio` is computed as 2x + dx (exact); `share` as `Math.log(a)`. No task is done at `START`; task 2 is not done at x = 5 with dx 0.1 (10.1).

### 10. Closing

> **एक पंक्ति में:** अवकलज के नियम बिना नापे ढाल बता देते हैं: x² की ढाल 2x है, और eˣ की ढाल स्वयं eˣ है।
> **शब्द का मूल:** नियम = नि (नीचे, भीतर) + यम् (थामना, रोकना) - "जो बाँधकर रखे"
> **अगला पाठ:** 2.3 कड़ी से कड़ी: शृंखला नियम। जब एक मशीन का आउटपुट दूसरी का इनपुट बने।

---

## 2.3 कड़ी से कड़ी: शृंखला नियम

- Folder `lessons/2-3-chain-rule/` · Stage 4 · Main road
- Under the title: «शृंखला नियम · chain rule · चेन रूल». Time: «लगभग 25 मिनट करने में, 15 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can find the slope of two machines joined in a row by multiplying the two slopes. Needs 2.1 and 2.2. Reminder card:

> **याद कीजिए: ढाल क्या बताती है?**
> इनपुट थोड़ा बदलने पर आउटपुट कितने गुना बदलता है। ढाल 3 का अर्थ है: इनपुट 0.1 बढ़े, तो आउटपुट लगभग 0.3 बढ़ेगा।

### 2. Opening question

> विज्ञापन पर ₹1,000 और लगाने पर 40 क्लिक बढ़ते हैं। हर 100 क्लिक पर 3 ऑर्डर मिलते हैं।
> ₹1,000 और लगाने पर कितने ऑर्डर बढ़ेंगे? पहले अनुमान लगाइए।

Label: «काल्पनिक संख्याएँ». Buttons: «{ans=1.2}» (right: 40 × {per=0.03}), «{addw=43}» (added), «{mulw=120}» (forgets "per 100").

### 3. Experiment

**Picture.** View 1, «दाँतेदार पहिये»: three gears A, B, C in a row, each with a painted mark and a turn counter. A turns B by the first ratio, B turns C by the second. A crank handle on A. View 2, «दो मशीनें»: three parallel number lines, x (−1 to 3), u (−2 to 10), y (0 to 100), joined by two boxes «u = 3x + 1» and «y = u²»; a small arrow dx on the x line, the arrows du and dy that it makes on the others, each drawn with its own length and its number.

**Controls.** (1) The crank of A (0 to 4 whole turns), or the x handle (0 to 2, step 0.5) in view 2. (2) Two small ratio choices, view 1 only: «A का 1 चक्कर = B के: 1, 2, 3» and «B का 1 चक्कर = C के: 1, 2, 3, 4». (3) View chips. Also «पहले जैसा».

`START = { view: 'gears', ab: 2, bc: 1, turns: 0, x: 0 }`. `derive`: `b = turns × ab`, `c = b × bc`, `perTurn = ab × bc`; view 2 `u = 3x + 1`, `y = u²`, `slope1 = 3`, `slope2 = 2u`, `slope = slope1 × slope2`.

**Read-outs:** view 1 «A के चक्कर: 0», «C के चक्कर: 0»; view 2 «पहली कड़ी की ढाल: 3», «दूसरी कड़ी की ढाल: 2», «पूरी ढाल: 6».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «पहली कड़ी 3 और दूसरी 2 कीजिए। A का 1 चक्कर लगाने पर C के कितने चक्कर होंगे? पहले चुनिए, फिर घुमाइए।» chips «5», «6», «2» | `memo.predicted !== undefined && view === 'gears' && ab === 3 && bc === 2 && turns >= 1` | predicted 6; `{view:'gears', ab:3, bc:2, turns:1}` | 6: «कार्य 1 पूर्ण: C के {t1=6} चक्कर हुए, जैसा आपने चुना था।» other: «कार्य 1 पूर्ण: C के {t1=6} चक्कर हुए, {t1a=5} नहीं। B के हर चक्कर पर C के 2 होते हैं, और B के 3 चक्कर हुए।» |
| 2 | «पहली कड़ी 2 पर रखिए। दूसरी कड़ी ऐसी चुनिए कि A के 1 चक्कर पर C के 8 चक्कर हों।» | `view === 'gears' && ab === 2 && ab * bc === 8 && turns >= 1` | `{view:'gears', ab:2, bc:4, turns:1}` | «कार्य 2 पूर्ण: 2 × 4 = 8 है। कड़ियों की ढालें जुड़ती नहीं, गुणा होती हैं।» |
| 3 | «‘दो मशीनें’ चुनिए। x को ऐसे स्थान पर लाइए कि पूरी ढाल 24 हो जाए।» | `view === 'machines' && slope === 24` | `{view:'machines', x:1}` | «कार्य 3 पूर्ण: x = 1 पर 3 × {dy=8} = {both=24} मिला। दूसरी कड़ी की ढाल स्थान के साथ बदलती है, इसलिए पूरी ढाल भी बदलती है।» |

Hints: 1 «पहले एक उत्तर चुनिए। फिर दोनों कड़ियाँ बदलिए और A को एक बार घुमाइए।» · 2 «2 × ? = 8 सोचिए।» · 3 «दूसरी कड़ी की ढाल 8 चाहिए, क्योंकि 3 × 8 = 24»

**क्या हुआ**

1. `{view:'gears', ab:3, bc:2, turns:1}`; lights the marks.
   > A के 1 चक्कर पर B के 3 चक्कर हुए। B के हर चक्कर पर C के 2 हुए। इसलिए C के 3 × 2, अर्थात् 6 चक्कर हुए।
2. `{view:'machines', x:0}`; lights the first box.
   > मशीनें भी ऐसे ही जुड़ती हैं। x से u बनता है और u से y बनता है। पहली मशीन परिवर्तन को 3 गुना करती है।
3. `{view:'machines', x:1}`; lights the second box.
   > x = 1 पर u = {u1=4} है। दूसरी मशीन u² की ढाल 2u, अर्थात् 8 है। दोनों मिलकर 3 × 8 = 24 गुना करती हैं।
4. `{view:'machines', x:2}`; lights the whole row.
   > कितनी भी मशीनें जुड़ी हों, नियम वही है: हर कड़ी की ढाल निकालिए और सबको गुणा कीजिए। इसे **शृंखला नियम** (chain rule) कहते हैं।
5. The guess. All end with: > पहली कड़ी: 40 क्लिक प्रति ₹1,000 है। दूसरी: 0.03 ऑर्डर प्रति क्लिक है। गुणा करने पर 1.2 ऑर्डर मिलते हैं।
   - 1.2: > आपका अनुमान 1.2 ऑर्डर था, और गणना भी यही कहती है।
   - 43: > आपका अनुमान 43 था। क्लिक और ऑर्डर अलग इकाइयाँ हैं, उन्हें जोड़ा नहीं जाता।
   - 120: > आपका अनुमान 120 था। 3 ऑर्डर 100 क्लिक पर हैं, हर क्लिक पर नहीं।
   - none: > दो दरें एक के बाद एक लगती हैं, इसलिए वे गुणा होती हैं।

Text hidden: one turn at the left becomes many at the right, and the count is the product.
Honesty line: > वास्तविक पहियों में दिशा भी उलटती है। यहाँ हमने केवल चक्करों की गिनती दिखाई है।

### 4. Formula

```
\slp{\dfrac{dy}{dx}} = \slp{\dfrac{dy}{du}} \times \slp{\dfrac{du}{dx}}
```

> **ऐसे पढ़िए:** डी वाई बाई डी एक्स बराबर डी वाई बाई डी यू गुणा डी यू बाई डी एक्स।
>
> x से u बनता है और u से y बनता है। दोनों कड़ियों की ढालों को गुणा कीजिए, तो पूरी शृंखला की ढाल मिलती है।

| Symbol | Meaning shown on the page |
|---|---|
| `du/dx` | पहली कड़ी की ढाल: x बदलने पर u कितना बदलता है |
| `dy/du` | दूसरी कड़ी की ढाल: u बदलने पर y कितना बदलता है |
| `dy/dx` | पूरी शृंखला की ढाल |

Live: `\val{dydu}{8} \times \val{dudx}{3} = \slp{\val{dydx}{24}}`

### 5. By hand

**Worked example.**
> u = 3x + 1 और y = u² है। x = 1 पर y की ढाल निकालिए।

1. > पहले आगे चलिए: u = 3 × 1 + 1 = 4, और y = {y1=16}
2. > पहली कड़ी की ढाल: 3x + 1 की ढाल {du=3} है।
3. > दूसरी कड़ी की ढाल: u² की ढाल 2u है, और 2 × 4 = 8
4. > गुणा: 3 × 8 = 24
5. > जाँच: x को 1.01 कीजिए। y की बढ़त ÷ 0.01 = {near=24.090}, जो 24 के पास है।

**Practice.**
> u = 2x − 1 और y = u² है। x = 3 पर y की ढाल कितनी है?

Right: {pd=20}. Mistakes: {pa=10} → «यह केवल दूसरी कड़ी की ढाल 2u है। पहली कड़ी की ढाल 2 से भी गुणा कीजिए।» · {pb=12} → «ढालें जोड़ी नहीं जातीं, गुणा होती हैं।» · {pc=12} → «आपने 2x में x = 3 रखा। दूसरी कड़ी का इनपुट u है, और u = 5 है।» · else → «पहले u निकालिए। फिर दोनों कड़ियों की ढालें निकालकर गुणा कीजिए।»
Solution: > u = 2 × 3 − 1 = {pu=5} है। पहली कड़ी की ढाल 2 है, दूसरी की 2 × 5 = 10 है। गुणा करने पर 2 × 10 = 20 मिलता है।

### 6. Where in AI

Station `slopes`.
> **न्यूरल नेटवर्क** (neural network) मशीनों की लंबी लड़ी है: एक **परत** (layer) का आउटपुट अगली परत का इनपुट बनता है।
> पहली परत का एक भार हानि तक कई कड़ियों से पहुँचता है। उन सब कड़ियों की ढालें गुणा होती हैं। पाठ 2.6 का पश्चप्रसार यही काम अंत से आरंभ की ओर करता है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `keHIGfQGwE4` | Chain rule of differentiation (Hindi) | Khan Academy India | हिंदी | 8:37 | whole | «भीतरी और बाहरी फलन पहचानिए, फिर दोनों की ढाल गुणा कीजिए।» | title only |
| main, animated | `YG15m2VwSjA` | Visualizing the chain rule and product rule \| Chapter 4, Essence of calculus | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 15:56 | 8:53 to 14:36 | «एक छोटे धक्के को तीन संख्या-रेखाओं पर नीचे तक देखिए, दोनों दरें गुणा होती हैं।» | transcript read |

### 8. Check

**Q1** > पहली कड़ी की ढाल 5 और दूसरी की 0.1 है। पूरी ढाल कितनी है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=0.5} | yes | «5 × 0.1 = 0.5 है। छोटी कड़ी पूरी शृंखला को धीमा कर देती है।» |
| {q1a=5.1} | no | «यह योग है। कड़ियों की ढालें गुणा होती हैं।» |
| {q1b=50} | no | «यह भाग है। दूसरी कड़ी 0.1 गुना करती है, 10 गुना नहीं।» |

**Q2** > एक कड़ी की ढाल 0 हो, तो पूरी शृंखला की ढाल क्या होगी?

| Option | Right? | Explanation shown |
|---|---|---|
| «0» | yes | «0 से गुणा करने पर 0 ही मिलता है। वहाँ से आगे कोई परिवर्तन नहीं पहुँचता।» |
| «शेष कड़ियों जितनी» | no | «शेष कड़ियाँ कितनी भी तेज़ हों, रुकी हुई कड़ी आगे कुछ नहीं भेजती।» |
| «1» | no | «1 तब होता जब हर कड़ी परिवर्तन वैसा ही आगे भेजती।» |

**Q3** > पहली कड़ी की ढाल −2 और दूसरी की 4 है। x थोड़ा बढ़े, तो y का क्या होगा?

| Option | Right? | Explanation shown |
|---|---|---|
| «y 8 गुना घटेगा» | yes | «(−2) × 4 = {neg=−8} है। ऋण चिह्न का अर्थ है: x बढ़ने पर y घटता है।» |
| «y 8 गुना बढ़ेगा» | no | «चिह्न भी गुणा में आता है: ऋण × धन = ऋण» |
| «y 2 गुना बढ़ेगा» | no | «−2 और 4 का योग 2 है। यहाँ गुणा करना है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const gears = { ab: 3, bc: 2 };
const inner = x => 3 * x + 1, outer = u => u * u;
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| clicks | `40` | same | 40 |
| per | `3 / 100` | same | 0.03 |
| ans | `40 * (3 / 100)` | same | 1.2 |
| addw | `40 + 3` | same | 43 |
| mulw | `40 * 3` | same | 120 |
| t1 | `3 * 2` | same | 6 |
| t1a | `3 + 2` | same | 5 |
| u1 | `inner(1)` | same | 4 |
| y1 | `outer(inner(1))` | same | 16 |
| du | `derivative(inner, 1)` | same | 3 |
| dy | `derivative(outer, inner(1))` | same | 8 |
| both | `derivative(x => outer(inner(x)), 1)` | same | 24 |
| near | `(outer(inner(1.01)) - outer(inner(1))) / 0.01` | 24.09 | 24.090 |
| pu | `2 * 3 - 1` | same | 5 |
| pd | `derivative(x => (2 * x - 1) ** 2, 3)` | same | 20 |
| pa | `2 * 5` | same | 10 |
| pb | `2 + 10` | same | 12 |
| pc | `2 * 3 * 2` | same | 12 |
| q1 | `5 * 0.1` | same | 0.5 |
| q1a | `5 + 0.1` | same | 5.1 |
| q1b | `5 / 0.1` | same | 50 |
| neg | `-2 * 4` | same | −8 |

These are true (each is a test):

- `derivative(x => outer(inner(x)), 1).toFixed(6) === '24.000000'`
- `[[1, 6], [2, 3], [3, 2], [6, 1]].every(([a, b]) => a * b === 6)`

Given: gear ratios 1 to 4, the machines u = 3x + 1 and y = u², the practice's 2x − 1 at x = 3. In view 2 `slope` is computed as 3 × 2u and equals `derivative(x => (3x + 1)², x)` at every stop of the handle. No task is done at `START`; task 2 is not done before A was turned.

### 10. Closing

> **एक पंक्ति में:** मशीनें कड़ी में जुड़ी हों, तो उनकी ढालें गुणा होती हैं।
> **शब्द का मूल:** शृंखला = संस्कृत में "साँकल" - "कड़ी से कड़ी जुड़ी लड़ी"
> **अगला पाठ:** 2.4 दो दिशाओं की ढाल: प्रवणता। जब इनपुट एक से अधिक हों।

---

## 2.4 दो दिशाओं की ढाल: प्रवणता

- Folder `lessons/2-4-gradient/` · Stage 4 · Main road
- Under the title: «प्रवणता · gradient · ग्रेडिएंट». Time: «लगभग 25 मिनट करने में, 16 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can work out the two partial slopes of a small two-input function and knows that together they form an arrow that points uphill the steepest way. Needs 2.2. Reminder card:

> **याद कीजिए: x² की ढाल कैसे निकालते हैं?**
> नियम 2x से। x = 3 पर ढाल 6 है। और निश्चित संख्या की ढाल 0 होती है।

### 2. Opening question

> एक मशीन में w और b नाम की दो घुंडियाँ हैं। त्रुटि घटानी है।
> यदि एक बार में एक ही घुंडी थोड़ी घुमा सकें, तो पहले कौन-सी घुमाएँगे? पहले अनुमान लगाइए।

Under it the two knobs with their slopes: «w की ढाल: 2», «b की ढाल: 12». Buttons: «w वाली», «b वाली» (right), «कोई भी, एक ही बात है».

### 3. Experiment

**Picture.** A map of the error E = w² + 3b²: closed curves of equal height («जैसे पहाड़ के सीढ़ीदार खेतों की मेड़»), darker toward the bottom, w from −3 to 3 across and b from −2 to 2 up; the lowest point at the centre. The current point (parameter colour, two-colour diamond) with a red arrow for the gradient, drawn at one tenth of its real length, and a green arrow the opposite way. Below the map two small slice graphs: «केवल w बदले» (a curve over w with its tangent) and «केवल b बदले».

**Controls.** (1) The point on the map: drag it or tap a place (w step 0.5, b step 0.5). (2) Buttons «w को 0.1 बढ़ाइए», «b को 0.1 बढ़ाइए» with the change of E shown in words. (3) «पहले जैसा». For the keyboard: arrow keys move w and b.

`START = { w: 2, b: 1, nudges: [] }`; a nudge is shown for a moment and the point returns. `derive`: `E = w² + 3b²`, `slopeW = 2w`, `slopeB = 6b`, `length = √(slopeW² + slopeB²)`.

**Read-outs:** «w: 2», «b: 1», «त्रुटि E: 7», «w की ढाल: 4», «b की ढाल: 6».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «बिंदु को (1, 2) पर लाइए। किस घुंडी को 0.1 बढ़ाने पर त्रुटि अधिक बढ़ेगी? पहले चुनिए, फिर दोनों बटन दबाइए।» chips «w», «b», «बराबर» | `memo.predicted !== undefined && w === 1 && b === 2 && nudges.includes('w') && nudges.includes('b')` | predicted b; `{w:1, b:2, nudges:['w','b']}` | b: «कार्य 1 पूर्ण: त्रुटि w से {mw=0.21} और b से {mb=1.23} बढ़ी। b की ढाल बड़ी है, जैसा आपने चुना था।» other: «कार्य 1 पूर्ण: त्रुटि w से {mw=0.21} और b से {mb=1.23} बढ़ी। b की ढाल {gb=12} है और w की केवल {gw=2}, इसलिए b का प्रभाव अधिक है।» |
| 2 | «ऐसा स्थान खोजिए जहाँ w की ढाल 0 हो, पर b की न हो। लाल तीर किधर जाता है?» | `w === 0 && b !== 0` | `{w:0, b:1, nudges:[]}` | «कार्य 2 पूर्ण: तीर सीधा ऊपर या नीचे है। यहाँ w को थोड़ा बदलने से त्रुटि लगभग नहीं बदलती।» |
| 3 | «ऐसे स्थान पर जाइए जहाँ दोनों ढालें 0 हों। वहाँ क्या है?» | `w === 0 && b === 0` | `{w:0, b:0, nudges:[]}` | «कार्य 3 पूर्ण: यह **घाटी** का तल है। त्रुटि सबसे कम है और तीर लुप्त हो गया।» |

Hints: 1 «पहले एक घुंडी चुनिए। फिर बिंदु को (1, 2) पर लाकर दोनों बटन दबाइए।» · 2 «बिंदु को बीच की खड़ी रेखा पर रखिए।» · 3 «सबसे भीतरी घेरे के बीच में जाइए।»

**क्या हुआ**

1. `{w:1, b:2}`; lights the slice over w.
   > b को पकड़कर रखिए और केवल w बदलिए। तब त्रुटि एक साधारण वक्र है, और उसकी ढाल 2w है। इसे w का **आंशिक अवकलज** (partial derivative) कहते हैं।
2. `{w:1, b:2}`; lights the slice over b.
   > अब w को पकड़कर रखिए। 3b² की ढाल 6b है, जो यहाँ 12 है। जो घुंडी पकड़ी हुई है, वह निश्चित संख्या जैसी है: उसकी ढाल 0 है।
3. `{w:1, b:2}`; lights the red arrow.
   > दोनों ढालों की जोड़ी (2, 12) को **प्रवणता** (gradient) कहते हैं। मानचित्र पर यह एक तीर है। वह उस ओर जाता है जहाँ त्रुटि सबसे तेज़ बढ़ती है।
4. `{w:2, b:1}`; lights the green arrow.
   > हमें त्रुटि घटानी है, इसलिए चलना तीर की उलटी दिशा में है। हरा तीर वही दिखाता है। वह समान ऊँचाई वाले घेरे को सीधा काटता है।
5. The guess. All end with: > (1, 2) पर w की ढाल 2 और b की 12 है। b को थोड़ा घटाने पर त्रुटि 6 गुना तेज़ी से घटती है।
   - b: > आपने b वाली घुंडी चुनी थी, और ढाल भी यही कहती है।
   - w: > आपने w वाली घुंडी चुनी थी। उससे भी त्रुटि घटेगी, पर धीमी चाल से।
   - same: > आपने कहा था कि एक ही बात है। दोनों ढालें बराबर होतीं, तो सही होता।
   - none: > ढाल बताती है कि कौन-सी घुंडी का प्रभाव अधिक है।

Text hidden: the arrow always crosses the rings straight, is long on steep ground and vanishes at the bottom.
Honesty line: > सरल किया गया चित्र: तीर को वास्तविक लंबाई का दसवाँ भाग दिखाया है। वास्तविक मॉडल में घुंडियाँ अरबों होती हैं, उनका मानचित्र नहीं बन सकता। गणित वही रहता है।

### 4. Formula

```
\slp{\nabla E} = \left( \slp{\dfrac{\partial E}{\partial \prm{w}}},\ \slp{\dfrac{\partial E}{\partial \prm{b}}} \right) = (2\prm{w},\ 6\prm{b})
```

> **ऐसे पढ़िए:** नाब्ला ई बराबर, कोष्ठक में डेल ई बाई डेल डब्ल्यू, डेल ई बाई डेल बी।
>
> प्रवणता ढालों की सूची है: एक ढाल केवल w बदलने पर, दूसरी केवल b बदलने पर।

| Symbol | Meaning shown on the page |
|---|---|
| `∇E` | E की प्रवणता: सब ढालों की सूची |
| `∂` | ‘डेल’: शेष सब पकड़कर, केवल एक को बदलने पर |
| `∂E/∂w` | केवल w बदलने पर E की ढाल |

Live: `(\slp{\val{slopeW}{2}},\ \slp{\val{slopeB}{12}})`

### 5. By hand

**Worked example.**
> E = w² + 3b² है। (w, b) = (1, 2) पर त्रुटि और प्रवणता निकालिए।

1. > त्रुटि: 1² + 3 × 2² = 1 + 12 = {e12=13}
2. > केवल w बदले: w² की ढाल 2w है, और 3b² तय है। 2 × 1 = 2
3. > केवल b बदले: w² तय है, और 3b² की ढाल 6b है। 6 × 2 = 12
4. > प्रवणता: (2, 12)
5. > जाँच: उलटी दिशा में प्रवणता का दसवाँ भाग चलिए, अर्थात् (0.8, 0.8) पर। त्रुटि 13 से घटकर {down=2.56} हुई।

**Practice.**
> E = 2w² + b² है। (3, 1) पर w की ढाल और b की ढाल निकालिए।

w right: {pw=12}. Mistakes: {px=6} → «बाहर की गुणा 2 छूट गई: 2w² की ढाल 2 × 2w है।» · {pv=19} → «यह E का मान है, ढाल नहीं।» · else → «b को पकड़कर रखिए। 2w² की ढाल 4w है।»
b right: {pb=2}. Mistake: 1 → «b² की ढाल 2b है, b नहीं।» · else → «w को पकड़कर रखिए। b² की ढाल 2b है।»
Solution: > w की ढाल 4w = 4 × 3 = 12 है। b की ढाल 2b = 2 × 1 = 2 है। प्रवणता (12, 2) है।

### 6. Where in AI

Station `slopes`.
> 7 अरब प्राचल वाले मॉडल की प्रवणता में 7 अरब ढालें होती हैं: हर प्राचल की अपनी एक।
> हर ढाल एक ही बात बताती है: उस प्राचल को थोड़ा बढ़ाने पर हानि कितनी बढ़ेगी।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `rX7CxEXBnWo` | 6]Partial Derivative (In Hindi) \| Calculus \| Engineering Mathematics | YSR EduTech | हिंदी | 9:04 | whole | «देखिए कि एक इनपुट को स्थिर रखकर दूसरे को बदला जाता है।» | title only |
| main, animated | `_-02ze7tf08` | Gradient and graphs | Khan Academy | अंग्रेज़ी | 6:11 | whole | «देखिए कि प्रवणता के तीर सबसे खड़ी चढ़ाई की ओर संकेत करते हैं।» | chapter titles |
| extra | `AXqhWeUEtQU` | Partial derivatives, introduction | Khan Academy | अंग्रेज़ी | 10:56 | 0:31 to 4:36 | «देखिए कि आंशिक अवकलज एक ही दिशा में दिया गया छोटा धक्का है।» | chapter titles |
| extra | `ZTbTYEMvo10` | Gradient and contour maps | Khan Academy | अंग्रेज़ी | 6:17 | whole | «देखिए कि प्रवणता के तीर समोच्च रेखाओं को समकोण पर काटते हैं।» | chapter titles |
| extra | `tIpKfDc295M` | Gradient | Khan Academy | अंग्रेज़ी | 5:31 | whole | «प्रवणता को आंशिक अवकलजों की सूची की तरह बनते देखिए।» | chapter titles |

### 8. Check

**Q1** > प्रवणता का तीर किस ओर जाता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «जिधर त्रुटि सबसे तेज़ बढ़ती है» | yes | «इसीलिए सीखते समय उसकी उलटी दिशा में चलते हैं।» |
| «सीधे घाटी के तल की ओर» | no | «उलटी दिशा भी सदा तल की ओर नहीं जाती। वह केवल उस स्थान पर सबसे खड़ी उतराई बताती है।» |
| «जिधर त्रुटि सबसे तेज़ घटती है» | no | «वह उलटी दिशा है: हरा तीर। प्रवणता स्वयं चढ़ाई की ओर जाती है।» |

**Q2** > E = w² + 3b² में w की ढाल निकालते समय 3b² का क्या करते हैं?

| Option | Right? | Explanation shown |
|---|---|---|
| «निश्चित संख्या मानते हैं, ढाल 0» | yes | «b पकड़ा हुआ है, इसलिए 3b² नहीं बदलता। जो नहीं बदलता, उसकी ढाल 0 है।» |
| «उसकी ढाल 6b भी जोड़ते हैं» | no | «वह b की ढाल है और अलग स्थान पर लिखी जाती है। दोनों को मिलाते नहीं।» |
| «उसे w से गुणा करते हैं» | no | «पदों के बीच योग है, गुणा नहीं। निश्चित पद की ढाल 0 है।» |

**Q3** > दोनों ढालें 0 हो जाएँ, तो इसका अर्थ क्या है?

| Option | Right? | Explanation shown |
|---|---|---|
| «यहाँ थोड़ा हिलने से त्रुटि लगभग नहीं बदलती» | yes | «हमारे मानचित्र पर यह घाटी का तल है। बड़े मॉडल में ऐसा स्थान समतल मैदान भी हो सकता है।» |
| «त्रुटि अवश्य 0 है» | no | «तल की ऊँचाई कुछ भी हो सकती है। ढाल 0 केवल यह कहती है कि आसपास सपाट है।» |
| «गणना में भूल हुई है» | no | «ढाल 0 होना सामान्य है। सीखना वहीं ठहरता है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const E = ([w, b]) => w * w + 3 * b * b;
const slopes = ([w, b]) => [2 * w, 6 * b];
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| e12 | `E([1, 2])` | same | 13 |
| gw | `gradient(E, [1, 2])[0]` | same | 2 |
| gb | `gradient(E, [1, 2])[1]` | same | 12 |
| e0 | `E([2, 1])` | same | 7 |
| mw | `E([1.1, 2]) - E([1, 2])` | same | 0.21 |
| mb | `E([1, 2.1]) - E([1, 2])` | same | 1.23 |
| pw | `gradient(([w, b]) => 2 * w * w + b * b, [3, 1])[0]` | same | 12 |
| pb | `gradient(([w, b]) => 2 * w * w + b * b, [3, 1])[1]` | same | 2 |
| pv | `2 * 9 + 1` | same | 19 |
| px | `2 * 3` | same | 6 |
| down | `E([1 - 0.1 * 2, 2 - 0.1 * 12])` | same | 2.56 |
| up | `E([1 + 0.1 * 2, 2 + 0.1 * 12])` | same | 32.16 |
| flat | `E([0, 0])` | same | 0 |

These are true (each is a test):

- `E([2, 0]) === 4 && slopes([0, 0]).every(v => v === 0)`
- `[-3, -2, -1, 0, 1, 2, 3].flatMap(w => [-2, -1, 0, 1, 2].map(b => [w, b])).filter(p => p[0] !== 0 || p[1] !== 0).every(([w, b]) => { const [a, c] = slopes([w, b]); return E([w - 0.05 * a, b - 0.05 * c]) < E([w, b]); })`
- `[[1, 2], [2, 1], [3, -1]].every(p => gradient(E, p).every((v, i) => Math.abs(v - slopes(p)[i]) < 1e-6))`

Given: E = w² + 3b², the points (2, 1), (1, 2), nudge 0.1, the practice's 2w² + b² at (3, 1). Going the wrong way from (1, 2) raises E to {up=32.16}. At the bottom E is {flat=0}. No task is done at `START`; task 1 is not done with one button only.

### 10. Closing

> **एक पंक्ति में:** प्रवणता हर इनपुट की ढाल की सूची है, और उसका तीर सबसे तेज़ चढ़ाई की ओर जाता है।
> **शब्द का मूल:** प्रवणता = प्रवण (ढलवाँ, झुका हुआ) + ता - "ढलान, झुकाव"
> **अगला पाठ:** 2.5 ढलान पर नीचे उतरना: प्रवणता अवरोहण

---

## 2.5 ढलान पर नीचे उतरना: प्रवणता अवरोहण

- Folder `lessons/2-5-gradient-descent/` · Stage 4 · Main road
- Under the title: «प्रवणता अवरोहण · gradient descent · ग्रेडिएंट डिसेंट». Time: «लगभग 30 मिनट करने में, 10 मिनट देखने में»

### 1. Goal and needs

After this lesson the reader can take a step of gradient descent by hand and explain what happens when the learning rate is too small or too large. Needs 2.1 (and 2.4 for the last scene). Reminder card:

> **याद कीजिए: ढाल का चिह्न क्या कहता है?**
> ढाल धन हो, तो दाईं ओर चढ़ाई है। ऋण हो, तो दाईं ओर उतराई है। x² की ढाल 2x होती है।

Second card, for readers who skipped 2.4: > **याद कीजिए: प्रवणता क्या है?** > हर प्राचल की अपनी ढाल की सूची। दो घुंडियाँ हों, तो दो ढालें।

### 2. Opening question

> स्नानघर का गीज़र। पानी बहुत ठंडा है। आप नल थोड़ा घुमाते हैं, हाथ लगाकर देखते हैं, फिर घुमाते हैं।
> हर बार बहुत अधिक घुमाएँ, तो क्या होगा? पहले अनुमान लगाइए।

Buttons: «सही ताप जल्दी मिल जाएगा», «पानी कभी बहुत गरम, कभी बहुत ठंडा होता रहेगा» (right), «कुछ अंतर नहीं पड़ेगा».

### 3. Experiment

**Picture.** View 1, «एक घुंडी»: the curve E = w², w from −10 to 10, E from 0 to 100; a ball on it, the tangent, and an arrow along the w-axis for the next step (length = rate × slope). Every past position stays as a pale dot joined by thin arcs. If the ball would leave the picture, an arrow at the edge shows its value. View 2, «मुख्य पृष्ठ की मशीन»: the home machine's dots and line on the left; on the right the error after each press as a falling row of dots, on a fixed scale 0 to 220; two chips for the input «x = खर्च» and «x = खर्च − औसत».

**Controls.** (1) Rate: chips «0.05», «0.1», «0.3», «0.5», «0.9», «1.0», «1.1» (view 2: «0.02», «0.1»). (2) Buttons «एक कदम», «अपने-आप चलाइए» / «रोकिए», «पहले जैसा» (back to w = 4). (3) View chips.

`START = { view: 'curve', rate: 0.05, path: [4], input: 'centred', presses: 0 }`. `derive`: `w = last of path`, `slope = 2w`, `move = −rate × slope`; view 2 `error` by `lineError`, a press by `lineStep(points, w, b, rate)`. Changing the rate starts a new path from 4; the last path stays as a grey trace.

**Read-outs:** «w: 4», «ढाल: 8», «अगला कदम: −0.4», «कदम गिने: 0».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «दर 0.05 पर चलाइए। फिर ऐसी दर चुनिए जो 10 कदम के भीतर w को 0.1 से भी पास ले आए।» | `view === 'curve' && Math.abs(w) < 0.1 && path.length - 1 <= 10` | rate 0.3, 5 steps | «कार्य 1 पूर्ण: {n005=36} कदम के स्थान पर इतने कम में पहुँच गए। दर बड़ी होने से कदम लंबे हुए।» |
| 2 | «दर 1.1 पर पाँच कदम चलाइए। क्या होगा? पहले चुनिए।» chips «और जल्दी पहुँचेगा», «दूर भागता जाएगा», «वहीं रहेगा» | `memo.predicted !== undefined && view === 'curve' && rate === 1.1 && path.length >= 6` | predicted away; rate 1.1, 5 steps | away: «कार्य 2 पूर्ण: {g1=−4.8}, फिर {g2=5.76}, फिर {g3=−6.91} आया। हर कदम घाटी के पार और ऊपर गिरता है, जैसा आपने चुना था।» other: «कार्य 2 पूर्ण: {g1=−4.8}, फिर {g2=5.76}, फिर {g3=−6.91} आया। कदम इतना लंबा है कि हर बार घाटी के पार, और ऊपर, जा गिरता है।» |
| 3 | «‘मुख्य पृष्ठ की मशीन’ चुनिए। त्रुटि को 20 कदम के भीतर 1.1 से नीचे लाइए।» | `view === 'home' && error <= 1.1 && presses <= 20` | input centred, rate 0.1, 17 presses | «कार्य 3 पूर्ण: x को औसत से नापने पर {cen=17} कदम लगे। सीधे खर्च लेने पर दर 0.02 से {raw=44} कदम लगते हैं।» |

Hints: 1 «दर 0.3 या 0.5 से प्रयास कीजिए।» · 2 «पहले चुनिए। फिर 1.1 दबाकर ‘एक कदम’ पाँच बार दबाइए।» · 3 «इनपुट ‘खर्च − औसत’ चुनिए और दर 0.1 रखिए।»

**क्या हुआ**

1. rate 0.1, 1 step; lights the slope and the arrow.
   > w = 4 पर ढाल 8 है: दाईं ओर चढ़ाई। नीचे जाने के लिए बाईं ओर चलिए। कदम 0.1 × 8 = 0.8 है, इसलिए नया w {a1=3.2} है।
2. rate 0.1, 10 steps; lights the trail.
   > पास आने पर ढाल छोटी होती है, इसलिए कदम भी अपने-आप छोटे हो जाते हैं। 10 कदम बाद w = {a10=0.4295} है। इस विधि को **प्रवणता अवरोहण** (gradient descent) कहते हैं।
3. rate 0.9, 6 steps; lights the arcs.
   > दर 0.9 पर बिंदु घाटी के पार कूदता है, पर हर बार थोड़ा पास आता है। दर 1.0 पर वह {j1=−4} और {j2=4} के बीच ही झूलता रहता है।
4. view home, raw input against centred; lights both rows.
   > सीधे खर्च लेने पर घाटी लंबी और सँकरी है। वहाँ दर 0.1 पहले ही कदम में त्रुटि {e0=210.5} से {rawbad=1,509.1} कर देती है। x को औसत से नापने पर घाटी गोल हो जाती है और उतरना सरल।
5. The guess. All end with: > सीखने की दर नल को घुमाने की मात्रा है। छोटी हो, तो देर लगती है। बहुत बड़ी हो, तो तापमान पास आने के स्थान पर दूर भागता है।
   - swing: > आपका अनुमान सही निकला: बहुत अधिक घुमाने पर पानी झूलता रहता है।
   - quick: > आपने कहा था कि जल्दी मिल जाएगा। थोड़ी बड़ी दर से सच में जल्दी होता है, पर एक सीमा के बाद उलटा होता है।
   - none of it matters: > आपने कहा था कि अंतर नहीं पड़ेगा। चित्र में दर 0.1 और 1.1 का अंतर देखिए।
   - none: > दर का सही चुनाव ही सीखने को संभव बनाता है।

Text hidden: short steps creep, longer ones arrive, too long ones fly out of the valley.
Honesty line: > सरल किया गया चित्र: यहाँ एक ही घाटी है। वास्तविक मॉडल में घाटियाँ बहुत होती हैं। वहाँ हर कदम के लिए सब उदाहरण नहीं, एक छोटा यादृच्छिक समूह लिया जाता है।

### 4. Formula

```
\prm{w} \leftarrow \prm{w} - \eta \times \slp{\hi{ढाल}}
```

> **ऐसे पढ़िए:** नया डब्ल्यू बराबर पुराना डब्ल्यू ऋण ईटा गुणा ढाल।
>
> ढाल की उलटी दिशा में एक छोटा कदम लीजिए। सीखने की दर η कदम की लंबाई तय करती है।

| Symbol | Meaning shown on the page |
|---|---|
| `w` | वह प्राचल जिसे सुधार रहे हैं |
| `←` | दाईं ओर का मान निकालकर w में रखिए |
| `η` | ईटा: **सीखने की दर** (learning rate) |
| ढाल | इस स्थान पर त्रुटि की ढाल |
| `−` | उलटी दिशा: चढ़ाई से दूर |

Live: `\val{w}{4} - \val{rate}{0.05} \times \slp{\val{slope}{8}} = \prm{\val{next}{3.6}}`

### 5. By hand

**Worked example.**
> त्रुटि E = w² है। w = 5 से दर 0.2 के साथ दो कदम चलिए।

1. > ढाल 2w है। w = 5 पर ढाल {s1=10} है।
2. > कदम: 0.2 × 10 = 2 है। नया w = 5 − 2 = {w1=3}
3. > अब ढाल 2 × 3 = {s2=6} है।
4. > कदम: 0.2 × 6 = 1.2 है। नया w = 3 − 1.2 = {w2=1.8}
5. > त्रुटि 25 से 9 और फिर 3.24 हुई। हर कदम पर घटी।

**Practice.**
> E = w² है। w = 10 से दर 0.1 के साथ दो कदम चलिए। दूसरे कदम के बाद w कितना है?

Right: {p2=6.4}. Mistakes: {p1=8} → «यह पहले कदम के बाद का मान है। नई ढाल निकालकर एक कदम और चलिए।» · {pa=12} → «आप चढ़ाई की ओर चले। सूत्र में ऋण चिह्न है।» · {pb=−10} → «आपने दर से गुणा नहीं किया: 0.1 × 20 = 2» · {pc=9} → «ढाल w नहीं, 2w है।» · else → «ढाल 2w निकालिए, 0.1 से गुणा कीजिए और w में से घटाइए। फिर यही एक बार और।»
Solution: > पहला कदम: 10 − 0.1 × 20 = 8 हुआ। दूसरा कदम: 8 − 0.1 × 16 = 6.4 हुआ।

### 6. Where in AI

Station `step`.
> हर AI मॉडल इसी सूत्र से सीखता है: त्रुटि नापिए, ढाल निकालिए, छोटा कदम चलिए, दोहराइए। बस w एक नहीं, अरबों होते हैं।
> दर बहुत बड़ी हो, तो हानि बढ़ने लगती है और प्रशिक्षण बिगड़ जाता है। इसलिए दर चुनना प्रशिक्षण का सबसे पहला निर्णय है।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `83E3g9a4Psg` | Tutorial 4-Backward Propogation And Weight Updation Formula In ANN- Krish Naik Hindi | Krish Naik Hindi | हिंदी (अंग्रेज़ी शब्दों के साथ) | 12:33 | 4:39 to 11:27 | «देखिए कि ढाल का चिह्न तय करता है कि भार किस ओर खिसकेगा।» | transcript read |
| main, animated | `IHZwWFHWa-w` | Gradient descent, how neural networks learn \| Deep Learning Chapter 2 | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 20:33 | 5:20 to 8:27 | «ढलान पर लुढ़कती गेंद की कल्पना कीजिए: हर बार एक छोटा कदम नीचे।» | transcript read |
| extra | `Aym1Gx2wVK4` | Hindi Machine Learning Tutorial 4 - Gradient Descent and Cost Function | codebasics Hindi | हिंदी (अंग्रेज़ी शब्दों के साथ) | 28:42 | whole | «हानि और प्रवणता अवरोहण का पूरा पाठ, बाद का भाग कोड है।» | title only |
| extra | `_x2-XzOovf0` | Gradient descent algorithm (neural networks) explanation with derivation in Hindi | Harsh Gupta | हिंदी | 9:27 | whole | «प्रवणता अवरोहण की व्युत्पत्ति हिंदी में देखिए।» | title only |

### 8. Check

**Q1** > ढाल ऋण है। त्रुटि घटाने के लिए w को किधर ले जाएँगे?

| Option | Right? | Explanation shown |
|---|---|---|
| «बढ़ाएँगे» | yes | «ऋण ढाल का अर्थ है कि दाईं ओर उतराई है। सूत्र भी यही करता है: ऋण को घटाना जोड़ना है।» |
| «घटाएँगे» | no | «ढाल ऋण हो, तो बाईं ओर चढ़ाई है। वहाँ त्रुटि बढ़ेगी।» |
| «वहीं रखेंगे» | no | «वहीं तब रुकते हैं जब ढाल 0 हो।» |

**Q2** > w = 2, ढाल = −3 और दर 0.5 है। नया w कितना होगा?

| Option | Right? | Explanation shown |
|---|---|---|
| {q2=3.5} | yes | «2 − 0.5 × (−3) = 2 + 1.5 = 3.5 है।» |
| {q2a=0.5} | no | «दो ऋण चिह्न मिलकर धन बनते हैं: 2 − (−1.5)» |
| {q2b=5} | no | «दर 0.5 से गुणा करना छूट गया।» |

**Q3** > प्रशिक्षण के समय त्रुटि हर कदम पर बढ़ती जा रही है। पहले क्या बदलेंगे?

| Option | Right? | Explanation shown |
|---|---|---|
| «सीखने की दर घटाएँगे» | yes | «कदम घाटी के पार जा रहे हैं। छोटे कदम फिर नीचे ले आएँगे।» |
| «और अधिक कदम चलाएँगे» | no | «हर कदम दूर ले जा रहा है। अधिक कदम और दूर ले जाएँगे।» |
| «सीखने की दर बढ़ाएँगे» | no | «कदम पहले से ही बहुत लंबे हैं।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const walk = (rate, n) => descentPath(([w]) => [2 * w], [4], rate, n).map(p => p[0]);
const within = rate => walk(rate, 200).findIndex(w => Math.abs(w) < 0.1);
const presses = (points, rate, goal) => { let w = 0, b = 0; for (let i = 1; i <= 400; i++) { ({ w, b } = lineStep(points, w, b, rate)); if (lineError(points, w, b) <= goal) return i; } return null; };
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| a1 | `walk(0.1, 10)[1]` | same | 3.2 |
| a2 | `walk(0.1, 10)[2]` | same | 2.56 |
| a10 | `walk(0.1, 10)[10]` | 0.4294967296 | 0.4295 |
| n1 | `within(0.1)` | same | 17 |
| n005 | `within(0.05)` | same | 36 |
| n3 | `within(0.3)` | same | 5 |
| n5 | `within(0.5)` | same | 1 |
| n9 | `within(0.9)` | same | 17 |
| j1 | `walk(1, 3)[1]` | same | −4 |
| j2 | `walk(1, 3)[2]` | same | 4 |
| g1 | `walk(1.1, 5)[1]` | same | −4.8 |
| g2 | `walk(1.1, 5)[2]` | same | 5.76 |
| g3 | `walk(1.1, 5)[3]` | −6.912 | −6.91 |
| e0 | `lineError(HOME, 0, 0)` | same | 210.5 |
| e1 | `lineError(HOME, 0.9, 2.8)` | 133.055 | 133.1 |
| raw | `presses(HOME_RAW, 0.02, 1.1)` | same | 44 |
| cen | `presses(HOME, 0.1, 1.1)` | same | 17 |
| rawbad | `(() => { const s = lineStep(HOME_RAW, 0, 0, 0.1); return lineError(HOME_RAW, s.w, s.b); })()` | 1509.055 | 1,509.1 |
| w1 | `5 - 0.2 * 2 * 5` | same | 3 |
| w2 | `3 - 0.2 * 2 * 3` | same | 1.8 |
| s1 | `2 * 5` | same | 10 |
| s2 | `2 * 3` | same | 6 |
| p1 | `10 - 0.1 * 2 * 10` | same | 8 |
| p2 | `8 - 0.1 * 2 * 8` | same | 6.4 |
| pa | `10 + 0.1 * 2 * 10` | same | 12 |
| pb | `10 - 2 * 10` | same | −10 |
| pc | `10 - 0.1 * 10` | same | 9 |
| q2 | `2 - 0.5 * (-3)` | same | 3.5 |
| q2a | `2 + 0.5 * (-3)` | same | 0.5 |
| q2b | `2 - (-3)` | same | 5 |

These are true (each is a test):

- `walk(0.5, 1)[1] === 0`
- `Math.max(...walk(1, 10).map(Math.abs)) === 4 && walk(1.1, 20).every((w, i, a) => i === 0 || Math.abs(w) > Math.abs(a[i - 1]))`
- `(() => { const s = lineStep(HOME, 0, 0, 0.1); return Math.abs(s.w - 0.9) < 1e-9 && Math.abs(s.b - 2.8) < 1e-9; })()`
- `presses(HOME_RAW, 0.1, 1.1) === null`

Given: start 4, the rate chips, the worked example's 5 and 0.2, the practice's 10 and 0.1, HOME and HOME_RAW. Steps until |w| < 0.1 by rate: 0.05 → {n005=36}, 0.1 → {n1=17}, 0.3 → {n3=5}, 0.5 → {n5=1}, 0.9 → {n9=17}. The second step at rate 0.1 is {a2=2.56}. The home machine's first press at 0.1 takes the error from 210.5 to {e1=133.1}. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** ढाल की उलटी दिशा में छोटे कदम चलिए। दर ऐसी रखिए कि न देर लगे, न पार कूदें।
> **शब्द का मूल:** अवरोहण = अव (नीचे) + रुह् (चढ़ना) + अन - "नीचे उतरना"
> **अगला पाठ:** 2.6 त्रुटि को पीछे की ओर बाँटना: पश्चप्रसार। हर भार की ढाल कहाँ से आती है।

---

## 2.6 त्रुटि को पीछे की ओर बाँटना: पश्चप्रसार

- Folder `lessons/2-6-backpropagation/` · Stage 4 · Main road
- Under the title: «पश्चप्रसार · backpropagation · बैकप्रॉपगेशन». Time: «लगभग 40 मिनट करने में, 19 मिनट देखने में। दो बैठकों में कीजिए: विराम का स्थान पृष्ठ पर लिखा है।»

### 1. Goal and needs

After this lesson the reader can do one full training step of one neuron by hand and can follow how the slope of the loss travels backwards through a chain of two neurons. Needs 2.3, 2.4, 2.5. Reminder card:

> **याद कीजिए: शृंखला नियम क्या कहता है?**
> कड़ियों की ढालें गुणा होती हैं। u = 3x + 1 और y = u² हो, तो y की ढाल 2u × 3 है।

Second card: > **याद कीजिए: एक कदम कैसे चलते हैं?** > नया मान = पुराना मान − दर × ढाल

### 2. Opening question

> एक न्यूरॉन (neuron) इनपुट को भार w से गुणा करता है और बायस b जोड़ता है। इनपुट 2, w = 0.5, b = 1 है।
> उत्तर 2 आया, जबकि 3 चाहिए था। w और b में से कौन अधिक बदलेगा? पहले अनुमान लगाइए।

Buttons: «w अधिक बदलेगा» (right: slope 2 times as big, because x = 2 multiplies it), «b अधिक बदलेगा», «दोनों बराबर बदलेंगे».

### 3. Experiment

**Picture.** View 1, «एक न्यूरॉन»: from left to right boxes x → «× w» → «+ b» → z → «(z − लक्ष्य)²» → loss, joined by wires. Values in ink on top of each wire (going right). After «पीछे चलिए» the slopes appear under the wires in the slope colour, one wire at a time from right to left, each with the small sum that made it. View 2, «दो न्यूरॉन की शृंखला»: x → w1, b1 → z1 → «ReLU» → h → w2, b2 → y → loss, the same two rows of numbers; one slope is left as an empty box for the reader.

**Controls.** (1) Buttons «आगे चलिए» (forward), «पीछे चलिए» (one wire per press), «कदम चलिए» (moves w and b; view 1). (2) The handle w, view 1: −1 to 2.5, step 0.5; view 2: chips «w1 = 2», «w1 = −2». (3) View chips. Also «पहले जैसा».

`START = { view: 'one', w: 0.5, b: 1, stage: 'start', stepsBack: 0, w1: 2, answer: null }` with x = 2, target = 3, rate = 0.05 (given). `derive` uses `neuronStep` and `chainBackward`.

**Read-outs:** «आया: –», «लक्ष्य: 3», «हानि: –», then the numbers. Label: «काल्पनिक संख्याएँ».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «आगे चलिए, पीछे चलिए, फिर कदम चलिए। हानि 1 से घटकर कितनी रह जाएगी? पहले चुनिए।» chips «0», «0.25», «2.25» | `memo.predicted !== undefined && view === 'one' && stage === 'stepped' && Math.abs(w - 0.7) < 1e-9 && Math.abs(b - 1.1) < 1e-9` | predicted 0.25; after the step `{w:0.7, b:1.1}` | 0.25: «कार्य 1 पूर्ण: हानि {nl=0.25} रह गई, जैसा आपने चुना था।» 0: «कार्य 1 पूर्ण: हानि {nl=0.25} है। एक छोटा कदम पास लाता है, सीधे लक्ष्य पर नहीं पहुँचाता।» 2.25: «कार्य 1 पूर्ण: हानि घटकर {nl=0.25} हुई। {slipl=2.25} तब होता जब ढाल की ही दिशा में चलते।» |
| 2 | «w को ऐसा कीजिए कि दोनों ढालें धन हों, और पीछे तक चलिए। आया हुआ मान लक्ष्य से बड़ा है या छोटा?» | `view === 'one' && slopeW > 0 && slopeB > 0 && stage !== 'start' && stepsBack >= 3` | w 1.5, b 1, stepsBack 3 | «कार्य 2 पूर्ण: मान लक्ष्य से बड़ा है, इसलिए ढाल धन है और अब w और b घटेंगे।» |
| 3 | «‘दो न्यूरॉन की शृंखला’ चुनिए। पीछे चलिए और खाली डिब्बे में w1 की ढाल स्वयं भरिए।» with a number field | `view === 'chain' && w1 === 2 && answer === -0.5` | view chain, w1 2, answer −0.5 | «कार्य 3 पूर्ण: {dH=−0.5} × 1 × 1 = {dW1=−0.5} होता है। हर कड़ी की ढाल पिछली से गुणा हुई।» |

Replies in task 3: 0.5 → «मात्रा सही है, चिह्न देखिए।» · −1 → «w2 = 0.5 से भी गुणा कीजिए।» · −3 → «यह w2 की ढाल है। w1 तक एक कड़ी और है।» · else → «h तक आई ढाल को ReLU की ढाल 1 और इनपुट x = 1 से गुणा कीजिए।»
Hints: 1 «तीनों बटन क्रम से दबाइए।» · 2 «w को 1.5 कीजिए और ‘पीछे चलिए’ दबाते जाइए।» · 3 «h पर ढाल −0.5 लिखी है। वहाँ से एक कड़ी और चलिए।»

After task 2 a line on the page: «यहाँ विराम ले सकते हैं। आपका स्थान सहेजा गया है।»

**क्या हुआ**

1. view one, forward; lights the values.
   > **आगे की गणना** (forward pass): 2 × 0.5 + 1 = {z=2} आया। लक्ष्य 3 था। त्रुटि −1 है और हानि (−1)² = {loss=1} है।
2. view one, back 1; lights the slope at z.
   > **पीछे की गणना** (backward pass) अंत से चलती है। वर्ग की ढाल 2 × त्रुटि है, इसलिए वह 2 × (−1) = {sb=−2} हुई। यही संख्या पीछे भेजी जाती है।
3. view one, back 3; lights the two branches.
   > b सीधे जुड़ता है, इसलिए उसकी ढाल वही −2 है। w को x = 2 गुणा करता है, इसलिए उसकी ढाल −2 × 2 = {sw=−4} है।
4. view chain, back all; lights the slopes from right to left.
   > दो न्यूरॉन हों, तो वही संख्या और पीछे जाती है। हर कड़ी पर वह उस कड़ी की ढाल से गुणा होती है। इसी को **पश्चप्रसार** (backpropagation) कहते हैं। एक बार पीछे चलने में हर भार की ढाल मिल जाती है।
5. view chain, w1 = −2; lights the ReLU.
   > ReLU बंद हो, अर्थात् z1 = {shutz=−1} हो, तो उसकी ढाल 0 है। उसके पीछे के भारों की ढाल भी 0 हो जाती है। वह न्यूरॉन इस उदाहरण से नहीं सीखता।
6. The guess. All end with: > w की ढाल −4 है और b की −2 है। अंतर x = 2 के गुणा से आता है। नया w {nw=0.7} और नया b {nb=1.1} है।
   - w: > आपने w चुना था, और ढाल भी यही कहती है।
   - b: > आपने b चुना था। b का प्रभाव सीधा है, पर w का प्रभाव दुगुना है।
   - same: > आपने कहा था दोनों बराबर। ऐसा तब होता जब इनपुट 1 होता।
   - none: > जिस भार के साथ बड़ा इनपुट जुड़ा है, उसकी ढाल बड़ी होती है।

Text hidden: numbers run right, then a second colour of numbers runs back left, and the loss gets smaller.
Honesty line: > सरल किया गया चित्र: यहाँ हर तार एक ही ओर जाता है। वास्तविक नेटवर्क में एक मान कई स्थानों पर जाता है। तब वहाँ से लौटी सब ढालें जोड़ दी जाती हैं।

### 4. Formula

```
\slp{\dfrac{\partial L}{\partial \prm{w}}} = 2(\out{z} - t) \times \inp{x} \qquad \slp{\dfrac{\partial L}{\partial \prm{b}}} = 2(\out{z} - t)
```

> **ऐसे पढ़िए:** डेल एल बाई डेल डब्ल्यू बराबर दो गुणा, कोष्ठक में ज़ेड ऋण टी, कोष्ठक बंद, गुणा एक्स।
>
> त्रुटि को दुगुना कीजिए। यही b की ढाल है। उसे इनपुट से गुणा कीजिए, तो w की ढाल मिलती है।

| Symbol | Meaning shown on the page |
|---|---|
| `L` | हानि: (z − t)² |
| `z` | न्यूरॉन का आउटपुट: wx + b |
| `t` | लक्ष्य मान: जो आना चाहिए था |
| `x` | इनपुट |

Live: `2(\out{\val{z}{2}} - 3) \times 2 = \slp{\val{slopeW}{-4}}`

### 5. By hand

**Worked example.**
> x = 2, w = 0.5, b = 1, लक्ष्य 3 और दर 0.05 है। प्रशिक्षण का एक पूरा कदम कीजिए।

1. > आगे: z = 0.5 × 2 + 1 = 2
2. > हानि: (2 − 3)² = 1
3. > ढालें: b की 2 × (2 − 3) = −2, और w की −2 × 2 = −4
4. > नया w: 0.5 − 0.05 × (−4) = 0.5 + 0.2 = 0.7
5. > नया b: 1 − 0.05 × (−2) = 1 + 0.1 = 1.1
6. > जाँच: z = 0.7 × 2 + 1.1 = {nz=2.5} है, और हानि (2.5 − 3)² = 0.25 है। 1 से घटी।

**Practice.** A fresh one each time: `PRACTICE.make(seed)` picks x from 1, 2, 3, w and b in steps of 0.5, a target that differs by ±1 or ±2, rate 0.05. The first is always:
> x = 2, w = 1.5, b = 1, लक्ष्य 3 और दर 0.05 है। नया w और नया b निकालिए।

Right: w {mnw=1.3}, b {mnb=0.9}. Mistakes for w: {mbad=1.7} → «ढाल धन है, इसलिए w घटेगा। सूत्र में ऋण चिह्न है।» · {mnox=1.4} → «w की ढाल में इनपुट 2 का गुणा छूट गया।» · else → «पहले z और त्रुटि निकालिए। फिर 2 × त्रुटि, और w के लिए उसे x से गुणा।»
Solution: > z = 1.5 × 2 + 1 = {mz=4} है और त्रुटि 1 है। b की ढाल {mb=2} और w की ढाल {mw=4} है। नया w = 1.5 − 0.2 = 1.3 और नया b = 1 − 0.1 = 0.9 है। हानि 1 से {mnl=0.25} हुई।

### 6. Where in AI

Station `slopes`.
> बड़े मॉडल में भी प्रशिक्षण का हर कदम यही चार काम है: आगे की गणना, हानि, पीछे की गणना, छोटा कदम।
> पीछे की एक ही यात्रा में अरबों ढालें निकल आती हैं। हर भार को अलग-अलग हिलाकर नापना संभव ही नहीं होता।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, Hindi | `yHQ5-8WXBs8` | Backpropagation for one neuron, one input, one training example (in Hindi) | Kshitiz Verma | हिंदी | 12:33 | whole | «एक न्यूरॉन में ढाल को हानि से भार तक पीछे की ओर जाते देखिए।» | title only |
| main, animated | `tIeHLnjs5U8` | Backpropagation calculus \| Deep Learning Chapter 4 | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 10:18 | 0:34 to 6:43 | «देखिए कि एक-एक न्यूरॉन की शृंखला में तीन छोटे अनुपात गुणा होते हैं।» | transcript read |
| extra | `k3B8ZoxTpOk` | Tutorial 5-Chain Rule Of Derivative In Backward Propogation-Krish Naik Hindi | Krish Naik Hindi | हिंदी (अंग्रेज़ी शब्दों के साथ) | 12:08 | whole | «नेटवर्क के अंदर शृंखला नियम को चलते देखिए।» | title only |
| extra | `Ilg3gGewQ5U` | Backpropagation, intuitively \| Deep Learning Chapter 3 | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 12:47 | whole | «बिना सूत्र के देखिए कि हर भार को कितना बदलना है।» | chapter titles |
| extra | `6M1wWQmcUjQ` | Backpropagation in Deep Learning \| Part 1 \| The What? | CampusX | हिंदी (अंग्रेज़ी शब्दों के साथ) | 54:19 | 2:40 to 9:06 | «सुनिए कि पश्चप्रसार अंत है क्या।» | chapter titles |

### 8. Check

**Q1** > x = 3, लक्ष्य 4 है और न्यूरॉन से 5 आया। हानि (z − t)² हो, तो w की ढाल कितनी है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=6} | yes | «2 × (5 − 4) × 3 = 6 है। धन है, इसलिए w घटेगा।» |
| {q1a=2} | no | «यह b की ढाल है। w के लिए इनपुट 3 से भी गुणा कीजिए।» |
| {q1b=−6} | no | «त्रुटि = आया हुआ ऋण लक्ष्य: 5 − 4 = 1 है। चिह्न धन है।» |

**Q2** > पीछे की गणना अंत से ही क्यों चलती है?

| Option | Right? | Explanation shown |
|---|---|---|
| «हर कड़ी की ढाल उससे आगे वाली कड़ी की ढाल से बनती है» | yes | «हानि के पास की ढाल पहले निकलती है। पीछे की हर ढाल उसी को गुणा करके मिलती है, इसलिए कुछ भी दो बार नहीं करना पड़ता।» |
| «इनपुट अंत में रखे होते हैं» | no | «इनपुट आरंभ में हैं। अंत में हानि है, और हमें हानि की ही ढाल चाहिए।» |
| «दिशा से कोई अंतर नहीं पड़ता» | no | «आगे से चलें, तो हर भार के लिए पूरी यात्रा फिर करनी पड़ेगी।» |

**Q3** > किसी न्यूरॉन का इनपुट x = 0 है। इस उदाहरण से उसके w का क्या होगा?

| Option | Right? | Explanation shown |
|---|---|---|
| «नहीं बदलेगा» | yes | «w की ढाल में x का गुणा है। x = 0 हो, तो ढाल 0 है।» |
| «बहुत बदलेगा» | no | «0 इनपुट के साथ w का उत्तर पर कोई प्रभाव नहीं था, इसलिए उसमें सुधार भी नहीं होता।» |
| «0 हो जाएगा» | no | «ढाल 0 होती है, w नहीं। w अपने पुराने मान पर रहता है।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const one = neuronStep({ x: 2, w: 0.5, b: 1, target: 3, rate: 0.05 });
const mirror = neuronStep({ x: 2, w: 1.5, b: 1, target: 3, rate: 0.05 });
const chain = { x: 1, w1: 2, b1: 1, w2: 0.5, b2: 0, target: 2 };
const back = chainBackward(chain), shut = chainBackward({ ...chain, w1: -2 });
const moved = (rate) => ({ ...chain, w1: chain.w1 - rate * back.dW1, b1: chain.b1 - rate * back.dB1, w2: chain.w2 - rate * back.dW2, b2: chain.b2 - rate * back.dB2 });
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| z | `one.z` | same | 2 |
| loss | `one.loss` | same | 1 |
| sw | `one.slopeW` | same | −4 |
| sb | `one.slopeB` | same | −2 |
| nw | `one.newW` | same | 0.7 |
| nb | `one.newB` | same | 1.1 |
| nz | `one.newZ` | same | 2.5 |
| nl | `one.newLoss` | same | 0.25 |
| slipw | `0.5 + 0.05 * -4` | same | 0.3 |
| slipl | `square(0.3 * 2 + 0.9 - 3)` | same | 2.25 |
| mz | `mirror.z` | same | 4 |
| mw | `mirror.slopeW` | same | 4 |
| mb | `mirror.slopeB` | same | 2 |
| mnw | `mirror.newW` | same | 1.3 |
| mnb | `mirror.newB` | same | 0.9 |
| mnl | `mirror.newLoss` | same | 0.25 |
| mbad | `1.5 + 0.05 * 4` | same | 1.7 |
| mnox | `1.5 - 0.05 * 2` | same | 1.4 |
| h | `back.h` | same | 3 |
| y | `back.y` | same | 1.5 |
| cl | `back.loss` | same | 0.25 |
| dY | `back.dY` | same | −1 |
| dW2 | `back.dW2` | same | −3 |
| dB2 | `back.dB2` | same | −1 |
| dH | `back.dH` | same | −0.5 |
| dW1 | `back.dW1` | same | −0.5 |
| dB1 | `back.dB1` | same | −0.5 |
| after | `chainForward(moved(0.05)).loss` | 0.00105625 | 0.001 |
| shutz | `shut.z1` | same | −1 |
| shutl | `shut.loss` | same | 4 |
| shutb | `shut.dB2` | same | −4 |
| shutw | `Math.abs(shut.dW1)` | same | 0 |
| q1 | `2 * (5 - 4) * 3` | same | 6 |
| q1a | `2 * (5 - 4)` | same | 2 |
| q1b | `-2 * (5 - 4) * 3` | same | −6 |

These are true (each is a test):

- `shut.h === 0 && shut.dW1 === 0 && shut.dB1 === 0 && Math.abs(shut.dW2) === 0 && shut.dB2 === -4`
- `Math.abs(gradient(([w1, b1, w2, b2]) => chainForward({ ...chain, w1, b1, w2, b2 }).loss, [2, 1, 0.5, 0])[2] - back.dW2) < 1e-6`
- `chainForward(moved(0.05)).loss < back.loss`

Given: one neuron x 2, w 0.5, b 1, target 3, rate 0.05; chain x 1, w1 2, b1 1, w2 0.5, b2 0, target 2. The sign slip gives w {slipw=0.3} and loss 2.25. Chain forward: z1 = 3, h {h=3}, y {y=1.5}, loss {cl=0.25}; backward: y {dY=−1}, w2 {dW2=−3}, b2 {dB2=−1}, h −0.5, w1 −0.5, b1 {dB1=−0.5}; one step at rate 0.05 brings the loss to {after=0.001}. With w1 = −2: z1 −1, loss {shutl=4}, only b2 has a slope ({shutb=−4}), w1 has {shutw=0}. `PRACTICE.make(1)` is not required to be the first example; `PRACTICE.first` is. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** पश्चप्रसार हानि की ढाल को अंत से आरंभ की ओर भेजता है। हर कड़ी पर वह गुणा होती है।
> **शब्द का मूल:** पश्चप्रसार = पश्च (पीछे) + प्रसार (प्र + सृ, फैलना) - "पीछे की ओर फैलाना" (आधुनिक शब्द)
> **अगला पाठ:** 3.1 संख्याओं की सूची, एक तीर: सदिश। चाहें तो पहले पगडंडी 2.7 छोटे टुकड़ों को जोड़ना: समाकल देखिए।

---

## 2.7 छोटे टुकड़ों को जोड़ना: समाकल

- Folder `lessons/2-7-integral/` · Stage 4 · Side road
- Under the title: «समाकल · integral · इंटीग्रल». Time: «लगभग 20 मिनट करने में, 9 मिनट देखने में»
- Line under the title: «पगडंडी: इसे छोड़ने पर आगे कुछ नहीं अटकेगा।»

### 1. Goal and needs

After this lesson the reader knows that an integral is a sum of many thin strips and that the area under a speed graph is the distance. Idea only: no rules. Needs 2.1. Reminder card:

> **याद कीजिए: ऑटो की दूरी और चाल का संबंध क्या था?**
> दूरी के वक्र की ढाल चाल है। पहले 4 सेकंड में दूरी t² थी और चाल 2t

### 2. Opening question

> ऑटो की चाल 0 से बढ़ते-बढ़ते 3 सेकंड में 6 मीटर प्रति सेकंड हो गई।
> इन 3 सेकंड में वह कितनी दूर गया? पहले अनुमान लगाइए।

Buttons: «6 मीटर» (the last speed), «9 मीटर» (right), «{guessmax=18} मीटर» (top speed all the time).

### 3. Experiment

**Picture.** The graph of speed: time 0 to 3 seconds across, speed 0 to 6 up, the straight line y = 2t. Under it n standing strips of equal width whose tops touch the line at their left edge; the white slivers left above the strips are lightly hatched. A vertical handle T cuts the area at the right. Beside it a road with the auto: it stands at the distance given by the filled area.

**Controls.** (1) Chips for the number of strips: «3», «6», «12», «24», «48». (2) Handle T on the time axis, 1 to 3, step 1. (3) «पहले जैसा».

`START = { n: 3, T: 3 }`. `derive`: `sum = riemannSum(speed, 0, T, n, 'left')`, `true = T²`, `missing = true − sum`.

**Read-outs:** «पट्टियाँ: 3», «पट्टियों का योग: 6 मीटर», «बचा हुआ भाग: 3 मीटर».

| # | Task text | Done when | Witness | Line shown when done |
|---|---|---|---|---|
| 1 | «पट्टियाँ 3 से 6 कीजिए। बचा हुआ भाग कितना रह जाएगा? पहले चुनिए।» chips «वही रहेगा», «आधा», «0» | `memo.predicted !== undefined && n === 6 && T === 3` | predicted half; `{n:6, T:3}` | half: «कार्य 1 पूर्ण: योग {a6=7.5} हुआ और बचा हुआ भाग आधा रह गया, जैसा आपने चुना था।» other: «कार्य 1 पूर्ण: योग {a6=7.5} हुआ। पट्टियाँ दुगुनी करने पर बचा हुआ भाग हर बार आधा होता है।» |
| 2 | «बचा हुआ भाग 0.2 मीटर से कम कीजिए।» | `T === 3 && missing < 0.2` | `{n:48, T:3}` | «कार्य 2 पूर्ण: योग {a48=8.8125} है। 24 पट्टियों पर वह {a24=8.625} था। वह 9 के पास आता जाता है, पर उसे पार नहीं करता।» |
| 3 | «T को 1, फिर 2, फिर 3 पर रखिए। ऑटो की दूरी पढ़कर बताइए: T और दूरी का संबंध क्या है?» buttons «दूरी = 2T», «दूरी = T²», «दूरी = 3T» | `memo.visitedT.size === 3 && memo.answer === 'square'` | T 1, 2, 3 visited, answer square | «कार्य 3 पूर्ण: 1, 4, 9 मिला। यह पाठ 2.1 का दूरी वाला वक्र ही है। हम चाल से चलकर दूरी पर लौट आए।» |

Replies in task 3: 2T → «T = 3 पर दूरी 9 है, 6 नहीं।» · 3T → «T = 1 पर दूरी 1 है, 3 नहीं।»
Hints: 1 «पहले चुनिए, फिर 6 दबाइए।» · 2 «सबसे अधिक पट्टियाँ चुनिए।» · 3 «तीनों स्थानों पर दूरी लिख लीजिए: 1, 4, 9»

**क्या हुआ**

1. `{n:3, T:3}`; lights the strips.
   > चाल हर क्षण बदल रही है। इसलिए समय को छोटे टुकड़ों में बाँटा। हर टुकड़े में चाल को एक-सा माना: चाल × समय, अर्थात् एक पट्टी का क्षेत्रफल।
2. `{n:12, T:3}`; lights the slivers.
   > पट्टियाँ पतली करने पर छूटा हुआ भाग घटता है: योग {a3=6}, फिर 7.5, फिर {a12=8.25} हुआ।
3. `{n:48, T:3}`; lights the whole area.
   > पट्टियाँ अनगिनत पतली हों, तो योग ठीक {area=9} पर पहुँचता है। इस अंतिम योग को **समाकल** (integral) कहते हैं। वह वक्र के नीचे का क्षेत्रफल है।
4. `{n:48, T:2}`; lights the auto.
   > ढाल दूरी से चाल निकालती है। क्षेत्रफल चाल से दूरी निकालता है। अवकलज और समाकल एक-दूसरे के उलटे काम हैं।
5. The guess. All end with: > त्रिभुज का क्षेत्रफल: 3 × 6 ÷ 2, अर्थात् 9 मीटर है।
   - 9: > आपका अनुमान 9 मीटर था, और क्षेत्रफल भी यही है।
   - 6: > आपका अनुमान 6 था। वह अंतिम चाल है, दूरी नहीं।
   - 18: > आपका अनुमान 18 मीटर था। वह तब होता जब ऑटो आरंभ से ही पूरी चाल पर चलता।
   - none: > चाल बदलती रही, इसलिए उसे टुकड़ों में जोड़ना पड़ता है।

Text hidden: strips get thinner, the gaps above them close, and the auto settles at one place.
Honesty line: > यहाँ पट्टियाँ रेखा के नीचे रखी हैं, इसलिए योग सदा कम आता है। ऊपर तक रखें, तो 3 पट्टियों पर {over=12} आता। दोनों 9 पर मिलते हैं।

### 4. Formula

```
\out{\hi{क्षेत्रफल}} \approx \sum \hi{ऊँचाई} \times \hi{चौड़ाई} \qquad \int_0^3 2t\, dt = \out{9}
```

> **ऐसे पढ़िए:** क्षेत्रफल लगभग बराबर सिग्मा, ऊँचाई गुणा चौड़ाई। दूसरा: समाकल, शून्य से तीन तक, दो टी डी टी, बराबर नौ।
>
> वक्र के नीचे पतले आयत बनाइए। हर आयत की ऊँचाई को चौड़ाई से गुणा कीजिए और सब जोड़िए। आयत जितने पतले, उत्तर उतना सही।

| Symbol | Meaning shown on the page |
|---|---|
| `∫` | समाकल: अनगिनत पतले टुकड़ों का योग। चिह्न लंबा खिंचा हुआ S है |
| `0, 3` | कहाँ से कहाँ तक |
| `dt` | एक टुकड़े की बहुत छोटी चौड़ाई |

### 5. By hand

**Worked example.**
> चाल 2t है। 0 से 2 सेकंड तक की दूरी 4 पट्टियों से निकालिए।

1. > हर पट्टी की चौड़ाई: 2 ÷ 4 = 0.5 सेकंड
2. > बाएँ किनारे पर ऊँचाइयाँ: 0, 1, 2, 3
3. > योग: (0 + 1 + 2 + 3) × 0.5 = {w4=3} मीटर
4. > पूरा त्रिभुज: 2 × 4 ÷ 2 = {w4e=4} मीटर। पट्टियाँ कम थीं, इसलिए योग थोड़ा कम आया।

**Practice.**
> एक टंकी में पानी आने की दर हर मिनट बढ़ती है: x मिनट पर 4x लीटर प्रति मिनट। 5 मिनट में कितना पानी आया? (संकेत: ग्राफ़ त्रिभुज है।)

Right: {p=50}. Mistakes: {pm=100} → «यह पूरा आयत है। दर 0 से बढ़ी थी, इसलिए त्रिभुज लीजिए: आधा।» · {pt=20} → «यह अंतिम दर है। दर को समय के साथ जोड़ना है।» · {ps=40} → «5 पट्टियों से इतना आता है। त्रिभुज का पूरा क्षेत्रफल लीजिए।» · else → «आधार 5, ऊँचाई 20 वाले त्रिभुज का क्षेत्रफल निकालिए।»
Solution: > 5 × 20 ÷ 2 = 50 लीटर पानी आया।

### 6. Where in AI

Station `next`.
> **प्रायिकता** (probability) के वक्र में क्षेत्रफल ही प्रायिकता है: ‘ऊँचाई 150 और 160 के बीच’ का उत्तर वक्र के नीचे का भाग है। पाठ 5.2 में यही मिलेगा।
> इस मार्ग पर इससे आगे समाकल की आवश्यकता नहीं पड़ेगी।

### 7. Videos

| Role | ID | Title | Maker | Language | Length | Watch | इसमें क्या देखना है | Known from |
|---|---|---|---|---|---|---|---|---|
| main, animated | `rfG8ce4nNh0` | Integration and the fundamental theorem of calculus \| Chapter 8, Essence of calculus | 3Blue1Brown | अंग्रेज़ी (हिंदी आवाज़ उपलब्ध) | 20:46 | 0:00 to 8:33 | «देखिए कि चाल × समय की पतली पट्टियाँ ग्राफ़ के नीचे का क्षेत्रफल भर देती हैं।» | transcript read |

No good Hindi video was found; the page says: «इस विषय का कोई अच्छा छोटा हिंदी वीडियो हमें नहीं मिला। अंग्रेज़ी वीडियो में हिंदी आवाज़ चुन सकते हैं।» Then the playlist box of `plan/0-shared.md` section 10 (*Essence of calculus*).

### 8. Check

**Q1** > एक कार 4 घंटे तक 5 किलोमीटर प्रति घंटा की एक-सी चाल से चली। चाल के ग्राफ़ के नीचे का क्षेत्रफल कितना है?

| Option | Right? | Explanation shown |
|---|---|---|
| {q1=20} | yes | «आयत: 5 × 4 = 20 है, और यही दूरी है।» |
| {q1a=9} | no | «क्षेत्रफल में ऊँचाई और चौड़ाई गुणा होती हैं, जुड़ती नहीं।» |
| «5» | no | «यह केवल ऊँचाई, अर्थात् चाल है।» |

**Q2** > पट्टियों की संख्या बढ़ाने पर क्या होता है?

| Option | Right? | Explanation shown |
|---|---|---|
| «योग वास्तविक क्षेत्रफल के पास आता है» | yes | «हर बार दुगुनी पट्टियों पर छूटा हुआ भाग आधा रह जाता है।» |
| «योग बिना सीमा बढ़ता जाता है» | no | «पट्टियाँ अधिक हैं, पर हर एक पतली है। योग 9 के पार नहीं जाता।» |
| «योग वही रहता है» | no | «3 पट्टियों पर 6 था, 48 पर 8.8125 है।» |

**Q3** > अवकलज और समाकल का संबंध क्या है?

| Option | Right? | Explanation shown |
|---|---|---|
| «दोनों एक-दूसरे के उलटे काम हैं» | yes | «दूरी की ढाल से चाल मिली, चाल के क्षेत्रफल से दूरी।» |
| «दोनों एक ही काम के दो नाम हैं» | no | «एक ढाल देता है, दूसरा क्षेत्रफल।» |
| «दोनों का कोई संबंध नहीं» | no | «कार्य 3 में चाल से चलकर ठीक वही दूरी मिली जो 2.1 में थी।» |

### 9. Known answers for the tests

From this lesson's `lesson.js`:

```js
const speed = t => 2 * t, strips = n => riemannSum(speed, 0, 3, n, 'left');
```

| Key | Call | Value | Shown as |
|---|---|---|---|
| a3 | `strips(3)` | same | 6 |
| a6 | `strips(6)` | same | 7.5 |
| a12 | `strips(12)` | same | 8.25 |
| a24 | `strips(24)` | same | 8.625 |
| a48 | `strips(48)` | same | 8.8125 |
| area | `riemannSum(speed, 0, 3, 48)` | same | 9 |
| topspeed | `speed(3)` | same | 6 |
| guessmax | `speed(3) * 3` | same | 18 |
| over | `riemannSum(speed, 0, 3, 3, 'right')` | same | 12 |
| w4 | `riemannSum(speed, 0, 2, 4, 'left')` | same | 3 |
| w4r | `riemannSum(speed, 0, 2, 4, 'right')` | same | 5 |
| w4e | `riemannSum(speed, 0, 2, 40)` | same | 4 |
| p | `riemannSum(x => 4 * x, 0, 5, 50)` | same | 50 |
| pm | `4 * 5 * 5` | same | 100 |
| pt | `4 * 5` | same | 20 |
| ps | `riemannSum(x => 4 * x, 0, 5, 5, 'left')` | same | 40 |
| q1 | `5 * 4` | same | 20 |
| q1a | `5 + 4` | same | 9 |

These are true (each is a test):

- `[3, 6, 12, 24, 48].every(n => Math.abs(9 - strips(n) - 9 / n) < 1e-9)`

Given: speed 2t, T up to 3, the chips, the practice's rate 4x for 5 minutes. With the right edge instead of the left, 4 strips over 2 seconds give {w4r=5}. No task is done at `START`.

### 10. Closing

> **एक पंक्ति में:** समाकल बहुत पतले टुकड़ों का योग है, और वक्र के नीचे का क्षेत्रफल देता है।
> **शब्द का मूल:** समाकल = सम् (साथ, पूरा) + आ + कल् (गिनना) - "सब टुकड़ों को साथ गिनना" (आधुनिक शब्द)
> **अगला पाठ:** 3.1 संख्याओं की सूची, एक तीर: सदिश। भाग 2 पूर्ण हुआ।
