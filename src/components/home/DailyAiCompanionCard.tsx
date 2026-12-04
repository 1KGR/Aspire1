import React, { useState, useEffect } from 'react';
import { Sparkles, Volume2, VolumeX, Play, Brain, BookMarked, RefreshCw } from 'lucide-react';
import { studyAiService } from '../../services/studyAiService';
import { useApp } from '../../context/AppContext';
import { arcadeAudio } from '../../services/arcadeAudioService';

interface DailyAiCompanionCardProps {
  onOpenDailyTest: (track?: string) => void;
}

export const DailyAiCompanionCard: React.FC<DailyAiCompanionCardProps> = ({ onOpenDailyTest }) => {
  const { uiLanguage, mistakes, openAiTeacher, setScreen } = useApp();
  const isTamil = uiLanguage === 'ta';

  const focusTopic = mistakes[0]?.topicTitleEn || mistakes[0]?.concept || 'Article 32 Writs & Unit 8 Thirukkural Governance';
  const focusSubject = 'Indian Polity & Unit 8';

  const [briefText, setBriefText] = useState<string>('');
  const [engineLabel, setEngineLabel] = useState<string>('ASPIRE-TNPSC LLM');
  const [isLoadingBrief, setIsLoadingBrief] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const loadDailyBrief = async (force = false) => {
    const cacheKey = `aspire1_daily_ai_brief_${new Date().toDateString()}_${uiLanguage}`;
    if (!force && typeof sessionStorage !== 'undefined') {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        setBriefText(cached);
        return;
      }
    }

    setIsLoadingBrief(true);
    try {
      const res = await studyAiService.askAspireCustomLlm({
        prompt: focusTopic,
        subject: focusSubject,
        language: isTamil ? 'ta' : 'en',
      });
      const text = isTamil
        ? res.answerTa || res.answerEn || 'அரசியலமைப்பு சட்டப்பிரிவு 32 (உச்ச நீதிமன்றம்) மற்றும் 226 (உயர் நீதிமன்றம்) ஆகியவற்றுக்கு இடையேயான வேறுபாட்டை இன்று தெளிவாகப் பயிற்சி செய்யுங்கள்.'
        : res.answerEn || 'Focus today on distinguishing Article 32 (Supreme Court writs for Fundamental Rights) vs Article 226 (High Court writs for all legal rights) — a recurring TNPSC Group II trap.';
      setBriefText(text);
      if (res.modelUsed) {
        setEngineLabel(res.engineUsed === 'ASPIRE_LOCAL_LLM' ? 'LOCAL ASPIRE-LLM' : 'ASPIRE-TNPSC RAG');
      }
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem(cacheKey, text);
      }
    } catch {
      setBriefText(
        isTamil
          ? 'இன்றைய முக்கியப் பாடம்: சட்டப்பிரிவு 32 (அடிப்படை உரிமைகள்) மற்றும் 226 (அனைத்து சட்ட உரிமைகள்) வேறுபாடு + அலகு 8 திருக்குறள் அறவியல்.'
          : 'Today’s High-Yield Focus: Article 32 vs 226 writ scope + Unit 8 Thirukkural administrative ethics.'
      );
    } finally {
      setIsLoadingBrief(false);
    }
  };

  useEffect(() => {
    loadDailyBrief();
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [uiLanguage]);

  const handleToggleAudioBrief = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    arcadeAudio.play('click');
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(briefText);
    utterance.lang = isTamil ? 'ta-IN' : 'en-IN';
    utterance.rate = 0.96;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section
      aria-label="Daily AI Mentor & Live Test"
      style={{
        marginBottom: '22px',
        padding: '20px 22px',
        borderRadius: '18px',
        background: 'var(--card-bg)',
        border: '2px solid #000000',
        boxShadow: '4px 4px 0px #000000',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
      }}
    >
      {/* Top Row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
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
            <Sparkles size={18} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span className="font-headline" style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text-primary)' }}>
                {isTamil ? 'இன்றைய AI கற்பித்தல் & தினசரித் தேர்வு' : "Today's AI Mentor & Live Daily Test"}
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  padding: '2px 7px',
                  borderRadius: '6px',
                  background: 'var(--status-success-bg)',
                  color: 'var(--codedex-green)',
                  border: '1px solid var(--status-success-border)',
                }}
              >
                {engineLabel}
              </span>
            </div>
            <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
              {isTamil ? `கவனப் பகுதி: ${focusTopic}` : `Adaptive Focus: ${focusTopic}`}
            </span>
          </div>
        </div>

        {/* Audio Brief & Refresh Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={handleToggleAudioBrief}
            className="codedex-btn"
            style={{
              padding: '6px 12px',
              borderRadius: '9px',
              fontSize: '11.5px',
              fontWeight: 700,
              background: isSpeaking ? 'var(--accent-gold-subtle)' : 'var(--bg-secondary)',
              color: isSpeaking ? 'var(--accent-gold)' : 'var(--text-primary)',
              border: '1.5px solid #000000',
            }}
            title={isTamil ? 'ஆடியோ வடிவில் கேட்க' : 'Listen to Audio Brief'}
          >
            {isSpeaking ? <VolumeX size={14} /> : <Volume2 size={14} style={{ color: 'var(--accent-gold)' }} />}
            <span>{isSpeaking ? (isTamil ? 'நிறுத்து' : 'Stop Audio') : (isTamil ? 'ஒலி வடிவில் கேட்க' : 'Audio Brief')}</span>
          </button>

          <button
            onClick={() => {
              arcadeAudio.play('pop');
              loadDailyBrief(true);
            }}
            className="codedex-btn"
            style={{
              width: '34px',
              height: '34px',
              padding: 0,
              borderRadius: '9px',
              background: 'var(--bg-secondary)',
              color: 'var(--text-secondary)',
              border: '1.5px solid #000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            title="Refresh Daily AI Brief"
            aria-label="Refresh Daily AI Brief"
          >
            <RefreshCw size={14} className={isLoadingBrief ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* AI Teaching Brief Box */}
      <div
        style={{
          padding: '13px 16px',
          borderRadius: '12px',
          background: 'var(--bg-secondary)',
          border: '1.5px solid var(--border-medium)',
          borderLeft: '4px solid var(--accent-gold)',
          fontSize: '13px',
          color: 'var(--text-secondary)',
          lineHeight: isTamil ? 1.7 : 1.55,
        }}
      >
        {isLoadingBrief
          ? isTamil
            ? 'AI இன்றைய சிறப்புப் பாடக் குறிப்பைத் தயாரிக்கிறது...'
            : 'Preparing today’s personalized TNPSC teaching brief...'
          : briefText}
      </div>

      {/* Action Buttons Row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        <button
          onClick={() => {
            arcadeAudio.play('buttonPress');
            onOpenDailyTest('mixed');
          }}
          className="codedex-btn codedex-btn-gold"
          style={{
            padding: '9px 18px',
            borderRadius: '10px',
            fontSize: '12.5px',
            fontWeight: 800,
            border: '2px solid #000000',
            boxShadow: '2.5px 2.5px 0px #000000',
          }}
        >
          <Play size={14} fill="currentColor" />
          <span>{isTamil ? 'இன்றைய AI தேர்வு தொடங்கு (5 Qs)' : 'Start Live AI Daily Test'}</span>
        </button>

        <button
          onClick={() => {
            arcadeAudio.play('click');
            openAiTeacher({
              entryPoint: 'GLOBAL_ACTION',
              subjectId: 'polity',
              topicTitle: focusTopic,
            });
          }}
          className="codedex-btn"
          style={{
            padding: '9px 16px',
            borderRadius: '10px',
            fontSize: '12.5px',
            fontWeight: 700,
            background: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            border: '2px solid #000000',
            boxShadow: '2px 2px 0px #000000',
          }}
        >
          <Brain size={14} style={{ color: 'var(--codedex-cyan)' }} />
          <span>{isTamil ? 'AI ஆசிரியருடன் பேசு' : 'Ask AI Teacher (24/7)'}</span>
        </button>

        <button
          onClick={() => {
            arcadeAudio.play('click');
            setScreen('admin-tamil' as any);
          }}
          className="codedex-btn"
          style={{
            padding: '9px 16px',
            borderRadius: '10px',
            fontSize: '12.5px',
            fontWeight: 700,
            background: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            border: '2px solid #000000',
            boxShadow: '2px 2px 0px #000000',
          }}
        >
          <BookMarked size={14} style={{ color: 'var(--codedex-green)' }} />
          <span>{isTamil ? 'கலைச்சொற்கள் (Kalaichorkal)' : 'Kalaichorkal & Admin Tamil'}</span>
        </button>
      </div>
    </section>
  );
};
