/**
 * Canonical Types for the Aspire1 Academic PYQ & Study Ecosystem
 * Strictly derived from the official Tamil Nadu Previous Year Question architecture (tamizhibooks.com reference).
 * Distinguishes OFFICIAL_PYQ, AI_GENERATED, and COMMUNITY_SHARED provenance with zero confusion.
 */

export type ExamFamily =
  | 'Group I / IA / IB / IC'
  | 'Group II / IIA / III'
  | 'Group IV / V-VIII'
  | 'Technical Services'
  | 'Departmental / Other';

export type SyllabusUnitId =
  | '1'   // General Science
  | '2'   // Geography of India
  | '3A'  // History, Culture of India
  | '3B'  // Indian National Movement
  | '4'   // Indian Polity
  | '5A'  // Indian Economy
  | '5B'  // Development Administration in Tamil Nadu
  | '6A'  // Socio-Political Movements & Freedom Struggle in Tamil Nadu
  | '6B'  // Tamil Society, Heritage & Archaeology
  | '6C'  // Thirukkural
  | '7'   // Aptitude & Mental Ability
  | '8';  // Reasoning

export type AcademicQuestionType =
  | 'simple'             // Standard single stem MCQ
  | 'SINGLE_MCQ'
  | 'assertion_reason'   // Assertion [A] and Reason [R] with verdict analysis
  | 'ASSERTION_REASON'
  | 'match_table'        // Column pair matching
  | 'MATCH_FOLLOWING'
  | 'multi_statement'    // Statements (i), (ii), (iii), (iv) combination
  | 'STATEMENT_BASED'
  | 'numerical'
  | 'NUMERICAL'
  | 'subjective';        // Mains / Analytical essay answer

export type QuestionProvenanceType =
  | 'OFFICIAL_PYQ'       // Genuine past question from commission gazette
  | 'AI_PRACTICE'        // Generated practice drill by AspireAI
  | 'CURATED_PRACTICE'   // Curated syllabus practice
  | 'AI_GENERATED'       // Backward compatibility alias
  | 'COMMUNITY_SHARED';  // Contributed by learner / peer study circle

export type UserPracticeStatus =
  | 'unattempted'
  | 'correct'
  | 'incorrect'
  | 'marked_for_review'
  | 'bookmarked';

export interface QuestionStatement {
  label: string; // e.g. "(i)", "(ii)"
  textEn: string;
  textTa: string;
}

export interface MatchTableRow {
  leftEn: string;
  leftTa: string;
  rightEn: string;
  rightTa: string;
}

export interface QuestionOption {
  label: 'A' | 'B' | 'C' | 'D' | 'E';
  textEn: string;
  textTa: string;
}

export interface VerdictTableRow {
  item: string;
  verdictEn: string;
  verdictTa: string;
  reasonEn: string;
  reasonTa: string;
}

export interface QuestionExplanation {
  verdictTable?: VerdictTableRow[];
  whyEn?: string;
  whyTa?: string;
  distractors?: { label: string; en: string; ta: string }[];
}

export interface QuestionProvenance {
  type: QuestionProvenanceType;
  sourceName: string;         // e.g. "Tamil Nadu Public Service Commission"
  paperName: string;          // e.g. "Combined Civil Services Exam I (Group I)"
  year: string;               // e.g. "2026", "2025"
  verifiedAt: string;         // e.g. "2026-08-20"
  badgeText: string;          // e.g. "Official PYQ · 2026 Group I"
}

export interface QuestionIntelligence {
  repetitionFrequency?: number; // Real observed appearance count (only if verified >= 2)
  appearanceYears?: string[];
  isHighYield: boolean;
  relatedTopicId?: string;
  relatedBookId?: string;
  commonTrapEn?: string;
  commonTrapTa?: string;
  insightTip?: string;        // e.g. "You've seen this concept 3 times"
}

export interface AcademicPYQ {
  id: string;
  number: number;
  paperId: string;
  paperName: string;
  paperYear: string;
  examFamily: ExamFamily;
  unitId: SyllabusUnitId;
  unitNameEn: string;
  unitNameTa: string;
  theme: string;
  topic: string;
  questionType: AcademicQuestionType;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  marks: number;
  stemEn: string;
  stemTa: string;
  // Specialized types
  assertionEn?: string;
  assertionTa?: string;
  reasonEn?: string;
  reasonTa?: string;
  statements?: QuestionStatement[];
  tableRows?: MatchTableRow[];
  // Options & Solution
  options: QuestionOption[];
  correctOption: 'A' | 'B' | 'C' | 'D' | 'E';
  explanation: QuestionExplanation;
  // Provenance & Intelligence
  provenance: QuestionProvenance;
  intelligence: QuestionIntelligence;
  // User interaction state
  userStatus?: UserPracticeStatus;
  selectedOption?: 'A' | 'B' | 'C' | 'D' | 'E';
  lastAttemptedAt?: string;
  notes?: string;
}

export interface SyllabusUnitMetadata {
  id: SyllabusUnitId;
  code: string;
  nameEn: string;
  nameTa: string;
  descriptionEn: string;
  descriptionTa: string;
  themes: {
    themeName: string;
    topics: string[];
  }[];
  totalPYQCount: number;
  highYieldTopics: string[];
}

export interface ExamFilterCriteria {
  unitId: SyllabusUnitId | 'all';
  family: ExamFamily | 'all';
  year: string | 'all';
  questionType: AcademicQuestionType | 'all';
  difficulty: 'EASY' | 'MEDIUM' | 'HARD' | 'all';
  provenance: QuestionProvenanceType | 'all';
  status: UserPracticeStatus | 'all';
  searchQuery: string;
}

export interface ExamSessionConfig {
  id: string;
  titleEn: string;
  titleTa: string;
  subject: string;
  units: SyllabusUnitId[];
  durationMinutes: number;
  totalMarks: number;
  questionCount: number;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD' | 'MIXED';
  negativeMarkingPerWrong: number; // 0 for TNPSC Prelims, 0.33 for others
}

export interface ExamSessionResult {
  sessionId: string;
  score: number;
  maxScore: number;
  percentageScore: number;
  timeSpentSeconds: number;
  totalTimeSeconds: number;
  totalQuestions: number;
  attemptedCount: number;
  correctCount: number;
  incorrectCount: number;
  skippedCount: number;
  weakTopics: {
    unitId: SyllabusUnitId;
    topic: string;
    incorrectCount: number;
    recommendedLessonId?: string;
  }[];
  strongTopics: string[];
  reviewedQuestions: {
    questionId: string;
    questionNumber: number;
    userSelected: 'A' | 'B' | 'C' | 'D' | 'E' | null;
    correctOption: 'A' | 'B' | 'C' | 'D' | 'E';
    isCorrect: boolean;
  }[];
}
