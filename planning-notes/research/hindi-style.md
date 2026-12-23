# Hindi style guide for the site (research output for the planner)

Purpose: make every page read as if one careful Hindi-medium teacher wrote it. The brief's "Language" section is the rule; this file makes it concrete. It is data for the planner and the builder, not a page of the site.

## 0. Evidence and labels

What each label in this file means:

| Label | Meaning |
|---|---|
| **[N file:line]** | Read in the NCERT Hindi textbook OCR text at that file and line. Files are under `<scratch>/research/sources/ncert-*/` (classes 8 to 12: `hhmh1` 8, `ihmh1` 9, `jhmh1` 10, `khmh1` 11, `lhmh1` and `lhmh2` 12; `khph1` physics 11, `khst1` statistics 11, `khct1` computers 11) and under `<scratch>/research/g2/dl/` (`ncert-fhmh1` class 6, `ncert-ghmh1` class 7). The OCR garbles maths symbols, so inside quotes the symbols are restored by me from the context; the Hindi words are as printed. |
| **[C]** | Counted or computed by a script in this job (scripts listed in section 8). Word counts are for NCERT maths classes 8 to 12 (442,427 Devanagari word tokens) unless another book is named. Counts ignore the nukta. |
| **[P]** | Origin letter read in Platts, *A Dictionary of Urdu, Classical Hindi and English* (1884), StarDict copy: A = Arabic, P = Persian, H = Hindi, S = Sanskrit. "P (for A)" means Platts gives a Persian form of an Arabic word. |
| **[MW]** | The word is a headword in the Monier-Williams Sanskrit dictionary file (`sources/mw.txt`). |
| **[MINE]** | My own recommendation or reading. No source states it. |
| **[UNVERIFIED]** | From memory only. No source was reachable to confirm it. |

Limits of the evidence: the CSTT learners' glossary site is blocked from this machine and the two CSTT OCR files in `sources/` are unreadable in the Hindi column, so nothing here was checked against CSTT. No recording or transcript of a Hindi-medium class was available, so every "classroom" reading that uses English words (डी वाई बाई डी एक्स, एक्स स्क्वेयर, बटा and so on) is [UNVERIFIED].

---

## 1. Voice and sentence rules

### 1.1 Who speaks to whom

**R1. The reader is आप. Every instruction ends in -इए.** खोलिए, देखिए, कीजिए, लीजिए, दीजिए, खींचिए, दबाइए, चुनिए, लिखिए, बताइए.
Evidence [C]: in NCERT maths 8 to 12, कीजिए occurs 2,752 times (plus 924 times as the OCR misreading कोजिए), करें 185, करो 1; आप 1,199, तुम 7. The brief itself writes "YouTube पर खोलिए".

Irregular forms to get right: करना → कीजिए (never करिए), लेना → लीजिए, देना → दीजिए, छूना → छुइए, मान लेना → मान लीजिए. Negative: मत + -इए (घबराइए मत is wrong order for an instruction; write "हाथ मत हटाइए") [MINE].

**R2. Never तुम or तू, never the bare -ो form (करो, देखो, मान लो), never the -एँ form for an instruction (करें, दबाएँ, खोलें).** The -एँ form is allowed only for a joint step with हम or आइए: "आइए, इसे जाँचें।" NCERT does the same: आइए 577 times, "आइए … पर विचार करें" [C].

**R3. Explain with हम, instruct with आप.** "हम इस संख्या को ढाल कहते हैं।" "अब बिंदु को खींचिए।"

**R4. Do not mark the reader's gender.** The reader may be a man or a woman. Prefer the imperative (देखिए), the ने-form (आपने देखा कि …), the को-form (आपको दिखेगा कि …) and हम. Avoid "आप समझ गए होंगे", "आप देखेंगे" [MINE].

**R5. Tone: a respectful teacher talking to an adult.** No "बच्चो", no "शाबाश", no "वाह", no exclamation marks, no emoji. Examples come from adult life in India: दुकान, बिजली का बिल, ऑटो-रिक्शा, क्रिकेट, विज्ञापन. Do not write कृपया; the -इए form is already polite (कृपया occurs 3 times in NCERT maths 8 to 12 [C]).

### 1.2 Sentences

**R6. Length.** Average at most 12 words a sentence in any paragraph; no sentence longer than 18 words; an instruction or a button hint at most 8 words [MINE].
Evidence [C]: NCERT maths prose has a median of 13 words a sentence in class 8, 14 in classes 9 and 10, 15 in class 11, 16 in class 12; one sentence in ten is longer than 27 (class 8) to 35 (class 12) words. The site's reader has forgotten school maths, so the site stays below the class 8 median. How to count: split on । ? !, then count the space-separated pieces that contain a letter or a digit.

**R7. One text block is at most 4 sentences or 45 words** [MINE]. Evidence [C]: an 81 to 89 word paragraph takes about 9 to 10 lines at 18 px in a 328 px column (text widths from HarfBuzz with Noto Sans Devanagari Regular, plus 8% for uneven line ends). At line height 1.7 that is about 300 px, half of a phone screen. The five sample paragraphs in section 5 are 60 to 90 words because the task asked for that; on a page each would be split into two or three blocks beside the picture.

**R8. One idea in one sentence.** One finite verb. At most one of these joiners in a sentence: कि, जो, जब, यदि … तो, क्योंकि. No semicolon. Do not join two full clauses with और; start a new sentence.

**R9. Active voice.** "हम इसे ढाल कहते हैं" or "यह संख्या ढाल कहलाती है", not "इसे ढाल कहा जाता है". Avoid "के द्वारा … किया जाता है". (NCERT maths 8 to 12 uses द्वारा 1,386 times and "किया जाता है" 247 times [C]; this is the habit the site must not copy.) कहलाता है and कहलाती है are not passive and are fine.

**R10. Plain verbs carry the action; nouns may stay formal.** जोड़िए, घटाइए, गुणा कीजिए, भाग दीजिए, नापिए, गिनिए, बढ़ता है, घटता है, बदलता है, दोहराइए. Not "योग कीजिए", "वृद्धि होती है", "परिवर्तित होता है", "पुनरावृत्ति कीजिए". The result keeps its NCERT name: योग, अंतर, गुणनफल, भागफल.

**R11. Fixed joining words.** इसलिए, क्योंकि, परंतु, फिर भी, यदि … तो, जब … तब, अर्थात्, जैसे, उदाहरण के लिए, इसी प्रकार, अब, पहले, फिर, अंत में. In a worked solution (हल) the short NCERT words अतः and "इस प्रकार" are also allowed. See section 2.4 for the heavy words to avoid.

**R12. Small habits copied from NCERT** [C]: "मान लीजिए" to set up a case (971 times), "ध्यान दीजिए कि" for a caution (297), "याद कीजिए कि" for a reminder (40), "दूसरे शब्दों में" for a restatement (48), "हल" before a worked answer (462 as "हल :"), "उदाहरण 1" for a numbered example (1,242), "(क्यों?)" as a one-word nudge.

### 1.3 Technical terms

**R13. First use in each lesson: the Hindi term in bold, then the English term in round brackets, in Latin letters, lower case.** This is the brief's own pattern: **अवकलज** (derivative). In the same or the next sentence say in plain words what it is, before any symbol appears.
Example: "**अवकलज** (derivative) बताता है कि x के थोड़ा बदलने पर y कितना बदलता है।"

**R14. Where the English comes again** [MINE]: (a) in the lesson title, as the brief's lesson list does; (b) at the first use in the body of each lesson, even if an earlier lesson gave it; (c) in the glossary entry; (d) once in "AI में कहाँ" when the English word is the one the learner will meet in AI material (gradient descent, softmax, token, loss); (e) beside an English video title. Nowhere else. After the first use write the Hindi term alone.

**R15. A rare Hindi word gets a plain gloss the first time in each lesson**, joined with अर्थात् or a comma. Examples [MINE]:
- "x के सापेक्ष, अर्थात् x के बदलने पर"
- "सप्रतिबंध प्रायिकता (conditional probability), अर्थात् शर्त के साथ प्रायिकता"
- "प्रतिदर्श (sample), अर्थात् पूरे समूह में से लिया गया छोटा नमूना"

Words from the brief's lesson list and from NCERT that need such a gloss: सापेक्ष, सप्रतिबंध, प्रत्याशित, प्रसरण, विचलन, प्रवणता, अवरोहण, पश्चप्रसार, समाकल, आव्यूह, सदिश, अदिश, घटक, प्राचल, सन्निकटन, निम्न-कोटि, समाश्रयण, सहसंबंध, प्रतिदर्श, बंटन, प्रसामान्य, क्वांटीकरण, अवधान, चरघातांकी, लघुगणक, घातांक, सूचकांक.

**R16. One thing, one name.** The glossary decides the name; the text never alternates (ढाल, प्रवणता and झुकाव are three different words in NCERT, see section 7).

**R17. What stays in Latin letters:** variables and formulas (x, y, w, b, f(x)), unit symbols in tables and on axes (km, s, GB), and names written that way in the brief (AI, GPU, YouTube, GPT, ReLU, float32, A/B). In a sentence write the unit as a Hindi word: 10 मीटर, 3 सेकंड, 12 मिनट, 8 बिट. An English word written in Devanagari is allowed only if the glossary lists it (the brief already uses सॉफ़्टमैक्स, एन्ट्रॉपी, क्वांटीकरण, न्यूरल, नेटवर्क, वीडियो).

