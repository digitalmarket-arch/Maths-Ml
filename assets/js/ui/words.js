// Every word of the interface that more than one page uses, copied from plan/glossary.md, part C.
// The shared pieces take their Hindi from here, so a button has one name everywhere.

export const WORDS = {
  site: 'गणित मार्ग',
  home: 'मुख्य पृष्ठ',
  map: 'पाठों का मानचित्र',
  menu: 'सूची',
  part: 'भाग',
  lesson: 'पाठ',
  nextLesson: 'अगला पाठ',
  previousLesson: 'पिछला पाठ',
  comingSoon: 'शीघ्र आ रहा है',
  sidePath: 'चाहें तो बाद में',
  light: 'उजला रूप',
  dark: 'गहरा रूप',
  lessMotion: 'कम हलचल',
  noStorage: 'इस ब्राउज़र में प्रगति सहेजी नहीं जा सकती।',

  start: 'आरंभ कीजिए',
  open: 'खोलिए',
  close: 'बंद कीजिए',
  reset: 'पहले जैसा',
  play: 'चलाइए',
  pause: 'रोकिए',
  back: 'पीछे',
  nextStep: 'अगला चरण',

  right: 'सही',
  notYet: 'अभी नहीं',
  complete: 'पूर्ण',
  hint: 'संकेत',
  show: 'दिखाइए',
  check: 'जाँचिए',
  tryAgain: 'फिर प्रयास कीजिए',
  yourGuess: 'आपका अनुमान',
  yourAnswer: 'आपका उत्तर',
  nextLine: 'अगली पंक्ति दिखाइए',
  typeNumber: 'यहाँ संख्या लिखिए।',
  showSolution: 'हल दिखाइए',
  solutionSeen: 'हल देखा',
  oneMore: 'एक और प्रश्न',

  read: 'ऐसे पढ़िए',
  alsoHeard: 'यह भी सुनेंगे',
  rootOfWord: 'शब्द का मूल',
  glossary: 'शब्दावली',

  language: 'भाषा',
  lookFor: 'इसमें क्या देखना है',
  openOnYoutube: 'YouTube पर खोलिए',
  withoutVideos: 'पाठ वीडियो के बिना भी पूरा है। वीडियो वही बात दूसरे ढंग से दिखाते हैं।',

  // The three ticks of a lesson.
  lab: 'प्रयोग',
  hand: 'हाथ से',
  quiz: 'जाँच',
};

// The nine pieces of a lesson: the id of the section, and its heading.
export const PIECES = {
  prashna: 'प्रश्न',
  prayog: 'प्रयोग',
  'kya-hua': 'क्या हुआ',
  sutra: 'सूत्र',
  'haath-se': 'हाथ से',
  'ai-mein': 'AI में कहाँ',
  video: 'वीडियो',
  jaanch: 'जाँच',
  'ek-pankti': 'एक पंक्ति में',
};

// «चरण 2/5»
export function stepCount(step, all) {
  return `चरण ${step}/${all}`;
}

// «3 में से कार्य 1»
export function taskName(task, all) {
  return `${all} में से कार्य ${task}`;
}

// «कार्य 1 पूर्ण»
export function taskDone(task) {
  return `कार्य ${task} पूर्ण`;
}

// «36 में से 12 पाठ पूर्ण»
export function lessonsDone(done, all) {
  return `${all} में से ${done} पाठ पूर्ण`;
}

// «पिछली बार आप पाठ 2.1 के ‘सूत्र’ पर रुके थे»
export function stoppedAt(number, piece) {
  return `पिछली बार आप पाठ ${number} के ‘${PIECES[piece]}’ पर रुके थे`;
}

// «दोहराइए: पाठ 1.2 की जाँच»
export function repeatQuiz(number) {
  return `दोहराइए: पाठ ${number} की जाँच`;
}

// «लगभग 12 मिनट»
export function aboutMinutes(seconds) {
  return `लगभग ${Math.max(1, Math.round(seconds / 60))} मिनट`;
}
