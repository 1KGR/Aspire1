/**
 * ASPIRE1 — OFFICIAL TNPSC STATUTORY OTR & PSTM ELIGIBILITY ENGINE
 *
 * Implements rigorous statutory calculation for:
 * - Age eligibility as of July 1st of the notification year (standard TNPSC cutoff)
 * - PSTM (Persons Studied in Tamil Medium) compliance under TN Act 30 of 2020 & G.O. Ms. No. 82
 * - Special relaxations: Destitute Widows (DW), Ex-Servicemen (Ex-SM), Differently Abled (PwD)
 * - Communal category age concessions under Rule 12(d) of TN State & Subordinate Services Rules
 */

import {
  CommunalCategory,
  PostEligibilityRule,
  TNPSC_FLAGSHIP_POSTS,
  COMMUNAL_ROSTER_PERCENTAGES,
} from '../data/otrEligibilityData';

export interface UserEligibilityInput {
  birthDate: string; // YYYY-MM-DD
  community: CommunalCategory;
  highestEducation: '10th_SSLC' | '12th_HSC' | 'Diploma' | 'Any_Degree' | 'Post_Graduation';
  isPstm1to10: boolean; // Studied 1st to 10th in Tamil medium
  isPstm11to12: boolean; // Studied 11th to 12th in Tamil medium
  isPstmDegree: boolean; // Studied Degree in Tamil medium
  isDestituteWidow: boolean;
  isExServiceman: boolean;
  exServicemanServiceYears?: number;
  isDifferentlyAbled: boolean; // PwD (min 40% disability)
  hasTypewritingCertification?: boolean; // English & Tamil
}

export interface PostEvaluationResult {
  post: PostEligibilityRule;
  isAgeEligible: boolean;
  isEducationEligible: boolean;
  isTechnicalEligible: boolean;
  isOverallEligible: boolean;
  calculatedAge: number;
  applicableMaxAge: number | 'NO_MAX_AGE_LIMIT';
  ageRemarkEn: string;
  ageRemarkTa: string;
  pstmStatus: {
    qualified: boolean;
    reasonEn: string;
    reasonTa: string;
  };
}

export interface OverallEligibilityReport {
  calculatedAgeYears: number;
  calculatedAgeMonths: number;
  asOfDate: string;
  community: CommunalCategory;
  communityLabelEn: string;
  communityLabelTa: string;
  communalQuotaPct: number;
  pstmOverallQualified: boolean;
  pstmWarningEn?: string;
  pstmWarningTa?: string;
  eligiblePosts: PostEvaluationResult[];
  ineligiblePosts: PostEvaluationResult[];
  statutorySummaryEn: string;
  statutorySummaryTa: string;
}

export class OtrEligibilityService {
  /**
   * Reference cutoff date used by TNPSC: July 1 of current academic calendar year
   */
  public static getCutoffDate(): Date {
    const now = new Date();
    const year = now.getFullYear();
    return new Date(year, 6, 1); // July 1 (0-indexed month 6)
  }

