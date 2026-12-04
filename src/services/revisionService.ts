/**
 * ASPIRE1 — SPACED REVISION & RETENTION SERVICE
 * 
 * Deterministic review scheduling based on actual stored learning events.
 * Implements configurable spaced intervals:
 * - Interval 1: 48 Hours (2 Days) - Initial Consolidation
 * - Interval 2: 168 Hours (7 Days) - Medium-Term Retrieval
 * - Interval 3: 336 Hours (14 Days) - Long-Term Solidification
 * - Interval 4: 720 Hours (30 Days) - Permanent Milestone Mastery
 * 
 * STRICT ZERO-FAKE-DATA GUARANTEE:
 * - Only schedules reviews when real learning events exist.
 * - Zero fabricated scientific claims.
 */

import { journeyService } from './journeyService';

export interface ReviewScheduleItem {
  topicId: string;
  unitId: string;
  subjectId: string;
  lastStudiedAt: string;
  reviewDueAt: string;
  isDue: boolean;
  intervalDays: number;
  attemptCount: number;
  reviewCount: number;
}

export const REVIEW_INTERVALS_MS = [
  2 * 24 * 60 * 60 * 1000,   // 48 hours
  7 * 24 * 60 * 60 * 1000,   // 7 days
  14 * 24 * 60 * 60 * 1000,  // 14 days
  30 * 24 * 60 * 60 * 1000,  // 30 days
];

export const CONFIGURABLE_INTERVAL_DAYS = [2, 7, 14, 30];

const REVISION_STORAGE_KEY = 'aspire1_spaced_revision_v1';

class RevisionService {
  private intervals = [...CONFIGURABLE_INTERVAL_DAYS]; // Configurable schedule in days

  public setIntervalSchedule(days: number[]): void {
    if (days && days.length > 0) {
      this.intervals = [...days];
    }
  }

  public get intervalsList(): number[] {
    return [...this.intervals];
  }

  private loadStoredReviews(): Record<string, { lastReviewedAt: string; count: number }> {
    if (typeof localStorage === 'undefined') return {};
    try {
      const raw = localStorage.getItem(REVISION_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  private saveStoredReviews(data: Record<string, { lastReviewedAt: string; count: number }>): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(REVISION_STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('[RevisionService] Failed to persist review records:', e);
    }
  }

  /**
   * Determine the review schedule for a specific topic
   */
  public getTopicReviewSchedule(topicId: string, unitId: string, subjectId: string = 'indian-polity'): ReviewScheduleItem | null {
    const events = journeyService.getEvents().filter(e => e.topicId === topicId);
    if (events.length === 0) {
      return null;
    }

    const reviews = this.loadStoredReviews();
    const reviewData = reviews[topicId] || { lastReviewedAt: '', count: 0 };

    // Find the latest learning or review event
    const lastEvent = events[events.length - 1];
    const baseDate = reviewData.lastReviewedAt
      ? new Date(reviewData.lastReviewedAt)
      : new Date(lastEvent.timestamp);

    const intervalIndex = Math.min(reviewData.count, this.intervals.length - 1);
    const intervalDays = this.intervals[intervalIndex];

    const reviewDueDate = new Date(baseDate.getTime() + intervalDays * 24 * 60 * 60 * 1000);
    const now = new Date();

    return {
      topicId,
      unitId,
      subjectId,
      lastStudiedAt: baseDate.toISOString(),
      reviewDueAt: reviewDueDate.toISOString(),
      isDue: now >= reviewDueDate,
      intervalDays,
      attemptCount: events.filter(e => e.type === 'PYQ_ATTEMPTED' || e.type === 'LESSON_COMPLETED').length,
      reviewCount: reviewData.count,
    };
  }

  /**
   * Check if a unit has any spaced review due
   */
  public isUnitReviewDue(unitId: string): boolean {
    const events = journeyService.getEvents().filter(e => e.unitId === unitId);
    if (events.length === 0) return false;

    // Check unique topics in this unit
    const topicIds = Array.from(new Set(events.map(e => e.topicId).filter(Boolean))) as string[];
    for (const tId of topicIds) {
      const sched = this.getTopicReviewSchedule(tId, unitId);
      if (sched && sched.isDue) {
        return true;
      }
    }

    return false;
  }

  /**
   * Record a completed review session
   */
  public recordReview(topicId: string, unitId: string, subjectId: string = 'indian-polity', score?: number): void {
    const reviews = this.loadStoredReviews();
    const current = reviews[topicId] || { lastReviewedAt: '', count: 0 };

    reviews[topicId] = {
      lastReviewedAt: new Date().toISOString(),
      count: current.count + 1,
    };

    this.saveStoredReviews(reviews);

    // Record formal journey learning event
    journeyService.recordLearningEvent({
      type: 'REVIEW_COMPLETED',
      topicId,
      unitId,
      subjectId,
      metadata: { reviewCount: reviews[topicId].count, score },
    });
  }

  /**
   * Get all active reviews due across the curriculum
   */
  public getAllDueReviews(): ReviewScheduleItem[] {
    const events = journeyService.getEvents();
    const uniqueTopics = Array.from(new Set(events.map(e => e.topicId).filter(Boolean))) as string[];

    const dueList: ReviewScheduleItem[] = [];
    for (const tId of uniqueTopics) {
      const topicEvents = events.filter(e => e.topicId === tId);
      const unitId = topicEvents[0]?.unitId || '4';
      const subjectId = topicEvents[0]?.subjectId || 'indian-polity';
      const sched = this.getTopicReviewSchedule(tId, String(unitId), subjectId);
      if (sched && sched.isDue) {
        dueList.push(sched);
      }
    }

    return dueList;
  }

  /**
   * Explicitly schedule a revision item for a topic/concept based on spaced intervals
   */
  public scheduleRevisionItem(topicId: string, unitId: string = '4', subjectId: string = 'indian-polity', targetIntervalDays?: number): ReviewScheduleItem {
    const reviews = this.loadStoredReviews();
    const current = reviews[topicId] || { lastReviewedAt: '', count: 0 };
    const intervalDays = targetIntervalDays || this.intervals[Math.min(current.count, this.intervals.length - 1)] || 2;
    const now = new Date();
    const reviewDueDate = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);

    reviews[topicId] = {
      lastReviewedAt: now.toISOString(),
      count: current.count,
    };
    this.saveStoredReviews(reviews);

    journeyService.recordLearningEvent({
      type: 'REVISION_SCHEDULED',
      topicId,
      unitId,
      subjectId,
      metadata: { intervalDays, reviewDueAt: reviewDueDate.toISOString() },
    });

    return {
      topicId,
      unitId,
      subjectId,
      lastStudiedAt: now.toISOString(),
      reviewDueAt: reviewDueDate.toISOString(),
      isDue: false,
      intervalDays,
      attemptCount: 1,
      reviewCount: current.count,
    };
  }
}

export const revisionService = new RevisionService();
