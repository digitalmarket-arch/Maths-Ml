// The words, symbols and formulas that the built pages use.
// Copied from plan/glossary.md (parts B, D and E); tests/glossary.test.js compares the two.
// The pop-ups in the lessons and the page "शब्दावली और प्रतीक" both read this file.
// Meanings and notes are pairs: hi for readers of Hindi, en for readers of English.

// key: the id used in <span data-term="key">     heard: the English word in Devanagari
// gloss: the plain meaning                        note: the Sanskrit note, where part B has one
// first: the lesson that introduces the word
export const TERMS = [
  {
    key: 'function', hindi: 'फलन', english: 'function', heard: 'फ़ंक्शन', first: '1.1',
    gloss: { hi: 'हर इनपुट पर एक उत्तर देने वाला नियम', en: 'a rule that gives one answer for every input' },
    note: {
      hi: 'फलन = फल् (फल देना) + अन - "जो नियम से एक फल (परिणाम) दे" (शब्द पुराना, यह अर्थ नया)',
      en: 'फलन (phalan) = फल् (to bear fruit) + अन - "that which gives one fruit, a result, by rule" (an old word with a new meaning)',
    },
  },
  {
    key: 'input', hindi: 'इनपुट', english: 'input', heard: '', first: '1.1',
    gloss: { hi: 'जो संख्या भीतर डालते हैं', en: 'the number you put in' },
  },
  {
    key: 'output', hindi: 'आउटपुट', english: 'output', heard: '', first: '1.1',
    gloss: { hi: 'जो संख्या बाहर निकलती है', en: 'the number that comes out' },
  },
  {
    key: 'value', hindi: 'मान', english: 'value', heard: 'वैल्यू', first: '5.1',
    gloss: { hi: 'किसी चर या फलन की संख्या', en: 'the number that a variable or a function has' },
    note: {
      hi: 'मान = मा (नापना) + अन - "नाप; नापी गई मात्रा"',
      en: 'मान (maan) = मा (to measure) + अन - "a measure, a measured amount"',
    },
  },
  {
    key: 'variable', hindi: 'चर', english: 'variable', heard: 'वेरिएबल', first: '1.3',
    gloss: { hi: 'बदल सकने वाली संख्या का नाम', en: 'the name of a number that can change' },
    note: {
      hi: 'चर = चर् (चलना) + अ - "चलने वाला; जो स्थिर न रहे" (शब्द पुराना, यह अर्थ नया)',
      en: 'चर (char) = चर् (to move) + अ - "that which moves and does not stay fixed" (an old word with a new meaning)',
    },
  },
  {
    key: 'model', hindi: 'मॉडल', english: 'model', heard: '', first: '1.1',
    gloss: { hi: 'संख्याओं से बना नियम जो उत्तर देता है', en: 'a rule made of numbers that gives answers' },
  },
  {
    key: 'experiment', hindi: 'प्रयोग', english: 'experiment', heard: 'एक्सपेरिमेंट', first: '2.1',
    gloss: { hi: 'स्वयं बदलकर देखने की क्रिया', en: 'changing something yourself and watching' },
    note: {
      hi: 'प्रयोग = प्र + युज् (जोड़ना, काम में लगाना) - "काम में लाकर देखना"',
      en: 'प्रयोग (prayog) = प्र + युज् (to join, to put to use) - "seeing by putting to use"',
    },
  },
  {
    key: 'graph', hindi: 'ग्राफ़', english: 'graph', heard: '', first: '1.1',
    gloss: { hi: 'फलन का चित्र: रेखा या वक्र', en: 'the picture of a function: a line or a curve' },
  },
  {
    key: 'point', hindi: 'बिंदु', english: 'point', heard: 'पॉइंट', first: '1.1',
    gloss: { hi: 'ग्राफ़ पर एक तय जगह', en: 'one fixed place on a graph' },
    note: {
      hi: 'बिंदु = संस्कृत में "बूँद, छोटा चिह्न" - "बूँद जितना छोटा स्थान"',
      en: 'बिंदु (bindu) = in Sanskrit "a drop, a small mark" - "a place as small as a drop"',
    },
  },
  {
    key: 'slope', hindi: 'ढाल', english: 'slope', heard: 'स्लोप', first: '1.2',
    gloss: { hi: '1 आगे बढ़ने पर कितना ऊपर', en: 'how far up for 1 step along' },
  },
  {
    key: 'rise', hindi: 'ऊपर की दूरी', english: 'rise', heard: 'राइज़', first: '1.2',
    gloss: { hi: 'दो बिंदुओं के बीच y का परिवर्तन', en: 'the change in y between two points' },
  },
  {
    key: 'run', hindi: 'आगे की दूरी', english: 'run', heard: 'रन', first: '1.2',
    gloss: { hi: 'दो बिंदुओं के बीच x का परिवर्तन', en: 'the change in x between two points' },
  },
  {
    key: 'difference', hindi: 'अंतर', english: 'difference', heard: '', first: '1.2',
    gloss: { hi: 'एक मान में से दूसरा घटाने पर बचा', en: 'what is left when one value is taken from another' },
  },
  {
    key: 'parameter', hindi: 'प्राचल', english: 'parameter', heard: 'पैरामीटर', first: '1.2',
    gloss: { hi: 'मॉडल की सीखी जाने वाली संख्या', en: 'a number that the model learns' },
  },
  {
    key: 'error', hindi: 'त्रुटि', english: 'error', heard: 'एरर', first: '1.2',
    gloss: { hi: 'पूर्वानुमान और सही मान का अंतर', en: 'the difference between the prediction and the true value' },
    note: {
      hi: 'त्रुटि = त्रुट् (टूटना) + इ - "टूट; छोटी-सी चूक" (शब्द पुराना, यह अर्थ नया)',
      en: 'त्रुटि (truti) = त्रुट् (to break) + इ - "a break, a small slip" (an old word with a new meaning)',
    },
  },
  {
    key: 'weight', hindi: 'भार', english: 'weight', heard: 'वेट', first: '1.2',
    gloss: { hi: 'इनपुट को कितना महत्व, यह संख्या', en: 'a number that says how much an input counts' },
    note: {
      hi: 'भार = भृ (उठाना, ढोना) + अ - "बोझ"',
      en: 'भार (bhaar) = भृ (to lift, to carry) + अ - "a load"',
    },
  },
  {
    key: 'neuron', hindi: 'न्यूरॉन', english: 'neuron', heard: '', first: '1.5',
    gloss: { hi: 'गुणा-जोड़ करने वाली छोटी इकाई', en: 'a small unit that multiplies and adds' },
  },
  {
    key: 'rate', hindi: 'दर', english: 'rate', heard: 'रेट', first: '3.3',
    gloss: { hi: 'हर इकाई पर कितना', en: 'how much for each unit' },
  },
  {
    key: 'calculus', hindi: 'कलन', english: 'calculus', heard: 'कैलकुलस', first: '2.1',
    gloss: { hi: 'परिवर्तन को नापने का गणित', en: 'the maths of measuring change' },
    note: {
      hi: 'कलन = कल् (गिनना) + अन - "गिनने की क्रिया" (शब्द पुराना, यह अर्थ नया)',
      en: 'कलन (kalan) = कल् (to count) + अन - "the act of counting" (an old word with a new meaning)',
    },
  },
  {
    key: 'derivative', hindi: 'अवकलज', english: 'derivative', heard: 'डेरिवेटिव', first: '2.1',
    gloss: { hi: 'उस बिंदु पर वक्र की ढाल', en: 'the slope of the curve at that point' },
    note: {
      hi: 'अवकलज = अवकल (अव + कल्, गिनना) + ज (से जन्मा) - "अवकलन से मिला फलन" (आधुनिक शब्द)',
      en: 'अवकलज (avakalaj) = अवकल (अव + कल्, to count) + ज (born from) - "the function that comes from avakalan", the act of finding slopes (a modern word)',
    },
  },
  {
    key: 'curve', hindi: 'वक्र', english: 'curve', heard: 'कर्व', first: '2.1',
    gloss: { hi: 'मुड़ी हुई रेखा', en: 'a line that bends' },
  },
  {
    key: 'tangent', hindi: 'स्पर्श रेखा', english: 'tangent', heard: 'टैन्जेंट', first: '2.1',
    gloss: { hi: 'वक्र को एक बिंदु पर छूती रेखा', en: 'the line that touches the curve at one point' },
    note: {
      hi: 'स्पर्श रेखा = स्पर्श (स्पृश्, छूना) + रेखा (लकीर) - "छूकर निकलती रेखा"',
      en: 'स्पर्श रेखा (sparsh rekha) = स्पर्श (स्पृश्, to touch) + रेखा (line) - "the line that passes by touching"',
    },
  },
  {
    key: 'secant', hindi: 'छेदक रेखा', english: 'secant', heard: 'सीकेंट', first: '2.1',
    gloss: { hi: 'वक्र को दो बिंदुओं पर काटती रेखा', en: 'the line that cuts the curve at two points' },
  },
  {
    key: 'limit', hindi: 'सीमा', english: 'limit', heard: 'लिमिट', first: '2.1',
    gloss: { hi: 'वह मान जिसके पास उत्तर पहुँचता जाए', en: 'the value that the answer comes closer and closer to' },
    note: {
      hi: 'सीमा = संस्कृत में "मेड़, छोर" - "जहाँ तक जाया जा सके"',
      en: 'सीमा (seema) = in Sanskrit "a boundary, an edge" - "as far as one can go"',
    },
  },
  {
    key: 'instant', hindi: 'क्षण', english: 'instant', heard: '', first: '2.1',
    gloss: { hi: 'समय का एक अकेला बिंदु', en: 'one single point of time' },
  },
  {
    key: 'speed', hindi: 'चाल', english: 'speed', heard: 'स्पीड', first: '2.1',
    gloss: { hi: 'कितनी तेज़, दिशा देखे बिना', en: 'how fast, without looking at the direction' },
  },
  {
    key: 'distance', hindi: 'दूरी', english: 'distance', heard: '', first: '2.1',
    gloss: { hi: 'दो जगहों के बीच की नाप', en: 'the measure between two places' },
  },
  {
    key: 'change', hindi: 'परिवर्तन', english: 'change', heard: '', first: '2.1',
    gloss: { hi: 'कोई मान कितना बदला', en: 'how much a value has changed' },
  },
  {
    key: 'differentiation', hindi: 'अवकलन', english: 'differentiation', heard: '', first: '2.1',
    gloss: { hi: 'अवकलज निकालने की क्रिया', en: 'the act of finding the derivative' },
    note: {
      hi: 'अवकलन = अव (नीचे, अलग) + कलन (कल्, गिनना) - "अवकलज निकालने की क्रिया" (आधुनिक शब्द)',
      en: 'अवकलन (avakalan) = अव (down, apart) + कलन (कल्, to count) - "the act of finding the derivative" (a modern word)',
    },
  },
  {
    key: 'walk-step', hindi: 'कदम', english: 'step', heard: 'स्टेप', first: '2.5',
    gloss: { hi: 'प्राचल का एक बार थोड़ा खिसकना', en: 'moving a parameter a little, once' },
  },
  {
    key: 'network', hindi: 'नेटवर्क; न्यूरल नेटवर्क', english: 'network', heard: '', first: '2.6',
    gloss: { hi: 'परतों में जुड़े न्यूरॉनों का जाल', en: 'a web of neurons joined in layers' },
  },
  {
    key: 'layer', hindi: 'परत', english: 'layer', heard: 'लेयर', first: '2.3',
    gloss: { hi: 'एक साथ गणना करते न्यूरॉनों का समूह', en: 'a group of neurons that calculate together' },
  },
  {
    key: 'bias', hindi: 'बायस', english: 'bias', heard: '', first: '1.2',
    gloss: { hi: 'अंत में जोड़ी जाने वाली संख्या b', en: 'the number b that is added at the end' },
  },
  {
    key: 'loss', hindi: 'हानि', english: 'loss', heard: 'लॉस', first: '1.4',
    gloss: { hi: 'उत्तर कितना बुरा, इसकी एक संख्या', en: 'one number that says how bad the answer is' },
    note: {
      hi: 'हानि = हा (छोड़ना) + नि - "जो छूट गया; घाटा"',
      en: 'हानि (haani) = हा (to leave) + नि - "what was left out, a loss"',
    },
  },
  {
    key: 'vector', hindi: 'सदिश', english: 'vector', heard: 'वेक्टर', first: '3.1',
    gloss: { hi: 'संख्याओं की क्रम वाली सूची; चित्र में तीर', en: 'an ordered list of numbers, an arrow in a picture' },
    note: {
      hi: 'सदिश = स (साथ) + दिश् (दिशा) - "जिसकी दिशा हो" (आधुनिक शब्द)',
      en: 'सदिश (sadish) = स (with) + दिश् (direction) - "that which has a direction" (a modern word)',
    },
  },
  {
    key: 'probability', hindi: 'प्रायिकता', english: 'probability', heard: 'प्रॉबेबिलिटी', first: '2.7',
    gloss: { hi: 'कोई बात होने की संभावना, 0 से 1', en: 'how likely something is, from 0 to 1' },
    note: {
      hi: 'प्रायिकता = प्रायः (अधिकतर, संभवतः) से प्रायिक + ता - "किसी बात के होने की संभावना" (आधुनिक शब्द)',
      en: 'प्रायिकता (prayikata) = from प्रायः (mostly, probably) through प्रायिक + ता - "the chance of something happening" (a modern word)',
    },
  },
  {
    key: 'softmax', hindi: 'सॉफ़्टमैक्स', english: 'softmax', heard: '', first: '6.1',
    gloss: { hi: 'स्कोरों को प्रायिकताओं में बदलने का नियम', en: 'the rule that turns scores into probabilities' },
  },
  {
    key: 'score', hindi: 'स्कोर', english: 'score', heard: '', first: '1.1',
    gloss: { hi: 'सॉफ़्टमैक्स से पहले की कच्ची संख्या', en: 'the raw number before softmax' },
  },
  {
    key: 'token', hindi: 'टोकन', english: 'token', heard: '', first: '3.1',
    gloss: { hi: 'शब्द या शब्द का टुकड़ा', en: 'a word or a piece of a word' },
  },
  {
    key: 'memory', hindi: 'स्मृति', english: 'memory', heard: 'मेमोरी', first: '7.3',
    gloss: { hi: 'जहाँ कंप्यूटर चलते समय संख्याएँ रखता है', en: 'where a computer keeps numbers while it runs' },
    note: {
      hi: 'स्मृति = स्मृ (स्मरण करना, मन में रखना) + ति - "जो मन में रखा गया"',
      en: 'स्मृति (smriti) = स्मृ (to remember, to keep in mind) + ति - "what is kept in the mind"',
    },
  },
  {
    key: 'attention', hindi: 'अवधान', english: 'attention', heard: 'अटेंशन', first: '8.1',
    gloss: { hi: 'किस शब्द पर कितना ध्यान देना है', en: 'how much each word should be looked at' },
    note: {
      hi: 'अवधान = अव + धा (रखना) + अन - "मन को एक स्थान पर रखना; ध्यान"',
      en: 'अवधान (avadhan) = अव + धा (to place) + अन - "placing the mind in one spot, attention"',
    },
  },
  {
    key: 'lead', hindi: 'लीड', english: 'lead', heard: '', first: 'home',
    gloss: { hi: 'संभावित ग्राहक, जिसने संपर्क किया', en: 'a possible customer who got in touch' },
  },
];

