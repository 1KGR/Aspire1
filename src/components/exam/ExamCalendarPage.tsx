import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { getDaysRemaining, formatLiveDateTime, OFFICIAL_EXAM_DATES } from '../../utils/examDateUtils';
import { EXAMS_DATABASE } from '../../data/examData';
import { ExamCategory, DateStatus } from '../../types';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { BeginnerExplanationSheet } from './BeginnerExplanationSheet';
import { NotificationPreferencesModal } from './NotificationPreferencesModal';
import { ExamProcessGuideModal } from './ExamProcessGuideModal';
import {
  Calendar,
  Clock,
  ChevronRight,
  HelpCircle,
  Bell,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Compass,
  Filter,
  Layers,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { arcadeAudio } from '../../services/arcadeAudioService';

export const ExamCalendarPage: React.FC = () => {
  const { setScreen, goBack, selectExamForDetails, uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const [now, setNow] = useState<Date>(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const [activeFilter, setActiveFilter] = useState<string>('MY EXAMS');
  const [showBeginnerSheet, setShowBeginnerSheet] = useState<boolean>(false);
  const [showNotificationModal, setShowNotificationModal] = useState<boolean>(false);
  const [showProcessGuide, setShowProcessGuide] = useState<boolean>(false);

  const filters = [
    'MY EXAMS',
    'ALL',
    'TNPSC',
    'SSC',
    'UPSC',
    'BANKING',
    'RAILWAYS',
    'POLICE',
    'DEFENCE'
  ];

  const currentMonthLabel = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const currentDayNum = String(now.getDate());
  const g4DaysLeft = getDaysRemaining(OFFICIAL_EXAM_DATES.tnpsc_g4.iso, now);
  const g2DaysLeft = getDaysRemaining(OFFICIAL_EXAM_DATES.tnpsc_g2.iso, now);
  const g1DaysLeft = getDaysRemaining(OFFICIAL_EXAM_DATES.tnpsc_g1.iso, now);
  const sscDaysLeft = getDaysRemaining(OFFICIAL_EXAM_DATES.ssc_cgl_2026.iso, now);

  // Real-time editorial timeline entries aggregated across exams
  const timelineEntries = [
    {
      id: 'today_marker',
      month: currentMonthLabel,
      day: currentDayNum,
      isToday: true,
      examId: 'tnpsc_g4',
      examName: 'TNPSC Group IV & VAO',
      examCode: 'TNPSC G-IV',
      eventTitle: 'Final Revision & OMR Mock Sprint Phase',
      eventTitleTa: 'இறுதித் திருப்புதல் மற்றும் OMR மாதிரித் தேர்வு காலம்',
      status: 'OFFICIAL' as DateStatus,
      relationship: 'TARGET_ATTEMPT',
      note: `Live Countdown: ${g4DaysLeft} Days to Group 4 Exam (10 Jan 2027)`
    },
    {
      id: 'g4_hallticket',
      month: 'January 2027',
      day: '~01',
      isToday: false,
      examId: 'tnpsc_g4',
      examName: 'TNPSC Group IV & VAO',
      examCode: 'TNPSC G-IV',
      eventTitle: 'Hall Ticket Download Window Opens',
      eventTitleTa: 'நுழைவுச் சீட்டு வெளியீடு (உத்தேசமாக)',
      status: 'EXPECTED' as DateStatus,
      relationship: 'TARGET_ATTEMPT',
      note: 'Standard 9–10 day pre-exam window • tnpscexams.in'
    },
    {
      id: 'g4_exam',
      month: 'January 2027',
      day: '10',
      isToday: false,
      examId: 'tnpsc_g4',
      examName: 'TNPSC Group IV & VAO',
      examCode: 'TNPSC G-IV',
      eventTitle: 'Official Examination Date (Offline OMR)',
      eventTitleTa: 'அதிகாரப்பூர்வ தேர்வு நாள் (OMR முறை)',
      status: 'OFFICIAL' as DateStatus,
      relationship: 'TARGET_ATTEMPT',
      isUrgent: true,
      note: `${g4DaysLeft} days remaining • Confirmed per TNPSC Notification`
    },
    {
      id: 'ssc_exam',
      month: 'January 2027',
      day: '24',
      isToday: false,
      examId: 'ssc_cgl_2026',
      examName: 'SSC CGL (Tier I)',
      examCode: 'SSC CGL',
      eventTitle: 'Tier I Computer Based Test (CBT)',
      eventTitleTa: 'கணினி வழி முதல்நிலைத் தேர்வு',
      status: 'OFFICIAL' as DateStatus,
      relationship: 'TARGET_ATTEMPT',
      note: `${sscDaysLeft} days remaining • Confirmed by SSC Calendar`
    },
    {
      id: 'g2_exam',
      month: 'February 2027',
      day: '21',
      isToday: false,
      examId: 'tnpsc_g2',
      examName: 'TNPSC Group II / IIA',
      examCode: 'TNPSC G-II',
      eventTitle: 'Preliminary Examination (Offline OMR)',
      eventTitleTa: 'முதல்நிலைத் தேர்வு நாள் (அதிகாரப்பூர்வமானது)',
      status: 'OFFICIAL' as DateStatus,
      relationship: 'EXPERIENCE_ATTEMPT',
      note: `${g2DaysLeft} days remaining • TNPSC Annual Planner`
    },
    {
      id: 'g1_exam',
      month: 'March 2027',
      day: '14',
      isToday: false,
      examId: 'tnpsc_g1',
      examName: 'TNPSC Group I (Services-I)',
      examCode: 'TNPSC G-I',
      eventTitle: 'Preliminary Examination (Offline OMR)',
      eventTitleTa: 'முதல்நிலைத் தேர்வு (உத்தேச தேதி)',
      status: 'TENTATIVE' as DateStatus,
      relationship: 'WATCHLIST',
      note: `${g1DaysLeft} days remaining • Gazetted schedule`
    }
  ];

  // Filtering
  const filteredEntries = timelineEntries.filter(entry => {
    if (activeFilter === 'MY EXAMS') {
      return entry.examId === 'tnpsc_g4' || entry.examId === 'tnpsc_g2' || entry.examId === 'ssc_cgl_2026';
    }
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'TNPSC') return entry.examId.startsWith('tnpsc');
    if (activeFilter === 'SSC') return entry.examId.startsWith('ssc');
    return true;
  });

  // Group by month
  const groupedMonths = filteredEntries.reduce<Record<string, typeof timelineEntries>>((acc, item) => {
    acc[item.month] = acc[item.month] || [];
    acc[item.month].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-text-primary)] pb-24 pt-4 px-4 sm:px-6 w-full max-w-5xl mx-auto page-enter-motion relative">
      {/* 1. Header Bar */}
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={() => {
            arcadeAudio.play('click');
            goBack ? goBack() : setScreen('home');
          }}
          className="btn-3d-dark w-10 h-10 flex items-center justify-center text-gray-300 hover:text-white"
          aria-label="Back to Home"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              arcadeAudio.play('click');
              setShowBeginnerSheet(true);
            }}
            className="btn-3d-dark px-3 py-1.5 text-xs text-[var(--accent-gold)] font-bold flex items-center gap-1.5 shadow-sm"
          >
            <HelpCircle size={14} className="text-[var(--accent-gold)]" />
            <span>Beginner Guide</span>
          </button>

          <button
            onClick={() => {
              arcadeAudio.play('click');
              setShowNotificationModal(true);
            }}
            className="btn-3d-dark w-10 h-10 flex items-center justify-center text-gray-300 hover:text-white"
            aria-label="Alert Settings"
          >
            <Bell size={16} />
          </button>
        </div>
      </div>

      {/* 2. Title & Live Real-Time Clock Banner */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="codedex-pill bg-[#8FDCE7] text-black font-black uppercase text-[10px] tracking-widest flex items-center gap-1.5 w-fit mb-2">
            <Compass size={13} />
            ⚡ ASPIRE1 EXAM WATCH &amp; CALENDAR
          </span>
          <h1 className="font-headline text-2xl sm:text-3xl font-black tracking-tight mt-1" style={{ color: 'var(--text-primary)' }}>
            Exam Intelligence Calendar
          </h1>
          <p className="text-xs mt-1 max-w-xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Know what&apos;s coming. Stay ahead of official notifications, application windows, and verified exam dates without rumors.
          </p>
        </div>

        <div
          className="codedex-card"
          style={{
            padding: '10px 14px',
            borderRadius: '12px',
            background: 'var(--bg-surface)',
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
          }}
        >
          <span style={{ fontSize: '10px', fontWeight: 800, color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            ● {isTamil ? 'நேரலை தேதி & நேரம்' : 'LIVE DATE & TIME'}
          </span>
          <span style={{ fontFamily: 'var(--font-family-mono)', fontSize: '12px', fontWeight: 800, color: 'var(--text-primary)' }}>
            {formatLiveDateTime(now, isTamil)}
          </span>
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent-emerald)' }}>
            {isTamil ? `குரூப் 4 (ஜன 10): ${g4DaysLeft} நாட்கள் மீதம்` : `Group 4 (Jan 10): ${g4DaysLeft} days left`}
          </span>
        </div>
      </div>

      {/* 3. Filter Chips Bar */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none">
        {filters.map(filter => {
          const isSelected = activeFilter === filter;
          return (
            <button
              key={filter}
              onClick={() => {
                arcadeAudio.play('click');
                setActiveFilter(filter);
              }}
              style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
              className={
                isSelected
                  ? 'codedex-btn codedex-btn-gold px-4 py-2 text-xs font-black rounded-xl shadow-[3px_3px_0px_#000]'
                  : 'codedex-btn codedex-btn-dark px-4 py-2 text-xs font-bold rounded-xl'
              }
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* 4. Data Trust Strip */}
      <div className="codedex-card rounded-xl px-4 py-2.5 mb-6 flex flex-wrap items-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <span className="codedex-pill bg-[#FFC759] text-black text-[10px] font-black flex items-center gap-1 border-2 border-black">
            <ShieldCheck size={12} />
            OFFICIAL
          </span>
          <span className="text-slate-300 text-xs font-medium">Gazetted date & Planner confirmed</span>
        </div>
        <div className="h-3 w-[1px] bg-white/10 hidden sm:block" />
        <div className="flex items-center gap-2">
          <span className="codedex-pill bg-[#151C33] text-slate-300 border-2 border-black text-[10px] font-black flex items-center gap-1">
            <Clock size={12} />
            EXPECTED
          </span>
          <span className="text-slate-400 text-xs font-medium">Statutory planner estimate</span>
        </div>
      </div>

      {/* 5. Editorial Chronological Timeline */}
      <div className="space-y-6">
        {Object.entries(groupedMonths).map(([month, items]) => (
          <div key={month}>
            {/* Month Header Banner */}
            <div className="flex items-center gap-2 mb-3">
              <Calendar size={15} className="text-[#FFC759]" />
              <h2 className="font-label text-xs font-black uppercase tracking-widest text-[#FFC759]">
                {month}
              </h2>
              <div className="flex-1 h-[2px] bg-black" />
            </div>

            {/* Event Cards inside Month */}
            <div className="space-y-3">
              {items.map(item => {
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      arcadeAudio.play('buttonPress');
                      selectExamForDetails(item.examId);
                    }}
                    className={`codedex-card-raised rounded-2xl p-4 transition-all cursor-pointer group flex items-start gap-4 mb-3 ${
                      item.isToday
                        ? 'border-[#FFC759] shadow-[5px_5px_0px_#000]'
                        : item.isUrgent
                        ? 'border-[#FF5757]'
                        : ''
                    }`}
                  >
                    {/* Athletic 3D Date Badge */}
                    <div
                      className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 border-2 border-black shadow-[2px_2px_0px_#000] ${
                        item.isToday
                          ? 'bg-[#FFC759] text-black font-black'
                          : item.isUrgent
                          ? 'bg-[#FF5757] text-white font-black'
                          : 'bg-[#151C33] text-white font-black'
                      }`}
                    >
                      <span className="text-xl font-black font-mono leading-none">{item.day}</span>
                      <span className="text-[9px] font-black uppercase tracking-wider mt-0.5 opacity-90">
                        {item.isToday ? 'Today' : 'Date'}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs font-bold text-[#FFC759]">
                            {item.examCode}
                          </span>
                          {item.relationship === 'EXPERIENCE_ATTEMPT' && (
                            <span className="codedex-pill bg-[#8FDCE7] text-black text-[10px] font-bold">
                              Exp. Attempt
                            </span>
                          )}
                          {item.isUrgent && (
                            <span className="codedex-pill bg-[#FF5757] text-white text-[10px] font-black animate-pulse">
                              URGENT
                            </span>
                          )}
                        </div>
                        <span
                          className={`codedex-pill text-[10px] font-black ${
                            item.status === 'OFFICIAL'
                              ? 'bg-[#FFC759] text-black'
                              : 'bg-[#151C33] text-slate-300'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <h3 className="font-headline text-sm font-black text-white group-hover:text-[#FFC759] transition-colors leading-snug">
                        {isTamil ? item.eventTitleTa : item.eventTitle}
                      </h3>

                      <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5 font-medium">
                        <Clock size={12} className="text-slate-500 flex-shrink-0" />
                        <span>{item.note}</span>
                      </p>
                    </div>

                    {/* Action chevron */}
                    <div className="codedex-btn codedex-btn-dark w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-white flex-shrink-0 self-center">
                      <ChevronRight size={16} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* 6. Beginner Guide Footer Promo */}
      <div className="codedex-card-raised rounded-2xl p-5 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles size={16} className="text-[#FFC759]" />
            <h4 className="font-headline text-sm font-black text-white">
              Confused by government exam timelines?
            </h4>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Read our comprehensive 12-stage exam lifecycle guide from notification to appointment.
          </p>
        </div>
        <button
          onClick={() => {
            arcadeAudio.play('buttonPress');
            setShowProcessGuide(true);
          }}
          className="codedex-btn codedex-btn-gold px-4 py-2.5 text-xs font-black flex-shrink-0 flex items-center gap-1.5 shadow-[3px_3px_0px_#000]"
        >
          <span>View 12 Stages</span>
          <ChevronRight size={14} />
        </button>
      </div>

      {/* Modals & Sheets */}
      {showBeginnerSheet && (
        <BeginnerExplanationSheet
          onClose={() => setShowBeginnerSheet(false)}
          onOpenProcessGuide={() => setShowProcessGuide(true)}
        />
      )}

      {showNotificationModal && (
        <NotificationPreferencesModal
          onClose={() => setShowNotificationModal(false)}
        />
      )}

      {showProcessGuide && (
        <ExamProcessGuideModal
          onClose={() => setShowProcessGuide(false)}
        />
      )}
    </div>
  );
};
