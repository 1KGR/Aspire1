/**
 * ASPIRE1 — 12-YEAR PYQ FORENSIC TREND ENGINE TYPES (2014–2026)
 * Models micro-topic recurrence, examiner probability forecasts, question archetypes,
 * and cognitive trap patterns for all 10 TNPSC General Studies units.
 */

export type PyqExamCadre = 'ALL' | 'GROUP_1' | 'GROUP_2' | 'GROUP_4';

export type ExaminerYieldTier =
  | 'ULTRA_HIGH'  // 5+ recurring appearances in 12 years (Mandatory revision)
  | 'HIGH'        // 3-4 appearances (Predictable frequency)
  | 'MODERATE'    // 2 appearances (Cyclic or secondary)
  | 'CYCLIC'      // Appears on alternate recruitment cycles
  | 'COLD';       // <= 1 appearance (Low priority)

export type QuestionArchetype =
  | 'CHRONOLOGY_ORDER'    // Arrange historical events / tenure in chronological order
  | 'MATCH_PAIRS'         // Match Column I with Column II (e.g. Article with Provision)
  | 'NEGATIVE_ASSERTION'  // "Which of the following is NOT correct?" trap
  | 'ASSERTION_REASON'    // Assertion (A) and Reason (R) validation
  | 'FACTUAL_STATUTE'     // Specific constitutional amendment, act year, or numerical data
  | 'CONCEPTUAL_THEORY';  // Applied reasoning and principles

export interface CommonExaminerTrap {
  trapNameEn: string;
  trapNameTa: string;
  patternDescriptionEn: string;
  patternDescriptionTa: string;
  avoidanceStrategyEn: string;
  avoidanceStrategyTa: string;
}

export interface PyqSampleQuestion {
  stemEn: string;
  stemTa: string;
  year: number;
  cadre: string;
  options: {
    key: string;
    textEn: string;
    textTa: string;
  }[];
  correctAnswer: string;
  rationaleEn: string;
  rationaleTa: string;
}

export interface MicroTopicForensic {
  id: string;
  unitNumber: number; // 1 to 10
  unitNameEn: string;
  unitNameTa: string;
  topicNameEn: string;
  topicNameTa: string;
  subtopic: string;
  yearsAppeared: number[]; // e.g. [2014, 2017, 2019, 2022, 2024]
  totalOccurrences: number;
  yieldTier: ExaminerYieldTier;
  repeatProbabilityPercent: number; // 0 to 100
  primaryArchetype: QuestionArchetype;
  archetypeDistribution: {
    archetype: QuestionArchetype;
    percentage: number;
  }[];
  traps: CommonExaminerTrap[];
  sampleQuestion: PyqSampleQuestion;
  highYieldSamacheerChapters: string[];
}

export interface UnitWeightageSummary {
  unitNumber: number;
  unitNameEn: string;
  unitNameTa: string;
  historicalTrend: {
    year: number;
    questionCount: number;
  }[];
  tenYearAverage: number;
  expected2026Questions: number;
  topRecurringTopic: string;
  dominantArchetype: QuestionArchetype;
}

export interface PyqForensicFilter {
  cadre: PyqExamCadre;
  unitNumber: number | null; // null for all units
  yieldTier: ExaminerYieldTier | 'ALL';
  archetype: QuestionArchetype | 'ALL';
  searchQuery: string;
}
