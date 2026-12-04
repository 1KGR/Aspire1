import React, { useState, useId, useEffect } from 'react';
import {
  FileText,
  X,
  Copy,
  Check,
  Printer,
  ExternalLink,
  ShieldAlert,
  BookOpen,
  ArrowRight,
  Sparkles,
  Info,
  Scale,
  Edit3,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import {
  KeyChallengeTemplate,
  OFFICIAL_KEY_CHALLENGE_TEMPLATES,
} from '../../data/keyChallengeData';
import {
  KeyChallengeService,
  ObjectionLetterPayload,
} from '../../services/keyChallengeService';

export interface KeyChallengeDrafterModalProps {
  isOpen: boolean;
  onClose: () => void;
  asPage?: boolean;
}

export const KeyChallengeDrafterModal: React.FC<KeyChallengeDrafterModalProps> = ({
  isOpen,
  onClose,
  asPage = false,
}) => {
  const { uiLanguage, setScreen } = useApp();
  const isTamil = uiLanguage === 'ta';
  const titleId = useId();

  // Candidate Details
  const [candidateName, setCandidateName] = useState<string>('');
  const [registerNumber, setRegisterNumber] = useState<string>('');
  const [applicationNumber, setApplicationNumber] = useState<string>('');
  const [bookletSeries, setBookletSeries] = useState<'A' | 'B' | 'C' | 'D'>('A');

  // Selected Template or Custom
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    OFFICIAL_KEY_CHALLENGE_TEMPLATES[0]?.id || ''
  );
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);

  // Custom Form State
  const [customExamName, setCustomExamName] = useState<string>('TNPSC Group 4 & VAO');
  const [customExamYear, setCustomExamYear] = useState<number>(2026);
  const [customQuestionNumber, setCustomQuestionNumber] = useState<number>(1);
  const [customSubject, setCustomSubject] = useState<string>('General Studies');
  const [customQuestionText, setCustomQuestionText] = useState<string>('');
  const [customCommissionKey, setCustomCommissionKey] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [customCommissionKeyText, setCustomCommissionKeyText] = useState<string>('');
  const [customClaimedKey, setCustomClaimedKey] = useState<'A' | 'B' | 'C' | 'D'>('C');
  const [customClaimedKeyText, setCustomClaimedKeyText] = useState<string>('');
  const [customBookTitle, setCustomBookTitle] = useState<string>('TNSCERT Samacheer Kalvi');
  const [customStandard, setCustomStandard] = useState<string>('Standard 10');
  const [customPublisher, setCustomPublisher] = useState<string>(
    'State Council of Educational Research and Training (SCERT), Government of Tamil Nadu'
  );
  const [customEditionYear, setCustomEditionYear] = useState<string>('2024 Revised Edition');
  const [customPageNumber, setCustomPageNumber] = useState<string>('');
  const [customExcerpt, setCustomExcerpt] = useState<string>('');
  const [customObjectionGrounds, setCustomObjectionGrounds] = useState<string>('');
  const [candidateRemarks, setCandidateRemarks] = useState<string>('');

  // Draft Output Language (can be toggled independently of UI)
  const [draftLanguage, setDraftLanguage] = useState<'ta' | 'en'>(isTamil ? 'ta' : 'en');
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    setDraftLanguage(isTamil ? 'ta' : 'en');
  }, [isTamil]);

  // Handle ESC close
  useEffect(() => {
    if (asPage || !isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [asPage, isOpen, onClose]);

  // Construct active template
  const activeTemplate: KeyChallengeTemplate = isCustomMode
    ? {
        id: 'custom-objection',
        examName: customExamName,
        examYear: customExamYear,
        questionNumber: customQuestionNumber,
        bookletSeries: bookletSeries,
        subject: customSubject,
        subjectTa: customSubject,
        questionTextEn: customQuestionText || 'Custom Question Text',
        questionTextTa: customQuestionText || 'தனிப்பயன் வினா வாசகம்',
        commissionTentativeKey: customCommissionKey,
        commissionKeyOptionText: customCommissionKeyText || 'Commission Tentative Answer',
        claimedCorrectKey: customClaimedKey,
        claimedKeyOptionText: customClaimedKeyText || 'Correct Authoritative Answer',
        primaryAuthoritativeSource: {
          bookTitle: customBookTitle,
          standardOrVolume: customStandard,
          publisher: customPublisher,
          editionYear: customEditionYear,
          chapterNumber: 1,
          chapterTitle: 'Relevant Chapter',
          pageNumber: customPageNumber || 'Page N/A',
          verbatimExcerptEn: customExcerpt || 'Government textbook extract',
          verbatimExcerptTa: customExcerpt || 'அரசு பாடநூல் வரிகள்',
        },
        objectionGroundsEn: customObjectionGrounds || 'Objection grounds based on primary textbook.',
        objectionGroundsTa: customObjectionGrounds || 'அரசு பாடநூல் ஆதாரத்தின்படி ஆட்சேபனை.',
      }
    : OFFICIAL_KEY_CHALLENGE_TEMPLATES.find((t) => t.id === selectedTemplateId) ||
      OFFICIAL_KEY_CHALLENGE_TEMPLATES[0];

  const payload: ObjectionLetterPayload = {
    candidateName,
    registerNumber,
    applicationNumber,
    template: {
      ...activeTemplate,
      bookletSeries: bookletSeries,
    },
    candidateRemarks: candidateRemarks.trim() ? candidateRemarks : undefined,
  };

  const generatedDraft = KeyChallengeService.generateObjectionLetter(
    payload,
    draftLanguage === 'ta'
  );

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(generatedDraft);
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate?.(40);
      }
      arcadeAudio.play('correct');
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handlePrintDraft = () => {
    arcadeAudio.play('click');
    window.print();
  };

  if (!isOpen && !asPage) return null;

  return (
    <div
      role={asPage ? 'region' : 'dialog'}
      aria-labelledby={titleId}
      aria-modal={asPage ? undefined : true}
      className={
        asPage
          ? 'w-full max-w-6xl mx-auto px-4 py-8 text-slate-100'
          : 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md overflow-y-auto'
      }
    >
      <div
        className={`w-full max-w-5xl bg-[#0E1424] border-[3px] border-black rounded-2xl shadow-[8px_8px_0px_#000] overflow-hidden flex flex-col my-auto ${
          asPage ? 'min-h-[85vh]' : 'max-h-[92vh]'
        }`}
      >
        {/* Top Government Title Bar */}
        <div className="bg-[#151C33] border-b-[3px] border-black px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-amber-500 border-2 border-black flex items-center justify-center text-black font-black shadow-[2px_2px_0px_#000] shrink-0">
              <Scale className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-black uppercase tracking-wider bg-amber-400 text-black px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000]">
                  TNPSC SEC. 18 / RULE 12 PROVENANCE
                </span>
                <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-500 text-black px-2 py-0.5 rounded border border-black shadow-[1px_1px_0px_#000]">
                  {isTamil ? 'அரசு பாடநூல் ஆதாரம்' : 'TNSCERT Citation Vault'}
                </span>
              </div>
              <h1
                id={titleId}
                className="text-base sm:text-xl font-black text-white truncate flex items-center gap-2 mt-0.5"
              >
                {isTamil
                  ? 'TNPSC விடைக்குறிப்பு ஆட்சேபனை மனு தயாரிப்பான்'
                  : 'TNPSC Answer Key Objection Drafter & Provenance Vault'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  onClose();
                }}
                className="codedex-btn codedex-btn-gold font-headline"
                style={{
                  padding: '6px 14px',
                  borderRadius: '10px',
                  border: '2px solid #000000',
                  boxShadow: '2.5px 2.5px 0px #000000',
                  fontSize: '11px',
                  fontWeight: 900,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  minHeight: '36px',
                }}
              >
                <span>←</span>
                <span>{isTamil ? 'முகப்புக்கு திரும்பு' : 'Back to Dashboard'}</span>
              </button>
            )}

            {!asPage && (
              <button
                onClick={() => {
                  arcadeAudio.play('pop');
                  onClose();
                }}
                style={{ minWidth: '44px', minHeight: '44px', width: '44px', height: '44px' }}
                className="rounded-xl bg-[#0B101E] border-2 border-black text-slate-300 hover:text-white hover:bg-rose-600 flex items-center justify-center transition-all shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 shrink-0"
                aria-label={isTamil ? 'மூடு' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Statutory Warning Notice */}
        <div className="bg-amber-950/40 border-b-2 border-amber-500/50 px-4 sm:px-6 py-2.5 flex items-start gap-2.5 text-xs text-amber-200">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {isTamil ? (
              <>
                <strong className="text-amber-300 font-bold">முக்கிய தேர்வாணைய விதி:</strong>{' '}
                TNPSC தற்காலிக விடைக்குறிப்பு மறுப்புகளுக்கு தனியார் பயிற்சி மைய புத்தகங்கள் ஏற்கப்படாது.
                தமிழ்நாடு அரசு பாடநூல் கழகத்தின் (TNSCERT) அதிகாரப்பூர்வ பாடநூலின் பதிப்பு ஆண்டு, வகுப்பு மற்றும் பக்க எண்
                ஆதாரங்களை மட்டுமே சமர்ப்பிக்க வேண்டும்.
              </>
            ) : (
              <>
                <strong className="text-amber-300 font-bold">Statutory TNPSC Rule:</strong> The
                Commission explicitly rejects objections citing private guidebooks or unverified
                websites. Representations MUST furnish authoritative State Government textbooks
                (TNSCERT / Government Gazette) specifying Edition Year, Class, Chapter & Exact Page
                Number.
              </>
            )}
          </p>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Section 1: Candidate Verification Credentials */}
          <div className="bg-[#151C33] border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000]">
            <h2 className="text-sm font-black text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              {isTamil ? '1. விண்ணப்பதாரர் தேர்வு விவரங்கள்' : '1. Candidate Exam Credentials'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {isTamil ? 'விண்ணப்பதாரர் பெயர்' : 'Candidate Name'}
                </label>
                <input
                  type="text"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  placeholder={isTamil ? 'எ.கா: சு. மாறன்' : 'e.g. S. Maran'}
                  className="w-full bg-[#0B101E] border-2 border-black rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 min-h-[44px]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {isTamil ? 'பதிவு எண் (Register No)' : 'Register Number'}
                </label>
                <input
                  type="text"
                  value={registerNumber}
                  onChange={(e) => setRegisterNumber(e.target.value)}
                  placeholder="2401089204"
                  className="w-full bg-[#0B101E] border-2 border-black rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 min-h-[44px]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {isTamil ? 'விண்ணப்ப எண் (App No)' : 'Application Number'}
                </label>
                <input
                  type="text"
                  value={applicationNumber}
                  onChange={(e) => setApplicationNumber(e.target.value)}
                  placeholder="TNPSC2026/09841"
                  className="w-full bg-[#0B101E] border-2 border-black rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 min-h-[44px]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {isTamil ? 'வினாத்தாள் வரிசை' : 'Booklet Series'}
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['A', 'B', 'C', 'D'] as const).map((series) => (
                    <button
                      key={series}
                      type="button"
                      onClick={() => {
                        arcadeAudio.play('pop');
                        setBookletSeries(series);
                      }}
                      style={{ minHeight: '44px', height: '44px' }}
                      className={`rounded-lg font-black text-sm border-2 border-black transition-all shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 flex items-center justify-center ${
                        bookletSeries === series
                          ? 'bg-amber-400 text-black'
                          : 'bg-[#0B101E] text-slate-300 hover:bg-[#1a233d]'
                      }`}
                    >
                      {series}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Choose Pre-compiled Dispute vs Custom */}
          <div className="space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-sm font-black text-amber-400 uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                {isTamil
                  ? '2. மறுப்புக்குரிய வினா & அரசு பாடநூல் சான்றாதாரங்கள்'
                  : '2. Select Disputed Question & Authoritative Textbook Provenance'}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    arcadeAudio.play('click');
                    setIsCustomMode(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-black border-2 border-black transition-all shadow-[2px_2px_0px_#000] min-h-[44px] ${
                    !isCustomMode
                      ? 'bg-indigo-600 text-white'
                      : 'bg-[#151C33] text-slate-300 hover:bg-[#1f284a]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 inline mr-1" />
                  {isTamil ? 'முன்-ஆவணப்படுத்தப்பட்ட வினாக்கள்' : 'Pre-compiled Templates'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    arcadeAudio.play('click');
                    setIsCustomMode(true);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-black border-2 border-black transition-all shadow-[2px_2px_0px_#000] min-h-[44px] ${
                    isCustomMode
                      ? 'bg-amber-500 text-black'
                      : 'bg-[#151C33] text-slate-300 hover:bg-[#1f284a]'
                  }`}
                >
                  <Edit3 className="w-3.5 h-3.5 inline mr-1" />
                  {isTamil ? 'தனிப்பயன் வினா உள்ளீடு' : 'Custom Objection Input'}
                </button>
              </div>
            </div>

            {/* Template Selector Cards */}
            {!isCustomMode ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {OFFICIAL_KEY_CHALLENGE_TEMPLATES.map((tpl) => {
                  const isSelected = selectedTemplateId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => {
                        arcadeAudio.play('pop');
                        setSelectedTemplateId(tpl.id);
                      }}
                      className={`text-left p-3.5 rounded-xl border-2 border-black transition-all shadow-[3px_3px_0px_#000] min-h-[44px] flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#1a2444] border-amber-400 ring-2 ring-amber-400/50'
                          : 'bg-[#151C33] hover:bg-[#1a223f]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1 mb-2">
                          <span className="text-[10px] font-black uppercase tracking-wider bg-indigo-500 text-white px-2 py-0.5 rounded border border-black">
                            {tpl.examName} ({tpl.examYear})
                          </span>
                          <span className="text-xs font-black text-amber-400">
                            Q.{tpl.questionNumber} ({tpl.bookletSeries})
                          </span>
                        </div>
                        <p className="text-xs font-bold text-white line-clamp-2 mb-2">
                          {isTamil ? tpl.questionTextTa : tpl.questionTextEn}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between text-[11px]">
                        <span className="text-rose-400 font-bold">
                          Key: [{tpl.commissionTentativeKey}]
                        </span>
                        <ArrowRight className="w-3 h-3 text-slate-400" />
                        <span className="text-emerald-400 font-bold">
                          Correct: [{tpl.claimedCorrectKey}]
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Custom Objection Form Fields */
              <div className="bg-[#151C33] border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000] space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {isTamil ? 'தேர்வுப் பெயர்' : 'Exam Name'}
                    </label>
                    <input
                      type="text"
                      value={customExamName}
                      onChange={(e) => setCustomExamName(e.target.value)}
                      className="w-full bg-[#0B101E] border-2 border-black rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400 min-h-[44px]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {isTamil ? 'வினா எண்' : 'Question Number'}
                    </label>
                    <input
                      type="number"
                      value={customQuestionNumber}
                      onChange={(e) => setCustomQuestionNumber(parseInt(e.target.value) || 1)}
                      className="w-full bg-[#0B101E] border-2 border-black rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400 min-h-[44px]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {isTamil ? 'பாடப் பிரிவு' : 'Subject'}
                    </label>
                    <input
                      type="text"
                      value={customSubject}
                      onChange={(e) => setCustomSubject(e.target.value)}
                      className="w-full bg-[#0B101E] border-2 border-black rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400 min-h-[44px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    {isTamil ? 'வினா வாசகம்' : 'Question Text'}
                  </label>
                  <textarea
                    rows={2}
                    value={customQuestionText}
                    onChange={(e) => setCustomQuestionText(e.target.value)}
                    placeholder={
                      isTamil
                        ? 'வினாத்தாளில் உள்ளவாறான முழு வினா வாசகம்...'
                        : 'Full question text as printed in booklet...'
                    }
                    className="w-full bg-[#0B101E] border-2 border-black rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-[#0B101E] p-3 rounded-lg border border-rose-500/40">
                    <label className="block text-xs font-bold text-rose-400 mb-1">
                      {isTamil
                        ? 'தேர்வாணைய தற்காலிக விடை (Tentative Key)'
                        : 'Commission Tentative Key'}
                    </label>
                    <div className="flex gap-2 mb-2">
                      {(['A', 'B', 'C', 'D'] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setCustomCommissionKey(opt)}
                          className={`flex-1 py-2 text-xs font-black rounded border border-black min-h-[44px] flex items-center justify-center ${
                            customCommissionKey === opt
                              ? 'bg-rose-500 text-white'
                              : 'bg-[#151C33] text-slate-300'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={customCommissionKeyText}
                      onChange={(e) => setCustomCommissionKeyText(e.target.value)}
                      placeholder={isTamil ? 'தேர்வாணைய விடை வாசகம்' : 'Option text from key'}
                      className="w-full bg-[#151C33] border border-black rounded px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>

                  <div className="bg-[#0B101E] p-3 rounded-lg border border-emerald-500/40">
                    <label className="block text-xs font-bold text-emerald-400 mb-1">
                      {isTamil
                        ? 'விண்ணப்பதாரர் கோரும் சரியான விடை (Claimed Key)'
                        : 'Claimed Correct Key'}
                    </label>
                    <div className="flex gap-2 mb-2">
                      {(['A', 'B', 'C', 'D'] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setCustomClaimedKey(opt)}
                          className={`flex-1 py-2 text-xs font-black rounded border border-black min-h-[44px] flex items-center justify-center ${
                            customClaimedKey === opt
                              ? 'bg-emerald-500 text-black'
                              : 'bg-[#151C33] text-slate-300'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={customClaimedKeyText}
                      onChange={(e) => setCustomClaimedKeyText(e.target.value)}
                      placeholder={isTamil ? 'சரியான விடை வாசகம்' : 'Correct option text'}
                      className="w-full bg-[#151C33] border border-black rounded px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {isTamil ? 'அரசு பாடநூல் பெயர்' : 'Textbook Title'}
                    </label>
                    <input
                      type="text"
                      value={customBookTitle}
                      onChange={(e) => setCustomBookTitle(e.target.value)}
                      placeholder="TNSCERT Class 10 Social Science"
                      className="w-full bg-[#0B101E] border border-black rounded px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {isTamil ? 'பதிப்பு ஆண்டு' : 'Edition Year'}
                    </label>
                    <input
                      type="text"
                      value={customEditionYear}
                      onChange={(e) => setCustomEditionYear(e.target.value)}
                      placeholder="2023-2024 Revised"
                      className="w-full bg-[#0B101E] border border-black rounded px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {isTamil ? 'பக்க எண்' : 'Page Number'}
                    </label>
                    <input
                      type="text"
                      value={customPageNumber}
                      onChange={(e) => setCustomPageNumber(e.target.value)}
                      placeholder="Page 172"
                      className="w-full bg-[#0B101E] border border-black rounded px-3 py-2 text-sm text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    {isTamil ? 'பாடநூலில் உள்ளவாறான வரிகள்' : 'Verbatim Textbook Excerpt'}
                  </label>
                  <textarea
                    rows={2}
                    value={customExcerpt}
                    onChange={(e) => setCustomExcerpt(e.target.value)}
                    placeholder={
                      isTamil
                        ? 'பாடநூல் பக்கத்தில் அச்சிடப்பட்டுள்ள அசல் வாசகம்...'
                        : 'Exact quote from the TNSCERT textbook...'
                    }
                    className="w-full bg-[#0B101E] border border-black rounded px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Provenance Card Preview */}
          <div className="bg-[#151C33] border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000]">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Check className="w-4 h-4" />
                {isTamil ? 'ஆதார ஆவண விவரங்கள்' : 'Primary Authoritative Proof Document'}
              </span>
              <span className="text-xs font-mono text-slate-400">
                {activeTemplate.primaryAuthoritativeSource.editionYear}
              </span>
            </div>

            <div className="bg-[#0B101E] border border-black rounded-lg p-3.5 space-y-2">
              <div className="text-sm font-black text-amber-300">
                📖 {activeTemplate.primaryAuthoritativeSource.bookTitle} (
                {activeTemplate.primaryAuthoritativeSource.standardOrVolume})
              </div>
              <div className="text-xs text-slate-300">
                <strong>{isTamil ? 'வெளியீடு:' : 'Publisher:'}</strong>{' '}
                {activeTemplate.primaryAuthoritativeSource.publisher}
              </div>
              <div className="text-xs text-slate-300">
                <strong>{isTamil ? 'அத்தியாயம் & பக்கம்:' : 'Chapter & Page:'}</strong> Chapter{' '}
                {activeTemplate.primaryAuthoritativeSource.chapterNumber}:{' '}
                {activeTemplate.primaryAuthoritativeSource.chapterTitle} |{' '}
                <span className="text-amber-400 font-bold">
                  {activeTemplate.primaryAuthoritativeSource.pageNumber}
                </span>
              </div>
              <div className="p-3 bg-[#151C33] border-l-4 border-amber-400 rounded text-xs italic text-slate-200 leading-relaxed">
                "{isTamil
                  ? activeTemplate.primaryAuthoritativeSource.verbatimExcerptTa
                  : activeTemplate.primaryAuthoritativeSource.verbatimExcerptEn}"
              </div>
            </div>
          </div>

          {/* Section 3: Official Representation Draft Generator Output */}
          <div className="bg-[#151C33] border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000] space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="text-sm font-black text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  {isTamil
                    ? '3. அதிகாரப்பூர்வ மனு மாதிரி (Statutory Representation Draft)'
                    : '3. Official Statutory Representation Draft'}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isTamil
                    ? 'இம்மனுவை நகலெடுத்து TNPSC இணையதளத்தில் அல்லது தபால் மூலம் சமர்ப்பிக்கலாம்'
                    : 'Ready to submit directly on the TNPSC Online Grievance Portal or via registered post'}
                </p>
              </div>

              {/* Language Switch for the Draft Letter */}
              <div className="flex items-center gap-1.5 bg-[#0B101E] border border-black rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => {
                    arcadeAudio.play('pop');
                    setDraftLanguage('ta');
                  }}
                  className={`px-3.5 py-2 rounded text-xs font-black min-h-[44px] flex items-center justify-center ${
                    draftLanguage === 'ta'
                      ? 'bg-amber-400 text-black'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  தமிழ் மனு
                </button>
                <button
                  type="button"
                  onClick={() => {
                    arcadeAudio.play('pop');
                    setDraftLanguage('en');
                  }}
                  className={`px-3.5 py-2 rounded text-xs font-black min-h-[44px] flex items-center justify-center ${
                    draftLanguage === 'en'
                      ? 'bg-amber-400 text-black'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  English Draft
                </button>
              </div>
            </div>

            {/* Generated Letter Box */}
            <div className="relative">
              <pre className="w-full bg-[#0B101E] border-2 border-black rounded-xl p-4 text-xs font-mono text-slate-200 overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-72 select-all">
                {generatedDraft}
              </pre>

              {/* Action Floating Buttons */}
              <div className="mt-3 flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <button
                    id="btn-copy-objection-draft"
                    type="button"
                    onClick={handleCopyDraft}
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase tracking-wider rounded-lg border-2 border-black transition-all shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 flex items-center gap-2 min-h-[44px]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-black" />
                        {isTamil ? 'மனு நகலெடுக்கப்பட்டது!' : 'Draft Copied!'}
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        {isTamil ? 'முழு மனுவை நகலெடு' : 'Copy Representation Draft'}
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handlePrintDraft}
                    className="px-4 py-2 bg-[#0B101E] hover:bg-[#1f284a] text-slate-200 font-black text-xs uppercase tracking-wider rounded-lg border-2 border-black transition-all shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 flex items-center gap-2 min-h-[44px]"
                  >
                    <Printer className="w-4 h-4" />
                    {isTamil ? 'அச்சிடு / PDF சேமி' : 'Print / Save PDF'}
                  </button>
                </div>

                <a
                  href="https://www.tnpsc.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs uppercase tracking-wider rounded-lg border-2 border-black transition-all shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 flex items-center gap-1.5 min-h-[44px]"
                >
                  <ExternalLink className="w-4 h-4" />
                  {isTamil ? 'TNPSC இணையதளம் திற' : 'Open TNPSC Portal'}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="bg-[#151C33] border-t-[3px] border-black px-4 sm:px-6 py-3 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <Info className="w-4 h-4 text-amber-400" />
            {isTamil
              ? 'TNPSC தற்காலிக விடைக்குறிப்பு வெளியான 7 நாட்களுக்குள் மறுப்பு சமர்ப்பிக்கப்பட வேண்டும்'
              : 'Objections must be lodged within 7 days from the release of tentative answer keys'}
          </span>

          <button
            type="button"
            onClick={() => {
              arcadeAudio.play('pop');
              if (asPage) {
                setScreen('exam-details');
              } else {
                onClose();
              }
            }}
            className="px-4 py-2 bg-amber-400 text-black font-black uppercase tracking-wider rounded-lg border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 min-h-[44px]"
          >
            {isTamil ? 'முடிந்தது' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default KeyChallengeDrafterModal;
