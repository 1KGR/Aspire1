/**
 * ASPIRE1 — COMPULSORY TAMIL ELIGIBILITY TEST (STAGE 22)
 * TYPE DEFINITIONS & BLUEPRINT
 * Government of Tamil Nadu G.O. (Ms.) No. 133 Standard: Mandatory 40% (60/150) Qualifying Threshold
 */

export type TamilPartCategory =
  | 'Part A: Grammar (இலக்கணம்)'
  | 'Part B: Literature (இலக்கியம்)'
  | 'Part C: Scholars (அறிஞர்களும் தொண்டும்)';

export type TamilQuestionTopic =
  | 'சந்திப்பிழை'
  | 'மரபுப் பிழைகள்'
  | 'பிறமொழிச் சொற்கள்'
  | 'பிரித்தெழுதுக / சேர்த்தெழுதுக'
  | 'எதிர்ச்சொல்'
  | 'ஓரெழுத்து ஒருமொழி'
  | 'வேர்ச்சொல்'
  | 'அகரவரிசை'
  | 'வினை வகைகள்'
  | 'கலைச்சொற்கள்'
  | 'திருக்குறள்'
  | 'அறநூல்கள்'
  | 'கம்பராமாயணம்'
  | 'எட்டுத்தொகை & பத்துப்பாட்டு'
  | 'ஐம்பெருங்காப்பியங்கள்'
  | 'பக்தி & சிற்றிலக்கியங்கள்'
  | 'பாரதியார் & பாரதிதாசன்'
  | 'உ.வே.சா & தமிழறிஞர்கள்'
  | 'தனித்தமிழ் இயக்கம் & சீர்திருத்தவாதிகள்'
  | 'வெளிநாட்டு தமிழறிஞர்கள்';

export interface TamilQuestionOption {
  id: 'A' | 'B' | 'C' | 'D' | 'E';
  textTa: string;
  textEn: string;
}

export interface TamilQuestion {
  id: string;
  part: TamilPartCategory;
  topic: TamilQuestionTopic;
  questionTa: string;
  questionEn: string;
  options: TamilQuestionOption[];
  correctOption: 'A' | 'B' | 'C' | 'D' | 'E';
  explanationTa: string;
  explanationEn: string;
  grammaticalRule?: string;
  samacheerCitation: string; // e.g. "10th Std Tamil Unit 3"
}

export interface TamilSectionScore {
  part: TamilPartCategory;
  attempted: number;
  correct: number;
  wrong: number;
  optionE: number;
  marksObtained: number;
  maxMarks: number;
  accuracyRate: number;
}

export interface TamilDiagnosticResult {
  totalQuestions: number;
  attempted: number;
  correctCount: number;
  wrongCount: number;
  optionECount: number;
  rawMarks: number; // each question 1.5 marks
  maxMarks: number; // 150 marks for standard test, or proportional
  percentage: number;
  isQualified: boolean; // >= 40%
  qualifyingThreshold: number; // 40%
  partBreakdown: Record<string, TamilSectionScore>;
  weakTopics: TamilQuestionTopic[];
  strongTopics: TamilQuestionTopic[];
  prescribedRemediation: {
    unitTitle: string;
    actionTa: string;
    actionEn: string;
    samacheerBook: string;
  }[];
  timestamp: string;
}

export interface SandhiRuleItem {
  id: string;
  ruleType: 'VALLINAM_MIGUM' | 'VALLINAM_MIGAADHU';
  titleTa: string;
  titleEn: string;
  formula: string;
  explanationTa: string;
  explanationEn: string;
  examples: {
    correct: string;
    incorrect: string;
    explanationTa: string;
  }[];
}

export interface AdminGlossaryTerm {
  id: string;
  englishTerm: string;
  officialTamilTerm: string;
  commonMistakeTa: string;
  departmentContext: string;
  exampleSentenceTa: string;
  exampleSentenceEn: string;
}

export interface LiteratureScholarItem {
  id: string;
  nameTa: string;
  nameEn: string;
  eraOrPeriod: string;
  distinguishedTitles: string[]; // e.g. 'தமிழ்த்தாத்தா', 'திராவிட சாஸ்திரி'
  majorWorks: string[];
  keyQuotes: string[];
  examSignificanceTa: string;
}
