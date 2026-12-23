// The course: its 8 parts, its 36 lessons and its extra pages.
// The map, the header, the links between lessons and the tests all read this file.
//
// One lesson:
//   id, number     '2-1' in links and in saved progress, '2.1' on the page
//   folder         its folder inside lessons/
//   title, plain   the full title; the plain phrase before the colon
//   term, english, englishDev   the three names under the title (englishDev: the English word in Devanagari)
//   second         a second set of names, where a lesson has two terms
//   road           'main' (main road) or 'side' (side path); short: true = on the short road to the memory lessons
//   needs          ids of the lessons it builds on
//   minutes        honest time: doing the lesson, watching its two main videos
//   built          false = shown as "coming soon" and never linked

export const PARTS = [
  { number: 1, name: 'नींव' },
  { number: 2, name: 'कलन', note: 'कलन = कल् (गिनना) + अन - "गिनने की क्रिया" (शब्द पुराना, यह अर्थ नया)' },
  { number: 3, name: 'रैखिक बीजगणित' },
  { number: 4, name: 'प्रायिकता' },
  { number: 5, name: 'सांख्यिकी' },
  { number: 6, name: 'सूचना और हानि' },
  { number: 7, name: 'संख्या और स्मृति' },
  { number: 8, name: 'संगम' },
];

