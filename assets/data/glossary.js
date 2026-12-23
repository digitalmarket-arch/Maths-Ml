// The words, symbols and formulas that the built pages use.
// Copied from plan/glossary.md (parts B, D and E); tests/glossary.test.js compares the two.
// The pop-ups in the lessons and the page "शब्दावली और प्रतीक" both read this file.

// key: the id used in <span data-term="key">     heard: the English word in Devanagari
// gloss: the plain meaning                        note: the Sanskrit note, where part B has one
// first: the lesson that introduces the word
export const TERMS = [
  {
    key: 'function', hindi: 'फलन', english: 'function', heard: 'फ़ंक्शन', first: '1.1',
    gloss: 'हर इनपुट पर एक उत्तर देने वाला नियम',
    note: 'फलन = फल् (फल देना) + अन - "जो नियम से एक फल (परिणाम) दे" (शब्द पुराना, यह अर्थ नया)',
  },
  {
    key: 'input', hindi: 'इनपुट', english: 'input', heard: '', first: '1.1',
    gloss: 'जो संख्या भीतर डालते हैं',
  },
  {
    key: 'output', hindi: 'आउटपुट', english: 'output', heard: '', first: '1.1',
    gloss: 'जो संख्या बाहर निकलती है',
  },
  {
    key: 'value', hindi: 'मान', english: 'value', heard: 'वैल्यू', first: '5.1',
    gloss: 'किसी चर या फलन की संख्या',
    note: 'मान = मा (नापना) + अन - "नाप; नापी गई मात्रा"',
  },
  {
    key: 'variable', hindi: 'चर', english: 'variable', heard: 'वेरिएबल', first: '1.3',
    gloss: 'बदल सकने वाली संख्या का नाम',
    note: 'चर = चर् (चलना) + अ - "चलने वाला; जो स्थिर न रहे" (शब्द पुराना, यह अर्थ नया)',
  },
  {
    key: 'model', hindi: 'मॉडल', english: 'model', heard: '', first: '1.1',
    gloss: 'संख्याओं से बना नियम जो उत्तर देता है',
  },
  {
    key: 'experiment', hindi: 'प्रयोग', english: 'experiment', heard: 'एक्सपेरिमेंट', first: '2.1',
    gloss: 'स्वयं बदलकर देखने की क्रिया',
    note: 'प्रयोग = प्र + युज् (जोड़ना, काम में लगाना) - "काम में लाकर देखना"',
  },
  {
    key: 'graph', hindi: 'ग्राफ़', english: 'graph', heard: '', first: '1.1',
    gloss: 'फलन का चित्र: रेखा या वक्र',
  },
  {
    key: 'point', hindi: 'बिंदु', english: 'point', heard: 'पॉइंट', first: '1.1',
    gloss: 'ग्राफ़ पर एक तय जगह',
    note: 'बिंदु = संस्कृत में "बूँद, छोटा चिह्न" - "बूँद जितना छोटा स्थान"',
  },
  {
    key: 'slope', hindi: 'ढाल', english: 'slope', heard: 'स्लोप', first: '1.2',
    gloss: '1 आगे बढ़ने पर कितना ऊपर',
  },
  {
    key: 'rise', hindi: 'ऊपर की दूरी', english: 'rise', heard: 'राइज़', first: '1.2',
    gloss: 'दो बिंदुओं के बीच y का परिवर्तन',
  },
  {
    key: 'run', hindi: 'आगे की दूरी', english: 'run', heard: 'रन', first: '1.2',
    gloss: 'दो बिंदुओं के बीच x का परिवर्तन',
  },
  {
    key: 'difference', hindi: 'अंतर', english: 'difference', heard: '', first: '1.2',
    gloss: 'एक मान में से दूसरा घटाने पर बचा',
  },
  {
    key: 'parameter', hindi: 'प्राचल', english: 'parameter', heard: 'पैरामीटर', first: '1.2',
    gloss: 'मॉडल की सीखी जाने वाली संख्या',
  },
  {
    key: 'error', hindi: 'त्रुटि', english: 'error', heard: 'एरर', first: '1.2',
    gloss: 'पूर्वानुमान और सही मान का अंतर',
    note: 'त्रुटि = त्रुट् (टूटना) + इ - "टूट; छोटी-सी चूक" (शब्द पुराना, यह अर्थ नया)',
  },
  {
    key: 'weight', hindi: 'भार', english: 'weight', heard: 'वेट', first: '1.2',
    gloss: 'इनपुट को कितना महत्व, यह संख्या',
    note: 'भार = भृ (उठाना, ढोना) + अ - "बोझ"',
  },
  {
    key: 'neuron', hindi: 'न्यूरॉन', english: 'neuron', heard: '', first: '1.5',
    gloss: 'गुणा-जोड़ करने वाली छोटी इकाई',
  },
  {
    key: 'rate', hindi: 'दर', english: 'rate', heard: 'रेट', first: '3.3',
    gloss: 'हर इकाई पर कितना',
  },
  {
    key: 'calculus', hindi: 'कलन', english: 'calculus', heard: 'कैलकुलस', first: '2.1',
    gloss: 'परिवर्तन को नापने का गणित',
    note: 'कलन = कल् (गिनना) + अन - "गिनने की क्रिया" (शब्द पुराना, यह अर्थ नया)',
  },
  {
    key: 'derivative', hindi: 'अवकलज', english: 'derivative', heard: 'डेरिवेटिव', first: '2.1',
    gloss: 'उस बिंदु पर वक्र की ढाल',
    note: 'अवकलज = अवकल (अव + कल्, गिनना) + ज (से जन्मा) - "अवकलन से मिला फलन" (आधुनिक शब्द)',
  },
  {
    key: 'curve', hindi: 'वक्र', english: 'curve', heard: 'कर्व', first: '2.1',
    gloss: 'मुड़ी हुई रेखा',
  },
  {
    key: 'tangent', hindi: 'स्पर्श रेखा', english: 'tangent', heard: 'टैन्जेंट', first: '2.1',
    gloss: 'वक्र को एक बिंदु पर छूती रेखा',
    note: 'स्पर्श रेखा = स्पर्श (स्पृश्, छूना) + रेखा (लकीर) - "छूकर निकलती रेखा"',
  },
  {
    key: 'secant', hindi: 'छेदक रेखा', english: 'secant', heard: 'सीकेंट', first: '2.1',
    gloss: 'वक्र को दो बिंदुओं पर काटती रेखा',
  },
  {
    key: 'limit', hindi: 'सीमा', english: 'limit', heard: 'लिमिट', first: '2.1',
    gloss: 'वह मान जिसके पास उत्तर पहुँचता जाए',
    note: 'सीमा = संस्कृत में "मेड़, छोर" - "जहाँ तक जाया जा सके"',
  },
  {
    key: 'instant', hindi: 'क्षण', english: 'instant', heard: '', first: '2.1',
    gloss: 'समय का एक अकेला बिंदु',
  },
  {
    key: 'speed', hindi: 'चाल', english: 'speed', heard: 'स्पीड', first: '2.1',
    gloss: 'कितनी तेज़, दिशा देखे बिना',
  },
  {
    key: 'distance', hindi: 'दूरी', english: 'distance', heard: '', first: '2.1',
    gloss: 'दो जगहों के बीच की नाप',
  },
  {
    key: 'change', hindi: 'परिवर्तन', english: 'change', heard: '', first: '2.1',
    gloss: 'कोई मान कितना बदला',
  },
  {
    key: 'differentiation', hindi: 'अवकलन', english: 'differentiation', heard: '', first: '2.1',
    gloss: 'अवकलज निकालने की क्रिया',
    note: 'अवकलन = अव (नीचे, अलग) + कलन (कल्, गिनना) - "अवकलज निकालने की क्रिया" (आधुनिक शब्द)',
  },
  {
    key: 'walk-step', hindi: 'कदम', english: 'step', heard: 'स्टेप', first: '2.5',
    gloss: 'प्राचल का एक बार थोड़ा खिसकना',
  },
  {
    key: 'network', hindi: 'नेटवर्क; न्यूरल नेटवर्क', english: 'network', heard: '', first: '2.6',
    gloss: 'परतों में जुड़े न्यूरॉनों का जाल',
  },
  {
    key: 'layer', hindi: 'परत', english: 'layer', heard: 'लेयर', first: '2.3',
    gloss: 'एक साथ गणना करते न्यूरॉनों का समूह',
  },
  {
    key: 'bias', hindi: 'बायस', english: 'bias', heard: '', first: '1.2',
    gloss: 'अंत में जोड़ी जाने वाली संख्या b',
  },
  {
    key: 'loss', hindi: 'हानि', english: 'loss', heard: 'लॉस', first: '1.4',
    gloss: 'उत्तर कितना बुरा, इसकी एक संख्या',
    note: 'हानि = हा (छोड़ना) + नि - "जो छूट गया; घाटा"',
  },
  {
    key: 'vector', hindi: 'सदिश', english: 'vector', heard: 'वेक्टर', first: '3.1',
    gloss: 'संख्याओं की क्रम वाली सूची; चित्र में तीर',
    note: 'सदिश = स (साथ) + दिश् (दिशा) - "जिसकी दिशा हो" (आधुनिक शब्द)',
  },
  {
    key: 'probability', hindi: 'प्रायिकता', english: 'probability', heard: 'प्रॉबेबिलिटी', first: '2.7',
    gloss: 'कोई बात होने की संभावना, 0 से 1',
    note: 'प्रायिकता = प्रायः (अधिकतर, संभवतः) से प्रायिक + ता - "किसी बात के होने की संभावना" (आधुनिक शब्द)',
  },
  {
    key: 'softmax', hindi: 'सॉफ़्टमैक्स', english: 'softmax', heard: '', first: '6.1',
    gloss: 'स्कोरों को प्रायिकताओं में बदलने का नियम',
  },
  {
    key: 'score', hindi: 'स्कोर', english: 'score', heard: '', first: '1.1',
    gloss: 'सॉफ़्टमैक्स से पहले की कच्ची संख्या',
  },
  {
    key: 'token', hindi: 'टोकन', english: 'token', heard: '', first: '3.1',
    gloss: 'शब्द या शब्द का टुकड़ा',
  },
  {
    key: 'memory', hindi: 'स्मृति', english: 'memory', heard: 'मेमोरी', first: '7.3',
    gloss: 'जहाँ कंप्यूटर चलते समय संख्याएँ रखता है',
    note: 'स्मृति = स्मृ (स्मरण करना, मन में रखना) + ति - "जो मन में रखा गया"',
  },
  {
    key: 'attention', hindi: 'अवधान', english: 'attention', heard: 'अटेंशन', first: '8.1',
    gloss: 'किस शब्द पर कितना ध्यान देना है',
    note: 'अवधान = अव + धा (रखना) + अन - "मन को एक स्थान पर रखना; ध्यान"',
  },
  {
    key: 'lead', hindi: 'लीड', english: 'lead', heard: '', first: 'home',
    gloss: 'संभावित ग्राहक, जिसने संपर्क किया',
  },
];

