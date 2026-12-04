import React, { useState } from 'react';
import {
  BookOpen,
  Award,
  Sparkles,
  CheckCircle2,
  XCircle,
  HelpCircle,
  X,
  Copy,
  Check,
  ChevronRight,
  Target,
  Layers,
  FileText,
  Search,
  Filter,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  TNPSC_GRAMMAR_RULES,
  TNPSC_PRESCRIBED_POEMS,
  TNPSC_ENGLISH_QUIZ,
  GrammarRuleTopic,
  PrescribedPoem,
  GeneralEnglishQuizItem,
} from '../../data/generalEnglishData';

type EnglishTab = 'GRAMMAR_RULES' | 'POETRY_FIGURES' | 'EXAM_DRILL';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const GeneralEnglishVaultModal: React.FC<Props> = ({ isOpen, onClose, asPage = false }) => {
  const { uiLanguage, addXp } = useApp();
  const isTa = uiLanguage === 'ta';

  const [activeTab, setActiveTab] = useState<EnglishTab>('GRAMMAR_RULES');
  const [selectedRuleId, setSelectedRuleId] = useState<string>('question-tags');
  const [selectedPoemId, setSelectedPoemId] = useState<string>('psalm-of-life');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});

  const activeRule: GrammarRuleTopic =
    TNPSC_GRAMMAR_RULES.find((r) => r.id === selectedRuleId) || TNPSC_GRAMMAR_RULES[0];

  const activePoem: PrescribedPoem =
    TNPSC_PRESCRIBED_POEMS.find((p) => p.id === selectedPoemId) || TNPSC_PRESCRIBED_POEMS[0];

  const handleTabChange = (tab: EnglishTab) => {
    arcadeAudio.play('buttonPress');
    setActiveTab(tab);
  };

  const handleSelectRule = (id: string) => {
    arcadeAudio.play('buttonPress');
    setSelectedRuleId(id);
  };

  const handleSelectPoem = (id: string) => {
    arcadeAudio.play('buttonPress');
    setSelectedPoemId(id);
  };

  const handleQuizAnswer = (qId: string, chosenIdx: number, correctIdx: number) => {
    if (quizAnswers[qId] !== undefined) return;
    setQuizAnswers((prev) => ({ ...prev, [qId]: chosenIdx }));
    setShowExplanation((prev) => ({ ...prev, [qId]: true }));

    if (chosenIdx === correctIdx) {
      arcadeAudio.play('correct');
      addXp(25);
    } else {
      arcadeAudio.play('incorrect');
    }
  };

  const handleCopyPoemAnalysis = (poem: PrescribedPoem) => {
    arcadeAudio.play('buttonPress');
    const text = `[TNPSC GENERAL ENGLISH POETRY DOSSIER]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Poem: "${poem.poemTitle}" by ${poem.poet} (${poem.poetNationality})
Rhyme Scheme: ${poem.rhymeScheme}
Underlying Theme: ${poem.underlyingTheme}
Key Figures of Speech:
${poem.figuresOfSpeech.map((f) => `• Line: "${f.line}"\n  -> ${f.figureName}: ${f.explanation}`).join('\n')}
TNPSC Relevance: ${poem.tnpscRelevance}
Source: TNSCERT General English Class 9-12 Textbooks
Verified by: Aspire1 TNPSC General English Studio`;

    navigator.clipboard.writeText(text);
    setCopiedId(poem.id);
    setTimeout(() => setCopiedId(null), 3000);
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
        className={`w-full max-w-6xl bg-[#151C33] border-[3px] border-black rounded-2xl shadow-[6px_6px_0px_#000] overflow-hidden flex flex-col ${
          asPage ? 'min-h-[85vh]' : 'max-h-[92vh]'
        }`}
      >
        {/* Header Bar */}
        <div className="bg-[#0B101E] border-b-2 border-black p-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#3B82F6] border-2 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center text-white shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-black tracking-wide text-white">
                  {isTa ? 'டிஎன்பிஎஸ்சி பொது ஆங்கிலம் 100/100 முதன்மை மையம்' : 'TNPSC General English 100/100 Master Studio'}
                </h2>
                <span className="px-2 py-0.5 text-xs font-black bg-[#FFE600] text-black border border-black rounded shadow-[1.5px_1.5px_0px_#000]">
                  Group 2/2A Part A
                </span>
              </div>
              <p className="text-xs sm:text-sm text-blue-200/90 font-medium mt-0.5">
                {isTa
                  ? 'இலக்கணப் பொறிகள், உருவக அணிகள் (Figures of Speech), பாடல்கள் & 100 வினாக்கள் பயிற்சி'
                  : 'Grammar Traps, Figures of Speech, Prescribed Poems & 100-Question Scoring Vault'}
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
            onClick={() => handleTabChange('GRAMMAR_RULES')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'GRAMMAR_RULES'
                ? 'bg-[#3B82F6] text-white shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <FileText className="w-4 h-4" />
            {isTa ? 'இலக்கண விதிகள் & பொறிகள்' : 'Grammar Rules & Traps (Part A)'}
          </button>

          <button
            onClick={() => handleTabChange('POETRY_FIGURES')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'POETRY_FIGURES'
                ? 'bg-[#3B82F6] text-white shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            {isTa ? 'பாடல்கள் & உருவக அணிகள்' : 'Poetry & Figures of Speech (Part B)'}
          </button>

          <button
            onClick={() => handleTabChange('EXAM_DRILL')}
            style={{ minHeight: '44px' }}
            className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-black rounded-xl border-2 border-black flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
              activeTab === 'EXAM_DRILL'
                ? 'bg-[#3B82F6] text-white shadow-[3px_3px_0px_#000]'
                : 'bg-[#1F294D] text-slate-300 hover:bg-[#283564]'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            {isTa ? 'அசல் வினாக்கள் மாதிரி' : 'General English Practice Drill'}
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* TAB 1: GRAMMAR RULES & TRAPS */}
          {activeTab === 'GRAMMAR_RULES' && (
            <div className="space-y-6">
              {/* Rules Selector Ribbon */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar p-1">
                {TNPSC_GRAMMAR_RULES.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => handleSelectRule(r.id)}
                    style={{ minHeight: '44px' }}
                    className={`min-h-[44px] px-3.5 py-2 text-xs font-black rounded-xl border-2 border-black flex items-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
                      r.id === selectedRuleId
                        ? 'bg-[#3B82F6] text-white shadow-[3px_3px_0px_#000]'
                        : 'bg-[#1E294D] text-slate-300 hover:bg-[#283564]'
                    }`}
                  >
                    <span>{isTa ? r.topicTitleTa : r.topicTitleEn}</span>
                  </button>
                ))}
              </div>

              {/* Active Rule Dossier */}
              <div className="p-5 bg-[#11172A] border-2 border-black rounded-xl shadow-[5px_5px_0px_#000] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-700/60 pb-3">
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-white">
                      {isTa ? activeRule.topicTitleTa : activeRule.topicTitleEn}
                    </h3>
                    <p className="text-xs text-blue-300 font-medium mt-0.5">
                      {isTa ? activeRule.ruleExplanationTa : activeRule.ruleExplanationEn}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-amber-400/20 text-amber-300 border border-amber-400/40 rounded-lg text-xs font-black shrink-0 self-start sm:self-center">
                    {activeRule.tnpscWeightage}
                  </span>
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-wider block">
                    {isTa ? 'அடிக்கடி கேட்கப்படும் வினா மாதிரிகள் & பிழைப் பொறிகள்:' : 'High-Yield Question Patterns & Error Traps:'}
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeRule.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-[#0B101E] border-2 border-black rounded-xl shadow-[3px_3px_0px_#000] space-y-2 text-xs"
                      >
                        <div className="text-cyan-300 font-mono font-bold">{ex.questionPattern}</div>
                        <div className="p-2 bg-emerald-950/40 border border-emerald-500 rounded text-emerald-200 font-bold">
                          ✓ Correct: {ex.correctSentence}
                        </div>
                        <div className="p-2 bg-rose-950/40 border border-rose-500 rounded text-rose-200">
                          ✗ Trap: {ex.commonErrorTrap}
                        </div>
                        <p className="text-slate-400 text-[11px] leading-relaxed pt-1">
                          💡 {ex.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: POETRY & FIGURES OF SPEECH */}
          {activeTab === 'POETRY_FIGURES' && (
            <div className="space-y-6">
              {/* Poem Selector Ribbon */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar p-1">
                {TNPSC_PRESCRIBED_POEMS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleSelectPoem(p.id)}
                    style={{ minHeight: '44px' }}
                    className={`min-h-[44px] px-3.5 py-2 text-xs font-black rounded-xl border-2 border-black flex items-center gap-2 whitespace-nowrap cursor-pointer shrink-0 transition ${
                      p.id === selectedPoemId
                        ? 'bg-[#3B82F6] text-white shadow-[3px_3px_0px_#000]'
                        : 'bg-[#1E294D] text-slate-300 hover:bg-[#283564]'
                    }`}
                  >
                    <span>{p.poemTitle}</span>
                  </button>
                ))}
              </div>

              {/* Active Poem Dossier */}
              <div className="p-5 bg-[#11172A] border-2 border-black rounded-xl shadow-[5px_5px_0px_#000] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-700/60 pb-4">
                  <div>
                    <h3 className="text-lg font-black text-white">"{activePoem.poemTitle}"</h3>
                    <p className="text-xs text-blue-300 font-medium mt-0.5">
                      Poet: <span className="text-white font-bold">{activePoem.poet}</span> ({activePoem.poetNationality})
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-[#0B101E] border border-blue-500 rounded-lg text-xs font-mono text-cyan-300">
                      Rhyme: {activePoem.rhymeScheme}
                    </span>

                    <button
                      onClick={() => handleCopyPoemAnalysis(activePoem)}
                      style={{ minHeight: '44px' }}
                      className="min-h-[44px] px-3.5 py-2 text-xs font-black bg-[#FFE600] text-black rounded-xl border border-black shadow-[2px_2px_0px_#000] flex items-center gap-1.5 cursor-pointer transition active:translate-x-0.5 active:translate-y-0.5"
                    >
                      {copiedId === activePoem.id ? (
                        <>
                          <Check className="w-4 h-4 text-black" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-black" />
                          <span>Copy Dossier</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Stanza Excerpt */}
                <div className="p-4 bg-[#0B101E] rounded-xl border border-slate-800">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-2">
                    Key Stanza Excerpt:
                  </span>
                  <pre className="font-serif text-sm sm:text-base text-amber-100 whitespace-pre-wrap leading-relaxed">
                    {activePoem.stanzaExcerpt}
                  </pre>
                </div>

                {/* Figures of Speech Grid */}
                <div className="space-y-2">
                  <span className="text-xs font-black text-slate-300 uppercase tracking-wider block">
                    Figures of Speech Identified in This Poem:
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activePoem.figuresOfSpeech.map((f, i) => (
                      <div
                        key={i}
                        className="p-3 bg-[#1A233D] border border-slate-700 rounded-lg space-y-1.5 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="px-2 py-0.5 bg-blue-500 text-white rounded font-black text-[11px]">
                            {f.figureName}
                          </span>
                        </div>
                        <div className="font-serif italic text-amber-200 text-sm">"{f.line}"</div>
                        <p className="text-slate-300 text-[11px] leading-relaxed">{f.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Theme & TNPSC Weightage */}
                <div className="p-3 bg-[#0B101E] rounded-lg border border-slate-800 text-xs space-y-1">
                  <span className="text-slate-400 font-bold block">Theme: {activePoem.underlyingTheme}</span>
                  <p className="text-emerald-400 font-medium">🎯 {activePoem.tnpscRelevance}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: EXAM PRACTICE DRILL */}
          {activeTab === 'EXAM_DRILL' && (
            <div className="space-y-6">
              <div className="bg-[#0B101E] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_#000] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-black text-sm sm:text-base text-white">
                    TNPSC Group 2/2A General English Practice Questions
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Authentic exam questions covering Part A (Grammar), Part B (Poetry), and Part C (Authors)
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-amber-300 bg-amber-400/20 px-3 py-1 rounded-lg border border-amber-400/30">
                    +25 XP per correct answer
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {TNPSC_ENGLISH_QUIZ.map((q, idx) => {
                  const answered = quizAnswers[q.id] !== undefined;
                  const chosen = quizAnswers[q.id];
                  const isCorrect = chosen === q.correctIndex;

                  return (
                    <div
                      key={q.id}
                      className="p-5 bg-[#11172A] border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] space-y-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          <span className="w-6 h-6 rounded bg-[#3B82F6] text-white font-black text-xs flex items-center justify-center border border-black shadow-[1px_1px_0px_#000] shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <h4 className="font-black text-sm text-white leading-snug">
                            {q.questionText}
                          </h4>
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 bg-[#0B101E] px-2 py-0.5 rounded border border-slate-800 shrink-0">
                          {q.examAppearance}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, optIdx) => {
                          const isOptionChosen = chosen === optIdx;
                          const isOptionCorrect = optIdx === q.correctIndex;

                          let btnStyle = 'bg-[#0B101E] border-slate-700 text-slate-300 hover:border-slate-500';
                          if (answered) {
                            if (isOptionCorrect) {
                              btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200';
                            } else if (isOptionChosen) {
                              btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-200';
                            } else {
                              btnStyle = 'bg-[#0B101E]/50 border-slate-800 text-slate-500';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleQuizAnswer(q.id, optIdx, q.correctIndex)}
                              disabled={answered}
                              style={{ minHeight: '44px' }}
                              className={`min-h-[44px] p-3 rounded-lg border text-left text-xs font-bold transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {answered && isOptionCorrect && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                              )}
                              {answered && isOptionChosen && !isOptionCorrect && (
                                <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {showExplanation[q.id] && (
                        <div
                          className={`p-3 rounded-lg border text-xs leading-relaxed ${
                            isCorrect
                              ? 'bg-emerald-950/40 border-emerald-500 text-emerald-200'
                              : 'bg-rose-950/40 border-rose-500 text-rose-200'
                          }`}
                        >
                          <span className="font-black block mb-1">
                            {isCorrect ? '✅ Correct Answer!' : '❌ Incorrect Answer'}
                          </span>
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Bar */}
        <div className="bg-[#0B101E] border-t-2 border-black p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-2 text-slate-400">
            <Sparkles className="w-4 h-4 text-blue-400 shrink-0" />
            <span>
              Curated as per official TNPSC Group 2/2A Preliminary Syllabus & TNSCERT Class 9–12 textbooks.
            </span>
          </div>

          <button
            onClick={() => {
              arcadeAudio.play('buttonPress');
              onClose();
            }}
            style={{ minHeight: '44px' }}
            className="min-h-[44px] px-5 py-2 font-black bg-[#FFE600] text-black border-2 border-black rounded-xl shadow-[3px_3px_0px_#000] cursor-pointer transition active:translate-x-0.5 active:translate-y-0.5 ml-auto"
          >
            Dismiss & Return
          </button>
        </div>
      </div>
    </div>
  );
};
