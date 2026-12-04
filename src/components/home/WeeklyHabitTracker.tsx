import React from 'react';
import { useApp } from '../../context/AppContext';
import { Flame, CheckCircle2, ShieldCheck, Clock, Zap, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';

interface WeeklyHabitTrackerProps {
  onStartMove?: () => void;
}

export const WeeklyHabitTracker: React.FC<WeeklyHabitTrackerProps> = ({ onStartMove }) => {
  const {
    uiLanguage,
    streakDays,
    weeklyDays = [],
    targetStudyMinutes = 120,
    planTasks = [],
    setScreen,
  } = useApp();

  const isTamil = uiLanguage === 'ta';

  // Calculate today's completed study minutes from completed plan tasks
  const completedTodayMinutes = React.useMemo(() => {
    return planTasks
      .filter((t) => t.status === 'COMPLETED')
      .reduce((acc, t) => acc + (t.durationMinutes || 0), 0);
  }, [planTasks]);

  const targetMinutes = targetStudyMinutes > 0 ? targetStudyMinutes : 120;
  const progressRatio = Math.min(1, completedTodayMinutes / targetMinutes);
  const remainingMinutes = Math.max(0, targetMinutes - completedTodayMinutes);

  // SVG circular progress calculation (radius 22, circumference ~138.2)
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - progressRatio * circumference;

  // Streak status badge
  const streakTier = streakDays >= 7
    ? isTamil ? 'தொடர் வெற்றியாளர்' : 'Champion Streak'
    : streakDays >= 3
    ? isTamil ? 'உயர் ஒழுங்கு' : 'High Focus'
    : isTamil ? 'தொடக்க உத்வேகம்' : 'Building Momentum';

  return (
    <div
      className="codedex-card-raised"
      style={{
        background: 'linear-gradient(145deg, #0F172A 0%, #1E293B 100%)',
        border: '3px solid #000000',
        borderRadius: '24px',
        padding: '18px 20px',
        boxShadow: '6px 6px 0px #000000',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Header: Streak Flame & Daily Focus Ring */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* 3D Flame Icon */}
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: '#FFC759',
              border: '2px solid #000000',
              boxShadow: '2.5px 2.5px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#000000',
              flexShrink: 0,
            }}
          >
            <Flame size={22} style={{ color: '#000000', fill: '#FF5757' }} />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span className="font-headline font-black" style={{ fontSize: '16px', color: '#FFFFFF' }}>
                {streakDays} {isTamil ? 'நாள் தொடர்ச்சி' : 'Day Streak'}
              </span>
              <span
                className="codedex-pill font-headline"
                style={{
                  fontSize: '9px',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  padding: '2px 8px',
                  background: '#FFC759',
                  color: '#000000',
                  border: '1.5px solid #000000',
                  boxShadow: '1.5px 1.5px 0px #000000',
                  letterSpacing: '0.04em',
                }}
              >
                {streakTier}
              </span>
            </div>
            <div style={{ fontSize: '11px', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '5px', marginTop: '3px' }}>
              <ShieldCheck size={13} style={{ color: '#10B981' }} />
              <span style={{ fontWeight: 650 }}>{isTamil ? 'குற்ற உணர்வற்ற மீட்டெடுப்பு செயலில் உள்ளது' : 'Guilt-free streak shield active'}</span>
            </div>
          </div>
        </div>

        {/* Daily Time Mini Progress */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ textAlign: 'right' }}>
            <span className="font-mono" style={{ fontSize: '12px', fontWeight: 900, color: '#FFFFFF', display: 'block' }}>
              {completedTodayMinutes}m <span style={{ color: '#94A3B8', fontWeight: 600 }}>/ {targetMinutes}m</span>
            </span>
            <span style={{ fontSize: '10px', color: remainingMinutes === 0 ? '#10B981' : '#FFC759', fontWeight: 800 }}>
              {remainingMinutes === 0
                ? (isTamil ? '✓ இலக்கு நிறைவு' : '✓ Goal Reached')
                : (isTamil ? `${remainingMinutes}நி மீதம்` : `${remainingMinutes}m remaining`)}
            </span>
          </div>

          {/* SVG Progress Circle with 3D Border */}
          <div
            style={{
              width: '42px',
              height: '42px',
              position: 'relative',
              borderRadius: '50%',
              background: '#0A0E1A',
              border: '2px solid #000000',
              boxShadow: '2px 2px 0px #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="36" height="36" viewBox="0 0 52 52">
              <circle
                cx="26"
                cy="26"
                r={radius}
                fill="none"
                stroke="#1E293B"
                strokeWidth="5"
              />
              <circle
                cx="26"
                cy="26"
                r={radius}
                fill="none"
                stroke="#FFC759"
                strokeWidth="5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                transform="rotate(-90 26 26)"
                style={{ transition: 'stroke-dashoffset 0.5s ease' }}
              />
            </svg>
            <div
              className="font-mono"
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '10px',
                fontWeight: 900,
                color: '#FFFFFF',
              }}
            >
              {Math.round(progressRatio * 100)}%
            </div>
          </div>
        </div>
      </div>

      {/* 7-Day Visual Calendar Strip with Codedex 3D Stamps */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
          gap: '8px',
          background: '#0A0E1A',
          padding: '10px 8px',
          borderRadius: '16px',
          border: '2px solid #000000',
          boxShadow: '3px 3px 0px #000000',
        }}
      >
        {weeklyDays.map((d, idx) => {
          const isToday = d.isToday;
          const isDone = d.isCompleted;
          const isMissed = d.isMissed && !isToday && !isDone;

          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '8px 2px',
                borderRadius: '12px',
                background: isToday
                  ? '#FFC759'
                  : isDone
                  ? '#10B981'
                  : '#1E293B',
                border: isToday
                  ? '2.5px solid #000000'
                  : isDone
                  ? '2px solid #000000'
                  : '1.5px solid #000000',
                boxShadow: isToday
                  ? '3px 3px 0px #000000'
                  : isDone
                  ? '2px 2px 0px #000000'
                  : '1.5px 1.5px 0px #000000',
                transform: isToday ? 'scale(1.05)' : 'none',
                position: 'relative',
                transition: 'all 0.15s ease',
              }}
            >
              {/* Day Label */}
              <span
                className="font-headline font-black"
                style={{
                  fontSize: '9px',
                  textTransform: 'uppercase',
                  color: isToday ? '#000000' : isDone ? '#000000' : '#94A3B8',
                  letterSpacing: '0.04em',
                }}
              >
                {isTamil ? d.dayShortTa : d.dayShort}
              </span>

              {/* Status Circle / Date */}
              <div
                style={{
                  marginTop: '5px',
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: isDone
                    ? '#000000'
                    : isToday
                    ? '#000000'
                    : '#0F172A',
                  border: isToday
                    ? '2px solid #000000'
                    : isMissed
                    ? '1.5px dashed #64748B'
                    : '1.5px solid #000000',
                  color: isDone ? '#10B981' : isToday ? '#FFC759' : '#CBD5E1',
                  fontSize: '11px',
                  fontWeight: 900,
                }}
              >
                {isDone ? (
                  <CheckCircle2 size={15} style={{ strokeWidth: 3 }} />
                ) : (
                  <span className="font-mono">{d.dateNumber || idx + 1}</span>
                )}
              </div>

              {/* Sub-label for Today */}
              {isToday && (
                <span
                  className="font-headline font-black"
                  style={{
                    fontSize: '8px',
                    color: '#000000',
                    marginTop: '3px',
                    letterSpacing: '0.04em',
                  }}
                >
                  {isTamil ? 'இன்று' : 'TODAY'}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Encouraging Non-Punitive Footer */}
      <div
        style={{
          marginTop: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '12px',
          borderTop: '2px solid #000000',
          flexWrap: 'wrap',
          gap: '8px',
        }}
      >
        <span style={{ fontSize: '11px', color: '#CBD5E1', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Sparkles size={13} style={{ color: '#FFC759' }} />
          <span style={{ fontWeight: 650 }}>
            {isTamil
              ? 'நிலையான சிறு பயிற்சிகள் பெரும் தேர்ச்சிக்கு வழிவகுக்கும்.'
              : 'Small consistent daily sessions compound into top marks.'}
          </span>
        </span>

        <button
          onClick={() => {
            if (onStartMove) {
              onStartMove();
            } else {
              setScreen('today');
            }
          }}
          className="codedex-btn codedex-btn-gold font-headline"
          style={{
            padding: '8px 16px',
            minHeight: '40px',
            fontSize: '12px',
            fontWeight: 900,
            gap: '4px',
            borderRadius: '8px',
            border: '2px solid #000000',
            boxShadow: '2px 2px 0px #000000',
          }}
        >
          <span>{isTamil ? 'திட்டம் →' : "Today's Plan →"}</span>
        </button>
      </div>
    </div>
  );
};
