/**
 * ASPIRE1 — PEER COHORT & MAINS PEER REVIEW SERVICE (STAGE 21)
 * Manages District Study Circles, Peer Answer Exchange & Rubric Scoring
 */

import {
  StudyCircle,
  MainsQuestionPrompt,
  PeerAnswerSubmission,
  PeerReview,
  MainsRubricCriteria,
  TamilNaduDistrict,
} from '../types/peerCohort';
import {
  CANONICAL_STUDY_CIRCLES,
  CANONICAL_MAINS_QUESTIONS,
  CANONICAL_PEER_SUBMISSIONS,
  CANONICAL_TNPSC_MAINS_RUBRIC,
} from '../data/canonicalPeerCohortData';

const STORAGE_CIRCLES_KEY = 'aspire1_study_circles_v1';
const STORAGE_SUBMISSIONS_KEY = 'aspire1_peer_submissions_v1';
const STORAGE_USER_CIRCLE_KEY = 'aspire1_active_user_circle_id';

export class PeerCohortService {
  /**
   * Loads study circles with local storage persistence
   */
  public static getStudyCircles(districtFilter?: TamilNaduDistrict): StudyCircle[] {
    try {
      const stored = localStorage.getItem(STORAGE_CIRCLES_KEY);
      let circles: StudyCircle[] = stored ? JSON.parse(stored) : CANONICAL_STUDY_CIRCLES;
      if (districtFilter && districtFilter !== 'All Tamil Nadu') {
        circles = circles.filter((c) => c.district === districtFilter);
      }
      return circles;
    } catch {
      return CANONICAL_STUDY_CIRCLES;
    }
  }

  /**
   * Retrieves single circle by ID
   */
  public static getCircleById(id: string): StudyCircle | undefined {
    const circles = this.getStudyCircles();
    return circles.find((c) => c.id === id);
  }

  /**
   * Retrieves user's active joined circle ID
   */
  public static getUserActiveCircleId(): string {
    return localStorage.getItem(STORAGE_USER_CIRCLE_KEY) || 'circle_chennai_sec';
  }

  /**
   * Sets active joined circle
   */
  public static setUserActiveCircleId(circleId: string): void {
    localStorage.setItem(STORAGE_USER_CIRCLE_KEY, circleId);
  }

  /**
   * Returns TNPSC 6-point Mains evaluation rubric
   */
  public static getRubricCriteria(): MainsRubricCriteria[] {
    return CANONICAL_TNPSC_MAINS_RUBRIC;
  }

  /**
   * Retrieves all Mains Question Prompts
   */
  public static getMainsQuestions(): MainsQuestionPrompt[] {
    return CANONICAL_MAINS_QUESTIONS;
  }

  /**
   * Retrieves single question by ID
   */
  public static getQuestionById(id: string): MainsQuestionPrompt | undefined {
    return CANONICAL_MAINS_QUESTIONS.find((q) => q.id === id);
  }

  /**
   * Retrieves all submissions from storage or canonical defaults
   */
  public static getSubmissions(questionId?: string): PeerAnswerSubmission[] {
    try {
      const stored = localStorage.getItem(STORAGE_SUBMISSIONS_KEY);
      let subs: PeerAnswerSubmission[] = stored ? JSON.parse(stored) : CANONICAL_PEER_SUBMISSIONS;
      if (questionId) {
        subs = subs.filter((s) => s.questionId === questionId);
      }
      return subs;
    } catch {
      return CANONICAL_PEER_SUBMISSIONS;
    }
  }

  /**
   * Submits a new student answer for peer review
   */
  public static submitAnswer(
    questionId: string,
    submissionText: string,
    authorDistrict: TamilNaduDistrict = 'Chennai'
  ): PeerAnswerSubmission {
    const subs = this.getSubmissions();
    const q = this.getQuestionById(questionId);

    const words = submissionText.trim().split(/\s+/).filter(Boolean).length;
    const anonymousNum = Math.floor(1000 + Math.random() * 9000);

    // AI Keyword & Mandatory Citations Check
    const strengths: string[] = [];
    const missingKeywords: string[] = [];

    if (q) {
      q.mandatoryCitations.forEach((cite) => {
        const keyword = cite.split(' ')[0].toLowerCase();
        if (submissionText.toLowerCase().includes(keyword)) {
          strengths.push(`Cited core keyword: ${cite}`);
        } else {
          missingKeywords.push(`Consider adding: ${cite}`);
        }
      });
    }

    if (words >= (q ? q.wordLimit * 0.8 : 150)) {
      strengths.push('Satisfied official word limit expectation.');
    } else {
      missingKeywords.push('Answer length is below optimal 10/15-mark presentation depth.');
    }

    const newSub: PeerAnswerSubmission = {
      id: `sub_${Date.now()}`,
      questionId,
      authorId: 'current_user',
      authorAlias: `Aspirant #${anonymousNum} (${authorDistrict})`,
      authorDistrict,
      submissionText,
      wordCount: words,
      submittedAt: 'Just now',
      reviews: [],
      status: 'PENDING_REVIEWS',
      aiDiagnosticFeedback: {
        strengths: strengths.length > 0 ? strengths : ['Structured answer submitted on time.'],
        missingKeywords,
        suggestedSchemeCitations: q ? q.mandatoryCitations.slice(0, 2) : [],
      },
    };

    subs.unshift(newSub);
    localStorage.setItem(STORAGE_SUBMISSIONS_KEY, JSON.stringify(subs));
    return newSub;
  }

  /**
   * Submits a peer review on another aspirant's answer
   */
  public static submitReview(
    submissionId: string,
    reviewData: {
      scores: { criteriaId: string; assignedMarks: number }[];
      strengthsEn: string;
      strengthsTa: string;
      improvementEn: string;
      improvementTa: string;
    }
  ): PeerAnswerSubmission | undefined {
    const subs = this.getSubmissions();
    const targetSub = subs.find((s) => s.id === submissionId);
    if (!targetSub) return undefined;

    const total = reviewData.scores.reduce((sum, item) => sum + item.assignedMarks, 0);

    const newReview: PeerReview = {
      id: `rev_${Date.now()}`,
      reviewerId: 'current_user',
      reviewerName: 'You (Verified Aspirant)',
      reviewerDistrict: 'Chennai',
      isVerifiedEvaluator: true,
      timestamp: 'Just now',
      totalScore: Math.round(total * 10) / 10,
      scores: reviewData.scores,
      strengthsEn: reviewData.strengthsEn || 'Well-argued points and good presentation.',
      strengthsTa: reviewData.strengthsTa || 'சிறப்பான வாதங்கள் மற்றும் நல்ல விடை அமைப்பு.',
      improvementEn: reviewData.improvementEn || 'Could expand further on government policy angles.',
      improvementTa: reviewData.improvementTa || 'அரசின் கொள்கைக் கண்ணோட்டத்தை மேலும் விவரித்திருக்கலாம்.',
    };

    targetSub.reviews.push(newReview);

    // Calculate new average
    const avg =
      targetSub.reviews.reduce((sum, r) => sum + r.totalScore, 0) / targetSub.reviews.length;
    targetSub.averageScore = Math.round(avg * 10) / 10;

    if (targetSub.averageScore >= 13.5) {
      targetSub.status = 'MODEL_ANSWER';
    } else if (targetSub.reviews.length >= 2) {
      targetSub.status = 'EVALUATED';
    }

    localStorage.setItem(STORAGE_SUBMISSIONS_KEY, JSON.stringify(subs));
    return targetSub;
  }
}
