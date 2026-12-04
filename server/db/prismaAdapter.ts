/**
 * Aspire1 Database Adapter — MongoDB (Mongoose) + JSON fallback
 * Same public interface as the previous Prisma adapter.
 * All callers use ONLY this module — never import models or cloudDB directly.
 */
import { cloudDB } from './cloudDatabase';
import { getMongoClient } from './mongoClient';
import {
  UserModel, UserSessionModel, OtpRecordModel, ProfileModel,
  UserPreferenceModel, ExamTargetModel, DailyPlanModel,
  KnowledgeProgressModel, QuestionAttemptModel, MistakeModel,
  AcademyDocModel, ExamSourceModel, ExamChangeModel,
  NotificationModel, DeletionJobModel, AiUsageLogModel,
} from './mongoModels';
import type { SessionRecord } from '../auth/sessionManager';
import { logger } from '../middleware/requestLogger';
import { randomUUID } from 'crypto';

let _mongo: any = null;
let _mongoLoaded = false;

export function isSilentFallbackPreventedInProduction(): boolean {
  return process.env.NODE_ENV === 'production' && !process.env.MONGODB_URI;
}

export function assertValidDatabaseState(operation?: string): void {
  if (isSilentFallbackPreventedInProduction()) {
    throw new Error(
      `[Production DB Error] Silent fallback to JSON persistence is forbidden in production. MONGODB_URI must be configured${operation ? ` to execute: ${operation}` : ''}.`
    );
  }
}

async function mongo(operation?: string): Promise<boolean> {
  if (!_mongoLoaded) {
    _mongo = await getMongoClient();
    _mongoLoaded = true;
  }
  if (!_mongo) {
    assertValidDatabaseState(operation);
    return false;
  }
  return true;
}

function newId(): string {
  return randomUUID();
}

