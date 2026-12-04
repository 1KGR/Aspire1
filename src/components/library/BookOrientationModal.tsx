/**
 * ASPIRE1 SMART LIBRARY 2.0 — BOOK FLYLEAF & ORIENTATION GATEWAY
 * Section 7: Displays opened volume context:
 * - Book Title & Syllabus Code
 * - Current Chapter
 * - Current Position
 * - Journey State
 * - Dominant Primary Action CTA derived from Journey state
 * - Secondary actions: Practice PYQs, Review Mistakes, Ask Aspire AI
 * Strictly maintains 44px minimum touch targets and authentic curriculum data.
 */

import React, { useEffect } from 'react';
import { BookDefinition } from './3d/library3dTypes';
import {
  BookOpen,
  ArrowRight,
  X,
  Layers,
  CheckCircle2,
  Bookmark,
  FileQuestion,
  RotateCcw,
  Sparkles,
  AlertCircle,
  Clock,
  Play,
} from 'lucide-react';

interface BookOrientationModalProps {
  book: BookDefinition;
  isTamil?: boolean;
  isOpen: boolean;
  onBeginLearning: () => void;
  onPractice?: (book: BookDefinition) => void;
  onPyqs?: (book: BookDefinition) => void;
  onAiTutor?: (book: BookDefinition) => void;
  onClose: () => void;
}

