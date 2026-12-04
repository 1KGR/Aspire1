import React, { useState } from 'react';
import { LibraryBook } from '../../data/smartLibraryData';
import { useApp } from '../../context/AppContext';
import { TeachMeModal } from '../study/TeachMeModal';
import { ContextAwareAiTutor } from '../study/ContextAwareAiTutor';
import {
  X,
  BookOpen,
  Layers,
  FileQuestion,
  PenTool,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Bookmark,
  ExternalLink,
  Bot,
  Zap,
  ChevronRight,
} from 'lucide-react';

interface BookDetailDrawerProps {
  book: LibraryBook | null;
  onClose: () => void;
}

export const BookDetailDrawer: React.FC<BookDetailDrawerProps> = ({ book, onClose }) => {
  const {
    uiLanguage,
    setScreen,
    startLearningSession,
    startPracticeSession,
    navigateToTopic,
    openAiTeacher,
    openBookReader,
  } = useApp();

  const [isTeachMeOpen, setIsTeachMeOpen] = useState(false);
  const [isAiTutorOpen, setIsAiTutorOpen] = useState(false);
  const [selectedStandard, setSelectedStandard] = useState<string>(() => {
    return book?.standards && book.standards[0] ? book.standards[0].standard : '10th';
  });

  if (!book) return null;

  const isTamil = uiLanguage === 'ta';

  const handleReadInReader = (std?: string) => {
    onClose();
    if (openBookReader) {
      openBookReader(book, std || selectedStandard);
    } else {
      setScreen('book-reader');
    }
  };

  const handleLearn = () => {
    onClose();
    if (openBookReader) {
      openBookReader(book, selectedStandard);
    } else if (navigateToTopic) {
      navigateToTopic(book.subjectId, book.unitId);
    } else {
      setScreen('learn');
    }
  };

  const handlePractice = () => {
    onClose();
    if (startPracticeSession) {
      startPracticeSession({
        mode: 'TOPIC',
        titleEn: `${book.titleEn} Drill`,
        titleTa: `${book.titleTa} பயிற்சி`,
        questionCount: 5,
        topicId: book.id,
      });
    } else {
      setScreen('practice');
    }
  };

  const handleQuickCards = () => {
    onClose();
    setScreen('learn');
  };

  const handlePyqs = () => {
    onClose();
    setScreen('pyq-archive' as any);
  };

  const handleMistakes = () => {
    onClose();
    setScreen('learn');
  };

  const handleAiTeacher = () => {
    if (openAiTeacher) {
      openAiTeacher({
        entryPoint: 'BOOK_FOCUS',
        bookId: book.id,
        bookTitle: isTamil ? book.titleTa : book.titleEn,
        topicId: book.keyConcepts[0] || book.titleEn,
        topicTitle: isTamil ? book.titleTa : book.titleEn,
        unitId: book.unitId,
        bookState: book.masteryStatus,
        language: isTamil ? 'ta' : 'en',
      });
      onClose();
    } else {
      setIsAiTutorOpen(true);
    }
  };

  const handleTeachMe = () => {
    setIsTeachMeOpen(true);
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-drawer-title"
      >
        <div
          className="w-full max-w-xl bg-[#131317] border border-[#2A2A35] rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[88vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Header & Close Button */}
          <div className="p-4 sm:p-5 border-b border-[#22222A] flex items-center justify-between bg-[#16161D]">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[var(--accent-gold)]/15 text-[var(--accent-gold)] border border-[var(--accent-gold)]/30">
                {book.syllabusTag}
              </span>
              <span className="text-xs text-gray-400">
                {book.pyqCount} {isTamil ? 'அதிகாரப்பூர்வ வினாக்கள்' : 'Verified PYQs'}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close Book Details"
            >
              <X size={18} />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="p-5 overflow-y-auto space-y-5 flex-1">
            {/* Book Identity Card */}
            <div className="flex gap-4 items-start">
              {/* 3D Mini Book Spine Badge */}
              <div
                className="w-16 h-24 rounded-r-lg rounded-l-xs flex-shrink-0 p-2 flex flex-col justify-between shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${book.spineColor} 0%, #15151A 100%)`,
                  border: '1px solid rgba(214,168,79,0.3)',
                }}
              >
                <div className="w-1.5 h-4 rounded-full bg-[var(--accent-gold)]/40" />
                <div className="text-[9px] font-bold text-gray-300 leading-tight line-clamp-3">
                  {book.titleEn}
                </div>
                <div className="text-[8px] text-[var(--accent-gold)] font-extrabold">
                  {book.totalChapters} Ch
                </div>
              </div>

              {/* Book Metadata */}
              <div className="space-y-1.5 flex-1">
                <h3 id="book-drawer-title" className="text-lg font-bold text-white">
                  {book.titleEn}
                </h3>
                <div className="text-sm font-tamil text-[var(--accent-gold)]">
                  {book.titleTa}
                </div>
                <p className="text-xs text-gray-300 leading-relaxed pt-1">
                  {isTamil ? book.descriptionTa : book.descriptionEn}
                </p>
                <div className="text-[11px] text-gray-400 pt-1">
                  <strong>{isTamil ? 'பாடநூல் ஆதாரம்:' : 'Standard Source:'}</strong> {book.standardSource}
                </div>
              </div>
            </div>

            {/* Class / Standard Selector for Master Volumes (e.g., General Tamil 6th-12th, Law & Police Admin BNS/BNSS) */}
            {book.standards && book.standards.length > 0 && (
              <div className="p-3.5 rounded-xl bg-[#181822] border border-[#2A2A38] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--accent-gold)] flex items-center gap-1.5">
                    <Layers size={13} />
                    {isTamil ? 'வகுப்பு / சட்டப் பிரிவு தேர்வு' : 'SELECT CLASS / LEGAL CODE'}
                  </span>
                  <span className="text-[10px] font-mono text-gray-400">
                    {book.standards.length} {isTamil ? 'பிரிவுகள்' : 'Standards'}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {book.standards.map((std) => {
                    const isSelected = selectedStandard === std.standard;
                    return (
                      <button
                        key={std.standard}
                        onClick={() => setSelectedStandard(std.standard)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 border ${
                          isSelected
                            ? 'bg-[var(--accent-gold)] text-black border-[var(--accent-gold)] shadow-md'
                            : 'bg-[#20202A] text-gray-300 border-[#2E2E3C] hover:border-[var(--accent-gold)]/40 hover:text-white'
                        }`}
                      >
                        <span>{isTamil ? std.labelTa : std.labelEn}</span>
                        <span
                          className={`text-[9px] px-1 py-0.5 rounded font-mono ${
                            isSelected ? 'bg-black/20 text-black' : 'bg-black/40 text-gray-400'
                          }`}
                        >
                          {std.chaptersCount} {isTamil ? 'இயல்' : 'ch'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Prominent Hero Action: READ FULL BOOK IN DEDICATED READER */}
            <button
              onClick={() => handleReadInReader()}
              className="w-full flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-r from-[var(--accent-gold)] via-[#E2B75E] to-[var(--accent-gold)] text-black font-extrabold text-xs hover:brightness-105 active:scale-[0.99] transition-all shadow-lg group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-black/15 flex items-center justify-center font-bold">
                  <BookOpen size={18} />
                </div>
                <div className="text-left">
                  <div className="text-xs font-extrabold leading-tight text-black">
                    {isTamil ? 'முழு பாடநூலை வாசிக்கவும் (Reader Mode)' : 'Read Full Textbook in Dedicated Reader'}
                  </div>
                  <div className="text-[10px] text-black/75">
                    {book.standards?.find((s) => s.standard === selectedStandard)?.labelEn || book.syllabusTag} · Split Spine & Units Drill
                  </div>
                </div>
              </div>
              <ChevronRight size={18} className="text-black group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Prominent Hero Action: TEACH ME MODE */}
            <button
              onClick={handleTeachMe}
              className="w-full flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-r from-[var(--accent-gold)]/20 via-[#1C1A14] to-[var(--accent-gold)]/20 border border-[var(--accent-gold)]/40 hover:border-[var(--accent-gold)] transition-all shadow-md group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[var(--accent-gold)] text-black flex items-center justify-center font-bold shadow">
                  <Sparkles size={16} />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-white group-hover:text-[var(--accent-gold)] transition-colors">
                    {isTamil ? 'அஸ்பயர்1 AI கற்பித்தல் முறை' : 'Teach Me This Book (Fast AI)'}
                  </div>
                  <div className="text-[10px] text-gray-400">
                    5-step interactive lesson · Groq sub-300ms speed
                  </div>
                </div>
              </div>
              <ChevronRight size={16} className="text-[var(--accent-gold)] group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Key Concepts / Chapters */}
            <div className="p-3.5 rounded-xl bg-[#181820] border border-[#262630] space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                {isTamil ? 'பாடக் கருத்துகள் & கோட்பாடுகள்' : 'CORE CURRICULUM CONCEPTS'}
              </span>
              <ul className="space-y-1.5">
                {book.keyConcepts.map((concept, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                    <CheckCircle2 size={13} className="text-[var(--accent-gold)] mt-0.5 flex-shrink-0" />
                    <span>{concept}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Grid: Academic Action Pillars */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                {isTamil ? 'தயாரிப்பு நடவடிக்கைகள்' : 'ACADEMIC ACTION PILLARS'}
              </span>

              <div className="grid grid-cols-2 gap-2.5">
                {/* 1. LEARN */}
                <button
                  onClick={handleLearn}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[var(--accent-gold)] text-black font-bold text-xs hover:brightness-110 transition-all shadow-md"
                >
                  <BookOpen size={16} />
                  <span>{isTamil ? 'பாடத்தைப் படி' : '1. Learn Concept'}</span>
                </button>

                {/* 2. PRACTICE */}
                <button
                  onClick={handlePractice}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#1F1F28] border border-[var(--accent-gold)]/30 text-[var(--accent-gold)] font-bold text-xs hover:bg-[#282834] transition-all"
                >
                  <PenTool size={16} />
                  <span>{isTamil ? 'வினாப் பயிற்சி' : '2. Practice Drill'}</span>
                </button>

                {/* 3. QUICK CARDS */}
                <button
                  onClick={handleQuickCards}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#181820] border border-[#282835] text-gray-200 font-semibold text-xs hover:bg-[#20202C] transition-all"
                >
                  <Layers size={16} className="text-amber-400" />
                  <span>{isTamil ? 'மீள்பார்வை அட்டைகள்' : '3. Quick Cards'}</span>
                </button>

                {/* 4. PYQs (Archive) */}
                <button
                  onClick={handlePyqs}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#181820] border border-[#282835] text-gray-200 font-semibold text-xs hover:bg-[#20202C] transition-all"
                >
                  <FileQuestion size={16} className="text-blue-400" />
                  <span>{isTamil ? 'முந்தைய வினாக்கள்' : '4. Official PYQs'}</span>
                </button>

                {/* 5. MISTAKES */}
                <button
                  onClick={handleMistakes}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#181820] border border-[#282835] text-gray-200 font-semibold text-xs hover:bg-[#20202C] transition-all"
                >
                  <AlertTriangle size={16} className="text-[#FF6B6B]" />
                  <span>{isTamil ? 'தவறு ஆய்வு' : '5. Mistakes Gap'}</span>
                </button>

                {/* 6. AI TEACHER (Context-Aware Tutor) */}
                <button
                  onClick={handleAiTeacher}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#201518] border border-[#B52B32]/40 text-[#FF8585] font-semibold text-xs hover:bg-[#28181D] transition-all"
                >
                  <Bot size={16} className="text-[var(--accent-gold)]" />
                  <span>{isTamil ? 'AI பயிற்றுநரிடம் கேள்' : '6. AI Tutor'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Drawer Footer */}
          <div className="p-4 border-t border-[#22222A] bg-[#14141A] flex items-center justify-between">
            <span className="text-xs text-gray-400">
              {isTamil ? 'அஸ்பயர்1 உறுதிப்படுத்திய பாடத்திட்டம்' : 'Verified against official Commission gazette'}
            </span>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#202028] text-gray-300 hover:text-white text-xs font-semibold"
            >
              {isTamil ? 'மூடு' : 'Close'}
            </button>
          </div>
        </div>
      </div>

      {/* Teach Me Sub-Modal */}
      {isTeachMeOpen && (
        <TeachMeModal
          concept={book.keyConcepts[0] || book.titleEn}
          subject={book.titleEn}
          unit={book.unitId}
          topic={book.keyConcepts[0] || book.titleEn}
          isOpen={isTeachMeOpen}
          onClose={() => setIsTeachMeOpen(false)}
        />
      )}

      {/* Context-Aware AI Tutor Sub-Modal */}
      {isAiTutorOpen && (
        <ContextAwareAiTutor
          isOpen={isAiTutorOpen}
          onClose={() => setIsAiTutorOpen(false)}
          overrideContext={{
            subject: book.titleEn,
            unit: book.unitId,
            topic: book.keyConcepts[0] || book.titleEn,
          }}
        />
      )}
    </>
  );
};
