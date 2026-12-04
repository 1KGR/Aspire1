import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { RealmId, REALM_CATALOG } from '../../services/realmAssetService';
import { RealmMediaBanner } from '../plan/RealmMediaBanner';
import { GoogleFlowStudioModal } from '../common/GoogleFlowStudioModal';
import { AITeachingService } from '../../services/aiTeachingService';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';
import { gamificationService } from '../../services/gamificationService';
import { LessonChunk } from '../../types';
import {
  ArrowLeft,
  Sparkles,
  Volume2,
  VolumeX,
  Shield,
  BookOpen,
  Award,
  Check,
  X,
  HelpCircle,
  Flame,
  ChevronRight,
  ChevronLeft,
  Film,
} from 'lucide-react';

interface CodedexQuestPlayerProps {
  onBackToMap?: () => void;
}

export const CodedexQuestPlayer: React.FC<CodedexQuestPlayerProps> = ({ onBackToMap }) => {
  const {
    uiLanguage,
    learningLanguage,
    setLearningLanguage,
    activeSubjectId,
    activeTopicId,
    setScreen,
    markTopicCompleted,
    addXp,
    openAiTeacher,
  } = useApp();

  const isTamilUI = uiLanguage === 'ta';
  const isTamilLearn = learningLanguage === 'ta';

  const [showFlowStudio, setShowFlowStudio] = useState(false);
  const [dynamicLesson, setDynamicLesson] = useState<LessonChunk | null>(null);
  const [loadingLesson, setLoadingLesson] = useState(false);

  // Fetch dynamic lesson if activeTopicId is set
  useEffect(() => {
    let mounted = true;
    if (activeTopicId) {
      setLoadingLesson(true);
      AITeachingService.fetchLesson(activeTopicId, 2, learningLanguage)
        .then((chunk) => {
          if (mounted && chunk) {
            setDynamicLesson(chunk);
          }
        })
        .catch(() => {})
        .finally(() => {
          if (mounted) setLoadingLesson(false);
        });
    }
    return () => {
      mounted = false;
    };
  }, [activeTopicId, learningLanguage]);

  // Determine current realm based on activeSubjectId or default to 'polity'
  const getRealmId = (): RealmId => {
    if (activeSubjectId?.includes('polity') || activeTopicId?.includes('polity') || activeTopicId?.includes('fundamental-rights')) {
      return 'polity';
    }
    if (activeSubjectId?.includes('history') || activeTopicId?.includes('sangam') || activeTopicId?.includes('tamil')) {
      return 'sangam';
    }
    if (activeSubjectId?.includes('aptitude') || activeTopicId?.includes('math')) {
      return 'aptitude';
    }
    if (activeSubjectId?.includes('geography')) {
      return 'geography';
    }
    return 'polity';
  };

  const realmId = getRealmId();
  const realmMeta = REALM_CATALOG[realmId] || REALM_CATALOG.polity;

  // Sound toggle state
  const [soundEnabled, setSoundEnabled] = useState(arcadeAudio.isSoundEnabled());

  // Interactive Question State
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [activeTab, setActiveTab] = useState<'lore' | 'challenge'>('lore');
  const [questCompleted, setQuestCompleted] = useState(false);

  // Dynamic or Fallback TNPSC Quest Data (Polity / Sangam / Aptitude / Geography)
  const questData = {
    questNumber: dynamicLesson?.step || 2,
    totalQuests: 7,
    titleEn: dynamicLesson?.titleEn || 'Article 32 & Constitutional Remedies (The Soul of the Constitution)',
    titleTa: dynamicLesson?.titleTa || 'சரத்து 32 & அரசியலமைப்புத் தீர்வுகள் (அரசியலமைப்பின் இதயம் மற்றும் ஆன்மா)',
    prologueEn: dynamicLesson?.contextEn
      ? `${dynamicLesson.contextEn} ${dynamicLesson.explanationEn || ''}`
      : 'Step into the Constituent Assembly, December 1948. Dr. B.R. Ambedkar rises to defend Fundamental Rights. Without a remedy to enforce them in the highest court, any bill of rights is mere paper. Article 32 gives citizens direct access to the Supreme Court for Writs.',
    prologueTa: dynamicLesson?.contextTa
      ? `${dynamicLesson.contextTa} ${dynamicLesson.explanationTa || ''}`
      : '1948 டிசம்பர் இந்திய அரசியலமைப்பு நிர்ணய அவைக்குள் நுழையுங்கள். டாக்டர் பி.ஆர். அம்பேத்கர் எழுந்து அடிப்படை உரிமைகளுக்காக வாதிடுகிறார்: "நீதிமன்றத்தின் மூலம் நிலைநாட்ட வழிவகை இல்லாத எந்த உரிமையும் வெறும் காகிதமே." சரத்து 32 பேராணைகள் மூலம் உச்ச நீதிமன்றத்தை நேரடியாக அணுகும் அதிகாரத்தை வழங்குகிறது.',
    corePointsEn: dynamicLesson?.importantFactsEn?.length
      ? dynamicLesson.importantFactsEn
      : [
          'Dr. B.R. Ambedkar called Article 32 the "Heart and Soul of the Constitution".',
          'The Supreme Court CANNOT refuse relief under Article 32 because it is itself a Fundamental Right (Part III).',
          'The High Courts under Article 226 have WIDER writ powers because they can issue writs for both Fundamental Rights and other legal rights.',
          'Five Writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, and Quo-Warranto.',
        ],
    corePointsTa: dynamicLesson?.importantFactsTa?.length
      ? dynamicLesson.importantFactsTa
      : [
          'டாக்டர் பி.ஆர். அம்பேத்கர் சரத்து 32-ஐ "அரசியலமைப்பின் இதயம் மற்றும் ஆன்மா" என வர்ணித்தார்.',
          'சரத்து 32-ன் கீழ் நிவாரணம் வழங்க உச்ச நீதிமன்றம் மறுக்க முடியாது; ஏனெனில் இதுவே ஒரு அடிப்படை உரிமையாகும் (பகுதி III).',
          'உயர் நீதிமன்றங்களுக்கு சரத்து 226-ன் கீழ் பரந்த அதிகார வரம்பு உண்டு; ஏனெனில் அடிப்படை உரிமைகள் மட்டுமின்றி பிற சட்ட உரிமைகளுக்கும் பேராணைகளை பிறப்பிக்கலாம்.',
          'ஐந்து பேராணைகள்: ஆட்கொணர்வு, செயலுறுத்தும், தடையுறுத்தும், ஆவணக் கேட்பு, மற்றும் தகுதிமுறை வினவும் பேராணை.',
        ],
    mnemonicEn: dynamicLesson?.memoryHookEn?.mnemonic
      ? `💡 Mnemonic: "${dynamicLesson.memoryHookEn.mnemonic}" — ${dynamicLesson.memoryHookEn.meaning}`
      : '💡 Mnemonic: "H-M-P-C-Q" = Heavy Men Protect Civil Queens (Habeas, Mandamus, Prohibition, Certiorari, Quo-Warranto).',
    mnemonicTa: dynamicLesson?.memoryHookTa?.mnemonic
      ? `💡 நினைவுக் குறிப்பு: "${dynamicLesson.memoryHookTa.mnemonic}" — ${dynamicLesson.memoryHookTa.meaning}`
      : '💡 நினைவுக் குறிப்பு: "ஆ-செ-த-ஆ-த" = ஆட்கொணர்வு, செயலுறுத்து, தடையுறுத்து, ஆவணக்கேட்பு, தகுதிமுறை வினவல்.',
    challengeQuestion: {
      questionEn:
        dynamicLesson?.quickCheck?.questionEn ||
        'Which writ can be issued against BOTH judicial/quasi-judicial authorities AND administrative authorities that affect rights of individuals?',
      questionTa:
        dynamicLesson?.quickCheck?.questionTa ||
        'நீதித்துறை/பகுதி-நீதித்துறை அதிகார அமைப்புகள் மற்றும் தனிநபர்களின் உரிமைகளைப் பாதிக்கும் நிர்வாக அதிகார அமைப்புகள் ஆகிய இரண்டுக்கும் எதிராக பிறப்பிக்கப்படும் பேராணை எது?',
      optionsEn: dynamicLesson?.quickCheck?.optionsEn || [
        'A. Mandamus (We Command)',
        'B. Certiorari (To be Certified)',
        'C. Quo-Warranto (By What Authority)',
        'D. Prohibition (To Forbid)',
      ],
      optionsTa: dynamicLesson?.quickCheck?.optionsTa || [
        'A. செயலுறுத்தும் பேராணை (Mandamus)',
        'B. ஆவணக் கேட்புப் பேராணை (Certiorari)',
        'C. தகுதிமுறை வினவும் பேராணை (Quo-Warranto)',
        'D. தடையுறுத்துப் பேராணை (Prohibition)',
      ],
      correctIndex: dynamicLesson?.quickCheck ? dynamicLesson.quickCheck.correctIndex : 1,
      explanationEn:
        dynamicLesson?.quickCheck?.explanationEn ||
        'In 1991, the Supreme Court ruled that Certiorari can be issued against administrative authorities affecting rights, whereas Prohibition is strictly preventive against judicial/quasi-judicial bodies.',
      explanationTa:
        dynamicLesson?.quickCheck?.explanationTa ||
        '1991-ல் உச்ச நீதிமன்றம் அளித்த தீர்ப்பின்படி, தனிநபர்களின் உரிமைகளைப் பாதிக்கும் நிர்வாக அமைப்புகளுக்கும் எதிராக ஆவணக் கேட்புப் பேராணை (Certiorari) பிறப்பிக்கப்படலாம்.',
      examTag: dynamicLesson?.examConnection?.examName
        ? `${dynamicLesson.examConnection.examName} ${dynamicLesson.examConnection.year || ''}`
        : 'TNPSC Group 1 / Combined 2022 Verified PYQ',
    },
  };

  const handleSelectOption = (index: number) => {
    if (hasAnswered) return;
    setSelectedOption(index);
    setHasAnswered(true);

    const isRight = index === questData.challengeQuestion.correctIndex;
    setIsCorrect(isRight);

    if (isRight) {
      arcadeAudio.play('correct');
      arcadeAudio.haptic('success');
      gamificationService.addXp(50, 'Quest Milestone Conquered');
      addXp(50);
    } else {
      arcadeAudio.play('incorrect');
      arcadeAudio.haptic('light');
    }
  };

  const handleCompleteQuest = (e: React.MouseEvent) => {
    arcadeAudio.play('levelUp');
    triggerNeonBurst({ x: e.clientX, y: e.clientY, count: 32 });
    setQuestCompleted(true);
    markTopicCompleted(activeTopicId || 'fundamental-rights');

    setTimeout(() => {
      if (onBackToMap) {
        onBackToMap();
      } else {
        setScreen('today');
      }
    }, 1800);
  };

  const handleBack = () => {
    arcadeAudio.play('pop');
    if (onBackToMap) {
      onBackToMap();
    } else {
      setScreen('today');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary,#F8F6F0)] text-[var(--text-primary,#000000)] flex flex-col justify-between pb-12 transition-colors">
      {/* 1. TOP CODÉDEX RPG HUD HEADER */}
      <header
        className="sticky top-0 z-40 bg-[var(--bg-surface,#FFFFFF)] border-b-[3px] border-black px-4 py-3 shadow-[0_4px_0px_#000]"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          {/* Back to Overworld Button */}
          <button
            onClick={handleBack}
            className="codedex-btn bg-[var(--bg-surface,#FFFFFF)] text-black border-2 border-black shadow-[2px_2px_0px_#000] px-3 py-1.5 text-xs font-mono font-black"
            title="Return to Overworld Map"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">{isTamilUI ? 'வரைபடம்' : 'OVERWORLD MAP'}</span>
          </button>

          {/* Quest Progress Capsule */}
          <div className="flex items-center gap-2">
            <span
              className="codedex-pill"
              style={{
                background: realmMeta.accentColor,
                color: '#000000',
                border: '2px solid #000',
                boxShadow: '2px 2px 0px #000',
                fontSize: '11px',
                fontWeight: 900,
              }}
            >
              <span>{realmMeta.icon}</span>
              <span className="codedex-pixel text-[9px]">QUEST #{questData.questNumber}</span>
            </span>

            {/* Barber-Pole Quest Meter */}
            <div className="w-24 sm:w-36 h-3 bg-slate-200 dark:bg-black/60 rounded-full border-[1.5px] border-black overflow-hidden hidden sm:block">
              <div
                className="codedex-stripes h-full bg-gradient-to-r from-[#3BCA6D] to-[#8FDCE7]"
                style={{ width: `${(questData.questNumber / questData.totalQuests) * 100}%` }}
              />
            </div>
            <span className="text-[10px] font-mono font-bold text-slate-600 dark:text-slate-400 hidden sm:inline">
              {questData.questNumber}/{questData.totalQuests}
            </span>
          </div>

          {/* Right Controls: Language & Sound Toggle */}
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[var(--bg-surface,#FFFFFF)] p-1 rounded-xl border-2 border-black text-[11px] font-bold shadow-[2px_2px_0px_#000]">
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  setLearningLanguage('ta');
                }}
                className={`px-2 py-0.5 rounded-lg transition-all ${
                  isTamilLearn ? 'bg-[#FFD233] text-black font-black' : 'text-slate-500'
                }`}
              >
                தமிழ்
              </button>
              <button
                onClick={() => {
                  arcadeAudio.play('click');
                  setLearningLanguage('en');
                }}
                className={`px-2 py-0.5 rounded-lg transition-all ${
                  !isTamilLearn ? 'bg-[#FFD233] text-black font-black' : 'text-slate-500'
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => {
                arcadeAudio.play('pop');
                setShowFlowStudio(true);
              }}
              className="codedex-btn bg-[#FDA4AF] text-black border-2 border-black shadow-[2px_2px_0px_#000] px-2.5 py-1 text-[11px] font-bold"
              title="Open Google Flow Media Studio"
            >
              <Film size={14} />
              <span className="hidden sm:inline">FLOW STUDIO</span>
            </button>

            <button
              onClick={() => {
                const next = arcadeAudio.toggleSound();
                setSoundEnabled(next);
              }}
              className="codedex-btn bg-[var(--bg-surface,#FFFFFF)] text-black border-2 border-black shadow-[2px_2px_0px_#000] w-9 h-9 min-h-[36px] min-w-[36px] p-0 flex items-center justify-center"
              title={soundEnabled ? 'Mute' : 'Unmute'}
              aria-label="Toggle Sound"
            >
              {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* 2. MAIN CODÉDEX SPLIT-PANE QUEST ARENA */}
      <main className="max-w-6xl mx-auto w-full px-4 pt-4 flex-1">
        {/* Mobile Tab Switcher */}
        <div className="flex md:hidden mb-4 gap-2">
          <button
            onClick={() => setActiveTab('lore')}
            className={`flex-1 codedex-btn ${activeTab === 'lore' ? 'bg-[#FFD233] text-black' : 'bg-white text-black'} border-2 border-black shadow-[2px_2px_0px_#000] py-2 text-xs font-bold`}
          >
            <span>📜</span>
            <span>{isTamilUI ? 'கதை & பாடம்' : 'LORE & BRIEFING'}</span>
          </button>
          <button
            onClick={() => setActiveTab('challenge')}
            className={`flex-1 codedex-btn ${activeTab === 'challenge' ? 'bg-[#8FDCE7] text-black' : 'bg-white text-black'} border-2 border-black shadow-[2px_2px_0px_#000] py-2 text-xs font-bold`}
          >
            <span>⚔️</span>
            <span>{isTamilUI ? 'பணித் தேர்வு' : 'GATE CHALLENGE'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* LEFT COLUMN: LORE BRIEFING, GOOGLE FLOW MEDIA & KNOWLEDGE GEMS */}
          <div
            className={`md:col-span-6 lg:col-span-7 flex flex-col gap-4 ${
              activeTab === 'lore' ? 'flex' : 'hidden md:flex'
            }`}
          >
            {/* Google Flow Media Banner (Video loop or Pixel Art) */}
            <RealmMediaBanner realmId={realmId} height={190} showOverlayText={false} />

            {/* Quest Header Card */}
            <div className="codedex-card p-5 bg-[var(--bg-surface,#FFFFFF)] border-[3px] border-black shadow-[5px_5px_0px_#000]">
              <div className="flex items-center gap-2 mb-2">
                <span className="codedex-pill bg-[#FFD233] text-black border-2 border-black shadow-[2px_2px_0px_#000]">
                  <span>👑</span>
                  <span>{realmMeta.badge}</span>
                </span>
                <span className="codedex-pill bg-[#8FDCE7] text-black border-2 border-black shadow-[2px_2px_0px_#000]">
                  <span>⭐</span>
                  <span>+50 XP BOUNTY</span>
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl font-black text-[var(--text-primary,#000000)] font-headline leading-tight mb-3">
                {isTamilLearn ? questData.titleTa : questData.titleEn}
              </h1>

              {/* Story Narrative / Historical Frame */}
              <div className="bg-[#F8FAFC] dark:bg-[#151C33] border-2 border-black rounded-2xl p-4 shadow-[3px_3px_0px_#000] mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">📜</span>
                  <span className="text-[11px] font-mono font-black uppercase text-[#0284C7] dark:text-[#8FDCE7] tracking-wider">
                    {isTamilUI ? 'வரலாற்றுப் பின்னணி (Prologue)' : 'HISTORICAL PROLOGUE'}
                  </span>
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-sans">
                  {isTamilLearn ? questData.prologueTa : questData.prologueEn}
                </p>
              </div>

              {/* Core Knowledge Gems */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 mb-1">
                  <Shield size={16} className="text-[#16A34A] dark:text-[#3BCA6D]" />
                  <span className="text-xs font-mono font-black uppercase text-[#16A34A] dark:text-[#3BCA6D] tracking-wider">
                    {isTamilUI ? 'பாடக் குறிப்புகள் (Knowledge Gems)' : 'KEY CONSTITUTIONAL GEMS'}
                  </span>
                </div>
                {(isTamilLearn ? questData.corePointsTa : questData.corePointsEn).map((pt, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 bg-[#F1F5F9] dark:bg-[#11172A] border-2 border-black rounded-xl p-3 shadow-[2px_2px_0px_#000]"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#3BCA6D] text-black font-black text-xs flex items-center justify-center shrink-0 mt-0.5 border border-black">
                      {i + 1}
                    </div>
                    <span className="text-xs sm:text-sm text-slate-800 dark:text-slate-300 leading-normal flex-1 font-medium">
                      {pt}
                    </span>
                  </div>
                ))}
              </div>

              {/* Mnemonic Pill Card */}
              <div className="mt-4 p-3 bg-[#FFFBEB] dark:bg-[#1D172E] border-2 border-black rounded-2xl shadow-[3px_3px_0px_#000]">
                <span className="text-xs font-mono font-black text-[#B45309] dark:text-[#FFC759] block">
                  {isTamilLearn ? questData.mnemonicTa : questData.mnemonicEn}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: THE GATEKEEPER CHALLENGE (INTERACTIVE MCQ DRILL) */}
          <div
            className={`md:col-span-6 lg:col-span-5 flex flex-col gap-4 ${
              activeTab === 'challenge' ? 'flex' : 'hidden md:flex'
            }`}
          >
            <div className="codedex-card-raised p-5 bg-[var(--bg-surface,#FFFFFF)] border-[3px] border-black shadow-[6px_6px_0px_#000]">
              {/* Mission Header */}
              <div className="flex items-center justify-between pb-3 border-b-2 border-black mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">⚔️</span>
                  <div>
                    <span className="text-[10px] font-mono font-black uppercase tracking-wider text-[#D97706] dark:text-[#FFC759] block">
                      {isTamilUI ? 'காவலர் சவால்' : 'GATEKEEPER CHALLENGE'}
                    </span>
                    <span className="text-xs font-black text-[var(--text-primary,#000000)]">
                      {isTamilUI ? 'அலகு 5 முந்தைய வினா' : 'AUTHENTIC TNPSC DRILL'}
                    </span>
                  </div>
                </div>
                <span className="codedex-pill bg-[#FFD233] text-black text-[10px] border-2 border-black shadow-[2px_2px_0px_#000]">
                  {questData.challengeQuestion.examTag}
                </span>
              </div>

              {/* Question Text */}
              <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary,#000000)] leading-relaxed mb-4">
                {isTamilLearn
                  ? questData.challengeQuestion.questionTa
                  : questData.challengeQuestion.questionEn}
              </h3>

              {/* Interactive Options (Tactile 3D Buttons) */}
              <div className="flex flex-col gap-3 mb-5">
                {(isTamilLearn
                  ? questData.challengeQuestion.optionsTa
                  : questData.challengeQuestion.optionsEn
                ).map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isRight = idx === questData.challengeQuestion.correctIndex;

                  let btnClass = 'codedex-btn bg-[var(--bg-surface,#FFFFFF)] text-[var(--text-primary,#000000)] border-2 border-black shadow-[3px_3px_0px_#000]';
                  if (hasAnswered) {
                    if (isRight) {
                      btnClass = 'codedex-btn bg-[#4ADE80] text-black border-2 border-black shadow-[3px_3px_0px_#000]';
                    } else if (isSelected) {
                      btnClass = 'codedex-btn bg-[#FF5757] text-white border-2 border-black shadow-[3px_3px_0px_#000]';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={hasAnswered}
                      className={`${btnClass} w-full py-3 px-4 text-left justify-start text-xs sm:text-sm leading-normal`}
                    >
                      <span className="font-mono font-black mr-2 text-[#FFC759]">
                        {['A', 'B', 'C', 'D'][idx]}.
                      </span>
                      <span className="flex-1">{opt.replace(/^[A-D]\.\s*/, '')}</span>
                      {hasAnswered && isRight && <Check size={18} className="text-black shrink-0" />}
                      {hasAnswered && isSelected && !isRight && (
                        <X size={18} className="text-white shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Answer Rationale & AI Teacher Link */}
              {hasAnswered && (
                <div
                  className={`p-4 rounded-2xl border-2 border-black shadow-[3px_3px_0px_#000] mb-4 ${
                    isCorrect ? 'bg-[#DCFCE7] dark:bg-[#0E241C] border-[#16A34A]' : 'bg-[#FEE2E2] dark:bg-[#2A1015] border-[#DC2626]'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-lg">{isCorrect ? '🎉' : '💡'}</span>
                    <span
                      className={`text-xs font-mono font-black uppercase ${
                        isCorrect ? 'text-[#16A34A] dark:text-[#3BCA6D]' : 'text-[#DC2626] dark:text-[#FF5757]'
                      }`}
                    >
                      {isCorrect
                        ? isTamilUI
                          ? 'சரியான விடை! (+50 XP)'
                          : 'CORRECT! (+50 XP CLAIMED)'
                        : isTamilUI
                        ? 'கற்றல் குறிப்பு (Review)'
                        : 'CONCEPT DRILL EXPLANATION'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-sans mb-3">
                    {isTamilLearn
                      ? questData.challengeQuestion.explanationTa
                      : questData.challengeQuestion.explanationEn}
                  </p>

                  <button
                    onClick={() => {
                      arcadeAudio.play('click');
                      if (openAiTeacher) {
                        openAiTeacher({
                          entryPoint: 'LESSON',
                          topicId: activeTopicId || 'polity_unit5_fr',
                          topicTitle: isTamilLearn ? questData.titleTa : questData.titleEn,
                          conceptId: 'Article 32 Certiorari',
                          conceptTitle: 'Certiorari vs Prohibition',
                          language: isTamilLearn ? 'ta' : 'en',
                        });
                      }
                    }}
                    className="codedex-btn codedex-btn-cyan w-full py-2 text-xs"
                  >
                    <span>✨</span>
                    <span>{isTamilUI ? 'AI ஆசிரியரிடம் மேலும் கேள்' : 'DIVE DEEPER WITH AI TEACHER'}</span>
                  </button>
                </div>
              )}

              {/* Quest Conquered Completion Action */}
              {hasAnswered && isCorrect && !questCompleted && (
                <button
                  onClick={handleCompleteQuest}
                  className="codedex-btn codedex-btn-gold w-full py-3.5 text-sm sm:text-base font-black shadow-[4px_4px_0px_#000]"
                >
                  <span>🏆</span>
                  <span>{isTamilUI ? 'பணியை நிறைவு செய்து XP பெறுக ➔' : 'CONQUER QUEST & CLAIM XP ➔'}</span>
                </button>
              )}

              {questCompleted && (
                <div className="p-4 bg-[#142A1E] border-2 border-[#3BCA6D] rounded-2xl text-center shadow-[3px_3px_0px_#000]">
                  <span className="text-2xl block mb-1">🎉</span>
                  <span className="font-headline font-black text-sm text-[#3BCA6D] block">
                    {isTamilUI ? 'பணி வெற்றிகரமாக முடிந்தது!' : 'QUEST CONQUERED!'}
                  </span>
                  <span className="text-xs text-slate-300">
                    {isTamilUI ? 'அடுத்த கட்டத்திற்கு நகர்கிறது...' : 'Returning to Overworld Map...'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Google Flow Media Studio Modal */}
      {showFlowStudio && (
        <GoogleFlowStudioModal
          initialRealmId={realmId}
          onClose={() => setShowFlowStudio(false)}
        />
      )}
    </div>
  );
};