export const BookOrientationModal: React.FC<BookOrientationModalProps> = ({
  book,
  isTamil = false,
  isOpen,
  onBeginLearning,
  onPractice,
  onPyqs,
  onAiTutor,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'Enter') {
        onBeginLearning();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onBeginLearning]);

  if (!isOpen) return null;

  const state = book.physicalState;

  // Primary CTA adapts to Journey state (Section 7)
  const getPrimaryCta = () => {
    switch (state) {
      case 'WEAK':
        return {
          label: isTamil ? 'பொறிகளை மீட்பு செய் (REDEEM TRAPS)' : 'REDEEM TRAPS',
          icon: <RotateCcw size={17} />,
          action: onBeginLearning,
          accentClass: 'bg-[#B52B32] hover:bg-[#c9323a] text-white',
        };
      case 'REVIEW_DUE':
        return {
          label: isTamil ? '30 வினாடி நினைவுகூரல் (30-SEC RECALL)' : '30-SECOND RECALL',
          icon: <RotateCcw size={17} />,
          action: onBeginLearning,
          accentClass: 'bg-[var(--accent-gold,#d6a84f)] hover:bg-[#e0b45d] text-black',
        };
      case 'MASTERED':
        return {
          label: isTamil ? 'முழுமை அடைந்த அலகை மீள்பார்வை செய்' : 'REVIEW MASTERED UNIT',
          icon: <FileQuestion size={17} />,
          action: onPyqs ? () => onPyqs(book) : onBeginLearning,
          accentClass: 'bg-emerald-600 hover:bg-emerald-500 text-white',
        };
      case 'PAUSED':
        return {
          label: isTamil ? 'வாசிப்பைத் தொடர்க (CONTINUE READING)' : 'CONTINUE READING',
          icon: <ArrowRight size={17} />,
          action: onBeginLearning,
          accentClass: 'bg-[var(--accent-gold,#d6a84f)] hover:bg-[#e0b45d] text-black',
        };
      case 'LEARNING':
        return {
          label: isTamil ? 'கருத்தைத் தொடங்கு (START CONCEPT)' : 'START CONCEPT',
          icon: <Play size={17} fill="currentColor" />,
          action: onBeginLearning,
          accentClass: 'bg-[var(--accent-gold,#d6a84f)] hover:bg-[#e0b45d] text-black',
        };
      case 'UNTOUCHED':
      default:
        return {
          label: isTamil ? 'கருத்தைத் தொடங்கு (START CONCEPT)' : 'START CONCEPT',
          icon: <BookOpen size={17} />,
          action: onBeginLearning,
          accentClass: 'bg-[var(--accent-gold,#d6a84f)] hover:bg-[#e0b45d] text-black',
        };
    }
  };

  const primaryCta = getPrimaryCta();
  const currentChapter = book.keyConcepts?.[0] || 'Core Fundamental Concepts';
  const currentPosition = book.bookmark?.activeSectionTitle || 'Article 32 · Writs & Remedies';

  return (
    <div
      className="book-orientation-overlay fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label={`${book.titleEn} Flyleaf Gateway`}
    >
      <div className="book-orientation-card relative w-full max-w-lg rounded-2xl bg-gradient-to-b from-[#181622] via-[#121118] to-[#0A0A0E] border border-[var(--accent-gold,#d6a84f)]/40 p-6 sm:p-7 shadow-2xl overflow-hidden text-gray-100 animate-scaleUp">
        {/* Subtle Ambient Radial Gold Glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--accent-gold,#d6a84f)]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 w-11 h-11 min-h-[44px] min-w-[44px] rounded-full bg-[#181724] border border-[#2B283A] text-gray-400 hover:text-white flex items-center justify-center transition-colors"
          aria-label="Close Flyleaf and Return to Shelves"
        >
          <X size={18} />
        </button>

        {/* Hallmark & Syllabus Code */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[var(--accent-gold,#d6a84f)]/15 text-[var(--accent-gold,#d6a84f)] border border-[var(--accent-gold,#d6a84f)]/30 flex items-center gap-1">
            <Bookmark size={11} />
            {book.syllabusTag}
          </span>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400">
            {isTamil ? 'அதிகாரப்பூர்வ பாடநூல்' : 'VERIFIED ACADEMIC VOLUME'}
          </span>
          <span className="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded bg-[#181624] text-[var(--accent-gold,#d6a84f)] border border-[#2F2B40]">
            {book.physicalState || 'LEARN'}
          </span>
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

        {/* Flyleaf Context: Current Chapter & Reading Position (Section 7) */}
        <div className="my-3.5 p-3.5 rounded-xl bg-[#0F0E16] border border-[#262335] text-xs space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] text-gray-500 uppercase font-black tracking-wider">
              {isTamil ? 'அத்தியாயம்:' : 'Current Chapter:'}
            </span>
            <span className="text-xs font-bold text-white">
              {currentChapter}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] text-gray-500 uppercase font-black tracking-wider">
              {isTamil ? 'வாசிப்பு நிலை:' : 'Current Position:'}
            </span>
            <span className="text-xs font-bold text-[var(--accent-gold,#d6a84f)]">
              {currentPosition}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#1C1A28]">
            <span className="text-[10px] text-gray-500 uppercase font-black tracking-wider">
              {isTamil ? 'கற்றல் நிலை:' : 'Journey State:'}
            </span>
            <span className="text-[11px] font-black uppercase text-amber-400">
              {state === 'WEAK' ? 'FIX TRAPS' : state === 'REVIEW_DUE' ? 'REVISE' : state === 'MASTERED' ? 'MASTERED' : 'ACTIVE STUDY'}
            </span>
          </div>
        </div>

        {/* What You'll Learn In This Book */}
        {book.keyConcepts && book.keyConcepts.length > 0 && (
          <div className="my-3 p-3.5 rounded-xl bg-[#0F0E15] border border-[#232030]">
            <div className="text-[11px] font-black uppercase tracking-wider text-[var(--accent-gold,#d6a84f)] mb-2 flex items-center gap-1.5">
              <CheckCircle2 size={13} />
              <span>{isTamil ? 'இந்த நூலில் நீங்கள் கற்பவை (WHAT YOU WILL MASTER IN THIS BOOK):' : 'WHAT YOU WILL MASTER IN THIS BOOK:'}</span>
            </div>
            <ul className="space-y-1.5">
              {book.keyConcepts.slice(0, 3).map((concept, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                  <span className="text-[var(--accent-gold,#d6a84f)] font-bold mt-0.5">•</span>
                  <span>{concept}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* DOMINANT PRIMARY CTA (Section 7) */}
        <button
          onClick={primaryCta.action}
          className={`w-full py-3.5 px-5 rounded-xl font-black text-sm tracking-wide transition-all shadow-xl min-h-[48px] flex items-center justify-center gap-2 mb-3 ${primaryCta.accentClass}`}
          aria-label={`Begin Learning: ${primaryCta.label}`}
        >
          {primaryCta.icon}
          <span>{primaryCta.label}</span>
          <ArrowRight size={15} />
        </button>

        {/* Secondary Supporting Actions (Section 7: Practice PYQs, Review Mistakes, Ask Aspire AI) */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          <button
            onClick={() => onPyqs && onPyqs(book)}
            className="py-2.5 px-2 rounded-xl bg-[#171622] hover:bg-[#201F2E] text-[11px] font-bold text-gray-300 hover:text-white border border-[#262436] transition-colors min-h-[44px] flex flex-col items-center justify-center gap-1"
            aria-label="Practice Past PYQs"
          >
            <FileQuestion size={14} className="text-[var(--accent-gold,#d6a84f)]" />
            <span>{isTamil ? 'வினாக்கள்' : 'Practice PYQs'}</span>
          </button>

          <button
            onClick={() => onPractice && onPractice(book)}
            className="py-2.5 px-2 rounded-xl bg-[#171622] hover:bg-[#201F2E] text-[11px] font-bold text-gray-300 hover:text-white border border-[#262436] transition-colors min-h-[44px] flex flex-col items-center justify-center gap-1"
            aria-label="Review Mistakes & Traps"
          >
            <AlertCircle size={14} className="text-amber-400" />
            <span>{isTamil ? 'பொறி மீட்பு' : 'Review Traps'}</span>
          </button>

          <button
            onClick={() => onAiTutor && onAiTutor(book)}
            className="py-2.5 px-2 rounded-xl bg-[#171622] hover:bg-[#201F2E] text-[11px] font-bold text-gray-300 hover:text-white border border-[#262436] transition-colors min-h-[44px] flex flex-col items-center justify-center gap-1"
            aria-label="Ask Aspire AI Tutor"
          >
            <Sparkles size={14} className="text-[var(--accent-gold,#d6a84f)]" />
            <span>{isTamil ? 'AI ஆசிரியர்' : 'Aspire AI'}</span>
          </button>
        </div>

        <button
          onClick={onClose}
          className="w-full text-center text-xs text-gray-400 hover:text-white transition-colors h-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Return to Library Shelves"
        >
          {isTamil ? '← அலமாரிகளுக்குத் திரும்பு' : '← Return to Shelves'}
        </button>
      </div>
    </div>
  );
};
