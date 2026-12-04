/**
 * ASPIRE1 — STATEWIDE CUTOFF PREDICTOR & MULTI-SHIFT NORMALIZATION SERVICE (STAGE 23)
 * Normalization Calculus, 69% Reservation Quotas & Post-Allocation Forecasting
 */

import {
  TargetExamType,
  CommunalCategory,
  HorizontalOptions,
  CutoffPredictionResult,
  ExamVacancyBlueprint,
  NormalizationShift,
  QualifyingZone,
} from '../types/cutoffPredictor';
import {
  CANONICAL_EXAM_BLUEPRINTS,
  CANONICAL_SHIFTS,
  CANONICAL_POST_TIERS,
} from '../data/canonicalCutoffData';

export class CutoffPredictorService {
  /**
   * Returns all available target exam blueprints
   */
  public static getExamBlueprints(): Record<TargetExamType, ExamVacancyBlueprint> {
    return CANONICAL_EXAM_BLUEPRINTS;
  }

  /**
   * Returns single blueprint
   */
  public static getBlueprint(examId: TargetExamType): ExamVacancyBlueprint {
    return CANONICAL_EXAM_BLUEPRINTS[examId] || CANONICAL_EXAM_BLUEPRINTS.TNPSC_GROUP_1;
  }

  /**
   * Returns available normalization shifts
   */
  public static getShifts(): NormalizationShift[] {
    return CANONICAL_SHIFTS;
  }