// tex: the symbol as KaTeX draws it (or plain: ordinary text)     say: how to read it aloud
export const SYMBOLS = [
  { tex: '=', say: 'बराबर', meaning: 'दोनों ओर का मान एक ही है', first: '1.1' },
  { tex: '+', say: 'धन', meaning: 'जोड़िए', first: '1.1' },
  { tex: '-', say: 'ऋण', meaning: 'घटाइए; संख्या के आगे: शून्य से छोटा', first: '1.1' },
  { tex: '\\times', say: 'गुणा', meaning: 'गुणा कीजिए', first: '1.1' },
  { tex: '\\div \\quad \\dfrac{a}{b}', say: 'भाग; ए बटा बी', meaning: 'भाग दीजिए; ऊपर वाले को नीचे वाले से', first: '1.1' },
  { tex: '(\\;)', say: 'कोष्ठक में … कोष्ठक बंद', meaning: 'पहले भीतर का काम कीजिए', first: '1.1' },
  { tex: 'x,\\ y', say: 'एक्स, वाई', meaning: 'इनपुट और आउटपुट', first: '1.1' },
  { tex: 'f(x)', say: 'एफ़ एक्स', meaning: 'x डालने पर फलन f का उत्तर', first: '1.1' },
  { tex: 'f(x+h)', say: 'एक्स धन एच पर एफ़', meaning: 'x + h डालने पर फलन f का उत्तर (कोष्ठक में एक से अधिक अक्षर हों, तो भीतर की बात पहले बोलिए)', first: '2.1' },
  { tex: 'x^2', say: 'एक्स का वर्ग', meaning: 'x गुणा x', first: '1.1' },
  { plain: '₹', say: 'रुपये (₹500: पाँच सौ रुपये)', meaning: 'भारत की मुद्रा', first: '1.1' },
  { tex: 'w,\\ b', say: 'डब्ल्यू, बी', meaning: 'भार (रेखा की ढाल) और बायस', first: '1.2' },
  { tex: '\\Delta', say: 'डेल्टा', meaning: 'परिवर्तन: Δx बताता है कि x कितना बदला', first: '2.1' },
  { tex: 'h \\to 0', say: 'एच शून्य की ओर जाता है', meaning: 'h को शून्य के पास, और पास लाइए', first: '2.1' },
  { tex: 'f\'(x)', say: 'एफ़ डैश एक्स', meaning: 'x पर f का अवकलज: वहाँ की ढाल', first: '2.1' },
  { tex: '\\dfrac{dy}{dx}', say: 'डी वाई बाई डी एक्स', meaning: 'x के सापेक्ष y का अवकलज', first: '2.1' },
  { tex: '\\approx', say: 'लगभग बराबर', meaning: 'मान पास-पास हैं, ठीक एक नहीं', first: '2.1' },
];

