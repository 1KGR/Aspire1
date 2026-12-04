/**
 * ASPIRE1 — BOOKMARK CONTINUITY SERVICE
 * 
 * Manages lightweight structured reading & study positions.
 * Ensures seamless continuity between TopicPage, Smart Library, and Calm Desk.
 * 
 * STRICT RULES:
 * - Never stores huge raw AI or markdown text.
 * - Resolves safely against canonical syllabus structure.
 * - Recovers gracefully if a section or question was modified.
 */

import { JourneyStage, journeyService } from './journeyService';

export interface BookmarkContext {
  examId: string;
  unitId: string;
  themeId: string;
  topicId: string;
  conceptId?: string;
  lessonSectionId?: string;
  questionId?: string;
  journeyStage: JourneyStage;
  timestamp: string;
  scrollPercentage?: number; // 0.0 - 1.0 (Real reading block progress)
  activeSectionTitle?: string;
  activeSectionTitleTa?: string;
}

export interface BookmarkResolutionResult {
  isValid: boolean;
  isExact: boolean;
  bookmark: BookmarkContext | null;
  recoveredTopicId: string;
  recoveryNotice?: string;
}

const BOOKMARK_STORAGE_KEY_PREFIX = 'aspire1_bookmark_';

class BookmarkService {
  private getStorageKey(bookIdOrUnitId: string): string {
    return `${BOOKMARK_STORAGE_KEY_PREFIX}${bookIdOrUnitId}`;
  }

  /**
   * Save structured bookmark when student leaves or pauses study
   */
  public saveBookmark(bookIdOrUnitId: string, context: Omit<BookmarkContext, 'timestamp'>): BookmarkContext {
    const bookmark: BookmarkContext = {
      ...context,
      timestamp: new Date().toISOString(),
    };

    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(this.getStorageKey(bookIdOrUnitId), JSON.stringify(bookmark));
        // Also index under unitId if different
        if (context.unitId && context.unitId !== bookIdOrUnitId) {
          localStorage.setItem(this.getStorageKey(context.unitId), JSON.stringify(bookmark));
        }
      } catch (e) {
        console.warn('[BookmarkService] Failed to save bookmark:', e);
      }
    }

    // Record formal learning event
    journeyService.recordLearningEvent({
      type: 'BOOKMARK_CREATED',
      topicId: context.topicId,
      unitId: context.unitId,
      metadata: {
        conceptId: context.conceptId,
        journeyStage: context.journeyStage,
        scrollPercentage: context.scrollPercentage,
      },
    });

    return bookmark;
  }

  /**
   * Retrieve active bookmark for a book or syllabus unit
   */
  public getBookmark(bookIdOrUnitId: string): BookmarkContext | null {
    if (typeof localStorage === 'undefined') return null;
    try {
      const raw = localStorage.getItem(this.getStorageKey(bookIdOrUnitId));
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  /**
   * Safely resolve bookmark against available canonical topic IDs
   */
  public resolveBookmark(
    bookmark: BookmarkContext | null,
    validTopicIds: string[],
    fallbackTopicId: string
  ): BookmarkResolutionResult {
    if (!bookmark) {
      return {
        isValid: false,
        isExact: false,
        bookmark: null,
        recoveredTopicId: fallbackTopicId,
      };
    }

    // Check if the bookmarked topic still exists in syllabus
    const isTopicValid = validTopicIds.includes(bookmark.topicId);
    if (isTopicValid) {
      return {
        isValid: true,
        isExact: true,
        bookmark,
        recoveredTopicId: bookmark.topicId,
      };
    }

    // Graceful recovery: Fallback topic
    return {
      isValid: true,
      isExact: false,
      bookmark,
      recoveredTopicId: fallbackTopicId,
      recoveryNotice: "Your previous position is no longer available. We've returned you to this topic.",
    };
  }

  /**
   * Clear bookmark (e.g. after unit milestone completion)
   */
  public clearBookmark(bookIdOrUnitId: string): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.removeItem(this.getStorageKey(bookIdOrUnitId));
    } catch (e) {
      console.warn('[BookmarkService] Failed to clear bookmark:', e);
    }
  }
}

export const bookmarkService = new BookmarkService();
