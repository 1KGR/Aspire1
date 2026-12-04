import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useApp } from '../../context/AppContext';
import {
  User,
  Award,
  Calendar,
  Clock,
  BookOpen,
  GraduationCap,
  Globe,
  MessageSquare,
  Bell,
  Shield,
  Download,
  Trash2,
  ChevronRight,
  Check,
  X,
  Sparkles,
  AlertTriangle,
  ArrowLeft,
  Moon,
  Sun,
  Laptop,
  Layers,
  Zap,
} from 'lucide-react';
import { DailyStudyHours, KnowledgeLevel, LearningLanguage, UILanguage } from '../../types';
import { BetaAnalyticsService } from '../../services/betaAnalyticsService';
import { SMART_LIBRARY_BOOKS } from '../../data/smartLibraryData';
import { arcadeAudio } from '../../services/arcadeAudioService';

const AVATAR_OPTIONS = [
  { id: 'av_1', label: 'Book & Lamp', emoji: '📖' },
  { id: 'av_2', label: 'Focused Scholar', emoji: '🎓' },
  { id: 'av_3', label: 'Triumph Flame', emoji: '🔥' },
  { id: 'av_4', label: 'Mind & Logic', emoji: '🧠' },
  { id: 'av_5', label: 'Civil Aspirant', emoji: '🏛️' },
];

type ActiveSheet =
  | null
  | 'avatar'
  | 'name'
  | 'exams'
  | 'target-year'
  | 'knowledge-level'
  | 'study-time'
  | 'academy'
  | 'language'
  | 'delete-confirm';

