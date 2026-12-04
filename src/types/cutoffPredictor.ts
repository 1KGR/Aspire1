/**
 * ASPIRE1 — STATEWIDE CUTOFF PREDICTOR & MULTI-SHIFT NORMALIZATION TYPES (STAGE 23)
 * Tamil Nadu 69% Communal Reservation, PSTM 20%, Women Quota & Vacancy Multipliers
 */

export type CommunalCategory =
  | 'GT'        // General Turn (Open Competition - 31%)
  | 'BC'        // Backward Class (26.5%)
  | 'BCM'       // Backward Class Muslim (3.5%)
  | 'MBC_DNC'   // Most Backward Class & Denotified Communities (20%)
  | 'SC'        // Scheduled Caste (15%)
  | 'SCA'       // Scheduled Caste Arunthathiyar (3%)
  | 'ST';       // Scheduled Tribe (1%)

export type TargetExamType =
  | 'TNPSC_GROUP_1'       // Preliminary: 200 Questions / 300 Marks (1:20 or 1:10 for Mains)
  | 'TNPSC_GROUP_2_2A'    // Preliminary: 200 Questions / 300 Marks (1:10 for Mains)
  | 'TNPSC_GROUP_4';      // Single Stage: 200 Questions / 300 Marks (Direct Selection)

export interface HorizontalOptions {
  isPstm: boolean;            // Person Studied in Tamil Medium (20% horizontal reservation)
  isWoman: boolean;           // Women Reservation (30% / 40% quota)
  isDestituteWidow: boolean;  // Destitute Widow (10% of women quota)
  isExServiceman: boolean;    // Ex-Servicemen reservation (5% Group 2A / Group 4)
  isDifferentlyAbled: boolean;// 4% Rights of Persons with Disabilities quota
}

export interface ExamVacancyBlueprint {
  examId: TargetExamType;
  titleEn: string;
  titleTa: string;
  maxMarks: number;
  totalQuestions: number;
  totalNotifiedVacancies: number;
  prelimsMainsRatio: '1:10' | '1:20' | '1:1';
  qualifiedCandidatesTarget: number;
  communityCutoffs: Record<
    CommunalCategory,
    {
      baseCutoff: number;
      pstmCutoff: number;
      womenCutoff: number;
      quotaPercentage: number;
    }
  >;
}

export interface NormalizationShift {
  id: string;
  nameEn: string;
  nameTa: string;
  meanScore: number;
  stdDeviation: number;
  difficultyRating: 'EASY' | 'MODERATE' | 'HARD' | 'VERY_HARD';
  adjustmentFactor: number; // Offset applied in z-score normalization
}

export type QualifyingZone = 'SAFE_ZONE' | 'COMPETITIVE_ZONE' | 'BORDERLINE' | 'AT_RISK';

export interface CutoffPredictionResult {
  examId: TargetExamType;
  rawScore: number;
  normalizedScore: number;
  statePercentile: number;
  projectedStateRank: number;
  totalSimulatedAspirants: number;
  communalCategory: CommunalCategory;
  categoryQuotaPercentage: number;
  horizontalAdvantageMarks: number;
  effectiveCutoffTarget: number;
  marginOverCutoff: number; // positive = ahead of cutoff, negative = behind
  qualifyingZone: QualifyingZone;
  qualifyingProbabilityPercent: number;
  postEligibilityChances: {
    postNameEn: string;
    postNameTa: string;
    department: string;
    requiredCutoff: number;
    likelihood: 'HIGH' | 'MODERATE' | 'STRETCH' | 'UNLIKELY';
  }[];
  strategicAdviceTa: string;
  strategicAdviceEn: string;
}
