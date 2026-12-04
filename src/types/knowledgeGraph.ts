/**
 * Aspire1 Canonical Knowledge Graph & Provenance Data Types
 * Hierarchy: Exam -> Subject -> Unit -> Topic -> Concept -> PYQ -> Mastery
 */

export type SourceType =
  | 'OFFICIAL_TNPSC_SYLLABUS'
  | 'SAMACHEER_KALVI_TEXTBOOK'
  | 'OFFICIAL_TNPSC_PYQ'
  | 'STATUTORY_CONSTITUTIONAL_TEXT'
  | 'AI_GROUNDED_EXPLANATION';

export type VerificationStatus =
  | 'OFFICIAL_VERIFIED'
  | 'ACADEMIC_COUNCIL_REVIEWED'
  | 'COMMUNITY_VERIFIED';

export type ConceptImportance = 'CRITICAL' | 'HIGH' | 'MEDIUM';

export interface TextbookCitation {
  textbookName: string; // e.g. "10th Standard Social Science (Civics)"
  board: 'Tamil Nadu State Board (Samacheer Kalvi)';
  grade: number; // e.g. 10
  term?: number;
  chapterNumber: number;
  chapterTitleEn: string;
  chapterTitleTa: string;
  pageRange?: string; // e.g. "pp. 172–176"
  officialWebLink?: string;
}

export interface ExaminerTrap {
  trapEn: string;
  trapTa: string;
  whyCandidatesStumble: string;
  correctResolution: string;
}

export interface ConceptNode {
  id: string; // e.g. "concept_polity_writs_jurisdiction"
  topicId: string;
  code: string; // e.g. "POL-UNIT5-C04"
  titleEn: string;
  titleTa: string;
  definitionEn: string;
  definitionTa: string;
  keyArticlesOrFormulas: string[]; // e.g. ["Article 32", "Article 226"]
  importance: ConceptImportance;
  appearanceFrequencyPast10Years: number; // e.g. 8
  prerequisiteConceptIds: string[]; // Concepts to understand first
  relatedConceptIds: string[];
  overlappingTopicIds: string[]; // Cross-subject overlaps (e.g. Unit 8 & Unit 4)
  samacheerCitations: TextbookCitation[];
  examinerTraps: ExaminerTrap[];
  mnemonics?: {
    en: { code: string; meaning: string };
    ta: { code: string; meaning: string };
  };
  unitNumber?: number;
  relatedSchemeIds?: string[];
  relatedArchaeologySiteIds?: string[];
}

export interface OfficialPYQProvenance {
  examName: string; // e.g. "TNPSC Group II / IIA Services"
  examCode: string; // e.g. "TNPSC_G2"
  year: number; // e.g. 2024
  examSession: 'Prelims' | 'Mains';
  paper: string; // e.g. "General Studies Paper I"
  questionNumber: number; // e.g. 42
  officialAnswerKey: string; // e.g. "B"
  notificationNumber?: string;
  verifiedBy: string;
  verifiedAt: string;
}

export interface CanonicalPYQNode {
  id: string; // e.g. "pyq_tnpsc_g2_2024_q42"
  conceptId: string;
  topicId: string;
  provenance: OfficialPYQProvenance;
  stemEn: string;
  stemTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
  questionType: 'SINGLE_MCQ' | 'STATEMENT_BASED' | 'MATCH_THE_FOLLOWING' | 'ASSERTION_REASON';
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
}

export interface TopicNode {
  id: string; // e.g. "topic_fundamental_rights"
  unitId: string;
  subjectId: string;
  code: string; // e.g. "TOPIC_POL_5_02"
  titleEn: string;
  titleTa: string;
  descriptionEn: string;
  descriptionTa: string;
  estimatedHours: number;
  conceptsCount: number;
  pyqCount: number;
  weightagePercentage: number;
  conceptIds: string[];
  prerequisiteTopicIds: string[];
  crossSubjectOverlapTopicIds: string[];
}

export interface UnitNode {
  id: string; // e.g. "unit_5_indian_polity"
  subjectId: string;
  unitNumber: number; // e.g. 5
  code: string; // e.g. "TNPSC_GS_UNIT_05"
  officialTitleEn: string; // e.g. "Unit 5: Indian Polity"
  officialTitleTa: string; // e.g. "அலகு 5: இந்திய ஆட்சியியல்"
  syllabusDescriptionEn: string;
  syllabusDescriptionTa: string;
  topicIds: string[];
}

export interface SubjectNode {
  id: string; // e.g. "subject_indian_polity"
  examId: string;
  code: string; // e.g. "GS_POLITY"
  nameEn: string;
  nameTa: string;
  category: 'General Studies' | 'General Tamil' | 'Aptitude & Mental Ability';
  totalUnits: number;
  unitIds: string[];
}

export interface ExamNode {
  id: string; // e.g. "tnpsc_group2"
  code: string; // e.g. "TNPSC_G2"
  nameEn: string;
  nameTa: string;
  conductingBody: 'Tamil Nadu Public Service Commission';
  syllabusVersion: string; // e.g. "2024_REVISED_SCHEME"
  totalMarks: number;
  stages: ('Prelims' | 'Mains' | 'Interview')[];
  subjectIds: string[];
}

export interface UserConceptMastery {
  userId: string;
  conceptId: string;
  masteryLevel: 'UNTESTED' | 'DEVELOPING' | 'PROFICIENT' | 'MASTERED';
  confidenceScorePct: number;
  attemptsCount: number;
  correctCount: number;
  lastAttemptedAt?: string;
  nextReviewDueAt?: string;
  consecutiveCorrect: number;
  identifiedMistakesCount: number;
}

export interface GroundedContextBundle {
  concept: ConceptNode;
  topicTitleEn: string;
  topicTitleTa: string;
  unitTitleEn: string;
  unitTitleTa: string;
  textbookCitations: TextbookCitation[];
  examinerTraps: ExaminerTrap[];
  authenticPYQs: CanonicalPYQNode[];
  canonicalArticlesOrFormulas: string[];
  groundingInstruction: string;
}

export interface CrossSyllabusBridge {
  id: string;
  bridgeNameEn: string;
  bridgeNameTa: string;
  sourceUnitNumber: number;
  sourceUnitTitle: string;
  sourceConceptId: string;
  sourceConceptTitleEn: string;
  sourceConceptTitleTa: string;
  targetUnitNumber: number;
  targetUnitTitle: string;
  targetConceptId: string;
  targetConceptTitleEn: string;
  targetConceptTitleTa: string;
  pedagogicalRationaleEn: string;
  pedagogicalRationaleTa: string;
  tnpscQuestionAngleEn: string;
  tnpscQuestionAngleTa: string;
  keySamacheerReference: string;
}

export interface DiagnosticDrillQuestion {
  id: string;
  conceptId: string;
  conceptTitleEn: string;
  conceptTitleTa: string;
  tier: 'PREREQUISITE_CHECK' | 'CORE_CONCEPT' | 'EXAMINER_TRAP';
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
  examinerTrapWarning?: string;
  samacheerCitation: string;
}

export interface BottleneckDiagnosticSummary {
  overallHealthScore: number; // 0 to 100
  totalConceptsEvaluated: number;
  masteredCount: number;
  developingCount: number;
  criticalBottlenecksCount: number;
  criticalBottlenecks: Array<{
    concept: ConceptNode;
    hopLevel: number;
    unresolvedMistakesCount: number;
    recommendedSamacheer: TextbookCitation;
    prescribedFixStep: string;
    prerequisiteTitleEn: string;
    prerequisiteTitleTa: string;
  }>;
  bridgesCount: number;
}