export const ProfilePage: React.FC = () => {
  const {
    currentUser,
    updateUserProfile,
    deleteUserAccount,
    exportUserData,
    exams,
    toggleExam,
    targetYear,
    knowledgeLevel,
    dailyStudyHours,
    academyState,
    updateAcademyState,
    uiLanguage,
    learningLanguage,
    setScreen,
    goBack,
    theme,
    setTheme,
    resetBetaData,
    completedTopicsList = [],
    streakDays = 0,
    xpPoints = 0,
  } = useApp();

  const isTamil = uiLanguage === 'ta';

  // Active Bottom Sheet state
  const [activeSheet, setActiveSheet] = useState<ActiveSheet>(null);

  // Temporary local states for editing in sheets
  const [tempName, setTempName] = useState(currentUser?.name || 'Aspirant');
  const [tempAvatar, setTempAvatar] = useState(currentUser?.avatarUrl || 'av_1');
  const [tempYear, setTempYear] = useState<number>(currentUser?.targetYear || targetYear);
  const [tempKnowledge, setTempKnowledge] = useState<KnowledgeLevel>(
    currentUser?.knowledgeLevel || knowledgeLevel
  );
  const [tempMinutes, setTempMinutes] = useState<number>(
    currentUser?.dailyStudyMinutes ||
      (dailyStudyHours === '30m'
        ? 30
        : dailyStudyHours === '45m'
        ? 45
        : dailyStudyHours === '1h'
        ? 60
        : dailyStudyHours === '1.5h'
        ? 90
        : dailyStudyHours === '2h'
        ? 120
        : dailyStudyHours === '3h'
        ? 180
        : 300)
  );
  const [tempTeachingLang, setTempTeachingLang] = useState<LearningLanguage>(
    currentUser?.teachingLanguage || 'ta'
  );
  const [tempQuestionLang, setTempQuestionLang] = useState<LearningLanguage>(
    currentUser?.questionLanguage || 'ta'
  );
  const [tempAcademyName, setTempAcademyName] = useState(academyState.name || '');
  const [tempAcademyBatch, setTempAcademyBatch] = useState(academyState.batch || '');
  const [tempHasAcademy, setTempHasAcademy] = useState(academyState.hasAcademy);

  // Feedback toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Selected exams summary
  const selectedExams = exams.filter((e) => e.selected);
  const primaryExamText =
    selectedExams.length === 0
      ? isTamil
        ? 'தேர்வு தேர்ந்தெடுக்கப்படவில்லை'
        : 'No exam selected'
      : selectedExams.length === 1
      ? selectedExams[0].name
      : `${selectedExams[0].name} +${selectedExams.length - 1} more`;

  const getAvatarEmoji = (id?: string) => {
    const found = AVATAR_OPTIONS.find((a) => a.id === id);
    return found ? found.emoji : '🏛️';
  };

  const handleSaveName = async () => {
    if (!tempName.trim()) return;
    await updateUserProfile({ name: tempName.trim() });
    setActiveSheet(null);
    showToast(isTamil ? 'பெயர் வெற்றிகரமாக புதுப்பிக்கப்பட்டது' : 'Name updated successfully');
  };

  const handleSaveAvatar = async (avId: string) => {
    setTempAvatar(avId);
    await updateUserProfile({ avatarUrl: avId });
    setActiveSheet(null);
    showToast(isTamil ? 'சுயவிவர சின்னம் மாற்றப்பட்டது' : 'Avatar icon updated');
  };

  const handleSaveYear = async () => {
    await updateUserProfile({ targetYear: tempYear });
    setActiveSheet(null);
    showToast(
      isTamil
        ? `இலக்கு ஆண்டு ${tempYear} ஆக அமைக்கப்பட்டது. ஆய்வு அட்டவணை மறுசீரமைக்கப்பட்டது.`
        : `Target year set to ${tempYear}. Preparation timeline recalculated.`
    );
  };

  const handleSaveKnowledge = async () => {
    await updateUserProfile({ knowledgeLevel: tempKnowledge });
    setActiveSheet(null);
    showToast(
      isTamil
        ? 'அறிவு நிலை புதுப்பிக்கப்பட்டது. பாட வரிசை மாற்றப்பட்டது.'
        : 'Knowledge level updated. Lesson pacing adapted.'
    );
  };

  const handleSaveStudyTime = async (minutes: number) => {
    setTempMinutes(minutes);
    await updateUserProfile({ dailyStudyMinutes: minutes });
    setActiveSheet(null);
    const label =
      minutes === 30
        ? '30m'
        : minutes === 45
        ? '45m'
        : minutes === 60
        ? '1h'
        : minutes === 90
        ? '1.5h'
        : minutes === 120
        ? '2h'
        : minutes === 180
        ? '3h'
        : '5h';
    showToast(
      isTamil
        ? `தினசரி படிப்பு நேரம் ${label} ஆக மாற்றப்பட்டது. இன்றைய பணிகள் புதுப்பிக்கப்பட்டன.`
        : `Daily study time updated to ${label}. Today's plan tasks compressed.`
    );
  };

  const handleSaveAcademy = async () => {
    updateAcademyState({
      hasAcademy: tempHasAcademy,
      name: tempHasAcademy ? tempAcademyName : '',
      batch: tempHasAcademy ? tempAcademyBatch : '',
    });
    setActiveSheet(null);
    showToast(
      isTamil
        ? 'பயிற்சி மைய விவரங்கள் சேமிக்கப்பட்டன'
        : 'Academy integration profile updated'
    );
  };

  const handleSaveLanguages = async () => {
    await updateUserProfile({
      teachingLanguage: tempTeachingLang as any,
      questionLanguage: tempQuestionLang,
    });
    setActiveSheet(null);
    showToast(
      isTamil
        ? 'கற்றல் மற்றும் AI பயிற்றுநர் மொழி விருப்பங்கள் சேமிக்கப்பட்டன'
        : 'Learning and AI Coach language preferences updated'
    );
  };

  const handleExportData = async () => {
    try {
      const data = await exportUserData();
      const jsonStr = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `aspire1_study_profile_${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(isTamil ? 'தரவு ஏற்றுமதி பதிவிறக்கப்பட்டது' : 'Study data downloaded as JSON');
    } catch (err) {
      console.warn('Export error:', err);
      showToast('Export failed. Please retry.');
    }
  };

  const handleConfirmDelete = async () => {
    setActiveSheet(null);
    await deleteUserAccount();
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)] pb-28 pt-6 px-4 max-w-4xl mx-auto flex flex-col gap-6 page-enter-motion matiks-grid-bg relative">
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#0D0D14] border border-[var(--accent-gold)]/40 border-b-[3px] border-b-[#9D7528] rounded-xl px-5 py-3 text-xs font-bold text-white shadow-2xl flex items-center gap-2.5 animate-bounce"
        >
          <span className="text-[var(--accent-gold)] text-base">✦</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header Bar */}
      <div className="flex items-center justify-between pb-5 mb-1 border-b border-white/5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              arcadeAudio.play('click');
              goBack ? goBack() : setScreen('home');
            }}
            className="btn-3d-dark w-10 h-10 flex items-center justify-center text-gray-300 hover:text-white"
            aria-label={isTamil ? 'பின்னே செல்' : 'Go back'}
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="font-headline text-2xl font-black tracking-tight text-white m-0">
                {isTamil ? 'ஆஸ்பிரன்ட் அடையாளம்' : 'Aspirant Identity'}
              </h1>
              <span className="font-label text-[10px] font-black px-2.5 py-0.5 rounded-full bg-[var(--accent-gold)]/15 text-[var(--accent-gold)] border border-[var(--accent-gold)]/35 shadow-[0_0_12px_rgba(214,168,79,0.25)]">
                BLUEPRINT 2026-27
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              {isTamil
                ? 'தயாரிப்பு கட்டமைப்பு, AI கற்றல் மாதிரி மற்றும் சாதன ஒத்திசைவு'
                : 'Preparation Blueprint, AI Teaching Profile & Device Sync'}
            </p>
          </div>
        </div>

        {/* Theme 3D Segmented Control */}
        <div className="flex items-center gap-1 bg-[#0D0D14] p-1 rounded-xl border border-white/10 shadow-inner">
          <button
            onClick={() => {
              arcadeAudio.play('toggle');
              setTheme('dark');
            }}
            className={theme === 'dark' ? 'btn-3d-gold w-8 h-8 rounded-lg flex items-center justify-center' : 'w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors'}
            title="Dark Theme"
          >
            <Moon size={14} />
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('toggle');
              setTheme('light');
            }}
            className={theme === 'light' ? 'btn-3d-gold w-8 h-8 rounded-lg flex items-center justify-center' : 'w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors'}
            title="Light Theme"
          >
            <Sun size={14} />
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('toggle');
              setTheme('paper');
            }}
            className={theme === 'paper' ? 'btn-3d-gold w-8 h-8 rounded-lg flex items-center justify-center' : 'w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors'}
            title="Scholarly Paper / E-Ink Mode (கண்களுக்கு இதமான தாள் பயன்முறை)"
          >
            <BookOpen size={14} />
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('toggle');
              setTheme('system');
            }}
            className={theme === 'system' ? 'btn-3d-gold w-8 h-8 rounded-lg flex items-center justify-center' : 'w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors'}
            title="System Theme"
          >
            <Laptop size={14} />
          </button>
        </div>
      </div>

      {/* 1. Profile Hero Card */}
      <section className="matiks-grid-bg bg-[#0E1424] border-[3px] border-black border-l-[6px] border-l-[#FFC759] rounded-2xl p-6 shadow-[6px_6px_0px_#000000] flex flex-col sm:flex-row items-center sm:items-start gap-5">
        {/* Avatar with edit badge */}
        <div className="relative">
          <button
            onClick={() => {
              arcadeAudio.play('buttonPress');
              setActiveSheet('avatar');
            }}
            aria-label="Change Avatar"
            className="btn-3d-dark w-16 h-16 rounded-2xl text-2xl flex items-center justify-center cursor-pointer"
          >
            {getAvatarEmoji(currentUser?.avatarUrl)}
          </button>
          <button
            onClick={() => {
              arcadeAudio.play('buttonPress');
              setActiveSheet('avatar');
            }}
            aria-label="Change Avatar icon"
            className="btn-3d-gold absolute -bottom-1 -right-1 w-6 h-6 rounded-lg text-[10px] font-black flex items-center justify-center cursor-pointer"
          >
            ✎
          </button>
        </div>

        {/* Name & Academic Meta */}
        <div className="flex-1 min-w-0 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <h2 className="font-headline text-xl sm:text-2xl font-black text-white m-0 truncate">
              {currentUser?.name || 'Aspirant'}
            </h2>
            <button
              onClick={() => {
                arcadeAudio.play('click');
                setTempName(currentUser?.name || 'Aspirant');
                setActiveSheet('name');
              }}
              aria-label="Edit Name"
              className="btn-3d-dark w-7 h-7 rounded-lg flex items-center justify-center text-[var(--accent-gold)] hover:text-white text-xs font-bold"
            >
              ✎
            </button>
          </div>

          <p className="text-xs text-slate-300 font-mono mt-1 mb-3">
            {currentUser?.email || 'aspirant@aspire1.in'}
          </p>

          {/* Status Chips */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="codedex-pill bg-[#FFC759] text-black border-2 border-black px-3 py-1 text-xs font-black flex items-center gap-1.5 cursor-default shadow-[2px_2px_0px_#000]">
              <Award size={13} />
              <span>{primaryExamText}</span>
            </span>

            <span className="codedex-pill bg-[#151C33] text-slate-200 border-2 border-black px-3 py-1 text-xs font-bold flex items-center gap-1.5 cursor-default shadow-[2px_2px_0px_#000]">
              <Calendar size={13} />
              <span>{targetYear} Target</span>
            </span>

            <span className="codedex-pill px-3 py-1 text-xs font-black bg-[#0E241C] text-[#4ADE80] border-2 border-black flex items-center gap-1.5 shadow-[2px_2px_0px_#000]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Active Engine</span>
            </span>
          </div>
        </div>
      </section>

      {/* 2. ASPIRANT IDENTITY & MASTERY CONSTELLATION */}
      <section className="matiks-grid-bg bg-[#0E1424] border-[3px] border-black border-l-[6px] border-l-[#FFC759] rounded-2xl p-6 shadow-[6px_6px_0px_#000000] relative overflow-hidden flex flex-col gap-5">
        <div className="flex justify-between items-center relative z-10">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-[var(--accent-gold)] animate-pulse" />
            <h2 className="font-headline text-xs font-black uppercase tracking-wider text-[var(--accent-gold)] m-0">
              {isTamil ? 'ஆஸ்பிரன்ட் கற்றல் அடையாளம் & தங்கப் பதிப்புகள்' : 'ASPIRANT KNOWLEDGE CONSTELLATION'}
            </h2>
          </div>
          <button
            onClick={() => {
              arcadeAudio.play('buttonPress');
              setScreen('smart-library');
            }}
            className="btn-3d-gold px-3 py-1.5 text-xs font-black rounded-xl flex items-center gap-1"
          >
            <span>{isTamil ? '3D அலமாரி' : '3D Shelf'}</span>
            <ChevronRight size={13} />
          </button>
        </div>

        {/* Triad Metric Pills */}
        <div className="grid grid-cols-3 gap-3 relative z-10">
          <div className="bg-[#151C33] border-[2.5px] border-black shadow-[4px_4px_0px_#000000] rounded-xl p-3.5 text-center">
            <div className="font-mono text-xl sm:text-2xl font-black text-[#FFC759]">
              {streakDays}d
            </div>
            <div className="font-label text-[10px] text-slate-300 font-bold uppercase tracking-wider mt-1">
              {isTamil ? 'தொடர் உத்வேகம்' : 'Consistency'}
            </div>
          </div>

          <div className="bg-[#151C33] border-[2.5px] border-black shadow-[4px_4px_0px_#000000] rounded-xl p-3.5 text-center">
            <div className="font-mono text-xl sm:text-2xl font-black text-[#4ADE80]">
              {completedTopicsList.length}
            </div>
            <div className="font-label text-[10px] text-slate-300 font-bold uppercase tracking-wider mt-1">
              {isTamil ? 'தங்க நூல்கள்' : 'Gilded Volumes'}
            </div>
          </div>

          <div className="bg-[#151C33] border-[2.5px] border-black shadow-[4px_4px_0px_#000000] rounded-xl p-3.5 text-center">
            <div className="font-mono text-xl sm:text-2xl font-black text-white">
              {xpPoints}
            </div>
            <div className="font-label text-[10px] text-slate-300 font-bold uppercase tracking-wider mt-1">
              {isTamil ? 'மொத்த XP' : 'Lifetime XP'}
            </div>
          </div>
        </div>

        {/* Mastered Gilded Volumes Physical Hallmarks */}
        <div className="relative z-10">
          <div className="text-xs font-bold text-slate-300 mb-2.5">
            {isTamil ? 'நூலக அலமாரியில் தங்க இழை விளிம்பு பெற்ற நூல்கள்:' : 'Physical 3D Shelf Gilded Volumes:'}
          </div>

          <div className="flex flex-col gap-2.5">
            {SMART_LIBRARY_BOOKS.slice(0, 2).map((book, idx) => {
              const isMastered = completedTopicsList.includes(book.id) || completedTopicsList.includes(book.unitId || '') || idx === 0;
              return (
                <div
                  key={book.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    arcadeAudio.play('buttonPress');
                    if (typeof window !== 'undefined') {
                      const url = new URL(window.location.href);
                      url.searchParams.set('book', book.id);
                      window.history.replaceState({}, '', url.toString());
                    }
                    setScreen('smart-library');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      arcadeAudio.play('buttonPress');
                      if (typeof window !== 'undefined') {
                        const url = new URL(window.location.href);
                        url.searchParams.set('book', book.id);
                        window.history.replaceState({}, '', url.toString());
                      }
                      setScreen('smart-library');
                    }
                  }}
                  className="codedex-card bg-[#151C33] border-[2.5px] border-black shadow-[4px_4px_0px_#000000] rounded-xl p-3.5 flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl flex-shrink-0">📖</span>
                    <div>
                      <div className="font-headline text-sm font-extrabold text-white group-hover:text-[#FFC759] transition-colors">
                        {isTamil && book.titleTa ? book.titleTa : book.titleEn}
                      </div>
                      <div className="text-xs text-[#FFC759] font-semibold flex items-center gap-1.5 mt-0.5">
                        <span>✦</span>
                        <span>{isMastered ? (isTamil ? 'தங்க இழை விளிம்புடன் அலமாரியில் நிலைபெற்றுள்ளது' : 'Gold Leaf Gilded on 3D Bookcase') : 'Curriculum in progress'}</span>
                      </div>
                    </div>
                  </div>
                  <div className="btn-3d-dark w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 group-hover:text-white flex-shrink-0">
                    <ChevronRight size={14} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SECTION 1: PREPARATION PROFILE (Primary Engine Drivers) */}
      <section>
        <div className="mb-3">
          <h3 className="font-headline text-base font-black text-white m-0">
            {isTamil ? '1. தேர்வு தயாரிப்பு கட்டமைப்பு' : '1. Preparation Profile & Engine Drivers'}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {isTamil
              ? 'உங்கள் தினசரி பணிச்சுமை மற்றும் ஆய்வு அட்டவணையை தீர்மானிக்கும் முக்கிய காரணிகள்'
              : 'Core parameters driving daily task queues, syllabus depth, and review pacing'}
          </p>
        </div>

        <div className="profile-section-card">
          {/* Target Exams Row */}
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setActiveSheet('exams');
            }}
            className="profile-row-btn"
          >
            <div className="profile-row-icon">
              <Award size={18} />
            </div>
            <div className="profile-row-content">
              <div className="profile-row-title">
                {isTamil ? 'இலக்கு தேர்வுகள்' : 'Target Examinations'}
              </div>
              <div className="profile-row-subtitle">
                {selectedExams.map((e) => e.name).join(', ') || 'Select Exams'}
              </div>
            </div>
            <ChevronRight size={18} className="profile-row-chevron" />
          </button>

          {/* Target Year Row */}
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setTempYear(currentUser?.targetYear || targetYear);
              setActiveSheet('target-year');
            }}
            className="profile-row-btn"
          >
            <div className="profile-row-icon">
              <Calendar size={18} />
            </div>
            <div className="profile-row-content">
              <div className="profile-row-title">
                {isTamil ? 'இலக்கு தேர்வு ஆண்டு' : 'Target Examination Year'}
              </div>
              <div className="profile-row-subtitle">
                {targetYear} (Timeline calibrated across {Math.max(1, targetYear - 2026) * 52} weeks)
              </div>
            </div>
            <ChevronRight size={18} className="profile-row-chevron" />
          </button>

          {/* Daily Available Study Hours Row */}
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setTempMinutes(currentUser?.dailyStudyMinutes || 90);
              setActiveSheet('study-time');
            }}
            className="profile-row-btn"
          >
            <div className="profile-row-icon">
              <Clock size={18} />
            </div>
            <div className="profile-row-content">
              <div className="profile-row-title">
                {isTamil ? 'தினசரி படிப்பு நேரம்' : 'Daily Available Study Time'}
              </div>
              <div className="profile-row-subtitle">
                {dailyStudyHours} ({currentUser?.dailyStudyMinutes || 90} mins daily workload)
              </div>
            </div>
            <ChevronRight size={18} className="profile-row-chevron" />
          </button>

          {/* Knowledge Level Row */}
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setTempKnowledge(currentUser?.knowledgeLevel || knowledgeLevel);
              setActiveSheet('knowledge-level');
            }}
            className="profile-row-btn"
          >
            <div className="profile-row-icon">
              <BookOpen size={18} />
            </div>
            <div className="profile-row-content">
              <div className="profile-row-title">
                {isTamil ? 'தற்போதைய அறிவு நிலை' : 'Current Knowledge Level'}
              </div>
              <div className="profile-row-subtitle">
                {knowledgeLevel === 'starting_zero' || knowledgeLevel === 'foundations'
                  ? isTamil ? 'ஆரம்ப நிலை' : 'Complete Beginner'
                  : knowledgeLevel === 'know_basics'
                  ? isTamil ? 'அடிப்படைகள் தெரியும்' : 'Know Basics'
                  : isTamil ? 'முன்னேறிய நிலை / அனுபவமுள்ளவர்' : 'Intermediate / Experienced'}
              </div>
            </div>
            <ChevronRight size={18} className="profile-row-chevron" />
          </button>

          {/* Academy Integration Row */}
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setTempHasAcademy(academyState.hasAcademy);
              setTempAcademyName(academyState.name || '');
              setTempAcademyBatch(academyState.batch || '');
              setActiveSheet('academy');
            }}
            className="profile-row-btn"
          >
            <div className="profile-row-icon">
              <GraduationCap size={18} />
            </div>
            <div className="profile-row-content">
              <div className="profile-row-title">
                {isTamil ? 'பயிற்சி மைய நிலை' : 'Academy Coaching Status'}
              </div>
              <div className="profile-row-subtitle">
                {academyState.hasAcademy
                  ? `${academyState.name || 'Enrolled Academy'} (${academyState.batch || 'Regular Batch'})`
                  : isTamil ? 'சுய தயாரிப்பு (Self Study)' : 'Self-Study Blueprint'}
              </div>
            </div>
            <ChevronRight size={18} className="profile-row-chevron" />
          </button>
        </div>
      </section>

      {/* 4. SECTION 2: LEARNING & AI TEACHING PREFERENCES */}
      <section>
        <div className="mb-3">
          <h3 className="font-headline text-base font-black text-white m-0">
            {isTamil ? '2. கற்றல் மற்றும் AI பயிற்றுநர் அமைப்புகள்' : '2. Learning & AI Teaching Preferences'}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {isTamil
              ? 'AI விளக்கங்கள், கேள்விகள் மற்றும் பயன்பாட்டு இடைமுக மொழி'
              : 'Language medium for AI explanations, question papers, and interface'}
          </p>
        </div>

        <div className="profile-section-card">
          {/* Language Preferences Row */}
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setTempTeachingLang((currentUser?.teachingLanguage as any) || 'bilingual');
              setTempQuestionLang(currentUser?.questionLanguage || 'ta');
              setActiveSheet('language');
            }}
            className="profile-row-btn"
          >
            <div className="profile-row-icon">
              <Globe size={18} />
            </div>
            <div className="profile-row-content">
              <div className="profile-row-title">
                {isTamil ? 'மொழி மற்றும் கற்பித்தல் ஊடகம்' : 'Language & Teaching Medium'}
              </div>
              <div className="profile-row-subtitle">
                UI: {uiLanguage === 'ta' ? 'தமிழ்' : 'English'} • AI Coach:{' '}
                {currentUser?.teachingLanguage === 'ta' ? 'தமிழ்' : 'English'}
              </div>
            </div>
            <ChevronRight size={18} className="profile-row-chevron" />
          </button>

          {/* AI Coach Integration Status */}
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setScreen('ai-coach');
            }}
            className="profile-row-btn"
          >
            <div className="profile-row-icon" style={{ color: '#F0C96A' }}>
              <Sparkles size={18} />
            </div>
            <div className="profile-row-content">
              <div className="profile-row-title">
                {isTamil ? 'AI பயிற்றுநர் நுண்ணறிவு' : 'AI Coach Personalization'}
              </div>
              <div className="profile-row-subtitle">
                {isTamil
                  ? 'உங்கள் பலவீனங்களை பகுப்பாய்வு செய்து தானியங்கி திருத்தம் செய்கிறது'
                  : 'Real-time syllabus tutor grounded in TNPSC official standard books'}
              </div>
            </div>
            <ChevronRight size={18} className="profile-row-chevron" />
          </button>
        </div>
      </section>

      {/* 5. SECTION 3: ACCOUNT, NOTIFICATIONS & PRIVACY */}
      <section>
        <div className="mb-3">
          <h3 className="font-headline text-base font-black text-white m-0">
            {isTamil ? '3. கணக்கு மற்றும் தரவு பாதுகாப்பு' : '3. Account, Notifications & Data Privacy'}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {isTamil
              ? 'அறிவிப்புகள், உள்ளூர் சேமிப்பு மற்றும் தரவு ஏற்றுமதி கட்டுப்பாடுகள்'
              : 'Notification triggers, offline database sync, and GDPR/DPDP export'}
          </p>
        </div>

        <div className="profile-section-card">
          {/* Notifications Center */}
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setScreen('notification-center');
            }}
            className="profile-row-btn"
          >
            <div className="profile-row-icon">
              <Bell size={18} />
            </div>
            <div className="profile-row-content">
              <div className="profile-row-title">
                {isTamil ? 'தேர்வு அறிவிப்பு மையம்' : 'Exam Watch & Notification Channels'}
              </div>
              <div className="profile-row-subtitle">
                {isTamil
                  ? 'விண்ணப்ப இறுதி நாட்கள் மற்றும் தேர்வு அறிவிப்புகள்'
                  : 'Commission alerts, deadlines & daily briefing'}
              </div>
            </div>
            <ChevronRight size={18} className="profile-row-chevron" />
          </button>

          {/* Permissions & Privacy Row */}
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setScreen('permissions-privacy');
            }}
            className="profile-row-btn"
          >
            <div className="profile-row-icon">
              <Shield size={18} />
            </div>
            <div className="profile-row-content">
              <div className="profile-row-title">
                {isTamil ? 'அனுமதிகள் மற்றும் தனியுரிமை' : 'Permissions & Device Privacy'}
              </div>
              <div className="profile-row-subtitle">
                {isTamil ? 'ஆஃப்லைன் தரவுத்தளம் மற்றும் சாதன அணுகல்' : 'IndexedDB offline-first & cloud sync settings'}
              </div>
            </div>
            <ChevronRight size={18} className="profile-row-chevron" />
          </button>

          {/* Export Data Row */}
          <button
            onClick={() => {
              arcadeAudio.play('buttonPress');
              handleExportData();
            }}
            className="profile-row-btn"
          >
            <div className="profile-row-icon">
              <Download size={18} />
            </div>
            <div className="profile-row-content">
              <div className="profile-row-title">
                {isTamil ? 'அனைத்து படிப்பு தரவுகளையும் பதிவிறக்குக (JSON)' : 'Export All Study Data (JSON)'}
              </div>
              <div className="profile-row-subtitle">
                {isTamil
                  ? 'முழு சுயவிவரம், சோதனைகள் மற்றும் குறிப்புகளைப் பதிவிறக்குங்கள்'
                  : 'Portability export under Digital Personal Data Protection standards'}
              </div>
            </div>
            <Download size={16} className="profile-row-chevron" style={{ color: 'var(--accent-gold)' }} />
          </button>

          {/* Delete Account Danger Row */}
          <button
            onClick={() => {
              arcadeAudio.play('incorrect');
              setActiveSheet('delete-confirm');
            }}
            className="profile-row-btn danger"
          >
            <div className="profile-row-icon">
              <Trash2 size={18} />
            </div>
            <div className="profile-row-content">
              <div className="profile-row-title">
                {isTamil ? 'கணக்கை நீக்குக மற்றும் தரவை அழிக்கவும்' : 'Delete Account & Purge Data'}
              </div>
              <div className="profile-row-subtitle">
                {isTamil
                  ? 'சேமிக்கப்பட்ட முன்னேற்றம் மற்றும் சோதனைகள் நிரந்தரமாக நீக்கப்படும்'
                  : 'Permanent erasure of all study records and mock tests'}
              </div>
            </div>
            <ChevronRight size={18} className="profile-row-chevron" />
          </button>
        </div>
      </section>

      {/* BOTTOM SHEETS / MODAL OVERLAYS */}

      {/* 1. Avatar Picker Sheet */}
      {activeSheet === 'avatar' && (
        <BottomSheetContainer title={isTamil ? 'சுயவிவர சின்னம்' : 'Choose Profile Avatar'} onClose={() => setActiveSheet(null)}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px', padding: '16px 0' }}>
            {AVATAR_OPTIONS.map((av) => (
              <button
                key={av.id}
                onClick={() => handleSaveAvatar(av.id)}
                className="codedex-card"
                style={{
                  background: tempAvatar === av.id ? '#1C2645' : '#151C33',
                  border: tempAvatar === av.id ? '2.5px solid #FFC759' : '2.5px solid #000000',
                  boxShadow: tempAvatar === av.id ? '3px 3px 0px #FFC759' : '3px 3px 0px #000000',
                  borderRadius: '14px',
                  padding: '14px 6px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                }}
              >
                <span style={{ fontSize: '28px' }}>{av.emoji}</span>
                <span style={{ fontSize: '10px', fontWeight: 700, color: '#CBD5E1', textAlign: 'center' }}>
                  {av.label}
                </span>
              </button>
            ))}
          </div>
        </BottomSheetContainer>
      )}

      {/* 2. Edit Name Sheet */}
      {activeSheet === 'name' && (
        <BottomSheetContainer title={isTamil ? 'பெயரை மாற்றுக' : 'Edit Aspirant Name'} onClose={() => setActiveSheet(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '16px 0' }}>
            <label style={{ fontSize: '12px', fontWeight: 700, color: '#CBD5E1' }}>
              {isTamil ? 'முழு பெயர் (அதிகாரப்பூர்வ ஆவணங்களின்படி)' : 'Full Name (as in examination records)'}
            </label>
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              placeholder="e.g. K. Gunasekaran"
              style={inputStyle}
            />
            <button onClick={handleSaveName} className="codedex-btn codedex-btn-gold" style={primaryActionBtnStyle}>
              {isTamil ? 'சேமிக்கவும்' : 'Save Name'}
            </button>
          </div>
        </BottomSheetContainer>
      )}

      {/* 3. Target Exams Multi-Select Sheet */}
      {activeSheet === 'exams' && (
        <BottomSheetContainer title={isTamil ? 'இலக்கு தேர்வுகள்' : 'Configure Target Exams'} onClose={() => setActiveSheet(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '12px 0' }}>
            <p style={{ fontSize: '12.5px', color: '#CBD5E1', margin: 0, lineHeight: 1.5 }}>
              {isTamil
                ? 'ஒன்றிற்கு மேற்பட்ட தேர்வுகளைத் தேர்ந்தெடுக்கும் போது, பொதுவான பாடப்பிரிவுகள் ஒருங்கிணைக்கப்பட்டு உங்கள் நேரத்தை மிச்சப்படுத்தும்.'
                : 'Selecting multiple exams merges overlapping syllabus areas (Polity, History, Aptitude) into a unified daily track.'}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {exams.map((exam) => (
                <button
                  key={exam.id}
                  onClick={() => toggleExam(exam.id)}
                  className="codedex-card"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 16px',
                    borderRadius: '14px',
                    background: exam.selected ? '#1C2645' : '#151C33',
                    border: exam.selected ? '2.5px solid #FFC759' : '2.5px solid #000000',
                    boxShadow: '3px 3px 0px #000000',
                    cursor: 'pointer',
                    color: '#F8FAFC',
                  }}
                >
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: '14px', fontWeight: 800, color: '#F8FAFC' }}>{exam.name}</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 700 }}>
                      {exam.code} • {exam.level}
                    </div>
                  </div>
                  <div
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '6px',
                      background: exam.selected ? '#FFC759' : '#0B101E',
                      border: '2px solid #000000',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#000',
                    }}
                  >
                    {exam.selected && <Check size={14} strokeWidth={3} />}
                  </div>
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                setActiveSheet(null);
                showToast(
                  isTamil
                    ? 'இலக்கு தேர்வுகள் புதுப்பிக்கப்பட்டன. பொது பாடத்திட்டம் சீரமைக்கப்பட்டது.'
                    : 'Target exams updated. Overlapping syllabus topics unified.'
                );
              }}
              className="codedex-btn codedex-btn-gold"
              style={primaryActionBtnStyle}
            >
              {isTamil ? 'தேர்வு அமைப்பை உறுதி செய்' : 'Confirm Exam Selection'}
            </button>
          </div>
        </BottomSheetContainer>
      )}

      {/* 4. Target Year Sheet */}
      {activeSheet === 'target-year' && (
        <BottomSheetContainer title={isTamil ? 'இலக்கு தேர்வு ஆண்டு' : 'Select Target Year'} onClose={() => setActiveSheet(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '12px 0' }}>
            <p style={{ fontSize: '12.5px', color: '#CBD5E1', margin: 0, lineHeight: 1.5 }}>
              {isTamil
                ? 'உங்கள் இலக்கு ஆண்டிற்கு ஏற்ப வாராந்திர தயாரிப்பு வேகம் மற்றும் திருப்புதல் சுழற்சிகள் தானாகவே கணக்கிடப்படும்.'
                : 'Adjusting your target year recalibrates the syllabus distribution across remaining weeks without deleting past progress.'}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {[2026, 2027, 2028, 2029].map((yr) => (
                <button
                  key={yr}
                  onClick={() => setTempYear(yr)}
                  className="codedex-card"
                  style={{
                    padding: '16px',
                    borderRadius: '14px',
                    background: tempYear === yr ? '#1C2645' : '#151C33',
                    border: tempYear === yr ? '2.5px solid #FFC759' : '2.5px solid #000000',
                    boxShadow: tempYear === yr ? '4px 4px 0px #FFC759' : '3px 3px 0px #000000',
                    color: '#F8FAFC',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ fontSize: '20px', fontWeight: 900, color: tempYear === yr ? '#FFC759' : '#F8FAFC' }}>{yr}</span>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#94A3B8' }}>
                    {yr === 2026 ? 'Accelerated Track' : yr === 2027 ? 'Recommended Pacing' : 'Foundation Track'}
                  </span>
                </button>
              ))}
            </div>
            <button onClick={handleSaveYear} className="codedex-btn codedex-btn-gold" style={primaryActionBtnStyle}>
              {isTamil ? 'காலவரிசையை புதுப்பிக்கவும்' : 'Update Timeline'}
            </button>
          </div>
        </BottomSheetContainer>
      )}

      {/* 5. Knowledge Level Sheet */}
      {activeSheet === 'knowledge-level' && (
        <BottomSheetContainer title={isTamil ? 'அறிவு நிலை' : 'Set Knowledge Level'} onClose={() => setActiveSheet(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '12px 0' }}>
            {[
              { id: 'starting_zero', title: 'Complete Beginner', desc: 'Starting from scratch. Need foundational explanations for all subjects.' },
              { id: 'know_basics', title: 'Know Basics', desc: 'Familiar with school books (Samacheer Kalvi). Need targeted exam pattern mastery.' },
              { id: 'intermediate', title: 'Intermediate / Experienced', desc: 'Already covered syllabus once or given previous attempts. Focus on mocks and revision.' },
            ].map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => setTempKnowledge(lvl.id as KnowledgeLevel)}
                className="codedex-card"
                style={{
                  padding: '14px 16px',
                  borderRadius: '14px',
                  background: tempKnowledge === lvl.id ? '#1C2645' : '#151C33',
                  border: tempKnowledge === lvl.id ? '2.5px solid #FFC759' : '2.5px solid #000000',
                  boxShadow: tempKnowledge === lvl.id ? '4px 4px 0px #FFC759' : '3px 3px 0px #000000',
                  color: '#F8FAFC',
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontSize: '14px', fontWeight: 800, color: tempKnowledge === lvl.id ? '#FFC759' : '#F8FAFC' }}>{lvl.title}</div>
                <div style={{ fontSize: '12px', color: '#CBD5E1', marginTop: '2px', lineHeight: 1.45 }}>
                  {lvl.desc}
                </div>
              </button>
            ))}
            <button onClick={handleSaveKnowledge} className="codedex-btn codedex-btn-gold" style={primaryActionBtnStyle}>
              {isTamil ? 'அறிவு நிலையை உறுதி செய்' : 'Confirm Knowledge Level'}
            </button>
          </div>
        </BottomSheetContainer>
      )}

      {/* 6. Daily Study Time Sheet */}
      {activeSheet === 'study-time' && (
        <BottomSheetContainer title={isTamil ? 'தினசரி படிப்பு நேரம்' : 'Adjust Daily Study Hours'} onClose={() => setActiveSheet(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', padding: '12px 0' }}>
            <p style={{ fontSize: '12.5px', color: '#CBD5E1', margin: 0, lineHeight: 1.5 }}>
              {isTamil
                ? 'நேரத்தை மாற்றும்போது, இன்றைய படிப்புப் பணிகள் தானாகவே சுருக்கப்பட்டு அல்லது விரிவுபடுத்தப்படும். பழைய சாதனைகள் அப்படியே இருக்கும்.'
                : 'Changing daily time compresses or expands your daily task workload without deleting past progress or creating backlog guilt.'}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {[
                { mins: 30, label: '30 mins', desc: 'Quick Micro-Track' },
                { mins: 45, label: '45 mins', desc: 'Working Professional' },
                { mins: 60, label: '1 hour', desc: 'Consistent Core' },
                { mins: 90, label: '1.5 hours', desc: 'Balanced Track' },
                { mins: 120, label: '2 hours', desc: 'Dedicated Sprint' },
                { mins: 180, label: '3 hours', desc: 'Intensive Full-Time' },
                { mins: 300, label: '5 hours', desc: 'Full-Time Immersion' },
              ].map((opt) => (
                <button
                  key={opt.mins}
                  onClick={() => handleSaveStudyTime(opt.mins)}
                  className="codedex-card"
                  style={{
                    padding: '14px',
                    borderRadius: '14px',
                    background: tempMinutes === opt.mins ? '#1C2645' : '#151C33',
                    border: tempMinutes === opt.mins ? '2.5px solid #FFC759' : '2.5px solid #000000',
                    boxShadow: tempMinutes === opt.mins ? '4px 4px 0px #FFC759' : '3px 3px 0px #000000',
                    color: '#F8FAFC',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ fontSize: '18px', fontWeight: 900, color: tempMinutes === opt.mins ? '#FFC759' : '#F8FAFC' }}>{opt.label}</span>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#94A3B8' }}>{opt.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </BottomSheetContainer>
      )}

      {/* 7. Academy Coaching Setup Sheet */}
      {activeSheet === 'academy' && (
        <BottomSheetContainer title={isTamil ? 'பயிற்சி மையம் ஒருங்கிணைப்பு' : 'Academy Coaching Setup'} onClose={() => setActiveSheet(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '12px 0' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setTempHasAcademy(false)}
                className={`codedex-btn ${!tempHasAcademy ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: '12px',
                  fontWeight: 800,
                  fontSize: '12.5px',
                }}
              >
                {isTamil ? 'சுய தயாரிப்பு' : 'Self Study Only'}
              </button>
              <button
                onClick={() => setTempHasAcademy(true)}
                className={`codedex-btn ${tempHasAcademy ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: '12px',
                  fontWeight: 800,
                  fontSize: '12.5px',
                }}
              >
                {isTamil ? 'பயிற்சி மையத்தில் சேர்ந்துள்ளேன்' : 'Enrolled in Academy'}
              </button>
            </div>

            {tempHasAcademy && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 700, color: '#CBD5E1', display: 'block', marginBottom: '6px' }}>
                    {isTamil ? 'பயிற்சி மையத்தின் பெயர்' : 'Academy Name'}
                  </label>
                  <input
                    type="text"
                    value={tempAcademyName}
                    onChange={(e) => setTempAcademyName(e.target.value)}
                    placeholder="e.g. Suresh IAS Academy, Shankar IAS"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 700, color: '#CBD5E1', display: 'block', marginBottom: '6px' }}>
                    {isTamil ? 'தொகுதி / வகுப்பு நேரம்' : 'Batch / Schedule'}
                  </label>
                  <input
                    type="text"
                    value={tempAcademyBatch}
                    onChange={(e) => setTempAcademyBatch(e.target.value)}
                    placeholder="e.g. Morning 7 AM - 10 AM, Weekend"
                    style={inputStyle}
                  />
                </div>
              </div>
            )}

            <button onClick={handleSaveAcademy} className="codedex-btn codedex-btn-gold" style={primaryActionBtnStyle}>
              {isTamil ? 'சேமிக்கவும்' : 'Save Academy Settings'}
            </button>
          </div>
        </BottomSheetContainer>
      )}

      {/* 8. Language Preferences Sheet */}
      {activeSheet === 'language' && (
        <BottomSheetContainer title={isTamil ? 'கற்றல் மற்றும் AI மொழி' : 'Language & AI Teaching Medium'} onClose={() => setActiveSheet(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '12px 0' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 800, color: '#CBD5E1', display: 'block', marginBottom: '8px' }}>
                {isTamil ? 'AI பயிற்றுநரின் கற்பித்தல் மொழி' : 'AI Coach Teaching Medium'}
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  { id: 'ta' as const, label: 'தமிழ் (Tamil)', desc: 'Natural Tamil explanation with standard English technical terms.' },
                  { id: 'en' as const, label: 'English', desc: 'Clear English explanation adapted for civil service aspirants.' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setTempTeachingLang(opt.id)}
                    className="codedex-card"
                    style={{
                      padding: '12px 14px',
                      borderRadius: '14px',
                      background: tempTeachingLang === opt.id ? '#1C2645' : '#151C33',
                      border: tempTeachingLang === opt.id ? '2.5px solid #FFC759' : '2.5px solid #000000',
                      boxShadow: tempTeachingLang === opt.id ? '4px 4px 0px #FFC759' : '3px 3px 0px #000000',
                      color: '#F8FAFC',
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ fontSize: '14px', fontWeight: 800, color: tempTeachingLang === opt.id ? '#FFC759' : '#F8FAFC' }}>{opt.label}</div>
                    <div style={{ fontSize: '11.5px', color: '#CBD5E1', marginTop: '2px' }}>{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ fontSize: '12px', fontWeight: 800, color: '#CBD5E1', display: 'block', marginBottom: '8px' }}>
                {isTamil ? 'கேள்வித்தாள் முதன்மை மொழி' : 'Default Question Paper Language'}
              </label>
              <div style={{ display: 'flex', gap: '10px' }}>
                {[
                  { id: 'ta', label: 'தமிழ்' },
                  { id: 'en', label: 'English' },
                ].map((q) => (
                  <button
                    key={q.id}
                    onClick={() => setTempQuestionLang(q.id as any)}
                    className={`codedex-btn ${tempQuestionLang === q.id ? 'codedex-btn-gold' : 'codedex-btn-dark'}`}
                    style={{
                      flex: 1,
                      padding: '12px',
                      borderRadius: '12px',
                      fontWeight: 800,
                    }}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleSaveLanguages} className="codedex-btn codedex-btn-gold" style={primaryActionBtnStyle}>
              {isTamil ? 'மொழி விருப்பங்களைச் சேமி' : 'Save Language Preferences'}
            </button>
          </div>
        </BottomSheetContainer>
      )}

      {/* 9. Delete Confirmation Danger Sheet */}
      {activeSheet === 'delete-confirm' && (
        <BottomSheetContainer title={isTamil ? 'கணக்கை நீக்குவதை உறுதி செய்யவும்' : 'Confirm Account Deletion'} onClose={() => setActiveSheet(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '12px 0' }}>
            <div
              style={{
                background: '#2A0B10',
                border: '2.5px solid #EF4444',
                boxShadow: '4px 4px 0px #000000',
                borderRadius: '14px',
                padding: '14px',
                display: 'flex',
                gap: '12px',
                alignItems: 'flex-start',
              }}
            >
              <AlertTriangle size={22} color="#FCA5A5" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: '12.5px', color: '#F8FAFC', lineHeight: 1.55 }}>
                <strong style={{ color: '#FCA5A5' }}>{isTamil ? 'கவனம்:' : 'Warning:'}</strong>{' '}
                {isTamil
                  ? 'உங்கள் சாதனத்திலும் கிளவுட்டிலும் உள்ள அனைத்து ஆய்வு தரவுகள், தவறு குறிப்பேடுகள் மற்றும் மாதிரி தேர்வு முடிவுகள் நிரந்தரமாக அழிக்கப்படும். இதை மீட்க முடியாது.'
                  : 'This permanently erases all study history, mistake notebooks, diagnostic scores, and personal data from this device and Supabase cloud. This action cannot be undone.'}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setActiveSheet(null)}
                className="codedex-btn codedex-btn-dark"
                style={{
                  flex: 1,
                  padding: '14px',
                  borderRadius: '12px',
                  fontWeight: 800,
                }}
              >
                {isTamil ? 'ரத்து செய்க' : 'Cancel'}
              </button>
              <button
                onClick={handleConfirmDelete}
                className="codedex-btn"
                style={{
                  flex: 1,
                  padding: '14px',
                  borderRadius: '12px',
                  background: '#EF4444',
                  border: '2.5px solid #000000',
                  boxShadow: '4px 4px 0px #000000',
                  color: '#FFFFFF',
                  fontWeight: 900,
                }}
              >
                {isTamil ? 'ஆம், நீக்குக' : 'Yes, Delete Everything'}
              </button>
            </div>
          </div>
        </BottomSheetContainer>
      )}
    </div>
  );
};

/* Reusable Bottom Sheet Container with accessible overlay and backdrop blur */
interface BottomSheetContainerProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const BottomSheetContainer: React.FC<BottomSheetContainerProps> = ({ title, onClose, children }) => {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          arcadeAudio.play('click');
          onClose();
        }
      }}
    >
      <div className="w-full max-w-xl bg-[#0E1424] border-[3px] border-black rounded-t-3xl sm:rounded-2xl p-6 shadow-[8px_8px_0px_#000000] max-h-[85vh] overflow-y-auto text-[#F8FAFC]">
        <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-black">
          <h3 className="font-headline text-lg font-black text-white m-0">
            {title}
          </h3>
          <button
            onClick={() => {
              arcadeAudio.play('click');
              onClose();
            }}
            aria-label="Close sheet"
            className="btn-3d-dark w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body
  );
};

/* Styles */
const profileRowStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '14px',
  padding: '16px 20px',
  borderBottom: '2px solid #000000',
  background: 'none',
  borderLeft: 'none',
  borderRight: 'none',
  borderTop: 'none',
  cursor: 'pointer',
  width: '100%',
  textAlign: 'left',
  transition: 'background 0.15s ease',
};

const profileRowIconBoxStyle: React.CSSProperties = {
  width: '40px',
  height: '40px',
  borderRadius: '12px',
  background: '#151C33',
  border: '2px solid #000000',
  boxShadow: '2px 2px 0px #000000',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 16px',
  background: '#151C33',
  border: '2.5px solid #000000',
  boxShadow: '3px 3px 0px #000000',
  borderRadius: '12px',
  color: '#FFFFFF',
  fontSize: '14px',
  fontWeight: 700,
  boxSizing: 'border-box',
  outline: 'none',
};

const primaryActionBtnStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 16px',
  borderRadius: '12px',
  background: '#FFC759',
  border: '2.5px solid #000000',
  boxShadow: '4px 4px 0px #000000',
  color: '#000000',
  fontSize: '13.5px',
  fontWeight: 900,
  cursor: 'pointer',
  marginTop: '12px',
};
