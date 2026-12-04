import React from 'react';
import { useApp } from '../../context/AppContext';
import { DailyStudyHours } from '../../types';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ArrowRight, ArrowLeft, Clock, Sparkles, Sliders } from 'lucide-react';

export const StudyTimeScreen: React.FC = () => {
  const { dailyStudyHours, setDailyStudyHours, nextScreen, prevScreen, uiLanguage } = useApp();
  const isTamil = uiLanguage === 'ta';

  const options: {
    id: DailyStudyHours;
    title: string;
    badge: string;
    learnMin: number;
    practiceMin: number;
    revisionMin: number;
    recommendedFor: string;
  }[] = [
    {
      id: '30m',
      title: '30 Minutes / Day',
      badge: 'Micro Habit',
      learnMin: 15,
      practiceMin: 10,
      revisionMin: 5,
      recommendedFor: 'Extreme busy schedules, zero-guilt consistency maintenance',
    },
    {
      id: '45m',
      title: '45 Minutes / Day',
      badge: 'Consistent',
      learnMin: 20,
      practiceMin: 15,
      revisionMin: 10,
      recommendedFor: 'Working professionals & busy college students',
    },
    {
      id: '1h',
      title: '1 Hour / Day',
      badge: 'Steady',
      learnMin: 30,
      practiceMin: 20,
      revisionMin: 10,
      recommendedFor: 'Balanced regular pacing without mental fatigue',
    },
    {
      id: '1.5h',
      title: '1.5 Hours / Day',
      badge: 'Sweet Spot',
      learnMin: 45,
      practiceMin: 30,
      revisionMin: 15,
      recommendedFor: 'Optimal balance between deep retention and consistency',
    },
    {
      id: '2h',
      title: '2 Hours / Day',
      badge: 'Recommended',
      learnMin: 60,
      practiceMin: 40,
      revisionMin: 20,
      recommendedFor: 'Structured syllabus mastery with daily PYQ verification',
    },
    {
      id: '3h',
      title: '3 Hours / Day',
      badge: 'Intensive',
      learnMin: 90,
      practiceMin: 60,
      revisionMin: 30,
      recommendedFor: 'Dedicated aspirants targeting top-rank cadre posts',
    },
    {
      id: '5h',
      title: '5+ Hours / Day',
      badge: 'Full-Time',
      learnMin: 150,
      practiceMin: 90,
      revisionMin: 60,
      recommendedFor: 'Full-time civil service aspirants in active exam cycle',
    },
  ];

  const selectedOpt = options.find(o => o.id === dailyStudyHours) || options[1];

  return (
    <div className="screen-content">
      {/* Top Navigation */}
      <div className="screen-header">
        <button
          onClick={prevScreen}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            padding: '8px',
            minWidth: '44px',
            minHeight: '44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          aria-label="Previous step"
        >
          <ArrowLeft size={20} />
        </button>
        <span style={{ fontSize: 'var(--font-caption)', color: 'var(--text-muted)', fontWeight: 600 }} aria-label="Step 6 of 12" data-step="Step 6 of 12">
          {isTamil ? 'பகுதி 2 · படிப்பு முறை • தினசரி படிப்பு நேரம்' : 'PHASE 2 · YOUR RHYTHM & METHOD • Daily Study Time'}
        </span>
        <div style={{ width: '44px' }} />
      </div>

      {/* Header */}
      <div style={{ marginBottom: 'var(--space-md)' }}>
        <h1 className="screen-title">Daily Study Commitment</h1>
        <p className="screen-subtitle" style={{ marginBottom: '14px' }}>
          Quality over quantity. The AI dynamically scales your daily syllabus blocks without guilt-inducing backlogs.
        </p>

        {/* Rationale Banner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            background: 'rgba(214, 168, 79, 0.08)',
            border: '1px solid var(--accent-gold-border)',
            borderRadius: 'var(--radius-sm)',
            padding: '10px 14px',
            textAlign: 'left',
          }}
        >
          <Sparkles size={16} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
            <strong style={{ color: 'var(--accent-gold)' }}>Why is Aspire1 asking me this?</strong>{' '}
            Sizing daily tasks strictly to your realistic time avoids study debt and backlog guilt. If you miss a day, the engine recalculates tasks forward automatically.
          </div>
        </div>
      </div>

      {/* Time Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', marginBottom: 'var(--space-lg)' }}>
        {options.map(opt => {
          const isSelected = dailyStudyHours === opt.id;
          return (
            <Card
              key={opt.id}
              active={isSelected}
              clickable
              onClick={() => setDailyStudyHours(opt.id)}
              padding="md"
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-md)' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-sm)',
                    background: isSelected ? 'var(--accent-gold-subtle)' : 'var(--bg-secondary)',
                    border: isSelected ? '1px solid var(--accent-gold-border)' : '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Clock size={20} color={isSelected ? 'var(--accent-gold)' : 'var(--text-muted)'} />
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: 'var(--font-card-title)', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {opt.title}
                    </span>
                    <Badge variant={isSelected ? 'gold' : 'neutral'} size="sm">
                      {opt.badge}
                    </Badge>
                  </div>
                  <p style={{ fontSize: 'var(--font-caption)', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    {opt.recommendedFor}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Dynamic Plan Compression Visualizer */}
      <div
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: 'var(--space-md)',
          marginBottom: 'var(--space-md)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Sliders size={16} color="var(--accent-gold)" />
            <span style={{ fontSize: 'var(--font-micro)', fontWeight: 700, color: 'var(--accent-gold-bright)', textTransform: 'uppercase' }}>
              Adaptive Daily Breakdown
            </span>
          </div>
          <span style={{ fontSize: 'var(--font-micro)', color: 'var(--text-muted)' }}>
            Total: {selectedOpt.title.split(' ')[0]}
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
          <div style={{ background: 'var(--bg-elevated)', padding: '8px 10px', borderRadius: 'var(--radius-xs)', textAlign: 'center' }}>
            <div style={{ fontSize: 'var(--font-micro)', color: 'var(--text-muted)' }}>Learn</div>
            <div style={{ fontSize: 'var(--font-caption)', fontWeight: 700, color: 'var(--accent-gold-bright)' }}>
              {selectedOpt.learnMin} min
            </div>
          </div>
          <div style={{ background: 'var(--bg-elevated)', padding: '8px 10px', borderRadius: 'var(--radius-xs)', textAlign: 'center' }}>
            <div style={{ fontSize: 'var(--font-micro)', color: 'var(--text-muted)' }}>Practice</div>
            <div style={{ fontSize: 'var(--font-caption)', fontWeight: 700, color: 'var(--accent-crimson-soft)' }}>
              {selectedOpt.practiceMin} min
            </div>
          </div>
          <div style={{ background: 'var(--bg-elevated)', padding: '8px 10px', borderRadius: 'var(--radius-xs)', textAlign: 'center' }}>
            <div style={{ fontSize: 'var(--font-micro)', color: 'var(--text-muted)' }}>Revision</div>
            <div style={{ fontSize: 'var(--font-caption)', fontWeight: 700, color: '#55C27C' }}>
              {selectedOpt.revisionMin} min
            </div>
          </div>
        </div>
      </div>

      {/* Guilt-Free Note */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
          marginBottom: 'var(--space-md)',
          padding: '0 4px'
        }}
      >
        <Sparkles size={16} color="var(--accent-gold)" style={{ flexShrink: 0 }} />
        <p style={{ fontSize: 'var(--font-micro)', color: 'var(--text-muted)', lineHeight: 1.5 }}>
          If you have less time on any given day, tell the AI Coach to compress your plan. No accumulated backlog.
        </p>
      </div>

      {/* Footer */}
      <div className="sticky-onboarding-cta" style={{ marginTop: 'auto' }}>
        <Button
          variant="primary"
          fullWidth
          size="lg"
          onClick={nextScreen}
          rightIcon={<ArrowRight size={18} />}
        >
          Confirm Daily Rhythm
        </Button>
      </div>
    </div>
  );
};
