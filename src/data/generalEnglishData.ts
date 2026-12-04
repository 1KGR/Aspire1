/**
 * ASPIRE1 — TNPSC GROUP 2/2A GENERAL ENGLISH 100/100 MASTER VAULT DATA
 *
 * Authored strictly as per the official TNPSC Group 2/2A Preliminary Syllabus
 * (General English Part A: Grammar, Part B: Poetry & Figures of Speech,
 *  Part C: Literary Works, Biographies & Author Origins).
 */

export type EnglishPart = 'PART_A_GRAMMAR' | 'PART_B_POETRY' | 'PART_C_LITERATURE';

export interface GrammarRuleTopic {
  id: string;
  topicTitleEn: string;
  topicTitleTa: string;
  ruleExplanationEn: string;
  ruleExplanationTa: string;
  examples: {
    questionPattern: string;
    correctSentence: string;
    commonErrorTrap: string;
    explanation: string;
  }[];
  tnpscWeightage: string;
}

export interface PrescribedPoem {
  id: string;
  poemTitle: string;
  poet: string;
  poetNationality: string;
  stanzaExcerpt: string;
  rhymeScheme: string;
  figuresOfSpeech: {
    line: string;
    figureName: string;
    explanation: string;
  }[];
  underlyingTheme: string;
  tnpscRelevance: string;
}

export interface GeneralEnglishQuizItem {
  id: string;
  syllabusPart: EnglishPart;
  questionText: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  examAppearance: string;
}