  /**
   * Compute exact age in years & months as of July 1st
   */
  public static calculateAge(birthDateStr: string, asOfDate: Date = this.getCutoffDate()): { years: number; months: number } {
    const dob = new Date(birthDateStr);
    if (isNaN(dob.getTime())) {
      return { years: 25, months: 0 };
    }

    let years = asOfDate.getFullYear() - dob.getFullYear();
    let months = asOfDate.getMonth() - dob.getMonth();

    if (asOfDate.getDate() < dob.getDate()) {
      months--;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    return { years: Math.max(0, years), months: Math.max(0, months) };
  }

  /**
   * Evaluate full statutory eligibility
   */
  public static evaluateEligibility(input: UserEligibilityInput): OverallEligibilityReport {
    const asOfDate = this.getCutoffDate();
    const { years: ageYears, months: ageMonths } = this.calculateAge(input.birthDate, asOfDate);

    // Evaluate PSTM status according to TN Act 30 of 2020:
    // "Persons who have studied in Tamil Medium from 1st standard through the qualifying examination"
    let pstmQualified = false;
    let pstmWarningEn: string | undefined;
    let pstmWarningTa: string | undefined;

    if (input.isPstm1to10) {
      if (input.highestEducation === '10th_SSLC') {
        pstmQualified = true;
      } else if (input.isPstm11to12 && (input.highestEducation === '12th_HSC' || input.highestEducation === 'Diploma')) {
        pstmQualified = true;
      } else if (input.isPstm11to12 && input.isPstmDegree) {
        pstmQualified = true;
      } else {
        pstmQualified = false;
        pstmWarningEn = 'TN Act 30/2020: You studied 1st–10th in Tamil, but your Higher Secondary or Degree was in English medium. Under current TNPSC rules, you are NOT eligible for the 20% PSTM quota.';
        pstmWarningTa = 'தமிழ்நாடு சட்டம் 30/2020: நீங்கள் 1 முதல் 10 வரை தமிழில் படித்துவிட்டு, மேல்நிலை அல்லது பட்டப்படிப்பை ஆங்கில வழியில் படித்திருந்தால் 20% PSTM ஒதுக்கீட்டைப் பெற முடியாது.';
      }
    } else {
      pstmQualified = false;
      pstmWarningEn = 'PSTM requires continuous study in Tamil medium starting from Class 1.';
      pstmWarningTa = 'PSTM இடஒதுக்கீடு பெற 1-ஆம் வகுப்பு முதல் தொடர்ச்சியாக தமிழ் வழியில் பயின்றிருக்க வேண்டும்.';
    }

    const eligibleList: PostEvaluationResult[] = [];
    const ineligibleList: PostEvaluationResult[] = [];

    for (const post of TNPSC_FLAGSHIP_POSTS) {
      // 1. Education check
      let isEduOk = false;
      if (post.minimumEducation === '10th_SSLC') {
        isEduOk = true; // All inputs possess at least 10th
      } else if (post.minimumEducation === '12th_HSC') {
        isEduOk = ['12th_HSC', 'Diploma', 'Any_Degree', 'Post_Graduation'].includes(input.highestEducation);
      } else if (post.minimumEducation === 'Any_Degree') {
        isEduOk = ['Any_Degree', 'Post_Graduation'].includes(input.highestEducation);
      }

      // 2. Technical qualification check (e.g. Typewriting for Typist)
      let isTechOk = true;
      if (post.id === 'g4-typist') {
        isTechOk = Boolean(input.hasTypewritingCertification);
      }

      // 3. Age limit calculation
      let applicableMaxAge: number | 'NO_MAX_AGE_LIMIT';

      if (input.community === 'OC') {
        applicableMaxAge = post.baseMaxAgeOC;
        if (input.isDifferentlyAbled) applicableMaxAge += 10;
        if (input.isDestituteWidow && post.exam === 'Group 4 & VAO') applicableMaxAge = 37;
        if (input.isExServiceman) applicableMaxAge = Math.min(50, applicableMaxAge + (input.exServicemanServiceYears || 3) + 3);
      } else if (['BC', 'BCM', 'MBC_DNC'].includes(input.community)) {
        if (post.maxAgeBC_MBC === 'NO_MAX_AGE_LIMIT') {
          applicableMaxAge = 'NO_MAX_AGE_LIMIT';
        } else {
          applicableMaxAge = post.maxAgeBC_MBC;
          if (input.isDifferentlyAbled) applicableMaxAge += 10;
          if (input.isDestituteWidow && post.exam === 'Group 4 & VAO') applicableMaxAge = 37;
          if (input.isExServiceman) applicableMaxAge = Math.min(55, applicableMaxAge + (input.exServicemanServiceYears || 3) + 3);
        }
      } else {
        // SC, SCA, ST
        if (post.maxAgeSC_ST === 'NO_MAX_AGE_LIMIT') {
          applicableMaxAge = 'NO_MAX_AGE_LIMIT';
        } else {
          applicableMaxAge = post.maxAgeSC_ST;
          if (input.isDifferentlyAbled) applicableMaxAge += 10;
          if (input.isDestituteWidow && post.exam === 'Group 4 & VAO') applicableMaxAge = 37;
          if (input.isExServiceman) applicableMaxAge = Math.min(55, applicableMaxAge + (input.exServicemanServiceYears || 3) + 3);
        }
      }

      const isAgeOk =
        applicableMaxAge === 'NO_MAX_AGE_LIMIT'
          ? true
          : ageYears < applicableMaxAge || (ageYears === applicableMaxAge && ageMonths === 0);

      let ageRemarkEn = '';
      let ageRemarkTa = '';
      if (applicableMaxAge === 'NO_MAX_AGE_LIMIT') {
        ageRemarkEn = 'No upper age limit for your category under Rule 12(d)';
        ageRemarkTa = 'விதி 12(d)-ன் கீழ் உங்கள் வகுப்பிற்கு உச்ச வயது வரம்பு இல்லை';
      } else if (isAgeOk) {
        const remainingYears = applicableMaxAge - ageYears;
        ageRemarkEn = `Eligible (${remainingYears} years remaining before ${applicableMaxAge} limit)`;
        ageRemarkTa = `தகுதியானது (${applicableMaxAge} வயது வரம்பிற்குள் இன்னும் ${remainingYears} ஆண்டுகள் உள்ளன)`;
      } else {
        const exceededYears = ageYears - applicableMaxAge;
        ageRemarkEn = `Age limit exceeded by ${exceededYears} year(s) (Maximum allowed: ${applicableMaxAge})`;
        ageRemarkTa = `வயது வரம்பு ${exceededYears} ஆண்டுகள் கடந்துவிட்டது (அனுமதிக்கப்பட்ட உச்ச வயது: ${applicableMaxAge})`;
      }

      // PSTM eligibility for this specific post
      let postPstmQualified = false;
      let postPstmReasonEn = '';
      let postPstmReasonTa = '';

      if (post.pstmEligible) {
        if (post.minimumEducation === 'Any_Degree') {
          if (input.isPstm1to10 && input.isPstm11to12 && input.isPstmDegree) {
            postPstmQualified = true;
            postPstmReasonEn = 'Eligible for 20% PSTM Quota (1st to Degree in Tamil)';
            postPstmReasonTa = '20% PSTM முன்னுரிமை ஒதுக்கீட்டிற்கு தகுதியுடையவர் (1-ஆம் வகுப்பு முதல் பட்டப்படிப்பு வரை தமிழ் வழி)';
          } else {
            postPstmQualified = false;
            postPstmReasonEn = 'Degree level PSTM requires 1st to Degree in Tamil medium';
            postPstmReasonTa = 'பட்டப்படிப்பு நிலை PSTM-க்கு 1 முதல் பட்டம் வரை தமிழ் வழியில் பயின்றிருக்க வேண்டும்';
          }
        } else {
          // 10th level
          if (input.isPstm1to10) {
            postPstmQualified = true;
            postPstmReasonEn = 'Eligible for 20% PSTM Quota (1st to 10th in Tamil)';
            postPstmReasonTa = '20% PSTM முன்னுரிமை ஒதுக்கீட்டிற்கு தகுதியுடையவர் (1 முதல் 10 வரை தமிழ் வழி)';
          } else {
            postPstmQualified = false;
            postPstmReasonEn = '10th level PSTM requires 1st to 10th in Tamil medium';
            postPstmReasonTa = '10-ஆம் வகுப்பு நிலை PSTM-க்கு 1 முதல் 10 வரை தமிழ் வழியில் பயின்றிருக்க வேண்டும்';
          }
        }
      }

      const isOverallOk = isAgeOk && isEduOk && isTechOk;
      const evaluation: PostEvaluationResult = {
        post,
        isAgeEligible: isAgeOk,
        isEducationEligible: isEduOk,
        isTechnicalEligible: isTechOk,
        isOverallEligible: isOverallOk,
        calculatedAge: ageYears,
        applicableMaxAge,
        ageRemarkEn,
        ageRemarkTa,
        pstmStatus: {
          qualified: postPstmQualified,
          reasonEn: postPstmReasonEn,
          reasonTa: postPstmReasonTa,
        },
      };

      if (isOverallOk) {
        eligibleList.push(evaluation);
      } else {
        ineligibleList.push(evaluation);
      }
    }

    const roster = COMMUNAL_ROSTER_PERCENTAGES[input.community];

    return {
      calculatedAgeYears: ageYears,
      calculatedAgeMonths: ageMonths,
      asOfDate: '01-07-' + asOfDate.getFullYear(),
      community: input.community,
      communityLabelEn: roster.labelEn,
      communityLabelTa: roster.labelTa,
      communalQuotaPct: roster.pct,
      pstmOverallQualified: pstmQualified,
      pstmWarningEn,
      pstmWarningTa,
      eligiblePosts: eligibleList,
      ineligiblePosts: ineligibleList,
      statutorySummaryEn: `Evaluated against TNPSC 2026 guidelines, Rule 12(d) of TN State and Subordinate Services Rules, and Tamil Nadu Act 30 of 2020.`,
      statutorySummaryTa: `தமிழ்நாடு மாநில மற்றும் சார்நிலைப் பணிகள் விதி 12(d), மற்றும் தமிழ்நாடு சட்டம் 30/2020 (PSTM) விதிகளின்படி கணக்கிடப்பட்டது.`,
    };
  }
}
