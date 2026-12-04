import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MockResult } from '../../types';
import { SocialScorecardModal } from './SocialScorecardModal';
import { Share2, Award, Sparkles } from 'lucide-react';

export const MockResultPage: React.FC = () => {
  const {
    lastMockResult,
    uiLanguage,
    setScreen,
    startPracticeSession,
    openMockArena,
  } = useApp();

  const [isScorecardOpen, setIsScorecardOpen] = useState(false);

  const isTamil = uiLanguage === 'ta';

  // Fallback demo result if none in context
  const result: MockResult = lastMockResult || {
    mockId: 'mock_polity_sectional_01',
    titleEn: 'Polity & Constitution Sectional Mock',
    titleTa: 'இந்திய அரசியலமைப்பு பகுதி மாதிரித் தேர்வு',
    score: 7.5,
    totalMarks: 9.0,
    accuracyPct: 83,
    timeSpentSeconds: 260,
    totalTimeSeconds: 900,
    attemptedCount: 6,
    correctCount: 5,
    incorrectCount: 1,
    skippedCount: 0,
    topicPerformance: [
      { topicEn: 'Fundamental Rights (Articles 14-32)', topicTa: 'அடிப்படை உரிமைகள் (சரத்து 14-32)', accuracyPct: 100, total: 2 },
      { topicEn: 'Writs & High Court Jurisdiction', topicTa: 'நீதிப்பேராணைகள் & உயர்நீதிமன்ற வரம்பு', accuracyPct: 100, total: 1 },
      { topicEn: 'Directive Principles (DPSP)', topicTa: 'அரசு வழிகாட்டு நெறிமுறைகள்', accuracyPct: 100, total: 1 },
      { topicEn: 'Preamble & 42nd Amendment', topicTa: 'முகவுரை & 42வது திருத்தம்', accuracyPct: 50, total: 2 },
    ],
    nextPrioritiesEn: [
      'Revise 42nd Constitutional Amendment chronological additions to Preamble',
      'Targeted practice on DPSP vs Fundamental Rights enforceability',
      'Retry missed questions in Practice Mistake Notebook',
    ],
    nextPrioritiesTa: [
      'முகவுரையில் 42வது அரசியலமைப்புத் திருத்தக் காலவரிசை மாற்றங்களை மறுபரிசீலனை செய்க',
      'அரசு வழிகாட்டு நெறிமுறைகள் மற்றும் அடிப்படை உரிமைகள் அமலாக்கம் குறித்த இலக்குப் பயிற்சி',
      'தவறு செய்த வினாக்களை தவறு குறிப்பேட்டில் மீண்டும் செய்க',
    ],
  };

  const minutes = Math.floor(result.timeSpentSeconds / 60);
  const seconds = result.timeSpentSeconds % 60;
  const timeFormatted = `${minutes}m ${seconds}s`;

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '24px 16px 100px 16px', color: '#F8FAFC' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <span
          className="codedex-pill"
          style={{
            backgroundColor: '#FFC759',
            color: '#000000',
            border: '2px solid #000000',
            boxShadow: '3px 3px 0px #000000',
            fontSize: '11px',
            fontWeight: 900,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            display: 'inline-block',
            padding: '4px 12px',
            marginBottom: '12px',
          }}
        >
          {isTamil ? 'அதிகாரப்பூர்வ மாதிரித் தேர்வு அறிக்கை' : 'OFFICIAL MOCK ASSESSMENT REPORT'}
        </span>
        <h1
          style={{
            fontFamily: "var(--font-headline, 'Space Grotesk', sans-serif)",
            fontSize: '26px',
            fontWeight: 900,
            margin: '0 0 6px 0',
            color: 'var(--text-primary, #F8FAFC)',
          }}
        >
          {isTamil ? result.titleTa : result.titleEn}
        </h1>
        <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary, #CBD5E1)', margin: 0 }}>
          {isTamil ? 'உண்மை அடிப்படையிலான கண்டறிதல் மற்றும் பரிந்துரைகள்' : 'Factual diagnostic breakdown and performance metrics'}
        </p>
      </div>

      {/* Primary Score Board */}
      <div
        style={{
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          borderRadius: '20px',
          padding: '24px 20px',
          marginBottom: '24px',
          boxShadow: '6px 6px 0px #000000',
          color: '#F8FAFC',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px', textAlign: 'center' }}>
          <div
            style={{
              backgroundColor: '#151C33',
              border: '2.5px solid #000000',
              borderRadius: '14px',
              padding: '14px 12px',
              boxShadow: '3px 3px 0px #000000',
            }}
          >
            <span style={{ fontSize: '11px', color: '#94A3B8', textTransform: 'uppercase', fontWeight: 800, display: 'block', marginBottom: '4px', letterSpacing: '0.05em' }}>
              {isTamil ? 'மதிப்பெண்' : 'Score'}
            </span>
            <div style={{ fontSize: '30px', fontWeight: 900, color: '#FFC759' }}>
              {result.score} <span style={{ fontSize: '15px', color: '#94A3B8' }}>/ {result.totalMarks}</span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#151C33',
              border: '2.5px solid #000000',
              borderRadius: '14px',
              padding: '14px 12px',
              boxShadow: '3px 3px 0px #000000',
            }}
          >
            <span style={{ fontSize: '11px', color: '#94A3B8', textTransform: 'uppercase', fontWeight: 800, display: 'block', marginBottom: '4px', letterSpacing: '0.05em' }}>
              {isTamil ? 'துல்லியம்' : 'Accuracy'}
            </span>
            <div style={{ fontSize: '30px', fontWeight: 900, color: result.accuracyPct >= 70 ? '#4ADE80' : '#FFC759' }}>
              {result.accuracyPct}%
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#151C33',
              border: '2.5px solid #000000',
              borderRadius: '14px',
              padding: '14px 12px',
              boxShadow: '3px 3px 0px #000000',
            }}
          >
            <span style={{ fontSize: '11px', color: '#94A3B8', textTransform: 'uppercase', fontWeight: 800, display: 'block', marginBottom: '4px', letterSpacing: '0.05em' }}>
              {isTamil ? 'செலவழித்த நேரம்' : 'Time Spent'}
            </span>
            <div style={{ fontSize: '26px', fontWeight: 900, color: '#38BDF8', marginTop: '4px' }}>
              {timeFormatted}
            </div>
          </div>
        </div>

        {/* Secondary metric pill bar */}
        <div
          style={{
            marginTop: '18px',
            padding: '12px 14px',
            backgroundColor: '#0B101E',
            border: '2px solid #000000',
            borderRadius: '12px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '10px',
            fontSize: '12px',
            fontWeight: 700,
            color: '#CBD5E1',
          }}
        >
          <span>
            {isTamil ? 'முயற்சித்தவை:' : 'Attempted:'} <strong style={{ color: '#F8FAFC' }}>{result.attemptedCount}</strong>
          </span>
          <span>
            {isTamil ? 'சரியானவை:' : 'Correct:'} <strong style={{ color: '#4ADE80' }}>{result.correctCount}</strong>
          </span>
          <span>
            {isTamil ? 'தவறானவை:' : 'Incorrect:'} <strong style={{ color: '#F87171' }}>{result.incorrectCount}</strong>
          </span>
          <span>
            {isTamil ? 'தவிர்த்தவை:' : 'Skipped:'} <strong style={{ color: '#94A3B8' }}>{result.skippedCount}</strong>
          </span>
        </div>
      </div>

      {/* TOPIC-WISE PERFORMANCE DIAGNOSIS */}
      <div style={{ marginBottom: '28px' }}>
        <h3 style={{ fontSize: '13px', fontWeight: 900, color: 'var(--text-secondary, #CBD5E1)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '12px' }}>
          {isTamil ? 'பாட வாரியான கண்டறிதல்' : 'Topic-Wise Mastery Breakdown'}
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {result.topicPerformance.map((tp, idx) => {
            const isHigh = tp.accuracyPct >= 80;
            const isMedium = tp.accuracyPct >= 50 && tp.accuracyPct < 80;
            const barColor = isHigh ? '#4ADE80' : isMedium ? '#FFC759' : '#F87171';

            return (
              <div
                key={idx}
                className="codedex-card"
                style={{
                  backgroundColor: '#151C33',
                  border: '2.5px solid #000000',
                  borderLeft: `6px solid ${barColor}`,
                  borderRadius: '14px',
                  padding: '14px 16px',
                  boxShadow: '4px 4px 0px #000000',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px' }}>
                  <span style={{ fontSize: '13.5px', fontWeight: 800, color: '#F8FAFC' }}>
                    {isTamil ? tp.topicTa : tp.topicEn}
                  </span>
                  <span
                    className="codedex-pill"
                    style={{
                      backgroundColor: '#0B101E',
                      border: '2px solid #000000',
                      color: barColor,
                      fontSize: '12px',
                      fontWeight: 900,
                      padding: '2px 8px',
                    }}
                  >
                    {tp.accuracyPct}%
                  </span>
                </div>

                {/* Progress bar */}
                <div
                  style={{
                    width: '100%',
                    height: '10px',
                    backgroundColor: '#0B101E',
                    border: '2px solid #000000',
                    borderRadius: '999px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${tp.accuracyPct}%`,
                      height: '100%',
                      backgroundColor: barColor,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* NEXT REVISION & STUDY PRIORITIES */}
      <div
        style={{
          backgroundColor: 'var(--codedex-surface, #0E1424)',
          border: '3px solid #000000',
          borderLeft: '6px solid #F87171',
          borderRadius: '18px',
          padding: '20px',
          marginBottom: '28px',
          boxShadow: '6px 6px 0px #000000',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <span style={{ fontSize: '18px' }}>🎯</span>
          <h3 style={{ fontSize: '15px', fontWeight: 900, color: '#F8FAFC', margin: 0 }}>
            {isTamil ? 'அடுத்த முன்னுரிமைப் பணிகள் (Actionable Priorities)' : 'Next Recommended Study Priorities'}
          </h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {(isTamil ? result.nextPrioritiesTa : result.nextPrioritiesEn).map((priority, pIdx) => (
            <div
              key={pIdx}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                padding: '10px 12px',
                backgroundColor: '#151C33',
                border: '2px solid #000000',
                borderRadius: '12px',
                fontSize: '13px',
                fontWeight: 600,
                color: '#E2E8F0',
                lineHeight: 1.5,
              }}
            >
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '8px',
                  backgroundColor: '#FFC759',
                  border: '2px solid #000000',
                  color: '#000000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  fontWeight: 900,
                  flexShrink: 0,
                  marginTop: '1px',
                }}
              >
                {pIdx + 1}
              </div>
              <span style={{ color: '#F8FAFC' }}>{priority}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {/* Stage 20: Forensic Audit & 30-Day Rank Booster Protocol Trigger */}
        <button
          onClick={() => openMockArena(result.mockId)}
          className="codedex-btn codedex-btn-green"
          style={{
            width: '100%',
            minHeight: '50px',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: 900,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <Sparkles size={18} />
          <span>{isTamil ? 'தடயவியல் அறிக்கை & 30-நாள் நெறிமுறை 🔬' : 'Forensic Mark Bleed Audit & 30-Day Protocol 🔬'}</span>
        </button>

        <button
          onClick={() => setIsScorecardOpen(true)}
          className="codedex-btn codedex-btn-gold"
          style={{
            width: '100%',
            minHeight: '48px',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: 900,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <Award size={18} />
          <span>{isTamil ? 'மாநில ரேங்க் ஸ்கோர்கார்டைப் பகிர்க 🏆' : 'Share State Rank Scorecard 🏆'}</span>
        </button>

        <button
          onClick={() => {
            const weakestTopics = [...result.topicPerformance]
              .sort((a, b) => a.accuracyPct - b.accuracyPct)
              .slice(0, 2);
            const focusLabelEn = weakestTopics.map((t) => t.topicEn).join(' + ') || 'Weak Units';
            const focusLabelTa = weakestTopics.map((t) => t.topicTa).join(' + ') || 'பலவீனமான பாடங்கள்';
            startPracticeSession({
              mode: 'WEAKNESS',
              titleEn: `Weak-Unit Auto-Drill: ${focusLabelEn}`,
              titleTa: `பலவீனப் பாடம் விரைவுப் பயிற்சி: ${focusLabelTa}`,
              questionCount: 6,
            });
          }}
          className="codedex-btn codedex-btn-gold"
          style={{
            width: '100%',
            minHeight: '48px',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: 900,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <Sparkles size={18} />
          <span>{isTamil ? '⚡ பலவீனமான 2 பாடங்களை உடனே சரிசெய் (10-நிமிட பயிற்சி)' : '⚡ Fix My Weakest 2 Topics (10-Min Auto-Drill)'}</span>
        </button>

        <button
          onClick={() => {
            startPracticeSession({
              mode: 'RETRY_MISTAKES',
              titleEn: 'Review Missed Questions',
              titleTa: 'தவறவிட்ட வினாக்களை மீண்டும் செய்க',
              questionCount: 4,
            });
          }}
          className="codedex-btn"
          style={{
            width: '100%',
            minHeight: '48px',
            borderRadius: '12px',
            backgroundColor: '#EF4444',
            border: '2.5px solid #000000',
            boxShadow: '4px 4px 0px #000000',
            color: '#FFFFFF',
            fontSize: '14px',
            fontWeight: 900,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <span>🔄</span>
          <span>{isTamil ? 'தவறவிட்ட வினாக்களை மீண்டும் பயிற்சி செய்க' : 'Practice Missed Concepts'}</span>
        </button>

        <button
          onClick={() => setScreen('practice')}
          className="codedex-btn codedex-btn-dark"
          style={{
            width: '100%',
            minHeight: '48px',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: 800,
          }}
        >
          {isTamil ? 'பயிற்சி முகப்பிற்குத் திரும்பு' : 'Back to Practice Hub'}
        </button>
      </div>

      <SocialScorecardModal
        isOpen={isScorecardOpen}
        onClose={() => setIsScorecardOpen(false)}
        testTitleEn={result.titleEn}
        testTitleTa={result.titleTa}
        score={result.score}
        totalMarks={result.totalMarks}
        accuracyPct={result.accuracyPct}
        timeSpentSeconds={result.timeSpentSeconds}
      />
    </div>
  );
};