export const TNPSC_GRAMMAR_RULES: GrammarRuleTopic[] = [
  {
    id: 'question-tags',
    topicTitleEn: 'Question Tags Master Rules & Traps',
    topicTitleTa: 'வினா இணைப்புகள் (Question Tags) விதிமுறைகள்',
    ruleExplanationEn: 'A positive statement takes a negative tag; a negative statement takes a positive tag. Pronouns must match subject. Modal auxiliaries are retained.',
    ruleExplanationTa: 'நேர்மறை வாக்கியத்திற்கு எதிர்மறை Tag; எதிர்மறை வாக்கியத்திற்கு நேர்மறை Tag அமைய வேண்டும்.',
    examples: [
      {
        questionPattern: 'I am a teacher, _______?',
        correctSentence: "I am a teacher, aren't I?",
        commonErrorTrap: "am not I? or amn't I? (Grammatically incorrect in English)",
        explanation: 'For "I am", the standard negative question tag is always "aren\'t I?".',
      },
      {
        questionPattern: "Let's go for a walk, _______?",
        correctSentence: "Let's go for a walk, shall we?",
        commonErrorTrap: "will we? or won't we?",
        explanation: 'Any suggestion starting with "Let\'s" (Let us) always takes the tag "shall we?".',
      },
      {
        questionPattern: 'Nobody called on you yesterday, _______?',
        correctSentence: 'Nobody called on you yesterday, did they?',
        commonErrorTrap: "didn't they? or did he?",
        explanation: '"Nobody / None / Neither" are negative in sense, so the tag must be positive. Indefinite pronouns take the plural pronoun "they".',
      },
      {
        questionPattern: 'She rarely visits her hometown, _______?',
        correctSentence: 'She rarely visits her hometown, does she?',
        commonErrorTrap: "doesn't she?",
        explanation: 'Words like "rarely, seldom, scarcely, hardly, barely" carry negative meaning, requiring a positive tag ("does she?").',
      },
    ],
    tnpscWeightage: 'Guaranteed 2 to 3 Questions in Group 2/2A Prelims',
  },
  {
    id: 'subject-verb-agreement',
    topicTitleEn: 'Concord (Subject-Verb Agreement) Traps',
    topicTitleTa: 'எழுவாய்-பயனிலை உடன்பாடு (Subject-Verb Agreement)',
    ruleExplanationEn: 'Singular subjects take singular verbs; plural subjects take plural verbs. Special connective phrases do not alter the number of the primary subject.',
    ruleExplanationTa: 'ஒருமை எழுவாய் ஒருமை வினையையும், பன்மை எழுவாய் பன்மை வினையையும் ஏற்கும்.',
    examples: [
      {
        questionPattern: 'The Chairman, along with the directors, _______ attended the meeting.',
        correctSentence: 'The Chairman, along with the directors, has attended the meeting.',
        commonErrorTrap: 'have attended (Thinking directors makes it plural)',
        explanation: 'When subjects are connected by "as well as, along with, together with, with, in addition to", the verb agrees strictly with the FIRST subject ("The Chairman" = singular).',
      },
      {
        questionPattern: 'Neither the teacher nor the students _______ present in the lab.',
        correctSentence: 'Neither the teacher nor the students were present in the lab.',
        commonErrorTrap: 'was present',
        explanation: 'When subjects are joined by "Either... or" or "Neither... nor", the verb agrees with the CLOSER / LATTER subject ("the students" = plural).',
      },
      {
        questionPattern: 'He is one of the players who _______ selected for the state team.',
        correctSentence: 'He is one of the players who have been selected for the state team.',
        commonErrorTrap: 'has been selected',
        explanation: 'In the construction "one of the + plural noun + relative pronoun (who/which/that)", the verb agrees with the plural antecedent ("players"), so it takes a plural verb.',
      },
      {
        questionPattern: 'Ten thousand rupees _______ a handsome amount for a student.',
        correctSentence: 'Ten thousand rupees is a handsome amount for a student.',
        commonErrorTrap: 'are a handsome amount',
        explanation: 'Specific sums of money, periods of time, or distances are considered as a single collective unit, requiring a singular verb.',
      },
    ],
    tnpscWeightage: 'Guaranteed 3 to 4 Questions in Group 2/2A Prelims',
  },
  {
    id: 'degrees-of-comparison',
    topicTitleEn: 'Degrees of Comparison & Inter-conversion',
    topicTitleTa: 'ஒப்பீட்டு நிலைகள் (Degrees of Comparison)',
    ruleExplanationEn: 'Positive Degree (as... as), Comparative Degree (er / more ... than), Superlative Degree (the ... est / most). Beware of "any other" vs "all other".',
    ruleExplanationTa: 'தன் ஒப்பீடு, இருபொருள் ஒப்பீடு மற்றும் பலபொருள் ஒப்பீடு மாற்றங்கள்.',
    examples: [
      {
        questionPattern: 'No other metal is as heavy as lead. (Change to Comparative)',
        correctSentence: 'Lead is heavier than any other metal.',
        commonErrorTrap: 'Lead is heavier than all metal. (Missing "other")',
        explanation: '"No other" in positive transforms to "comparative + than any other + singular noun" or "than all other + plural nouns".',
      },
      {
        questionPattern: 'Very few kings in India were as great as Ashoka. (Change to Superlative)',
        correctSentence: 'Ashoka was one of the greatest kings in India.',
        commonErrorTrap: 'Ashoka was the greatest king. (Must use "one of the" because the positive has "Very few")',
        explanation: '"Very few" in Positive degree corresponds to "one of the + superlative + plural noun".',
      },
      {
        questionPattern: 'He is junior _______ me in the department.',
        correctSentence: 'He is junior to me in the department.',
        commonErrorTrap: 'junior than me',
        explanation: 'Latin comparatives ending in "-ior" (senior, junior, superior, inferior, prior, anterior, posterior) take "to", NOT "than".',
      },
    ],
    tnpscWeightage: 'Guaranteed 2 Questions in Group 2/2A Prelims',
  },
  {
    id: 'active-passive-voice',
    topicTitleEn: 'Active and Passive Voice Transformation',
    topicTitleTa: 'செய்வினை & செயப்பாட்டு வினை மாற்றங்கள்',
    ruleExplanationEn: 'Subject and Object swap positions. The verb takes its appropriate form of "be" + Past Participle (V3). Imperatives use "Let + object + be + V3".',
    ruleExplanationTa: 'எழுவாய் மற்றும் செயப்படுபொருள் இடமாற்றம்; வினையானது V3 வடிவத்தை ஏற்கும்.',
    examples: [
      {
        questionPattern: 'Shut the window at once. (Change to Passive)',
        correctSentence: 'Let the window be shut at once.',
        commonErrorTrap: 'The window should be shut. / You shut the window.',
        explanation: 'For imperative orders/commands, the standard passive form is: "Let + object + be + past participle".',
      },
      {
        questionPattern: 'Who wrote the Gitanjali? (Change to Passive)',
        correctSentence: 'By whom was the Gitanjali written?',
        commonErrorTrap: 'Who was written the Gitanjali?',
        explanation: 'Interrogatives starting with "Who" transform into "By whom + auxiliary + subject + V3?".',
      },
      {
        questionPattern: 'They are constructing a new bridge over the river.',
        correctSentence: 'A new bridge is being constructed over the river.',
        commonErrorTrap: 'A new bridge was constructed.',
        explanation: 'Present Continuous Active (is/are + V-ing) changes to Present Continuous Passive (is/are + being + V3).',
      },
    ],
    tnpscWeightage: 'Guaranteed 2 to 3 Questions in Group 2/2A Prelims',
  },
];