export const db = {
  // ============================================================
  // SESSIONS
  // ============================================================
  async createSession(record: SessionRecord): Promise<void> {
    if (await mongo('createSession')) {
      await UserSessionModel.findOneAndUpdate(
        { token: record.token },
        { token: record.token, userId: record.userId, provider: record.provider, firebaseUid: record.firebaseUid ?? null, expiresAt: new Date(record.expiresAt) },
        { upsert: true, new: true }
      );
    } else {
      cloudDB.createSession(record.token, record.userId, record.expiresAt);
    }
  },

  async getSession(token: string): Promise<SessionRecord | null> {
    if (await mongo('getSession')) {
      const row = await UserSessionModel.findOne({ token }).lean();
      if (!row) return null;
      return { token: row.token, userId: row.userId, provider: row.provider, createdAt: (row as any).createdAt?.toISOString() ?? new Date().toISOString(), expiresAt: row.expiresAt.toISOString(), firebaseUid: row.firebaseUid ?? undefined };
    }
    const s = cloudDB.getSession(token);
    if (!s) return null;
    return { token, userId: s.userId, provider: 'jwt', createdAt: new Date().toISOString(), expiresAt: s.expiresAt };
  },

  async deleteSession(token: string): Promise<void> {
    if (await mongo('deleteSession')) {
      await UserSessionModel.deleteOne({ token }).catch(() => {});
    } else {
      cloudDB.deleteSession(token);
    }
  },

  async deleteAllUserSessions(userId: string): Promise<number> {
    if (await mongo('deleteAllUserSessions')) {
      const r = await UserSessionModel.deleteMany({ userId });
      return r.deletedCount ?? 0;
    }
    return cloudDB.deleteAllUserSessions(userId);
  },

  async updateSessionExpiry(token: string, expiresAt: string): Promise<void> {
    if (await mongo('updateSessionExpiry')) {
      await UserSessionModel.updateOne({ token }, { expiresAt: new Date(expiresAt) });
    }
  },

  // ============================================================
  // USERS
  // ============================================================
  async getUser(userId: string): Promise<any | null> {
    if (await mongo('getUser')) {
      const u = await UserModel.findById(userId).lean();
      if (!u) return null;
      return { ...u, id: (u as any)._id };
    }
    return cloudDB.getUser(userId);
  },

  async upsertUser(userId: string, data: any): Promise<any> {
    if (await mongo('upsertUser')) {
      const u = await UserModel.findByIdAndUpdate(userId, { ...data, _id: userId }, { upsert: true, new: true }).lean();
      return { ...u, id: (u as any)?._id };
    }
    return cloudDB.upsertUser(userId, data);
  },

  async deleteUser(userId: string): Promise<void> {
    if (await mongo('deleteUser')) {
      await UserModel.findByIdAndDelete(userId);
    } else {
      cloudDB.deleteUser(userId);
    }
  },

  // ============================================================
  // PROFILES & PREFERENCES
  // ============================================================
  async getProfile(userId: string): Promise<any | null> {
    if (await mongo('getProfile')) return ProfileModel.findOne({ userId }).lean();
    return cloudDB.getUser(userId);
  },

  async saveProfile(userId: string, data: any): Promise<void> {
    if (await mongo('saveProfile')) {
      await ProfileModel.findOneAndUpdate({ userId }, { ...data, userId }, { upsert: true, new: true });
    } else {
      cloudDB.saveUser({ ...cloudDB.getUser(userId), ...data, id: userId });
    }
  },

  async getPreferences(userId: string): Promise<any | null> {
    if (await mongo('getPreferences')) return UserPreferenceModel.findOne({ userId }).lean();
    return cloudDB.getPreferences(userId);
  },

  async savePreferences(userId: string, data: any): Promise<void> {
    if (await mongo('savePreferences')) {
      await UserPreferenceModel.findOneAndUpdate({ userId }, { ...data, userId }, { upsert: true, new: true });
    } else {
      cloudDB.savePreferences(userId, data);
    }
  },

  // ============================================================
  // EXAM TARGETS
  // ============================================================
  async getExamTargets(userId: string): Promise<any[]> {
    if (await mongo('getExamTargets')) return ExamTargetModel.find({ userId }).sort({ createdAt: 1 }).lean();
    return cloudDB.getExamTargets(userId) ?? [];
  },

  async saveExamTargets(userId: string, targets: any[]): Promise<void> {
    if (await mongo('saveExamTargets')) {
      await ExamTargetModel.deleteMany({ userId });
      if (targets.length) await ExamTargetModel.insertMany(targets.map(t => ({ ...t, userId, _id: t.id ?? newId() })));
    } else {
      cloudDB.saveExamTargets(userId, targets);
    }
  },

  // ============================================================
  // DAILY PLANS
  // ============================================================
  async getDailyPlans(userId: string): Promise<any[]> {
    if (await mongo('getDailyPlans')) return DailyPlanModel.find({ userId }).sort({ date: -1 }).limit(90).lean();
    return cloudDB.getDailyPlans(userId) ?? [];
  },

  async saveDailyPlan(userId: string, plan: any): Promise<void> {
    if (await mongo('saveDailyPlan')) {
      await DailyPlanModel.findOneAndUpdate({ userId, date: plan.date }, { ...plan, userId }, { upsert: true, new: true });
    } else {
      cloudDB.saveDailyPlan(userId, plan);
    }
  },

  // ============================================================
  // PROGRESS / MISTAKES / ATTEMPTS
  // ============================================================
  async getProgress(userId: string): Promise<any[]> {
    if (await mongo('getProgress')) return KnowledgeProgressModel.find({ userId }).lean();
    return cloudDB.getProgress(userId) ?? [];
  },

  async saveProgress(userId: string, items: any[]): Promise<void> {
    if (await mongo('saveProgress')) {
      for (const item of items) {
        await KnowledgeProgressModel.findOneAndUpdate(
          { userId, topicId: item.topicId },
          { ...item, userId },
          { upsert: true, new: true }
        );
      }
    } else {
      cloudDB.saveProgress(userId, items);
    }
  },

  async getMistakes(userId: string): Promise<any[]> {
    if (await mongo('getMistakes')) return MistakeModel.find({ userId }).sort({ createdAt: -1 }).lean();
    return cloudDB.getMistakes(userId) ?? [];
  },

  async saveMistake(userId: string, mistake: any): Promise<void> {
    if (await mongo('saveMistake')) {
      await MistakeModel.create({ ...mistake, userId, _id: mistake.id ?? newId() });
    } else {
      cloudDB.saveMistake(userId, mistake);
    }
  },

  async getAttempts(userId: string): Promise<any[]> {
    if (await mongo('getAttempts')) return QuestionAttemptModel.find({ userId }).sort({ createdAt: -1 }).limit(200).lean();
    return cloudDB.getAttempts(userId) ?? [];
  },

  async saveAttempt(userId: string, attempt: any): Promise<void> {
    if (await mongo('saveAttempt')) {
      await QuestionAttemptModel.create({ ...attempt, userId, _id: attempt.id ?? newId() });
    } else {
      cloudDB.saveAttempt(userId, attempt);
    }
  },

  // ============================================================
  // ACADEMY DOCUMENTS
  // ============================================================
  async getAcademyDocs(userId: string): Promise<any[]> {
    if (await mongo('getAcademyDocs')) return AcademyDocModel.find({ userId }).sort({ createdAt: -1 }).lean();
    return cloudDB.getAcademyDocs(userId) ?? [];
  },

  async saveAcademyDoc(userId: string, doc: any): Promise<any> {
    if (await mongo('saveAcademyDoc')) {
      return AcademyDocModel.findOneAndUpdate(
        { fileId: doc.fileId ?? doc.id },
        { ...doc, userId },
        { upsert: true, new: true }
      ).lean();
    }
    return cloudDB.saveAcademyDoc(userId, doc);
  },

  async deleteAcademyDoc(userId: string, docId: string): Promise<boolean> {
    if (await mongo('deleteAcademyDoc')) {
      const r = await AcademyDocModel.deleteOne({ $or: [{ _id: docId }, { fileId: docId }], userId });
      return (r.deletedCount ?? 0) > 0;
    }
    return cloudDB.deleteAcademyDoc(userId, docId);
  },

  async deleteAllUserAcademyDocs(userId: string): Promise<number> {
    if (await mongo('deleteAllUserAcademyDocs')) {
      const r = await AcademyDocModel.deleteMany({ userId });
      return r.deletedCount ?? 0;
    }
    return cloudDB.deleteAllUserAcademyDocs(userId);
  },

  // ============================================================
  // NOTIFICATIONS
  // ============================================================
  async getNotifications(userId: string): Promise<any[]> {
    if (await mongo('getNotifications')) return NotificationModel.find({ userId }).sort({ createdAt: -1 }).limit(50).lean();
    return cloudDB.getNotifications(userId) ?? [];
  },

  async saveNotification(userId: string, notification: any): Promise<void> {
    if (await mongo('saveNotification')) {
      await NotificationModel.create({ ...notification, userId, _id: notification.id ?? newId() });
    } else {
      cloudDB.saveNotification(userId, notification);
    }
  },

  async markNotificationRead(userId: string, notificationId: string): Promise<void> {
    if (await mongo('markNotificationRead')) {
      await NotificationModel.updateOne({ _id: notificationId, userId }, { read: true, readAt: new Date() });
    } else {
      cloudDB.markNotificationRead(userId, notificationId);
    }
  },

  // ============================================================
  // EXAM WATCH
  // ============================================================
  async getExamSources(): Promise<any[]> {
    if (await mongo('getExamSources')) return ExamSourceModel.find().sort({ publishedAt: -1 }).lean();
    return cloudDB.getExamSources();
  },

  async saveExamSource(source: any): Promise<void> {
    if (await mongo('saveExamSource')) {
      await ExamSourceModel.findByIdAndUpdate(source.id, { ...source, _id: source.id }, { upsert: true, new: true });
    } else {
      cloudDB.saveExamSource(source);
    }
  },

  async getExamChanges(examId?: string): Promise<any[]> {
    if (await mongo('getExamChanges')) {
      const q = examId ? { examId } : {};
      return ExamChangeModel.find(q).sort({ detectedAt: -1 }).limit(100).lean();
    }
    return cloudDB.getExamChanges(examId);
  },

  // ============================================================
  // DELETION JOBS
  // ============================================================
  async getDeletionJob(jobId: string): Promise<any | null> {
    if (await mongo('getDeletionJob')) return DeletionJobModel.findById(jobId).lean();
    return cloudDB.getDeletionJob(jobId);
  },

  async saveDeletionJob(job: any): Promise<void> {
    const id = job.jobId ?? job.id;
    if (await mongo('saveDeletionJob')) {
      await DeletionJobModel.findByIdAndUpdate(id, { ...job, _id: id }, { upsert: true, new: true });
    } else {
      cloudDB.saveDeletionJob(job);
    }
  },

  // ============================================================
  // OTP RECORDS
  // ============================================================
  async saveOtp(contact: string, data: { otp: string; expiresAt: number; attempts: number }): Promise<void> {
    if (await mongo('saveOtp')) {
      const { OtpRecordModel: M } = await import('./mongoModels');
      await M.findOneAndUpdate({ contact }, { contact, otp: data.otp, expiresAt: new Date(data.expiresAt), attempts: data.attempts }, { upsert: true, new: true });
    } else {
      cloudDB.saveOtp(contact, data);
    }
  },

  async getOtp(contact: string): Promise<{ otp: string; expiresAt: number; attempts: number } | null> {
    if (await mongo('getOtp')) {
      const { OtpRecordModel: M } = await import('./mongoModels');
      const row = await M.findOne({ contact }).lean();
      if (!row) return null;
      return { otp: row.otp, expiresAt: new Date(row.expiresAt).getTime(), attempts: row.attempts };
    }
    return cloudDB.getOtp(contact);
  },

  async deleteOtp(contact: string): Promise<void> {
    if (await mongo('deleteOtp')) {
      const { OtpRecordModel: M } = await import('./mongoModels');
      await M.deleteOne({ contact }).catch(() => {});
    } else {
      cloudDB.deleteOtp(contact);
    }
  },

  // ============================================================
  // AI USAGE LOG
  // ============================================================
  async logAiUsage(entry: { userId: string; endpoint: string; model: string; latencyMs: number; tokensEstimate: number; cached: boolean }): Promise<void> {
    if (await mongo('logAiUsage')) {
      await AiUsageLogModel.create({ ...entry, _id: newId(), timestamp: new Date() }).catch(() => {});
    }
  },

  // ============================================================
  // DATA EXPORT
  // ============================================================
  async exportAllUserData(userId: string): Promise<Record<string, any>> {
    const [profile, preferences, examTargets, dailyPlans, progress, mistakes, attempts, academyDocs, notifications] =
      await Promise.all([
        db.getProfile(userId), db.getPreferences(userId), db.getExamTargets(userId),
        db.getDailyPlans(userId), db.getProgress(userId), db.getMistakes(userId),
        db.getAttempts(userId), db.getAcademyDocs(userId), db.getNotifications(userId),
      ]);
    return {
      exportedAt: new Date().toISOString(), userId, profile, preferences, examTargets,
      dailyPlans, progress, mistakes, attempts,
      academyDocs: academyDocs.map((d: any) => ({ ...d, storagePath: '[REDACTED]' })),
      notifications,
    };
  },

  // ============================================================
  // ZERO-RESIDUAL VERIFICATION
  // ============================================================
  async verifyUserDataPurged(userId: string): Promise<{ clean: boolean; remainingCollections: string[] }> {
    const remaining: string[] = [];
    const [profile, targets, plans, progress, mistakes, attempts, docs, notifications] = await Promise.all([
      db.getProfile(userId), db.getExamTargets(userId), db.getDailyPlans(userId),
      db.getProgress(userId), db.getMistakes(userId), db.getAttempts(userId),
      db.getAcademyDocs(userId), db.getNotifications(userId),
    ]);
    if (profile) remaining.push('profile');
    if (targets?.length) remaining.push(`examTargets(${targets.length})`);
    if (plans?.length) remaining.push(`dailyPlans(${plans.length})`);
    if (progress?.length) remaining.push(`progress(${progress.length})`);
    if (mistakes?.length) remaining.push(`mistakes(${mistakes.length})`);
    if (attempts?.length) remaining.push(`attempts(${attempts.length})`);
    if (docs?.length) remaining.push(`academyDocs(${docs.length})`);
    if (notifications?.length) remaining.push(`notifications(${notifications.length})`);
    return { clean: remaining.length === 0, remainingCollections: remaining };
  },
};
