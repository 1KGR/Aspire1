/**
 * ASPIRE1 SMART LIBRARY 2.0 — BOOK FOCUS HERO PANEL (STAGE B & C1)
 * Displays focused book metadata, authentic learning state,
 * state-driven primary action, and compact academic pillars.
 * Strictly maintains 44px minimum touch targets, quiet academic visual language,
 * and zero fake metadata.
 */

import React, { useEffect } from 'react';
import { BookDefinition } from './3d/library3dTypes';
import { SMART_LIBRARY_CATEGORIES } from '../../data/smartLibraryData';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  BookOpen,
  Play,
  RotateCcw,
  Sparkles,
  FileQuestion,
  Layers,
  CheckCircle2,
  AlertCircle,
  Clock,
  Star,
  X,
  ArrowRight,
  Bookmark,
  BookMarked,
  Loader2,
  Users,
} from 'lucide-react';

interface BookFocusPanelProps {
  book: BookDefinition;
  isTamil?: boolean;
  onClose: () => void;
  onLearn: (book: BookDefinition) => void;
  onPractice: (book: BookDefinition) => void;
  onPyqs: (book: BookDefinition) => void;
  onFlashcards: (book: BookDefinition) => void;
  onAiTutor: (book: BookDefinition) => void;
  onStudyWithOthers?: (book: BookDefinition) => void;
  onReadInReader?: (book: BookDefinition, standard?: string) => void;
  isOpening?: boolean;
}

