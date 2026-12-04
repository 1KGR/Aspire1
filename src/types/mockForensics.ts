/**
 * ASPIRE1 — MOCK EXAM FORENSIC & 30-DAY RANK BOOSTER TYPES (STAGE 20)
 * Institutional types for cognitive error taxonomy, OMR pacing analysis,
 * Option E penalty protection, and chronological 30-day remediation protocols.
 */

export type CognitiveErrorCategory =
  | 'EXAMINER_TRAP'         // Fell for negative qualifiers ("NOT true", "Inappropriate pair", boundary traps)
  | 'FOUNDATIONAL_GAP'      // Missing prerequisite textbook fact or constitutional article
  | 'TIME_PANIC'            // Rushed in <15s or under final minutes distress
  | 'OPTION_E_HESITATION'   // Blind guess resulting in error instead of safe Option E
  | 'CALCULATION_SLIP'      // Mathematical or formula step error in Aptitude
  | 'CARELESS_READING';     // Misread straightforward question or missed key keyword

export type PacingStatus = 'OPTIMAL' | 'OVER_INVESTED' | 'RUSHED';

export interface ForensicQuestionAudit {
  questionId: string;
  orderNumber: number;
  questionEn: string;
  questionTa: string;
  subject: string;
  unitId: string;
  concept: string;
  userAnswerIndex: number; // 0: A, 1: B, 2: C, 3: D, 4: E, -1: Unanswered
  correctIndex: number;
  isCorrect: boolean;
  isOptionE: boolean;
  timeSpentSeconds: number;
  benchmarkTimeSeconds: number;
  pacingStatus: PacingStatus;
  errorCategory?: CognitiveErrorCategory;
  forensicAnalysisEn: string;
  forensicAnalysisTa: string;
  samacheerCitation?: string;
  remediationConceptId?: string;
}

export interface MarkBleedItem {
  category: CognitiveErrorCategory;
  labelEn: string;
  labelTa: string;
  count: number;
  marksLost: number;
  pctOfLoss: number;
  descriptionEn: string;
  descriptionTa: string;
}

export interface OptionEForensics {
  totalOptionEChosen: number;
  recommendedOptionECount: number;
  marksSavedByOptionE: number;
  marksLostToBlindGuesses: number;
  optionEDisciplineScore: number; // 0 - 100%
  feedbackEn: string;
  feedbackTa: string;
}

export interface PacingCurvePoint {
  questionNumber: number;
  userSeconds: number;
  topperBenchmarkSeconds: number;
  isOverInvested: boolean;
  isRushed: boolean;
}

export interface RemediationConceptItem {
  conceptId: string;
  conceptNameEn: string;
  conceptNameTa: string;
  unitName: string;
  samacheerCitation: string;
  prerequisiteChain: string[];
}

export interface ProtocolDailyTask {
  day: number;
  dateLabel: string;
  timeCommitment: string;
  moduleEn: string;
  moduleTa: string;
  actionType: 'PREREQUISITE_STUDY' | 'TRAP_NEUTRALIZATION' | 'OMR_PACING' | 'FULL_MOCK';
  samacheerTextbookRef: string;
  targetConceptId?: string;
  descriptionEn: string;
  descriptionTa: string;
  isCompleted?: boolean;
}

export interface ProtocolPhase {
  phaseNumber: 1 | 2 | 3;
  phaseNameEn: string;
  phaseNameTa: string;
  dayRange: string;
  objectiveEn: string;
  objectiveTa: string;
  dailyTasks: ProtocolDailyTask[];
}

export interface RankBoosterProtocol30Day {
  protocolId: string;
  generatedAt: string;
  targetExam: string;
  currentScore: number;
  targetScore: number;
  expectedRankJump: string;
  phases: ProtocolPhase[];
}

export interface MockForensicDiagnostic {
  mockId: string;
  titleEn: string;
  titleTa: string;
  examCadre: string;
  totalMarks: number;
  rawScore: number;
  accuracyPct: number;
  percentileEstimate: number;
  predictedStateRank: {
    min: number;
    max: number;
    cohortSize: number;
  };
  timeSpentSeconds: number;
  averageTimePerQuestion: number;
  pacingCurve: PacingCurvePoint[];
  optionEForensics: OptionEForensics;
  markBleedBreakdown: MarkBleedItem[];
  questionAudits: ForensicQuestionAudit[];
  criticalRemediationConcepts: RemediationConceptItem[];
  protocol30Day: RankBoosterProtocol30Day;
}