// Whole formulas and how to read them aloud.
export const FORMULAS = [
  {
    tex: 'y = wx + b', first: '1.2',
    say: 'वाई बराबर डब्ल्यू एक्स धन बी',
    meaning: 'x को w से गुणा कीजिए, फिर b जोड़िए। जो मिला, वह y है।',
  },
  {
    tex: '\\hi{ढाल} = \\dfrac{y_2 - y_1}{x_2 - x_1}', first: '1.2',
    say: 'ढाल बराबर: ऊपर वाई दो ऋण वाई एक, नीचे एक्स दो ऋण एक्स एक',
    meaning: 'ऊपर की दूरी को आगे की दूरी से भाग दीजिए। x के 1 बढ़ने पर y इतना बदलता है।',
  },
  {
    tex: 'f\'(x) = \\lim_{h \\to 0} \\dfrac{f(x+h) - f(x)}{h}', first: '2.1',
    say: 'एफ़ डैश एक्स बराबर सीमा, जब एच शून्य की ओर जाता है: ऊपर, एक्स धन एच पर एफ़, ऋण एफ़ एक्स; नीचे एच',
    meaning: 'x से h आगे जाइए। फलन का परिवर्तन h से भाग दीजिए। h को शून्य के पास लाते जाइए। भागफल जिस संख्या पर टिकता है, वही x पर ढाल है।',
  },
];

// The term with this key.
export function termByKey(key) {
  return TERMS.find((term) => term.key === key);
}
