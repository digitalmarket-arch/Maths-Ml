// Every word of the interface that more than one page uses, copied from plan/glossary.md, part C.
// The shared pieces take their words from here, so a button has one name everywhere: one in Hindi, one in English.

export const WORDS = {
  site: { hi: 'गणित मार्ग', en: 'Ganit Marg' },
  home: { hi: 'मुख्य पृष्ठ', en: 'Home page' },
  map: { hi: 'पाठों का मानचित्र', en: 'Map of lessons' },
  menu: { hi: 'सूची', en: 'Menu' },
  part: { hi: 'भाग', en: 'Part' },
  lesson: { hi: 'पाठ', en: 'Lesson' },
  nextLesson: { hi: 'अगला पाठ', en: 'Next lesson' },
  previousLesson: { hi: 'पिछला पाठ', en: 'Previous lesson' },
  comingSoon: { hi: 'शीघ्र आ रहा है', en: 'coming soon' },
  sidePath: { hi: 'चाहें तो बाद में', en: 'later, if you like' },
  light: { hi: 'उजला रूप', en: 'Light look' },
  dark: { hi: 'गहरा रूप', en: 'Dark look' },
  lessMotion: { hi: 'कम हलचल', en: 'Less motion' },
  noStorage: { hi: 'इस ब्राउज़र में प्रगति सहेजी नहीं जा सकती।', en: 'This browser cannot save your progress.' },

  start: { hi: 'आरंभ कीजिए', en: 'Start' },
  open: { hi: 'खोलिए', en: 'Open' },
  close: { hi: 'बंद कीजिए', en: 'Close' },
  reset: { hi: 'पहले जैसा', en: 'Reset' },
  play: { hi: 'चलाइए', en: 'Play' },
  pause: { hi: 'रोकिए', en: 'Pause' },
  back: { hi: 'पीछे', en: 'Back' },
  nextStep: { hi: 'अगला चरण', en: 'Next step' },

  right: { hi: 'सही', en: 'Right' },
  notYet: { hi: 'अभी नहीं', en: 'Not yet' },
  complete: { hi: 'पूर्ण', en: 'done' },
  hint: { hi: 'संकेत', en: 'Hint' },
  show: { hi: 'दिखाइए', en: 'Show me' },
  check: { hi: 'जाँचिए', en: 'Check' },
  tryAgain: { hi: 'फिर प्रयास कीजिए', en: 'Try again' },
  yourGuess: { hi: 'आपका अनुमान', en: 'Your guess' },
  yourAnswer: { hi: 'आपका उत्तर', en: 'Your answer' },
  nextLine: { hi: 'अगली पंक्ति दिखाइए', en: 'Show the next line' },
  typeNumber: { hi: 'यहाँ संख्या लिखिए।', en: 'Type a number here.' },
  showSolution: { hi: 'हल दिखाइए', en: 'Show the solution' },
  solutionSeen: { hi: 'हल देखा', en: 'solution seen' },
  oneMore: { hi: 'एक और प्रश्न', en: 'One more question' },

  read: { hi: 'ऐसे पढ़िए', en: 'Read it like this' },
  alsoHeard: { hi: 'यह भी सुनेंगे', en: 'You will also hear' },
  rootOfWord: { hi: 'शब्द का मूल', en: 'Where the Hindi word comes from' },
  glossary: { hi: 'शब्दावली', en: 'Glossary' },

  otherLanguage: { hi: 'English', en: 'हिंदी' }, // the button in the header: the name of the language that it brings
  nowInLanguage: { hi: 'यह पृष्ठ अब हिंदी में है।', en: 'This page is now in English.' }, // spoken after that button is pressed
  language: { hi: 'भाषा', en: 'Language' },
  lookFor: { hi: 'इसमें क्या देखना है', en: 'What to look for' },
  openOnYoutube: { hi: 'YouTube पर खोलिए', en: 'Open on YouTube' },
  withoutVideos: { hi: 'पाठ वीडियो के बिना भी पूरा है। वीडियो वही बात दूसरे ढंग से दिखाते हैं।', en: 'The lesson is complete without the videos. They show the same idea in another way.' },

  // The three ticks of a lesson.
  lab: { hi: 'प्रयोग', en: 'Experiment' },
  hand: { hi: 'हाथ से', en: 'By hand' },
  quiz: { hi: 'जाँच', en: 'Check' },
};

// The nine pieces of a lesson: the id of the section, and its heading.
export const PIECES = {
  prashna: { hi: 'प्रश्न', en: 'Question' },
  prayog: { hi: 'प्रयोग', en: 'Experiment' },
  'kya-hua': { hi: 'क्या हुआ', en: 'What happened' },
  sutra: { hi: 'सूत्र', en: 'Formula' },
  'haath-se': { hi: 'हाथ से', en: 'By hand' },
  'ai-mein': { hi: 'AI में कहाँ', en: 'Where in AI' },
  video: { hi: 'वीडियो', en: 'Videos' },
  jaanch: { hi: 'जाँच', en: 'Check' },
  'ek-pankti': { hi: 'एक पंक्ति में', en: 'In one line' },
};

// «चरण 2/5», "Step 2/5"
export function stepCount(step, all) {
  return { hi: `चरण ${step}/${all}`, en: `Step ${step}/${all}` };
}

// «3 में से कार्य 1», "Task 1 of 3"
export function taskName(task, all) {
  return { hi: `${all} में से कार्य ${task}`, en: `Task ${task} of ${all}` };
}

// «कार्य 1 पूर्ण», "Task 1 done"
export function taskDone(task) {
  return { hi: `कार्य ${task} पूर्ण`, en: `Task ${task} done` };
}

// «36 में से 12 पाठ पूर्ण», "12 of 36 lessons done"
export function lessonsDone(done, all) {
  return { hi: `${all} में से ${done} पाठ पूर्ण`, en: `${done} of ${all} lessons done` };
}

// «पिछली बार आप पाठ 2.1 के ‘सूत्र’ पर रुके थे», "Last time you stopped at ‘Formula’ in lesson 2.1"
export function stoppedAt(number, piece) {
  return {
    hi: `पिछली बार आप पाठ ${number} के ‘${PIECES[piece].hi}’ पर रुके थे`,
    en: `Last time you stopped at ‘${PIECES[piece].en}’ in lesson ${number}`,
  };
}

// «दोहराइए: पाठ 1.2 की जाँच», "Repeat: the check of lesson 1.2"
export function repeatQuiz(number) {
  return { hi: `दोहराइए: पाठ ${number} की जाँच`, en: `Repeat: the check of lesson ${number}` };
}

// «लगभग 12 मिनट», "about 12 minutes"
export function aboutMinutes(seconds) {
  const minutes = Math.max(1, Math.round(seconds / 60));
  return { hi: `लगभग ${minutes} मिनट`, en: `about ${minutes} minute${minutes === 1 ? '' : 's'}` };
}
