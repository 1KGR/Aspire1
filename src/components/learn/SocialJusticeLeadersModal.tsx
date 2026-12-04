import React, { useState } from 'react';
import {
  Scale,
  Users,
  Clock,
  BookOpen,
  Award,
  Sparkles,
  HelpCircle,
  Copy,
  Check,
  Search,
  X,
  ShieldCheck,
  ChevronRight,
  Flame,
  FileText
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  SOCIAL_JUSTICE_CHRONOLOGY,
  STALWART_LEADERS,
  SOCIAL_JUSTICE_QUIZ,
  SocialJusticeMilestone,
  StalwartLeaderProfile
} from '../../data/socialJusticeLeadersData';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface SocialJusticeLeadersModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const SocialJusticeLeadersModal: React.FC<SocialJusticeLeadersModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage, addXp } = useApp();
  const isTa = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<'CHRONOLOGY' | 'LEADERS' | 'QUIZ'>('CHRONOLOGY');
  const [selectedLeaderId, setSelectedLeaderId] = useState<string>(STALWART_LEADERS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedYear, setCopiedYear] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  const handleTabChange = (tab: 'CHRONOLOGY' | 'LEADERS' | 'QUIZ') => {
    arcadeAudio.play('buttonPress');
    setActiveTab(tab);
  };

  const handleSelectLeader = (id: string) => {
    arcadeAudio.play('buttonPress');
    setSelectedLeaderId(id);
  };

  const handleCopyCitation = (year: number, text: string) => {
    arcadeAudio.play('correct');
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
    }
    setCopiedYear(year);
    setTimeout(() => setCopiedYear(null), 2500);
  };

  const handleQuizAnswer = (qId: string, answerKey: string, correctKey: string) => {
    if (quizAnswers[qId]) return;
    setQuizAnswers((prev) => ({ ...prev, [qId]: answerKey }));
    if (answerKey === correctKey) {
      arcadeAudio.play('correct');
      addXp(25);
    } else {
      arcadeAudio.play('incorrect');
    }
  };

  const filteredLeaders = STALWART_LEADERS.filter((leader) => {
    const q = searchQuery.toLowerCase().trim();
    return (
      !q ||
      leader.nameEn.toLowerCase().includes(q) ||
      leader.nameTa.toLowerCase().includes(q) ||
      leader.honorificTitlesEn.some((t) => t.toLowerCase().includes(q)) ||
      leader.honorificTitlesTa.some((t) => t.toLowerCase().includes(q)) ||
      leader.journalsAndPublicationsEn.some((j) => j.toLowerCase().includes(q)) ||
      leader.journalsAndPublicationsTa.some((j) => j.toLowerCase().includes(q))
    );
  });

  const activeLeader: StalwartLeaderProfile =
    STALWART_LEADERS.find((l) => l.id === selectedLeaderId) || STALWART_LEADERS[0];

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
        className={`w-full max-w-6xl bg-[#151C33] border-[3px] border-black rounded-2xl shadow-[6px_6px_0px_#000] overflow-hidden flex flex-col ${
          asPage ? 'min-h-[85vh]' : 'max-h-[92vh]'
        }`}
      >
        {/* Header Bar */}
        <div className="p-4 sm:p-5 bg-[#1F294D] border-b-[3px] border-black flex items-center justify-between flex-wrap gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#F59E0B] border-2 border-black flex items-center justify-center text-black shadow-[3px_3px_0px_#000] shrink-0 font-black">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  {isTa ? 'சமூக நீதிக் களம் & தலைவர்கள் வரலாற்றுத் தடம்' : 'TN Social Justice & Stalwart Leaders Matrix'}
                </h2>
                <span className="px-2 py-0.5 text-xs font-black bg-[#FFE600] text-black border border-black rounded shadow-[1.5px_1.5px_0px_#000]">
                  Unit 8 & 9
                </span>
              </div>
              <p className="text-xs sm:text-sm text-amber-200/90 font-medium mt-0.5">
                {isTa
                  ? '100 ஆண்டு இடஒதுக்கீட்டுப் பயணம், வகுப்புவாரி அரசாணைகள், தலைவர்கள் & தேர்வாணையப் பொறிகள்'
                  : 'Century of affirmative action, landmark communal G.O.s, reformer journals & TNPSC traps'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('buttonPress');
                  onClose();
                }}
                style={{ minWidth: '44px', minHeight: '44px' }}
                className="w-11 h-11 bg-rose-500 hover:bg-rose-600 text-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000] flex items-center justify-center transition active:translate-x-0.5 active:translate-y-0.5 cursor-pointer shrink-0"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b-2 border-black bg-[#11172A] p-2 gap-2 overflow-x-auto no-scrollbar shrink-0">
          <button
            onClick={() => handleTabChange('CHRONOLOGY')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'CHRONOLOGY'
                ? 'bg-[#F59E0B] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <Clock className="w-4 h-4" />
            {isTa ? '100 ஆண்டு சமூக நீதி காலக்கோடு (1916–2021)' : 'Social Justice Chronology'}
          </button>

          <button
            onClick={() => handleTabChange('LEADERS')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'LEADERS'
                ? 'bg-[#F59E0B] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <Users className="w-4 h-4" />
            {isTa ? 'தலைவர்கள் வாழ்க்கைச் சுவடுகள் (Leaders Matrix)' : 'Stalwart Leaders Matrix'}
          </button>

          <button
            onClick={() => handleTabChange('QUIZ')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'QUIZ'
                ? 'bg-[#FFE600] text-black shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            {isTa ? 'Unit 8 & 9 சமூக நீதித் தேர்வு (Quiz)' : 'Social Justice Quiz'}
          </button>
        </div>

        {/* Tab 1: 100-Year Social Justice Chronology */}
        {activeTab === 'CHRONOLOGY' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            <div className="space-y-4">
              {SOCIAL_JUSTICE_CHRONOLOGY.map((m) => {
                const isCopied = copiedYear === m.year;
                const citationText = `[${m.year}] ${m.titleEn} — ${m.leaderOrMinistryEn}. Statutory anchor: ${m.constitutionalAnchor}.`;
                return (
                  <div
                    key={m.year}
                    className="p-4 sm:p-5 bg-[#0E1424] border-2 border-black rounded-2xl shadow-[4px_4px_0px_#000] relative"
                  >
                    {/* Top Row */}
                    <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 text-sm font-black bg-[#FFE600] text-black border-2 border-black rounded-xl shadow-[2px_2px_0px_#000]">
                          {m.year}
                        </span>
                        {m.dateStr && (
                          <span className="text-xs font-bold text-slate-400">
                            {m.dateStr}
                          </span>
                        )}
                      </div>

                      <span className="px-2 py-0.5 text-[10px] font-bold bg-[#151C33] text-amber-300 border border-slate-700 rounded">
                        {m.constitutionalAnchor}
                      </span>
                    </div>

                    {/* Milestone Title */}
                    <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                      {isTa ? m.titleTa : m.titleEn}
                    </h3>

                    <p className="text-xs text-cyan-300 font-semibold mt-1">
                      {isTa ? `முக்கிய தலைவர்கள் / அமைப்புகள்: ${m.leaderOrMinistryTa}` : `Key Ministry / Pioneers: ${m.leaderOrMinistryEn}`}
                    </p>

                    {/* Statutory Significance */}
                    <p className="text-xs sm:text-sm text-slate-200 mt-2.5 leading-relaxed bg-[#151C33] p-3 rounded-xl border border-slate-700">
                      {isTa ? m.statutorySignificanceTa : m.statutorySignificanceEn}
                    </p>

                    {/* Examiner Trap Warning */}
                    <div className="mt-3 p-2.5 bg-rose-950/40 border border-rose-500/60 rounded-xl flex items-start gap-2 text-xs text-rose-200">
                      <Flame className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-rose-400">{isTa ? 'தேர்வாணையப் பொறி: ' : 'TNPSC Trap: '}</strong>
                        {isTa ? m.tnpscExaminerTrapTa : m.tnpscExaminerTrapEn}
                      </div>
                    </div>

                    {/* Action */}
                    <div className="mt-3 pt-2.5 border-t border-slate-700/80 flex items-center justify-end">
                      <button
                        onClick={() => handleCopyCitation(m.year, citationText)}
                        style={{ minHeight: '36px' }}
                        className="px-3 py-1.5 bg-[#F59E0B] hover:bg-amber-400 text-black text-xs font-black rounded-lg border-2 border-black flex items-center gap-1.5 shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 transition cursor-pointer"
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {isCopied ? (isTa ? 'மேற்கோள் நகலெடுக்கப்பட்டது!' : 'Copied!') : (isTa ? 'முதன்மைத் தேர்வு மேற்கோள் (Copy Citation)' : 'Copy Mains Citation')}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Stalwart Leaders Matrix */}
        {activeTab === 'LEADERS' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Column: Leader Selector */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isTa ? 'தலைவர் பெயர், இதழ் அல்லது சிறப்புப் பெயர் தேடுக...' : 'Search leader, journal, or sobriquet...'}
                  className="w-full pl-9 pr-3 py-2 bg-[#0E1424] border-2 border-black rounded-xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div className="flex flex-col gap-2 max-h-[520px] overflow-y-auto pr-1">
                {filteredLeaders.map((ldr) => {
                  const isSelected = ldr.id === selectedLeaderId;
                  return (
                    <div
                      key={ldr.id}
                      onClick={() => handleSelectLeader(ldr.id)}
                      className={`p-3 rounded-xl border-2 border-black cursor-pointer transition text-left ${
                        isSelected
                          ? 'bg-[#F59E0B] text-black shadow-[4px_4px_0px_#000] translate-x-1'
                          : 'bg-[#1A2342] text-white hover:bg-[#222E54] shadow-[2px_2px_0px_#000]'
                      }`}
                    >
                      <h4 className="text-xs sm:text-sm font-black leading-snug">
                        {isTa ? ldr.nameTa : ldr.nameEn}
                      </h4>
                      <p className={`text-[11px] mt-0.5 ${isSelected ? 'text-black/80 font-bold' : 'text-slate-300'}`}>
                        {ldr.lifespan}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {(isTa ? ldr.honorificTitlesTa : ldr.honorificTitlesEn).slice(0, 2).map((t, idx) => (
                          <span
                            key={idx}
                            className={`px-1.5 py-0.5 text-[9px] font-bold rounded border border-black ${
                              isSelected ? 'bg-black/15 text-black' : 'bg-black/40 text-amber-300'
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Leader Full Biography & Traps */}
            <div className="lg:col-span-7 flex flex-col gap-4 bg-[#0E1424] border-2 border-black rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#000] overflow-y-auto max-h-[580px]">
              <div className="border-b-2 border-slate-700/80 pb-3">
                <span className="px-2.5 py-0.5 text-xs font-black bg-[#FFE600] text-black border border-black rounded shadow-[2px_2px_0px_#000]">
                  {activeLeader.lifespan}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white mt-2">
                  {isTa ? activeLeader.nameTa : activeLeader.nameEn}
                </h3>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {(isTa ? activeLeader.honorificTitlesTa : activeLeader.honorificTitlesEn).map((title, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 text-xs font-bold bg-[#F59E0B]/15 text-amber-300 border border-amber-500/30 rounded-lg"
                    >
                      ★ {title}
                    </span>
                  ))}
                </div>
              </div>

              {/* Publications & Pseudonyms */}
              <div className="p-3.5 bg-[#151C33] border-2 border-black rounded-xl space-y-2">
                <h4 className="text-xs font-black text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  {isTa ? 'தொடங்கிய இதழ்கள் & புனைப்பெயர்கள்' : 'Journals Founded & Pseudonyms'}
                </h4>
                {activeLeader.journalsAndPublicationsEn.length > 0 && (
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                      {isTa ? 'முக்கிய இதழ்கள்:' : 'Historic Journals:'}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(isTa ? activeLeader.journalsAndPublicationsTa : activeLeader.journalsAndPublicationsEn).map((j, idx) => (
                        <span key={idx} className="px-2 py-0.5 text-xs font-semibold bg-[#0E1424] text-cyan-200 border border-slate-700 rounded-lg">
                          📰 {j}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {activeLeader.pseudonymsEn.length > 0 && (
                  <div className="pt-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                      {isTa ? 'புனைப்பெயர்கள் (Pseudonyms):' : 'Pseudonyms:'}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(isTa ? activeLeader.pseudonymsTa : activeLeader.pseudonymsEn).map((ps, idx) => (
                        <span key={idx} className="px-2 py-0.5 text-xs font-bold bg-purple-950/40 text-purple-200 border border-purple-500/40 rounded-lg">
                          ✍️ {ps}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Historic Milestones */}
              <div className="p-3.5 bg-[#151C33] border-2 border-black rounded-xl">
                <h4 className="text-xs font-black text-[#F59E0B] uppercase tracking-wider flex items-center gap-1.5 mb-2">
                  <Sparkles className="w-4 h-4" />
                  {isTa ? 'வரலாற்று மைல்கற்கள் & சமூகப் பங்களிப்புகள்' : 'Historic Milestones & Key Contributions'}
                </h4>
                <div className="space-y-1.5">
                  {(isTa ? activeLeader.historicMilestonesTa : activeLeader.historicMilestonesEn).map((m, idx) => (
                    <div key={idx} className="text-xs text-slate-200 flex items-start gap-2 leading-relaxed">
                      <span className="text-[#F59E0B] font-black">•</span>
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Statutory Reforms Championed */}
              {activeLeader.statutoryReformsEn.length > 0 && (
                <div className="p-3.5 bg-[#151C33] border-2 border-black rounded-xl">
                  <h4 className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                    <ShieldCheck className="w-4 h-4" />
                    {isTa ? 'முன்னெடுத்த சட்டச் சீர்திருத்தங்கள்' : 'Statutory & Policy Reforms Championed'}
                  </h4>
                  <div className="space-y-1.5">
                    {(isTa ? activeLeader.statutoryReformsTa : activeLeader.statutoryReformsEn).map((ref, idx) => (
                      <div key={idx} className="text-xs text-emerald-100 flex items-start gap-2 leading-relaxed">
                        <span className="text-emerald-400 font-bold">✔</span>
                        <span>{ref}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TNPSC Examiner Trap Warning */}
              <div className="p-3.5 bg-rose-950/40 border-2 border-rose-600 rounded-xl">
                <h4 className="text-xs font-black text-rose-300 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                  <Flame className="w-4 h-4 text-rose-400" />
                  {isTa ? 'TNPSC தேர்வுப் பொறி (Examiner Trap)' : 'TNPSC High-Yield Examiner Trap'}
                </h4>
                <p className="text-xs text-rose-100 leading-relaxed font-medium">
                  {isTa ? activeLeader.tnpscExaminerTrapTa : activeLeader.tnpscExaminerTrapEn}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Social Justice Quiz */}
        {activeTab === 'QUIZ' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            <div className="max-w-3xl mx-auto space-y-4">
              {SOCIAL_JUSTICE_QUIZ.map((q, idx) => {
                const selected = quizAnswers[q.id];
                const isAnswered = !!selected;
                return (
                  <div
                    key={q.id}
                    className="p-4 sm:p-5 bg-[#0E1424] border-2 border-black rounded-2xl shadow-[4px_4px_0px_#000]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2 py-0.5 text-xs font-black bg-[#FFE600] text-black border border-black rounded shadow-[1.5px_1.5px_0px_#000]">
                        Q{idx + 1}
                      </span>
                      <span className="text-xs text-slate-400 font-bold">
                        {q.unitTopic}
                      </span>
                    </div>

                    <h4 className="text-sm sm:text-base font-black text-white leading-relaxed mb-3">
                      {isTa ? q.questionTa : q.questionEn}
                    </h4>

                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt) => {
                        const isChosen = selected === opt.key;
                        const isCorrect = opt.key === q.correctAnswer;
                        let btnStyle = 'bg-[#151C33] text-slate-200 hover:bg-[#202B4D] border-slate-700';

                        if (isAnswered) {
                          if (isCorrect) {
                            btnStyle = 'bg-emerald-600 text-white border-black font-black shadow-[2px_2px_0px_#000]';
                          } else if (isChosen) {
                            btnStyle = 'bg-rose-600 text-white border-black font-black';
                          } else {
                            btnStyle = 'bg-[#151C33]/50 text-slate-500 border-slate-800';
                          }
                        }

                        return (
                          <button
                            key={opt.key}
                            disabled={isAnswered}
                            onClick={() => handleQuizAnswer(q.id, opt.key, q.correctAnswer)}
                            className={`p-3 rounded-xl border-2 text-left text-xs sm:text-sm font-semibold transition flex items-center justify-between gap-2 cursor-pointer ${btnStyle}`}
                          >
                            <span>
                              <span className="font-black mr-2">[{opt.key}]</span>
                              {isTa ? opt.textTa : opt.textEn}
                            </span>
                            {isAnswered && isCorrect && <span className="font-black text-white">✓</span>}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className="mt-3 p-3 bg-[#151C33] border border-amber-500/40 rounded-xl text-xs text-amber-100 leading-relaxed">
                        <span className="font-bold text-[#F59E0B] block mb-1">
                          {isTa ? 'அதிகாரப்பூர்வ விளக்கம்:' : 'Official Explanation:'}
                        </span>
                        {isTa ? q.explanationTa : q.explanationEn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="p-3 sm:p-4 bg-[#1F294D] border-t-2 border-black flex items-center justify-between text-xs font-bold text-slate-300 shrink-0">
          <span>
            {isTa
              ? 'தமிழ்நாடு சமூக நீதி வரலாற்று ஆவணங்கள் & சட்டப் பதிவேடுகள்'
              : 'Tamil Nadu Social Justice Statutory Archives & Historical Records'}
          </span>
          <span className="text-[#F59E0B]">Unit 8 & 9 Synchronized</span>
        </div>
      </div>
    </div>
  );
};
