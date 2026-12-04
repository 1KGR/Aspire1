import crypto from 'crypto';
import { cloudDB } from '../db/cloudDatabase';
import { NotificationDecisionService } from './notificationDecisionService';
import {
  ExamSource,
  SourceVersion,
  ExamChangeEvent,
  ChangeType,
} from '../../src/types/examWatch';

export class ExamWatchService {
  /**
   * Compute a deterministic hash of meaningful content fields,
   * deliberately ignoring volatile timestamps and formatting spaces.
   */
  public static computeContentHash(content: Record<string, any>): string {
    const canonical = Object.keys(content)
      .sort()
      .filter((k) => !['lastCheckedAt', 'timestamp', 'generatedAt', 'cssStyles'].includes(k))
      .reduce((acc, k) => {
        acc[k] = typeof content[k] === 'string' ? content[k].trim() : content[k];
        return acc;
      }, {} as Record<string, any>);

    return crypto.createHash('sha256').update(JSON.stringify(canonical)).digest('hex');
  }

  /**
   * Get all registered official sources
   */
  public static getSources(): ExamSource[] {
    return cloudDB.getExamSources();
  }

  /**
   * Get source by ID
   */
  public static getSourceById(id: string): ExamSource | null {
    return cloudDB.getExamSourceById(id);
  }

  /**
   * Detect changes between an existing source version and a new version
   */
  public static detectChange(
    sourceId: string,
    newData: Record<string, any>
  ): { hasChanged: boolean; changeType?: ChangeType; diff?: { previous: any; current: any } } {
    const source = cloudDB.getExamSourceById(sourceId);
    if (!source) {
      return { hasChanged: false };
    }

    const versions = cloudDB.getSourceVersions(sourceId);
    const latestVersion = versions[versions.length - 1];
    const prevData = latestVersion ? latestVersion.data : {};

    // 1. Exam Date Changed
    if (newData.examDate && prevData.examDate && newData.examDate !== prevData.examDate) {
      return {
        hasChanged: true,
        changeType: 'EXAM_DATE_CHANGED',
        diff: { previous: prevData.examDate, current: newData.examDate },
      };
    }

    // 2. Application Deadline Changed
    if (
      newData.applicationCloses &&
      prevData.applicationCloses &&
      newData.applicationCloses !== prevData.applicationCloses
    ) {
      return {
        hasChanged: true,
        changeType: 'APPLICATION_DEADLINE_CHANGED',
        diff: { previous: prevData.applicationCloses, current: newData.applicationCloses },
      };
    }

    // 3. Application Window Opened
    if (newData.applicationOpens && !prevData.applicationOpens) {
      return {
        hasChanged: true,
        changeType: 'APPLICATION_OPEN',
        diff: { previous: null, current: newData.applicationOpens },
      };
    }

    // 4. Hall Ticket Released
    if (newData.hallTicketReleased && !prevData.hallTicketReleased) {
      return {
        hasChanged: true,
        changeType: 'HALL_TICKET_RELEASED',
        diff: { previous: false, current: true },
      };
    }

    // 5. Answer Key Released
    if (newData.answerKeyReleased && !prevData.answerKeyReleased) {
      return {
        hasChanged: true,
        changeType: 'ANSWER_KEY_RELEASED',
        diff: { previous: false, current: true },
      };
    }

    // 6. Result Released
    if (newData.resultReleased && !prevData.resultReleased) {
      return {
        hasChanged: true,
        changeType: 'RESULT_RELEASED',
        diff: { previous: false, current: true },
      };
    }

    // Hash check fallback for general new notification
    const newHash = this.computeContentHash(newData);
    if (source.contentHash !== newHash) {
      return {
        hasChanged: true,
        changeType: 'NEW_NOTIFICATION',
        diff: { previous: source.contentHash, current: newHash },
      };
    }

    return { hasChanged: false };
  }

  /**
   * Publish a verified change event and update version audit trail
   */
  public static publishVerifiedChange(params: {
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
    urgencyDays?: number;
    newData: Record<string, any>;
  }): ExamChangeEvent {
    const now = new Date().toISOString();
    const source = cloudDB.getExamSourceById(params.sourceId);

    // 1. Supersede previous versions
    const existingVersions = cloudDB.getSourceVersions(params.sourceId);
    existingVersions.forEach((v) => {
      v.verificationStatus = 'SUPERSEDED';
    });

    // 2. Add new verified version
    const newVersionNumber = `${new Date().getFullYear()}.${existingVersions.length + 1}`;
    const newVersion: SourceVersion = {
      id: `ver_${params.sourceId}_${Date.now()}`,
      sourceId: params.sourceId,
      version: newVersionNumber,
      recordedAt: now,
      verificationStatus: 'VERIFIED',
      data: params.newData,
      changeSummaryEn: params.descriptionEn,
      changeSummaryTa: params.descriptionTa,
    };
    cloudDB.addSourceVersion(newVersion);

    // 3. Update active source
    if (source) {
      source.lastChangedAt = now;
      source.lastCheckedAt = now;
      source.contentVersion = newVersionNumber;
      source.contentHash = this.computeContentHash(params.newData);
      source.verificationStatus = 'VERIFIED';
      source.previousVersionId = newVersion.id;
      cloudDB.saveExamSource(source);
    }

    // 4. Create structured Change Event
    const changeEvent: ExamChangeEvent = {
      id: `change_${params.examId}_${Date.now()}`,
      sourceId: params.sourceId,
      examId: params.examId,
      examCode: params.examCode,
      changeType: params.changeType,
      titleEn: params.titleEn,
      titleTa: params.titleTa,
      descriptionEn: params.descriptionEn,
      descriptionTa: params.descriptionTa,
      previousValue: params.previousValue,
      newValue: params.newValue,
      effectiveDate: params.effectiveDate,
      detectedAt: now,
      urgencyDays: params.urgencyDays,
    };
    cloudDB.addExamChange(changeEvent);

    // 5. Evaluate relevance & create notifications for active users
    NotificationDecisionService.processChangeEvent(changeEvent);

    return changeEvent;
  }

  /**
   * Get all registered changes, optionally filtered by examId
   */
  public static getChanges(examId?: string): ExamChangeEvent[] {
    return cloudDB.getExamChanges(examId);
  }

  /**
   * Get recent meaningful changes for user's selected exams
   */
  public static getRecentChangesForUser(userId: string): ExamChangeEvent[] {
    const userTargets = cloudDB.getExamTargets(userId) || [];
    const targetExamIds = new Set(userTargets.map((t: any) => t.id || t.examId));
    // Also include default tnpsc_g2 if user has no explicit target yet
    if (targetExamIds.size === 0) {
      targetExamIds.add('tnpsc_g2');
    }

    const allChanges = cloudDB.getExamChanges();
    return allChanges.filter((c) => targetExamIds.has(c.examId));
  }
}
