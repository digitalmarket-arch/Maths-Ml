# Glossary and language rules

One place for every word of the site, so that a thing never has two names. The builder copies Hindi words from here and from the lesson files, and never invents a term. `assets/data/glossary.js` is made from part B; `tests/hindi.test.js` is made from the avoid cells of parts B and C.

**Two languages.** The site is in Hindi and in English, and the reader chooses. Parts B to E hold the English beside the Hindi. In parts B, D and E the English columns are filled for the rows that the built pages use. A stage fills them for its new rows before it adds them to `glossary.js`; `tests/glossary.test.js` compares the two. The rules for the English text stand at the end of part F.

Parts: A Rulings · B Terms · C Words of the site · D Symbols · E Formulas read aloud · F Style rules · G Not verified · H Sanskrit notes, lesson by lesson

## A. Rulings

The owner's rule is the default: a Sanskrit-based Hindi word is chosen over an Urdu-origin one (प्रश्न, उत्तर, उदाहरण, परिणाम), and a rare word is explained the first time. Three things follow from applying it honestly:

1. **Plain before bookish.** Where two Sanskrit-based words exist, the plainer one is used (केवल, अंतर, लगभग, अधिक, उपयोग, यदि … तो; निकालिए, not ज्ञात कीजिए).
2. **A short list of everyday words of Persian or Arabic origin is kept**, because their Sanskrit twins are exam language that a beginner stumbles on, and school books use them too: सही, गलत, कम, तेज़, कदम, खर्च, औसत, पैमाना, खाना (a cell of a table), खाली, हज़ार, बाज़ार, कागज़, दुकान, याद, हर, बाद, या, कि. Each can be swapped in one place if the owner prefers the other word (for example कदम → पग, खर्च → व्यय, सही → ठीक).
3. **Computing words stay as the English loan in Devanagari** (बिट, बाइट, इनपुट, आउटपुट, नेटवर्क, मॉडल, टोकन, वीडियो, बटन), as school computer books write them. AI words with no official Hindi name also stay (एम्बेडिंग, सॉफ़्टमैक्स, एन्ट्रॉपी, कैश).

Names settled where the sources disagree:

| Thing | Name on the site | Not used for it | Why |
|---|---|---|---|
| slope of a line or of a curve at a point | ढाल | प्रवणता | One word per thing. Class 12 books also say प्रवणता for a tangent's slope; a lesson says so once where a video uses it (2.1). |
| gradient (the list of slopes) | प्रवणता | ढाल | The brief's lesson names. |
| rank of a matrix | कोटि, written निम्न-कोटि or «कोटि (rank)» | जाति, रैंक | Lesson 3.7 says at first use: «यहाँ कोटि का अर्थ गुणवत्ता नहीं, सरल टुकड़ों की गिनती है।» |
| rows × columns of a matrix | आकार | कोटि | Class 12 books say कोटि for this; the site keeps कोटि for rank only. |
| similarity | समानता | सादृश्य | For "equal" the site says बराबर. |
| every test (medical, A/B) and the quiz piece | जाँच | परीक्षण (once in brackets in 5.4) | प्रयोग = experiment only; उपयोग = use. |
| data | डेटा, introduced once as «डेटा (data), अर्थात् आँकड़े» | डाटा | Invented data is labelled «काल्पनिक संख्याएँ». |
| mean, average | माध्य from lesson 5.1 on; औसत before it and in औसत त्रुटि, औसत हानि, औसत चाल | मध्यमान | 5.1 says once: «औसत का पाठ्यपुस्तक वाला नाम माध्य है।» |
| graph | ग्राफ़ | आलेख (except in दंड आलेख) | To a newspaper reader आलेख is an article. |
| speed | चाल | गति, रफ़्तार, वेग | Also for the animation speed. |
| length of a vector | लंबाई (परिमाण once in brackets) | मापांक | परिमाण looks like परिणाम. |
| step of a method, of the player, of training | चरण | स्टेप | |
| one move of a parameter downhill | कदम; its size is «कदम की लंबाई», set by the सीखने की दर | चरण | The owner's alternative is पग. |
| gap between two quantization levels | स्तर-अंतर | स्टेप | Coined for the site. |
| scale (of an axis, of data, of weights) | पैमाना | स्केल, मापनी | |
| change | परिवर्तन (noun, Δ); बदलना (verb) | बदलाव as a term | |
| bias, the b in wx + b | बायस | अभिनति, पक्षपात | Those two mean other things. |
| error and loss | त्रुटि = the gap for one example or one line; हानि = the single number a loss function gives | गलती, नुकसान | भूल is a person's mistake. |
| weight and parameter | भार multiplies an input; प्राचल = every learned number (weights and biases) | वज़न | |
| memory (RAM) and storage | स्मृति (memory, मेमोरी); भंडारण | याद | Part 7 gives «मेमोरी» in brackets at first use in each lesson, because phones and laptops print that word. |
| rounding and approximation | पूर्णांकन; सन्निकटन | | Two different things (7.2 and 3.7). |
| prediction, target, the reader's guess | पूर्वानुमान; लक्ष्य मान; अनुमान | | |
| layer, level | परत; स्तर | | Never call the pieces of a low-rank table परत. |
| drag | पकड़कर खिसकाइए | खींचिए | खींचिए means "draw" in school books. |

Kept from the brief although the sources say otherwise (each gets its plain meaning at first use): योग-चिह्न (sources: संकलन-चिह्न), सूचकांक (a price index in daily Hindi), समाकल (class 12: समाकलन for the act), प्रत्याशित मान (class 12: प्रत्याशा), पश्चप्रसार (in no source), शृंखला (school books print श्रृंखला).

## B. Terms

- **key** is the `data-term` id. **Hindi** is the only name allowed; (स्त्री.) and (पुं.) mark the gender for agreement.
- **avoid**: not to be used for this thing. "(brackets only)" = allowed in round brackets beside the Hindi name at first use, nowhere else. "(= …)" = the word belongs to another thing. A test built from this column strips these English notes first.
- **Sanskrit note**: copied from a note whose every dictionary quote was checked by code against digitised Sanskrit dictionaries (Monier-Williams 1899, Apte, Wilson and others). "(आधुनिक शब्द)" = the parts are old, the word is modern. "(शब्द पुराना, यह अर्थ नया)" = an old word whose maths meaning is modern. "[care]" = usable as written; add nothing. Empty = print no note. The glossary page may show these; a lesson's closing line uses part H.
- **source**: N11, N12 = NCERT maths classes 11, 12; N10 = NCERT maths class 10 or below; N-stat, N-phys = NCERT class 11 statistics, physics; N-oth = another NCERT book; CSTT = older glossaries of the Commission for Scientific and Technical Terminology; Eng-Dev = English word in Devanagari; Latin = stays in Latin letters; everyday = common Hindi word; coined = put together for this site, "(brief)" if the brief gave it.
- **conf**: H, M, L. Every L row is unverified as an official term.
- **plain gloss in English**: the meaning for the English pages, at most ten words. **word origin in English**: the Sanskrit note in English, about the same Hindi word (part F, rule 11 of the English text). An empty note stays empty.
- **first lesson**: the lesson that introduces the word (set by code from the lesson files). `-` = no lesson uses it yet: keep the row for its ruling, leave it out of the glossary page.