// tex: the symbol as KaTeX draws it (or plain: ordinary text)     say: how to read it aloud
export const SYMBOLS = [
  { tex: '=', say: { hi: 'बराबर', en: 'equals' }, meaning: { hi: 'दोनों ओर का मान एक ही है', en: 'both sides have the same value' }, first: '1.1' },
  { tex: '+', say: { hi: 'धन', en: 'plus' }, meaning: { hi: 'जोड़िए', en: 'add' }, first: '1.1' },
  { tex: '-', say: { hi: 'ऋण', en: 'minus' }, meaning: { hi: 'घटाइए; संख्या के आगे: शून्य से छोटा', en: 'subtract. In front of a number: less than zero' }, first: '1.1' },
  { tex: '\\times', say: { hi: 'गुणा', en: 'times' }, meaning: { hi: 'गुणा कीजिए', en: 'multiply' }, first: '1.1' },
  { tex: '\\div \\quad \\dfrac{a}{b}', say: { hi: 'भाग; ए बटा बी', en: 'divided by, a over b' }, meaning: { hi: 'भाग दीजिए; ऊपर वाले को नीचे वाले से', en: 'divide the upper number by the lower one' }, first: '1.1' },
  { tex: '(\\;)', say: { hi: 'कोष्ठक में … कोष्ठक बंद', en: 'in brackets … brackets closed' }, meaning: { hi: 'पहले भीतर का काम कीजिए', en: 'do the part inside first' }, first: '1.1' },
  { tex: 'x,\\ y', say: { hi: 'एक्स, वाई', en: 'x, y' }, meaning: { hi: 'इनपुट और आउटपुट', en: 'the input and the output' }, first: '1.1' },
  { tex: 'f(x)', say: { hi: 'एफ़ एक्स', en: 'f of x' }, meaning: { hi: 'x डालने पर फलन f का उत्तर', en: 'the answer of the function f when you put in x' }, first: '1.1' },
  { tex: 'f(x+h)', say: { hi: 'एक्स धन एच पर एफ़', en: 'f of x plus h' }, meaning: { hi: 'x + h डालने पर फलन f का उत्तर (कोष्ठक में एक से अधिक अक्षर हों, तो भीतर की बात पहले बोलिए)', en: 'the answer of the function f when you put in x + h' }, first: '2.1' },
  { tex: 'x^2', say: { hi: 'एक्स का वर्ग', en: 'x squared' }, meaning: { hi: 'x गुणा x', en: 'x times x' }, first: '1.1' },
  { plain: '₹', say: { hi: 'रुपये (₹500: पाँच सौ रुपये)', en: 'rupees (₹500: five hundred rupees)' }, meaning: { hi: 'भारत की मुद्रा', en: 'the money of India' }, first: '1.1' },
  { tex: 'w,\\ b', say: { hi: 'डब्ल्यू, बी', en: 'w, b' }, meaning: { hi: 'भार (रेखा की ढाल) और बायस', en: 'the weight (slope of the line) and the bias' }, first: '1.2' },
  { tex: '\\Delta', say: { hi: 'डेल्टा', en: 'delta' }, meaning: { hi: 'परिवर्तन: Δx बताता है कि x कितना बदला', en: 'change: Δx tells how much x changed' }, first: '2.1' },
  { tex: 'h \\to 0', say: { hi: 'एच शून्य की ओर जाता है', en: 'h goes to zero' }, meaning: { hi: 'h को शून्य के पास, और पास लाइए', en: 'bring h closer and closer to zero' }, first: '2.1' },
  { tex: 'f\'(x)', say: { hi: 'एफ़ डैश एक्स', en: 'f dash of x' }, meaning: { hi: 'x पर f का अवकलज: वहाँ की ढाल', en: 'the derivative of f at x: the slope there' }, first: '2.1' },
  { tex: '\\dfrac{dy}{dx}', say: { hi: 'डी वाई बाई डी एक्स', en: 'd y by d x' }, meaning: { hi: 'x के सापेक्ष y का अवकलज', en: 'the derivative of y with respect to x' }, first: '2.1' },
  { tex: '\\approx', say: { hi: 'लगभग बराबर', en: 'about equal to' }, meaning: { hi: 'मान पास-पास हैं, ठीक एक नहीं', en: 'the values are close, not exactly equal' }, first: '2.1' },
];

