import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, Sparkles, Languages, CheckCircle2, XCircle, Loader2, ArrowRight, RotateCcw, Brain } from 'lucide-react';
import { studyAiService } from '../../services/studyAiService';
import { GroqGeneratedQuestion } from '../../../server/services/groqServerService';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { triggerNeonBurst } from '../common/NeonBurstFX';

interface DailyAiTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTrack?: string;
}

const DAILY_TRACKS = [
  { id: 'mixed', labelEn: "Today's Mixed TNPSC", labelTa: 'இன்றைய கலப்பு TNPSC', subject: 'TNPSC General Studies', unit: 'Unit 5 & Unit 8', topic: 'Indian Polity, TN Heritage & Current Affairs' },
  { id: 'tamil', labelEn: 'General Tamil (பொதுத்தமிழ்)', labelTa: 'பொதுத்தமிழ் (இலக்கணம்)', subject: 'General Tamil', unit: 'Part A Eligibility', topic: 'இலக்கணம், திருக்குறள் & தமிழ் அறிஞர்கள்' },
  { id: 'unit89', labelEn: 'Unit 8 & 9 (TN Admin)', labelTa: 'அலகு 8 & 9 (தமிழ்நாடு)', subject: 'TN History & Admin', unit: 'Unit 8 & Unit 9', topic: 'Tamil Nadu Welfare Schemes, Social Justice & Freedom Struggle' },
  { id: 'polity', labelEn: 'Indian Polity', labelTa: 'இந்திய அரசியலமைப்பு', subject: 'Indian Polity', unit: 'Unit 5', topic: 'Fundamental Rights, Parliament, Judiciary & Panchayat Raj' },
  { id: 'ca', labelEn: 'Current Affairs & Schemes', labelTa: 'நடப்பு நிகழ்வுகள் & திட்டங்கள்', subject: 'Current Affairs', unit: 'Unit 9 & GK', topic: 'Tamil Nadu Budget, Flagship Schemes & National Affairs' },
];