|key|English|Hindi|plain gloss for first use|avoid|Sanskrit note|source|conf|first lesson|plain gloss in English|word origin in English|
|---|---|---|---|---|---|---|---|---|---|---|
|function|function|फलन|हर इनपुट पर एक उत्तर देने वाला नियम|फंक्शन, प्रकार्य|फलन = फल् (फल देना) + अन - "जो नियम से एक फल (परिणाम) दे" (शब्द पुराना, यह अर्थ नया)|N11|H|1.1|a rule that gives one answer for every input|फलन (phalan) = फल् (to bear fruit) + अन - "that which gives one fruit, a result, by rule" (an old word with a new meaning)|
|input|input|इनपुट|जो संख्या भीतर डालते हैं|निवेश, निविष्ट||Eng-Dev|H|1.1|the number you put in||
|output|output|आउटपुट|जो संख्या बाहर निकलती है|निर्गत, निर्गम||Eng-Dev|H|1.1|the number that comes out||
|rule|rule|नियम|तय ढंग जो हर बार चलता है|कायदा|नियम = नि (नीचे, भीतर) + यम् (थामना, रोकना) - "जो बाँधकर रखे"|N11|H|1.1|
|number|number|संख्या|गिनती या माप बताने वाला मान|अंक (= digit), तादाद|संख्या = सम् (साथ, पूरा) + ख्या (बताना) - "गिनकर बताई गई मात्रा"|N11|H|1.1|
|value|value|मान|किसी चर या फलन की संख्या|मूल्य (= दाम), वैल्यू|मान = मा (नापना) + अन - "नाप; नापी गई मात्रा"|N11|H|5.1|the number that a variable or a function has|मान (maan) = मा (to measure) + अन - "a measure, a measured amount"|
|variable|variable|चर|बदल सकने वाली संख्या का नाम|परिवर्ती, वेरिएबल|चर = चर् (चलना) + अ - "चलने वाला; जो स्थिर न रहे" (शब्द पुराना, यह अर्थ नया)|N10|H|1.3|the name of a number that can change|चर (char) = चर् (to move) + अ - "that which moves and does not stay fixed" (an old word with a new meaning)|
|model|model|मॉडल|संख्याओं से बना नियम जो उत्तर देता है|निदर्श, प्रतिरूप||Eng-Dev|H|1.1|a rule made of numbers that gives answers||
|experiment|experiment|प्रयोग|स्वयं बदलकर देखने की क्रिया|परीक्षण; प्रयोग for “use” (say उपयोग)|प्रयोग = प्र + युज् (जोड़ना, काम में लगाना) - "काम में लाकर देखना"|N10|H|2.1|changing something yourself and watching|प्रयोग (prayog) = प्र + युज् (to join, to put to use) - "seeing by putting to use"|
|graph|graph|ग्राफ़|फलन का चित्र: रेखा या वक्र|आलेख (except in दंड आलेख), लेखाचित्र, ग्राफ||N10|H|1.1|the picture of a function: a line or a curve||
|axis|axis|अक्ष (x-अक्ष, y-अक्ष)|ग्राफ़ की नाप वाली सीधी रेखा|धुरी, एक्सिस|अक्ष = संस्कृत में "धुरी" - "जिस रेखा के सहारे नापते हैं"|N11|H|1.2|
|point|point|बिंदु|ग्राफ़ पर एक तय जगह|बिन्दु, पॉइंट|बिंदु = संस्कृत में "बूँद, छोटा चिह्न" - "बूँद जितना छोटा स्थान"|N11|H|1.1|one fixed place on a graph|बिंदु (bindu) = in Sanskrit "a drop, a small mark" - "a place as small as a drop"|
|coordinates|coordinates|निर्देशांक|बिंदु का पता बताने वाली दो संख्याएँ|भुज, कोटि|निर्देशांक = निर्देश (निर् + दिश्, बताना) + अंक (संख्या) - "स्थान बताने वाली संख्या" (आधुनिक शब्द)|N11|H|-|
|step|step (of a method, of the player, of training)|चरण|पूरी विधि का एक छोटा भाग|पद (= term), सोपान, कदम (= walk-step), स्टेप||N10|H|3.4|
|straight-line|straight line|सरल रेखा|बिना मुड़े चलने वाली सीधी रेखा|ऋजु रेखा|सरल = सृ (चलना) + अल; रेखा = लिख् (लकीर खींचना) से|N11|H|1.2|
|slope|slope|ढाल (स्त्री.)|1 आगे बढ़ने पर कितना ऊपर|प्रवणता (= gradient), ढलान, झुकाव, स्लोप||N11|H|1.2|how far up for 1 step along||
|rise|rise|ऊपर की दूरी|दो बिंदुओं के बीच y का परिवर्तन|उठान, राइज़||coined|L|1.2|the change in y between two points||
|run|run|आगे की दूरी|दो बिंदुओं के बीच x का परिवर्तन|रन||coined|L|1.2|the change in x between two points||
|intercept|y-intercept|y-अंतःखंड|जहाँ रेखा y-अक्ष को काटती है|इंटरसेप्ट||N11|M|-|
|linear|linear|रैखिक|जिसका ग्राफ़ सीधी रेखा हो|रेखीय, एकघात, लीनियर|रैखिक = रेखा (लकीर) + इक (से जुड़ा) - "सीधी रेखा जैसा" (आधुनिक शब्द)|N12|H|2.7|
|positive-negative|positive, negative (number)|धनात्मक, ऋणात्मक|शून्य से बड़ा, शून्य से छोटा|सकारात्मक, नकारात्मक, पॉज़िटिव (= test result)||N11|H|4.2|
|difference|difference, gap|अंतर|एक मान में से दूसरा घटाने पर बचा|फ़र्क, अन्तर||N10|H|1.2|what is left when one value is taken from another||
|parameter|parameter|प्राचल|मॉडल की सीखी जाने वाली संख्या|मापदंड; पैरामीटर (brackets at first use only)||N11|H|1.2|a number that the model learns||
|data|data|डेटा (पुं.)|इकट्ठी की गई संख्याएँ, अर्थात् आँकड़े|डाटा, दत्त; आँकड़े (only as this gloss)||Eng-Dev|M|3.6|
|prediction|prediction|पूर्वानुमान|मॉडल का बताया हुआ उत्तर|अनुमान (= the learner’s guess), प्रागुक्ति, भविष्यवाणी||N10|M|-|
|error|error; residual|त्रुटि (स्त्री.)|पूर्वानुमान और सही मान का अंतर|गलती, भूल (= a person’s mistake), एरर; अवशिष्ट (residual: once in brackets, 5.3)|त्रुटि = त्रुट् (टूटना) + इ - "टूट; छोटी-सी चूक" (शब्द पुराना, यह अर्थ नया)|N-phys|H|1.2|the difference between the prediction and the true value|त्रुटि (truti) = त्रुट् (to break) + इ - "a break, a small slip" (an old word with a new meaning)|
|power|power|घात (स्त्री.)|एक ही संख्या का बार-बार गुणा|पावर|घात = हन् (चोट करना) से - गणित में "गुणा का फल; बार-बार गुणा"|N10|H|1.3|
|base|base|आधार|वह संख्या जिसका बार-बार गुणा होता है|बेस||N10|H|1.3|
|exponent|exponent|घातांक|ऊपर लिखी छोटी संख्या: कितनी बार गुणा|सूचकांक (= index)|घातांक = घात (बार-बार गुणा) + अंक (संख्या) - "घात बताने वाली संख्या" (आधुनिक शब्द)|N10|H|1.3|
|square|square (of a number)|वर्ग|संख्या का अपने-आप से गुणा|स्क्वेयर; वर्ग for “class” (say श्रेणी)|वर्ग = संस्कृत में "समूह, श्रेणी"; गणित में "संख्या × वही संख्या"|N10|H|8.2|
|square-root|square root|वर्गमूल|वह संख्या जिसका वर्ग यह संख्या है|रूट, अंडर रूट||N10|H|3.1|
|exp-growth|exponential growth|चरघातांकी वृद्धि|हर बार उतने ही गुना बढ़ना|घातीय वृद्धि, एक्सपोनेंशियल|चरघातांकी = चर (बदलने वाला) + घातांक + ई (आधुनिक शब्द); वृद्धि = वृध् (बढ़ना) + ति|N12, CSTT|M|1.3|
|doubling|doubling|दुगुना होना|हर बार पहले का 2 गुना|दोगुना, डबल||N10|H|-|
|fold|-fold, times as much|गुना|3 गुना: तीन बार जितना|गुणा (= the operation)||N10|H|1.3|
|bar|bar; bar chart|दंड; दंड आलेख|ऊँचाई से तुलना दिखाती खड़ी पट्टी|दंड-आरेख, बार चार्ट||N10|H|1.3|
|bit|bit|बिट|सबसे छोटी इकाई: 0 या 1|बिट्स, द्वयंक||Eng-Dev|H|1.3|
|switch|switch|स्विच|जो या तो चालू है या बंद|||Eng-Dev|H|1.3|
|pattern|pattern (of switches)|स्थिति|स्विचों का एक चालू-बंद जमाव|पैटर्न, संयोजन, हालत||coined|L|1.3|
|logarithm|logarithm|लघुगणक|कितनी घात चाहिए, यह बताने वाली संख्या|लॉगरिदम; लॉग (only when reading aloud)|लघुगणक = लघु (छोटा, हल्का) + गणक (गिनने वाला) - "गणना को छोटा करने वाला" (आधुनिक शब्द)|N12|H|1.4|
|scale|scale (of an axis, of data, of weights)|पैमाना|नाप के निशान बाँटने का ढंग|स्केल, मापनी, मापक्रम||N10|M|1.4|
|log-scale|log scale|लघुगणकीय पैमाना|हर निशान पर मान 10 गुना|लॉग स्केल||CSTT, N10|M|1.4|
|sum|sum|योग|जोड़ने पर मिला कुल उत्तर|जोड़ (as a term), संकलन, टोटल|योग = युज् (जोड़ना) + अ - "जोड़"|N11|H|1.5|
|sum-sign|sum sign Σ|योग-चिह्न|कई संख्याएँ जोड़ने का छोटा चिह्न|संकलन-चिह्न, सिग्मा संकेतन|योग = युज् (जोड़ना) + अ|coined (brief)|M|1.5|
|index|index (of a sum)|सूचकांक|गिनती रखने वाला छोटा अक्षर, जैसे i|पादांक, अभिसूचक, इंडेक्स|सूचकांक = सूचक (बताने वाला) + अंक (संख्या) - "क्रम बताने वाली संख्या" (आधुनिक शब्द)|N-phys|M|1.5|
|term|term|पद|जोड़ में आने वाला एक-एक टुकड़ा|चरण (= step), टर्म||N11|H|1.5|
|product|product|गुणनफल|गुणा करने पर मिला उत्तर|उत्पाद, प्रोडक्ट|गुणनफल = गुणन (गुणा) + फल (परिणाम) - "गुणा करने का परिणाम"|N11|H|1.3|
|mean|mean, average|माध्य (बोलचाल: औसत)|सबको जोड़कर गिनती से भाग देना|मध्यमान, एवरेज, समांतर माध्य|माध्य = मध्य (बीच) से - "बीच का"|N11|H|5.1|
|weight|weight|भार|इनपुट को कितना महत्व, यह संख्या|वज़न, वेट, तौल|भार = भृ (उठाना, ढोना) + अ - "बोझ"|N-stat, CSTT|H|1.2|a number that says how much an input counts|भार (bhaar) = भृ (to lift, to carry) + अ - "a load"|
|weighted-sum|weighted sum|भारित योग|हर संख्या को भार से गुणा करके जोड़ना|||N-stat|M|-|
|neuron|neuron|न्यूरॉन|गुणा-जोड़ करने वाली छोटी इकाई|तंत्रिका कोशिका, न्यूरान||Eng-Dev|M|1.5|a small unit that multiplies and adds||
|e|the number e|संख्या e|लगभग 2.718 की एक स्थिर संख्या|ई (in running text)||Latin|H|1.6|
|natural-log|natural logarithm|प्राकृतिक लघुगणक (ln)|e की कौन-सी घात, यह बताता है|नेपिरीय लघुगणक, नैचुरल लॉग||N12|H|1.6|
|compound-interest|compound interest|चक्रवृद्धि ब्याज|ब्याज पर भी ब्याज लगना|सूद-दर-सूद||N10|H|1.6|
|rate|rate|दर (स्त्री.)|हर इकाई पर कितना|रेट||N10|H|3.3|how much for each unit||
|calculus|calculus|कलन|परिवर्तन को नापने का गणित|कैलकुलस|कलन = कल् (गिनना) + अन - "गिनने की क्रिया" (शब्द पुराना, यह अर्थ नया)|N11|H|2.1|the maths of measuring change|कलन (kalan) = कल् (to count) + अन - "the act of counting" (an old word with a new meaning)|
|derivative|derivative|अवकलज|उस बिंदु पर वक्र की ढाल|व्युत्पन्न, अवकलन (= the act), डेरिवेटिव|अवकलज = अवकल (अव + कल्, गिनना) + ज (से जन्मा) - "अवकलन से मिला फलन" (आधुनिक शब्द)|N11|H|2.1|the slope of the curve at that point|अवकलज (avakalaj) = अवकल (अव + कल्, to count) + ज (born from) - "the function that comes from avakalan", the act of finding slopes (a modern word)|
|curve|curve|वक्र|मुड़ी हुई रेखा|कर्व||N11|H|2.1|a line that bends||
|tangent|tangent|स्पर्श रेखा|वक्र को एक बिंदु पर छूती रेखा|स्पर्शी, टैन्जेंट|स्पर्श रेखा = स्पर्श (स्पृश्, छूना) + रेखा (लकीर) - "छूकर निकलती रेखा"|N11|H|2.1|the line that touches the curve at one point|स्पर्श रेखा (sparsh rekha) = स्पर्श (स्पृश्, to touch) + रेखा (line) - "the line that passes by touching"|
|secant|secant|छेदक रेखा|वक्र को दो बिंदुओं पर काटती रेखा|जीवा, सीकेंट||N10|H|2.1|the line that cuts the curve at two points||
|limit|limit|सीमा (स्त्री.)|वह मान जिसके पास उत्तर पहुँचता जाए|लिमिट; सीमा for “threshold”|सीमा = संस्कृत में "मेड़, छोर" - "जहाँ तक जाया जा सके"|N11|H|2.1|the value that the answer comes closer and closer to|सीमा (seema) = in Sanskrit "a boundary, an edge" - "as far as one can go"|
|approaches|tends to, approaches|की ओर जाता है|पास और पास पहुँचता जाता है|की ओर अग्रसर होता है, टेंड्स टू||everyday|M|2.1|
|instant|instant|क्षण|समय का एक अकेला बिंदु|पल, लम्हा, तात्कालिक||N-phys|H|2.1|one single point of time||
|speed|speed|चाल (स्त्री.)|कितनी तेज़, दिशा देखे बिना|गति (= motion), रफ़्तार, वेग, स्पीड||N-phys|H|2.1|how fast, without looking at the direction||
|distance|distance|दूरी|दो जगहों के बीच की नाप|फ़ासला||N10|H|2.1|the measure between two places||
|change|change Δ|परिवर्तन|कोई मान कितना बदला|बदलाव (as a term), तब्दीली, अल्प वृद्धि||N-phys|H|2.1|how much a value has changed||
|rate-of-change|rate of change|परिवर्तन की दर|x के 1 बढ़ने पर y कितना बदले|बदलाव की दर||N12|H|-|
|wrt|with respect to|के सापेक्ष|x के सापेक्ष: x के बदलने पर|||N12|H|-|
|differentiation|differentiation|अवकलन|अवकलज निकालने की क्रिया|अवकलज (= the result)|अवकलन = अव (नीचे, अलग) + कलन (कल्, गिनना) - "अवकलज निकालने की क्रिया" (आधुनिक शब्द)|N12|H|2.1|the act of finding the derivative|अवकलन (avakalan) = अव (down, apart) + कलन (कल्, to count) - "the act of finding the derivative" (a modern word)|
|strip|strip|पट्टी|लंबा और बहुत पतला आयत|||everyday|M|2.2|
|exp-function|exponential function|चरघातांकी फलन|फलन जिसमें चर घात में बैठा हो|एक्सपोनेंशियल फलन||N12|H|-|
|sigmoid|sigmoid|सिग्मॉइड|हर संख्या को 0 से 1 में लाए|||Eng-Dev|L|6.1|
|relu|ReLU|ReLU|ऋणात्मक को 0 करे, शेष वैसा ही|रेलू (in running text)||Latin|L|3.5|
|chain-rule|chain rule|शृंखला नियम|फलन के भीतर फलन की ढाल का नियम|श्रृंखला नियम, चेन रूल|शृंखला = संस्कृत में “साँकल”|N12|H|2.3|
|composite|composite function|संयुक्त फलन|एक फलन के भीतर दूसरा फलन|कंपोज़िट फलन||N12|H|-|
|ratio|ratio|अनुपात|दो मात्राओं की भाग से तुलना|समानुपात, रेशियो|अनुपात = अनु (साथ-साथ) + पात (पत्, गिरना) - "एक की तुलना में दूसरा कितना"|N10|H|2.2|
|partial-derivative|partial derivative|आंशिक अवकलज|शेष चर रोककर एक चर की ढाल|पार्शियल डेरिवेटिव|आंशिक = अंश (भाग) + इक (से जुड़ा) (आधुनिक शब्द)|CSTT|H|2.4|
|gradient|gradient|प्रवणता (स्त्री.)|ढालों की सूची: हर इनपुट की एक|ढाल (= one slope), ग्रेडिएंट; प्रवणता for the slope of a tangent (N12)|प्रवणता = प्रवण (ढलवाँ, झुका हुआ) + ता - "ढलान, झुकाव"|CSTT|H|2.4|
|contour|contour line; contour map|समोच्च रेखा; समोच्च मानचित्र|बराबर ऊँचाई की जगहों को जोड़ती रेखा|कंटूर, नक्शा||CSTT|M|2.4|
|gradient-descent|gradient descent|प्रवणता अवरोहण|ढाल की उलटी दिशा में छोटे कदम|ग्रेडिएंट डिसेंट (brackets only)|अवरोहण = अव (नीचे) + रुह् (चढ़ना) + अन|coined (brief)|M|2.5|
|walk-step|step (one move downhill)|कदम|प्राचल का एक बार थोड़ा खिसकना|चरण (= step of a method), स्टेप; पग (kept as the owner's alternative)||everyday|M|2.5|moving a parameter a little, once||
|learning-rate|learning rate, step size η|सीखने की दर|कदम की लंबाई तय करने वाली संख्या|अधिगम दर; लर्निंग रेट (brackets only)||coined|L|2.5|
|minimum|minimum|न्यूनतम|सबसे छोटा मान|निम्नतम, निम्निष्ठ, मिनिमम||N11|H|-|
|valley|valley|घाटी|सबसे नीची जगह के आसपास का भाग|||everyday|H|2.4|
|training|training|प्रशिक्षण|उदाहरण दिखाकर मॉडल को सिखाना|ट्रेनिंग, अधिगम||everyday|M|2.5|
|backprop|backpropagation|पश्चप्रसार|हर प्राचल की ढाल पीछे की ओर निकालना|पश्च-संचरण; बैकप्रोपेगेशन (brackets only)|पश्चप्रसार = पश्च (पीछे) + प्रसार (प्र + सृ, फैलना) - "पीछे की ओर फैलाना" (आधुनिक शब्द)|coined (brief)|L|2.6|
|forward-pass|forward pass|आगे की गणना|इनपुट से आउटपुट तक की गणना|फ़ॉरवर्ड पास (brackets only)|गणना = गण् (गिनना) + अना|coined|L|2.6|
|backward-pass|backward pass|पीछे की गणना|आउटपुट से पीछे की ओर ढालें निकालना|बैकवर्ड पास (brackets only)||coined|L|2.6|
|network|network; neural network|नेटवर्क; न्यूरल नेटवर्क|परतों में जुड़े न्यूरॉनों का जाल|जाल (as a term), तंत्रिका जाल||Eng-Dev|H|2.6|a web of neurons joined in layers||
|layer|layer|परत (स्त्री.)|एक साथ गणना करते न्यूरॉनों का समूह|स्तर (= level), लेयर||CSTT|M|2.3|a group of neurons that calculate together||
|bias|bias (the b in wx + b)|बायस|अंत में जोड़ी जाने वाली संख्या b|अभिनति (= statistical bias), पक्षपात (= unfairness)||CSTT|M|1.2|the number b that is added at the end||
|wire|wire, connection|तार|दो न्यूरॉनों को जोड़ने वाली रेखा|कनेक्शन||everyday|H|2.6|
|target|target|लक्ष्य मान|वह उत्तर जो आना चाहिए था|वास्तविक मान, टारगेट||coined|L|2.6|
|loss|loss|हानि (स्त्री.)|उत्तर कितना बुरा, इसकी एक संख्या|नुकसान, घाटा, लॉस; लागत (cost: say once)|हानि = हा (छोड़ना) + नि - "जो छूट गया; घाटा"|CSTT|H|1.4|one number that says how bad the answer is|हानि (haani) = हा (to leave) + नि - "what was left out, a loss"|
|squared-error|squared error|वर्ग त्रुटि|त्रुटि का वर्ग|||coined|M|1.5|
|integral|integral|समाकल|बहुत पतले टुकड़ों का कुल योग|समाकलन (= the act), इंटीग्रल|समाकल = सम् (साथ, पूरा) + आ + कल् (गिनना) - "सब टुकड़ों को साथ गिनना" (आधुनिक शब्द)|CSTT, N-phys|M|2.7|
|area|area|क्षेत्रफल|कोई आकृति कितनी जगह घेरती है|क्षेत्र (= region), रकबा, एरिया|क्षेत्रफल = क्षेत्र (खेत, घिरी आकृति) + फल (परिणाम) - "आकृति के भीतर का नाप"|N10|H|2.7|
|area-under-curve|area under a curve|वक्र के नीचे का क्षेत्रफल|वक्र और x-अक्ष के बीच की जगह|वक्र के अंतर्गत क्षेत्रफल||N-phys|H|2.7|
|rectangle|rectangle|आयत|चार समकोण वाली चौकोर आकृति|रेक्टैंगल||N10|H|2.7|
|linear-algebra|linear algebra|रैखिक बीजगणित|सदिशों और आव्यूहों का गणित|लीनियर अलजेब्रा|बीजगणित = बीज (मूल कारण) + गणित (गणना की विद्या)|coined (brief)|M|2.7|
|vector|vector|सदिश|संख्याओं की क्रम वाली सूची; चित्र में तीर|वेक्टर (brackets at first use only)|सदिश = स (साथ) + दिश् (दिशा) - "जिसकी दिशा हो" (आधुनिक शब्द)|N12|H|3.1|an ordered list of numbers, an arrow in a picture|सदिश (sadish) = स (with) + दिश् (direction) - "that which has a direction" (a modern word)|
|scalar|scalar|अदिश|अकेली संख्या, बिना दिशा की|स्केलर|अदिश = अ (नहीं) + दिश् (दिशा) - "जिसकी दिशा न हो" (आधुनिक शब्द)|N12|H|3.2|
|component|component|घटक|सदिश की एक-एक संख्या|अवयव (= matrix entry), कंपोनेंट||N12|H|3.1|
|arrow|arrow|तीर|सदिश का चित्र|बाण, ऐरो||N12|H|3.1|
|direction|direction|दिशा|तीर किस ओर जाता है|तरफ़||N12|H|3.1|
|length|length, magnitude|लंबाई|तीर कितना लंबा है|परिमाण (once in brackets), मापांक||N12|H|3.1|
|vector-sum|vector addition|सदिशों का योग|एक तीर की नोक से दूसरा जोड़ना|संकलन||N12|H|-|
|dimension|dimension|विमा|सदिश में कितनी संख्याएँ हैं|आयाम, डाइमेंशन||N12|H|-|
|dot-product|dot product|अदिश गुणनफल|जोड़ी-जोड़ी गुणा, फिर सबका योग|बिंदु गुणनफल, अदिश गुणन; डॉट गुणनफल (brackets at first use only)|अदिश and गुणनफल: see those rows|N12|H|3.2|
|similarity|similarity|समानता|दो सदिश कितने मिलते-जुलते हैं|सादृश्य, समरूपता; समानता for “equality” (say बराबर)|समानता = समान (एक जैसा) + ता - "एक जैसा होना"|coined (brief)|M|3.2|
|cosine-similarity|cosine similarity|कोसाइन समानता|दिशा कितनी मिलती है: −1 से 1|कोज्या समानता||coined|M|3.2|
|cosine|cosine|कोसाइन (cos)|कोण से बनी −1 से 1 की संख्या|कोज्या, कोटिज्या||N12|H|3.2|
|angle|angle|कोण|दो तीरों के बीच का खुलाव|एंगल||N10|H|3.2|
|perpendicular|perpendicular|लंब|एक-दूसरे से ठीक 90° पर|लांबिक||N12|H|3.2|
|plane|plane|समतल|पन्ने जैसी सपाट सतह|तल, प्लेन||N12|H|2.4|
|embedding|embedding|एम्बेडिंग|शब्द का अर्थ रखने वाला सदिश|अंतःस्थापन||Eng-Dev|L|3.1|
|matrix|matrix|आव्यूह (पुं.)|पंक्तियों और स्तंभों में सजी संख्याएँ|मैट्रिक्स (brackets at first use only), मैट्रिसेज़|आव्यूह = आ + व्यूह (क्रम से जमावट) - "पंक्तियों में सजी संख्याएँ" (आधुनिक शब्द)|N12|H|3.3|
|row|row|पंक्ति|बाएँ से दाएँ लेटी संख्याएँ|कतार, रो||N12|H|3.3|
|column|column|स्तंभ|ऊपर से नीचे खड़ी संख्याएँ|कॉलम, खंभा||N12|H|3.3|
|transformation|transformation|रूपांतरण|हर बिंदु को नई जगह भेजना|ट्रांसफ़ॉर्मेशन|रूपांतरण = रूप (आकार) + अंतर (दूसरा) + अन - "एक रूप से दूसरा रूप बनाना" (आधुनिक शब्द)|CSTT|H|3.3|
|linear-transformation|linear transformation|रैखिक रूपांतरण|ग्रिड की रेखाएँ सीधी और समांतर रहें|||CSTT|H|-|
|unit-vector|unit vector|मात्रक सदिश|ठीक 1 लंबाई वाला तीर|इकाई सदिश, एकांक सदिश||N12|H|-|
|rotation|rotation|घूर्णन|किसी बिंदु के चारों ओर घुमाना|रोटेशन||N10|H|-|
|stretch|stretch|खिंचाव|किसी दिशा में खींचकर लंबा करना|आवर्धन, स्केलिंग||N-phys|M|3.3|
|mirror|mirror image|दर्पण प्रतिबिंब|दर्पण में दिखने जैसा उलटा रूप|परावर्तन (as a term), आईना||N12|H|3.3|
|flatten|to flatten|चपटा करना|पूरे समतल को एक रेखा पर दबाना|||coined|L|3.3|
|grid|grid|ग्रिड|बराबर दूरी की आड़ी-खड़ी रेखाएँ|जाल, जाली||N10|H|-|
|matrix-multiplication|matrix multiplication|आव्यूह गुणन|पंक्ति को स्तंभ से गुणा करके जोड़ना|आव्यूहों का गुणा|गुणन = गुण् (गुणा करना) + अन|N12|H|3.4|
|cell|cell|खाना|आव्यूह में एक संख्या की जगह|सेल, कोष्ठ||everyday|M|3.4|
|entry|entry, element|अवयव|एक खाने में लिखी संख्या|प्रविष्टि, घटक (= vector component)||N12|H|-|
|shape|shape, size of a matrix|आकार|कितनी पंक्तियाँ गुणा कितने स्तंभ|कोटि (= rank here), विमा, साइज़||coined|M|3.4|
|order|order (which comes first)|क्रम|कौन पहले, कौन बाद में|||N11|H|3.4|
|gpu|GPU|GPU|एक साथ बहुत गणना करने वाली चिप|जीपीयू (in running text)||Latin|L|-|
|activation|activation function|सक्रियण फलन|न्यूरॉन के उत्तर को मोड़ने वाला नियम|एक्टिवेशन||coined|M|3.5|
|hidden-layer|hidden layer|छिपी परत|इनपुट और आउटपुट के बीच की परत|प्रच्छन्न परत||coined|L|3.5|
|eigenvector|eigenvector|आइगेन सदिश|वह तीर जिसकी दिशा नहीं बदलती|ऐगन, ईगन; अभिलक्षणिक सदिश (say once)||CSTT|M|3.6|
|eigenvalue|eigenvalue|आइगेन मान|आइगेन सदिश कितने गुना खिंचा|अभिलक्षणिक मान||CSTT|M|3.6|
|rank|rank|कोटि (स्त्री.)|आव्यूह कितने सरल टुकड़ों से बनता है|जाति, रैंक; कोटि for “order” or “quality”|कोटि = संस्कृत में "सिरा, चोटी; श्रेणी" - यहाँ "श्रेणी, स्तर" (शब्द पुराना, यह अर्थ नया)|CSTT|M|3.7|
|low-rank|low rank|निम्न-कोटि|थोड़े-से सरल टुकड़ों से बना|निम्न-जाति, कम-रैंक, निम्न कोटि का (= poor quality)|निम्न = संस्कृत में “नीचा, गहरा”|coined (brief)|L|3.7|
|approximation|approximation|सन्निकटन|पूरा ठीक नहीं, पर बहुत पास|पूर्णांकन (= rounding), एप्रॉक्सिमेशन|सन्निकटन = सम् (भली-भाँति) + निकट (पास) + अन - "ठीक मान के पास पहुँचना" (आधुनिक शब्द)|N12|H|3.7|
|compression|compression|संपीडन|वही बात कम संख्याओं में रखना|संपीड़न, कम्प्रेशन||CSTT|M|-|
|probability|probability|प्रायिकता (स्त्री.)|कोई बात होने की संभावना, 0 से 1|संभावना (as a term), संभाव्यता, प्रोबेबिलिटी|प्रायिकता = प्रायः (अधिकतर, संभवतः) से प्रायिक + ता - "किसी बात के होने की संभावना" (आधुनिक शब्द)|N11|H|2.7|how likely something is, from 0 to 1|प्रायिकता (prayikata) = from प्रायः (mostly, probably) through प्रायिक + ता - "the chance of something happening" (a modern word)|
|coin|coin; toss; heads, tails|सिक्का; उछाल; चित, पट|एक उछाल के दो परिणाम|टॉस, हेड, टेल||N10|H|4.1|
|die|die|पासा|1 से 6 अंकों वाला घन|डाइस||N10|H|4.1|
|outcome|outcome, result|परिणाम|प्रयोग करने पर जो निकले|नतीजा, आउटकम; परिमाण (look-alike)|परिणाम = परि + नम् (झुकना, मुड़ना) - "नया रूप लेकर अंत में जो बने"|N11|H|4.1|
|event|event|घटना|कुछ चुने हुए परिणामों का समूह|इवेंट|घटना = घट् (होना, घटित होना) + अना - "जो हुआ, जो घटा"|N11|H|6.2|
|trial|trial|अभिप्रयोग|प्रयोग को एक बार करना|परीक्षण, ट्रायल||N10|M|-|
|random|random|यादृच्छिक|बिना किसी नियम के, संयोग से|रैंडम, बेतरतीब|यादृच्छिक = यदृच्छा (संयोग, अपने-आप) + इक - "संयोग से होने वाला"|N11|H|2.5|
|chance|chance, luck|संयोग|जो बिना योजना, अपने-आप हो|किस्मत, इत्तफ़ाक, चांस||N11|H|4.1|
|equally-likely|equally likely|समसंभाव्य|जिनके आने की संभावना बराबर हो|समप्रायिक||N11|H|-|
|favourable|favourable outcome|अनुकूल परिणाम|वे परिणाम जिनमें घटना होती है|||N11|H|4.1|
|frequency|frequency|बारंबारता|कोई परिणाम कितनी बार आया|आवृत्ति, फ़्रीक्वेंसी||N11|H|-|
|conditional|conditional probability|सप्रतिबंध प्रायिकता|शर्त के साथ प्रायिकता: कुछ पता होने पर|शर्त वाली संभावना|सप्रतिबंध = स (साथ) + प्रतिबंध (रोक, बंधन)|N12|H|4.2|
|bayes|Bayes’ theorem|बेज़ प्रमेय|नई सूचना से प्रायिकता सुधारने का नियम|बेज प्रमेय, बेयस|प्रमेय = प्र + मा (नापना) + य|N12|H|4.2|
|condition|condition|शर्त|वह बात जो पहले से पता है|प्रतिबंध (alone), कंडीशन||everyday|H|1.1|
|test|test (medical, A/B)|जाँच|यह देखना कि बात सच है या नहीं|टेस्ट; परीक्षण (once in brackets; never for “experiment”)||N12|M|4.2|
|test-positive|positive, negative (test result)|पॉज़िटिव, नेगेटिव|जाँच ने कहा: रोग है, रोग नहीं|धनात्मक, सकारात्मक||Eng-Dev|M|4.2|
|false-alarm|false alarm, false positive|झूठी चेतावनी|स्वस्थ व्यक्ति को रोगी बता देना|फ़ॉल्स पॉज़िटिव (brackets only)||coined|L|-|
|prior|prior probability|पहले की प्रायिकता|नई सूचना मिलने से पहले की|पूर्व प्रायिकता, पूर्वकालीन||coined|M|4.2|
|posterior|posterior probability|बाद की प्रायिकता|नई सूचना जोड़ने के बाद की|उत्तर प्रायिकता, उत्तरकालीन||coined|M|-|
|distribution|distribution|बंटन|कुल 1 प्रायिकता मानों में कैसे बँटी|वितरण, बँटवारा, बटन (= button)|बंटन = वण्ट् / बण्ट् (बाँटना) + अन - "बाँटने की क्रिया"|N12|H|4.3|
|expected-value|expected value|प्रत्याशित मान|बहुत बार दोहराने पर मिलने वाला औसत|अपेक्षित मान; प्रत्याशा (N12 name: say once)|प्रत्याशित = प्रत्याशा (प्रति + आशा) + इत (आधुनिक शब्द)|CSTT|H|4.3|
|random-variable|random variable|यादृच्छिक चर|संयोग से तय होने वाली संख्या|||N12|H|-|
|balance-point|balance point|संतुलन बिंदु|जहाँ टिकाने पर पट्टी सीधी रहे|||coined|L|4.3|
|sample|sample|प्रतिदर्श|पूरे समूह में से लिया नमूना|नमूना (as a term), सैंपल|प्रतिदर्श = प्रति + दर्श (दृश्, देखना) - "देखने के लिए लिया गया छोटा भाग" (शब्द पुराना, यह अर्थ नया)|N-stat|H|5.4|
|sampling|sampling, drawing|प्रतिचयन|प्रायिकता के अनुसार एक को चुनना|सैंपलिंग|प्रतिचयन = प्रति + चयन (चि, चुनना) - "कुछ को चुनकर लेना" (आधुनिक शब्द)|CSTT|H|-|
|statistics|statistics|सांख्यिकी|डेटा से निष्कर्ष निकालने की विद्या|स्टैटिस्टिक्स|सांख्यिकी = संख्या (गिनती) + इक + ई - "संख्याओं से जुड़ी विद्या" (आधुनिक शब्द)|N11|H|4.3|
|median|median|माध्यिका|क्रम में लगाने पर बीच का मान|माध्यक, मध्यिका|माध्यिका = मध्य (बीच) + इक + आ - "ठीक बीच में पड़ने वाला मान" (आधुनिक शब्द)|N11|H|5.1|
|deviation|deviation|विचलन|कोई मान माध्य से कितना दूर||विचलन = वि (अलग) + चल् (चलना, हिलना) + अन - "अपने स्थान से हटना"|N11|H|5.1|
|variance|variance|प्रसरण|माध्य से दूरियों के वर्गों का औसत|प्रसारण, प्रसार, वेरिएंस|प्रसरण = प्र (आगे) + सृ (चलना, फैलना) + अन - "फैलाव" (शब्द पुराना, यह अर्थ नया)|N11|H|5.1|
|standard-deviation|standard deviation|मानक विचलन|माध्य से औसत दूरी जैसी माप|औसत फैलाव, माध्य विचलन|मानक = मान (नाप) + क (शब्द पुराना, यह अर्थ नया)|N11|H|5.1|
|spread|spread|फैलाव|मान कितने दूर-दूर बिखरे हैं|प्रकीर्णन||everyday|H|5.1|
|outlier|outlier|चरम मान|शेष सबसे बहुत दूर पड़ा मान|आउटलायर, अलग-थलग||N-stat|M|-|
|normal|normal distribution|प्रसामान्य बंटन|बीच में ऊँचा, दोनों ओर ढलता बंटन|सामान्य वितरण, नॉर्मल|प्रसामान्य = प्र + सामान्य (साधारण) (आधुनिक शब्द)|CSTT|H|5.2|
|bell-curve|bell curve|घंटाकार वक्र|मंदिर के घंटे जैसी आकृति का वक्र|बेल कर्व, घंटी||CSTT|H|-|
|clt|central limit theorem|केंद्रीय सीमा प्रमेय|बहुत-से औसतों का बंटन घंटाकार बनता है|||CSTT|M|-|
|correlation|correlation|सहसंबंध|दो राशियों का साथ-साथ घटना-बढ़ना|कोरिलेशन|सहसंबंध = सह (साथ) + संबंध (सम् + बन्ध्, बाँधना) - "साथ-साथ चलने का नाता" (आधुनिक शब्द)|N-stat|H|5.3|
|correlation-coefficient|correlation coefficient r|सहसंबंध गुणांक|साथ चलने की माप, −1 से 1||गुणांक = गुण (गुणा करने वाला) + अंक (संख्या) (आधुनिक शब्द)|N-stat|H|5.3|
|scatter|scatter diagram|प्रकीर्ण आरेख|हर जोड़ी को एक बिंदु से दिखाता चित्र|स्कैटर प्लॉट||N-oth|M|-|
|regression|regression|समाश्रयण|डेटा से सबसे सटीक रेखा निकालना|प्रतिगमन, प्रतीपगमन, रिग्रेशन|समाश्रयण = सम् + आ + श्रि (सहारा लेना) + अन - "एक का दूसरे पर टिकना" (शब्द पुराना, यह अर्थ नया)|CSTT|M|5.3|
|best-line|best line, regression line|समाश्रयण रेखा|बिंदुओं के सबसे पास से जाती रेखा|श्रेष्ठतम आसंजन रेखा, बेस्ट फ़िट||CSTT|M|-|
|cause|cause; cause and effect|कारण; कार्य-कारण संबंध|एक के होने से दूसरा होना|वजह||N10|H|5.3|
|population|population|समष्टि|वह पूरा समूह जिसके बारे में जानना है|जनसंख्या, आबादी|समष्टि = सम् (साथ) + अश् (पहुँचना, व्यापना) + ति - "पूरा समूह"|N-stat|M|-|
|ab-test|A/B test|A/B जाँच|दो रूपों में से कौन अच्छा, इसकी जाँच|A/B टेस्ट, A/B परीक्षण||coined (brief)|M|5.4|
|simulation|simulation|सिमुलेशन|कंप्यूटर पर काल्पनिक प्रयोग बार-बार करना|अनुकरण, अनुकार||Eng-Dev|M|-|
|null-hypothesis|null hypothesis|शून्य परिकल्पना|यह मानना कि कोई अंतर नहीं है|||N-oth|M|-|
|p-value|p-value|p-मान|केवल संयोग से इतना अंतर आने की प्रायिकता|||coined|L|5.4|
|softmax|softmax|सॉफ़्टमैक्स|स्कोरों को प्रायिकताओं में बदलने का नियम|सॉफ्टमैक्स||Eng-Dev|L|6.1|the rule that turns scores into probabilities||
|score|score|स्कोर|सॉफ़्टमैक्स से पहले की कच्ची संख्या|अंक, समंक, प्राप्तांक||Eng-Dev|M|1.1|the raw number before softmax||
|temperature|temperature|तापमान|बंटन को नुकीला या सपाट करने वाली संख्या|ताप, टेम्परेचर|तापमान = ताप (तप्, तपना) + मान (नाप) - "कोई वस्तु कितनी तपी है, इसकी नाप" (आधुनिक शब्द)|N11|M|6.1|
|token|token|टोकन|शब्द या शब्द का टुकड़ा|टुकड़ा (as a term)||Eng-Dev|L|3.1|a word or a piece of a word||
|information|information|सूचना|जो नई बात पता चले|जानकारी (as a term), इन्फ़ॉर्मेशन|सूचना = सूच् (संकेत करना, बताना) + अना - "बताई गई बात"|CSTT|H|6.2|
|entropy|entropy|एन्ट्रॉपी|औसत आश्चर्य: कितनी अनिश्चितता|एंट्रॉपी; अनिश्चितता (as its name)||Eng-Dev|H|6.2|
|surprise|surprise|आश्चर्य|घटना की आशा कितनी कम थी|हैरानी, अचरज, सरप्राइज़||coined|L|6.2|
|uncertainty|uncertainty|अनिश्चितता|पक्का पता न होना||अनिश्चितता = अ (नहीं) + निश्चित (पक्का) + ता - "पक्का न होना"|N-phys|H|-|
|loss-function|loss function|हानि फलन|हानि निकालने का सूत्र|लॉस फ़ंक्शन, गलती का माप, लागत फलन|हानि and फलन: see those rows|CSTT|H|6.3|
|cross-entropy|cross-entropy loss|क्रॉस-एन्ट्रॉपी हानि|सही शब्द की प्रायिकता का ऋण लघुगणक|||Eng-Dev|L|6.3|
|binary|binary|द्वि-आधारी|केवल 0 और 1 से लिखी संख्या|युग्मक, द्विआधारी; बाइनरी (brackets only)|द्वि-आधारी = द्वि (दो) + आधार + ई (आधुनिक शब्द)|CSTT|M|-|
|decimal|decimal (number, point)|दशमलव (संख्या, बिंदु)|बिंदु लगाकर लिखी संख्या, जैसे 2.5|दशमिक, डेसिमल||N10|H|7.1|
|digit|digit|अंक|संख्या लिखने का एक चिह्न|संख्या (= number), डिजिट; अंक for “score”|अंक = अङ्क् (चिह्न लगाना) से - "चिह्न; गिनती का चिह्न"|N10|H|7.1|
|place-value|place value|स्थानीय मान|अंक के स्थान से तय मान|||N10|H|-|
|byte|byte|बाइट|8 बिट का एक समूह|बाइट्स||Eng-Dev|H|7.1|
|integer|integer|पूर्णांक|बिना भिन्न की संख्या: −1, 0, 1|पूर्ण संख्या, इंटीजर||N11|H|7.1|
|floating-point|floating-point number|चल बिंदु संख्या|खिसकते दशमलव बिंदु वाली संख्या|फ़्लोटिंग पॉइंट (brackets only)||CSTT|M|7.1|
|sign|sign (+ or −)|चिह्न|धन या ऋण बताने वाला निशान|संकेत (= hint), साइन||N10|H|7.1|
|precision|precision|परिशुद्धता|संख्या कितनी बारीकी से लिखी है|यथार्थता, प्रिसीज़न||N-phys|H|-|
|quantization|quantization|क्वांटीकरण|संख्याओं को गिने-चुने स्तरों पर लाना|क्वान्टमीकरण, प्रमात्रीकरण, क्वांटाइज़ेशन||CSTT|M|7.2|
|level|level|स्तर|गिने-चुने मानों में से एक|परत (= layer), लेवल|स्तर = स्तृ (बिछाना, फैलाना) + अ - "एक के ऊपर एक बिछी परत"|CSTT|H|7.2|
|step-size|step size (gap between levels)|स्तर-अंतर|पास के दो स्तरों के बीच की दूरी|स्टेप, कदम, चरण||coined|L|7.2|
|rounding|rounding|पूर्णांकन|सबसे पास के स्तर पर लाना|सन्निकटन (= approximation), निकटन, राउंडिंग||N-phys|M|-|
|rounding-error|rounding error|पूर्णांकन त्रुटि|पूर्णांकन से आया छोटा अंतर|||CSTT|M|-|
|range|range|परास|सबसे छोटे से सबसे बड़े मान तक|परिसर, दायरा, रेंज||N-stat|M|-|
|group|group (of weights)|समूह|साथ रखे गए भार, अपने पैमाने के साथ|ब्लॉक, ग्रुप||everyday|M|7.2|
|memory|memory|स्मृति (स्त्री.)|जहाँ कंप्यूटर चलते समय संख्याएँ रखता है|याद; मेमोरी (brackets at first use in each lesson)|स्मृति = स्मृ (स्मरण करना, मन में रखना) + ति - "जो मन में रखा गया"|CSTT|M|7.3|where a computer keeps numbers while it runs|स्मृति (smriti) = स्मृ (to remember, to keep in mind) + ति - "what is kept in the mind"|
|gigabyte|gigabyte|GB (गीगाबाइट)|1 अरब बाइट|जीबी||Latin|H|7.3|
|weight-file|weight file|भार फ़ाइल|मॉडल के सब प्राचलों वाली फ़ाइल|वेट्स फ़ाइल||coined|L|-|
|context|context|संदर्भ|वे टोकन जो मॉडल एक साथ देखता है|कॉन्टेक्स्ट||everyday|M|6.1|
|cache|cache|कैश|फिर काम आने के लिए रखी गणना|केश||Eng-Dev|M|7.3|
|kv-cache|KV cache|KV कैश|पिछले टोकनों की रखी हुई कुंजियाँ और मान|||coined|L|7.3|
|attention|attention|अवधान|किस शब्द पर कितना ध्यान देना है|ध्यान (as the term); अटेंशन (brackets only)|अवधान = अव + धा (रखना) + अन - "मन को एक स्थान पर रखना; ध्यान"|N-oth|M|8.1|how much each word should be looked at|अवधान (avadhan) = अव + धा (to place) + अन - "placing the mind in one spot, attention"|
|query|query|क्वेरी (q)|जो ढूँढ़ रहे हैं, उसका सदिश|पूछताछ, प्रश्न||Eng-Dev|M|8.1|
|key-vector|key (in attention)|कुंजी (k)|शब्द अपने बारे में क्या बताता है, उसका सदिश|की, चाबी||coined|L|8.1|
|value-vector|value (in attention)|मान-सदिश (v)|मिलान होने पर जो लिया जाता है|वैल्यू; bare मान here||coined|L|8.1|
|head|head|हेड|अवधान की एक स्वतंत्र इकाई|शीर्ष, सिर||Eng-Dev|L|8.1|
|attention-weight|attention weight|अवधान भार|हर शब्द को मिला भाग; योग 1|||coined|L|8.1|
|classification|classification|वर्गीकरण|हर बिंदु को किसी श्रेणी में रखना|क्लासिफ़िकेशन||N-oth|H|8.2|
|accuracy|accuracy|सटीकता|कितने प्रतिशत उत्तर सही हैं|यथार्थता, एक्यूरेसी||coined|L|8.2|
|lead|lead (marketing)|लीड|संभावित ग्राहक, जिसने संपर्क किया|||Eng-Dev|H|home|a possible customer who got in touch||
|perplexity|perplexity|परप्लेक्सिटी|मॉडल कितने बराबर विकल्पों में उलझा है|उलझन (as the term)||Eng-Dev|L|-|

## C. Words of the site

`assets/js/ui/words.js` takes its words from this table; `tests/glossary.test.js` compares the two. A cell with several names keeps the same order in both languages. "Used for" is a note for the builder, not a word of the page.

|used for|Hindi|avoid|English|
|---|---|---|---|
|section 1: question|प्रश्न|सवाल|Question|
|section 2: experiment|प्रयोग|परीक्षण, एक्सपेरिमेंट|Experiment|
|section 3: what happened|क्या हुआ||What happened|
|section 4: formula|सूत्र|फ़ॉर्मूला|Formula|
|section 5: by hand|हाथ से||By hand|
|section 6: where in AI|AI में कहाँ|एआई में कहाँ|Where in AI|
|section 7: video|वीडियो|विडियो|Videos|
|section 8: check|जाँच|परीक्षा, क्विज़, प्रश्नोत्तरी|Check|
|section 9: in one line|एक पंक्ति में|संक्षेप में, सार|In one line|
|guess (noun; button)|अनुमान; अनुमान लगाइए|अंदाज़ा, पूर्वानुमान|Guess; Make a guess|
|your guess|आपका अनुमान||Your guess|
|check (button)|जाँचिए|चेक कीजिए|Check|
|right (status chip)|✓ सही|शाबाश, बिल्कुल सही, वाह, बधाई|✓ Right|
|not yet (status chip)|↻ अभी नहीं|गलत, ✗|↻ Not yet|
|hint|संकेत|इशारा, हिंट|Hint|
|try again|फिर प्रयास कीजिए|दोबारा कोशिश करें|Try again|
|next|आगे|अगला (alone)|Next|
|back|पीछे|वापस|Back|
|step (button; counter)|अगला चरण; चरण 3/8|स्टेप, कदम|Next step; Step 3/8|
|play|चलाइए|प्ले, शुरू करें|Play|
|pause|रोकिए|पॉज़|Pause|
|reset; draw a new sample|पहले जैसा; फिर से|रीसेट|Reset; Again|
|start; start again|आरंभ कीजिए; फिर से आरंभ कीजिए|शुरू करें, दोबारा|Start; Start again|
|done (button; state)|हो गया; पूर्ण|खत्म, समाप्त|Done; done|
|task 1 of 3|3 में से कार्य 1|टास्क, प्रश्न 1|Task 1 of 3|
|task finished|कार्य 1 पूर्ण||Task 1 done|
|drag (a point, a handle)|पकड़कर खिसकाइए (first time); खिसकाइए|खींचिए (it means “draw” in school books), ड्रैग कीजिए|Hold it and move it (first time); Move|
|slide (a slider)|सरकाइए|स्लाइड कीजिए, खींचिए|Slide|
|tap|छुइए|टैप करें, क्लिक करें|Touch|
|press|दबाइए|प्रेस करें|Press|
|turn|घुमाइए||Turn|
|show the solution; solution seen|हल दिखाइए; हल देखा|जवाब दिखाएँ|Show the solution; solution seen|
|show next line|अगली पंक्ति दिखाइए|अगली लाइन|Show the next line|
|your answer|आपका उत्तर|आपका जवाब|Your answer|
|correct answer|सही उत्तर|सही जवाब|Right answer|
|why?|क्यों?||Why?|
|remember (reminder box)|याद कीजिए|रिमाइंडर, स्मरण रहे|Remember|
|lesson; next lesson; previous lesson|पाठ; अगला पाठ; पिछला पाठ|लेसन, अध्याय|Lesson; Next lesson; Previous lesson|
|part|भाग|हिस्सा, खंड|Part|
|home|मुख्य पृष्ठ|होम|Home page|
|map of lessons|पाठों का मानचित्र|नक्शा, मैप|Map of lessons|
|progress|प्रगति; 36 में से 12 पाठ पूर्ण|प्रोग्रेस|Progress; 12 of 36 lessons done|
|completed|पूर्ण|पूरा हुआ, कम्प्लीट|done|
|light; dark|उजला रूप; गहरा रूप|लाइट मोड, डार्क मोड|Light look; Dark look|
|less motion|कम हलचल||Less motion|
|speed of the animation|चाल: धीमी, सामान्य, तेज़|गति, स्पीड|Speed: slow, normal, fast|
|glossary|शब्दावली|शब्दकोश|Glossary|
|symbols|प्रतीक|संकेत (= hint), चिह्न (= + or − sign)|Symbols|
|sources|स्रोत|स्त्रोत, सूत्र|Sources|
|extra videos|अतिरिक्त वीडियो|और वीडियो|Extra videos|
|open on YouTube|YouTube पर खोलिए||Open on YouTube|
|watch from … to …|2:10 से 9:40 तक देखिए||Watch from 2:10 to 9:40|
|minutes; language of a video|लगभग 12 मिनट; भाषा; हिंदी; अंग्रेज़ी|मिनट्स|about 12 minutes; Language; Hindi; English|
|what to look for|इसमें क्या देखना है||What to look for|
|invented numbers (label; notice)|काल्पनिक संख्याएँ; ये संख्याएँ काल्पनिक हैं।|नकली, फ़र्ज़ी, डमी|made-up numbers; These numbers are made up.|
|simplified picture (label; notice)|सरल किया गया चित्र; इस चित्र में हमने कुछ बातें छोड़ दी हैं।|आसान तस्वीर|Simplified picture; We left some things out of this picture.|
|learning rate|सीखने की दर|लर्निंग रेट|learning rate|
|error|त्रुटि|गलती, एरर|error|
|example|उदाहरण|मिसाल|example|
|practice|अभ्यास|प्रैक्टिस|Practice|
|solution|हल|समाधान, सॉल्यूशन|solution|
|formula|सूत्र|फ़ॉर्मूला|formula|
|read it like this|ऐसे पढ़िए||Read it like this|
|meaning; meaning of each symbol|अर्थ; हर प्रतीक का अर्थ|मतलब|Meaning; Meaning of each symbol|
|with these numbers|इन संख्याओं के साथ||With these numbers|
|root of the word|शब्द का मूल|व्युत्पत्ति|Where the Hindi word comes from|
|you will also hear (other names)|यह भी सुनेंगे||You will also hear|
|close; open|बंद कीजिए; खोलिए||Close; Open|
|one more question|एक और प्रश्न||One more question|
|show me (after the hint)|दिखाइए||Show me|
|approximate time of a lesson|लगभग 25 मिनट करने में, 12 मिनट देखने में||About 25 minutes to do, 12 minutes to watch|
|main road; side path; short road|मुख्य मार्ग; पगडंडी; सीधा मार्ग|कोर, वैकल्पिक, शॉर्टकट|main road; side path; short road|
|side path note|चाहें तो बाद में||later, if you like|
|coming soon (lesson not built yet)|शीघ्र आ रहा है|जल्द, कमिंग सून|coming soon|
|before you begin (page)|आरंभ से पहले|शुरू करने से पहले|Before you start|
|self-check (page)|अपनी जाँच|टेस्ट, परीक्षा|Test yourself|
|what next (page)|आगे क्या||What next|
|sample page (all shared pieces)|नमूना पृष्ठ||Sample page|
|progress code|प्रगति कोड||Progress code|
|revise (offer on the home page)|दोहराइए; दोहराइए: पाठ 1.2 की जाँच||Repeat; Repeat: the check of lesson 1.2|
|you stopped here last time|पिछली बार आप पाठ 2.1 के ‘सूत्र’ पर रुके थे||Last time you stopped at ‘Formula’ in lesson 2.1|
|progress cannot be saved|इस ब्राउज़र में प्रगति सहेजी नहीं जा सकती।||This browser cannot save your progress.|
|improve by one step (home)|एक कदम सुधारिए||Improve one step|
|run by itself; stop|अपने-आप चलाइए; रोकिए|ऑटो, ऑटोप्ले|Run by itself; Pause|
|Hindi audio hint (video box)|आवाज़ हिंदी में: ⚙ → ऑडियो ट्रैक → हिंदी||(for readers of Hindi only)|
|no good Hindi video|इस पाठ के लिए अच्छा हिंदी वीडियो नहीं मिला। नीचे का वीडियो अंग्रेज़ी में है। चित्र देखकर भी बात समझ आती है।||(for readers of Hindi only)|
|the lesson is whole without the video|पाठ वीडियो के बिना भी पूरा है। वीडियो वही बात दूसरे ढंग से दिखाते हैं।||The lesson is complete without the videos. They show the same idea in another way.|
|page not found|यह पृष्ठ नहीं मिला।||This page was not found.|
|menu (button on a phone)|सूची|मेन्यू|Menu|
|nothing was typed (number field)|यहाँ संख्या लिखिए।||Type a number here.|
|the two rows of the model map|उत्तर देते समय; सीखते समय||While answering; While learning|
|search (glossary)|खोजिए|सर्च|Search|
|the lesson that introduces a word|परिचय: पाठ 2.1||Introduced: Lesson 2.1|
|whole formulas (glossary)|पूरे सूत्र||Whole formulas|
|nothing found (glossary)|यह अभी सूची में नहीं है। शब्द का केवल एक भाग लिखकर देखिए।||This is not in the list yet. Try typing only a part of the word.|
|copy; add (progress code)|कॉपी कीजिए; जोड़िए||Copy; Add|
|answers of the progress code|कोड कॉपी हो गया।; कोड चुना हुआ है। अब इसे कॉपी कीजिए।; प्रगति जुड़ गई।; यह प्रगति कोड नहीं है। हर अक्षर फिर से देखिए।||The code is copied.; The code is selected. Now copy it.; The progress is added.; This is not a progress code. Check every letter again.|
|name of the site|गणित मार्ग||Ganit Marg|
|language button: the name of the language that it brings|English||हिंदी|
|spoken after the language button was pressed|यह पृष्ठ अब हिंदी में है।||This page is now in English.|

**Plain word to use / word not to use**

|English|use|do not use|note|
|---|---|---|---|
|wrong|गलत; in feedback अभी नहीं|अशुद्ध, ग़लत|गलत is Arabic-origin but the only everyday word; अशुद्ध means "impure"|
|right|सही; ठीक|दुरुस्त, शुद्ध|"सही उत्तर" is NCERT's own phrase|
|only|केवल|सिर्फ़, महज़||
|but|पर; परंतु; फिर भी|लेकिन, मगर, किंतु|पर is the plain word; परंतु where पर could be read as “on”|
|if|यदि … तो|अगर||
|more|अधिक|ज़्यादा||
|less|कम|न्यून, अल्प|कम is Persian-origin; it wins because न्यून is bookish|
|start|आरंभ|शुरू, शुरुआत, प्रारंभ||
|that is|अर्थात्|यानी, मतलब||
|therefore|इसलिए|अतः, अतएव||
|find, work out|निकालिए|ज्ञात कीजिए, मालूम कीजिए||
|again|फिर से|दोबारा||
|towards|की ओर|की तरफ़||
|part, share|भाग|हिस्सा||
|end|अंत; अंतिम|आख़िर, खत्म||
|change|बदलना (verb); परिवर्तन (noun)|तब्दीली, परिवर्तित होना|the Sanskrit verb form is stiff, so the plain verb wins|
|difference|अंतर|फ़र्क||
|enough|पर्याप्त|काफ़ी||
|almost|लगभग|तकरीबन, करीब||
|because|क्योंकि|चूँकि||
|example|उदाहरण|मिसाल||
|result|परिणाम|नतीजा||
|attention (everyday)|ध्यान (ध्यान दीजिए)|ग़ौर|अवधान is only the term of lesson 8.1|
|use|उपयोग|इस्तेमाल; प्रयोग (= experiment)||
|need|चाहिए (हमें 3 बिट चाहिए); आवश्यक|ज़रूरत, ज़रूरी|the noun आवश्यकता is heavy: recast with चाहिए|
|try|प्रयास|कोशिश||
|problem|समस्या (a difficulty); प्रश्न (a sum)|दिक्कत, परेशानी, मसला||
|easy|सरल|आसान|say once that सरल रेखा means सीधी रेखा|
|hard|कठिन|मुश्किल||
|fast|तेज़|तीव्र, द्रुत|तेज़ is Persian-origin; it wins because तीव्र is bookish|
|slow|धीमा|आहिस्ता, सुस्त, मंद||
|big|बड़ा|वृहत्, विशाल||
|small|छोटा|लघु, अल्प||
|true|सच (a statement); सही (a value)|सत्य|सत्य is right but bookish outside logic|
|false|गलत; झूठा (alarm)|असत्य, मिथ्या||
|guess|अनुमान|अंदाज़ा, अटकल||
|mistake|भूल|गलती, चूक; त्रुटि (= the measured error)||
|real, actual|वास्तविक|असली, असल||
|year|वर्ष|साल||
|the rest, remaining|शेष|बाकी, बचा-खुचा||
|fixed, decided|निश्चित (संख्या, राशि)|तय||

## D. Symbols

Letter names in Devanagari are for the "ऐसे पढ़िए" line and for read-aloud only. Greek and Latin letter names not listed: α अल्फा, θ थीटा, π पाई; a ए, c सी, d डी, h एच, i आई, j जे, n एन, p पी, u यू, z ज़ेड.

|symbol|say it aloud|meaning|first lesson|say it in English|meaning in English|
|---|---|---|---|---|---|
|=|बराबर|दोनों ओर का मान एक ही है|1.1|equals|both sides have the same value|
|+|धन|जोड़िए|1.1|plus|add|
|−|ऋण|घटाइए; संख्या के आगे: शून्य से छोटा|1.1|minus|subtract. In front of a number: less than zero|
|×|गुणा|गुणा कीजिए|1.1|times|multiply|
|÷ and a/b|भाग; ए बटा बी|भाग दीजिए; ऊपर वाले को नीचे वाले से|1.1|divided by, a over b|divide the upper number by the lower one|
|( )|कोष्ठक में … कोष्ठक बंद|पहले भीतर का काम कीजिए|1.1|in brackets … brackets closed|do the part inside first|
|x, y|एक्स, वाई|इनपुट और आउटपुट|1.1|x, y|the input and the output|
|f(x)|एफ़ एक्स|x डालने पर फलन f का उत्तर|1.1|f of x|the answer of the function f when you put in x|
|f(x + h)|एक्स धन एच पर एफ़|x + h डालने पर फलन f का उत्तर (कोष्ठक में एक से अधिक अक्षर हों, तो भीतर की बात पहले बोलिए)|2.1|f of x plus h|the answer of the function f when you put in x + h|
|x → y|एक्स से वाई|x डालिए, y निकलता है|1.1|
|x²|एक्स का वर्ग|x गुणा x|1.1|x squared|x times x|
|%|प्रतिशत|हर सौ में से कितने|1.1|
|₹|रुपये (₹500: पाँच सौ रुपये)|भारत की मुद्रा|1.1|rupees (₹500: five hundred rupees)|the money of India|
|w, b|डब्ल्यू, बी|भार (रेखा की ढाल) और बायस|1.2|w, b|the weight (slope of the line) and the bias|
|xⁿ|एक्स की घात एन|x का n बार आपस में गुणा|1.3|
|2ˣ|दो की घात एक्स|2 का x बार आपस में गुणा|1.3|
|√|वर्गमूल|वह संख्या जिसका वर्ग भीतर की संख्या है|1.3|
|log₂|लॉग, आधार दो|2 की कौन-सी घात यह संख्या देती है|1.4|
|Σ with limits|सिग्मा, आई बराबर एक से एन तक|i को 1 से n तक चलाइए और सब पद जोड़िए|1.5|
|xᵢ|एक्स आई|सूची का i-वाँ मान|1.5|
|e|ई|एक स्थिर संख्या, लगभग 2.718|1.6|
|ln|एल एन|प्राकृतिक लघुगणक: e की कौन-सी घात|1.6|
|exp(x)|ई की घात एक्स|eˣ लिखने का दूसरा ढंग|1.6|
|∞|अनंत|जिसका कोई अंत नहीं|1.6|
|Δ|डेल्टा|परिवर्तन: Δx बताता है कि x कितना बदला|2.1|delta|change: Δx tells how much x changed|
|h → 0|एच शून्य की ओर जाता है|h को शून्य के पास, और पास लाइए|2.1|h goes to zero|bring h closer and closer to zero|
|f′(x)|एफ़ डैश एक्स|x पर f का अवकलज: वहाँ की ढाल|2.1|f dash of x|the derivative of f at x: the slope there|
|dy/dx|डी वाई बाई डी एक्स|x के सापेक्ष y का अवकलज|2.1|d y by d x|the derivative of y with respect to x|
|≈|लगभग बराबर|मान पास-पास हैं, ठीक एक नहीं|2.1|about equal to|the values are close, not exactly equal|
|∂|डेल|आंशिक अवकलज: केवल एक चर बदलिए|2.4|
|∇|नाब्ला|प्रवणता: सब आंशिक अवकलजों की सूची|2.4|
|η|ईटा|सीखने की दर: कदम की लंबाई|2.5|
|w ← …|नया डब्ल्यू बराबर …|w का पुराना मान हटाकर नया रखिए|2.5|
|ŷ|वाई हैट|मॉडल का पूर्वानुमान; y लक्ष्य मान है|2.6|
|∫|समाकल, ए से बी तक, एफ़ एक्स डी एक्स|a से b तक वक्र के नीचे का क्षेत्रफल|2.7|
|\|v\||सदिश वी की लंबाई|तीर कितना लंबा है|3.1|
|v · w|वी डॉट डब्ल्यू|अदिश गुणनफल|3.2|
|cos θ|कॉस थीटा|कोण θ से बनी −1 से 1 की संख्या|3.2|
|a 2 × 2 matrix|दो बाई दो आव्यूह: पहली पंक्ति ए, बी; दूसरी पंक्ति सी, डी|2 पंक्तियों और 2 स्तंभों में 4 संख्याएँ|3.3|
|A × B, written AB|ए गुणा बी|आव्यूह गुणन; क्रम बदलने पर उत्तर बदलता है|3.4|
|≠|बराबर नहीं|दोनों ओर के मान अलग हैं|3.4|
|λ|लैम्डा|आइगेन मान: सदिश कितने गुना खिंचा|3.6|
|P(A)|पी ए|घटना A की प्रायिकता|4.1|
|≤, ≥|छोटा या बराबर; बड़ा या बराबर|0 ≤ P ≤ 1: प्रायिकता 0 और 1 के बीच|4.1|
|P(A \| B)|पी ए, दिया है बी|B पता होने पर A की प्रायिकता|4.2|
|E[X]|ई एक्स|X का प्रत्याशित मान|4.3|
|x̄|एक्स बार|प्रतिदर्श के मानों का माध्य|5.1|
|μ|म्यू|पूरे बंटन का माध्य|5.1|
|σ; σ²|सिग्मा; सिग्मा का वर्ग|मानक विचलन; प्रसरण। Σ बड़ा सिग्मा है, σ छोटा|5.1|
|r|आर|सहसंबंध गुणांक, −1 से 1|5.3|
|softmax; T|सॉफ़्टमैक्स; टी|स्कोरों से प्रायिकताएँ बनाता है; T तापमान है|6.1|
|q, k, v, d|क्यू, के, वी, डी|क्वेरी, कुंजी, मान-सदिश; d सदिश की विमा|8.1|

## E. Formulas read aloud

In a fraction say "ऊपर …, नीचे …" when it is long, "बटा" when it is short. The site divides by n in the variance; lesson 5.1 says so on its page.

|formula|ऐसे पढ़िए|अर्थ|read it like this|meaning|
|---|---|---|---|---|
|y = wx + b|वाई बराबर डब्ल्यू एक्स धन बी|x को w से गुणा कीजिए, फिर b जोड़िए। जो मिला, वह y है।|y equals w x plus b|Multiply x by w, then add b. The result is y.|
|ढाल = (y₂ − y₁) / (x₂ − x₁)|ढाल बराबर: ऊपर वाई दो ऋण वाई एक, नीचे एक्स दो ऋण एक्स एक|ऊपर की दूरी को आगे की दूरी से भाग दीजिए। x के 1 बढ़ने पर y इतना बदलता है।|slope equals y two minus y one, divided by x two minus x one|Divide the rise by the run. When x grows by 1, y changes by this much.|
|2ⁿ|दो की घात एन|2 का n बार आपस में गुणा। n बिट से इतने अलग-अलग मान बनते हैं।|
|log₂ 8 = 3|लॉग आठ, आधार दो, बराबर तीन|1 को 3 बार दुगुना करने पर 8 मिलता है।|
|Σ xᵢwᵢ|सिग्मा, आई बराबर एक से एन तक, एक्स आई गुणा डब्ल्यू आई|हर इनपुट को उसके भार से गुणा कीजिए, फिर सब गुणनफल जोड़िए।|
|(1 + 1/n)ⁿ → e|कोष्ठक में एक धन एक बटा एन, कोष्ठक बंद, की घात एन; एन बढ़ने पर यह ई की ओर जाता है|₹1 पर 100% ब्याज को वर्ष में n बार जोड़िए। n बढ़ाते जाइए, तो राशि लगभग ₹2.718 पर टिकती है।|
|f′(x) = lim (h → 0) of (f(x + h) − f(x)) / h|एफ़ डैश एक्स बराबर सीमा, जब एच शून्य की ओर जाता है: ऊपर, एक्स धन एच पर एफ़, ऋण एफ़ एक्स; नीचे एच|x से h आगे जाइए। फलन का परिवर्तन h से भाग दीजिए। h को शून्य के पास लाते जाइए। भागफल जिस संख्या पर टिकता है, वही x पर ढाल है।|f dash of x equals the limit, as h goes to zero, of f of x plus h, minus f of x, all divided by h|Go h ahead of x. Divide the change of the function by h. Keep bringing h closer to zero. The number that the result settles near is the slope at x.|
|d(x²)/dx = 2x|डी बाई डी एक्स, एक्स का वर्ग, बराबर दो एक्स|x² की ढाल हर बिंदु पर x की दुगुनी है। x = 3 पर ढाल 6 है।|
|dy/dx = dy/du × du/dx|डी वाई बाई डी एक्स बराबर डी वाई बाई डी यू गुणा डी यू बाई डी एक्स|x से u बनता है और u से y बनता है। दोनों कड़ियों की ढालों को गुणा कीजिए, तो पूरी शृंखला की ढाल मिलती है।|
|∇f = (∂f/∂x, ∂f/∂y)|नाब्ला एफ़ बराबर, कोष्ठक में डेल एफ़ बाई डेल एक्स, डेल एफ़ बाई डेल वाई|प्रवणता ढालों की सूची है: एक ढाल केवल x बदलने पर, दूसरी केवल y बदलने पर।|
|w ← w − η × ढाल|नया डब्ल्यू बराबर पुराना डब्ल्यू ऋण ईटा गुणा ढाल|ढाल की उलटी दिशा में एक छोटा कदम लीजिए। सीखने की दर η कदम की लंबाई तय करती है।|
|क्षेत्रफल ≈ Σ ऊँचाई × चौड़ाई|क्षेत्रफल लगभग बराबर सिग्मा, ऊँचाई गुणा चौड़ाई|वक्र के नीचे पतले आयत बनाइए। हर आयत की ऊँचाई को चौड़ाई से गुणा कीजिए और सब जोड़िए। आयत जितने पतले, उत्तर उतना सही।|
|\|v\| = √(x² + y²)|सदिश वी की लंबाई बराबर वर्गमूल, एक्स का वर्ग धन वाई का वर्ग|दोनों घटकों का वर्ग कीजिए, जोड़िए, फिर वर्गमूल लीजिए।|
|a · b = a₁b₁ + a₂b₂|ए डॉट बी बराबर ए एक बी एक, धन ए दो बी दो|पहले घटक को पहले से और दूसरे को दूसरे से गुणा कीजिए, फिर जोड़िए। उत्तर एक अकेली संख्या है।|
|cos θ = a · b / (\|a\| \|b\|)|कॉस थीटा बराबर: ऊपर ए डॉट बी, नीचे ए की लंबाई गुणा बी की लंबाई|अदिश गुणनफल को दोनों लंबाइयों से भाग दीजिए। 1 का अर्थ है एक ही दिशा, 0 का अर्थ है 90° का कोण, −1 का अर्थ है उलटी दिशा।|
|[a b; c d] × (x, y) = (ax + by, cx + dy)|आव्यूह गुणा सदिश: पहली पंक्ति से ए एक्स धन बी वाई, दूसरी पंक्ति से सी एक्स धन डी वाई|हर पंक्ति का सदिश से अदिश गुणनफल लीजिए। जितनी पंक्तियाँ, उत्तर में उतनी संख्याएँ।|
|प्राचल = इनपुट × न्यूरॉन + न्यूरॉन|प्राचल बराबर इनपुट गुणा न्यूरॉन, धन न्यूरॉन|हर न्यूरॉन के पास हर इनपुट का एक भार है और अपना एक बायस है। 3 इनपुट और 4 न्यूरॉन हों, तो 3 × 4 + 4 = 16 प्राचल बनते हैं।|
|Av = λv|ए वी बराबर लैम्डा वी|आव्यूह A इस सदिश की दिशा नहीं बदलता। वह इसे केवल λ गुना लंबा या छोटा करता है।|
|P = अनुकूल परिणाम / कुल परिणाम|पी बराबर अनुकूल परिणाम बटा कुल परिणाम|जिन परिणामों में घटना होती है, उन्हें गिनिए और कुल परिणामों की गिनती से भाग दीजिए। शर्त: सब परिणाम समसंभाव्य हों।|
|P(A \| B) = P(B \| A) × P(A) / P(B)|पी ए, दिया है बी, बराबर: ऊपर पी बी, दिया है ए, गुणा पी ए; नीचे पी बी|जिनकी जाँच पॉज़िटिव आई, उन सबमें से सचमुच रोगी कितने हैं: यही भाग उत्तर है।|
|E[X] = Σ x × p(x)|ई एक्स बराबर सिग्मा, एक्स गुणा पी एक्स|हर मान को उसकी प्रायिकता से गुणा कीजिए और सब जोड़िए। पासे के लिए उत्तर 3.5 आता है।|
|x̄ = (1/n) Σ xᵢ|एक्स बार बराबर एक बटा एन, सिग्मा एक्स आई|सब मान जोड़िए, फिर उनकी गिनती n से भाग दीजिए। यही माध्य है।|
|σ² = (1/n) Σ (xᵢ − x̄)²|सिग्मा का वर्ग बराबर एक बटा एन, सिग्मा, कोष्ठक में एक्स आई ऋण एक्स बार, कोष्ठक बंद, का वर्ग|हर मान की माध्य से दूरी लीजिए और उसका वर्ग कीजिए। इन वर्गों का औसत प्रसरण है।|
|σ = √σ²|सिग्मा बराबर वर्गमूल, सिग्मा का वर्ग|प्रसरण का वर्गमूल मानक विचलन है। इसकी इकाई वही है जो डेटा की है।|
|ŷ = wx + b, with r|वाई हैट बराबर डब्ल्यू एक्स धन बी; आर सहसंबंध गुणांक है|यह वह रेखा है जिसके लिए वर्ग त्रुटियों का योग सबसे कम है। r बताता है कि बिंदु रेखा के कितने पास हैं और रेखा चढ़ती है या उतरती है।|
|pᵢ = e^(zᵢ/T) / Σⱼ e^(zⱼ/T)|पी आई बराबर: ऊपर ई की घात ज़ेड आई बटा टी; नीचे सिग्मा जे, ई की घात ज़ेड जे बटा टी|हर स्कोर को तापमान T से भाग दीजिए और e की घात बनाइए। फिर हर एक को सबके योग से भाग दीजिए। अब सब धनात्मक हैं और उनका योग 1 है।|
|आश्चर्य = −log₂ p|आश्चर्य बराबर ऋण लॉग पी, आधार दो|घटना की प्रायिकता जितनी कम, आश्चर्य उतना अधिक। इकाई बिट है।|
|H = Σ p × (−log₂ p)|एच बराबर सिग्मा, पी गुणा ऋण लॉग पी, आधार दो|हर परिणाम के आश्चर्य को उसकी प्रायिकता से गुणा कीजिए और जोड़िए। यह औसत आश्चर्य ही एन्ट्रॉपी है।|
|हानि = −ln p|हानि बराबर ऋण एल एन पी|सही शब्द को मॉडल ने जितनी कम प्रायिकता दी, हानि उतनी अधिक।|
|मान = Σ बिट × 2^स्थान|मान बराबर सिग्मा, बिट गुणा दो की घात स्थान|हर चालू स्विच अपने स्थान का मान जोड़ता है: 1, 2, 4, 8 और आगे। बंद स्विच कुछ नहीं जोड़ता।|
|q = round(w / s)|क्यू बराबर, डब्ल्यू बटा एस का निकटतम पूर्णांक|भार w को स्तर-अंतर s से भाग दीजिए और सबसे पास का पूर्णांक लीजिए। लौटते समय q को s से गुणा कीजिए। जो अंतर बचा, वह पूर्णांकन त्रुटि है।|
|स्मृति (बाइट) = प्राचल × बिट / 8|स्मृति बराबर प्राचल गुणा बिट, बटा आठ|प्राचलों की गिनती को हर प्राचल के बिट से गुणा कीजिए। 8 से भाग देने पर बाइट मिलते हैं, क्योंकि 8 बिट का 1 बाइट होता है।|
|अवधान भार = softmax(q · k / √d)|अवधान भार बराबर सॉफ़्टमैक्स, कोष्ठक में क्यू डॉट के, बटा वर्गमूल डी|क्वेरी का हर कुंजी से अदिश गुणनफल लीजिए। उसे √d से भाग दीजिए। फिर सॉफ़्टमैक्स लगाइए: ऐसे भार मिलते हैं जिनका योग 1 है।|

## F. Style rules

1. **Address.** The reader is आप. Every instruction ends in -इए: खिसकाइए, देखिए, कीजिए, लीजिए, दीजिए, छुइए. Never तुम, करो, करें. Explain with हम ("हम इसे ढाल कहते हैं"). Do not mark the reader's gender.
2. **Sentences.** Average at most 12 words, none over 18; one idea and one main verb each; a text block at most 4 sentences or 45 words; an instruction at most 8 words. Active voice: कहते हैं, कहलाता है; not कहा जाता है, के द्वारा.
3. **Plain verbs, textbook nouns.** जोड़िए, घटाइए, गुणा कीजिए, भाग दीजिए, बढ़ता है, दोहराइए; the results keep their names योग, अंतर, गुणनफल, भागफल. Joiners: इसलिए, क्योंकि, पर, परंतु, यदि … तो, अर्थात्, जैसे. Not तथा, एवं, हेतु, निम्नलिखित, उपरोक्त, कृपया.
4. **Terms.** First use in each lesson: Hindi in bold, then English in round brackets, lower case, Latin letters: **अवकलज** (derivative). The plain gloss of table B comes in the same or the next sentence, joined with अर्थात् or a comma. After that the Hindi term alone. English returns only in the lesson title, the glossary, once in "AI में कहाँ", and beside an English video title.
5. **One thing, one name.** Only the Hindi column of table B. A word in an "avoid" cell or in the right-hand column of part C fails `tests/hindi.test.js`. Allowed companions are only those the tables name: औसत for माध्य, and नमूना, शर्त, आँकड़े, संभावना as glosses.
6. **Digits** are always 0 to 9, never १ २ ३. Number words only for एक and दो in prose and for पहला to दसवाँ; after that 50वाँ, i-वाँ.
7. **Large numbers.** Indian grouping: 1,00,000. Words: हज़ार, लाख, करोड़, अरब. The international word comes once per lesson, in brackets: 7 अरब (7 billion) प्राचल. Say once where first needed: 1 अरब = 1,00,00,00,000 = 100 करोड़, so 1 GB = 1 अरब बाइट. No खरब. No grouping in years, lesson numbers and binary strings. Exact values are written in full, never rounded by a compact formatter.
8. **Decimal, percent, rupee, units.** The decimal point is the full stop with a leading zero (0.7), read शून्य दशमलव सात. % stands right after the number (25%), read प्रतिशत. ₹ stands before the number with no space (₹1,50,000), read "… रुपये". A space between number and unit: 8 बिट, 2 GB, 10 मीटर. A range uses से: 30 से 45 मिनट.
9. **Maths characters.** The minus sign is − (U+2212), read ऋण; never a hyphen. × not the letter x; ÷; · for the dot product; real ≤ ≥ ≠ ≈. A hyphen only inside words: योग-चिह्न, निम्न-कोटि, धीरे-धीरे.
10. **Danda.** A sentence ends with । (no space before, one after), never with a full stop. No danda right after a digit or a Latin letter: end with a Hindi word ("x का मान 2 है।") or set the formula on its own line. No exclamation mark, no semicolon. Use ‘ ’ around a word being talked about.
11. **What stays Latin.** Variables and formulas (x, y, w, b, f(x)), unit symbols (GB), and the names AI, GPU, ReLU, LoRA, PCA, SVD, KV, A/B, float32, float16, int8, int4. Letter names in Devanagari (एक्स, वाई) appear only in "ऐसे पढ़िए". Loanwords take Hindi grammar: 8 बिट (not बिट्स), मॉडलों में.
12. **Fixed spellings.** शृंखला, आव्यूह, सन्निकटन, प्रायिकता, यादृच्छिक, बंटन, प्रसरण, माध्यिका, एन्ट्रॉपी, सॉफ़्टमैक्स, क्वांटीकरण, संपीडन, चिह्न, अंतःखंड (visarga, not a colon), कंप्यूटर, डेटा, ग्राफ़, स्रोत, दुगुना, सिग्मा, अर्थात्. Standard forms: गए, लिए, कीजिए (not गये, लिये, कीजिये); अंतर, बिंदु, हिंदी (anusvara); कहाँ, जाँच, ऊँचाई, आँकड़े (chandrabindu); रुपये.
13. **Nukta** only on ज़ and फ़, and only in this list: हज़ार, बेज़, तेज़, अंग्रेज़ी, बाज़ार, कागज़, ज़ेड, पॉज़िटिव, ग्राफ़, सॉफ़्टमैक्स, एफ़, फ़ाइल, फ़ोन. Never on क, ख, ग: गलत, खर्च, खाली, कदम. ड़ and ढ़ are ordinary letters (बड़ा, पढ़िए, करोड़).
14. **Agreement and tone.** Feminine: ढाल, प्रवणता, घात, सीमा, दर, चाल, प्रायिकता, त्रुटि, हानि, परत, कोटि, स्मृति. Masculine: फलन, अवकलज, समाकल, मान, योग, सदिश, आव्यूह, बंटन, प्रसरण, माध्य, औसत, भार, प्राचल, डेटा, मॉडल, टोकन, बिट. गुणा is the operation, गुना means "-fold". The tone is a respectful teacher speaking to an adult, with examples from adult life in India (दुकान, बिजली का बिल, ऑटो-रिक्शा, विज्ञापन); no शाबाश, no वाह.
15. **Tone.** Never tell the reader that something is easy or obvious: no «आसान है», «सरल है», «स्पष्ट है», «बस इतना ही». No timer, no score, no red cross. Feedback says what happened («कार्य 1 पूर्ण: ढाल 6.01 तक पहुँची।»), not how good the reader is.
16. **Live numbers** stand in label form («ढाल: 6.1», «परतें: 2»), never inside a sentence whose grammar would change with the number. A sentence with a fixed number ends in a Hindi word, not in the number.
17. **Hearing the English word.** Videos say the English names. So each lesson's title line shows three forms: the Hindi term, the English term, and the English term in Devanagari («अवकलज · derivative · डेरिवेटिव»). The glossary page shows the third form on the line «यह भी सुनेंगे». Everywhere else only the Hindi term is used.
18. **Sanskrit note.** Only the lines of part H, copied as they stand, under the label «शब्द का मूल:». Where part H has no line, the label is left out. No sentence about ancient India anywhere on the site.

**The English text**

The reader of the English pages is the same adult: at ease with money and percentages, no memory of school algebra, and English is perhaps a second language. `tests/languages.test.js` compares the two halves of every page, `tests/english.test.js` checks words and marks (its lists stand in `tests/english-rules.js`).

1. **Same content, own wording.** The English says what the Hindi says, sentence by sentence, with the same numbers and the same marked words. It is not a word-for-word translation: ask what the Hindi sentence tells the reader, then say that in plain English. Add nothing and leave nothing out.
2. **Address.** The reader is "you". Instructions are plain commands: Hold, Move, Press, Touch, Look, Find. "We" stands where the Hindi has हम. Never "he" or "she" for the reader.
3. **Sentences.** Average at most 12 words, none over 18; one idea each; an instruction at most 8 words where it can be done. Active voice.
4. **Plain words.** "find", not "obtain"; "use", not "utilize"; "about", not "approximately"; "result", not "quotient". No "e.g.", "i.e.", "etc.", "via". Never "click": a phone has no mouse.
5. **British spelling**, as in Indian school books: metre, centre, colour, maths, modelling.
6. **Terms.** Only the English column of part B, in lower case, explained by its gloss in the same or the next sentence at first use. One thing, one name: "slope", never "gradient" or "steepness" for the same thing. The Hindi name does not follow in brackets: the reader finds it under the title of the lesson, in the pop-up and in the glossary. A Hindi word stands in an English text only when the text is about that word («प्रवणता» in a video). Then its sound in Latin letters follows in brackets, and in a page it carries `lang="hi"`.
7. **Numbers.** Digits, except "one" where nothing is counted ("one idea"). 0.7 with its zero; − for minus, × and ÷; ₹4,000; 25%; a space before a unit (8 bits, 2 GB, 10 metres). Grouping as in India: 1,00,000. For large numbers the international word leads, and the Indian one follows in brackets once per lesson: 7 billion (700 crore) parameters.
8. **A changing number never decides the grammar.** Hindi says «1 सेकंड» and «3 सेकंड», English "1 second" and "3 seconds". So a number that can become 1 has no plural word after it: "at t = 3", not "after 3 seconds". Live numbers stand in label form ("Slope: 6.1").
9. **Marks.** A sentence ends with a full stop. No exclamation mark, no semicolon, no dash between spaces: write two sentences or use a colon. ‘ ’ around a word or a button that is talked about. No short forms: "do not", "it is".
10. **Tone.** The same respectful teacher. No praise ("great", "well done"), and nothing is called easy ("easy", "simple", "just", "obvious", "of course"). Feedback says what happened ("Task 2 done: The slope is 3.98, about 4.").
11. **Word origin.** The label is "Where the Hindi word comes from:". The line explains the same Hindi word: the word, its sound in Latin letters in brackets, its parts with their meanings, the whole meaning in quotes. «(आधुनिक शब्द)» becomes "(a modern word)", «(शब्द पुराना, यह अर्थ नया)» becomes "(an old word with a new meaning)". Put the checked Hindi line into English and add no root, no meaning and no history.
12. **Formulas.** "Read it like this:" with the readings of parts D and E: "d s by d t equals the limit, as h goes to zero, of …".

## G. Not verified

- The CSTT learners' glossary and the NCERT site named in the brief could not be opened while planning (both sites were blocked). "CSTT" here means older CSTT glossaries (1962 to 1994) read as scanned text; "NCERT" means the text of ten school books read through character recognition. Rows marked M or L should be compared with the official learners' glossary when someone can open it.
- Every "coined" row is this site's wording, in no source. They need the owner's eye, above all: ऊपर की दूरी, आगे की दूरी, स्थिति (of switches), सीखने की दर, झूठी चेतावनी, स्तर-अंतर, सटीकता, संतुलन बिंदु, छिपी परत, मान-सदिश, भार फ़ाइल, p-मान. रैखिक बीजगणित (a part name from the brief) had no hit in the sources read.
- समोच्च रेखा stands in the CSTT scan beside "isohypse"; its pairing with "contour" was not read cleanly.
- The spoken classroom forms in parts D and E (बटा, बाई, डैश, डेल, नाब्ला, लॉग, कॉस, हैट, ईटा, लैम्डा, म्यू) come from common use, not from a book. Ask a Hindi-medium maths teacher, or check a Hindi-medium video, before stage 2 is approved.
- The nukta in बेज़ and पॉज़िटिव follows the brief and common use, not a source.
- The Sanskrit notes give roots and dictionary meanings only. That a tagged word is modern is inferred from its absence in dictionaries dated 1832 to 1957; who coined each word, and when, was not checked.

## H. Sanskrit notes, lesson by lesson

Each line was copied by code from a table of 100 terms in which every dictionary quote was machine-checked (646 quotes, 0 failures). Rules:

1. Copy a line as it stands. Add no root, meaning or history.
2. "(no line)" means: the closing piece of that lesson has no «शब्द का मूल» line.
3. Keep the tags «(आधुनिक शब्द)» and «(शब्द पुराना, यह अर्थ नया)»: they are what keeps the line true. "[care]" is a note for the builder and is not printed.
4. Where a cell holds several lines, the lesson file says which one or two the page prints; never more than two.
5. The site may write अंक, बिंदु, संख्या, शृंखला with the anusvara; roots keep their halant (कल्, युज्, दिश्).
6. Part names: the same rule; a part's line may appear once, on the first lesson of the part.
7. The English page explains the same Hindi word. For a word of part B its line stands in the last column there; for the others the builder writes it by rule 11 of the English text (part F).

|Lesson|Hindi name|Line for «शब्द का मूल» (copy as it stands)|Optional lines for words inside the lesson|Note for the builder|
|---|---|---|---|---|
|भाग 1|नींव|(no line)|-|No line: नींव is a Hindi word (type c).|
|भाग 2|कलन|कलन = कल् (गिनना) + अन - "गिनने की क्रिया" (शब्द पुराना, यह अर्थ नया) [care]|-|Care: say that the root means counting and that "कलन" as the name of calculus is a modern use.|
|भाग 3|रैखिक बीजगणित|रैखिक = रेखा (लकीर) + इक (से जुड़ा) - "सीधी रेखा जैसा" (आधुनिक शब्द)<br>बीजगणित = बीज (बीज, मूल कारण) + गणित (गणना की विद्या) - "मूल कारणों की गणना"|-|Hook available: बीजगणित as the name of a part of Bhāskara's work (MW 145407).|
|भाग 4|प्रायिकता|प्रायिकता = प्रायः (अधिकतर, संभवतः) से प्रायिक + ता - "किसी बात के होने की संभावना" (आधुनिक शब्द)|-|Hook: प्रायः.|
|भाग 5|सांख्यिकी|सांख्यिकी = संख्या (गिनती) + इक + ई - "संख्याओं से जुड़ी विद्या" (आधुनिक शब्द)|-||
|भाग 6|सूचना और हानि|सूचना = सूच् (संकेत करना, बताना) + अना - "बताई गई बात"<br>हानि = हा (छोड़ना) + नि - "जो छूट गया, घाटा"|-||
|भाग 7|संख्या और स्मृति|संख्या = सम् (साथ, पूरा) + ख्या (बताना) - "गिनकर बताई गई मात्रा"<br>स्मृति = स्मृ (स्मरण करना, मन में रखना) + ति - "जो मन में रखा गया"|-||
|भाग 8|संगम|संगम = सम् (साथ) + गम् (जाना) - "साथ आकर मिलना"|-|Hook: confluence of rivers.|
|1.1|फलन|फलन = फल् (फल देना) + अन - "जो नियम से एक फल (परिणाम) दे" (शब्द पुराना, यह अर्थ नया) [care]|चर = चर् (चलना) + अ - "चलने वाला, जो स्थिर न रहे" (शब्द पुराना, यह अर्थ नया) [care]<br>अचर = अ (नहीं) + चर (चलने वाला) - "जो स्थिर रहे" (शब्द पुराना, यह अर्थ नया) [care]|Care: dictionary sense is "bearing fruit, producing consequences". चर and अचर only if the lesson uses these words.|
|1.2|सरल रेखा और ढाल|सरल = सृ (चलना, बहना) + अल - "जो सीधा चले, सीधा"<br>रेखा = लिख् (खरोंचना, लकीर खींचना) से - "खींची हुई लकीर"|बिंदु = संस्कृत में "बूँद, छोटा चिह्न" - "बूँद जितना छोटा स्थान"<br>अक्ष = संस्कृत में "धुरी" - "जिस रेखा के सहारे नापते हैं" [care]<br>अनुपात = अनु (साथ-साथ) + पात (पत्, गिरना) - "एक की तुलना में दूसरा कितना"<br>समीकरण = सम (समान) + ई + करण (कृ, करना) - "समान करना"|Nothing for ढाल (Hindi word; the Sanskrit look-alike means shield). अनुपात fits "rise ÷ run".|
|1.3|घातांक और चरघातांकी वृद्धि|घातांक = घात (बार-बार गुणा) + अंक (संख्या) - "घात बताने वाली संख्या" (आधुनिक शब्द)<br>चरघातांकी = चर (चलने वाला) + घातांक + ई - "जहाँ घातांक ही चर है" (आधुनिक शब्द) [care]<br>वृद्धि = वृध् (बढ़ना) + ति - "बढ़ना, बढ़त"|घात = हन् (चोट करना) से - गणित में "गुणा का फल, बार-बार गुणा" [care]|Hooks: वर्ग-घन-घात = fifth power; चक्रवृद्धि = compound interest.|
|1.4|लघुगणक|लघुगणक = लघु (छोटा, हल्का) + गणक (गिनने वाला) - "गणना को छोटा करने वाला" (आधुनिक शब्द) [care]|-|Care: modern coinage; do not tell the "sounds like logarithm" story.|
|1.5|योग-चिह्न Σ और सूचकांक|योग = युज् (जोड़ना) + अ - "जोड़"<br>सूचकांक = सूचक (बताने वाला) + अंक (संख्या) - "क्रम बताने वाली संख्या" (आधुनिक शब्द)|-|चिह्न is outside the 100 terms: see "Words in lesson titles outside the list".|
|2.1|अवकलज|अवकलज = अवकल (अव + कल्, गिनना) + ज (से जन्मा) - "अवकलन से मिला फलन" (आधुनिक शब्द) [care]|अवकलन = अव (नीचे, अलग) + कलन (कल्, गिनना) - "अवकलज निकालने की क्रिया" (आधुनिक शब्द) [care]<br>स्पर्श रेखा = स्पर्श (स्पृश्, छूना) + रेखा (लकीर) - "छूकर निकलती रेखा"<br>सीमा = संस्कृत में "मेड़, छोर" - "जहाँ तक जाया जा सके"|Care: modern coinage; MW homonym trap. The lesson draws a tangent: स्पर्श रेखा has a sound line.|
|2.2|अवकलज के नियम|नियम = नि (नीचे, भीतर) + यम् (थामना, रोकना) - "जो बाँधकर रखे"|अवकलज = अवकल (अव + कल्, गिनना) + ज (से जन्मा) - "अवकलन से मिला फलन" (आधुनिक शब्द) [care]<br>वर्ग = संस्कृत में "समूह, श्रेणी", गणित में "संख्या × वही संख्या"|अवकलज was given in 2.1; no need to repeat it. The lesson uses a square: वर्ग.|
|2.3|शृंखला नियम|शृंखला = संस्कृत में "साँकल" - "कड़ी से कड़ी जुड़ी लड़ी"|नियम = नि (नीचे, भीतर) + यम् (थामना, रोकना) - "जो बाँधकर रखे"|शृंखला has no root to give: use the plain meaning.|
|2.4|आंशिक अवकलज और प्रवणता|आंशिक = अंश (भाग) + इक (से जुड़ा) - "केवल एक भाग का"<br>प्रवणता = प्रवण (ढलवाँ, झुका हुआ) + ता - "ढलान, झुकाव"|अवकलज = अवकल (अव + कल्, गिनना) + ज (से जन्मा) - "अवकलन से मिला फलन" (आधुनिक शब्द) [care]|अवकलज was given in 2.1; no need to repeat it.|
|2.5|प्रवणता अवरोहण|अवरोहण = अव (नीचे) + रुह् (चढ़ना) + अन - "नीचे उतरना"|प्रवणता = प्रवण (ढलवाँ, झुका हुआ) + ता - "ढलान, झुकाव"|Hook: अवरोह in music.|
|2.6|पश्चप्रसार|पश्चप्रसार = पश्च (पीछे) + प्रसार (प्र + सृ, फैलना) - "पीछे की ओर फैलाना" (आधुनिक शब्द)|-||
|2.7|समाकल|समाकल = सम् (साथ, पूरा) + आ + कल् (गिनना) - "सब टुकड़ों को साथ गिनना" (आधुनिक शब्द) [care]|समाकलन = सम् (साथ) + आ + कलन (कल्, गिनना) - "सब टुकड़ों को जोड़कर गिनना" (आधुनिक शब्द) [care]<br>क्षेत्रफल = क्षेत्र (खेत, घिरी आकृति) + फल (परिणाम) - "आकृति के भीतर का नाप"|Care: modern coinage.|
|3.1|सदिश|सदिश = स (साथ) + दिश् (दिशा) - "जिसकी दिशा हो" (आधुनिक शब्द)|निर्देशांक = निर्देश (निर् + दिश्, बताना) + अंक (संख्या) - "स्थान बताने वाली संख्या" (आधुनिक शब्द)|The example line of the brief; both parts confirmed.|
|3.2|अदिश गुणनफल और समानता|अदिश = अ (नहीं) + दिश् (दिशा) - "जिसकी दिशा न हो" (आधुनिक शब्द)<br>गुणनफल = गुणन (गुणा) + फल (परिणाम) - "गुणा करने का परिणाम"<br>समानता = समान (एक जैसा) + ता - "एक जैसा होना"|-||
|3.3|आव्यूह और रूपांतरण|आव्यूह = आ + व्यूह (क्रम से जमावट) - "पंक्तियों में सजी संख्याएँ" (आधुनिक शब्द)<br>रूपांतरण = रूप (आकार) + अंतर (दूसरा) + अन - "एक रूप से दूसरा रूप बनाना" (आधुनिक शब्द)|-|Hook: व्यूह, चक्रव्यूह.|
|3.4|आव्यूह गुणन|गुणन = गुण् (गुणा करना) + अन - "गुणा करने की क्रिया"|आव्यूह = आ + व्यूह (क्रम से जमावट) - "पंक्तियों में सजी संख्याएँ" (आधुनिक शब्द)||
|3.5|न्यूरल परत और प्राचल|(no line)|स्तर = स्तृ (बिछाना, फैलाना) + अ - "एक के ऊपर एक बिछी परत"<br>भार = भृ (उठाना, ढोना) + अ - "बोझ"|No line by default: न्यूरल is English, परत is Hindi, प्राचल could not be verified. Optional aside: स्तर.|
|3.6|आइगेन सदिश|(no line)|सदिश = स (साथ) + दिश् (दिशा) - "जिसकी दिशा हो" (आधुनिक शब्द)<br>अभिलक्षणिक = अभि + लक्षण (पहचान का चिह्न) + इक - "विशेष पहचान वाला" (आधुनिक शब्द)|No line for आइगेन (German loan). Repeat सदिश, or use अभिलक्षणिक only if the site shows that synonym.|
|3.7|निम्न-कोटि सन्निकटन|सन्निकटन = सम् (भली-भाँति) + निकट (पास) + अन - "ठीक मान के पास पहुँचना" (आधुनिक शब्द)<br>निम्न = संस्कृत में "नीचा, गहरा" - यहाँ "नीचा, अर्थात छोटा"<br>कोटि = संस्कृत में "सिरा, चोटी, श्रेणी" - यहाँ "श्रेणी, स्तर" (शब्द पुराना, यह अर्थ नया) [care]|-|Prefer कोटि to जाति for "rank". Say which sense of कोटि is meant.|
|4.1|प्रायिकता|प्रायिकता = प्रायः (अधिकतर, संभवतः) से प्रायिक + ता - "किसी बात के होने की संभावना" (आधुनिक शब्द)|यादृच्छिक = यदृच्छा (संयोग, अपने-आप) + इक - "संयोग से होने वाला"<br>घटना = घट् (होना, घटित होना) + अना - "जो हुआ, जो घटा"||
|4.2|सप्रतिबंध प्रायिकता और बेज़ प्रमेय|प्रमेय = प्र + मा (नापना) + य - "जिसे सिद्ध करना है"<br>सप्रतिबंध = स (साथ) + प्रतिबंध (रोक, बंधन) - "किसी बंधन के साथ"|प्रायिकता = प्रायः (अधिकतर, संभवतः) से प्रायिक + ता - "किसी बात के होने की संभावना" (आधुनिक शब्द)|बेज़ is a person's name: no line. प्रायिकता was given in 4.1.|
|4.3|बंटन और प्रत्याशित मान|प्रत्याशित = प्रत्याशा (प्रति + आशा) + इत - "जिसकी आशा की गई" [care]<br>मान = मा (नापना) + अन - "नाप, नापी गई मात्रा" [care]<br>बंटन = वण्ट् / बण्ट् (बाँटना) + अन - "बाँटने की क्रिया" [care]|प्रत्याशा = प्रति (की ओर) + आशा (आस) - "आगे की आस"|Care on all three (see the verdict cells).|
|5.1|माध्य, प्रसरण, मानक विचलन|माध्य = मध्य (बीच) से - "बीच का"<br>प्रसरण = प्र (आगे) + सृ (चलना, फैलना) + अन - "फैलाव" (शब्द पुराना, यह अर्थ नया)<br>मानक = मान (नाप) + क - "जिससे दूसरों को नापा जाए" (शब्द पुराना, यह अर्थ नया) [care]<br>विचलन = वि (अलग) + चल् (चलना, हिलना) + अन - "अपने स्थान से हटना"|माध्यिका = मध्य (बीच) + इक + आ - "ठीक बीच में पड़ने वाला मान" (आधुनिक शब्द)|Four lines are too many for one box: the plan may keep माध्य and विचलन in the box and put the other two where the words first appear.|
|5.2|प्रसामान्य बंटन|प्रसामान्य = प्र (बहुत) + सामान्य (साधारण) - "सबसे साधारण रूप" (आधुनिक शब्द) [care]|बंटन = वण्ट् / बण्ट् (बाँटना) + अन - "बाँटने की क्रिया" [care]|Care: modern coinage; the reading of प्र- is one dictionary sense of the prefix.|
|5.3|सहसंबंध और समाश्रयण|सहसंबंध = सह (साथ) + संबंध (सम् + बन्ध्, बाँधना) - "साथ-साथ चलने का नाता" (आधुनिक शब्द)<br>समाश्रयण = सम् + आ + श्रि (सहारा लेना) + अन - "एक का दूसरे पर टिकना" (शब्द पुराना, यह अर्थ नया) [care]|गुणांक = गुण (गुणा करने वाला) + अंक (संख्या) - "साथ में गुणा होने वाली संख्या" (आधुनिक शब्द)<br>त्रुटि = त्रुट् (टूटना) + इ - "टूट, छोटी-सी चूक" (शब्द पुराना, यह अर्थ नया) [care]|Care on समाश्रयण and on त्रुटि.|
|5.4|प्रतिदर्श और A/B जाँच|प्रतिदर्श = प्रति + दर्श (दृश्, देखना) - "देखने के लिए लिया गया छोटा भाग" (शब्द पुराना, यह अर्थ नया) [care]|परीक्षण = परि (चारों ओर) + ईक्ष् (देखना) + अन - "हर ओर से देखकर परखना"<br>समष्टि = सम् (साथ) + अश् (पहुँचना, व्यापना) + ति - "पूरा समूह"<br>प्रतिचयन = प्रति + चयन (चि, चुनना) - "कुछ को चुनकर लेना" (आधुनिक शब्द) [care]|Nothing for जाँच (Hindi word); परीक्षण has a line if the site uses it.|
|6.1|सॉफ़्टमैक्स|(no line)|तापमान = ताप (तप्, तपना) + मान (नाप) - "कोई वस्तु कितनी तपी है, इसकी नाप" (आधुनिक शब्द)|No line for the name (English). The lesson has a temperature slider: तापमान can carry a line.|
|6.2|एन्ट्रॉपी|(no line)|अनिश्चितता = अ (नहीं) + निश्चित (पक्का) + ता - "पक्का न होना"<br>सूचना = सूच् (संकेत करना, बताना) + अना - "बताई गई बात"|No line for the name (English loan). अनिश्चितता or सूचना can carry a line if the lesson wants one.|
|6.3|हानि फलन|हानि = हा (छोड़ना) + नि - "जो छूट गया, घाटा"<br>फलन = फल् (फल देना) + अन - "जो नियम से एक फल (परिणाम) दे" (शब्द पुराना, यह अर्थ नया) [care]|-||
|7.1|कंप्यूटर में संख्याएँ|संख्या = सम् (साथ, पूरा) + ख्या (बताना) - "गिनकर बताई गई मात्रा"|अंक = अङ्क् (चिह्न लगाना) से - "चिह्न, गिनती का चिह्न"<br>द्विआधारी = द्वि (दो) + आधार (सहारा) + ई - "दो के आधार वाली गिनती" (आधुनिक शब्द)|कंप्यूटर is English.|
|7.2|क्वांटीकरण|(no line)|-|No line by default (hybrid: English stem + Sanskrit ending -ईकरण). An honest optional line is in the table.|
|7.3|स्मृति की गणना|स्मृति = स्मृ (स्मरण करना, मन में रखना) + ति - "जो मन में रखा गया"<br>गणना = गण् (गिनना) + अना - "गिनती"|-||
|8.1|अवधान|अवधान = अव + धा (रखना) + अन - "मन को एक स्थान पर रखना, ध्यान"|-|The strongest case in the whole list.|
|8.2|सीखता हुआ छोटा नेटवर्क|(no line)|भार = भृ (उठाना, ढोना) + अ - "बोझ"<br>हानि = हा (छोड़ना) + नि - "जो छूट गया, घाटा"|No line: the title has no term from the list (नेटवर्क is English; सीखता, छोटा are everyday Hindi words, not checked).|
|1.6|संख्या e और प्राकृतिक लघुगणक|संख्या = सम् (साथ, पूरा) + ख्या (बताना) - "गिनकर बताई गई मात्रा"|लघुगणक = लघु (छोटा, हल्का) + गणक (गिनने वाला) - "गणना को छोटा करने वाला" (आधुनिक शब्द) [care]|Lesson added by the plan; both lines are rows of the checked table.|
|8.3|छोटा मॉडल, छोटी स्मृति|संगम = सम् (साथ) + गम् (जाना) - "साथ आकर मिलना"|स्मृति = स्मृ (स्मरण करना, मन में रखना) + ति - "जो मन में रखा गया"|Lesson added by the plan; it closes part 8, so it carries the part's own word.|
