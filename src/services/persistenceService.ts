import { apiUrl } from './apiBase';
import { auraDB, STORES } from './database';
import { SyncService } from './syncService';
import {
  UserProfile,
  UserExamTarget,
  UserPreferences,
  DailyPlanTask,
  DailyPlanSummary,
  QuestionAttempt,
  MockAttempt,
  MistakeRecord,
  QuickCard,
  AcademyDocument,
} from '../types';

export class PersistenceService {
  /* =========================================================
     1. USER PROFILE
     ========================================================= */
  static async saveUserProfile(profile: UserProfile): Promise<void> {
    const updated = {
      ...profile,
      updatedAt: new Date().toISOString(),
    };
    await auraDB.set(STORES.USER_PROFILES, updated);
    SyncService.enqueue(profile.id, 'profile', 'UPDATE', updated);
  }

  static async getUserProfile(userId: string): Promise<UserProfile | null> {
    return await auraDB.get<UserProfile>(STORES.USER_PROFILES, userId);
  }

  static async getLatestUserProfile(): Promise<UserProfile | null> {
    const profiles = await auraDB.getAll<UserProfile>(STORES.USER_PROFILES);
    if (profiles.length === 0) return null;
    profiles.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    return profiles[0];
  }

  /* =========================================================
     2. EXAM TARGETS
     ========================================================= */
  static async saveExamTargets(userId: string, targets: UserExamTarget[]): Promise<void> {
    for (const target of targets) {
      await auraDB.set(STORES.EXAM_TARGETS, { ...target, userId });
    }
    SyncService.enqueue(userId, 'examTargets', 'UPDATE', targets);
  }

  static async getExamTargets(userId: string): Promise<UserExamTarget[]> {
    return await auraDB.queryByIndex<UserExamTarget>(STORES.EXAM_TARGETS, 'userId', userId);
  }

  /* =========================================================
     3. USER PREFERENCES
     ========================================================= */
  static async saveUserPreferences(preferences: UserPreferences): Promise<void> {
    await auraDB.set(STORES.USER_PREFERENCES, preferences);
    SyncService.enqueue(preferences.userId, 'preferences', 'UPDATE', preferences);
  }

  static async getUserPreferences(userId: string): Promise<UserPreferences | null> {
    return await auraDB.get<UserPreferences>(STORES.USER_PREFERENCES, userId);
  }

  /* =========================================================
     4. DAILY PLAN & TASKS
     ========================================================= */
  static async saveDailyPlan(
    userId: string,
    summary: DailyPlanSummary,
    tasks: DailyPlanTask[]
  ): Promise<void> {
    const planRecord = {
      id: `${userId}_${summary.date}`,
      userId,
      ...summary,
      tasks,
    };
    await auraDB.set(STORES.DAILY_PLANS, planRecord);

    for (const task of tasks) {
      await auraDB.set(STORES.DAILY_PLAN_TASKS, { ...task, userId, planDate: summary.date });
    }

    SyncService.enqueue(userId, 'dailyPlan', 'UPDATE', planRecord);
  }

  static async getDailyPlan(
    userId: string,
    date: string
  ): Promise<{ summary: DailyPlanSummary; tasks: DailyPlanTask[] } | null> {
    const planId = `${userId}_${date}`;
    const planRecord = await auraDB.get<any>(STORES.DAILY_PLANS, planId);
    if (!planRecord) return null;

    const allTasks = await auraDB.queryByIndex<any>(STORES.DAILY_PLAN_TASKS, 'userId', userId);
    const dayTasks = allTasks.filter(t => t.planDate === date);

    return {
      summary: planRecord,
      tasks: dayTasks.length > 0 ? dayTasks : (planRecord.tasks || []),
    };
  }

