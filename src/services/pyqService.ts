import { apiUrl } from './apiBase';
import {
  AcademicPYQ,
  SyllabusUnitMetadata,
  SyllabusUnitId,
  ExamFilterCriteria,
  UserPracticeStatus,
} from '../types/pyq';
import { CANONICAL_SYLLABUS_UNITS, AUTHENTIC_PYQ_REPOSITORY } from '../data/pyqSyllabusData';

const ATTEMPTS_STORAGE_KEY = 'aspire1_pyq_attempts_v1';
const BOOKMARKS_STORAGE_KEY = 'aspire1_pyq_bookmarks_v1';

interface StoredAttempt {
  questionId: string;
  selectedOption: 'A' | 'B' | 'C' | 'D' | 'E';
  isCorrect: boolean;
  attemptedAt: string;
}

class PyqService {
  private attempts: Map<string, StoredAttempt> = new Map();
  private bookmarks: Set<string> = new Set();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    if (typeof localStorage === 'undefined') return;

    try {
      const rawAttempts = localStorage.getItem(ATTEMPTS_STORAGE_KEY);
      if (rawAttempts) {
        const parsed = JSON.parse(rawAttempts);
        if (Array.isArray(parsed)) {
          parsed.forEach((a: StoredAttempt) => this.attempts.set(a.questionId, a));
        }
      }

      const rawBookmarks = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (rawBookmarks) {
        const parsed = JSON.parse(rawBookmarks);
        if (Array.isArray(parsed)) {
          parsed.forEach((id: string) => this.bookmarks.add(id));
        }
      }
    } catch (e) {
      console.warn('[PyqService] Storage load failed:', e);
    }
  }

  private saveToStorage() {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(ATTEMPTS_STORAGE_KEY, JSON.stringify(Array.from(this.attempts.values())));
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(Array.from(this.bookmarks)));
    } catch (e) {
      console.warn('[PyqService] Storage save failed:', e);
    }
  }

  /**
   * Return all 12 Canonical Syllabus Units
   */
  getUnits(): SyllabusUnitMetadata[] {
    return CANONICAL_SYLLABUS_UNITS;
  }

  /**
   * Return unit metadata by ID
   */
  getUnitById(unitId: SyllabusUnitId): SyllabusUnitMetadata | undefined {
    return CANONICAL_SYLLABUS_UNITS.find(u => u.id === unitId);
  }

  /**
   * Filter authentic PYQs with criteria
   */
  getFilteredQuestions(criteria: Partial<ExamFilterCriteria>): AcademicPYQ[] {
    let result = AUTHENTIC_PYQ_REPOSITORY.map(q => {
      const attempt = this.attempts.get(q.id);
      const isBookmarked = this.bookmarks.has(q.id);

      let userStatus: UserPracticeStatus = 'unattempted';
      if (isBookmarked) {
        userStatus = 'bookmarked';
      } else if (attempt) {
        userStatus = attempt.isCorrect ? 'correct' : 'incorrect';
      }

      return {
        ...q,
        userStatus,
        selectedOption: attempt?.selectedOption,
        lastAttemptedAt: attempt?.attemptedAt,
      };
    });

    if (criteria.unitId && criteria.unitId !== 'all') {
      result = result.filter(q => q.unitId === criteria.unitId);
    }

    if (criteria.family && criteria.family !== 'all') {
      result = result.filter(q => q.examFamily === criteria.family);
    }

    if (criteria.year && criteria.year !== 'all') {
      result = result.filter(q => q.paperYear === criteria.year);
    }

    if (criteria.difficulty && criteria.difficulty !== 'all') {
      result = result.filter(q => q.difficulty === criteria.difficulty);
    }

    if (criteria.questionType && criteria.questionType !== 'all') {
      result = result.filter(q => q.questionType === criteria.questionType);
    }

    if (criteria.provenance && criteria.provenance !== 'all') {
      result = result.filter(q => q.provenance.type === criteria.provenance);
    }

    if (criteria.status && criteria.status !== 'all') {
      result = result.filter(q => q.userStatus === criteria.status);
    }

    if (criteria.searchQuery && criteria.searchQuery.trim().length > 0) {
      const query = criteria.searchQuery.toLowerCase();
      result = result.filter(
        q =>
          q.stemEn.toLowerCase().includes(query) ||
          q.stemTa.includes(query) ||
          q.topic.toLowerCase().includes(query) ||
          q.theme.toLowerCase().includes(query) ||
          q.paperName.toLowerCase().includes(query) ||
          (q.assertionEn && q.assertionEn.toLowerCase().includes(query)) ||
          (q.assertionTa && q.assertionTa.includes(query))
      );
    }

    return result;
  }

  /**
   * Record attempt on a PYQ
   */
  recordAttempt(questionId: string, selectedOption: 'A' | 'B' | 'C' | 'D' | 'E', isCorrect: boolean): void {
    this.attempts.set(questionId, {
      questionId,
      selectedOption,
      isCorrect,
      attemptedAt: new Date().toISOString(),
    });
    this.saveToStorage();

    // Also fire background telemetry sync
    fetch(apiUrl('/api/study/pyqs/record-attempt'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionId, selectedOption, isCorrect }),
    }).catch(() => {});
  }

  /**
   * Toggle question bookmark
   */
  toggleBookmark(questionId: string): boolean {
    if (this.bookmarks.has(questionId)) {
      this.bookmarks.delete(questionId);
      this.saveToStorage();
      return false;
    } else {
      this.bookmarks.add(questionId);
      this.saveToStorage();
      return true;
    }
  }

  isBookmarked(questionId: string): boolean {
    return this.bookmarks.has(questionId);
  }

  /**
   * Calculate student's weak topics based on real mistakes
   */
  getWeakTopics(): { unitId: SyllabusUnitId; topic: string; incorrectCount: number; sampleQuestionId: string }[] {
    const topicMistakes = new Map<string, { unitId: SyllabusUnitId; topic: string; count: number; sampleId: string }>();

    for (const [qId, attempt] of this.attempts.entries()) {
      if (!attempt.isCorrect) {
        const q = AUTHENTIC_PYQ_REPOSITORY.find(item => item.id === qId);
        if (q) {
          const key = `${q.unitId}:${q.topic}`;
          const current = topicMistakes.get(key) || { unitId: q.unitId, topic: q.topic, count: 0, sampleId: q.id };
          current.count += 1;
          topicMistakes.set(key, current);
        }
      }
    }

    return Array.from(topicMistakes.values())
      .map(entry => ({
        unitId: entry.unitId,
        topic: entry.topic,
        incorrectCount: entry.count,
        sampleQuestionId: entry.sampleId,
      }))
      .sort((a, b) => b.incorrectCount - a.incorrectCount);
  }

  /**
   * Find questions similar to the target question (same topic/theme)
   */
  getSimilarQuestions(targetQuestionId: string, limit = 3): AcademicPYQ[] {
    const target = AUTHENTIC_PYQ_REPOSITORY.find(q => q.id === targetQuestionId);
    if (!target) return [];

    return AUTHENTIC_PYQ_REPOSITORY.filter(
      q => q.id !== targetQuestionId && (q.topic === target.topic || q.unitId === target.unitId)
    ).slice(0, limit);
  }
}

export const pyqService = new PyqService();
