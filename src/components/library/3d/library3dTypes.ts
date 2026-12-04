/**
 * ASPIRE1 SMART LIBRARY 2.0 — 3D PHYSICAL DATA ARCHITECTURE
 * Structured data types for 3D academic books, physical shelves,
 * and cinematic focus interaction state machine.
 */

import { LibraryBook } from '../../../data/smartLibraryData';
import { UnitLearningStatus } from '../../../services/journeyService';
import { BookmarkContext } from '../../../services/bookmarkService';

export type BookMasteryStatus =
  | 'NOT_STARTED'
  | 'IN_PROGRESS'
  | 'NEEDS_REVISION'
  | 'STRONG'
  | 'MASTERED';

export interface BookDefinition extends LibraryBook {
  dimensions?: {
    width: number;
    height: number;
    depth: number;
  };
  physicalState?: UnitLearningStatus;
  bookmark?: BookmarkContext | null;
}

export interface BookProgressState {
  masteryStatus: BookMasteryStatus;
  masteryScore?: number;
  lastStudied?: string;
  conceptsCompleted: number;
  totalConcepts: number;
  pyqsAttempted?: number;
  pyqsAccuracy?: number;
  needsRevisionCount?: number;
}

export interface BookVisualState {
  bookId: string;
  shelfIndex: number;
  slotIndex: number;
  basePosition: [number, number, number];
  baseRotation: [number, number, number];
  currentPosition: [number, number, number];
  currentRotation: [number, number, number];
  isHovered: boolean;
  isFocused: boolean;
  isDimmed: boolean;
  opacity: number;
  focusProgress: number; // 0.0 (on shelf) to 1.0 (hero focus)
  openingProgress?: number; // 0.0 (closed) to 1.0 (fully open reveal)
  physicalState?: UnitLearningStatus;
  bookmark?: BookmarkContext | null;
}

export interface ShelfDefinition {
  id: string;
  categoryId: string;
  nameEn: string;
  nameTa: string;
  syllabusCode: string;
  shelfTag: string;
  accent: string;
  shelfY: number;
  books: BookDefinition[];
}

export type LibraryInteractionPhase =
  | 'IDLE'
  | 'HOVERING'
  | 'FOCUSING'
  | 'FOCUSED'
  | 'OPENING'
  | 'NAVIGATING'
  | 'UNFOCUSING';

export interface LibraryInteractionState {
  phase: LibraryInteractionPhase;
  hoveredBookId: string | null;
  selectedBook: BookDefinition | null;
  previousBookId: string | null;
  transitionStart: number;
  transitionDuration: number;
}

export interface CameraState {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}