export const TNPSC_PRESCRIBED_POEMS: PrescribedPoem[] = [
  {
    id: 'psalm-of-life',
    poemTitle: 'A Psalm of Life',
    poet: 'Henry Wadsworth Longfellow',
    poetNationality: 'American',
    stanzaExcerpt: `Tell me not, in mournful numbers,
Life is but an empty dream!
For the soul is dead that slumbers,
And things are not what they seem.
...
Lives of great men all remind us
We can make our lives sublime,
And, departing, leave behind us
Footprints on the sands of time;`,
    rhymeScheme: 'abab',
    figuresOfSpeech: [
      {
        line: 'Life is but an empty dream!',
        figureName: 'Metaphor',
        explanation: 'Life is directly compared to an empty dream without using "like" or "as".',
      },
      {
        line: 'Footprints on the sands of time;',
        figureName: 'Metaphor',
        explanation: 'Lasting exemplary deeds and achievements are compared to footprints left upon the beach sands of history.',
      },
      {
        line: 'In the world’s broad field of battle, In the bivouac of Life,',
        figureName: 'Metaphor',
        explanation: 'The world is compared to a broad battlefield, and human existence to an army bivouac (temporary encampment).',
      },
      {
        line: 'Be not like dumb, driven cattle!',
        figureName: 'Simile',
        explanation: 'Comparison between unthinking humans and mute cattle using the word "like".',
      },
    ],
    underlyingTheme: 'Optimism, action in the living present, and enduring legacy through dedicated purposeful work.',
    tnpscRelevance: 'One of the most frequently tested poems in TNPSC Group 2/2A with 4-5 questions on lines and figures of speech.',
  },
  {
    id: 'stopping-by-woods',
    poemTitle: 'Stopping by Woods on a Snowy Evening',
    poet: 'Robert Frost',
    poetNationality: 'American',
    stanzaExcerpt: `Whose woods these are I think I know.
His house is in the village though;
He will not see me stopping here
To watch his woods fill up with snow.
...
The woods are lovely, dark and deep,
But I have promises to keep,
And miles to go before I sleep,
And miles to go before I sleep.`,
    rhymeScheme: 'aaba bbcb ccdc dddd',
    figuresOfSpeech: [
      {
        line: 'My little horse must think it queer',
        figureName: 'Personification',
        explanation: 'The little horse is given human mental attributes of thinking and wondering.',
      },
      {
        line: 'To watch his woods fill up with snow.',
        figureName: 'Alliteration & Imagery',
        explanation: 'Repetition of the "w" consonant sound in "watch his woods". Visual sensory imagery of winter snow.',
      },
      {
        line: 'And miles to go before I sleep, / And miles to go before I sleep.',
        figureName: 'Repetition & Metaphor',
        explanation: 'The exact repetition emphasizes the dual meaning: physical distance before rest, and duties to accomplish before death.',
      },
    ],
    underlyingTheme: 'The allure of peaceful nature versus the call of human social duty and lifelong commitments.',
    tnpscRelevance: 'Jawaharlal Nehru kept the last stanza of this poem on his writing desk until his death; highly tested in TNPSC!',
  },
  {
    id: 'the-river',
    poemTitle: 'The River',
    poet: 'Caroline Ann Bowles',
    poetNationality: 'British',
    stanzaExcerpt: `River, river, little river!
Bright you sparkle on your way;
O’er the yellow pebbles dancing,
Through the flowers and foliage glancing,
Like a child at play.
...
River, river, headlong river!
Down you dash into the sea;
Sea that line hath never sounded,
Sea that sail hath never rounded,
Like eternity.`,
    rhymeScheme: 'abccb',
    figuresOfSpeech: [
      {
        line: 'Like a child at play.',
        figureName: 'Simile',
        explanation: 'The dancing playful movement of the young river is directly compared to a child at play using "like".',
      },
      {
        line: 'O’er the yellow pebbles dancing,',
        figureName: 'Personification',
        explanation: 'The inanimate flowing water is described as "dancing", an action performed by sentient beings.',
      },
      {
        line: 'Sea that sail hath never rounded, Like eternity.',
        figureName: 'Simile & Symbolism',
        explanation: 'The boundless endless sea is compared to eternity (death and timelessness).',
      },
    ],
    underlyingTheme: 'The river’s journey from mountain spring to the boundless ocean mirrors human life from childhood to eternity.',
    tnpscRelevance: 'Questions on matching river stages (childhood, youth, adulthood, eternity) are recurring TNPSC patterns.',
  },
  {
    id: 'no-men-are-foreign',
    poemTitle: 'No Men Are Foreign',
    poet: 'James Kirkup',
    poetNationality: 'British',
    stanzaExcerpt: `Remember, no men are strange, no countries foreign
Beneath all uniforms, a single body breathes
Like ours: the land our brothers walk upon
Is earth like this, in which we all shall lie.
...
Let us remember, whenever we are told
To hate our brothers, it is ourselves
That we shall dispossess, betray, condemn.`,
    rhymeScheme: 'Free Verse',
    figuresOfSpeech: [
      {
        line: 'Beneath all uniforms, a single body breathes / Like ours',
        figureName: 'Metaphor & Simile',
        explanation: 'Soldiers wearing different military uniforms are shown to be identical human beings sharing one common breath.',
      },
      {
        line: 'In which we all shall lie.',
        figureName: 'Metaphor',
        explanation: '"Shall lie" is a metaphor for death and burial in the common mother earth.',
      },
      {
        line: 'Our hells of fire and dust outrage the innocence of air',
        figureName: 'Metaphor & Personification',
        explanation: 'Modern warfare explosions are called "hells of fire and dust", and air is attributed the human quality of "innocence".',
      },
    ],
    underlyingTheme: 'Universal brotherhood, anti-war pacifism, and the indivisible unity of all humanity.',
    tnpscRelevance: 'Part B question staple on poetic lines and pacifist ideology.',
  },
];

