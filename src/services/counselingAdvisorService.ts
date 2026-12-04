/**
 * ASPIRE1 — OFFICIAL TNPSC DEPARTMENT COUNSELING RECOMMENDATION SERVICE
 *
 * Evaluates candidate priorities (Fast Promotion, Work-Life Balance, Study Time,
 * Administrative Power, Home District Feasibility) and returns a ranked,
 * personalized department preference roster for TNPSC counseling.
 */

import {
  DepartmentCounselingItem,
  TN_DEPARTMENTS_COUNSELING_DATABASE,
} from '../data/counselingDepartmentData';

export type CandidatePriorityGoal =
  | 'FAST_PROMOTION'
  | 'WORK_LIFE_BALANCE'
  | 'HIGHER_STUDY_TIME'
  | 'ADMINISTRATIVE_POWER'
  | 'HOME_DISTRICT_POSTING';

export interface CounselingAdvisorInput {
  targetExam: 'GROUP_1' | 'GROUP_2' | 'GROUP_2A' | 'GROUP_4_VAO';
  primaryGoal: CandidatePriorityGoal;
  preferFieldOrOffice?: 'MAINLY_FIELD' | 'MAINLY_OFFICE' | 'ANY';
  community?: string;
  isPstm?: boolean;
}

export interface RankedDepartmentRecommendation {
  rank: number;
  department: DepartmentCounselingItem;
  fitScore: number; // 0 - 100
  matchReasonEn: string;
  matchReasonTa: string;
}

export class CounselingAdvisorService {
  public static getAllDepartments(): DepartmentCounselingItem[] {
    return TN_DEPARTMENTS_COUNSELING_DATABASE;
  }

  public static getDepartmentById(id: string): DepartmentCounselingItem | undefined {
    return TN_DEPARTMENTS_COUNSELING_DATABASE.find((d) => d.id === id);
  }

  public static recommendDepartments(
    input: CounselingAdvisorInput
  ): RankedDepartmentRecommendation[] {
    const { targetExam, primaryGoal, preferFieldOrOffice } = input;

    // Filter departments relevant to the target exam
    const eligible = TN_DEPARTMENTS_COUNSELING_DATABASE.filter((dept) =>
      dept.examCadres.includes(targetExam)
    );

    const scored = eligible.map((dept) => {
      let score = 50; // Base score
      let reasonsEn: string[] = [];
      let reasonsTa: string[] = [];

      // Weight based on primary goal
      switch (primaryGoal) {
        case 'FAST_PROMOTION':
          score += dept.promotionPaceRating * 10;
          if (dept.promotionPaceRating >= 4) {
            reasonsEn.push(`Fast progression to Gazetted cadre (${dept.promotionLadder[dept.promotionLadder.length - 2]?.cadreTitleEn})`);
            reasonsTa.push(`அரசிதழ் பதிவுபெற்ற நிலைக்கு விரைவான பதவி உயர்வு வாய்ப்பு`);
          }
          break;

        case 'WORK_LIFE_BALANCE':
        case 'HIGHER_STUDY_TIME':
          score += dept.workLifeBalanceRating * 10;
          if (dept.workLifeBalanceRating >= 4) {
            reasonsEn.push(`Strict daytime hours with zero night/emergency duty`);
            reasonsTa.push(`நிலையான பகல் நேரப் பணி மற்றும் இரவுப் பணிகள் இன்மை`);
          }
          if (dept.jobNature === 'MAINLY_OFFICE') {
            score += 8;
            reasonsEn.push(`Serene office table work ideal for Group 1 / UPSC preparation`);
            reasonsTa.push(`அமைதியான மேஜைப் பணி - உயர்தேர்வுகளுக்கு படிக்க ஏதுவானது`);
          }
          break;

        case 'ADMINISTRATIVE_POWER':
          score += dept.adminPowerRating * 10;
          if (dept.adminPowerRating >= 4) {
            reasonsEn.push(`High executive magisterial / statutory authority in district`);
            reasonsTa.push(`மாவட்டத்தில் உயர்ந்த நிர்வாக அதிகாரம் மற்றும் சமூக மதிப்பு`);
          }
          break;

        case 'HOME_DISTRICT_POSTING':
          if (dept.homeDistrictFeasibility === 'HIGH') {
            score += 30;
            reasonsEn.push(`District unit with offices across taluks & panchayats`);
            reasonsTa.push(`சொந்த மாவட்டத்திலேயே பணிபுரிய அதிக வாய்ப்பு`);
          } else if (dept.homeDistrictFeasibility === 'MEDIUM') {
            score += 15;
          }
          break;
      }

      // Job nature preference
      if (preferFieldOrOffice && preferFieldOrOffice !== 'ANY') {
        if (dept.jobNature === preferFieldOrOffice || dept.jobNature === 'BALANCED') {
          score += 10;
        } else {
          score -= 10;
        }
      }

      // Normalize score between 0 and 100
      const finalScore = Math.min(Math.max(score, 10), 99);

      return {
        department: dept,
        fitScore: finalScore,
        matchReasonEn: reasonsEn.join(' • ') || dept.idealForAspirantsWhoWant,
        matchReasonTa: reasonsTa.join(' • ') || dept.idealForAspirantsWhoWantTa,
      };
    });

    // Sort descending by fitScore
    scored.sort((a, b) => b.fitScore - a.fitScore);

    return scored.map((item, index) => ({
      rank: index + 1,
      department: item.department,
      fitScore: item.fitScore,
      matchReasonEn: item.matchReasonEn,
      matchReasonTa: item.matchReasonTa,
    }));
  }
}
