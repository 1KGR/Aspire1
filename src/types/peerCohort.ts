/**
 * ASPIRE1 — PEER COHORT BENCHMARKING & MAINS PEER-REVIEW TYPE DEFINITIONS (STAGE 21)
 * District Study Circles, Distributed Peer Evaluation & TNPSC 6-Point Rubric
 */

export type TamilNaduDistrict =
  | 'Chennai'
  | 'Madurai'
  | 'Coimbatore'
  | 'Tiruchirappalli'
  | 'Salem'
  | 'Tirunelveli'
  | 'Erode'
  | 'Vellore'
  | 'Thanjavur'
  | 'Dindigul'
  | 'Kanyakumari'
  | 'Dharmapuri'
  | 'Ramanathapuram'
  | 'All Tamil Nadu';

export interface PeerMember {
  id: string;
  name: string;
  district: TamilNaduDistrict;
  targetExam: 'TNPSC Group 1' | 'TNPSC Group 2 / 2A' | 'Combined Civil Services';
  streakDays: number;
  accuracyRate: number; // 0 to 100
  reviewsCompleted: number;
  avatarColor: string;
  isOnline: boolean;
  role: 'Leader' | 'Moderator' | 'Senior Aspirant' | 'Member';
}

export interface StudyCircleActivity {
  id: string;
  circleId: string;
  memberId: string;
  memberName: string;
  action: 'SUBMITTED_ANSWER' | 'REVIEWED_PEER' | 'COMPLETED_MOCK' | 'ACHIEVED_STREAK';
  titleEn: string;
  titleTa: string;
  timestamp: string;
  badge?: string;
}

export interface StudyCircle {
  id: string;
  nameEn: string;
  nameTa: string;
  district: TamilNaduDistrict;
  targetExam: string;
  memberCount: number;
  activeTodayCount: number;
  weeklyTarget: string;
  weeklyTargetTa: string;
  progressPercent: number;
  rankInState: number;
  bannerGradient: string;
  members: PeerMember[];
  activities: StudyCircleActivity[];
}

export interface MainsRubricCriteria {
  id: string;
  labelEn: string;
  labelTa: string;
  maxMarks: number;
  descriptionEn: string;
  descriptionTa: string;
}

export interface RubricScoreItem {
  criteriaId: string;
  assignedMarks: number;
  evaluatorNote?: string;
}

export interface PeerReview {
  id: string;
  reviewerId: string;
  reviewerName: string;
  reviewerDistrict: TamilNaduDistrict;
  scores: RubricScoreItem[];
  totalScore: number; // sum of criteria scores
  strengthsEn: string;
  strengthsTa: string;
  improvementEn: string;
  improvementTa: string;
  isVerifiedEvaluator: boolean;
  timestamp: string;
}

export interface MainsQuestionPrompt {
  id: string;
  paper: 'Paper II' | 'Paper III' | 'Paper IV';
  unit: 'Unit 5: Polity' | 'Unit 8: Heritage & Social Movements' | 'Unit 9: Development Administration';
  marks: 10 | 15;
  wordLimit: 150 | 250;
  questionEn: string;
  questionTa: string;
  modelOutlineEn: string[];
  modelOutlineTa: string[];
  mandatoryCitations: string[]; // e.g., "Article 213", "S.R. Bommai Case", "G.O. No. 613"
  activeSubmissionsCount: number;
}

export interface PeerAnswerSubmission {
  id: string;
  questionId: string;
  authorId: string;
  authorAlias: string; // Anonymous alias e.g. "Aspirant #7410"
  authorDistrict: TamilNaduDistrict;
  submissionText: string;
  wordCount: number;
  submittedAt: string;
  reviews: PeerReview[];
  averageScore?: number;
  aiDiagnosticFeedback?: {
    strengths: string[];
    missingKeywords: string[];
    suggestedSchemeCitations: string[];
  };
  status: 'PENDING_REVIEWS' | 'EVALUATED' | 'MODEL_ANSWER';
}
