/**
 * ASPIRE1 — ADAPTIVE SPACED REPETITION (SRS) & COGNITIVE STAMINA TYPES (STAGE 25)
 * Leitner 5-Box Memory Consolidation, Ebbinghaus Forgetting Curve, and
 * 3-Hour Exam-Hall Cognitive Stamina Tracking.
 */

export type LeitnerBoxNumber = 1 | 2 | 3 | 4 | 5;

export type ReviewConfidence = 'AGAIN' | 'HARD' | 'GOOD' | 'EASY';

export type CognitiveFatigueZone = 'PEAK_FOCUS' | 'MODERATE_FATIGUE' | 'SEVERE_EXHAUSTION';

export interface SrsFlashcard {
  id: string;
  unitNumber: number; // 1 to 10
  unitNameEn: string;
  unitNameTa: string;
  topicTitleEn: string;
  topicTitleTa: string;
  frontStemEn: string;
  frontStemTa: string;
  backAnswerEn: string;
  backAnswerTa: string;
  mnemonicEn?: string;
  mnemonicTa?: string;
  currentBox: LeitnerBoxNumber;
  intervalDays: number;
  lastReviewedAt: string | null;
  nextReviewDueAt: string;
  correctStreak: number;
  totalReviews: number;
  retentionProbability: number; // 0 to 100% computed via Ebbinghaus curve
}

export interface LeitnerBoxSummary {
  box: LeitnerBoxNumber;
  labelEn: string;
  labelTa: string;
  intervalDays: number;
  cardCount: number;
  dueCount: number;
  colorHex: string;
}

export interface CognitiveStaminaMetric {
  sessionMinutesActive: number;
  staminaScore: number; // 0 to 100
  zone: CognitiveFatigueZone;
  fatigueRiskPct: number;
  recommendedActionEn: string;
  recommendedActionTa: string;
  speedDropPct: number; // estimated processing speed drop in 3rd hour
}

export interface SrsDailySprintSummary {
  cardsReviewedToday: number;
  promotedToNextBox: number;
  demotedToBox1: number;
  retentionAccuracyPct: number;
  streakDays: number;
}
