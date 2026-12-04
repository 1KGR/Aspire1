/**
 * Aspire1 — Phase 11: Exam Watch + Notification Intelligence Types
 */

export type SourceVerificationStatus =
  | 'VERIFIED'
  | 'PENDING_REVIEW'
  | 'OUTDATED'
  | 'SUPERSEDED'
  | 'FAILED_CHECK';

export type SourceType =
  | 'OFFICIAL_NOTIFICATION'
  | 'OFFICIAL_ANNUAL_PLANNER'
  | 'OFFICIAL_SYLLABUS'
  | 'OFFICIAL_APPLICATION_NOTICE'
  | 'OFFICIAL_HALL_TICKET'
  | 'OFFICIAL_ANSWER_KEY'
  | 'OFFICIAL_RESULT'
  | 'OFFICIAL_NEXT_STAGE_NOTICE';

export interface ExamSource {
  id: string;
  organization: string; // e.g. 'TNPSC', 'SSC', 'UPSC'
  examId: string; // e.g. 'tnpsc_g2', 'tnpsc_g4', 'ssc_cgl'
  sourceType: SourceType;
  title: string;
  titleTa: string;
  url: string;
  publishedAt: string;
  lastCheckedAt: string;
  lastChangedAt: string;
  contentHash: string;
  verificationStatus: SourceVerificationStatus;
  contentVersion: string; // e.g. '2026.1'
  previousVersionId?: string;
  officialGazetteNumber?: string;
}

export interface SourceVersion {
  id: string;
  sourceId: string;
  version: string;
  recordedAt: string;
  verificationStatus: SourceVerificationStatus;
  data: Record<string, any>;
  changeSummaryEn?: string;
  changeSummaryTa?: string;
}

export type ChangeType =
  | 'NEW_NOTIFICATION'
  | 'APPLICATION_OPEN'
  | 'APPLICATION_DEADLINE_CHANGED'
  | 'EXAM_DATE_CHANGED'
  | 'HALL_TICKET_RELEASED'
  | 'ANSWER_KEY_RELEASED'
  | 'RESULT_RELEASED'
  | 'NEXT_STAGE_ANNOUNCED'
  | 'SYLLABUS_CHANGED';

export interface ExamChangeEvent {
  id: string;
  sourceId: string;
  examId: string;
  examCode: string;
  changeType: ChangeType;
  titleEn: string;
  titleTa: string;
  descriptionEn: string;
  descriptionTa: string;
  previousValue?: string;
  newValue?: string;
  effectiveDate?: string;
  detectedAt: string;
  urgencyDays?: number; // Days remaining to action/date
}

export type NotificationPriority = 'CRITICAL' | 'IMPORTANT' | 'ROUTINE';

export type UserExamActionType =
  | 'PREPARE_APPLICATION'
  | 'COMPLETE_APPLICATION'
  | 'DOWNLOAD_HALL_TICKET'
  | 'REVIEW_PREPARATION_PLAN'
  | 'CHECK_ANSWER_KEY'
  | 'VIEW_RESULT'
  | 'PREPARE_NEXT_STAGE'
  | 'GENERAL_ACTION';

export interface NotificationRecord {
  id: string;
  userId: string;
  eventId: string;
  sourceId: string;
  examId: string;
  type: ChangeType;
  priority: NotificationPriority;
  titleEn: string;
  titleTa: string;
  bodyEn: string;
  bodyTa: string;
  actionType: UserExamActionType;
  actionCtaEn: string;
  actionCtaTa: string;
  actionUrl?: string;
  sourceRef: string;
  sourceVerifiedAt: string;
  isExperienceAttempt?: boolean;
  createdAt: string;
  sentAt: string;
  readAt: string | null;
  actionTakenAt: string | null;
}

export interface UserExamAction {
  id: string;
  userId: string;
  actionType: UserExamActionType;
  examId: string;
  notificationId?: string;
  completedAt: string;
  notes?: string;
}

export interface WhatChangedSummary {
  hasChanges: boolean;
  count: number;
  headlineEn: string;
  headlineTa: string;
  changes: Array<{
    id: string;
    examId: string;
    textEn: string;
    textTa: string;
    priority: NotificationPriority;
    actionType: UserExamActionType;
    sourceRef: string;
  }>;
}