**R18. Loanwords take Hindi grammar.** No English plural: "8 बिट", not "8 बिट्स" (NCERT's computer book writes बिट्स [N khct102:1915]; do not copy it). Oblique plural with the Hindi ending: मॉडलों में. Gender of loanwords [MINE]: मॉडल, ग्राफ़, बिट, बाइट, टोकन, वीडियो, नेटवर्क, न्यूरॉन, सॉफ़्टमैक्स are masculine; मशीन and स्क्रीन are feminine (मशीन: की 4, का 0 in NCERT [C]).

### 1.4 Punctuation and spelling

**R19. The sentence ends with the danda (।), not a full stop.** NCERT maths 8 to 12 has 26,900 dandas [C]. No space before it, one space after it. The full stop is kept for the decimal point.

**R20. Never put a danda right after a digit or a Latin letter** [MINE]. "मान 1।" can be read as 11 or 1l; the NCERT OCR itself mixes । and 1 all the time. Recast so that a Hindi word comes last ("x का मान 2 है।") or put the formula on its own line with no danda.

**R21. Quotation marks** [MINE, following NCERT's habit of single quotes for a reading, as in 'पाँच-बारहांश' [N fhmh107:101]]: curly single quotes ‘ ’ around a word, a rule or a reading that is being talked about; curly double quotes “ ” only around words someone says. No straight quotes.

**R22. Colon and visarga are different characters.** A colon after a label is fine ("भाषा: हिंदी"). The visarga (ः) belongs only inside words such as अतः, प्रायः. Never type one for the other.

**R23. Maths characters are the real ones:** − (U+2212) not a hyphen, × not the letter x, ÷, · for the dot product, ≤ ≥ ≠ ≈. Hyphen only inside words: धीरे-धीरे, अलग-अलग, विषय-सूची, योग-चिह्न.

**R24. Spelling follows NCERT's modern standard** [C], maths 8 to 12:

| Rule | Write | Not | NCERT count |
|---|---|---|---|
| Vowel form, not य form | गए, लिए, दिए, किए, चाहिए, कीजिए | गये, लिये, दिये, किये, चाहिये, कीजिये | 712 : 6, 4,404 : 8, 679 : 9, 357 : 2, 295 : 0, 2,752 : 0 |
| Anusvara before a consonant of its class | अंतर, बिंदु, परंतु, हिंदी, संख्या | अन्तर, बिन्दु, परन्तु, हिन्दी | 784 : 6, 2,284 : 328, 259 : 112, 25 : 2 |
| Chandrabindu on a nasal vowel with nothing above the line | कहाँ, यहाँ, जाँच, पाँच, ऊँचाई, आँकड़े | कहां, यहां, जांच, पांच, ऊंचाई | 11 : 0, 645 : 3, 229 : 0, 86 : 1, 371 : 21 |
| Halant kept | अर्थात् | अर्थात | 1,112 : 24 |
| रुपये | रुपये | रुपए | 38 : 7 |

Where the brief and NCERT differ, the brief wins: शृंखला (brief) not श्रृंखला (NCERT OCR, 39 : 9), कंप्यूटर (brief) not कम्प्यूटर.

**R25. Nukta only on ज़ and फ़, and only in a fixed word list** [MINE, built on the brief's own बेज़ and सॉफ़्टमैक्स]: हज़ार, बेज़, अंग्रेज़ी, तेज़, तेज़ी, बाज़ार, कागज़, ज़ेड; ग्राफ़, सॉफ़्टमैक्स, एफ़, फ़ोन. Never on क, ख, ग: write गलत, खर्च, खाली. Evidence [C], all NCERT books here, with nukta : without: ग़लत 0 : 145, ख़र्च 0 : 94, क़ीमत 0 : 184; NCERT itself is not consistent on ज़ and फ़ (हज़ार 8 : 18, ग्राफ़ 5 : 256), so the site needs its own list. ड़ and ढ़ are ordinary letters and always carry the dot: बड़ा, पढ़िए, आँकड़े, करोड़.

**R26. Bold only the term being defined.** No capitals for emphasis, no underlining.

**R27. Headings** are short noun phrases without a danda. The nine section names are fixed (section 3.1).

### 1.5 Numbers

**R28. Digits are 0 to 9 in Latin form everywhere**, also inside Hindi phrases: 2 गुना, 3 बार, पाठ 2.1, 8 बिट. Never १ २ ३ (the brief). In code, `Intl.NumberFormat('hi-IN')` in Node 22 (ICU 78.3) already gives Latin digits (`numberingSystem` resolves to `latn`) [C]; `hi-IN-u-nu-deva` gives १,२३४ and must never be used [C]. Browsers were not tested here; passing `numberingSystem: 'latn'` explicitly costs nothing [MINE].

**R29. Number words** only for एक and दो in running prose that is not a calculation ("एक उदाहरण", "दोनों ओर"), and for ordinals up to दसवाँ (पहला, दूसरा, तीसरा, चौथा). Beyond that write digits with वाँ, as NCERT does: 50वाँ प्रेक्षण [N jhmh114:989]; for a letter: i-वाँ मान.

**R30. Decimal point is the full stop, with a leading zero:** 0.7, not .7. Read it "शून्य दशमलव सात". The digits after the point are read one by one. NCERT class 6: "इसे हम 2.3 भी लिख सकते हैं और जो दो दशमलव तीन पढ़ा जाएगा।" [N fhmh108:97]; "… 2.43 लिखेंगे जिसे 'दो दशमलव चार तीन' पढ़ेंगे।" [N fhmh108:665-667].

**R31. Percent: the sign right after the number, no space: 25%.** NCERT class 8 prints "25% की कमी" [N hhmh108]. Read it "25 प्रतिशत" (NCERT class 7 table "ऐसे लिखा जाता है … ऐसे पढ़ा जाता है": 14% → "14 प्रतिशत" [N ghmh108:438-441]). Use the word प्रतिशत when no number stands before it: "कितने प्रतिशत".

**R32. Rupee: ₹ before the number, no space: ₹500, ₹1,50,000.** `Intl.NumberFormat('hi-IN', {style: 'currency', currency: 'INR', maximumFractionDigits: 0})` gives exactly "₹1,50,000" [C]. NCERT uses ₹ 655 times in maths 8 to 12 [C] (class 8 prints it with a space, "₹ 34,000"; class 12 without). Read it "500 रुपये".

**R33. Big numbers: one rule** [MINE]. *The site speaks in the Indian system; the international word appears only in brackets.*

1. Group digits the Indian way: 1,000; 10,000; 1,00,000; 10,00,000; 1,00,00,000. `toLocaleString('en-IN')` and `'hi-IN'` both do this [C].
2. Use the Indian words हज़ार, लाख, करोड़, अरब.
3. The first time a lesson needs a number that AI material states in million or billion, give that word once in brackets: "7 अरब (7 billion) प्राचल". After that, only "7 अरब".
4. Show this bridge table in the glossary, and in lesson 7.3 where it is first needed. All rows checked by code [C].

| Power | Digits, Indian grouping | Hindi words | International word |
|---|---|---|---|
| 10³ | 1,000 | एक हज़ार | thousand (K) |
| 10⁵ | 1,00,000 | एक लाख | hundred thousand |
| 10⁶ | 10,00,000 | दस लाख | million (M) |
| 10⁷ | 1,00,00,000 | एक करोड़ | ten million |
| 10⁹ | 1,00,00,00,000 | एक अरब = सौ करोड़ | billion (B) |
| 10¹² | 10,00,00,00,00,000 | एक लाख करोड़ | trillion |

Why this rule:
- The reader thinks in लाख and करोड़. NCERT class 6 teaches both systems and names the Indian one first: "संख्यांकन की भारतीय पद्धति" and "अंतर्राष्ट्रीय संख्यांकन पद्धति"; "संख्या 50,801,592 को अंतर्राष्ट्रीय पद्धति में पचास मिलियन आठ सौ एक हजार पाँच सौ बानवे पढ़ा जाता है। भारतीय पद्धति में, यह पाँच करोड़ आठ लाख एक हज़ार पाँच सौ बानवे है।" [N fhmh101:702-706]. NCERT prints money and people in Indian grouping (3,00,000 रुपये [N khmh109:441]).
- AI material says "7 billion", "7B". The learner must be able to cross over once, and the bracket does that.
- **अरब is the key word for this site**, because 1 अरब = 1 billion and the brief fixes 1 GB = 10⁹ bytes. So 1 GB = 1 अरब बाइट, and the memory sum of lesson 7.3 stays in one unit: 7 अरब प्राचल × 4 बाइट = 28 अरब बाइट = 28 GB [C: 7×10⁹ × 32 ÷ 8 ÷ 10⁹ = 28]. "700 करोड़" is correct but hides this.
- Define अरब in digits where it first appears (1 अरब = 1,00,00,00,000 = 100 करोड़). Reason: NCERT class 6 never uses अरब, and Platts (1884) still glosses अरब as "one hundred millions" [P], an older value. Today's value, 10⁹, is what ICU prints: `Intl.NumberFormat('hi-IN', {notation: 'compact', compactDisplay: 'long'})` gives "1 अरब" for 10⁹ and "7 अरब" for 7×10⁹ [C].
- Do not use खरब (0 hits in all NCERT books here [C]). For 10¹² write "1 लाख करोड़".

5. Exact numbers stay in digits: 2,14,74,83,648 for 2³¹, 10,48,576 for 2²⁰, 65,536 for 2¹⁶ [C]. Do not use the compact formatter for an exact value; it rounds (4,096 becomes "4.1 हज़ार") [C]. Use it only with लगभग.
6. No grouping for years, lesson numbers and binary strings: 2017, पाठ 2.1, 0000 to 1111. Pass these as text, not through the number helper.
7. Abbreviations K, M, B appear only when quoting a model's size as its makers write it, with one gloss: "7B, अर्थात् 7 billion = 7 अरब".
8. Do not use डेढ़, ढाई, सवा for a computed value. In a story sentence they are fine ("डेढ़ लाख रुपये").

**R34. Spoken forms of numbers** (for the "ऐसे पढ़िए" line and for read-aloud): 1,50,000 = एक लाख पचास हज़ार; 0.2992 = शून्य दशमलव दो नौ नौ दो; 10⁹ = 10 की घात 9 (NCERT class 8: "हम 10²⁴ को 10 की घात 24 पढ़ते हैं।" [N hhmh112:21]).

**R35. A number and its unit** are separated by a space (10 मीटर, 8 बिट, 2 GB), except % and ₹. A range is written with से: "30 से 45 मिनट".

**R36. गुणा and गुना are two words.** गुणा is the operation (4 गुणा 5); गुना means "-fold" (दुगुना, 3 गुना बड़ा). NCERT uses both this way (गुणा 186, गुना 68; दुगुना 39, दोगुना 15) [C]. The site writes दुगुना.

### 1.6 Gender of the key nouns

All from NCERT counts of "का / की / के + noun" [C]. Adjectives and verbs must agree.

- **Feminine:** ढाल (की 43, का 12: "रेखा की ढाल", "ढाल बड़ी है"), प्रवणता (33 : 0), घात (58 : 6), सीमा (68 : 0), दर (134 : 0), प्रायिकता (208 : 15), त्रुटि (5 : 0), हानि (5 : 0), संख्या, राशि, दूरी, चाल, रेखा, घटना, सारणी, पंक्ति, कोटि, इकाई, प्रत्याशा, संक्रिया.
- **Masculine:** फलन, अवकलज (का 74, की 0), समाकलन, मान (575 : 0), योग, गुणनफल, वर्ग, वर्गमूल, घातांक, लघुगणक, सदिश (62 : 0), आव्यूह, घटक, अवयव, स्तंभ, बिंदु, वक्र, कोण, माध्य, प्रसरण, विचलन, बंटन, प्रतिदर्श, भार (33 : 0), चरण, सूत्र, समीकरण, गुणांक, अनुपात, आलेख, ग्राफ़.
- **Unsettled in NCERT:** औसत (का 31, की 36). The glossary should fix one; माध्य avoids the problem.

---

## 2. Word lists

The aim is plain, warm, modern standard Hindi. Three errors are possible and each has its own list: an Urdu-origin word where a common Sanskrit-based one exists (2.1); a stiff Sanskrit word hunted down to replace a perfectly normal everyday word (2.2 and 2.3 guard against this); and officialese (2.4).

### 2.1 Write this, not that (90 rows)

How to read the table: the count is "left word : right word" in NCERT maths 8 to 12 [C]. The origin is that of the avoided word [P]. A dagger (†) marks a right-hand word that NCERT itself uses ten times or more: prefer the left word, but a reviewer should not treat the right word as a serious error. All left-hand words that are Sanskrit loans are headwords in Monier-Williams [MW] except the modern compounds प्रतिशत, प्रतिदिन, मानचित्र, सदैव, परंतु; the native Hindi ones (पास, ओर, फिर से, सभी, दाम, बात, घर, ठीक, पता, थोड़ा, लगभग) are marked "native".

| # | लिखिए | न लिखिए | NCERT गिनती | मूल [P] | टिप्पणी |
|---|---|---|---|---|---|
| 1 | प्रश्न | सवाल | 340 : 6 | A | |
| 2 | उत्तर | जवाब | 310 : 0 | A | |
| 3 | उदाहरण | मिसाल | 2,089 : 0 | A | |
| 4 | परिणाम | नतीजा | 518 : 1 | P (for A) | |
| 5 | प्रयास | कोशिश † | 109 : 15 | P | |
| 6 | आरंभ | शुरू, शुरुआत † | 18 : 13 | A | NCERT also प्रारंभ 238 |
| 7 | अधिक | ज़्यादा | 900 : 2 | P (for A) | |
| 8 | केवल | सिर्फ़ | 460 : 0 | A | |
| 9 | यदि … तो | अगर … तो | 2,779 : 4 | P | |
| 10 | विधि | तरीका † | 560 : 114 | P (for A) | ढंग (native) for "manner" |
| 11 | त्रुटि | गलती | 30 : 2 | P (from A) | the adjective गलत is kept, see 2.2 |
| 12 | परंतु | लेकिन †, मगर | 371 : 37, 0 | P; P | फिर भी for "even so" |
| 13 | अर्थात् | यानी | 1,112 : 4 | A | |
| 14 | उपयोग | इस्तेमाल | 306 : 6 | A | प्रयोग is kept for "experiment" only, see section 7 |
| 15 | आवश्यक | ज़रूरी † | 428 : 12 | A | |
| 16 | आवश्यकता | ज़रूरत | — | P (for A) | counted with row 15 |
| 17 | सहायता | मदद † | 170 : 18 | A | |
| 18 | समय | वक़्त | 377 : 0 | A | |
| 19 | प्रकार | किस्म | 2,037 : 1 | A | |
| 20 | कारण | वजह | 152 : 0 | A | |
| 21 | अर्थ | मतलब | 223 : 1 | A | |
| 22 | अंतर | फ़र्क | 188 : 0 | A | |
| 23 | भाग | हिस्सा | 548 : 1 | P (for A) | |
| 24 | संभव | मुमकिन | 195 : 0 | A | |
| 25 | कठिन | मुश्किल | 35 : 1 | A | |
| 26 | सरल | आसान † | 274 : 35 | P | |
| 27 | पास (native), निकट | नज़दीक, करीब | 164, 110 : 3 | P; A | |
| 28 | लगभग (native) | तकरीबन, करीब | 128 : 0 | A | |
| 29 | प्रतिशत | फ़ीसदी | 67 : 0 | P | |
| 30 | मूल्य, दाम (native) | कीमत † | 298, 4 : 20 | P (for A) | मान is for the value of a variable, मूल्य for a price |
| 31 | लाभ | फ़ायदा, मुनाफ़ा | 135 : 0, 0 | P (for A) | मुनाफ़ा not found in Platts |
| 32 | हानि | नुकसान | 25 : 0 | A | हानि is also the term for "loss" in part 6 |
| 33 | आय | आमदनी | 41 : 0 | P | |
| 34 | व्यापार | कारोबार | 25 : 0 | P | |
| 35 | विश्वास | यकीन | 18 : 0 | A | भरोसा is native and fine |
| 36 | संदेह | शक | — | A | शक could not be counted (OCR noise) |
| 37 | स्पष्ट | साफ़ (= evident), ज़ाहिर | 309 : 7 | P (for A); A | |
| 38 | विशेष | खास | 200 : 0 | A | |
| 39 | सामान्य | आम | 82 : 8 | A | आम also means mango |
| 40 | पर्याप्त (= enough), बहुत (= quite) | काफ़ी † | 73 : 31 | P (for A) | |
| 41 | सभी, सारे, पूरा (native) | तमाम | 119 : 0 | A | count is for पूरा |
| 42 | सदैव | हमेशा † | 87 : 10 | P | सदा (13) also fine |
| 43 | फिर से (native) | दोबारा | 10 : 7 | not found in Platts | |
| 44 | तुरंत (native) | फ़ौरन | 16 : 0 | A | |
| 45 | अंत, अंतिम | आख़िर, आख़िरी | 201, 81 : 0 | A | |
| 46 | वास्तव में | असल में, दरअसल | 133 : 0 | A | |
| 47 | ध्यान दीजिए | ग़ौर कीजिए | 297 : 0 | A | |
| 48 | विचार | ख़याल | 479 : 0 | A | |
| 49 | चित्र | तस्वीर | 69 : 4 | A | |
| 50 | ओर (native) | तरफ़ † | 505 : 40 | A | |
| 51 | गति | रफ़्तार | 30 : 0 | P | see section 7 on गति, चाल, वेग |
| 52 | स्वयं | ख़ुद | 73 : 0 | P | |
| 53 | अनुमान | अंदाज़ा | 56 : 0 | P | |
| 54 | संख्या | तादाद | 3,913 : 0 | A | |
| 55 | वस्तु (an object), बात (a point) | चीज़ | 281 : 0 | P | "दो बातें याद रखिए", "थैले में 5 वस्तुएँ" |
| 56 | थोड़ा (native) | ज़रा | 16 : 8 | P (for A) | |
| 57 | ठीक (= exactly), पूरी तरह | बिलकुल | 90 : 8 | A | "ठीक 16", "पूरी तरह सही" |
| 58 | पुस्तक | किताब | 179 : 1 | A | |
| 59 | वर्ष | साल | 399 : 2 | P | |
| 60 | सप्ताह | हफ़्ता | 37 : 0 | P | |
| 61 | प्रतिदिन, हर दिन | रोज़ | 26 : 0 | P | |
| 62 | व्यक्ति, लोग | आदमी | 219 : 6 | A | व्यक्ति also avoids naming a gender |
| 63 | महिला | औरत | 50 : 0 | P (for A) | |
| 64 | मित्र | दोस्त | 32 : 1 | P | |
| 65 | नगर | शहर † | 55 : 30 | P | |
| 66 | मानचित्र | नक्शा | 78 : 0 | P (for A) | |
| 67 | प्रकाश | रोशनी | 17 : 0 | P | |
| 68 | निर्णय | फ़ैसला | 35 : 0 | P (for A) | |
| 69 | प्रमाण | सबूत | 6 : 0 | A | |
| 70 | प्रतीक्षा | इंतज़ार | 3 : 1 | A | |
| 71 | अवसर | मौका | 26 : 0 | A | |
| 72 | अनुभव | तजुर्बा, महसूस | 38 : 0, 3 | P (for A); A | |
| 73 | अनुमति | इजाज़त | 34 : 0 | A | |
| 74 | सफल | कामयाब | 39 : 0 | P | |
| 75 | संसार, विश्व | दुनिया | 26 : 2 | A | count is for विश्व |
| 76 | जीवन | ज़िंदगी | 110 : 6 | P | |
| 77 | समाप्त | खत्म | 36 : 0 | A | |
| 78 | सम्मिलित; or plainly "X में Y भी है" | शामिल † | 104 : 23 | A | |
| 79 | उपस्थित | मौजूद | 25 : 0 | A | |
| 80 | शून्य | सिफ़र, ज़ीरो | 230 : 0 | A | |
| 81 | प्राप्त | हासिल | 1,774 : 1 | A | |
| 82 | सामग्री | सामान | 40 : 8 | P | |
| 83 | रोग, रोगी | बीमारी, मरीज़ | 8, 20 : 3, 0 | P; P | for the test example of lesson 4.2 |
| 84 | स्थिति | हालत | 699 : 2 | P (for A) | |
| 85 | के अतिरिक्त, को छोड़कर | के अलावा, सिवाय | 53, 15 : 3, 1 | P (for A) | |
| 86 | के स्थान पर | के बजाय | 68 : 2 | P | |
| 87 | जिससे | ताकि † | 196 : 89 | P | |
| 88 | क्योंकि | चूँकि † | 748 : 130 | P | |
| 89 | प्रायः, कई बार | अक्सर | 84 : 1 | A | |
| 90 | वर्षा | बारिश | 38 : 0 | P | |

More pairs of the same kind, with the same evidence, if a lesson needs them: अवश्य not ज़रूर (59 : 0, A); के अनुसार not के मुताबिक or के हिसाब से (111 : 0, A); क्रम not सिलसिला (139 : 0); वृद्धि or बढ़ना not इज़ाफ़ा (109 : 0); रोचक not दिलचस्प (31 : 0); प्रसिद्ध not मशहूर (16 : 0, A); ज्ञात or पता not मालूम (3,051 and 68 : 0, A); अन्यथा or नहीं तो not वरना (56 : 0, P); आयु not उम्र (167 : 6, A); **भार not वज़न** (48 : 1, A; NCERT statistics also has भारित 26 times, which supports भार for the weight w); ऊँचाई not कद (362 : 3); क्षेत्र not इलाका (383 : 0); घर not मकान † (43 : 14, A); भवन not इमारत (49 : 1); मार्ग not रास्ता (39 : 8, P); यात्रा not सफ़र (27 : 0, A); शेष not बाकी (119 : 0, A); मान लीजिए not फ़र्ज़ कीजिए (938 : 0, A); धन्यवाद not शुक्रिया (6 : 0); पीछे or लौटना not वापस † (12 : 14, P); और अच्छा not बेहतर (P; बेहतर 7); निश्चित not तय for "fixed" (155; but see तय in 2.2).

### 2.2 Persian or Arabic origin, but keep (39 words)

Kept because the Sanskrit alternative is rare, stiff, or means something else. Counts are NCERT maths 8 to 12 [C]; origin [P].

| # | शब्द | मूल | NCERT | Why keep; what the alternative would be |
|---|---|---|---|---|
| 1 | कम | P | 422 | न्यून and अल्प are stiff (अल्प 3). "से कम" is NCERT's own wording for "less than" (219). |
| 2 | बाद, के बाद | A | 99 | के पश्चात् (17) and के उपरांत (6) are officialese. |
| 3 | सही | A | 173 | "सही उत्तर" is NCERT's fixed phrase (49). शुद्ध means pure. ठीक (native, 90) is its twin and also fine. |
| 4 | गलत | A | 39 | अशुद्ध occurs once; असत्य is for a false statement only. Use it rarely: feedback says "अभी नहीं". |
| 5 | बराबर | H in Platts, from Persian parts (bar-ā-bar) | 704 | The reading of "=". समान and तुल्य mean "alike". |
| 6 | हर | P | 154 | प्रत्येक (1,278) suits a definition; हर is lighter in a story. Do not mix both in one paragraph. |
| 7 | तरह (की तरह, इस तरह) | A | 42 (की तरह) | की भाँति (22) is literary. But write प्रकार for "kind", and "इस प्रकार" (913) to open a conclusion. |
| 8 | कि | P | 5,853 | There is no other word. |
| 9 | या | P | 2,043 | अथवा (482) is formal. |
| 10 | बल्कि | P | 10 | अपितु (18) and वरन् (0) are stiff. |
| 11 | हज़ार | P | 6 | The only everyday word for 1,000. |
| 12 | खर्च | P (for A) | 55 | व्यय (61) is account-book Hindi: fine as a table heading, stiff in a sentence. |
| 13 | दुकान | P | 33 | No everyday Sanskrit word. |
| 14 | बाज़ार | P | 9 | Everyday; हाट is rural. |
| 15 | हिसाब | A | 2 | Only for money accounts ("दुकान का हिसाब"). For a calculation write गणना (47). |
| 16 | जमा | A | 26 | Only for a bank deposit. Never as the reading of "+": NCERT reads + as धन. |
| 17 | कुल | Platts file shows "S" for kull; origin [UNVERIFIED] | 342 | "कुल संख्या", "कुल योग". |
| 18 | औसत | A | 40 (225 in statistics and physics) | The everyday word for "average". The term is माध्य (382); see section 7. |
| 19 | तेज़, तेज़ी से | P | 13 | तीव्र (0 in maths) is stiff. NCERT class 12 writes "तेजी से बढ़ता है" [N lhmh105]. |
| 20 | शायद | P | 8 | संभवतः (24) is bookish. शायद is how people voice a chance, a good hook in part 4. In an explanation prefer "संभव है कि". |
| 21 | सिक्का | P (for A) | 211 | NCERT's word in every probability chapter. |
| 22 | ताश | H (= P tās) | 11 | NCERT's word for playing cards. |
| 23 | कागज़ | P | 120 | NCERT's word; पत्र means a letter. |
| 24 | कलम | A | 23 | लेखनी is stiff. |
| 25 | बंद | P | 35 | The "off" state: बंद and चालू. |
| 26 | याद (याद कीजिए, याद रखिए) | P | 121 | NCERT says "याद कीजिए" 40 times. स्मरण (64) is fine but heavier. |
| 27 | शर्त | A | 19 | The plain gloss for प्रतिबंध in सप्रतिबंध प्रायिकता. |
| 28 | तीर | P | 12 | NCERT's word for the arrow of a vector: "तीर का निशान सदिश की दिशा को निर्दिष्ट करता है" [N lhmh204:119]. बाण: 0. |
| 29 | निशान | P | 6 | "निशान लगाइए" (put a mark). For a maths sign write चिह्न (99). |
| 30 | कदम | A | 9 | A walking step, as in gradient descent: "एक छोटा कदम". For a step of a method and for the step button write चरण (353). |
| 31 | पैमाना | P | 30 (maths 6 to 12) | NCERT's word for the scale of a graph; मापनी 1. Needed for the log scale in lesson 1.4. |
| 32 | मौसम | A | 11 | ऋतु means season, not weather. |
| 33 | दवा | A | 15 | औषधि (2) is stiff. The illness itself is रोग. |
| 34 | गरम | P | 16 | उष्ण (1) is stiff. Pairs with ठंडा. |
| 35 | खाली | A | 16 | "खाली डिब्बा". The fixed school phrase "रिक्त स्थान" (fill in the blank) keeps रिक्त (68). |
| 36 | नमूना | P | 19 | The plain gloss for प्रतिदर्श (sample, 163). |
| 37 | बदलना, बदलाव | H (from A badal) | 97 | The plain verb for "change", the heart of part 2. The noun परिवर्तन (101) is for Δ and for "परिवर्तन की दर". |
| 38 | तय (दूरी तय करना) | A | 108 | NCERT's fixed phrase for distance covered, needed in lessons 2.1 and 2.7. |
| 39 | अंदर | P | 61 | NCERT prefers it to भीतर (8). Both are fine. Also महीना (P, 68): मास and माह are rarer. |

### 2.3 Native Hindi words: do not "correct" these

Platts marks each of these H, with a Sanskrit or Prakrit source [P]. They are not Urdu. Replacing them with a heavy Sanskrit word makes the text stiff.

जगह, दाम, भरोसा, ठीक, पता, बात, ओर, पास, भीतर, फिर, तुरंत, जाँच, ढंग, उलटा, बच्चा, गाँव, लकीर, मोटा, पतला, पक्का, जोड़, घटाव, गुना, पासा, हलचल, दर (= rate), डिब्बा, खिसकाना, सरकाना.

So write पता कीजिए and ज्ञात कीजिए both freely; जगह beside स्थान; दाम beside मूल्य; बात for "point"; ढंग for "manner".

### 2.4 Plain, not heavy: Sanskrit officialese to avoid

These right-hand words are Sanskrit-based and NCERT uses many of them, yet they are what makes a page read like a government notice. Counts are NCERT maths 8 to 12 [C].

| लिखिए | न लिखिए | NCERT गिनती |
|---|---|---|
| और | तथा, एवं | 8,735 : 2,665, 586 |
| के लिए | हेतु | 2,746 : 51 |
| के बाद | के पश्चात्, के उपरांत, तत्पश्चात् | 99 : 17, 6, 5 |
| के बीच | के मध्य | 493 : 105 |
| इसलिए | अतएव, फलस्वरूप, परिणामस्वरूप | 1,431 : 68, 8, 11 |
| पहले | सर्वप्रथम | 420 : 46 |
| नीचे दिया गया, नीचे | निम्नलिखित, निम्न | 121 : 1,312, 335 |
| ऊपर दिया गया, ऊपर | उपरोक्त, उपर्युक्त | 46 : 361 |
| से | के माध्यम से, के द्वारा | — : 5, 50 |
| में | के अंतर्गत | — : 86 |
| देखिए | अवलोकन कीजिए | 448 : 26 |
| अलग-अलग | विभिन्न, भिन्न-भिन्न | 58 : 311, 76 |
| छोटा, बड़ा | लघु, वृहत् | 196, 220 : 56, 4 |
| जैसे | यथा | 200 : 7 |
| लिखते हैं, दिखाते हैं | निरूपित करते हैं, निर्दिष्ट करते हैं, व्यक्त करते हैं | — : 365, 59, 300 |
| दिखाइए | दर्शाइए, प्रदर्शित कीजिए | 65 : 206, 92 |
| निकालिए, ज्ञात कीजिए | परिकलन कीजिए, अभिकलन कीजिए | 43, 1,352 : 127, 9 |
| दोहराइए | पुनरावृत्ति कीजिए | 24 : 68 |
| की ओर जाता है | की ओर अग्रसर होता है | — : 37 |
| स्पष्ट है कि | स्पष्टतः, स्पष्टतया | — : 120 |
| कहते हैं | कहा जाता है, की संज्ञा दी जाती है | 337 : — |
| बढ़ता है, घटता है | वृद्धि होती है, ह्रास होता है | 73, 25 : — |
| लगभग | सन्निकट (as an adverb) | 128 : 32 |
| आदि | इत्यादि | 99 : 112 |
| (nothing) | कृपया | — : 3 |

---

## 3. UI microcopy

Rules behind the choices [MINE]:
- A button that makes something happen is a verb in the -इए form (चलाइए). A place, a state or a tab is a noun (प्रगति, संकेत).
- One fixed form each. The same English idea never gets two Hindi labels.
- Width was measured, not guessed [C]: each label shaped with HarfBuzz in six Devanagari fonts from Google Fonts (Noto Sans Devanagari, Noto Serif Devanagari, Mukta, Hind, Anek Devanagari at weight 600; Tiro Devanagari Hindi at 400), at 16 px. The table gives the widest result. Budget on a 360 px phone with 16 px side margins, 8 px gaps and 12 px padding inside a button: 52 px of text when four buttons share a row, 80 px for three, 136 px for two, 304 px for one. Every label below fits at least two in a row. Height is not a text matter: the builder sets min-height 44 px.

### 3.1 The nine lesson sections (given by the brief; do not change)

| # | Label | Width px | Fits in a row of |
|---|---|---|---|
| 1 | प्रश्न | 22 | 4 |
| 2 | प्रयोग | 34 | 4 |
| 3 | क्या हुआ | 54 | 3 |
| 4 | सूत्र | 21 | 4 |
| 5 | हाथ से | 40 | 4 |
| 6 | AI में कहाँ | 61 | 3 |
| 7 | वीडियो | 42 | 4 |
| 8 | जाँच | 28 | 4 |
| 9 | एक पंक्ति में | 73 | 3 |

A row of all nine does not fit a phone: the labels alone add up to 375 px. A section menu must scroll sideways or wrap.

### 3.2 Controls and fixed pieces

| English | Hindi (fixed) | Width px | Fits | Reason in a few words |
|---|---|---|---|---|
| next | आगे | 27 | 4 | native, two letters; pair with an arrow |
| back | पीछे | 26 | 4 | native; वापस is Persian [P] |
| home | मुख्य पृष्ठ | 58 | 3 | पृष्ठ is NCERT's word for page (79) |
| menu | सूची | 27 | 4 | the menu is a list of lessons; the full page title is विषय-सूची (NCERT's contents page, 67 px) |
| start | आरंभ कीजिए | 84 | 2 | the brief's own choice of आरंभ over शुरू; short form आरंभ (36 px) |
| play | चलाइए | 45 | 4 | native verb "make it run" |
| pause | रोकिए | 38 | 4 | native verb "stop it" |
| step | अगला चरण | 73 | 3 | चरण is NCERT's word for a step of a method (353) |
| reset | पहले जैसा | 62 | 3 | says what happens: back to how it was; pair with ↺ |
| try again | फिर प्रयास कीजिए | 112 | 2 | NCERT class 8 heads its try-it boxes "प्रयास कीजिए"; shorter option फिर से कीजिए (88 px) |
| show | दिखाइए | 50 | 4 | NCERT 65 |
| hide | छिपाइए | 49 | 4 | standard spelling, not छुपाइए |
| check | जाँचिए | 41 | 4 | NCERT 19; the section itself is the noun जाँच |
| hint | संकेत | 34 | 4 | NCERT's own label for a hint in exercises ("संकेत :" 40) |
| solution | हल | 21 | 4 | NCERT's label (462) |
| done | हो गया | 41 | 4 | plain; said by the learner |
| task 1, 2, 3 | कार्य 1, कार्य 2, कार्य 3 | 40 | 4 | neutral and short; not प्रश्न, which is section 1 |
| correct | सही | 25 | 4 | "सही उत्तर" is the NCERT phrase; kept word, see 2.2 |
| not yet | अभी नहीं | 57 | 3 | kind, and true: the task is still open |
| well done | अच्छा किया | 71 | 3 | adult and sober. Not शाबाश, वाह, बहुत बढ़िया, बधाई |
| drag | खींचिए | 43 | 4 | NCERT's computer book: "खींचें (ड्रैग)" [N khct1]. In maths NCERT uses खींचिए for "draw a line", so for drawing write बनाइए |
| tap | छुइए | 30 | 4 | plain Hindi for one touch; टैप कीजिए is 66 px and English |
| press | दबाइए | 42 | 4 | NCERT's computer book uses it for buttons (32) |
| slide | सरकाइए | 54 | 3 | native verb for moving a slider |
| zoom in, zoom out | बड़ा कीजिए, छोटा कीजिए | 71, 77 | 3 | NCERT "बड़ा कीजिए" 13; on 44 px buttons show + and − with these as the spoken label |
| more | अधिक | 41 | 4 | the brief's own example |
| less | कम | 23 | 4 | kept word, see 2.2 |
| speed | गति | 24 | 4 | everyday word; values धीमी, सामान्य, तेज़. See section 7 |
| light mode | उजला रूप | 64 | 3 | उजला = bright |
| dark mode | गहरा रूप | 57 | 3 | गहरा रंग = dark colour (NCERT गहरा 25) |
| less motion | कम हलचल | 71 | 3 | हलचल is native [P] and does not collide with गति |
| open on YouTube | YouTube पर खोलिए | 135 | 2 | the brief's wording |
| language of a video | भाषा: हिंदी, भाषा: अंग्रेज़ी | 67, 79 | 3 | short tag on the video box |
| minutes | मिनट | 55 as "12 मिनट" | 3 | no plural ending; "लगभग 12 मिनट" |
| lesson | पाठ | 24 | 4 | "पाठ 2.1" is 50 px |
| part | भाग | 26 | 4 | "भाग 2" is 39 px |
| progress | प्रगति | 34 | 4 | "35 में से 12 पाठ पूर्ण" |
| completed | पूर्ण | 23 | 4 | NCERT 270 |
| glossary | शब्दावली | 58 | 3 | |
| symbols | प्रतीक | 37 | 4 | NCERT: "ग्रीक प्रतीक Σ" [N ihmh114:1453]; संकेत is taken by "hint" |
| sources | स्रोत | 27 | 4 | spelling स्रोत, not स्त्रोत |
| invented data | काल्पनिक आँकड़े | 105 | 2 | notice line: "ये आँकड़े काल्पनिक हैं।" |
| simplified picture | सरल किया गया चित्र | 122 | 2 | notice line: "इस चित्र में हमने कुछ बातें छोड़ दी हैं।" |
| reminder | याद कीजिए | 71 | 3 | NCERT's cue (40) |
| read aloud | पढ़कर सुनाइए | 86 | 2 | asks the page to read |
| listen | सुनिए | 35 | 4 | plays one term or formula |

Extra strings the builder will need, same rules [MINE]: अगला पाठ (66 px), पिछला पाठ (70), बंद कीजिए (66), खोलिए (44), उत्तर (27), चरण 3/8 (59), "ऐसे पढ़िए" and "अर्थ" for the two lines under a formula, "आपका उत्तर".

Feedback lines [MINE]: "सही।" · "अभी नहीं। फिर प्रयास कीजिए।" · "कार्य 2 पूर्ण।" · "अच्छा किया। तीनों कार्य पूर्ण हुए।"

---

## 4. How to read maths aloud in Hindi

### 4.1 Policy

Every formula on the site gets two lines under it:
- **ऐसे पढ़िए** (column a): the words to say. This is also the text the read-aloud feature must speak, because a speech engine cannot read a formula. It is written in Devanagari, letters included.
- **अर्थ** (column b): what it means, in plain Hindi. Here the letters stay Latin (x, y), since this line is read with the eyes.

What column (a) is made of [MINE]:
1. NCERT's Hindi words for the operations: धन, ऋण, गुणा, भाग, बराबर, का वर्ग, का घन, की घात, वर्गमूल, प्रतिशत, दशमलव. NCERT states these readings itself (quotes below).
2. English letter names in Devanagari (table 4.8). NCERT prints the letters in Latin and never spells their names, so the spellings are mine.
3. Greek letter names as NCERT spells them: अल्फा, बीटा, गामा, थीटा, पाई, सिग्मा, डेल्टा.
4. A few fixed classroom forms where NCERT gives no short spoken form: डी वाई बाई डी एक्स, एफ़ डैश एक्स, बटा for a fraction bar, बार, हैट, लॉग, लिमिट, इंटीग्रल, डॉट (NCERT has डॉट). These are [UNVERIFIED] as classroom practice, except डॉट and बार.

"Also heard" lists the English-word readings that I believe Hindi-medium classes and coaching videos use (प्लस, माइनस, इनटू, स्क्वेयर …). All of them are [UNVERIFIED]. They are listed so the learner recognises them in a video; the site itself uses the main reading.

General reading rules [MINE]: read left to right; say बराबर for =; say the letter, then its subscript (x₁ = एक्स एक); a capital letter is "बड़ा" plus its name; say "कोष्ठक में … कोष्ठक बंद" only where the meaning would change without it; in a long fraction say "ऊपर …, नीचे …".

### 4.2 Arithmetic and comparison

| Symbol | (a) ऐसे पढ़िए | (b) अर्थ | Source |
|---|---|---|---|
| a + b | ए धन बी | a में b जोड़िए; जो मिला वह योग है | "व्यंजक (x + 10) को, x धन (plus) 10 पढ़ा जाता है।" [N fhmh111:371]. Also heard: प्लस |
| a − b; −3 | ए ऋण बी; ऋण तीन | a में से b घटाइए; जो बचा वह अंतर है। −3 शून्य से 3 कम है | "व्यंजक (x − 3) को x ऋण (minus) 3 पढ़ा जाता है।" [N fhmh111:432]; "ऋण (−) चिह्न" [N fhmh106:149]. Also heard: माइनस, घटा |
| a × b; wx | ए गुणा बी; डब्ल्यू एक्स | a को b से गुणा कीजिए; जो मिला वह गुणनफल है | "(इसे a का घन गुणा b का वर्ग पढ़ा जाता है)" [N ghmh113:173]. Also heard: इनटू |
| a ÷ b | ए भाग बी | a को b से भाग दीजिए; जो मिला वह भागफल है | भाग is NCERT's word; the reading of the sign is [MINE] |
| a/b; 3/4 | ए बटा बी; तीन बटा चार, or by name: तीन-चौथाई | b बराबर भागों में से a भाग | NCERT class 6 reads 5/12 as "पाँच-बारहांश" [N fhmh107:101] and explains "4 बराबर भागों में से 3 भाग" [N fhmh107:64]. बटा has 0 hits in NCERT [C]: [UNVERIFIED]. Also heard: अपॉन, बाई |
| = | बराबर | दोनों ओर का मान एक ही है | "3 अनुपात 10 बराबर 15 अनुपात 50 पढ़ेंगे" [N fhmh112:789]. Also heard: इक्वल टू |
| ≠ | बराबर नहीं | दोनों ओर के मान अलग हैं | [MINE] |
| ≈ | लगभग बराबर | मान पास-पास हैं, ठीक एक नहीं | NCERT prose has "लगभग बराबर" 5 times [C]; as a reading [MINE] |
| a < b; a > b | ए छोटा है बी से; ए बड़ा है बी से | a, b से छोटा है; a, b से बड़ा है | "3 < 5 < 7 (इसे पढ़ते हैं 5, 3 से बड़ा व 7 से छोटा है)" [N khmh106:74] |
| ≤; ≥ | छोटा या बराबर; बड़ा या बराबर | x, 3 से बड़ा है या उसके बराबर है | "(इसे पढ़ते हैं x, 3 से बड़ा या बराबर है व 5 से छोटा है)" [N khmh106:74] |
| ( ) | कोष्ठक में … कोष्ठक बंद | पहले कोष्ठक के भीतर का काम कीजिए | NCERT's name कोष्ठक [N khmh101]; the reading is [MINE]. Also heard: ब्रैकेट |
| 0.7 | शून्य दशमलव सात | 10 बराबर भागों में से 7 | [N fhmh108:97] |
| 70% | सत्तर प्रतिशत | 100 में से 70 | [N ghmh108:438-441] |
| \|x\| | मॉड एक्स | x का निरपेक्ष मान: शून्य से उसकी दूरी | "मापांक फलन … निरपेक्ष मान फलन" [N khmh102:683-695]; मॉड is [UNVERIFIED] |

### 4.3 Powers, roots, e and logarithms

| Symbol | (a) ऐसे पढ़िए | (b) अर्थ | Source |
|---|---|---|---|
| x² | एक्स का वर्ग | x गुणा x | "इसे सामान्यतः x का वर्ग (x squared) पढ़ा जाता है।" [N ghmh112:57]. Also heard: एक्स स्क्वेयर |
| x³ | एक्स का घन | x गुणा x गुणा x | "x³ को x का घन (x cubed) पढ़ा जाता है।" [N ghmh112:61]. Also heard: एक्स क्यूब |
| xⁿ | एक्स की घात एन | x को n बार आपस में गुणा कीजिए। x आधार है, n घातांक | "हम 10²⁴ को 10 की घात 24 पढ़ते हैं।" [N hhmh112:21]; "10 आधार (base) और 4 घातांक कहलाता है। 10⁴ को 10 के ऊपर घात (power) 4 या केवल 10 की चौथी घात पढ़ा जाता है।" [N ghmh113:50-52]. Also heard: एक्स टू द पावर एन |
| √x | वर्गमूल एक्स | वह संख्या जिसका वर्ग x है | वर्गमूल is NCERT's term; the sign is "करणी चिह्न (radical sign)" [N ihmh101:1365]; the reading is [MINE]. Also heard: रूट एक्स, अंडर रूट एक्स |
| 2ˣ | दो की घात एक्स | 2 को x बार गुणा कीजिए। x 1 बढ़े, तो मान दुगुना | pattern of the row above; "चरघातांकी फलन" [N lhmh105:1711] |
| 2ⁿ (bits) | दो की घात एन | n बिट से बनने वाले अलग-अलग मानों की गिनती | [MINE]; "बिट … 0 अथवा 1", "बाइट 8 बिट्स" [N khct102:1914-1915] |
| e | ई | एक स्थिर संख्या, लगभग 2.718 | letter name [MINE]; value [C] |
| eˣ | ई की घात एक्स | e को x बार गुणा कीजिए | "x के सापेक्ष eˣ का अवकलज eˣ ही होता है" [N lhmh105:1910] |
| log₂ x | लॉग एक्स, आधार दो | 2 की कौन-सी घात x देती है? | "b आधार पर a का लघुगणक x है, यदि bˣ = a है"; "log₂ 8 = 3" [N lhmh105:1780-1795]. लॉग is [UNVERIFIED] |
| ln x | एल एन एक्स | x का प्राकृतिक लघुगणक: e की कौन-सी घात x देती है? | "बहुधा प्राकृतिक लघुगणक को ln द्वारा प्रकट करते हैं।" [N lhmh105:1795] |
| −log p | ऋण लॉग पी | p जितनी छोटी, यह संख्या उतनी बड़ी | [MINE] |

### 4.4 Sums and subscripts

| Symbol | (a) ऐसे पढ़िए | (b) अर्थ | Source |
|---|---|---|---|
| x₁; x_i | एक्स एक; एक्स आई | सूची का पहला मान; सूची का i-वाँ मान | NCERT says "50वाँ प्रेक्षण" [N jhmh114:989]; it calls the lowered number पादांक and the raised one मूर्धांक [N khct103:554-557]; the reading is [MINE] |
| Σ | सिग्मा | सबको जोड़िए | "संकलन (summation) के लिए ग्रीक प्रतीक Σ (अक्षर सिग्मा के लिए) का प्रयोग करते हैं" [N ihmh114:1452]; "एक यूनानी अक्षर Σ [बड़ा सिगमा (capital sigma)] … इस अक्षर का अर्थ है जोड़ना" [N jhmh114:56-64] |
| Σ from i = 1 to n of x_i | सिग्मा, आई बराबर एक से एन तक, एक्स आई | x_i का योग, जब i 1 से n तक चलता है | "… जिसे x_i का योग पढ़ा जाता है, जबकि i का मान 1 से 30 तक विचरण करता है।" [N ihmh114:1463-1464]. The first half is [MINE] |
| x̄ = (1/n) Σ x_i | एक्स बार बराबर एक बटा एन, सिग्मा एक्स आई | सब मान जोड़िए, फिर उनकी गिनती n से भाग दीजिए। यही माध्य है | "इसे प्रतीक x̄ से, जिसे x दंड (x bar) पढ़ा जाता है, प्रकट किया जाता है।" [N ihmh114:1408] |
| σ² = (1/n) Σ (x_i − x̄)² | सिग्मा का वर्ग बराबर एक बटा एन, सिग्मा, कोष्ठक में एक्स आई ऋण एक्स बार, कोष्ठक बंद, का वर्ग | हर मान की माध्य से दूरी लीजिए। उसका वर्ग कीजिए। इन वर्गों का माध्य लीजिए। यही प्रसरण है | "माध्य से विचलनों के वर्गों का माध्य प्रसरण (variance) कहलाता है और σ² (सिगमा का वर्ग पढ़ा जाता है) से दर्शाते हैं।" [N khmh115:1165-1166] |

Two sigmas: Σ is बड़ा सिग्मा (add up); σ is छोटा सिग्मा (standard deviation). Say so once in lesson 5.1. Spell सिग्मा (NCERT has both सिग्मा and सिगमा [C]).

### 4.5 Functions, lines and calculus

| Symbol | (a) ऐसे पढ़िए | (b) अर्थ | Source |
|---|---|---|---|
| f(x) | एफ़ एक्स | x डालने पर f जो संख्या देता है | NCERT: "हम फलन को एक नियम के रूप में देख सकते हैं" [N khmh102:426]; the reading is [MINE]. Also heard: एफ़ ऑफ़ एक्स |
| y = wx + b | वाई बराबर डब्ल्यू एक्स धन बी | x को w से गुणा कीजिए, फिर b जोड़िए। जो मिला वह y है | [MINE]. NCERT writes the line as y = mx + c and says "एक रेखा की ढाल को m से व्यक्त करते हैं" [N khmh110:140-158] |
| Δx | डेल्टा एक्स | x में परिवर्तन: x कितना बदला | "यहाँ हम ग्रीक अक्षर डेल्टा (Δ) का प्रयोग किसी राशि में परिवर्तन को व्यक्त करने के लिए करते हैं" [N khph103:166] |
| Δy/Δx | डेल्टा वाई बटा डेल्टा एक्स | x के 1 बढ़ने पर y कितना बढ़ता है: यही ढाल है | [N khph103:2321] |
| lim as h → 0 | लिमिट, एच शून्य की ओर | h को शून्य के पास, और पास लाइए। मान जिस संख्या पर टिकता है, वही सीमा है | "(इसे f(x) की सीमा शून्य है, जब x शून्य की ओर अग्रसर होता है, पढ़ा जाता है)" [N khmh113:198]. लिमिट is [UNVERIFIED]; the plain "की ओर जाता है" is [MINE]. Also heard: एच टेंड्स टू ज़ीरो |
| dy/dx | डी वाई बाई डी एक्स | x के सापेक्ष y का अवकलज: x थोड़ा बदले, तो y उसका कितने गुना बदलता है | "अनुपात Δy/Δx की सीमा, जैसे-जैसे Δx शून्य की ओर बढ़ता जाता है, x के सापेक्ष y का अवकलज कहलाता है तथा इसे dy/dx लिखते हैं।" [N khph103:2321-2322]; "x के सापेक्ष y के परिवर्तन की दर" [N lhmh106:36-42]. The letter reading is [UNVERIFIED] |
| f′(x) | एफ़ डैश एक्स | x पर f का अवकलज: उस बिंदु पर वक्र की ढाल | "f के अवकलज को f′(x) या d/dx (f(x)) द्वारा प्रकट करते हैं" [N lhmh105:1107]. डैश is [UNVERIFIED]. Also heard: एफ़ प्राइम एक्स |
| ∂L/∂w | डेल एल बाई डेल डब्ल्यू | w के सापेक्ष L का आंशिक अवकलज: केवल w बदलिए, शेष सब स्थिर रखिए | Term from the brief (lesson 2.4). NCERT has only "आंशिक अवकल समीकरण" [N lhmh203:101]. Reading [UNVERIFIED] |
| ∇L | नाब्ला एल | L की प्रवणता: सभी आंशिक अवकलजों की सूची। यह सबसे खड़ी चढ़ाई की दिशा बताती है | Term from the brief. NCERT uses प्रवणता for the steepness of a curve [N lhmh105:1655]. Reading [UNVERIFIED]. Also heard: डेल एल, ग्रेड एल |
| w ← w − η · ∂L/∂w | नया डब्ल्यू बराबर पुराना डब्ल्यू ऋण ईटा गुणा डेल एल बाई डेल डब्ल्यू | ढाल की उलटी ओर एक छोटा कदम। η कदम की लंबाई है | [MINE] |
| ∫ from a to b of f(x) dx | इंटीग्रल ए से बी, एफ़ एक्स डी एक्स | a से b तक f(x) का समाकल: वक्र के नीचे का क्षेत्रफल | "a से b तक f(x) का x पर समाकलन कहते हैं"; "समाकलन-चिह्न ∫ विस्तारित S जैसा दिखाई देता है।" [N khph103:2492-2499]; "b, समाकलन की उच्च सीमा तथा a, समाकलन की निम्न सीमा" [N lhmh201:3622-3625]. इंटीग्रल is [UNVERIFIED] |

### 4.6 Vectors and matrices

| Symbol | (a) ऐसे पढ़िए | (b) अर्थ | Source |
|---|---|---|---|
| a with an arrow, or bold **a** | सदिश ए | ऐसी राशि जिसमें परिमाण और दिशा दोनों हैं। मॉडल के भीतर: संख्याओं की क्रम वाली सूची | "एक ऐसी राशि जिसमें परिमाण एवं दिशा दोनों होते हैं, सदिश कहलाती है। … इसे सदिश AB अथवा सदिश a के रूप में पढ़ते हैं।" [N lhmh204:112-115]. Also heard: वेक्टर ए |
| (a₁, a₂) | ए एक, ए दो | सदिश के घटक: उसकी पहली और दूसरी संख्या | घटक [N lhmh204:560-564] |
| a · b | ए डॉट बी | अदिश गुणनफल: जोड़ी-जोड़ी गुणा कीजिए, फिर सब जोड़िए | "(इसे A डॉट B के रूप में पढ़ते हैं)" [N khph106:2485]; "अदिश गुणनफल" [N lhmh204:988] |
| \|a\| | सदिश ए का परिमाण | तीर की लंबाई | "सदिश का परिमाण (अथवा लंबाई) कहलाता है और इसे \|a\| के रूप में निर्दिष्ट किया जाता है।" [N lhmh204:117-119]. Also heard: मॉड ए |
| cos θ | कॉस थीटा | दो तीरों के बीच के कोण से बनी संख्या। एक ही दिशा में 1, समकोण पर 0, उलटी दिशा में −1 | "ग्रीक अक्षर θ (थीटा)" [N jhmh108:393]; "a · b = \|a\| \|b\| cos θ" [N lhmh204:2143]. NCERT spells the function कोसाइन (69 times [C]); कॉस is [UNVERIFIED] |
| A; a_ij | आव्यूह ए; ए आई जे | संख्याओं की आयताकार सारणी। a_ij: i-वीं पंक्ति और j-वें स्तंभ का अवयव | पंक्तियाँ, स्तंभ, "(i, j)वाँ अवयव" [N lhmh103:116-123]. Also heard: मैट्रिक्स |
| m × n | एम बाई एन | m पंक्तियाँ और n स्तंभ | "m × n कोटि (order) का आव्यूह" [N lhmh103:116-123]. NCERT gives no spoken form: [UNVERIFIED] |
| Ax | ए एक्स | आव्यूह A गुणा सदिश x: A की हर पंक्ति का x से अदिश गुणनफल | [MINE]; "आव्यूहों का गुणन" [N lhmh103:1036] |
| Aᵀ | ए ट्रांसपोज़ | A का परिवर्त: पंक्तियों को स्तंभ बना दीजिए | "А का परिवर्त (Transpose) कहलाता है। आव्यूह A के परिवर्त को A′ (या Aᵀ) से निरूपित करते हैं।" [N lhmh103:1771-1773]. ट्रांसपोज़ is [UNVERIFIED] |
| Av = λv | ए वी बराबर लैम्डा वी | A इस सदिश v को घुमाता नहीं, केवल λ गुना लंबा या छोटा करता है | Not in the NCERT school books (0 hits for आइगेन [C]). The brief's term is आइगेन सदिश. [MINE] |

### 4.7 Probability, statistics and loss

| Symbol | (a) ऐसे पढ़िए | (b) अर्थ | Source |
|---|---|---|---|
| P(A) | पी ए | घटना A की प्रायिकता: 0 से 1 के बीच की संख्या | "घटना E की … प्रायिकता" [N lhmh207:105]; the reading is [MINE]. Also heard: पी ऑफ़ ए |
| P(A\|B) | पी ए, दिया है बी | B हो चुका है, यह जानने के बाद A की प्रायिकता | "घटना F के दिए जाने पर घटना E की सप्रतिबंध प्रायिकता को P(E\|F) द्वारा दर्शाते हैं" [N lhmh207:597-598]. Also heard: पी ए गिवन बी |
| E[X] | ई एक्स | X का प्रत्याशित मान: बहुत बार दोहराने पर मिलने वाला औसत | "X का माध्य, चर X के संभावित मानों का भारित औसत होता है"; "X की प्रत्याशा (Expectation) भी कहते हैं, जिसे E(X) से व्यक्त करते हैं" [N lhmh207:1995-2001] |
| x̄ | एक्स बार | x के मानों का माध्य | "x दंड (x bar)" [N ihmh114:1408] |
| μ | म्यू | पूरे बंटन का माध्य | "X का माध्य, जिसे μ से व्यक्त करते हैं" [N lhmh207:1993]; the name is [MINE] |
| σ | सिग्मा | मानक विचलन: मान माध्य से औसतन कितनी दूर हैं | "मानक विचलन को सामान्यतः σ द्वारा प्रदर्शित किया जाता है" [N khmh115:1177] |
| σ² | सिग्मा का वर्ग | प्रसरण | [N khmh115:1166] |
| r | आर | सहसंबंध गुणांक: −1 से 1 के बीच की संख्या | "कार्ल पियरसन का सहसंबंध गुणांक" [N khst107:249] |
| ŷ | वाई हैट | मॉडल का अनुमान। y सही मान है | Not in NCERT. [UNVERIFIED] |
| ŷ − y | वाई हैट ऋण वाई | अनुमान और सही मान का अंतर: यही त्रुटि है | [MINE] |
| p_i = e^(z_i) / Σ_j e^(z_j) (softmax) | पी आई बराबर ई की घात ज़ेड आई, बटा सिग्मा जे, ई की घात ज़ेड जे | हर अंक z को e की घात बनाइए। फिर हर एक को सबके योग से भाग दीजिए। अब सब धनात्मक हैं और उनका योग 1 है | [MINE]. The brief allows no Sanskrit root line for softmax |
| −log₂ p (bits) | ऋण लॉग पी, आधार दो | घटना जितनी कम संभव, उत्तर उतना बड़ा। इकाई बिट है | [MINE] |
| −ln p (loss) | ऋण एल एन पी | सही शब्द को मॉडल ने जितनी कम प्रायिकता दी, हानि उतनी अधिक | [MINE] |

### 4.8 Letter names

**Greek letters and two signs.**

| Letter | Name in Devanagari | Used for | Source |
|---|---|---|---|
| α | अल्फा | (learning rate in some videos) | "α, β यूनानी भाषा के अक्षर हैं, जिन्हें क्रमशः अल्फा, बीटा द्वारा उच्चरित किया जाता है। … γ … 'गामा'" [N jhmh102:476-478] |
| η | ईटा | learning rate | [MINE] |
| θ | थीटा | angle; parameters | [N jhmh108:393] |
| λ | लैम्डा | eigenvalue | [MINE] |
| μ | म्यू | mean | [MINE] |
| π | पाई | 3.14159… | "एक यूनानी अक्षर π (जिसे 'पाई' पढ़ा जाता है)" [N jhmh112:45] |
| σ | सिग्मा (छोटा) | standard deviation | [N khmh115:1166] |
| Σ | सिग्मा (बड़ा) | sum | [N ihmh114:1452], [N jhmh114:56] |
| Δ | डेल्टा | change | [N khph103:166] |
| ∂ | डेल | partial derivative (a rounded d, not a Greek letter) | [UNVERIFIED] |
| ∇ | नाब्ला | gradient (a sign, not a Greek letter) | [UNVERIFIED] |

**Latin letters** [MINE]: a ए, b बी, c सी, d डी, e ई, f एफ़, g जी, h एच, i आई, j जे, k के, l एल, m एम, n एन, o ओ, p पी, q क्यू, r आर, s एस, t टी, u यू, v वी, w डब्ल्यू, x एक्स, y वाई, z ज़ेड.

Caution [MINE]: some letter names are also Hindi words (के, पी, आई, ई, ओ). So Devanagari letter names belong only in the "ऐसे पढ़िए" line and in the read-aloud text. In every other sentence the letter stays Latin: "x के सापेक्ष y का अवकलज", never "एक्स के सापेक्ष".

---

## 5. Sample paragraphs

Word counts and sentence lengths were checked by script [C]. The numbers inside were computed [C]: 2 × 4 + 3 = 11, 2 × 10 + 3 = 23, 2 ÷ 10 = 0.2, 2⁴ = 16.

### 5.1 Target style

**1. A function machine** (86 words, 10 sentences, longest 14 words)

> एक मशीन की कल्पना कीजिए। इसके भीतर एक नियम छिपा है। आप इसमें एक संख्या डालते हैं और दूसरी ओर से एक संख्या निकलती है। मान लीजिए नियम है ‘दुगुना कीजिए, फिर 3 जोड़िए’। आप 4 डालते हैं, तो 11 निकलता है। आप 10 डालते हैं, तो 23 निकलता है। वही संख्या फिर डालिए, तो वही उत्तर फिर मिलेगा। ऐसी मशीन को गणित में फलन (function) कहते हैं। जो संख्या भीतर जाती है उसे हम x लिखते हैं। जो बाहर आती है उसे y लिखते हैं।

**2. The slope of a line** (81 words, 8 sentences, longest 14)

> एक सीधी सड़क पहाड़ी पर चढ़ रही है। आप 10 मीटर आगे चलते हैं, तो सड़क 2 मीटर ऊपर उठ जाती है। अगले 10 मीटर में वह फिर 2 मीटर उठती है। ऊपर उठने को आगे बढ़ने से भाग दीजिए: 2 ÷ 10 = 0.2 मिलता है। यही संख्या इस सड़क की ढाल (slope) है। ढाल बताती है कि 1 मीटर आगे बढ़ने पर सड़क कितनी ऊपर उठती है। ढाल बड़ी हो, तो चढ़ाई खड़ी है। ढाल 0 हो, तो सड़क समतल है।

**3. Why a model's error falls step by step** (86 words, 10 sentences, longest 14)

> मॉडल पहले एक अनुमान लगाता है। अनुमान और सही उत्तर के अंतर से त्रुटि (error) बनती है। अब मॉडल हर भार के लिए एक बात जाँचता है। इसे थोड़ा बढ़ाने पर त्रुटि बढ़ती है या घटती है? यही उस भार की ढाल है। जिस ओर त्रुटि बढ़ती है, मॉडल भार को उसकी उलटी ओर थोड़ा-सा खिसकाता है। एक कदम में त्रुटि थोड़ी ही घटती है। परंतु मॉडल यही क्रिया हज़ारों बार दोहराता है। हर बार त्रुटि कुछ और घटती है। इसी को हम सीखना कहते हैं।

**4. What a probability of 0.7 means** (89 words, 9 sentences, longest 15)

> मौसम विभाग कहता है कि कल वर्षा की प्रायिकता (probability) 0.7 है। इसका अर्थ यह नहीं है कि कल 70% समय वर्षा होगी। इसका अर्थ है कि ऐसे 100 दिनों में से लगभग 70 दिन वर्षा होती है। प्रायिकता सदैव 0 और 1 के बीच रहती है। 0 का अर्थ है कि घटना कभी नहीं होगी। 1 का अर्थ है कि वह अवश्य होगी। 0.7 इन दोनों के बीच है, परंतु 1 के अधिक पास है। इसलिए छाता साथ रखिए। फिर भी वर्षा न हो, तो आश्चर्य मत कीजिए।

**5. Why 4 bits can hold only 16 values** (85 words, 9 sentences, longest 16)

> एक बिट (bit) एक स्विच जैसा है। वह या तो बंद है या चालू। बंद को हम 0 लिखते हैं और चालू को 1 लिखते हैं। इसलिए एक बिट से 2 ही स्थितियाँ बनती हैं। अब दूसरा बिट जोड़िए। पहले की हर स्थिति के साथ दो विकल्प हैं, तो 2 × 2 = 4 स्थितियाँ बनती हैं। तीसरा बिट इन्हें दुगुना करके 8 कर देता है। चौथा बिट इन्हें 16 कर देता है। इसलिए 4 बिट 0000 से 1111 तक केवल 16 अलग-अलग मान रख सकते हैं।

What these five do: आप and -इए throughout; average 8.6 to 10.1 words a sentence; one term introduced per paragraph, Hindi first and English in brackets; every number in Latin digits; no sentence ends with a digit before the danda; kept words used without fuss (बंद, कदम, हज़ारों, मौसम); native verbs (डालना, निकलना, उठना, घटना, दोहराना).

### 5.2 The same five, written badly

**1. Function machine, as officialese** (96 words in 3 sentences; the first has 44 words)

> फलन की संकल्पना को एक यंत्र के माध्यम से अभिव्यक्त किया जा सकता है, जिसके अंतर्गत एक पूर्व-निर्धारित नियम निहित होता है तथा जिसमें किसी संख्या के प्रविष्ट किए जाने के उपरांत उक्त नियम के अनुप्रयोग द्वारा एक अन्य संख्या की प्राप्ति होती है। उदाहरणार्थ, यदि नियम ‘द्विगुणन के पश्चात् ३ का योग’ हो, तो ४ के निवेशन पर ११ तथा १० के निवेशन पर २३ प्राप्त होगा। उल्लेखनीय है कि समान निवेश हेतु सदैव समान निर्गम ही प्राप्त होता है; अतएव इस प्रकार की व्यवस्था को गणितीय दृष्टि से फलन की संज्ञا दी जाती है।

Faults: nobody is addressed; passive throughout; nouns do the verbs' work (प्राप्ति होती है, निवेशन पर); heavy joiners (के माध्यम से, के अंतर्गत, तथा, हेतु, अतएव, उक्त); Devanagari digits; a semicolon; the term फलन arrives with no English and no plain picture.

**2. Slope, as Hinglish** (79 words)

> तो guys, slope का concept बहुत simple है। Suppose एक road ऊपर जा रही है। आप 10 मीटर forward move करते हो तो road 2 मीटर up हो जाती है। तो slope होगा rise upon run, यानी 2/10 = 0.2. Basically slope हमें बताता है कि line कितनी steep है। अगर slope ज़्यादा है तो line तेज़ी से ऊपर जाएगी, और अगर slope zero है तो line बिलकुल flat रहेगी। Easy है ना? चलो अब इसका formula देख लेते हैं!!

Faults: 26 English words in Latin letters; the Hindi term ढाल never appears; "करते हो", "चलो" (तुम-level speech); यानी, अगर, ज़्यादा, बिलकुल; a full stop instead of a danda; exclamation marks; chatty fillers (तो guys, Basically, Easy है ना).

**3. Error falling, as a passive report** (81 words in 3 sentences)

> प्रतिरूप द्वारा सर्वप्रथम एक पूर्वानुमान प्रस्तुत किया जाता है, तत्पश्चात् पूर्वानुमानित मान एवं वास्तविक मान के मध्य विद्यमान अंतर का परिकलन कर त्रुटि का निर्धारण किया जाता है। तदुपरांत प्रत्येक भार के सापेक्ष त्रुटि की प्रवणता का अभिकलन किया जाता है तथा प्रवणता की विपरीत दिशा में भारों का अल्प समायोजन संपादित किया जाता है। उक्त प्रक्रिया की सहस्रों बार पुनरावृत्ति किए जाने के फलस्वरूप त्रुटि में क्रमिक ह्रास परिलक्षित होता है, जिसे अधिगम की संज्ञा से अभिहित किया जाता है।

Faults: six passives; 26 to 28 words a sentence; a rare word where a plain one exists (प्रतिरूप for मॉडल, सहस्रों for हज़ारों, ह्रास for घटना, अधिगम for सीखना); rare terms unexplained (सापेक्ष, प्रवणता, अभिकलन); no example, no reader.

**4. Probability, as street Hinglish with Urdu words** (88 words)

> मान लो weather department बोलता है कि कल बारिश की probability 0.7 है। इसका मतलब ये नहीं है कि कल 70% टाइम बारिश होगी। मतलब ये है कि ऐसे 100 दिनों में से तकरीबन 70 दिन बारिश होती है। Probability हमेशा 0 और 1 के बीच में रहती है। 0 मतलब event कभी नहीं होगा, 1 मतलब पक्का होगा। तो 0.7 का मतलब है कि chances काफ़ी ज़्यादा हैं, लेकिन कोई guarantee नहीं है। इसलिए छाता ज़रूर ले जाना, वरना बाद में मत कहना कि बताया नहीं था!

Faults: "मान लो", "ले जाना", "मत कहना" (तुम-level); the Hindi term प्रायिकता never appears; बारिश, मतलब, तकरीबन, हमेशा, काफ़ी, ज़्यादा, लेकिन, ज़रूर, वरना where the site's words are वर्षा, अर्थ, लगभग, सदैव, बहुत, अधिक, परंतु, अवश्य, नहीं तो; "ये" for यह; English nouns (event, chances, guarantee); a joke that talks down to the reader.

**5. Bits, as one endless sentence** (80 words in 1 sentence)

> चूँकि द्विआधारी अंक, जिसे आंग्ल भाषा में बिट कहा जाता है, केवल दो ही अवस्थाओं, यथा ० एवं १, को धारण करने में सक्षम होता है, अतः प्रत्येक अतिरिक्त द्विआधारी अंक के समावेशन से संभावित संयोजनों की संख्या द्विगुणित होती जाती है, जिसके परिणामस्वरूप ४ द्विआधारी अंकों द्वारा निरूपित किए जा सकने वाले विशिष्ट मानों की अधिकतम संख्या २ × २ × २ × २ अर्थात् १६ तक ही सीमित रहती है तथा सत्रहवें मान के निरूपण हेतु कोई स्थान शेष नहीं रहता।

Faults: one sentence of 80 words with five joined clauses (चूँकि … अतः … जिसके परिणामस्वरूप … तथा); Devanagari digits; the familiar word बिट replaced by a five-syllable phrase; यथा, एवं, हेतु, द्वारा; no picture (no switch), no steps (2, 4, 8, 16).

---

## 6. Twelve quick tests for any Hindi paragraph

A reviewer answers yes or no. Tests marked [script] can be run by a small script; the patterns are in 6.1.

1. **Address.** Does every instruction end in -इए, with no करो, करें, देखो, मान लो, तुम? [script]
2. **Length.** Is every sentence 18 words or fewer, and the paragraph average 12 or fewer? Is the block 45 words or fewer? [script]
3. **One idea.** Does each sentence have one main verb and at most one of कि, जो, जब, यदि, क्योंकि? No semicolon, no clause chain with तथा or एवं?
4. **Active voice.** Is the text free of "किया जाता है", "की जाती है", "के द्वारा"? (कहलाता है is fine.) [script, then a human look]
5. **Word lists.** No word from the right-hand column of 2.1 and of 2.4? No stiff replacement of a word from 2.2 or 2.3? [script]
6. **English.** Do Latin letters appear only as variables and formulas, as the bracketed English term right after a Hindi term, and as the allowed names (AI, GPU, YouTube, GB …)? Is every Devanagari-spelled English word in the glossary? [script]
7. **Terms.** Does each technical term, the first time in this lesson, have its English in brackets and a plain gloss beside it? Is it spelled exactly as in the glossary, and is it the only name used for that thing?
8. **Numbers.** Only the digits 0 to 9? Indian grouping (1,00,000)? A leading zero before a decimal point? % right after the number, ₹ right before it? A big number in लाख, करोड़, अरब, with million or billion at most once in brackets? [script]
9. **Punctuation and spelling.** A danda at each sentence end, and none right after a digit or a Latin letter? Nukta only on ज़ and फ़? गए, लिए, कीजिए (not गये, लिये, कीजिये)? अंतर, बिंदु (not अन्तर, बिन्दु)? कहाँ, जाँच with chandrabindu? Real −, ×, ÷? [script]
10. **Formula lines.** Does every formula have an "ऐसे पढ़िए" line built from section 4 and an "अर्थ" line? Is every symbol in it explained?
11. **Agreement.** Do adjectives and verbs match the gender list of 1.6 (ढाल बड़ी है, अवकलज बड़ा है, त्रुटि घटती है, मान बढ़ता है)? Is the reader's gender left unmarked?
12. **Read it aloud.** Can each sentence be said in one breath? Would an adult who left maths after class 8 know every word, or find it explained? Is the tone that of a respectful teacher, with no childish praise and no exclamation mark? Do the numbers in the paragraph match the plan's table of correct numbers?

### 6.1 Patterns for the scripted tests [MINE; tried only on the ten sample paragraphs of section 5]

| Test | Pattern (JavaScript regular expression) | Meaning of a hit |
|---|---|---|
| 1 | `तुम|तुम्ह|(करो|देखो|लो|दो|जाओ)(?![\u0900-\u097F])` | तुम-level speech |
| 1 | `(करें|देखें|लिखें|चुनें|खोलें|दबाएँ|बताएँ)(?![\u0900-\u097F])` | -एँ form; allowed only after आइए or हम |
| 2 | split on `[।?!]`; count pieces that match `[0-9A-Za-z\u0900-\u097F]` | more than 18 is a fault |
| 4 | `(या|ए|ई|ी) (जाता|जाती|जाते) (है|हैं)|द्वारा` | likely passive; a human decides ("उठ जाती है" is not passive) |
| 5 | the right-hand words of 2.1 and 2.4, each between `(?<![\u0900-\u097F])` and `(?![\u0900-\u097F])` | avoided word |
| 6 | `[A-Za-z]{2,}` not on the allow-list and not inside brackets right after a Devanagari word | stray English |
| 8 | `[\u0966-\u096F]` | Devanagari digit |
| 8 | `\d{1,3}(,\d{3}){2,}` | international grouping (1,000,000) |
| 8 | `(?<![0-9])\.\d` | decimal without a leading zero |
| 9 | `[0-9A-Za-z]\s?।` | danda right after a digit or a Latin letter |
| 9 | `[\u0900-\u097F]\.(\s|$)` | full stop used as a sentence end |
| 9 | `[\u0958-\u095A]|[कखग]\u093C` | nukta on क, ख, ग |
| 9 | `ि?ये(?![\u0900-\u097F])` after गय, लिय, दिय, किय, चाहिय, कीजिय | य form |
| 9 | `ङ्[कखगघ]|ञ्[चछजझ]|ण्[टठडढ]|न्[तथदध]|म्[पफबभ]` | half nasal where the site writes an anusvara |
| 9 | `\d\s?[-xX*]\s?\d` | hyphen, letter x or asterisk used as a maths sign |

---

## 7. Points the glossary must settle (found while writing this guide)

These are places where one word would otherwise carry two meanings, or one thing two names. Evidence is from NCERT counts [C] unless marked.

1. **प्रयोग** is a section name (the experiment). So "to use" must be उपयोग everywhere, although NCERT uses प्रयोग for both (954).
2. **संकेत** is the hint button, as in NCERT exercises. So a symbol is प्रतीक, a plus or minus sign is चिह्न, and notation is संकेतन.
3. **भाग** is both "part" of the course and division. NCERT lives with this too. Never use हिस्सा to escape it; the context (भाग 2; भाग दीजिए) is enough.
4. **गति, चाल, वेग.** The UI says गति for animation speed. NCERT physics keeps गति for motion, चाल for speed and वेग for velocity (चाल: की 135; "तात्कालिक वेग" in class 11 maths). Lessons 2.1 and 2.7 need one word for the speed of the auto-rickshaw.
5. **ढाल, प्रवणता, झुकाव.** NCERT class 11: "रेखा की ढाल (Slope of a line)", झुकाव for inclination [N khmh110:140-158]. Class 12 uses प्रवणता for the steepness of a curve (54). The brief uses ढाल for slope and प्रवणता for gradient. Keep exactly that split. ढाल is feminine.
6. **मान and मूल्य.** मान is the value of x; मूल्य or दाम is a price.
7. **माध्य and औसत.** NCERT maths says माध्य (382); statistics for economics says both. औसत has no settled gender.
8. **आलेख and ग्राफ़.** NCERT maths 6 to 12: आलेख 468, ग्राफ 109.
9. **सूचकांक** (the brief's word for the index of a sum, lesson 1.5) means "index number" in NCERT statistics (205 hits). It is not taught on this site, so the clash is harmless, but the word needs a gloss.
10. **त्रुटि and हानि** are two different things in part 6 (error; loss). Never write नुकसान or गलती for either.
11. **सीखना and प्रशिक्षण.** सीखना (native) for "to learn"; प्रशिक्षण (NCERT 30) for "training". Not अधिगम.
12. **Brief against NCERT:** प्रत्याशित मान (brief) and प्रत्याशा (NCERT); समाकल (brief) and समाकलन (NCERT); स्मृति (brief) and मेमोरी (NCERT computers, 148); शृंखला (brief) and श्रृंखला (NCERT). The brief wins; the glossary may note the NCERT form.
13. **आँकड़े** is NCERT's word for data (318); डेटा appears only in the computer book (297). The UI label above uses आँकड़े.
14. **सिग्मा**, not सिगमा. **दुगुना**, not दोगुना.

---

## 8. What was checked, and how

Scripts (all under `<scratch>/research/hindi-style-tmp/scripts/`):

| Check | Script | Result |
|---|---|---|
| Word counts in NCERT, nukta ignored | `count_words.py` with `words1.json` to `words7.json` | corpus: maths 8 to 12 = 442,427 tokens; statistics 11 + physics 11 = 160,170; computers 11 = 106,374 |
| Imperative and connective counts | `phrases.py` | section 1 |
| Sentence length per class | `sentlen.py` | medians 13, 14, 14, 15, 16 for classes 8 to 12 |
| Gender, "का / की / के + noun" | `gender.py`, `gender2.py` | section 1.6 |
| Nukta use | `nukta.py` | R25 |
| Origin of 230 words in Platts | `platts_lookup.py`, `platts_find.py`, `platts_grep.py` on the StarDict file from `github.com/indic-dict/stardict-urdu` (56,277 entries) | tables 2.1 to 2.3 |
| Sanskrit side attested | `mw_check.py` on `sources/mw.txt` (194,083 headwords) | 140 of 154 checked words are headwords; the others are modern compounds |
| Number formats | Node 22.24.0, ICU 78.3 | R28 to R33 |
| UI label widths | `measure.py`, HarfBuzz (uharfbuzz 0.57.0), six fonts from fonts.gstatic.com | section 3; results in `hindi-style-tmp/label_widths_16.json` |
| Sample paragraphs | `check_samples.py` | section 5 |

Not checked, and why:
- **Classroom readings with English words** (डी वाई बाई डी एक्स, एफ़ डैश एक्स, एक्स स्क्वेयर, बटा, अंडर रूट, लॉग, लिमिट, इंटीग्रल, एम बाई एन, ट्रांसपोज़, गिवन, वाई हैट, डेल, नाब्ला, म्यू, लैम्डा, ईटा): no source reachable; a web search gave nothing usable; no video transcript exists in the research folders.
- **CSTT learners' glossary**: site blocked; the OCR copies are unreadable.
- **Platts origin** for दोबारा, दिलचस्प, मुनाफ़ा, माफ़, दर्जा, फ़िलहाल: not found under the spellings tried. For कुल the file shows the letter S on an entry that looks Arabic.
- **Browsers**: number formatting was run in Node only. Label widths are HarfBuzz advances, not a browser layout, and the site's font is not chosen yet.
- **NCERT quotes**: the symbols inside them were restored by me from garbled OCR. The Hindi words can be rechecked at the file and line given.
