import { cloudDB } from '../db/cloudDatabase';
import {
  ExamChangeEvent,
  NotificationRecord,
  NotificationPriority,
  UserExamActionType,
} from '../../src/types/examWatch';

export class NotificationDecisionService {
  /**
   * Deterministically calculate priority based on event type and urgency window
   */
  public static calculatePriority(event: ExamChangeEvent): NotificationPriority {
    // 1. Application deadline window checks
    if (
      event.changeType === 'APPLICATION_DEADLINE_CHANGED' ||
      event.titleEn.toLowerCase().includes('application clos') ||
      event.titleEn.toLowerCase().includes('application deadline')
    ) {
      if (event.urgencyDays !== undefined) {
        if (event.urgencyDays <= 3) return 'CRITICAL';
        if (event.urgencyDays <= 7) return 'IMPORTANT';
        return 'ROUTINE';
      }
      return 'CRITICAL';
    }

    // 2. Exam date changed is critical or important
    if (event.changeType === 'EXAM_DATE_CHANGED') {
      return 'CRITICAL';
    }

    // 3. Hall ticket release close to exam is critical
    if (event.changeType === 'HALL_TICKET_RELEASED') {
      if (event.urgencyDays !== undefined && event.urgencyDays <= 5) {
        return 'CRITICAL';
      }
      return 'IMPORTANT';
    }

    // 4. Important category
    if (
      [
        'NEW_NOTIFICATION',
        'APPLICATION_OPEN',
        'ANSWER_KEY_RELEASED',
        'RESULT_RELEASED',
        'NEXT_STAGE_ANNOUNCED',
      ].includes(event.changeType)
    ) {
      return 'IMPORTANT';
    }

    return 'ROUTINE';
  }

  /**
   * Determine the appropriate action and CTA
   */
  public static determineAction(event: ExamChangeEvent): {
    actionType: UserExamActionType;
    actionCtaEn: string;
    actionCtaTa: string;
  } {
    switch (event.changeType) {
      case 'APPLICATION_OPEN':
        return {
          actionType: 'PREPARE_APPLICATION',
          actionCtaEn: 'Prepare Application',
          actionCtaTa: 'விண்ணப்பிக்க தயாராகுங்கள்',
        };
      case 'APPLICATION_DEADLINE_CHANGED':
        return {
          actionType: 'COMPLETE_APPLICATION',
          actionCtaEn: 'Complete Application',
          actionCtaTa: 'விண்ணப்பத்தை சமர்ப்பிக்கவும்',
        };
      case 'HALL_TICKET_RELEASED':
        return {
          actionType: 'DOWNLOAD_HALL_TICKET',
          actionCtaEn: 'Download Hall Ticket',
          actionCtaTa: 'நுழைவுச் சீட்டு பதிவிறக்கம்',
        };
      case 'EXAM_DATE_CHANGED':
        return {
          actionType: 'REVIEW_PREPARATION_PLAN',
          actionCtaEn: 'Review Preparation Plan',
          actionCtaTa: 'பயிற்சி திட்டத்தை மதிப்பாய்வு செய்க',
        };
      case 'ANSWER_KEY_RELEASED':
        return {
          actionType: 'CHECK_ANSWER_KEY',
          actionCtaEn: 'Check Answer Key',
          actionCtaTa: 'விடைக்குறிப்பை சரிபார்க்கவும்',
        };
      case 'RESULT_RELEASED':
        return {
          actionType: 'VIEW_RESULT',
          actionCtaEn: 'View Result',
          actionCtaTa: 'முடிவுகளை பார்க்கவும்',
        };
      case 'NEXT_STAGE_ANNOUNCED':
        return {
          actionType: 'PREPARE_NEXT_STAGE',
          actionCtaEn: 'Prepare Next Stage',
          actionCtaTa: 'அடுத்த கட்டத்திற்கு தயாராகுங்கள்',
        };
      default:
        return {
          actionType: 'GENERAL_ACTION',
          actionCtaEn: 'View Update',
          actionCtaTa: 'விவரங்களை பார்க்கவும்',
        };
    }
  }

  /**
   * Process a verified change event across all active users in the database
   */
  public static processChangeEvent(event: ExamChangeEvent): void {
    const userSet = new Set(Object.keys(cloudDB.getAllUsers() || {}));
    userSet.add('user_default');
    const targetUsers = Array.from(userSet);

    for (const userId of targetUsers) {
      this.evaluateForUser(userId, event);
    }
  }

  /**
   * Evaluate whether an event is relevant to a specific user and create a notification if so
   */
  public static evaluateForUser(userId: string, event: ExamChangeEvent): NotificationRecord | null {
    const userTargets = cloudDB.getExamTargets(userId) || [];
    let isRelevant = false;
    let isExperienceAttempt = false;

    // Check if user has targeted this exam
    if (userTargets.length === 0) {
      // Default to TNPSC Group II relevance for guest/new aspirants
      if (event.examId === 'tnpsc_g2' || event.examId === 'tnpsc_g4') {
        isRelevant = true;
      }
    } else {
      const match = userTargets.find((t: any) => t.id === event.examId || t.examId === event.examId);
      if (match) {
        isRelevant = true;
        isExperienceAttempt = match.relationship === 'EXPERIENCE_ATTEMPT';
      }
    }

    // Do NOT notify for unrelated exams (e.g. UPSC event for a TNPSC-only aspirant)
    if (!isRelevant) {
      return null;
    }

    const priority = this.calculatePriority(event);
    const { actionType, actionCtaEn, actionCtaTa } = this.determineAction(event);

    const now = new Date().toISOString();
    const notification: NotificationRecord = {
      id: `notif_${userId}_${event.id}`,
      userId,
      eventId: event.id,
      sourceId: event.sourceId,
      examId: event.examId,
      type: event.changeType,
      priority,
      titleEn: event.titleEn,
      titleTa: event.titleTa,
      bodyEn: event.descriptionEn,
      bodyTa: event.descriptionTa,
      actionType,
      actionCtaEn,
      actionCtaTa,
      sourceRef: event.sourceId,
      sourceVerifiedAt: event.detectedAt,
      isExperienceAttempt,
      createdAt: now,
      sentAt: now,
      readAt: null,
      actionTakenAt: null,
    };

    cloudDB.addNotification(userId, notification);
    return notification;
  }
}
