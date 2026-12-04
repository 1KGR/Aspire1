import React, { useState, useEffect } from 'react';
import { Sparkles, Send, X, HelpCircle, Zap, ShieldAlert, Award } from 'lucide-react';
import { arcadeAudio } from '../../services/arcadeAudioService';
import { mascotAiService, MascotDialogue } from '../../services/mascotAiService';
import { gamificationService, GamificationState } from '../../services/gamificationService';
import { UILanguage } from '../../types';

export type MascotState = 'idle' | 'talking' | 'celebrating' | 'thinking' | 'sleeping';

interface ArivuMascotProps {
  currentScreen?: string;
  uiLanguage: UILanguage;
  mode?: 'floating' | 'embedded';
  onOpenAiTeacher?: () => void;
}

export const ArivuMascot: React.FC<ArivuMascotProps> = ({
  currentScreen = 'home',
  uiLanguage,
  mode = 'floating',
  onOpenAiTeacher,
}) => {
  const isTamil = uiLanguage === 'ta';
  const [mascotState, setMascotState] = useState<MascotState>('idle');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [gameState, setGameState] = useState<GamificationState>(gamificationService.getState());
  const [dialogue, setDialogue] = useState<MascotDialogue>(mascotAiService.getContextWisdom(currentScreen));
  const [userQuery, setUserQuery] = useState<string>('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [hasPokedToday, setHasPokedToday] = useState<boolean>(false);

  useEffect(() => {
    const unsub = gamificationService.subscribe(setGameState);
    return () => unsub();
  }, []);

  useEffect(() => {
    setDialogue(mascotAiService.getContextWisdom(currentScreen));
  }, [currentScreen]);

  const handleMascotClick = () => {
    arcadeAudio.play('mascotChirp');
    arcadeAudio.haptic('light');

    if (!isOpen) {
      setIsOpen(true);
      setMascotState('talking');
      setTimeout(() => {
        setMascotState('idle');
      }, 1500);

      if (!hasPokedToday) {
        gamificationService.addXp(10, isTamil ? 'அறிவுடன் முதல் உரையாடல்' : 'Daily Mascot Check-in');
        setHasPokedToday(true);
      }
    } else {
      setIsOpen(false);
      setMascotState('idle');
    }
  };

  const handleTriggerAction = async (action: 'explain' | 'boss_pyq' | 'motivation') => {
    arcadeAudio.play('buttonPress');
    arcadeAudio.haptic('medium');
    setIsAiLoading(true);
    setMascotState('thinking');
    setAiResponse(null);

    try {
      const reply = await mascotAiService.triggerQuickAction(action, currentScreen, isTamil ? 'ta' : 'en');
      setAiResponse(reply);
      setMascotState('talking');
      arcadeAudio.play(action === 'boss_pyq' ? 'fanfare' : 'pop');
      gamificationService.addXp(15, `Google Flow: ${action}`);
    } catch {
      setAiResponse(
        isTamil
          ? 'மன்னிக்கவும் தோழா! நெட்வொர்க் சற்று மெதுவாக உள்ளது. மீண்டும் ஒருமுறை முயலுங்கள்!'
          : 'Network timeout! Please try again in a moment!'
      );
      setMascotState('idle');
    } finally {
      setIsAiLoading(false);
      setTimeout(() => {
        setMascotState('idle');
      }, 3500);
    }
  };

  const handleAskArivu = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuery.trim() || isAiLoading) return;

    arcadeAudio.play('buttonPress');
    setIsAiLoading(true);
    setMascotState('thinking');
    setAiResponse(null);

    try {
      const reply = await mascotAiService.askArivu(
        userQuery,
        `Current Screen: ${currentScreen}`,
        isTamil ? 'ta' : 'en'
      );
      setAiResponse(reply);
      setMascotState('talking');
      arcadeAudio.play('fanfare');
      gamificationService.addXp(20, isTamil ? 'AI சந்தேகம் தீர்வு' : 'Doubt Resolved');
    } catch {
      setAiResponse(
        isTamil
          ? 'மன்னிக்கவும் தோழா! நெட்வொர்க் சற்று மெதுவாக உள்ளது. மீண்டும் ஒருமுறை முயலுங்கள்!'
          : 'Network timeout! Please try asking again in a moment!'
      );
      setMascotState('idle');
    } finally {
      setIsAiLoading(false);
      setTimeout(() => {
        setMascotState('idle');
      }, 3500);
    }
  };

  const level = gameState.level;

  const getMascotTitle = () => {
    if (level >= 5) return 'COLLECTOR 👑';
    if (level >= 4) return 'DEP-COLL';
    if (level >= 3) return 'SUB-COLL';
    if (level >= 2) return 'VAO TRACK';
    return 'LVL 1 ASPIRANT';
  };

  return (
    <div
      style={
        mode === 'floating'
          ? {
              position: 'fixed',
              bottom: '84px',
              right: '20px',
              zIndex: 9999,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              pointerEvents: 'auto',
            }
          : {
              position: 'relative',
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
            }
      }
    >
      {/* Interactive Speech Bubble & Micro-Dialog */}
      {isOpen && (
        <div
          style={{
            width: '340px',
            maxWidth: 'calc(100vw - 36px)',
            marginBottom: '12px',
            padding: '16px',
            borderRadius: '20px',
            border: '3px solid #000000',
            background: 'var(--surface-card, #121217)',
            color: 'var(--text-primary, #FFFFFF)',
            boxShadow: '6px 6px 0px #000000',
            position: 'relative',
            boxSizing: 'border-box',
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '8px',
              marginBottom: '10px',
              borderBottom: '2px solid rgba(128, 128, 128, 0.2)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '18px' }}>🦉</span>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  color: '#0284C7',
                }}
              >
                {isTamil ? 'அறிவு • GOOGLE FLOW COMPANION' : 'ARIVU • GOOGLE FLOW COMPANION'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                arcadeAudio.play('click');
                setIsOpen(false);
                setMascotState('idle');
              }}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-muted, #888888)',
                padding: '4px',
              }}
              aria-label="Close speech bubble"
            >
              <X size={16} />
            </button>
          </div>

          {/* Context Quote / Dynamic Dialogue */}
          <div
            style={{
              padding: '10px 12px',
              borderRadius: '12px',
              border: '2px solid #000000',
              background: '#FEF3C7',
              color: '#000000',
              fontSize: '12px',
              fontWeight: 600,
              lineHeight: 1.5,
              marginBottom: '10px',
            }}
          >
            <div style={{ fontStyle: 'italic' }}>"{isTamil ? dialogue.quoteTa : dialogue.quoteEn}"</div>
            <div style={{ fontSize: '10px', fontWeight: 800, opacity: 0.75, marginTop: '4px', textAlign: 'right' }}>
              — {dialogue.source}
            </div>
          </div>

          {/* Codédex-Style Google Flow Quick Action Chips */}
          <div style={{ display: 'flex', gap: '6px', marginBottom: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              disabled={isAiLoading}
              onClick={() => handleTriggerAction('explain')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '5px 9px',
                fontSize: '11px',
                fontWeight: 800,
                borderRadius: '8px',
                border: '1.5px solid #000000',
                background: '#E0F2FE',
                color: '#0369A1',
                boxShadow: '1.5px 1.5px 0px #000000',
                cursor: 'pointer',
              }}
            >
              <Zap size={11} />
              <span>{isTamil ? '30வி சுருக்கம்' : '30s Summary'}</span>
            </button>
            <button
              type="button"
              disabled={isAiLoading}
              onClick={() => handleTriggerAction('boss_pyq')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '5px 9px',
                fontSize: '11px',
                fontWeight: 800,
                borderRadius: '8px',
                border: '1.5px solid #000000',
                background: '#FEE2E2',
                color: '#991B1B',
                boxShadow: '1.5px 1.5px 0px #000000',
                cursor: 'pointer',
              }}
            >
              <ShieldAlert size={11} />
              <span>{isTamil ? 'Boss PYQ சவால்' : 'Boss PYQ'}</span>
            </button>
            <button
              type="button"
              disabled={isAiLoading}
              onClick={() => handleTriggerAction('motivation')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '5px 9px',
                fontSize: '11px',
                fontWeight: 800,
                borderRadius: '8px',
                border: '1.5px solid #000000',
                background: '#FEF3C7',
                color: '#92400E',
                boxShadow: '1.5px 1.5px 0px #000000',
                cursor: 'pointer',
              }}
            >
              <Award size={11} />
              <span>{isTamil ? 'உற்சாக மூட்டு' : 'Spark'}</span>
            </button>
          </div>

          {/* AI Response Display */}
          {aiResponse && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: '12px',
                border: '2px solid #000000',
                background: '#ECFDF5',
                color: '#064E3B',
                fontSize: '12px',
                fontWeight: 700,
                lineHeight: 1.5,
                marginBottom: '10px',
                whiteSpace: 'pre-line',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '11px',
                  fontWeight: 900,
                  color: '#059669',
                  marginBottom: '4px',
                }}
              >
                <Sparkles size={13} />
                <span>{isTamil ? 'அறிவுவின் Google Flow பதில்:' : 'Arivu\'s Google Flow Answer:'}</span>
              </div>
              <div>{aiResponse}</div>
            </div>
          )}

          {/* Quick AI Micro-Question Input */}
          <form onSubmit={handleAskArivu} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <input
              type="text"
              value={userQuery}
              onChange={(e) => setUserQuery(e.target.value)}
              placeholder={isTamil ? 'சந்தேகத்தை தட்டச்சு செய்யுங்கள்...' : 'Ask Arivu any syllabus doubt...'}
              style={{
                flex: 1,
                padding: '8px 12px',
                fontSize: '12px',
                borderRadius: '10px',
                border: '2px solid #000000',
                background: 'var(--surface-elevated, #181820)',
                color: 'var(--text-primary, #FFFFFF)',
                outline: 'none',
              }}
              disabled={isAiLoading}
            />
            <button
              type="submit"
              disabled={isAiLoading || !userQuery.trim()}
              style={{
                padding: '8px 12px',
                borderRadius: '10px',
                border: '2px solid #000000',
                background: '#F59E0B',
                color: '#000000',
                fontWeight: 900,
                fontSize: '12px',
                boxShadow: '2px 2px 0px #000000',
                cursor: 'pointer',
                opacity: isAiLoading || !userQuery.trim() ? 0.5 : 1,
              }}
              aria-label="Send query"
            >
              {isAiLoading ? '⏳' : <Send size={13} />}
            </button>
          </form>

          {/* Footer CTAs */}
          {onOpenAiTeacher && (
            <div
              style={{
                marginTop: '10px',
                paddingTop: '8px',
                borderTop: '1px solid rgba(128, 128, 128, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenAiTeacher();
                }}
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '11px',
                  fontWeight: 800,
                  color: '#0284C7',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <HelpCircle size={12} />
                <span>{isTamil ? 'முழு AI வகுப்பறைக்குச் செல்' : 'Open Full AI Classroom'}</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* The Animated Mascot Avatar Character with Tamagotchi Evolution */}
      <div
        className="arivu-avatar-button"
        onClick={handleMascotClick}
        role="button"
        tabIndex={0}
        aria-label="Arivu the Mascot"
        style={{
          position: 'relative',
          cursor: 'pointer',
          userSelect: 'none',
          transition: 'transform 0.2s ease',
          touchAction: 'manipulation',
        }}
      >
        {/* Glow halo behind mascot (grows more celestial as level rises) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '999px',
            background: level >= 4 ? 'rgba(245, 158, 11, 0.55)' : 'rgba(245, 158, 11, 0.35)',
            filter: level >= 4 ? 'blur(16px)' : 'blur(10px)',
            zIndex: -1,
          }}
        />

        {/* Mascot SVG Illustration (Tactile Neo-Brutalist Owl with Evolution) */}
        <svg
          width="78"
          height="84"
          viewBox="0 0 100 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: 'drop-shadow(4px 4px 0px #000000)' }}
        >
          {/* Thinking Lightbulb Spark */}
          {mascotState === 'thinking' && (
            <g>
              <circle cx="50" cy="10" r="8" fill="#FEF08A" stroke="#000000" strokeWidth="2.5" />
              <path d="M47 16H53" stroke="#000000" strokeWidth="2.5" />
              <line x1="50" y1="0" x2="50" y2="2" stroke="#F59E0B" strokeWidth="2.5" />
              <line x1="39" y1="5" x2="42" y2="7" stroke="#F59E0B" strokeWidth="2.5" />
              <line x1="61" y1="5" x2="58" y2="7" stroke="#F59E0B" strokeWidth="2.5" />
            </g>
          )}

          {/* Celebratory Stars */}
          {mascotState === 'celebrating' && (
            <g>
              <path d="M15 25L17 20L22 22L17 25L15 30L13 25L8 22L13 20L15 25Z" fill="#F59E0B" stroke="#000" strokeWidth="1.5" />
              <path d="M85 25L87 20L92 22L87 25L85 30L83 25L78 22L83 20L85 25Z" fill="#06B6D4" stroke="#000" strokeWidth="1.5" />
            </g>
          )}

          {/* IAS / Scholar Mortarboard Cap */}
          <polygon
            points="50,16 88,28 50,40 12,28"
            fill={level >= 4 ? '#0F172A' : '#1E293B'}
            stroke="#000000"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M32 34V46C32 46 40 52 50 52C60 52 68 46 68 46V34"
            fill="#0F172A"
            stroke="#000000"
            strokeWidth="3.5"
          />

          {/* Level 4-5 Collector Golden IAS Ashok Crest on Cap */}
          {level >= 4 && (
            <g>
              <circle cx="50" cy="27" r="4.5" fill="#F59E0B" stroke="#000000" strokeWidth="1.5" />
              <polygon points="50,22 52,25 55,25 53,27 54,30 50,28 46,30 47,27 45,25 48,25" fill="#FEF08A" />
            </g>
          )}

          {/* Golden Tassel */}
          <line x1="50" y1="28" x2="80" y2="35" stroke={level >= 3 ? '#F59E0B' : '#E2E8F0'} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="80" cy="38" r="3.5" fill={level >= 3 ? '#F59E0B' : '#94A3B8'} stroke="#000000" strokeWidth="2" />

          {/* Owl Body */}
          <ellipse
            cx="50"
            cy="70"
            rx="36"
            ry="33"
            fill="#F59E0B"
            stroke="#000000"
            strokeWidth="3.5"
          />

          {/* Owl Wings */}
          <path
            d={
              mascotState === 'celebrating'
                ? 'M14 62C6 50 10 38 18 48'
                : 'M15 65C10 72 12 84 22 84'
            }
            fill="#D97706"
            stroke="#000000"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d={
              mascotState === 'celebrating'
                ? 'M86 62C94 50 90 38 82 48'
                : 'M85 65C90 72 88 84 78 84'
            }
            fill="#D97706"
            stroke="#000000"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Level >= 4: Holding Golden Feather Quill Pen in Right Wing */}
          {level >= 4 && (
            <g transform="translate(74, 52) rotate(25)">
              <path d="M0 25 L4 0 L8 25 Z" fill="#FEF08A" stroke="#000000" strokeWidth="1.5" />
              <line x1="4" y1="0" x2="4" y2="30" stroke="#000000" strokeWidth="1.5" />
            </g>
          )}

          {/* Belly Feather Bib */}
          <ellipse
            cx="50"
            cy="75"
            rx="22"
            ry="20"
            fill="#FEF3C7"
            stroke="#000000"
            strokeWidth="3"
          />

          {/* Big Spectacles Frame */}
          <circle cx="36" cy="62" r="14" fill="#FFFFFF" stroke={level >= 3 ? '#0284C7' : '#0369A1'} strokeWidth="3.5" />
          <circle cx="64" cy="62" r="14" fill="#FFFFFF" stroke={level >= 3 ? '#0284C7' : '#0369A1'} strokeWidth="3.5" />
          <path d="M50 62H52" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />

          {/* Expressive Eyes / Pupils */}
          {mascotState === 'sleeping' ? (
            <>
              <path d="M29 64C33 60 39 60 43 64" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
              <path d="M57 64C61 60 67 60 71 64" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx={mascotState === 'thinking' ? '33' : '36'} cy="62" r="6" fill="#000000" />
              <circle cx={mascotState === 'thinking' ? '32' : '34'} cy="60" r="2" fill="#FFFFFF" />
              <circle cx={mascotState === 'thinking' ? '61' : '64'} cy="62" r="6" fill="#000000" />
              <circle cx={mascotState === 'thinking' ? '60' : '62'} cy="60" r="2" fill="#FFFFFF" />
            </>
          )}

          {/* Cute Orange Beak */}
          <polygon
            points={
              mascotState === 'talking'
                ? '50,68 44,78 56,78'
                : '50,69 45,76 55,76'
            }
            fill="#EA580C"
            stroke="#000000"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Feet */}
          <path d="M38 103V106M42 103V106M46 103V106" stroke="#000000" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M54 103V106M58 103V106M62 103V106" stroke="#000000" strokeWidth="3.5" strokeLinecap="round" />
        </svg>

        {/* Status Bubble Badge with Pixel Font Evolution Title */}
        <div
          className="codedex-pixel"
          style={{
            position: 'absolute',
            top: '-6px',
            right: '-6px',
            padding: '3px 8px',
            borderRadius: '999px',
            border: '2px solid #000000',
            background: level >= 4 ? '#F59E0B' : '#10B981',
            color: level >= 4 ? '#000000' : '#FFFFFF',
            fontWeight: 900,
            fontSize: '8px',
            boxShadow: '2px 2px 0px #000000',
            whiteSpace: 'nowrap',
          }}
        >
          {getMascotTitle()}
        </div>
      </div>
    </div>
  );
};