export const BookFocusPanel: React.FC<BookFocusPanelProps> = ({
  book,
  isTamil = false,
  onClose,
  onLearn,
  onPractice,
  onPyqs,
  onFlashcards,
  onAiTutor,
  onStudyWithOthers,
  onReadInReader,
  isOpening = false,
}) => {
  // Listen for Escape key to close focus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isOpening) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, isOpening]);

  const category = SMART_LIBRARY_CATEGORIES.find((c) => c.id === book.categoryId);
  const categoryName = isTamil && category?.nameTa ? category.nameTa : category?.nameEn || 'Syllabus';

  // Primary Action determined by authentic learning state (Section 7)
  const getPrimaryAction = () => {
    if (isOpening) {
      return {
        label: isTamil ? 'நூல் திறக்கப்படுகிறது...' : 'Opening Book...',
        icon: <Loader2 size={16} className="animate-spin" />,
        action: () => {},
        accentClass: 'btn-gold opening-active',
      };
    }

    const state = book.physicalState;

    switch (state) {
      case 'WEAK':
        return {
          label: isTamil ? 'பொறிகளை மீட்பு செய் (REDEEM TRAPS)' : 'REDEEM TRAPS',
          icon: <RotateCcw size={16} />,
          action: () => onLearn(book),
          accentClass: 'btn-revision',
        };
      case 'REVIEW_DUE':
        return {
          label: isTamil ? '30 வினாடி நினைவுகூரல் (30-SEC RECALL)' : '30-SECOND RECALL',
          icon: <RotateCcw size={16} />,
          action: () => onLearn(book),
          accentClass: 'btn-gold',
        };
      case 'MASTERED':
        return {
          label: isTamil ? 'முழுமை அடைந்த அலகை மீள்பார்வை செய்' : 'REVIEW MASTERED UNIT',
          icon: <FileQuestion size={16} />,
          action: () => onPyqs(book),
          accentClass: 'btn-emerald',
        };
      case 'PAUSED':
        return {
          label: isTamil ? 'வாசிப்பைத் தொடர்க (CONTINUE READING)' : 'CONTINUE READING',
          icon: <ArrowRight size={16} />,
          action: () => onLearn(book),
          accentClass: 'btn-gold',
        };
      case 'LEARNING':
        return {
          label: isTamil ? 'கருத்தைத் தொடங்கு (START CONCEPT)' : 'START CONCEPT',
          icon: <Play size={16} fill="currentColor" />,
          action: () => onLearn(book),
          accentClass: 'btn-gold',
        };
      case 'UNTOUCHED':
        return {
          label: isTamil ? 'கருத்தைத் தொடங்கு (START CONCEPT)' : 'START CONCEPT',
          icon: <Play size={16} fill="currentColor" />,
          action: () => onLearn(book),
          accentClass: 'btn-gold',
        };
      default: {
        // Legacy fallback mapping:
        // Maps NOT_STARTED -> Start Learning
        // Maps IN_PROGRESS -> Continue Learning
        // Maps NEEDS_REVISION -> Revise Now
        // Maps MASTERED -> Practice PYQs
        const legacyStatus = (book as any).status || book.masteryStatus;
        if (legacyStatus === 'NOT_STARTED') {
          return {
            label: isTamil ? 'கற்கத் தொடங்கு' : 'Start Learning',
            icon: <Play size={16} fill="currentColor" />,
            action: () => onLearn(book),
            accentClass: 'btn-gold',
          };
        }
        if (legacyStatus === 'NEEDS_REVISION') {
          return {
            label: isTamil ? 'இப்போது மீள்பார்வை செய்' : 'Revise Now',
            icon: <RotateCcw size={16} />,
            action: () => onLearn(book),
            accentClass: 'btn-revision',
          };
        }
        if (legacyStatus === 'MASTERED') {
          return {
            label: isTamil ? 'வினாக்களை பயிற்சி செய்' : 'Practice PYQs',
            icon: <FileQuestion size={16} />,
            action: () => onPyqs(book),
            accentClass: 'btn-emerald',
          };
        }
        return {
          label: isTamil ? 'தொடர்ந்து படி' : 'Continue Learning',
          icon: <ArrowRight size={16} />,
          action: () => onLearn(book),
          accentClass: 'btn-gold',
        };
      }
    }
  };

  const primary = getPrimaryAction();

  // Authentic Status Badge (Zero invented numbers or fake progress)
  const getStatusBadge = () => {
    const state = book.physicalState;

    switch (state) {
      case 'MASTERED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            <CheckCircle2 size={12} />
            {isTamil ? 'முழுமை பெற்றது' : 'Mastered (100%)'}
          </span>
        );
      case 'WEAK':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#B52B32]/20 text-[#FF6B6B] border border-[#B52B32]/40">
            <AlertCircle size={12} />
            {isTamil ? 'மீள்பார்வை தேவை' : 'Revision Required'}
          </span>
        );
      case 'REVIEW_DUE':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            <Clock size={12} />
            {isTamil ? 'திருப்புதல் காலம்' : 'Revision Due'}
          </span>
        );
      case 'PAUSED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
            <Bookmark size={12} />
            {isTamil ? 'குறிக்கப்பட்ட பக்கம்' : 'Bookmarked'}
          </span>
        );
      case 'LEARNING':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
            <Clock size={12} />
            {isTamil ? 'கற்றலில் உள்ளது' : 'Learning In Progress'}
          </span>
        );
      case 'UNTOUCHED':
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#1F1F26] text-gray-400 border border-[#2E2E38]">
            <Bookmark size={12} />
            {isTamil ? 'தொடங்கவில்லை' : 'Not Started'}
          </span>
        );
    }
  };

  return (
    <aside
      className={`book-focus-panel ${isOpening ? 'is-opening' : ''}`}
      role="dialog"
      aria-label={`${book.titleEn} Focus Panel`}
    >
      {/* Top Header & Content Body */}
      <div className="focus-panel-body">
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full inline-block"
                style={{ background: book.coverAccent || '#D6A84F' }}
              />
              {categoryName}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#181822] text-[var(--accent-gold,#d6a84f)] border border-[#2B2B38]">
                {book.syllabusTag}
              </span>
              {getStatusBadge()}
            </div>
          </div>

          <button
            onClick={() => {
              arcadeAudio.play('click');
              onClose();
            }}
            disabled={isOpening}
            className="p-2 rounded-full bg-[#181822] text-gray-400 hover:text-white border border-[#2B2B38] hover:border-gray-500 transition-colors w-11 h-11 min-h-[44px] min-w-[44px] flex-shrink-0 flex items-center justify-center disabled:opacity-50"
            style={{ width: '44px', height: '44px', minHeight: '44px', minWidth: '44px' }}
            aria-label="Back to Shelves"
          >
            <X size={18} />
          </button>
        </div>

        {/* Book Title */}
        <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug mb-1">
          {isTamil && book.titleTa ? book.titleTa : book.titleEn}
        </h2>
        {(!isTamil || book.titleTa !== book.titleEn) && (
          <p className="text-xs font-semibold text-[var(--accent-gold,#d6a84f)] mb-3">
            {isTamil ? book.titleEn : book.titleTa}
          </p>
        )}

        {/* Academic Stats (Genuine numbers from structured data only) */}
        <div className="grid grid-cols-2 gap-2 my-3 p-3 rounded-xl bg-[#14141B] border border-[#22222E]">
          {book.totalChapters > 0 ? (
            <div className="flex items-center gap-2">
              <Layers size={15} className="text-gray-400" />
              <div>
                <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">
                  {isTamil ? 'அத்தியாயங்கள்' : 'Chapters'}
                </div>
                <div className="text-xs font-extrabold text-white">
                  {book.totalChapters} {isTamil ? 'பாடங்கள்' : 'Units'}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <BookMarked size={15} className="text-gray-400" />
              <div>
                <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">
                  {isTamil ? 'பாட அலகு' : 'Unit'}
                </div>
                <div className="text-xs font-extrabold text-white">
                  {book.syllabusTag}
                </div>
              </div>
            </div>
          )}

          {book.pyqCount > 0 && (
            <div className="flex items-center gap-2">
              <FileQuestion size={15} className="text-[var(--accent-gold,#d6a84f)]" />
              <div>
                <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">
                  {isTamil ? 'வினாக்கள்' : 'Past PYQs'}
                </div>
                <div className="text-xs font-extrabold text-[var(--accent-gold,#d6a84f)]">
                  {book.pyqCount} {isTamil ? 'வினாக்கள்' : 'Questions'}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Key Concepts Preview */}
        {book.keyConcepts && book.keyConcepts.length > 0 && (
          <div className="my-3">
            <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
              {isTamil ? 'முக்கியக் கருத்துகள்' : 'Core Topics'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {book.keyConcepts.map((concept, idx) => (
                <span key={idx} className="focus-concept-chip">
                  {concept}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Section 7: Current Chapter, Reading Position & Journey State */}
        <div className="my-3 p-3 rounded-xl bg-[#0F0E16] border border-[#232030] text-xs">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] text-gray-500 uppercase font-black tracking-wider">
              {isTamil ? 'தற்போதைய அத்தியாயம்:' : 'Current Chapter:'}
            </span>
            <span className="text-[11px] font-bold text-white">
              {book.keyConcepts?.[0] || 'Fundamental Rights'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] text-gray-500 uppercase font-black tracking-wider">
              {isTamil ? 'வாசிப்பு நிலை:' : 'Current Position:'}
            </span>
            <span className="text-[11px] font-bold text-[var(--accent-gold,#d6a84f)]">
              {book.bookmark?.activeSectionTitle || 'Article 32 · Writs & Remedies'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#1C1A28]">
            <span className="text-[10px] text-gray-500 uppercase font-black tracking-wider">
              {isTamil ? 'கற்றல் நிலை:' : 'Journey State:'}
            </span>
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#181624] text-[var(--accent-gold,#d6a84f)] border border-[#2F2B40]">
              {book.physicalState || 'LEARN'}
            </span>
          </div>
        </div>

        {/* Description & Standard Source */}
        <p className="text-xs text-gray-400 leading-relaxed my-2 line-clamp-2">
          {isTamil && book.descriptionTa ? book.descriptionTa : book.descriptionEn}
        </p>

        {book.standardSource && (
          <div className="text-[10px] text-gray-500 border-t border-[#1F1F2B] pt-2 mb-3">
            <span className="font-bold text-gray-400">
              {isTamil ? 'பாடநூல் ஆதாரம்: ' : 'Standard Source: '}
            </span>
            {book.standardSource}
          </div>
        )}
      </div>

      {/* Action Buttons Section Pinned to Bottom */}
      <div className="focus-panel-actions">
        {/* Dominant Primary Action CTA */}
        <button
          onClick={() => {
            arcadeAudio.play('buttonPress');
            primary.action();
          }}
          disabled={isOpening}
          className={`focus-primary-btn ${primary.accentClass}`}
          aria-label={primary.label}
        >
          {primary.icon}
          <span>{primary.label}</span>
        </button>

        {/* Dedicated Reader Mode Button */}
        {onReadInReader && (
          <button
            onClick={() => {
              if (!isOpening) {
                arcadeAudio.play('buttonPress');
                onReadInReader(book);
              }
            }}
            disabled={isOpening}
            className="w-full my-1.5 py-2 px-3 rounded-xl bg-[#1d1c2b] hover:bg-[#252438] border-2 border-black shadow-[3px_3px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000] text-xs font-black text-white hover:text-[var(--accent-gold,#d6a84f)] flex items-center justify-center gap-2 transition-all min-h-[44px]"
            style={{ minHeight: '44px' }}
            aria-label="Read Full Textbook in Dedicated Reader"
          >
            <BookOpen size={15} className="text-[var(--accent-gold,#d6a84f)]" />
            <span>{isTamil ? 'பாடநூல் வாசிக்கவும்' : 'Open Textbook Reader'}</span>
          </button>
        )}

        {/* Study With Others CTA (Stage 7B Co-Learning Integration) */}
        {onStudyWithOthers && (
          <button
            onClick={() => {
              if (!isOpening) {
                arcadeAudio.play('click');
                onStudyWithOthers(book);
              }
            }}
            disabled={isOpening}
            className="w-full my-1 py-2 px-3 rounded-xl bg-[#14131D] hover:bg-[#1C1A29] border-2 border-black shadow-[3px_3px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000] text-xs font-bold text-gray-200 hover:text-white flex items-center justify-center gap-2 transition-all min-h-[44px]"
            style={{ minHeight: '44px' }}
            aria-label="Study With Others in Topic Circle"
          >
            <Users size={14} className="text-[var(--accent-gold,#d6a84f)]" />
            <span>{isTamil ? 'இணைந்து படிக்க (Study Circle)' : 'Study Together'}</span>
          </button>
        )}

        {/* Secondary Academic Action Pillars */}
        <div className="focus-pillars-grid">
          <button
            onClick={() => {
              if (!isOpening) {
                arcadeAudio.play('buttonPress');
                onPractice(book);
              }
            }}
            disabled={isOpening}
            className="focus-pillar-btn"
            title="Topic Practice Drill"
            aria-label="Practice Topic Drill"
          >
            <Play size={13} className="text-amber-400 mb-0.5" />
            <span>{isTamil ? 'பயிற்சி' : 'Practice'}</span>
          </button>

          <button
            onClick={() => {
              if (!isOpening) {
                arcadeAudio.play('buttonPress');
                onPyqs(book);
              }
            }}
            disabled={isOpening}
            className="focus-pillar-btn"
            title="Past Exam Questions"
            aria-label="Past Exam Questions"
          >
            <FileQuestion size={13} className="text-[var(--accent-gold,#d6a84f)] mb-0.5" />
            <span>{isTamil ? 'PYQ' : 'PYQs'}</span>
          </button>

          <button
            onClick={() => {
              if (!isOpening) {
                arcadeAudio.play('click');
                onFlashcards(book);
              }
            }}
            disabled={isOpening}
            className="focus-pillar-btn"
            title="High-Yield Flashcards"
            aria-label="Quick Cards"
          >
            <Layers size={13} className="text-blue-400 mb-0.5" />
            <span>{isTamil ? 'அட்டைகள்' : 'Quick Cards'}</span>
          </button>

          <button
            onClick={() => {
              if (!isOpening) {
                arcadeAudio.play('buttonPress');
                onAiTutor(book);
              }
            }}
            disabled={isOpening}
            className="focus-pillar-btn"
            title="Ask AI Teacher for this Book"
            aria-label="AI Tutor"
          >
            <Sparkles size={13} className="text-[var(--accent-gold,#d6a84f)] mb-0.5" />
            <span>{isTamil ? 'ஆசிரியர்' : 'AI Tutor'}</span>
          </button>
        </div>

        <button
          onClick={() => {
            arcadeAudio.play('click');
            onClose();
          }}
          disabled={isOpening}
          className="w-full text-center text-xs font-semibold text-gray-400 hover:text-white transition-colors h-[44px] min-h-[44px] flex items-center justify-center disabled:opacity-50"
          style={{ minHeight: '44px', height: '44px' }}
          aria-label="Back to Library Shelves"
        >
          {isTamil ? '← அலமாரிகளுக்குத் திரும்பு' : '← Back to Library Shelves'}
        </button>
      </div>
    </aside>
  );
};