  /* =========================================================
     5. QUESTION ATTEMPTS & MOCK ATTEMPTS
     ========================================================= */
  static async saveQuestionAttempt(attempt: QuestionAttempt): Promise<void> {
    await auraDB.set(STORES.QUESTION_ATTEMPTS, attempt);
    SyncService.enqueue(attempt.userId, 'attempt', 'CREATE', attempt);
  }

  static async getQuestionAttempts(userId: string): Promise<QuestionAttempt[]> {
    return await auraDB.queryByIndex<QuestionAttempt>(STORES.QUESTION_ATTEMPTS, 'userId', userId);
  }

  static async saveMockAttempt(attempt: MockAttempt): Promise<void> {
    await auraDB.set(STORES.MOCK_ATTEMPTS, attempt);
    SyncService.enqueue(attempt.userId, 'mockAttempt', 'CREATE', attempt);
  }

  static async getMockAttempts(userId: string): Promise<MockAttempt[]> {
    return await auraDB.queryByIndex<MockAttempt>(STORES.MOCK_ATTEMPTS, 'userId', userId);
  }

  /* =========================================================
     6. MISTAKES & QUICK CARDS
     ========================================================= */
  static async saveMistake(mistake: MistakeRecord & { userId: string }): Promise<void> {
    await auraDB.set(STORES.MISTAKES, mistake);
    SyncService.enqueue(mistake.userId, 'mistake', 'UPDATE', mistake);
  }

  static async getMistakes(userId: string): Promise<MistakeRecord[]> {
    return await auraDB.queryByIndex<MistakeRecord>(STORES.MISTAKES, 'userId', userId);
  }

  static async saveQuickCard(card: QuickCard & { userId: string }): Promise<void> {
    await auraDB.set(STORES.QUICK_CARDS, card);
    SyncService.enqueue(card.userId, 'card', 'CREATE', card);
  }

  static async getQuickCards(userId: string): Promise<QuickCard[]> {
    return await auraDB.queryByIndex<QuickCard>(STORES.QUICK_CARDS, 'userId', userId);
  }

  /* =========================================================
     7. ACADEMY DOCUMENTS
     ========================================================= */
  static async saveAcademyDocument(doc: AcademyDocument): Promise<void> {
    await auraDB.set(STORES.ACADEMY_DOCUMENTS, doc);
    SyncService.enqueue(doc.userId, 'document', 'UPDATE', doc);
  }

  static async getAcademyDocuments(userId: string): Promise<AcademyDocument[]> {
    return await auraDB.queryByIndex<AcademyDocument>(STORES.ACADEMY_DOCUMENTS, 'userId', userId);
  }

  /* =========================================================
     8. EXPORT & PURGE ALL USER DATA (GDPR / Privacy Center)
     ========================================================= */
  static async exportAllUserData(userId: string): Promise<string> {
    const [profile, targets, prefs, attempts, mocks, mistakes, cards, docs] = await Promise.all([
      this.getUserProfile(userId),
      this.getExamTargets(userId),
      this.getUserPreferences(userId),
      this.getQuestionAttempts(userId),
      this.getMockAttempts(userId),
      this.getMistakes(userId),
      this.getQuickCards(userId),
      this.getAcademyDocuments(userId),
    ]);

    const exportPayload = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      user: profile,
      examTargets: targets,
      preferences: prefs,
      questionAttempts: attempts,
      mockAttempts: mocks,
      mistakesNotebook: mistakes,
      quickCards: cards,
      academyDocuments: docs,
    };

    return JSON.stringify(exportPayload, null, 2);
  }

  static async purgeAllUserData(userId: string): Promise<void> {
    // 1. Purge local IndexedDB
    await auraDB.purgeAllUserData(userId);

    // 2. Purge server cloud database if token exists
    const token = typeof localStorage !== 'undefined' ? localStorage.getItem('aura_auth_token') : null;
    if (token) {
      try {
        await fetch(apiUrl('/api/user/delete-account'), {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      } catch (err) {
        console.warn('[PersistenceService] Cloud purge failed or offline:', err);
      }
    }
  }
}