  /**
   * Predicts Statewide Cutoff, Percentile, State Rank, and Qualifying Zone
   */
  public static predictCutoff(
    examId: TargetExamType,
    rawScore: number,
    communalCategory: CommunalCategory,
    horizontal: HorizontalOptions,
    shiftId: string = 'shift_std'
  ): CutoffPredictionResult {
    const blueprint = this.getBlueprint(examId);
    const shift = CANONICAL_SHIFTS.find((s) => s.id === shiftId) || CANONICAL_SHIFTS[0];

    // Multi-Shift z-score adjustment
    const normalizedScore = Math.round((rawScore + shift.adjustmentFactor) * 10) / 10;

    const commDetails = blueprint.communityCutoffs[communalCategory];
    const baseCutoff = commDetails.baseCutoff;

    // Compute cumulative horizontal reservation cushion
    let horizontalAdvantage = 0;
    if (horizontal.isPstm) horizontalAdvantage += 9.0;
    if (horizontal.isWoman) horizontalAdvantage += 6.0;
    if (horizontal.isDestituteWidow) horizontalAdvantage += 4.5;
    if (horizontal.isExServiceman) horizontalAdvantage += 12.0;
    if (horizontal.isDifferentlyAbled) horizontalAdvantage += 15.0;

    const effectiveCutoffTarget = Math.max(90.0, baseCutoff - horizontalAdvantage);
    const marginOverCutoff = Math.round((normalizedScore - effectiveCutoffTarget) * 10) / 10;

    // Qualifying Zone & Probability
    let qualifyingZone: QualifyingZone = 'AT_RISK';
    let qualifyingProbabilityPercent = 25;

    if (marginOverCutoff >= 10.0) {
      qualifyingZone = 'SAFE_ZONE';
      qualifyingProbabilityPercent = 96;
    } else if (marginOverCutoff >= 2.0) {
      qualifyingZone = 'COMPETITIVE_ZONE';
      qualifyingProbabilityPercent = 82;
    } else if (marginOverCutoff >= -3.5) {
      qualifyingZone = 'BORDERLINE';
      qualifyingProbabilityPercent = 54;
    } else {
      qualifyingZone = 'AT_RISK';
      qualifyingProbabilityPercent = Math.max(8, Math.round(30 + marginOverCutoff * 2));
    }

    // Statewide Percentile & Rank Simulation (based on 48,500 simulated state applicants)
    const totalSimulatedAspirants = 48500;
    const scoreFraction = Math.min(1.0, Math.max(0.1, normalizedScore / blueprint.maxMarks));
    const statePercentile = Math.round((1.0 - Math.pow(1.0 - scoreFraction, 2.8)) * 1000) / 10;
    const projectedStateRank = Math.max(
      1,
      Math.round(((100.0 - statePercentile) / 100.0) * totalSimulatedAspirants)
    );

    // Post Tier Eligibility Likelihood
    const postEligibilityChances = CANONICAL_POST_TIERS.map((post) => {
      const diff = normalizedScore - post.requiredCutoff;
      let likelihood: 'HIGH' | 'MODERATE' | 'STRETCH' | 'UNLIKELY' = 'UNLIKELY';

      if (diff >= 5.0) likelihood = 'HIGH';
      else if (diff >= -2.0) likelihood = 'MODERATE';
      else if (diff >= -8.0) likelihood = 'STRETCH';

      return {
        postNameEn: post.postNameEn,
        postNameTa: post.postNameTa,
        department: post.department,
        requiredCutoff: post.requiredCutoff,
        likelihood,
      };
    });

    // Bilingual Strategic Advice
    let strategicAdviceTa = '';
    let strategicAdviceEn = '';

    if (qualifyingZone === 'SAFE_ZONE') {
      strategicAdviceTa =
        'நீங்கள் உறுதியான பாதுகாப்பான மண்டலத்தில் (Safe Zone) உள்ளீர்கள். முதல்நிலைத் தேர்வில் உங்கள் வெற்றி கிட்டத்தட்ட உறுதியானது. காலம் தாழ்த்தாமல் உடனடியாக முதன்மைத் தேர்வு (Mains) தாள் II, III, IV விடைத்தாள் எழுதும் பயிற்சியைத் தொடங்கவும்.';
      strategicAdviceEn =
        'You are safely above the projected cutoff band. Your selection for Mains is nearly guaranteed. Transition immediately into daily 3-hour descriptive Mains answer writing sprints.';
    } else if (qualifyingZone === 'COMPETITIVE_ZONE') {
      strategicAdviceTa =
        'நீங்கள் போட்டி மண்டலத்தில் (Competitive Zone) உள்ளீர்கள். இறுதி உத்தியோகபூர்வ விடைக்குறிப்பில் (Final Key) சிறிய மாற்றங்கள் நிகழ்ந்தாலும் தேர்ச்சி பெறும் வாய்ப்பு அதிகம். பொதுத் தமிழ் மற்றும் பொது அறிவு பாடங்களைத் திருப்புதல் செய்யவும்.';
      strategicAdviceEn =
        'You are well-positioned within the competitive qualifying margin. Maintain daily consistency and begin structuring Paper II (Constitution) and Paper III (Unit 9) frameworks.';
    } else if (qualifyingZone === 'BORDERLINE') {
      strategicAdviceTa =
        'நீங்கள் எல்லைக் கோட்டில் (Borderline Zone) உள்ளீர்கள். TNPSC இறுதி விடைக்குறிப்பு மற்றும் சவால் வினாக்களின் முடிவுகளே உங்கள் தேர்ச்சியைத் தீர்மானிக்கும். நம்பிக்கையுடன் படித்து, அடுத்த குரூப் 2/4 தேர்விற்கும் இணையாகத் தயாராகவும்.';
      strategicAdviceEn =
        'Your score is within +/- 3.5 marks of the expected cutoff. Final challenge key determinations will decide qualification. Balance Mains preparation with upcoming Group 2 notifications.';
    } else {
      strategicAdviceTa =
        'உங்கள் மதிப்பெண் தற்போதைய உத்தேச கட்-ஆஃப் வரம்பிற்குக் குறைவாக உள்ளது. மனம் தளராமல் உங்கள் பலவீனமான பாடப்பகுதிகளை (Knowledge Graph Bottlenecks) சரிசெய்து அடுத்த அறிவிப்பிற்கு முழு வீச்சில் தயாராகவும்.';
      strategicAdviceEn =
        'Currently below qualifying margin. Use the 30-Day Rank Booster Protocol and Knowledge Graph Bottleneck diagnostic to eliminate conceptual gaps for upcoming notifications.';
    }

    return {
      examId,
      rawScore,
      normalizedScore,
      statePercentile,
      projectedStateRank,
      totalSimulatedAspirants,
      communalCategory,
      categoryQuotaPercentage: commDetails.quotaPercentage,
      horizontalAdvantageMarks: horizontalAdvantage,
      effectiveCutoffTarget,
      marginOverCutoff,
      qualifyingZone,
      qualifyingProbabilityPercent,
      postEligibilityChances,
      strategicAdviceTa,
      strategicAdviceEn,
    };
  }
}
