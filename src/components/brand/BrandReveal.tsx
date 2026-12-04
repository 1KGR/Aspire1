import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  BrandRevealCanvas,
  calculateResponsiveComposition,
  ResponsiveComposition,
} from './BrandRevealCanvas';
import {
  calculateTimelineState,
  TOTAL_REVEAL_DURATION,
} from './brandRevealTimeline';
import {
  BrandRevealAudioController,
  BrandRevealAudioEvents,
  BrandRevealSoundEvent,
  AUDIO_TIMELINE_CUES,
} from './brandRevealAudio';
import './brandReveal.css';

export {
  BrandRevealAudioController,
  AUDIO_TIMELINE_CUES,
  calculateResponsiveComposition,
};
export type {
  BrandRevealAudioEvents,
  BrandRevealSoundEvent,
  ResponsiveComposition,
};

export interface BrandRevealProps {
  onComplete?: () => void;
  onStarTouch?: () => void;
  autoPlay?: boolean;
  audioController?: BrandRevealAudioController;
  audioEvents?: Partial<BrandRevealAudioEvents>;
  isMuted?: boolean;
  onMuteChange?: (muted: boolean) => void;
}

export const BrandReveal: React.FC<BrandRevealProps> = ({
  onComplete,
  onStarTouch,
  autoPlay = true,
  audioController: externalAudioController,
  audioEvents,
  isMuted: isMutedProp,
  onMuteChange,
}) => {
  const queryTime = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('time') : null;
  const isDebugMode = typeof window !== 'undefined' && (
    new URLSearchParams(window.location.search).get('debug') === '1' ||
    new URLSearchParams(window.location.search).get('qa') === '1' ||
    new URLSearchParams(window.location.search).get('controls') === '1' ||
    queryTime !== null
  );

  const initialTime = queryTime !== null ? parseFloat(queryTime) : 0;
  const initialPlaying = queryTime !== null ? false : autoPlay;

  const [currentTime, setCurrentTime] = useState<number>(initialTime);
  const [isPlaying, setIsPlaying] = useState<boolean>(initialPlaying);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  const [isScrubbing, setIsScrubbing] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(isMutedProp ?? true);

  const [isFadingOut, setIsFadingOut] = useState<boolean>(false);
  const realElapsedRef = useRef<number>(0);

  const lastTimeRef = useRef<number | null>(null);
  const animFrameIdRef = useRef<number | null>(null);
  const internalAudioControllerRef = useRef<BrandRevealAudioController | null>(null);

  // Speed multiplier for debug mode; in production non-linear cinema curve is used
  const speedMultiplier = 1.0;

  // Initialize or reference audio controller
  if (!externalAudioController && !internalAudioControllerRef.current) {
    internalAudioControllerRef.current = new BrandRevealAudioController({
      initialMuted: isMutedProp ?? true,
      prefersReducedMotion,
      events: {
        onStarTouch: () => {
          onStarTouch?.();
        },
        ...audioEvents,
      },
    });
  }
  const audioController = externalAudioController || internalAudioControllerRef.current!;

  // Keep events up to date
  useEffect(() => {
    audioController.setEvents({
      onStarTouch: () => {
        onStarTouch?.();
      },
      ...audioEvents,
    });
  }, [audioController, onStarTouch, audioEvents]);

  // Check prefers-reduced-motion
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const media = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(media.matches);
      audioController.setPrefersReducedMotion(media.matches);
      const listener = (e: MediaQueryListEvent) => {
        setPrefersReducedMotion(e.matches);
        audioController.setPrefersReducedMotion(e.matches);
      };
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    }
  }, [audioController]);

  // Clean disposal on unmount if internal controller
  useEffect(() => {
    return () => {
      if (internalAudioControllerRef.current) {
        internalAudioControllerRef.current.dispose();
        internalAudioControllerRef.current = null;
      }
    };
  }, []);

  const handleQuickEnter = useCallback(() => {
    setIsFadingOut(true);
    setTimeout(() => {
      setIsPlaying(false);
      setCurrentTime(TOTAL_REVEAL_DURATION);
      audioController.pause();
      audioController.updateTime(TOTAL_REVEAL_DURATION, false);
      onComplete?.();
    }, 220);
  }, [audioController, onComplete]);

  // Non-linear cinematic curve giving the sacred touch, bloom and logo reveal optimal visual impact
  const mapCinematicProgressToTimeline = useCallback((elapsedSec: number): number => {
    const TOTAL_CINEMATIC_SECONDS = 3.6;
    const p = Math.min(1.0, Math.max(0.0, elapsedSec / TOTAL_CINEMATIC_SECONDS));
    if (p <= 0.18) {
      // 0 to 0.65s: Ambient dust drifts & star condenses briskly
      const alpha = p / 0.18;
      return alpha * 3.5;
    } else if (p <= 0.42) {
      // 0.65s to 1.51s: Hand particles condense and rise gracefully
      const alpha = (p - 0.18) / (0.42 - 0.18);
      return 3.5 + alpha * (6.2 - 3.5);
    } else if (p <= 0.62) {
      // 1.51s to 2.23s (720ms): Sacred contact! Fingertip touches star apex, tight core flares
      const alpha = (p - 0.42) / (0.62 - 0.42);
      return 6.2 + alpha * (6.7 - 6.2);
    } else if (p <= 0.80) {
      // 2.23s to 2.88s (650ms): Golden radial light bloom & real logo emergence
      const alpha = (p - 0.62) / (0.80 - 0.62);
      return 6.7 + alpha * (7.6 - 6.7);
    } else {
      // 2.88s to 3.60s (720ms): Official Aspire1 logo locks into place, silky dissolve out
      const alpha = (p - 0.80) / (1.00 - 0.80);
      return 7.6 + alpha * (11.0 - 7.6);
    }
  }, []);

  // Animation Loop with timeline-synchronized audio event driving
  const tick = useCallback(
    (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const rawDelta = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      if (isDebugMode) {
        setCurrentTime((prev) => {
          const next = prev + rawDelta * speedMultiplier;
          if (next >= TOTAL_REVEAL_DURATION) {
            setIsPlaying(false);
            audioController.updateTime(TOTAL_REVEAL_DURATION, false);
            onComplete?.();
            return TOTAL_REVEAL_DURATION;
          }
          audioController.updateTime(next, true);
          return next;
        });
      } else {
        realElapsedRef.current += rawDelta;
        const currentElapsed = realElapsedRef.current;

        // Trigger smooth dissolve 450ms before completion
        if (currentElapsed >= 3.15) {
          setIsFadingOut(true);
        }

        if (currentElapsed >= 3.6) {
          setIsPlaying(false);
          audioController.updateTime(TOTAL_REVEAL_DURATION, false);
          onComplete?.();
          setCurrentTime(TOTAL_REVEAL_DURATION);
          return;
        }

        const nextTimelineTime = mapCinematicProgressToTimeline(currentElapsed);
        setCurrentTime(nextTimelineTime);
        audioController.updateTime(nextTimelineTime, true);
      }

      if (isPlaying) {
        animFrameIdRef.current = requestAnimationFrame(tick);
      }
    },
    [isPlaying, onComplete, audioController, speedMultiplier, isDebugMode, mapCinematicProgressToTimeline]
  );

  useEffect(() => {
    if (isPlaying && !prefersReducedMotion && !isScrubbing) {
      lastTimeRef.current = performance.now();
      animFrameIdRef.current = requestAnimationFrame(tick);
    } else {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
      lastTimeRef.current = null;
    }
    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [isPlaying, prefersReducedMotion, isScrubbing, tick]);

  const handlePlayPause = async () => {
    if (!isPlaying) {
      await audioController.unlock();
      await audioController.resume();
      setIsPlaying(true);
    } else {
      audioController.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleSound = async () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    audioController.setMuted(newMuted);
    onMuteChange?.(newMuted);
    if (!newMuted) {
      await audioController.unlock();
    }
  };

  const handleReplay = async () => {
    setCurrentTime(0);
    audioController.updateTime(0, true);
    await audioController.unlock();
    await audioController.resume();
    setIsPlaying(true);
  };

  const handleSkip = () => {
    const skipTime = TOTAL_REVEAL_DURATION - 1.5;
    setCurrentTime(skipTime);
    audioController.pause();
    audioController.updateTime(skipTime, false);
    setIsPlaying(false);
  };

  const timelineState = calculateTimelineState(currentTime);

  const handleStarTouchInternal = useCallback(() => {
    console.log(`[ASPIRE1 Brand Reveal] Star contact event triggered at t=${currentTime.toFixed(2)}s`);
    onStarTouch?.();
  }, [currentTime, onStarTouch]);

  return (
    <div
      className="brand-reveal-container"
      role="region"
      aria-label="Aspire1 Brand Reveal"
      onClick={!isDebugMode ? handleQuickEnter : undefined}
      style={{
        cursor: !isDebugMode ? 'pointer' : 'default',
        opacity: isFadingOut ? 0 : 1,
        transition: isFadingOut ? 'opacity 0.45s ease-out' : 'none',
      }}
    >
      {/* Top Progress Track & Minimalist Skip Action */}
      <div className="brand-reveal-top-bar">
        <div
          className="brand-reveal-progress-bar"
          style={{ width: `${(currentTime / TOTAL_REVEAL_DURATION) * 100}%` }}
        />
        {!isDebugMode && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleQuickEnter();
            }}
            className="brand-reveal-skip-pill"
            aria-label="Skip to App"
          >
            <span>Skip</span>
            <span style={{ fontSize: '10px', color: 'var(--accent-gold, #D6A84F)' }}>✦</span>
          </button>
        )}
      </div>

      {/* Reduced Motion Fallback */}
      {prefersReducedMotion ? (
        <div className="brand-reveal-reduced-motion">
          <img
            src="/logo.png"
            alt="Aspire1 Official Logo"
            className="brand-reveal-reduced-logo"
          />
          <button
            onClick={() => setPrefersReducedMotion(false)}
            className="brand-reveal-btn"
            style={{ marginTop: '24px' }}
          >
            Play Cinematic Animation
          </button>
        </div>
      ) : (
        /* Full Particle Canvas Simulation */
        <div className="brand-reveal-canvas-wrapper">
          <BrandRevealCanvas
            currentTime={currentTime}
            onStarTouch={handleStarTouchInternal}
            isPaused={!isPlaying}
          />
        </div>
      )}

      {/* Production Ambient Tap Hint */}
      {!isDebugMode && (
        <div className="brand-reveal-ambient-hint">
          <span>Tap anywhere to continue</span>
          <span style={{ color: 'var(--accent-gold, #D6A84F)' }}>✦</span>
        </div>
      )}

      {/* Discreet Cinematic Developer & User Controls (Only in debug/QA mode) */}
      {isDebugMode && (
        <div className="brand-reveal-controls" onClick={(e) => e.stopPropagation()}>
          <span className="brand-reveal-phase-badge">
            ✦ {timelineState.phase.replace(/_/g, ' ')}
          </span>

          <button
            onClick={handlePlayPause}
            className="brand-reveal-btn"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            <span>{isPlaying ? '⏸' : '▶'}</span>
            <span className="brand-reveal-btn-text">{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            onClick={handleToggleSound}
            className="brand-reveal-btn"
            aria-label={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          >
            <span>{isMuted ? '🔇' : '🔊'}</span>
            <span className="brand-reveal-btn-text">{isMuted ? 'Muted' : 'Sound'}</span>
          </button>

          <button
            onClick={handleReplay}
            className="brand-reveal-btn"
            aria-label="Replay Animation"
          >
            <span>↺</span>
            <span className="brand-reveal-btn-text">Replay</span>
          </button>

          <button
            onClick={handleSkip}
            className="brand-reveal-btn"
            aria-label="Skip to Final Logo"
          >
            <span className="brand-reveal-btn-text">Skip</span>
            <span>⏭</span>
          </button>

          {/* Timeline Scrubber */}
          <input
            type="range"
            min="0"
            max={TOTAL_REVEAL_DURATION}
            step="0.05"
            value={currentTime}
            onMouseDown={() => setIsScrubbing(true)}
            onMouseUp={() => setIsScrubbing(false)}
            onTouchStart={() => setIsScrubbing(true)}
            onTouchEnd={() => setIsScrubbing(false)}
            onChange={(e) => {
              const t = parseFloat(e.target.value);
              setCurrentTime(t);
              audioController.updateTime(t, isPlaying);
            }}
            className="brand-reveal-scrubber"
            aria-label="Timeline Scrubber"
          />

          <span className="brand-reveal-time-label">
            {currentTime.toFixed(1)}s
          </span>
        </div>
      )}
    </div>
  );
};
