// Every video the site shows, one row each. tools/check-videos.mjs asks YouTube about each id.
//
// role        'hindi' and 'visual' are the two main videos of a lesson, 'extra' is folded away, 'playlist' is a list
// spoken      the language of the speaker: 'hi' or 'en'
// hindiAudio  true: the maker offers a Hindi sound track
// seconds     length of the video; from, to: the part to watch (left out = the whole video)
// lookFor     one or two sentences in both languages: what to look for
// how         how the part to watch was found: 'transcript', 'chapters' or 'metadata' (title only)
// oembed      the last day on which YouTube answered with this title and maker

export const VIDEOS = [
  {
    id: '1OgbZOmj-DQ', lesson: '2-1', role: 'hindi',
    title: 'Derivative as a concept [Hindi] | Limits and derivatives | Class XI | Mathematics | Khan Academy',
    maker: 'Khan Academy India - Hindi medium', spoken: 'hi', hindiAudio: false,
    seconds: 568, from: 0, to: 460,
    lookFor: {
      hi: 'देखिए कि दूसरा बिंदु पास आते-आते छेदक रेखा स्पर्श रेखा बन जाती है। इस वीडियो में ढाल को ‘प्रवणता’ कहा गया है।',
      en: 'See how the secant line becomes the tangent line as the second point comes closer. The speaker calls the slope प्रवणता (pravanata).',
    },
    checked: '2026-12-23', how: 'transcript', oembed: '2026-12-23',
  },
  {
    id: '9vKqVkMQHKk', lesson: '2-1', role: 'visual',
    title: 'The paradox of the derivative | Chapter 2, Essence of calculus',
    maker: '3Blue1Brown', spoken: 'en', hindiAudio: true,
    seconds: 1010, from: 0, to: 584,
    lookFor: {
      hi: 'सोचिए कि एक ही क्षण पर गाड़ी की चाल कैसे हो सकती है। फिर dt को छोटा होते देखिए।',
      en: 'Ask yourself how a car can have a speed at one single moment. Then watch dt get smaller.',
    },
    checked: '2026-12-23', how: 'transcript', oembed: '2026-12-23',
  },
  {
    id: 'l030s9juTRs', lesson: '2-1', role: 'extra',
    title: 'Derivative as slope of curve (Hindi)',
    maker: 'Khan Academy India', spoken: 'hi', hindiAudio: false,
    seconds: 435,
    lookFor: { hi: 'दो हल किए हुए प्रश्न, अभ्यास के लिए।', en: 'Two solved questions, for practice.' },
    checked: '2026-12-23', how: 'metadata', oembed: '2026-12-23',
  },
  {
    id: 'WUvTyaaNkzM', lesson: '2-1', role: 'extra',
    title: 'The essence of calculus',
    maker: '3Blue1Brown', spoken: 'en', hindiAudio: true,
    seconds: 1025,
    lookFor: { hi: 'पूरे कलन की एक झलक, वृत्त के क्षेत्रफल से।', en: 'A first look at the whole of calculus, through the area of a circle.' },
    checked: '2026-12-23', how: 'metadata', oembed: '2026-12-23',
  },
];

// The row of the video with this id.
export function videoById(id) {
  return VIDEOS.find((video) => video.id === id);
}