// Whole formulas and how to read them aloud.
export const FORMULAS = [
  {
    tex: 'y = wx + b', first: '1.2',
    say: {
      hi: 'वाई बराबर डब्ल्यू एक्स धन बी',
      en: 'y equals w x plus b',
    },
    meaning: {
      hi: 'x को w से गुणा कीजिए, फिर b जोड़िए। जो मिला, वह y है।',
      en: 'Multiply x by w, then add b. The result is y.',
    },
  },
  {
    tex: { hi: '\\hi{ढाल} = \\dfrac{y_2 - y_1}{x_2 - x_1}', en: '\\text{slope} = \\dfrac{y_2 - y_1}{x_2 - x_1}' }, first: '1.2',
    say: {
      hi: 'ढाल बराबर: ऊपर वाई दो ऋण वाई एक, नीचे एक्स दो ऋण एक्स एक',
      en: 'slope equals y two minus y one, divided by x two minus x one',
    },
    meaning: {
      hi: 'ऊपर की दूरी को आगे की दूरी से भाग दीजिए। x के 1 बढ़ने पर y इतना बदलता है।',
      en: 'Divide the rise by the run. When x grows by 1, y changes by this much.',
    },
  },
  {
    tex: 'f\'(x) = \\lim_{h \\to 0} \\dfrac{f(x+h) - f(x)}{h}', first: '2.1',
    say: {
      hi: 'एफ़ डैश एक्स बराबर सीमा, जब एच शून्य की ओर जाता है: ऊपर, एक्स धन एच पर एफ़, ऋण एफ़ एक्स; नीचे एच',
      en: 'f dash of x equals the limit, as h goes to zero, of f of x plus h, minus f of x, all divided by h',
    },
    meaning: {
      hi: 'x से h आगे जाइए। फलन का परिवर्तन h से भाग दीजिए। h को शून्य के पास लाते जाइए। भागफल जिस संख्या पर टिकता है, वही x पर ढाल है।',
      en: 'Go h ahead of x. Divide the change of the function by h. Keep bringing h closer to zero. The number that the quotient settles near is the slope at x.',
    },
  },
];

// The term with this key.
export function termByKey(key) {
  return TERMS.find((term) => term.key === key);
}
