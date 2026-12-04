/**
 * ASPIRE1 — CANONICAL STATEWIDE CUTOFF & NORMALIZATION BLUEPRINT (STAGE 23)
 * Calibrated against Official TNPSC Cutoff Archives & 69% Reservation Quota
 */

import {
  ExamVacancyBlueprint,
  NormalizationShift,
  TargetExamType,
} from '../types/cutoffPredictor';

export const CANONICAL_EXAM_BLUEPRINTS: Record<TargetExamType, ExamVacancyBlueprint> = {
  TNPSC_GROUP_1: {
    examId: 'TNPSC_GROUP_1',
    titleEn: 'TNPSC Group 1 Preliminary Examination',
    titleTa: 'டி.என்.பி.எஸ்.சி குரூப் 1 முதல்நிலைத் தேர்வு',
    maxMarks: 300,
    totalQuestions: 200,
    totalNotifiedVacancies: 90,
    prelimsMainsRatio: '1:20',
    qualifiedCandidatesTarget: 1800,
    communityCutoffs: {
      GT: { baseCutoff: 207.0, pstmCutoff: 198.0, womenCutoff: 201.0, quotaPercentage: 31.0 },
      BC: { baseCutoff: 199.5, pstmCutoff: 190.5, womenCutoff: 193.5, quotaPercentage: 26.5 },
      BCM: { baseCutoff: 186.0, pstmCutoff: 177.0, womenCutoff: 180.0, quotaPercentage: 3.5 },
      MBC_DNC: { baseCutoff: 196.5, pstmCutoff: 187.5, womenCutoff: 190.5, quotaPercentage: 20.0 },
      SC: { baseCutoff: 183.0, pstmCutoff: 174.0, womenCutoff: 177.0, quotaPercentage: 15.0 },
      SCA: { baseCutoff: 171.0, pstmCutoff: 162.0, womenCutoff: 165.0, quotaPercentage: 3.0 },
      ST: { baseCutoff: 162.0, pstmCutoff: 153.0, womenCutoff: 156.0, quotaPercentage: 1.0 },
    },
  },
  TNPSC_GROUP_2_2A: {
    examId: 'TNPSC_GROUP_2_2A',
    titleEn: 'TNPSC Group 2 & 2A Combined Civil Services',
    titleTa: 'டி.என்.பி.எஸ்.சி குரூப் 2 & 2A ஒருங்கிணைந்த தேர்வு',
    maxMarks: 300,
    totalQuestions: 200,
    totalNotifiedVacancies: 2327,
    prelimsMainsRatio: '1:10',
    qualifiedCandidatesTarget: 23270,
    communityCutoffs: {
      GT: { baseCutoff: 234.0, pstmCutoff: 225.0, womenCutoff: 228.0, quotaPercentage: 31.0 },
      BC: { baseCutoff: 226.5, pstmCutoff: 217.5, womenCutoff: 220.5, quotaPercentage: 26.5 },
      BCM: { baseCutoff: 213.0, pstmCutoff: 204.0, womenCutoff: 207.0, quotaPercentage: 3.5 },
      MBC_DNC: { baseCutoff: 223.5, pstmCutoff: 214.5, womenCutoff: 217.5, quotaPercentage: 20.0 },
      SC: { baseCutoff: 211.5, pstmCutoff: 202.5, womenCutoff: 205.5, quotaPercentage: 15.0 },
      SCA: { baseCutoff: 199.5, pstmCutoff: 190.5, womenCutoff: 193.5, quotaPercentage: 3.0 },
      ST: { baseCutoff: 189.0, pstmCutoff: 180.0, womenCutoff: 183.0, quotaPercentage: 1.0 },
    },
  },
  TNPSC_GROUP_4: {
    examId: 'TNPSC_GROUP_4',
    titleEn: 'TNPSC Group 4 & VAO Direct Selection',
    titleTa: 'டி.என்.பி.எஸ்.சி குரூப் 4 & கிராம நிர்வாக அலுவலர் (VAO)',
    maxMarks: 300,
    totalQuestions: 200,
    totalNotifiedVacancies: 7301,
    prelimsMainsRatio: '1:1',
    qualifiedCandidatesTarget: 7301,
    communityCutoffs: {
      GT: { baseCutoff: 252.0, pstmCutoff: 244.5, womenCutoff: 247.5, quotaPercentage: 31.0 },
      BC: { baseCutoff: 246.0, pstmCutoff: 238.5, womenCutoff: 241.5, quotaPercentage: 26.5 },
      BCM: { baseCutoff: 235.5, pstmCutoff: 228.0, womenCutoff: 231.0, quotaPercentage: 3.5 },
      MBC_DNC: { baseCutoff: 243.0, pstmCutoff: 235.5, womenCutoff: 238.5, quotaPercentage: 20.0 },
      SC: { baseCutoff: 232.5, pstmCutoff: 225.0, womenCutoff: 228.0, quotaPercentage: 15.0 },
      SCA: { baseCutoff: 222.0, pstmCutoff: 214.5, womenCutoff: 217.5, quotaPercentage: 3.0 },
      ST: { baseCutoff: 213.0, pstmCutoff: 205.5, womenCutoff: 208.5, quotaPercentage: 1.0 },
    },
  },
};

