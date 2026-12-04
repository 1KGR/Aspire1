/**
 * ASPIRE1 — SMART LIBRARY DERIVED STATE CONTRACT
 * 
 * Defines the unified data contract between the Journey State Engine
 * and the 3D / 2D Smart Library representation.
 * 
 * STRICT ARCHITECTURE RULE:
 * - This is a DERIVED VIEW MODEL.
 * - Journey state and real learning events remain the single source of truth.
 * - Zero duplicated or conflicting state stores.
 */

import { JourneyStage, UnitLearningStatus } from '../services/journeyService';
import { BookmarkContext } from '../services/bookmarkService';

export interface AcademicUnitStateBreakdown {
  hasUnresolvedTrap: boolean;
  isReviewDue: boolean;
  isPaused: boolean;
  isMastered: boolean;
  isLearning: boolean;
  isUntouched: boolean;
  journeyStage: JourneyStage;
  unresolvedTrapsCount: number;
  completedTopicsCount: number;
  totalAttemptsCount: number;
  reviewDueAt?: string;
}

export type PhysicalBookState = UnitLearningStatus;

export interface LibraryBookState {
  unitId: string;
  bookId: string;
  visualState: PhysicalBookState;
  academicState: AcademicUnitStateBreakdown;
  bookmark: BookmarkContext | null;
  activeTopicId: string;
  activeThemeId: string;
  updatedAt: string;
}

/**
 * State Priority Precedence Rule (Section 4):
 * MASTERED ──► WEAK ──► REVIEW_DUE ──► PAUSED ──► LEARNING ──► UNTOUCHED
 */
export const STATE_PRIORITY_ORDER: PhysicalBookState[] = [
  'MASTERED',
  'WEAK',
  'REVIEW_DUE',
  'PAUSED',
  'LEARNING',
  'UNTOUCHED',
];

export function resolveVisualPrecedence(academic: AcademicUnitStateBreakdown): PhysicalBookState {
  if (academic.isMastered) return 'MASTERED';
  if (academic.hasUnresolvedTrap) return 'WEAK';
  if (academic.isReviewDue) return 'REVIEW_DUE';
  const hasBookmark = academic.isPaused;
  if (hasBookmark) return 'PAUSED';
  const isStudying = academic.isLearning;
  if (isStudying) return 'LEARNING';
  return 'UNTOUCHED';
}
