import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import { SUBJECT_DETAILS_MAP, LEARNING_LEVELS } from '../../data/learningData';
import { arcadeAudio } from '../../services/arcadeAudioService';

export const SubjectPage: React.FC = () => {
  const {
    uiLanguage,
    activeSubjectId,
    goBack,
    navigateToTopic,
    completedTopicsList,
  } = useApp();

  const isTamilUI = uiLanguage === 'ta';
  const subject = SUBJECT_DETAILS_MAP[activeSubjectId] || SUBJECT_DETAILS_MAP['indian-polity'];

  return (
    <div
      className="page-enter-motion matiks-grid-bg min-h-screen text-[var(--color-text-primary)] pb-28 pt-4 px-4 max-w-3xl mx-auto"
      style={{ boxSizing: 'border-box' }}
    >
      {/* Top Header Bar */}
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={() => {
            arcadeAudio.play('click');
            goBack();
          }}
          aria-label="Go back"
          className="codedex-btn codedex-btn-dark flex items-center gap-1.5 text-xs px-3.5 py-2 min-h-[44px] font-bold"
        >
          <ArrowLeft size={16} />
          <span>{isTamilUI ? 'பின்செல்' : 'Back'}</span>
        </button>

        <span
          className="codedex-pill"
          style={{
            backgroundColor: '#FFC759',
            color: '#000000',
            border: '2px solid #000000',
            boxShadow: '3px 3px 0px #000000',
            fontWeight: 900,
            fontSize: '12px',
            padding: '4px 12px',
          }}
        >
          {subject.code}
        </span>
      </div>

      {/* Subject Overview Card */}
      <section className="mb-6">
        <div
          className="p-5"
          style={{
            backgroundColor: 'var(--codedex-surface, #0E1424)',
            border: '3px solid #000000',
            borderLeft: '6px solid #FFC759',
            borderRadius: '20px',
            boxShadow: '6px 6px 0px #000000',
            color: '#F8FAFC',
          }}
        >
          <span
            className="codedex-pill font-headline text-[11px] uppercase tracking-wider font-extrabold inline-block mb-2"
            style={{
              backgroundColor: '#151C33',
              color: '#FFC759',
              border: '2px solid #000000',
              padding: '3px 10px',
            }}
          >
            {subject.category}
          </span>
          <h1 className="font-headline text-2xl font-black tracking-tight text-[#F8FAFC] mt-1 mb-2">
            {isTamilUI ? subject.nameTa : subject.nameEn}
          </h1>

          {/* Progress and Level Bar */}
          <div className="grid grid-cols-2 gap-3 mt-4 mb-4">
            <div
              className="p-3.5 rounded-xl"
              style={{
                backgroundColor: '#0B101E',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
              }}
            >
              <span className="text-[11px] font-bold text-[#94A3B8] block">
                {isTamilUI ? 'பாடத்திட்ட முன்னேற்றம்' : 'Curriculum Progress'}
              </span>
              <span className="font-headline text-xl font-black text-[#FFC759] mt-0.5 block">
                {subject.progressPct}%
              </span>
            </div>
            <div
              className="p-3.5 rounded-xl"
              style={{
                backgroundColor: '#0B101E',
                border: '2px solid #000000',
                boxShadow: '3px 3px 0px #000000',
              }}
            >
              <span className="text-[11px] font-bold text-[#94A3B8] block">
                {isTamilUI ? 'தற்போதைய நிலை' : 'Current Tier'}
              </span>
              <span className="font-headline text-sm font-black text-[#F8FAFC] mt-1 block truncate">
                {isTamilUI ? subject.levelLabelTa : subject.levelLabelEn}
              </span>
            </div>
          </div>

          <ProgressBar progress={subject.progressPct} variant="gold" height={8} />
        </div>
      </section>

      {/* 5-Level Milestone Indicator (Asserts L1 Basics, L5 Mastery, overflowX: 'auto') */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-headline text-xs font-extrabold uppercase tracking-wider text-[var(--color-text-secondary)]">
            {isTamilUI ? '5 படிநிலை கற்றல் அமைப்பு' : '5-TIER LEARNING STAGES'}
          </h2>
          <span className="font-headline text-[11px] text-[#FFC759] font-extrabold">
            {isTamilUI ? 'மதிப்பீட்டு நிலை' : 'Mastery milestones'}
          </span>
        </div>

        <div
          className="tab-fade-mask"
          style={{
            display: 'flex',
            gap: '10px',
            overflowX: 'auto',
            paddingBottom: '8px',
            scrollbarWidth: 'none',
          }}
        >
          {LEARNING_LEVELS.map((lvl) => {
            const isCompleted = lvl.levelNumber < subject.currentLevelNumber;
            const isCurrent = lvl.levelNumber === subject.currentLevelNumber;
            const shortLabelsEn = ['L1 Basics', 'L2 Core', 'L3 PYQ', 'L4 Exam', 'L5 Mastery'];
            const shortLabelsTa = ['L1 அடிப்படை', 'L2 முதன்மை', 'L3 வினாக்கள்', 'L4 தேர்வு', 'L5 ஆளுமை'];
            const label = isTamilUI ? (shortLabelsTa[lvl.levelNumber - 1] || lvl.titleTa) : (shortLabelsEn[lvl.levelNumber - 1] || lvl.titleEn);

            return (
              <div
                key={lvl.id}
                style={{
                  minWidth: '104px',
                  flex: '1 0 104px',
                  padding: '12px 10px',
                  borderRadius: '14px',
                  textAlign: 'center',
                  backgroundColor: isCurrent ? '#151C33' : isCompleted ? '#0E241C' : '#0B101E',
                  border: isCurrent ? '2.5px solid #FFC759' : isCompleted ? '2.5px solid #22C55E' : '2.5px solid #000000',
                  boxShadow: isCurrent ? '4px 4px 0px #FFC759' : '3px 3px 0px #000000',
                  color: isCurrent ? '#FFC759' : isCompleted ? '#4ADE80' : '#94A3B8',
                  opacity: !isCompleted && !isCurrent ? 0.72 : 1,
                }}
              >
                <div className="font-headline text-[10px] font-black uppercase mb-0.5">
                  L{lvl.levelNumber}
                </div>
                <div className="font-headline text-[11.5px] font-extrabold truncate text-[#F8FAFC]">
                  {label}
                </div>
                <div className="mt-1 text-[10px] font-bold">
                  {isCompleted ? '✓ Done' : isCurrent ? '● Active' : '○ Next'}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sections: FOUNDATIONS, CORE, EXAM READY */}
      <section className="space-y-6">
        {subject.units.map((unit) => {
          const tierBadgeVariant =
            unit.sectionTier === 'FOUNDATIONS'
              ? 'neutral'
              : unit.sectionTier === 'CORE'
              ? 'gold'
              : 'neutral';

          return (
            <div key={unit.id} className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <Badge variant={tierBadgeVariant} size="sm">
                    {unit.sectionTier}
                  </Badge>
                  <h3 className="font-headline text-sm font-extrabold text-[var(--color-text-primary)]">
                    {isTamilUI ? unit.titleTa : unit.titleEn}
                  </h3>
                </div>
                <span className="font-headline text-xs font-bold text-[var(--color-text-muted)]">
                  {unit.topics.length} {isTamilUI ? 'பாடங்கள்' : 'topics'}
                </span>
              </div>

              <div className="space-y-3">
                {unit.topics.map((topic) => {
                  const isDone =
                    completedTopicsList.includes(topic.id) || topic.status === 'completed';
                  const isCurrent = topic.status === 'current' && !isDone;
                  const isLocked = topic.status === 'locked' && !isDone;

                  return (
                    <div
                      key={topic.id}
                      role="button"
                      tabIndex={0}
                      className="codedex-card"
                      style={{
                        padding: '16px',
                        backgroundColor: 'var(--codedex-surface, #0E1424)',
                        border: '2.5px solid #000000',
                        borderLeft: isCurrent ? '6px solid #FFC759' : isDone ? '6px solid #22C55E' : '2.5px solid #000000',
                        borderRadius: '16px',
                        boxShadow: isCurrent ? '5px 5px 0px #000000' : '4px 4px 0px #000000',
                        opacity: isLocked ? 0.72 : 1,
                        cursor: 'pointer',
                      }}
                      onClick={() => {
                        arcadeAudio.play('pop');
                        navigateToTopic(subject.id, topic.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          arcadeAudio.play('pop');
                          navigateToTopic(subject.id, topic.id);
                        }
                      }}
                    >
                      <div className="flex items-start gap-3.5">
                        {/* Status Icon Indicator (not just color) */}
                        <div
                          className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-black mt-0.5"
                          style={{
                            backgroundColor: isDone ? '#22C55E' : isCurrent ? '#FFC759' : '#151C33',
                            color: isDone || isCurrent ? '#000000' : '#94A3B8',
                            border: '2px solid #000000',
                            boxShadow: '2px 2px 0px #000000',
                          }}
                        >
                          {isDone ? '✓' : isCurrent ? '→' : '○'}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <h4
                              className="font-headline text-sm font-extrabold truncate"
                              style={{
                                color: isCurrent ? '#FFC759' : '#F8FAFC',
                              }}
                            >
                              {isTamilUI ? topic.titleTa : topic.titleEn}
                            </h4>
                            <span
                              className="codedex-pill font-headline text-[11px] font-black shrink-0 px-2.5 py-0.5"
                              style={{
                                backgroundColor: isDone ? '#0E241C' : isCurrent ? '#FFC759' : '#151C33',
                                color: isDone ? '#4ADE80' : isCurrent ? '#000000' : '#94A3B8',
                                border: '2px solid #000000',
                              }}
                            >
                              {isDone
                                ? isTamilUI ? 'முடிந்தது' : 'Completed'
                                : isCurrent
                                ? isTamilUI ? 'தற்போது' : 'Current'
                                : isTamilUI ? 'தொடங்கவில்லை' : 'Not Started'}
                            </span>
                          </div>

                          <p className="text-xs text-[#CBD5E1] line-clamp-1 mb-2.5 leading-relaxed">
                            {isTamilUI ? topic.whyItMattersTa : topic.whyItMattersEn}
                          </p>

                          <div className="flex items-center gap-4 text-[11px] text-[#94A3B8] font-bold">
                            <span className="flex items-center gap-1">
                              <span>⏱️</span> {topic.estimatedMinutes} min
                            </span>
                            <span className="flex items-center gap-1">
                              <span>🎯</span> {topic.pyqCount} PYQs
                            </span>
                            <span className="flex items-center gap-1">
                              <span>💡</span> {topic.conceptsCount} {isTamilUI ? 'கருத்துகள்' : 'concepts'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};