export const CANONICAL_SHIFTS: NormalizationShift[] = [
  {
    id: 'shift_std',
    nameEn: 'Standard Benchmark Shift (Morning)',
    nameTa: 'நிலையான காலைத் தேர்வு முறை (மிதமான தரம்)',
    meanScore: 185.0,
    stdDeviation: 32.5,
    difficultyRating: 'MODERATE',
    adjustmentFactor: 0.0,
  },
  {
    id: 'shift_tough',
    nameEn: 'High-Difficulty GS & Aptitude Shift',
    nameTa: 'கடினமான வினாத்தாள் முறை (+5.4 மதிப்பெண்கள் திருத்தம்)',
    meanScore: 172.5,
    stdDeviation: 35.0,
    difficultyRating: 'HARD',
    adjustmentFactor: 5.4,
  },
  {
    id: 'shift_easy',
    nameEn: 'High-Scoring Shift (Factual History / Tamil)',
    nameTa: 'எளிமையான நேரடி வினாத்தாள் (-4.2 மதிப்பெண்கள் சமன்செய்தல்)',
    meanScore: 196.0,
    stdDeviation: 29.0,
    difficultyRating: 'EASY',
    adjustmentFactor: -4.2,
  },
];

export const CANONICAL_POST_TIERS = [
  {
    postNameEn: 'Deputy Collector (Revenue Administration)',
    postNameTa: 'துணை ஆட்சியர் / சார் ஆட்சியர் (வருவாய்த்துறை)',
    department: 'Revenue & Disaster Management',
    requiredCutoff: 215.0,
  },
  {
    postNameEn: 'Deputy Superintendent of Police (DSP - Category 1)',
    postNameTa: 'காவல் துணைக் கண்காணிப்பாளர் (டி.எஸ்.பி)',
    department: 'Home & Police Department',
    requiredCutoff: 208.0,
  },
  {
    postNameEn: 'Assistant Commissioner of Commercial Taxes',
    postNameTa: 'உதவி ஆணையர் (வணிக வரித்துறை)',
    department: 'Commercial Taxes & Registration',
    requiredCutoff: 204.0,
  },
  {
    postNameEn: 'Deputy Registrar of Co-operative Societies',
    postNameTa: 'துணைப் பதிவாளர் (கூட்டுறவுச் சங்கங்கள்)',
    department: 'Co-operation, Food & Consumer Protection',
    requiredCutoff: 198.0,
  },
  {
    postNameEn: 'Assistant Director of Rural Development (BDO)',
    postNameTa: 'உதவி இயக்குநர் (ஊரக வளர்ச்சி & ஊராட்சித் துறை)',
    department: 'Rural Development & Panchayat Raj',
    requiredCutoff: 194.0,
  },
  {
    postNameEn: 'District Employment Officer',
    postNameTa: 'மாவட்ட வேலைவாய்ப்பு அலுவலர்',
    department: 'Labour Welfare and Skill Development',
    requiredCutoff: 188.0,
  },
];