export const DailyAiTestModal: React.FC<DailyAiTestModalProps> = ({ isOpen, onClose, initialTrack = 'mixed' }) => {
  const { uiLanguage, openAiTeacher, addXp } = useApp();
  const [lang, setLang] = useState<'en' | 'ta'>(uiLanguage === 'ta' ? 'ta' : 'en');
  const [selectedTrack, setSelectedTrack] = useState<string>(initialTrack);
  const [questions, setQuestions] = useState<GroqGeneratedQuestion[]>([]);
  const [sourceLabel, setSourceLabel] = useState<string>('GROQ_AI');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const isTa = lang === 'ta';

  const loadQuiz = useCallback(async (trackId: string) => {
    const track = DAILY_TRACKS.find((t) => t.id === trackId) || DAILY_TRACKS[0];
    setIsLoading(true);
    setQuestions([]);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);

    try {
      const res = await studyAiService.generateQuiz({
        subject: track.subject,
        unit: track.unit,
        topic: track.topic,
        count: 5,
        difficulty: 'MEDIUM',
      });
      setQuestions(res.questions || []);
      setSourceLabel(res.source === 'GROQ_AI' ? res.modelUsed || 'Live AI' : 'Curriculum Bank');
    } catch (err) {
      console.warn('[DailyAiTestModal] Quiz generation error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      loadQuiz(selectedTrack);
    }
  }, [isOpen, selectedTrack, loadQuiz]);

  if (!isOpen || typeof document === 'undefined') return null;

  const currentQ = questions[currentIndex];
  const isAnswered = selectedOption !== null;

  const handleSelectOption = (idx: number) => {
    if (isAnswered || !currentQ) return;
    setSelectedOption(idx);
    const isCorrect = idx === currentQ.correctIndex;
    if (isCorrect) {
      setScore((s) => s + 1);
      arcadeAudio.play('correct');
      addXp(10);
    } else {
      arcadeAudio.play('incorrect');
    }
  };

  const handleNext = () => {
    arcadeAudio.play('click');
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
      if (score >= Math.ceil(questions.length * 0.6)) {
        arcadeAudio.play('levelUp');
        triggerNeonBurst({ count: 32, sound: false });
      }
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Live AI Daily Test"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: 'rgba(0, 0, 0, 0.80)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '780px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          background: 'var(--bg-surface)',
          color: 'var(--text-primary)',
          border: '2.5px solid #000000',
          borderRadius: '20px',
          boxShadow: '8px 8px 0px #000000',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 22px',
            background: 'var(--bg-elevated)',
            borderBottom: '2px solid #000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'var(--codedex-gold)',
                color: '#111114',
                border: '1.5px solid #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Sparkles size={19} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <h2 className="font-headline" style={{ margin: 0, fontSize: '17px', fontWeight: 800 }}>
                  {isTa ? 'தினசரி AI தேர்வு (Live Daily Test)' : 'Live AI Daily Test'}
                </h2>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '6px',
                    background: 'var(--status-success-bg)',
                    color: 'var(--codedex-green)',
                    border: '1px solid var(--status-success-border)',
                  }}
                >
                  {sourceLabel}
                </span>
              </div>
              <p style={{ margin: '2px 0 0', fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                {isTa
                  ? 'ஒரே கிளிக்கில் தமிழ் ↔ English மொழி மாற்றத்துடன்'
                  : 'Fresh bilingual TNPSC questions with instant AI explanations'}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Instant Bilingual Switcher */}
            <button
              onClick={() => {
                arcadeAudio.play('toggle');
                setLang((l) => (l === 'en' ? 'ta' : 'en'));
              }}
              className="codedex-btn"
              style={{
                padding: '6px 12px',
                borderRadius: '10px',
                background: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                border: '1.5px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                fontSize: '11.5px',
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
              title="Toggle question language between Tamil and English"
            >
              <Languages size={14} style={{ color: 'var(--accent-gold)' }} />
              <span>{isTa ? 'தமிழ் → EN' : 'EN → தமிழ்'}</span>
            </button>

            <button
              onClick={onClose}
              className="codedex-btn"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'var(--bg-secondary)',
                color: 'var(--text-secondary)',
                border: '1.5px solid #000000',
                boxShadow: '2px 2px 0px #000000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-label="Close Live AI Daily Test"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Track Selector Strip */}
        <div
          style={{
            padding: '10px 22px',
            background: 'var(--bg-secondary)',
            borderBottom: '1.5px solid #000000',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          {DAILY_TRACKS.map((track) => {
            const active = selectedTrack === track.id;
            return (
              <button
                key={track.id}
                onClick={() => {
                  arcadeAudio.play('pop');
                  setSelectedTrack(track.id);
                }}
                className="codedex-btn"
                style={{
                  padding: '5px 12px',
                  borderRadius: '8px',
                  fontSize: '11.5px',
                  fontWeight: active ? 800 : 600,
                  background: active ? 'var(--codedex-gold)' : 'var(--bg-surface)',
                  color: active ? '#111114' : 'var(--text-secondary)',
                  border: '1.5px solid #000000',
                  boxShadow: active ? '2px 2px 0px #000000' : 'none',
                  lineHeight: 1.4,
                }}
              >
                {isTa ? track.labelTa : track.labelEn}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '22px' }}>
          {isLoading ? (
            <div style={{ textAlign: 'center', padding: '52px 16px' }}>
              <Loader2 size={32} className="animate-spin" style={{ color: 'var(--accent-gold)', margin: '0 auto 12px' }} />
              <p className="font-headline" style={{ fontSize: '15px', fontWeight: 800, margin: '0 0 4px' }}>
                {isTa ? 'AI உங்கள் தினசரி வினாக்களை உருவாக்குகிறது...' : 'Synthesizing your Daily TNPSC Quiz...'}
              </p>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0 }}>
                {isTa ? 'சமச்சீர் & முந்தைய வினாக்கள் அடிப்படையில்' : 'Grounded on Samacheer Kalvi & TNPSC Official Syllabus'}
              </p>
            </div>
          ) : isFinished ? (
            <div style={{ textAlign: 'center', padding: '24px 12px' }}>
              <div style={{ fontSize: '42px', marginBottom: '10px' }}>
                {score >= 4 ? '🏆' : score >= 2 ? '🎯' : '📘'}
              </div>
              <h3 className="font-headline" style={{ fontSize: '22px', fontWeight: 900, margin: '0 0 6px' }}>
                {isTa ? 'இன்றைய AI தேர்வு நிறைவடைந்தது!' : 'Daily AI Test Complete!'}
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: '0 0 20px' }}>
                {isTa
                  ? `மதிப்பெண்: ${score} / ${questions.length} (${Math.round((score / Math.max(1, questions.length)) * 100)}%)`
                  : `Score: ${score} / ${questions.length} (${Math.round((score / Math.max(1, questions.length)) * 100)}% Accuracy)`}
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => loadQuiz(selectedTrack)}
                  className="codedex-btn codedex-btn-gold"
                  style={{ padding: '10px 20px', borderRadius: '10px', fontSize: '12.5px', fontWeight: 800 }}
                >
                  <RotateCcw size={14} />
                  <span>{isTa ? 'புதிய AI தேர்வு' : 'Generate Fresh Set'}</span>
                </button>
                <button
                  onClick={onClose}
                  className="codedex-btn"
                  style={{
                    padding: '10px 20px',
                    borderRadius: '10px',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    background: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                    border: '2px solid #000000',
                  }}
                >
                  {isTa ? 'முகப்புக்குத் திரும்பு' : 'Back to Dashboard'}
                </button>
              </div>
            </div>
          ) : currentQ ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Progress Bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', fontWeight: 700 }}>
                <span className="font-mono" style={{ color: 'var(--accent-gold)' }}>
                  {isTa ? `வினா ${currentIndex + 1} / ${questions.length}` : `Question ${currentIndex + 1} of ${questions.length}`}
                </span>
                <span className="font-mono" style={{ color: 'var(--codedex-green)' }}>
                  {isTa ? `சரி: ${score}` : `Score: ${score}`}
                </span>
              </div>

              {/* Question Stem */}
              <div
                style={{
                  padding: '18px 20px',
                  borderRadius: '14px',
                  background: 'var(--bg-elevated)',
                  border: '2px solid #000000',
                  boxShadow: '3px 3px 0px #000000',
                }}
              >
                <p style={{ margin: 0, fontSize: '15px', fontWeight: 700, lineHeight: isTa ? 1.7 : 1.55 }}>
                  {isTa ? currentQ.questionTa || currentQ.questionEn : currentQ.questionEn}
                </p>
              </div>

              {/* Options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {(isTa && currentQ.optionsTa?.length ? currentQ.optionsTa : currentQ.optionsEn).map((opt, idx) => {
                  const isCorrect = idx === currentQ.correctIndex;
                  const isPicked = idx === selectedOption;
                  let bg = 'var(--bg-surface)';
                  let borderColor = '#000000';
                  let textColor = 'var(--text-primary)';

                  if (isAnswered) {
                    if (isCorrect) {
                      bg = 'var(--status-success-bg)';
                      borderColor = 'var(--codedex-green)';
                    } else if (isPicked) {
                      bg = 'var(--accent-crimson-subtle)';
                      borderColor = 'var(--codedex-red)';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswered}
                      className="practice-option-btn"
                      style={{
                        background: bg,
                        borderColor,
                        color: textColor,
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span
                          className="font-mono"
                          style={{
                            width: '26px',
                            height: '26px',
                            borderRadius: '7px',
                            background: 'var(--bg-secondary)',
                            border: '1.5px solid #000000',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '11px',
                            fontWeight: 800,
                            flexShrink: 0,
                          }}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span style={{ fontSize: '13.5px', fontWeight: 600, lineHeight: isTa ? 1.6 : 1.4 }}>{opt}</span>
                      </div>
                      {isAnswered && isCorrect && <CheckCircle2 size={18} style={{ color: 'var(--codedex-green)', flexShrink: 0 }} />}
                      {isAnswered && isPicked && !isCorrect && <XCircle size={18} style={{ color: 'var(--codedex-red)', flexShrink: 0 }} />}
                    </button>
                  );
                })}
              </div>

              {/* Instant AI Explanation + Ask AI Teacher */}
              {isAnswered && (
                <div
                  style={{
                    padding: '16px 18px',
                    borderRadius: '14px',
                    background: 'var(--bg-secondary)',
                    border: '2px solid #000000',
                    borderLeft: '5px solid var(--accent-gold)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--accent-gold)' }}>
                    💡 {isTa ? 'விளக்கம் (AI Explanation)' : 'Concept Explanation'}
                  </div>
                  <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)', lineHeight: isTa ? 1.65 : 1.5 }}>
                    {isTa ? currentQ.explanationTa || currentQ.explanationEn : currentQ.explanationEn}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', paddingTop: '4px' }}>
                    <button
                      onClick={() => {
                        onClose();
                        openAiTeacher({
                          entryPoint: 'PRACTICE_QUESTION',
                          subjectId: selectedTrack,
                          topicTitle: currentQ.questionEn,
                          questionText: `${currentQ.questionEn} (Correct: ${currentQ.optionsEn[currentQ.correctIndex]})`,
                        });
                      }}
                      className="codedex-btn"
                      style={{
                        padding: '6px 12px',
                        borderRadius: '8px',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        background: 'var(--bg-surface)',
                        color: 'var(--text-primary)',
                        border: '1.5px solid #000000',
                      }}
                    >
                      <Brain size={14} style={{ color: 'var(--accent-gold)' }} />
                      <span>{isTa ? 'AI ஆசிரியரிடம் கேட்க' : 'Deep Teach with AI'}</span>
                    </button>

                    <button
                      onClick={handleNext}
                      className="codedex-btn codedex-btn-gold"
                      style={{ padding: '8px 18px', borderRadius: '10px', fontSize: '12.5px', fontWeight: 800 }}
                    >
                      <span>{currentIndex + 1 < questions.length ? (isTa ? 'அடுத்த வினா' : 'Next Question') : (isTa ? 'முடிவுகளைப் பார்க்க' : 'Finish Quiz')}</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px 16px', color: 'var(--text-secondary)' }}>
              {isTa ? 'வினாக்களை ஏற்ற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.' : 'Unable to load questions. Click a track above to retry.'}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
