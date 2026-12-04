import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Award,
  Bookmark,
  Sparkles,
  ChevronRight,
  Flame,
  X,
  Layers,
  ArrowRight,
  Check,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  SAMACHEER_BOOK_BACK_QUESTIONS,
  BookBackQuestion,
  BookBackStandard,
  BookBackSubject,
} from '../../data/samacheerBookBackData';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface SamacheerBookBackModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const SamacheerBookBackModal: React.FC<SamacheerBookBackModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage, addXp } = useApp();
  const isTa = uiLanguage === 'ta';

  const [selectedStandard, setSelectedStandard] = useState<BookBackStandard | 'ALL'>('ALL');
  const [selectedSubject, setSelectedSubject] = useState<BookBackSubject | 'ALL'>('ALL');
  const [onlyPyq, setOnlyPyq] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Selected answers: map of questionId -> selectedKey ('A' | 'B' | 'C' | 'D')
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  // Bookmarked questions
  const [bookmarkedIds, setBookmarkedIds] = useState<Record<string, boolean>>({});

  const filteredQuestions = useMemo(() => {
    return SAMACHEER_BOOK_BACK_QUESTIONS.filter((q) => {
      if (selectedStandard !== 'ALL' && q.standard !== selectedStandard) return false;
      if (selectedSubject !== 'ALL' && q.subject !== selectedSubject) return false;
      if (onlyPyq && (!q.tnpscRepeatedIn || q.tnpscRepeatedIn.length === 0)) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchQ = q.questionEn.toLowerCase().includes(query) || q.questionTa.toLowerCase().includes(query);
        const matchCh = q.chapterTitleEn.toLowerCase().includes(query) || q.chapterTitleTa.toLowerCase().includes(query);
        if (!matchQ && !matchCh) return false;
      }
      return true;
    });
  }, [selectedStandard, selectedSubject, onlyPyq, searchQuery]);

  const handleSelectOption = (questionId: string, optionKey: string, correctKey: string) => {
    if (userAnswers[questionId]) return; // already answered

    setUserAnswers((prev) => ({ ...prev, [questionId]: optionKey }));

    if (optionKey === correctKey) {
      arcadeAudio.play('correct');
      addXp(25);
    } else {
      arcadeAudio.play('incorrect');
    }
  };

  const toggleBookmark = (id: string) => {
    arcadeAudio.play('buttonPress');
    setBookmarkedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  if (!isOpen && !asPage) return null;

  return (
    <div
      className={
        asPage
          ? 'w-full min-h-[calc(100vh-4rem)] p-3 sm:p-6 bg-[#0E1424] text-white'
          : 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto'
      }
    >
      <div
        className={`w-full max-w-5xl bg-[#151C33] border-[2.5px] border-black rounded-2xl shadow-[6px_6px_0px_#000] overflow-hidden flex flex-col ${
          asPage ? 'min-h-[85vh]' : 'max-h-[92vh]'
        }`}
      >
        {/* Header */}
        <div className="bg-[#0B101E] px-4 py-3 sm:px-6 sm:py-4 border-b-[2.5px] border-black flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#22C55E] text-black border-2 border-black flex items-center justify-center font-black shadow-[2px_2px_0px_#000]">
              <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-[#22C55E] text-black rounded border border-black">
                  6th - 12th TNSCERT Official
                </span>
                <span className="text-xs text-slate-400 hidden sm:inline">
                  35-45 Direct TNPSC Questions
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-white tracking-tight">
                {isTa ? 'சமச்சீர் பாடநூல் வினா-விடைப் பெட்டகம் (Book-Back Vault)' : 'Samacheer 6th–12th Book-Back Q&A Vault'}
              </h2>
            </div>
          </div>

          {!asPage && (
            <button
              onClick={() => {
                arcadeAudio.play('buttonPress');
                onClose();
              }}
              style={{ minWidth: '44px', minHeight: '44px' }}
              className="w-11 h-11 rounded-xl bg-red-500 hover:bg-red-600 active:translate-y-0.5 text-white border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_#000] cursor-pointer"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Filters and Search Bar */}
        <div className="p-3 sm:p-4 bg-[#11172A] border-b-[2.5px] border-black space-y-3">
          {/* Search & PYQ toggle */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isTa ? 'பாடம் அல்லது வினாவைத் தேடுக...' : 'Search question or textbook chapter...'}
                style={{ minHeight: '44px' }}
                className="w-full bg-[#1A2342] text-white pl-10 pr-4 py-2 rounded-xl border-2 border-black text-sm font-semibold placeholder:text-slate-500 focus:outline-none focus:border-[#22C55E]"
              />
            </div>

            <button
              id="btn-filter-pyq-bookback"
              onClick={() => {
                arcadeAudio.play('buttonPress');
                setOnlyPyq(!onlyPyq);
              }}
              style={{ minHeight: '44px' }}
              className={`px-3 py-2 rounded-xl border-2 border-black text-xs font-black uppercase flex items-center justify-center gap-2 shadow-[2px_2px_0px_#000] cursor-pointer transition-all ${
                onlyPyq
                  ? 'bg-[#FACC15] text-black translate-x-0.5 translate-y-0.5 shadow-none'
                  : 'bg-[#151C33] text-slate-300 hover:bg-[#1E2749]'
              }`}
            >
              <Flame className="w-4 h-4 text-amber-500" />
              <span>{isTa ? 'TNPSC-ல் கேட்கப்பட்டவை மட்டும்' : 'TNPSC Repeat Matches Only'}</span>
            </button>
          </div>

          {/* Standard Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-[11px] font-black uppercase text-slate-400 mr-1 shrink-0">
              {isTa ? 'வகுப்பு:' : 'Std:'}
            </span>
            {(['ALL', '6', '7', '8', '9', '10', '11', '12'] as const).map((std) => (
              <button
                key={std}
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  setSelectedStandard(std);
                }}
                style={{ minHeight: '44px', minWidth: '44px' }}
                className={`px-3 py-1.5 rounded-xl border-2 border-black text-xs font-black transition-all shadow-[2px_2px_0px_#000] ${
                  selectedStandard === std
                    ? 'bg-[#22C55E] text-black translate-x-0.5 translate-y-0.5 shadow-none'
                    : 'bg-[#151C33] text-slate-300 hover:bg-[#1E2749]'
                }`}
              >
                {std === 'ALL' ? (isTa ? 'அனைத்தும்' : 'All') : `${std}th`}
              </button>
            ))}
          </div>

          {/* Subject Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-[11px] font-black uppercase text-slate-400 mr-1 shrink-0">
              {isTa ? 'பாடம்:' : 'Subject:'}
            </span>
            {[
              { id: 'ALL', labelEn: 'All', labelTa: 'அனைத்தும்' },
              { id: 'GENERAL_TAMIL', labelEn: 'Tamil', labelTa: 'பொதுத்தமிழ்' },
              { id: 'SCIENCE', labelEn: 'Science', labelTa: 'அறிவியல்' },
              { id: 'HISTORY_INM', labelEn: 'History', labelTa: 'வரலாறு' },
              { id: 'POLITY_CIVICS', labelEn: 'Polity', labelTa: 'குடிமையியல்' },
              { id: 'GEOGRAPHY', labelEn: 'Geography', labelTa: 'புவியியல்' },
              { id: 'ECONOMICS', labelEn: 'Economics', labelTa: 'பொருளியல்' },
            ].map((sub) => (
              <button
                key={sub.id}
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  setSelectedSubject(sub.id as any);
                }}
                style={{ minHeight: '44px' }}
                className={`px-3 py-1.5 rounded-xl border-2 border-black text-xs font-black uppercase whitespace-nowrap transition-all shadow-[2px_2px_0px_#000] ${
                  selectedSubject === sub.id
                    ? 'bg-[#38BDF8] text-black translate-x-0.5 translate-y-0.5 shadow-none'
                    : 'bg-[#151C33] text-slate-300 hover:bg-[#1E2749]'
                }`}
              >
                {isTa ? sub.labelTa : sub.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Question List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#0E1424]">
          {filteredQuestions.length === 0 ? (
            <div className="text-center py-12 text-slate-400 font-bold text-sm">
              {isTa ? 'தேடலுக்குரிய வினாக்கள் எதுவும் கிடைக்கவில்லை.' : 'No textbook questions matching this filter.'}
            </div>
          ) : (
            filteredQuestions.map((q, qIndex) => {
              const answeredKey = userAnswers[q.id];
              const isAnswered = Boolean(answeredKey);
              const isBookmarked = Boolean(bookmarkedIds[q.id]);

              return (
                <div
                  key={q.id}
                  className="bg-[#151C33] border-[2.5px] border-black rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#000] space-y-3"
                >
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[11px] font-black px-2.5 py-0.5 bg-[#22C55E] text-black rounded-lg border border-black">
                        {q.standard}th Std • {q.termOrVol}
                      </span>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 bg-[#38BDF8] text-black rounded-lg border border-black">
                        {isTa ? q.subjectTa : q.subject.replace(/_/g, ' ')}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 bg-black/40 px-2 py-0.5 rounded border border-black">
                        {isTa ? `பக்கம் ${q.textbookPageNumber}` : `Page ${q.textbookPageNumber}`}
                      </span>
                    </div>

                    <button
                      onClick={() => toggleBookmark(q.id)}
                      style={{ minWidth: '44px', minHeight: '44px' }}
                      className={`w-11 h-11 rounded-xl border-2 border-black flex items-center justify-center cursor-pointer transition-all shadow-[2px_2px_0px_#000] ${
                        isBookmarked ? 'bg-[#FACC15] text-black' : 'bg-[#0B101E] text-slate-400 hover:text-white'
                      }`}
                      aria-label="Bookmark Question"
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-black' : ''}`} />
                    </button>
                  </div>

                  {/* Chapter Title */}
                  <div className="text-[11px] font-bold text-slate-400">
                    {isTa ? q.chapterTitleTa : q.chapterTitleEn}
                  </div>

                  {/* TNPSC PYQ Match Banner */}
                  {q.tnpscRepeatedIn && q.tnpscRepeatedIn.length > 0 && (
                    <div className="flex items-center gap-1.5 text-xs font-black text-amber-300 bg-amber-950/40 p-2 rounded-xl border border-amber-600/60">
                      <Flame className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>
                        {isTa ? 'டிஎன்பிஎஸ்சி தேர்வுகளில் நேரடியாகக் கேட்கப்பட்டது: ' : 'Directly repeated in TNPSC: '}
                        {q.tnpscRepeatedIn.join(', ')}
                      </span>
                    </div>
                  )}

                  {/* Question Stem */}
                  <div className="space-y-1 pt-1">
                    <p className="text-sm sm:text-base font-black text-white leading-snug">
                      <span className="text-[#22C55E] mr-2">Q{qIndex + 1}.</span>
                      {isTa ? q.questionTa : q.questionEn}
                    </p>
                    <p className="text-xs text-slate-400 italic">
                      {isTa ? q.questionEn : q.questionTa}
                    </p>
                  </div>

                  {/* Options */}
                  <div className="space-y-2 pt-2">
                    {q.options.map((opt) => {
                      const isSelected = answeredKey === opt.key;
                      const isCorrect = opt.key === q.correctAnswerKey;
                      let btnStyle = 'bg-[#0B101E] text-slate-200 hover:bg-[#131A33] border-black';

                      if (isAnswered) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-600/30 text-emerald-200 border-emerald-500 font-black';
                        } else if (isSelected) {
                          btnStyle = 'bg-rose-600/30 text-rose-200 border-rose-500 font-bold';
                        }
                      }

                      return (
                        <button
                          key={opt.key}
                          onClick={() => handleSelectOption(q.id, opt.key, q.correctAnswerKey)}
                          disabled={isAnswered}
                          style={{ minHeight: '44px' }}
                          className={`w-full text-left p-3 rounded-xl border-2 text-xs sm:text-sm transition-all flex items-center justify-between gap-3 shadow-[2px_2px_0px_#000] cursor-pointer ${btnStyle}`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="w-6 h-6 rounded-lg bg-black/60 border border-black text-xs font-black flex items-center justify-center shrink-0">
                              {opt.key}
                            </span>
                            <span>{isTa ? opt.textTa : opt.textEn}</span>
                          </div>
                          {isAnswered && isCorrect && (
                            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                          {isAnswered && isSelected && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback / Trap Alert Reveal */}
                  {isAnswered && (
                    <div className="pt-2 space-y-2">
                      <div className="p-3 bg-[#0B101E] rounded-xl border border-black text-xs text-slate-300">
                        <span className="font-bold text-[#22C55E] block mb-1">
                          {isTa ? 'பாடநூல் விளக்கம் (TNSCERT Official Key):' : 'Official Textbook Explanation:'}
                        </span>
                        {isTa ? q.officialTextbookExplanationTa : q.officialTextbookExplanationEn}
                      </div>

                      {q.trapAlertEn && (
                        <div className="p-3 bg-amber-950/30 rounded-xl border border-amber-600/50 text-xs text-amber-200 flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-amber-400 block">
                              {isTa ? 'தேர்வுப் பொறி எச்சரிக்கை (Examiner Trap):' : 'Examiner Trap Warning:'}
                            </span>
                            {isTa ? q.trapAlertTa : q.trapAlertEn}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
