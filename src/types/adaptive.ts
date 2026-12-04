/**
 * ASPIRE1 — ADAPTIVE LEARNING & PERSONAL INTELLIGENCE TYPES (STAGE 4)
 *
 * Strict Zero-Fake Contract:
 * - Evidence-driven data structures based on real learning events.
 * - No fake mastery %, intelligence scores, or speculative rankings.
 */

import { JourneyStage } from '../services/journeyService';

export type ConceptLearningState =
  | 'UNSEEN'
  | 'LEARNING'
  | 'PRACTICING'
  | 'NEEDS_FIX'
  | 'REINFORCING'
  | 'REVIEW_DUE'
  | 'STABLE'
  | 'MASTERED';

export type AdaptiveDifficulty = 'FOUNDATION' | 'STANDARD' | 'CHALLENGE';

export type RecommendationPriorityCategory =
  | 'UNRESOLVED_TRAP'
  | 'REVISION_DUE'
  | 'REPEATED_MISTAKE'
  | 'RECENT_FAILURE'
  | 'INCOMPLETE_LEARNING'
  | 'DAILY_PLAN'
  | 'EXAM_CONTEXT'
  | 'REINFORCEMENT'
  | 'SYLLABUS_PROGRESSION';

export interface ConceptEvidence {
  conceptId: string;
  conceptNameEn: string;
  conceptNameTa: string;
  topicId: string;
  unitId: string;
  state: ConceptLearningState;
  attemptsCount: number;
  correctCount: number;
  accuracy: number;
  mistakeTypes: Record<string, number>;
  repeatedMistakeDetected: boolean;
  retestPassed: boolean;
  revisionDue: boolean;
  prerequisiteConceptIds: string[];
  lastAttemptedAt?: string;
  lastTaughtAt?: string;
}

export interface AdaptiveRecommendation {
  id: string;
  actionType: JourneyStage;
  titleEn: string;
  titleTa: string;
  subtitleEn: string;
  subtitleTa: string;
  subjectId: string;
  unitId: string;
  topicId: string;
  conceptId?: string;
  targetDifficulty: AdaptiveDifficulty;
  estimatedMinutes: number;
  priorityRank: number; // 1 to 9
  priorityCategory: RecommendationPriorityCategory;
  evidenceReasonEn: string;
  evidenceReasonTa: string;
  whyThisDetailEn: string;
  whyThisDetailTa: string;
  concreteEvidence: string[];
  ctaTextEn: string;
  ctaTextTa: string;
}

export interface NeedsAttentionItem {
  id: string;
  conceptId: string;
  conceptNameEn: string;
  conceptNameTa: string;
  topicId: string;
  unitId: string;
  whyEn: string;
  whyTa: string;
  recommendedAction: 'REPAIR_CONCEPT' | 'QUICK_RETEST' | 'SPACED_REVIEW';
  mistakeCount: number;
  primaryMistakeType?: string;
  prerequisiteHint?: {
    conceptId: string;
    nameEn: string;
    nameTa: string;
  };
}

export interface RecentlyStrengthenedItem {
  id: string;
  conceptId: string;
  conceptNameEn: string;
  conceptNameTa: string;
  topicId: string;
  unitId: string;
  evidenceEn: string;
  evidenceTa: string;
  strengthenedAt: string;
}

export interface OneOpenLoopSeed {
  topicId: string;
  conceptId: string;
  conceptNameEn: string;
  conceptNameTa: string;
  lastAction: string;
  nextSeedEn: string;
  nextSeedTa: string;
  savedAt: string;
  closed: boolean;
}

export interface LearnerProfileEvidence {
  hasSufficientData: boolean;
  totalAttempts: number;
  totalLessonsCompleted: number;
  activeTrapsCount: number;
  resolvedTrapsCount: number;
  overdueRevisionsCount: number;
  currentDifficulty: AdaptiveDifficulty;
  repeatedMistakeConcepts: string[];
  dominantMistakeCategory?: string;
  preferredLanguage: string;
  dataExplanationEn: string;
  dataExplanationTa: string;
}
