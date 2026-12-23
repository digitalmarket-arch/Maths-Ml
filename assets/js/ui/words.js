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

  // The three ticks of a lesson.
  lab: 'प्रयोग',
  hand: 'हाथ से',
  quiz: 'जाँच',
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

// «लगभग 12 मिनट»
export function aboutMinutes(seconds) {
  return `लगभग ${Math.max(1, Math.round(seconds / 60))} मिनट`;
}