export const TNPSC_ENGLISH_QUIZ: GeneralEnglishQuizItem[] = [
  {
    id: 'eq-1',
    syllabusPart: 'PART_A_GRAMMAR',
    questionText: 'Select the correct question tag: "Nobody answered the door, _______?"',
    options: ["didn't they?", 'did they?', "wasn't it?", 'did he?'],
    correctIndex: 1,
    explanation: '"Nobody" gives the sentence a negative meaning, so the tag must be positive ("did"). Indefinite pronouns like nobody take "they" as the tag pronoun, giving "did they?".',
    examAppearance: 'TNPSC Group 2 Prelims 2022',
  },
  {
    id: 'eq-2',
    syllabusPart: 'PART_B_POETRY',
    questionText: 'Identify the figure of speech in the line: "Life is but an empty dream!" from Longfellow’s poem.',
    options: ['Simile', 'Metaphor', 'Personification', 'Oxymoron'],
    correctIndex: 1,
    explanation: 'Life is directly compared to an empty dream without the use of comparing words such as "like" or "as", making it a Metaphor.',
    examAppearance: 'TNPSC Group 2/2A 2022 & Group 4 2019',
  },
  {
    id: 'eq-3',
    syllabusPart: 'PART_A_GRAMMAR',
    questionText: 'Fill in the blank with the appropriate preposition: "The senior officer was superior _______ his colleagues in administrative experience."',
    options: ['than', 'to', 'from', 'above'],
    correctIndex: 1,
    explanation: 'Latin comparative adjectives ending in "-ior" (superior, inferior, senior, junior, prior) are followed by the preposition "to", not "than".',
    examAppearance: 'TNPSC Group 2 Prelims 2018',
  },
  {
    id: 'eq-4',
    syllabusPart: 'PART_C_LITERATURE',
    questionText: 'Which American poet’s famous lines "And miles to go before I sleep" were kept on the working desk of India’s first Prime Minister Jawaharlal Nehru?',
    options: ['H.W. Longfellow', 'Walt Whitman', 'Robert Frost', 'Ralph Waldo Emerson'],
    correctIndex: 2,
    explanation: 'Jawaharlal Nehru kept handwritten lines from Robert Frost’s poem "Stopping by Woods on a Snowy Evening" on his bedside desk.',
    examAppearance: 'TNPSC Group 2 2015 & Group 2A 2017',
  },
  {
    id: 'eq-5',
    syllabusPart: 'PART_A_GRAMMAR',
    questionText: 'Choose the correct passive voice: "Let the door be opened."',
    options: ['Open the door.', 'You must open the door.', 'The door is opened.', 'He opened the door.'],
    correctIndex: 0,
    explanation: '"Let the door be opened" is the passive form of the imperative command "Open the door."',
    examAppearance: 'TNPSC Group 2A 2016',
  },
];