export const LESSONS = [
  // भाग 1
  {
    id: '1-1', number: '1.1', folder: '1-1-function', part: 1, stage: 2, built: false,
    title: 'संख्या डालिए, उत्तर निकलता है: फलन',
    plain: 'संख्या डालिए, उत्तर निकलता है',
    term: 'फलन', english: 'function', englishDev: 'फ़ंक्शन',
    road: 'main', short: true, needs: [], minutes: { doing: 25, watching: 18 },
  },
  {
    id: '1-2', number: '1.2', folder: '1-2-line-and-slope', part: 1, stage: 2, built: false,
    title: 'सीधी रेखा कितनी खड़ी है: ढाल',
    plain: 'सीधी रेखा कितनी खड़ी है',
    term: 'ढाल', english: 'slope', englishDev: 'स्लोप',
    road: 'main', short: false, needs: ['1-1'], minutes: { doing: 25, watching: 12 },
  },
  {
    id: '1-3', number: '1.3', folder: '1-3-exponents', part: 1, stage: 2, built: false,
    title: 'बार-बार दुगुना: घातांक',
    plain: 'बार-बार दुगुना',
    term: 'घातांक', english: 'exponent', englishDev: 'एक्सपोनेंट',
    road: 'main', short: true, needs: ['1-1'], minutes: { doing: 25, watching: 15 },
  },
  {
    id: '1-4', number: '1.4', folder: '1-4-logarithm', part: 1, stage: 2, built: false,
    title: 'कितनी बार दुगुना किया: लघुगणक',
    plain: 'कितनी बार दुगुना किया',
    term: 'लघुगणक', english: 'logarithm', englishDev: 'लॉगरिद्म',
    road: 'main', short: false, needs: ['1-3'], minutes: { doing: 30, watching: 13 },
  },
  {
    id: '1-5', number: '1.5', folder: '1-5-sum-sign', part: 1, stage: 2, built: false,
    title: 'सबको जोड़ने का छोटा चिह्न: Σ',
    plain: 'सबको जोड़ने का छोटा चिह्न',
    term: 'योग-चिह्न', english: 'sum sign', englishDev: 'समेशन (सिग्मा)',
    road: 'main', short: false, needs: ['1-2'], minutes: { doing: 30, watching: 10 },
  },
  {
    id: '1-6', number: '1.6', folder: '1-6-number-e', part: 1, stage: 2, built: false,
    title: 'लगातार बढ़त की संख्या: e',
    plain: 'लगातार बढ़त की संख्या',
    term: 'संख्या e', english: 'the number e', englishDev: 'ई',
    road: 'main', short: false, needs: ['1-3', '1-4'], minutes: { doing: 25, watching: 17 },
  },

  // भाग 2
  {
    id: '2-1', number: '2.1', folder: '2-1-derivative', part: 2, stage: 1, built: false,
    title: 'इसी क्षण की चाल: अवकलज',
    plain: 'इसी क्षण की चाल',
    term: 'अवकलज', english: 'derivative', englishDev: 'डेरिवेटिव',
    road: 'main', short: false, needs: ['1-1', '1-2'], minutes: { doing: 25, watching: 17 },
  },
  {
    id: '2-2', number: '2.2', folder: '2-2-derivative-rules', part: 2, stage: 4, built: false,
    title: 'ढाल निकालने के छोटे नियम',
    plain: 'ढाल निकालने के छोटे नियम',
    term: 'अवकलज के नियम', english: 'derivative rules', englishDev: 'डेरिवेटिव रूल्स',
    road: 'main', short: false, needs: ['2-1', '1-6'], minutes: { doing: 25, watching: 15 },
  },
  {
    id: '2-3', number: '2.3', folder: '2-3-chain-rule', part: 2, stage: 4, built: false,
    title: 'कड़ी से कड़ी: शृंखला नियम',
    plain: 'कड़ी से कड़ी',
    term: 'शृंखला नियम', english: 'chain rule', englishDev: 'चेन रूल',
    road: 'main', short: false, needs: ['2-1', '2-2'], minutes: { doing: 25, watching: 15 },
  },
  {
    id: '2-4', number: '2.4', folder: '2-4-gradient', part: 2, stage: 4, built: false,
    title: 'दो दिशाओं की ढाल: प्रवणता',
    plain: 'दो दिशाओं की ढाल',
    term: 'प्रवणता', english: 'gradient', englishDev: 'ग्रेडिएंट',
    road: 'main', short: false, needs: ['2-2'], minutes: { doing: 25, watching: 16 },
  },
  {
    id: '2-5', number: '2.5', folder: '2-5-gradient-descent', part: 2, stage: 4, built: false,
    title: 'ढलान पर नीचे उतरना: प्रवणता अवरोहण',
    plain: 'ढलान पर नीचे उतरना',
    term: 'प्रवणता अवरोहण', english: 'gradient descent', englishDev: 'ग्रेडिएंट डिसेंट',
    road: 'main', short: false, needs: ['2-1', '2-4'], minutes: { doing: 30, watching: 10 },
  },
  {
    id: '2-6', number: '2.6', folder: '2-6-backpropagation', part: 2, stage: 4, built: false,
    title: 'त्रुटि को पीछे की ओर बाँटना: पश्चप्रसार',
    plain: 'त्रुटि को पीछे की ओर बाँटना',
    term: 'पश्चप्रसार', english: 'backpropagation', englishDev: 'बैकप्रॉपगेशन',
    road: 'main', short: false, needs: ['2-3', '2-4', '2-5'], minutes: { doing: 40, watching: 19 },
  },
  {
    id: '2-7', number: '2.7', folder: '2-7-integral', part: 2, stage: 4, built: false,
    title: 'छोटे टुकड़ों को जोड़ना: समाकल',
    plain: 'छोटे टुकड़ों को जोड़ना',
    term: 'समाकल', english: 'integral', englishDev: 'इंटीग्रल',
    road: 'side', short: false, needs: ['2-1'], minutes: { doing: 20, watching: 9 },
  },

  // भाग 3
  {
    id: '3-1', number: '3.1', folder: '3-1-vector', part: 3, stage: 5, built: false,
    title: 'संख्याओं की सूची, एक तीर: सदिश',
    plain: 'संख्याओं की सूची, एक तीर',
    term: 'सदिश', english: 'vector', englishDev: 'वेक्टर',
    road: 'main', short: false, needs: ['1-1'], minutes: { doing: 25, watching: 18 },
  },
  {
    id: '3-2', number: '3.2', folder: '3-2-dot-product', part: 3, stage: 5, built: false,
    title: 'जोड़ी-जोड़ी गुणा, फिर सबका योग: अदिश गुणनफल',
    plain: 'जोड़ी-जोड़ी गुणा, फिर सबका योग',
    term: 'अदिश गुणनफल', english: 'dot product', englishDev: 'डॉट प्रॉडक्ट',
    road: 'main', short: false, needs: ['3-1'], minutes: { doing: 30, watching: 18 },
  },
  {
    id: '3-3', number: '3.3', folder: '3-3-matrix', part: 3, stage: 5, built: false,
    title: 'संख्याओं की तालिका जो तीर घुमाती है: आव्यूह',
    plain: 'संख्याओं की तालिका जो तीर घुमाती है',
    term: 'आव्यूह', english: 'matrix', englishDev: 'मैट्रिक्स',
    road: 'main', short: false, needs: ['3-2'], minutes: { doing: 30, watching: 11 },
  },
  {
    id: '3-4', number: '3.4', folder: '3-4-matrix-multiplication', part: 3, stage: 5, built: false,
    title: 'दो तालिकाओं का गुणा: आव्यूह गुणन',
    plain: 'दो तालिकाओं का गुणा',
    term: 'आव्यूह गुणन', english: 'matrix multiplication', englishDev: 'मैट्रिक्स मल्टिप्लिकेशन',
    road: 'main', short: false, needs: ['3-3'], minutes: { doing: 25, watching: 13 },
  },
  {
    id: '3-5', number: '3.5', folder: '3-5-layer-and-parameters', part: 3, stage: 5, built: false,
    title: 'एक परत में कितनी संख्याएँ: प्राचल',
    plain: 'एक परत में कितनी संख्याएँ',
    term: 'प्राचल', english: 'parameter', englishDev: 'पैरामीटर',
    road: 'main', short: false, needs: ['3-3'], minutes: { doing: 25, watching: 18 },
  },
  {
    id: '3-6', number: '3.6', folder: '3-6-eigenvectors', part: 3, stage: 6, built: false,
    title: 'जो तीर अपनी दिशा नहीं बदलते: आइगेन सदिश',
    plain: 'जो तीर अपनी दिशा नहीं बदलते',
    term: 'आइगेन सदिश', english: 'eigenvector', englishDev: 'आइगेन वेक्टर',
    road: 'side', short: false, needs: ['3-3'], minutes: { doing: 20, watching: 7 },
  },
  {
    id: '3-7', number: '3.7', folder: '3-7-low-rank', part: 3, stage: 6, built: false,
    title: 'कम संख्याओं में लगभग वही तालिका: निम्न-कोटि सन्निकटन',
    plain: 'कम संख्याओं में लगभग वही तालिका',
    term: 'निम्न-कोटि सन्निकटन', english: 'low-rank approximation', englishDev: 'लो-रैंक',
    road: 'side', short: false, needs: ['3-4'], minutes: { doing: 25, watching: 12 },
  },

  // भाग 4
  {
    id: '4-1', number: '4.1', folder: '4-1-probability', part: 4, stage: 6, built: false,
    title: 'कितनी बार में कितनी बार: प्रायिकता',
    plain: 'कितनी बार में कितनी बार',
    term: 'प्रायिकता', english: 'probability', englishDev: 'प्रॉबेबिलिटी',
    road: 'main', short: false, needs: [], minutes: { doing: 25, watching: 14 },
  },
  {
    id: '4-2', number: '4.2', folder: '4-2-bayes', part: 4, stage: 6, built: false,
    title: 'जब यह पता हो, तब कितनी प्रायिकता: बेज़ प्रमेय',
    plain: 'जब यह पता हो, तब कितनी प्रायिकता',
    term: 'सप्रतिबंध प्रायिकता', english: 'conditional probability', englishDev: 'कंडीशनल प्रॉबेबिलिटी',
    second: { term: 'बेज़ प्रमेय', english: 'Bayes\' theorem', englishDev: '' },
    road: 'side', short: false, needs: ['4-1'], minutes: { doing: 25, watching: 17 },
  },
  {
    id: '4-3', number: '4.3', folder: '4-3-expected-value', part: 4, stage: 6, built: false,
    title: 'बहुत बार में औसतन जो मिले: प्रत्याशित मान',
    plain: 'बहुत बार में औसतन जो मिले',
    term: 'प्रत्याशित मान', english: 'expected value', englishDev: 'एक्सपेक्टेड वैल्यू',
    road: 'main', short: false, needs: ['4-1', '1-5'], minutes: { doing: 25, watching: 13 },
  },

  // भाग 5
  {
    id: '5-1', number: '5.1', folder: '5-1-mean-and-spread', part: 5, stage: 7, built: false,
    title: 'बीच का मान और फैलाव का नाप',
    plain: 'बीच का मान और फैलाव का नाप',
    term: 'माध्य, प्रसरण, मानक विचलन', english: 'mean, variance, standard deviation', englishDev: 'मीन, वेरिएंस, स्टैंडर्ड डेविएशन',
    road: 'main', short: false, needs: ['1-5'], minutes: { doing: 25, watching: 20 },
  },
  {
    id: '5-2', number: '5.2', folder: '5-2-normal-distribution', part: 5, stage: 7, built: false,
    title: 'घंटी जैसा वक्र: प्रसामान्य बंटन',
    plain: 'घंटी जैसा वक्र',
    term: 'प्रसामान्य बंटन', english: 'normal distribution', englishDev: 'नॉर्मल डिस्ट्रिब्यूशन',
    road: 'side', short: false, needs: ['5-1'], minutes: { doing: 25, watching: 17 },
  },
  {
    id: '5-3', number: '5.3', folder: '5-3-correlation-regression', part: 5, stage: 7, built: false,
    title: 'बिंदुओं के बीच से सबसे अच्छी रेखा: समाश्रयण',
    plain: 'बिंदुओं के बीच से सबसे अच्छी रेखा',
    term: 'समाश्रयण', english: 'regression', englishDev: 'रिग्रेशन',
    second: { term: 'सहसंबंध', english: 'correlation', englishDev: 'कोरिलेशन' },
    road: 'side', short: false, needs: ['5-1', '1-2'], minutes: { doing: 25, watching: 19 },
  },
  {
    id: '5-4', number: '5.4', folder: '5-4-ab-test', part: 5, stage: 7, built: false,
    title: 'अंतर सच है या संयोग: A/B जाँच',
    plain: 'अंतर सच है या संयोग',
    term: 'A/B जाँच', english: 'A/B test', englishDev: 'ए/बी टेस्ट',
    road: 'side', short: false, needs: ['4-1', '5-1'], minutes: { doing: 25, watching: 14 },
  },

  // भाग 6
  {
    id: '6-1', number: '6.1', folder: '6-1-softmax', part: 6, stage: 8, built: false,
    title: 'स्कोर से प्रायिकता: सॉफ़्टमैक्स',
    plain: 'स्कोर से प्रायिकता',
    term: 'सॉफ़्टमैक्स', english: 'softmax', englishDev: '',
    road: 'main', short: false, needs: ['1-6', '4-1'], minutes: { doing: 30, watching: 12 },
  },
  {
    id: '6-2', number: '6.2', folder: '6-2-entropy', part: 6, stage: 8, built: false,
    title: 'औसत आश्चर्य: एन्ट्रॉपी',
    plain: 'औसत आश्चर्य',
    term: 'एन्ट्रॉपी', english: 'entropy', englishDev: '',
    road: 'side', short: false, needs: ['1-4', '4-3'], minutes: { doing: 25, watching: 18 },
  },
  {
    id: '6-3', number: '6.3', folder: '6-3-loss', part: 6, stage: 8, built: false,
    title: 'कितनी भूल हुई, एक संख्या में: हानि फलन',
    plain: 'कितनी भूल हुई, एक संख्या में',
    term: 'हानि फलन', english: 'loss function', englishDev: 'लॉस फ़ंक्शन',
    road: 'main', short: false, needs: ['1-6', '4-1'], minutes: { doing: 25, watching: 17 },
  },

  // भाग 7
  {
    id: '7-1', number: '7.1', folder: '7-1-numbers-in-computer', part: 7, stage: 3, built: false,
    title: 'कंप्यूटर में संख्याएँ: बिट और चल बिंदु',
    plain: 'कंप्यूटर में संख्याएँ',
    term: 'बिट, बाइट', english: 'bit, byte', englishDev: '',
    second: { term: 'चल बिंदु संख्या', english: 'floating point', englishDev: 'फ़्लोटिंग पॉइंट' },
    road: 'main', short: true, needs: ['1-3'], minutes: { doing: 25, watching: 16 },
  },
  {
    id: '7-2', number: '7.2', folder: '7-2-quantization', part: 7, stage: 3, built: false,
    title: 'संख्या को पास के खाने में बिठाना: क्वांटीकरण',
    plain: 'संख्या को पास के खाने में बिठाना',
    term: 'क्वांटीकरण', english: 'quantization', englishDev: 'क्वांटाइज़ेशन',
    road: 'main', short: true, needs: ['7-1'], minutes: { doing: 30, watching: 10 },
  },
  {
    id: '7-3', number: '7.3', folder: '7-3-memory', part: 7, stage: 3, built: false,
    title: 'मॉडल कितनी स्मृति लेगा: स्मृति की गणना',
    plain: 'मॉडल कितनी स्मृति लेगा',
    term: 'स्मृति की गणना', english: 'memory calculation', englishDev: 'मेमोरी',
    road: 'main', short: true, needs: ['7-2'], minutes: { doing: 25, watching: 4 },
  },

  // भाग 8
  {
    id: '8-1', number: '8.1', folder: '8-1-attention', part: 8, stage: 8, built: false,
    title: 'किस शब्द पर कितना ध्यान: अवधान',
    plain: 'किस शब्द पर कितना ध्यान',
    term: 'अवधान', english: 'attention', englishDev: 'अटेंशन',
    road: 'main', short: false, needs: ['3-2', '6-1'], minutes: { doing: 30, watching: 17 },
  },
  {
    id: '8-2', number: '8.2', folder: '8-2-tiny-network', part: 8, stage: 9, built: false,
    title: '17 संख्याएँ जो सीखती हैं: छोटा नेटवर्क',
    plain: '17 संख्याएँ जो सीखती हैं',
    term: 'न्यूरल नेटवर्क', english: 'neural network', englishDev: '',
    road: 'main', short: false, needs: ['2-6', '3-5', '6-3'], minutes: { doing: 30, watching: 17 },
  },
  {
    id: '8-3', number: '8.3', folder: '8-3-shrink-the-network', part: 8, stage: 9, built: false,
    title: 'वही नेटवर्क, कम बिट में',
    plain: 'वही नेटवर्क, कम बिट में',
    term: 'क्वांटीकरण का फल', english: 'the same network in fewer bits', englishDev: '',
    road: 'main', short: false, needs: ['7-2', '8-2'], minutes: { doing: 25, watching: 2 },
  },
];

// Pages that are not lessons. `path` starts at the folder of the site.
export const PAGES = [
  { id: 'start', title: 'आरंभ से पहले', path: 'pages/start/', stage: 2, built: false },
  { id: 'glossary', title: 'शब्दावली और प्रतीक', path: 'pages/glossary/', stage: 1, built: false },
  { id: 'sources', title: 'स्रोत', path: 'pages/sources/', stage: 3, built: false },
  { id: 'check', title: 'अपनी जाँच', path: 'pages/check/', stage: 9, built: false },
  { id: 'next', title: 'आगे क्या', path: 'pages/next/', stage: 9, built: false },
  { id: 'kit', title: 'नमूना पृष्ठ', path: 'pages/kit/', stage: 1, built: false },
];

// The lesson with this id.
export function lessonById(id) {
  return LESSONS.find((lesson) => lesson.id === id);
}

// Hours of doing and watching for a list of lessons.
export function hoursOf(lessons) {
  let minutes = 0;
  for (const lesson of lessons) minutes += lesson.minutes.doing + lesson.minutes.watching;
  return minutes / 60;
}
