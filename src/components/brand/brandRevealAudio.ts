/**
 * ASPIRE1 Brand Reveal Audio Architecture & Sound Design Engine
 * Stage 1.2B — Procedural Cinematic Sound Implementation
 *
 * Implements the 7 canonical Brand Reveal audio events using pure
 * Web Audio API synthesis and procedural acoustics.
 *
 * Characteristics:
 * - Intimate, mysterious, warm, aspirational, premium, minimal.
 * - Zero external network requests, zero bundle weight.
 * - Sample-accurate synchronization with the visual animation clock.
 * - Master limiter & dynamics compressor to prevent clipping.
 * - Procedural impulse-response reverb for celestial acoustic space.
 * - Full browser safety: autoplay gesture unlock, muted defaults,
 *   smooth pause/resume, and prefers-reduced-motion protection.
 */

export type BrandRevealSoundEvent =
  | 'ambient_start'
  | 'particle_formation'
  | 'hand_reach'
  | 'star_touch'
  | 'star_climax'
  | 'logo_reveal'
  | 'logo_hold';

export interface BrandRevealAudioEvents {
  onAmbientStart?: () => void;
  onParticleFormation?: () => void;
  onHandReach?: () => void;
  onStarTouch?: () => void;
  onStarClimax?: () => void;
  onLogoReveal?: () => void;
  onLogoHold?: () => void;
}

export interface SoundCueDefinition {
  event: BrandRevealSoundEvent;
  time: number;
  callback: keyof BrandRevealAudioEvents;
  description: string;
}

export const AUDIO_TIMELINE_CUES: readonly SoundCueDefinition[] = [
  {
    event: 'ambient_start',
    time: 1.0,
    callback: 'onAmbientStart',
    description: 'Initial dark atmosphere begins emerging',
  },
  {
    event: 'particle_formation',
    time: 3.5,
    callback: 'onParticleFormation',
    description: 'Gold particles begin condensing to form hand',
  },
  {
    event: 'hand_reach',
    time: 5.5,
    callback: 'onHandReach',
    description: 'Hand begins reaching upward toward the star',
  },
  {
    event: 'star_touch',
    time: 6.50,
    callback: 'onStarTouch',
    description: 'Exact fingertip contact with star center',
  },
  {
    event: 'star_climax',
    time: 6.70,
    callback: 'onStarClimax',
    description: 'Star reaches peak brightness climax (200ms after touch)',
  },
  {
    event: 'logo_reveal',
    time: 6.85,
    callback: 'onLogoReveal',
    description: 'Real official Aspire1 logo begins emerging through light',
  },
  {
    event: 'logo_hold',
    time: 7.35,
    callback: 'onLogoHold',
    description: 'Light falls back and logo settles into final resting state',
  },
] as const;

export interface SoundAssetBinding {
  sourceUrl?: string;
  volumeMultiplier?: number;
  pitchShift?: number;
  fadeInDuration?: number;
  fadeOutDuration?: number;
  customHandler?: (ctx: AudioContext, masterGain: GainNode) => void;
}

export interface AudioControllerConfig {
  initialMuted?: boolean;
  volume?: number;
  prefersReducedMotion?: boolean;
  globalSoundEnabled?: boolean;
  events?: Partial<BrandRevealAudioEvents>;
}

interface ActiveVoice {
  stop: (when?: number) => void;
  disconnect: () => void;
}

export class BrandRevealAudioController {
  private audioContext: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private reverbConvolver: ConvolverNode | null = null;
  private reverbFilter: BiquadFilterNode | null = null;
  private reverbGain: GainNode | null = null;

  private muted: boolean;
  private volume: number;
  private prefersReducedMotion: boolean;
  private globalSoundEnabled: boolean;
  private isUnlocked: boolean = false;
  private isDisposed: boolean = false;

  private events: Partial<BrandRevealAudioEvents>;
  private listeners: Map<BrandRevealSoundEvent, Set<() => void>> = new Map();
  private assetBindings: Map<BrandRevealSoundEvent, SoundAssetBinding> = new Map();

  // Active audio voices tracking for clean cleanup on scrub/seek/pause/replay
  private activeVoices: ActiveVoice[] = [];

  // Track fired state for timeline synchronization
  private firedCues: Set<BrandRevealSoundEvent> = new Set();
  private lastTime: number = -1;

  constructor(config: AudioControllerConfig = {}) {
    this.muted = config.initialMuted ?? true; // Default muted to strictly obey browser autoplay policies
    this.volume = Math.max(0, Math.min(1, config.volume ?? 1.0));
    this.prefersReducedMotion = config.prefersReducedMotion ?? false;
    this.globalSoundEnabled = config.globalSoundEnabled ?? true;
    this.events = { ...config.events };

    // Initialize listener sets
    for (const cue of AUDIO_TIMELINE_CUES) {
      this.listeners.set(cue.event, new Set());
    }
  }

  /**
   * Lazily initializes Web Audio context only when requested or unlocked.
   * Complies with zero network requests and zero file loading at rest.
   */
  private ensureAudioContext(): AudioContext | null {
    if (this.isDisposed) return null;
    if (typeof window === 'undefined') return null;

    if (!this.audioContext) {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

      if (AudioCtxClass) {
        try {
          this.audioContext = new AudioCtxClass();

          // 1. Transparent Master Limiter / Dynamics Compressor
          this.compressor = this.audioContext.createDynamicsCompressor();
          this.compressor.threshold.setValueAtTime(-6, this.audioContext.currentTime);
          this.compressor.knee.setValueAtTime(12, this.audioContext.currentTime);
          this.compressor.ratio.setValueAtTime(3.5, this.audioContext.currentTime);
          this.compressor.attack.setValueAtTime(0.005, this.audioContext.currentTime);
          this.compressor.release.setValueAtTime(0.20, this.audioContext.currentTime);

          // 2. Master Gain Control
          this.masterGain = this.audioContext.createGain();
          this.updateMasterGain();

          this.masterGain.connect(this.compressor);
          this.compressor.connect(this.audioContext.destination);

          // 3. Procedural Reverb (Silky Cosmic Acoustic Space)
          this.reverbConvolver = this.audioContext.createConvolver();
          this.reverbConvolver.buffer = this.generateImpulseResponse(this.audioContext, 2.2, 3.2);

          this.reverbFilter = this.audioContext.createBiquadFilter();
          this.reverbFilter.type = 'lowpass';
          this.reverbFilter.frequency.setValueAtTime(3400, this.audioContext.currentTime);

          this.reverbGain = this.audioContext.createGain();
          this.reverbGain.gain.setValueAtTime(0.22, this.audioContext.currentTime); // -13dB reverb return

          this.reverbConvolver.connect(this.reverbFilter);
          this.reverbFilter.connect(this.reverbGain);
          this.reverbGain.connect(this.masterGain);
        } catch (err) {
          console.warn('[AudioController] Web Audio initialization deferred:', err);
          this.audioContext = null;
          this.masterGain = null;
        }
      }
    }
    return this.audioContext;
  }

  /**
   * Procedural impulse response generator.
   * Produces an organic, diffuse exponential decay reverb tail without external assets.
   */
  private generateImpulseResponse(ctx: AudioContext, duration = 2.2, decay = 3.2): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, sampleRate);
    const left = impulse.getChannelData(0);
    const right = impulse.getChannelData(1);

    for (let i = 0; i < length; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-decay * t);
      left[i] = (Math.random() * 2 - 1) * env;
      right[i] = (Math.random() * 2 - 1) * env;
    }
    return impulse;
  }

  /**
   * Procedural warm pink-noise generator for the atmospheric cosmic void bed.
   */
  private generateNoiseBuffer(ctx: AudioContext, duration = 3.0): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0.0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      // 1-pole lowpass filter for pink/brown velvet warmth
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = lastOut * 3.5;
    }
    return buffer;
  }

  /**
   * Helper to instantiate a StereoPannerNode with graceful fallback.
   */
  private createPanner(ctx: AudioContext, panValue = 0): StereoPannerNode | GainNode {
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(panValue, ctx.currentTime);
      return panner;
    }
    return ctx.createGain();
  }

  private updateMasterGain(): void {
    if (!this.masterGain || !this.audioContext) return;
    const effectiveVolume =
      this.muted || !this.globalSoundEnabled || this.prefersReducedMotion ? 0 : this.volume * 0.85;
    const now = this.audioContext.currentTime;
    try {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(effectiveVolume, now + 0.025);
    } catch {
      this.masterGain.gain.value = effectiveVolume;
    }
  }

  /**
   * Unlocks the AudioContext following an explicit user interaction (click, play, unmute).
   * Strictly respects browser autoplay restrictions.
   */
  public async unlock(): Promise<boolean> {
    if (this.isDisposed) return false;
    const ctx = this.ensureAudioContext();
    if (!ctx) return false;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }
    this.isUnlocked = ctx.state === 'running';
    return this.isUnlocked;
  }

  /**
   * Pauses the audio context on demand (e.g. animation paused).
   */
  public pause(): void {
    if (this.audioContext && this.audioContext.state === 'running') {
      try {
        this.audioContext.suspend();
      } catch {
        // Ignored
      }
    }
  }

  /**
   * Resumes the audio context when animation resumes.
   */
  public async resume(): Promise<void> {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      try {
        await this.audioContext.resume();
      } catch {
        // Ignored
      }
    }
  }

  /**
   * Stops all active sound voices with a soft anti-pop fade.
   */
  private stopAllVoices(fadeMs = 30): void {
    const ctx = this.audioContext;
    const now = ctx ? ctx.currentTime : 0;
    const stopTime = now + fadeMs / 1000;

    for (const v of this.activeVoices) {
      try {
        v.stop(stopTime);
      } catch {
        // Ignored
      }
    }
    const currentVoices = [...this.activeVoices];
    this.activeVoices = [];

    setTimeout(() => {
      for (const v of currentVoices) {
        try {
          v.disconnect();
        } catch {
          // Ignored
        }
      }
    }, fadeMs + 20);
  }

  private trackVoice(voice: ActiveVoice): void {
    this.activeVoices.push(voice);
  }

  /**
   * Synchronizes with the visual timeline clock on every tick.
   * The visual timeline remains the absolute source of truth.
   */
  public updateTime(currentTime: number, isPlaying: boolean): void {
    if (this.isDisposed) return;

    // Detect backward seek or replay -> reset fired status & stop active voices cleanly
    if (currentTime < this.lastTime - 0.25 || currentTime === 0) {
      this.firedCues.clear();
      this.stopAllVoices(25);
    }

    // When playing, trigger cues precisely as time progresses past each milestone
    if (isPlaying) {
      for (const cue of AUDIO_TIMELINE_CUES) {
        if (currentTime >= cue.time && !this.firedCues.has(cue.event)) {
          this.firedCues.add(cue.event);
          this.dispatchEvent(cue.event, cue.callback);
        }
      }
    }

    this.lastTime = currentTime;
  }

  private dispatchEvent(event: BrandRevealSoundEvent, callbackKey: keyof BrandRevealAudioEvents): void {
    // 1. Fire configured event callback
    const directCallback = this.events[callbackKey];
    if (directCallback) {
      try {
        directCallback();
      } catch (err) {
        console.warn(`[AudioController] Error in ${callbackKey} callback:`, err);
      }
    }

    // 2. Fire registered listeners
    const handlers = this.listeners.get(event);
    if (handlers) {
      for (const handler of handlers) {
        try {
          handler();
        } catch (err) {
          console.warn(`[AudioController] Error in listener for ${event}:`, err);
        }
      }
    }

    // 3. Execute asset binding if registered, else execute canonical sound generator
    const binding = this.assetBindings.get(event);
    if (binding && binding.customHandler && this.audioContext && this.masterGain && !this.muted) {
      try {
        binding.customHandler(this.audioContext, this.masterGain);
      } catch (err) {
        console.warn(`[AudioController] Error executing binding handler for ${event}:`, err);
      }
    } else if (!binding && this.audioContext && this.masterGain && !this.muted) {
      // Execute built-in Stage 1.2B procedural sound design
      this.playCanonicalSound(event);
    }
  }

  // ==========================================================================
  // CANONICAL PROCEDURAL SOUND DESIGN IMPLEMENTATIONS (STAGE 1.2B)
  // ==========================================================================

  private playCanonicalSound(event: BrandRevealSoundEvent): void {
    const ctx = this.audioContext;
    if (!ctx || this.muted || this.prefersReducedMotion || !this.globalSoundEnabled) return;

    switch (event) {
      case 'ambient_start':
        this.playAmbientStart(ctx);
        break;
      case 'particle_formation':
        this.playParticleFormation(ctx);
        break;
      case 'hand_reach':
        this.playHandReach(ctx);
        break;
      case 'star_touch':
        this.playStarTouch(ctx);
        break;
      case 'star_climax':
        this.playStarClimax(ctx);
        break;
      case 'logo_reveal':
        this.playLogoReveal(ctx);
        break;
      case 'logo_hold':
        this.playLogoHold(ctx);
        break;
    }
  }

  /**
   * 1. ambient_start (1.00s)
   * Subtle atmospheric bed. Low-volume (-26dB), dark, spacious, almost imperceptible.
   * Modulated with an ultra-slow breath LFO.
   */
  private playAmbientStart(ctx: AudioContext): void {
    if (!this.masterGain || this.muted) return;
    const now = ctx.currentTime;

    // Sub-bass foundation: 55Hz (A1) + 82.4Hz (E2)
    const oscA = ctx.createOscillator();
    const oscE = ctx.createOscillator();
    oscA.type = 'sine';
    oscE.type = 'sine';
    oscA.frequency.setValueAtTime(55, now);
    oscE.frequency.setValueAtTime(82.41, now);

    const subFilter = ctx.createBiquadFilter();
    subFilter.type = 'lowpass';
    subFilter.frequency.setValueAtTime(120, now);
    subFilter.Q.setValueAtTime(1.1, now);

    // Subtle LFO breath: 0.10Hz, ±15Hz cutoff modulation
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(0.10, now);
    lfoGain.gain.setValueAtTime(15, now);
    lfo.connect(subFilter.frequency);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.exponentialRampToValueAtTime(0.11, now + 2.0);
    // Sustains gently through 7.5s, then softly fades out by 8.5s
    subGain.gain.setValueAtTime(0.11, now + 6.5);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 7.8);

    oscA.connect(subFilter);
    oscE.connect(subFilter);
    subFilter.connect(subGain);
    subGain.connect(this.masterGain);

    // Velvet Void Air Texture
    const noiseBuffer = this.generateNoiseBuffer(ctx, 3.0);
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(260, now);
    noiseFilter.Q.setValueAtTime(0.8, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.015, now + 2.0);
    noiseGain.gain.setValueAtTime(0.015, now + 6.5);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 7.8);

    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.masterGain);

    oscA.start(now);
    oscE.start(now);
    lfo.start(now);
    noiseSource.start(now);

    const stopTime = now + 8.0;
    oscA.stop(stopTime);
    oscE.stop(stopTime);
    lfo.stop(stopTime);
    noiseSource.stop(stopTime);

    this.trackVoice({
      stop: (t) => {
        const when = t ?? ctx.currentTime;
        try {
          oscA.stop(when);
          oscE.stop(when);
          lfo.stop(when);
          noiseSource.stop(when);
        } catch {}
      },
      disconnect: () => {
        try {
          subGain.disconnect();
          noiseGain.disconnect();
          lfoGain.disconnect();
        } catch {}
      },
    });
  }

  /**
   * 2. particle_formation (3.50s)
   * Granular crystalline movement. Tiny high-frequency particles, sparse, organic,
   * upward sense of motion, one evolving sonic texture without aggressive sparkle.
   */
  private playParticleFormation(ctx: AudioContext): void {
    if (!this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const duration = 2.0;

    // Harmonic cluster: A6 (1760Hz), C#7 (2217Hz), E7 (2637Hz), A7 (3520Hz)
    const freqs = [1760, 2217.46, 2637.02, 3520];
    const panners = [-0.25, 0.20, -0.15, 0.25];

    const clusterGain = ctx.createGain();
    clusterGain.gain.setValueAtTime(0.0001, now);
    clusterGain.gain.exponentialRampToValueAtTime(0.048, now + 0.6);
    clusterGain.gain.setValueAtTime(0.048, now + 1.4);
    clusterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    // Warm Butterworth lowpass filter to remove harsh crystalline edge
    const clusterFilter = ctx.createBiquadFilter();
    clusterFilter.type = 'lowpass';
    clusterFilter.frequency.setValueAtTime(3200, now);
    clusterFilter.Q.setValueAtTime(0.7, now);

    // Reverb send for stardust shimmer
    const reverbSend = ctx.createGain();
    reverbSend.gain.setValueAtTime(0.25, now);

    clusterGain.connect(clusterFilter);
    clusterFilter.connect(reverbSend);
    if (this.reverbConvolver) {
      reverbSend.connect(this.reverbConvolver);
    }
    clusterFilter.connect(this.masterGain);

    const oscNodes: OscillatorNode[] = [];
    freqs.forEach((baseFreq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      // Subtle upward glide (+6% frequency over 1.8s) matching visual ascension
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.065, now + 1.8);

      // Micro-tremolo for organic crystalline movement
      const tremolo = ctx.createOscillator();
      const tremoloGain = ctx.createGain();
      tremolo.frequency.setValueAtTime(3.5 + idx * 1.2, now);
      tremoloGain.gain.setValueAtTime(0.35, now);

      const voiceGain = ctx.createGain();
      voiceGain.gain.setValueAtTime(0.035, now);

      const panner = this.createPanner(ctx, panners[idx]);

      osc.connect(voiceGain);
      voiceGain.connect(panner);
      panner.connect(clusterGain);

      osc.start(now);
      osc.stop(now + duration);
      tremolo.start(now);
      tremolo.stop(now + duration);

      oscNodes.push(osc, tremolo);
    });

    this.trackVoice({
      stop: (t) => {
        const when = t ?? ctx.currentTime;
        oscNodes.forEach((o) => {
          try {
            o.stop(when);
          } catch {}
        });
      },
      disconnect: () => {
        try {
          clusterGain.disconnect();
          clusterFilter.disconnect();
          reverbSend.disconnect();
        } catch {}
      },
    });
  }

  /**
   * 3. hand_reach (5.50s)
   * Rising warm harmonic tension. Warm, controlled, breath-like.
   * Communicates "something is reaching". No horror riser cliché.
   */
  private playHandReach(ctx: AudioContext): void {
    if (!this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const duration = 1.0; // 5.50s to 6.50s

    // Warm ascending triad: A2 (110Hz), E3 (164.8Hz), A3 (220Hz), C#4 (277.2Hz)
    const chord = [110, 164.81, 220, 277.18];
    const reachFilter = ctx.createBiquadFilter();
    reachFilter.type = 'lowpass';
    // Gentle breath sweep: opens from 200Hz to 640Hz with soft resonance
    reachFilter.frequency.setValueAtTime(200, now);
    reachFilter.frequency.exponentialRampToValueAtTime(640, now + 0.95);
    reachFilter.Q.setValueAtTime(1.5, now);

    const reachGain = ctx.createGain();
    reachGain.gain.setValueAtTime(0.0001, now);
    reachGain.gain.exponentialRampToValueAtTime(0.12, now + 0.85);
    // Slight dip right before contact (at 6.48s) to create breath and anticipation
    reachGain.gain.linearRampToValueAtTime(0.08, now + 0.98);
    reachGain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.05);

    reachFilter.connect(reachGain);
    reachGain.connect(this.masterGain);

    const oscList: OscillatorNode[] = [];
    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx < 2 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.connect(reachFilter);
      osc.start(now);
      osc.stop(now + duration + 0.05);
      oscList.push(osc);
    });

    this.trackVoice({
      stop: (t) => {
        const when = t ?? ctx.currentTime;
        oscList.forEach((o) => {
          try {
            o.stop(when);
          } catch {}
        });
      },
      disconnect: () => {
        try {
          reachGain.disconnect();
          reachFilter.disconnect();
        } catch {}
      },
    });
  }

  /**
   * 4. star_touch (6.50s)
   * Tiny, precise crystalline contact. Extremely short, zero bass impact, zero boom.
   * "A point of light being touched."
   */
  private playStarTouch(ctx: AudioContext): void {
    if (!this.masterGain || this.muted) return;
    const now = ctx.currentTime;

    // Point-of-light crystalline ping: C7 (2093Hz) + C8 (4186Hz) + G8 (6279Hz)
    const freqs = [2093, 4186, 6279];
    const weights = [0.18, 0.06, 0.02];

    const touchFilter = ctx.createBiquadFilter();
    touchFilter.type = 'highpass';
    touchFilter.frequency.setValueAtTime(1600, now); // Zero low-end thud

    const touchGain = ctx.createGain();
    touchGain.gain.setValueAtTime(0.0001, now);
    touchGain.gain.linearRampToValueAtTime(0.20, now + 0.002); // 2ms crisp attack
    touchGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.090); // 90ms quick decay

    touchFilter.connect(touchGain);
    touchGain.connect(this.masterGain);

    // Reverb send for crystalline starlight halo
    if (this.reverbConvolver) {
      const revSend = ctx.createGain();
      revSend.gain.setValueAtTime(0.35, now);
      touchGain.connect(revSend);
      revSend.connect(this.reverbConvolver);
    }

    const oscs: OscillatorNode[] = [];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);

      const g = ctx.createGain();
      g.gain.setValueAtTime(weights[i], now);

      osc.connect(g);
      g.connect(touchFilter);

      osc.start(now);
      osc.stop(now + 0.12);
      oscs.push(osc);
    });

    this.trackVoice({
      stop: (t) => {
        const when = t ?? ctx.currentTime;
        oscs.forEach((o) => {
          try {
            o.stop(when);
          } catch {}
        });
      },
      disconnect: () => {
        try {
          touchGain.disconnect();
          touchFilter.disconnect();
        } catch {}
      },
    });
  }

  /**
   * 5. star_climax (6.70s)
   * PRIMARY SONIC MOMENT. Warm luminous harmonic bloom. Expanding outward.
   * Smooth decay. Emotional, not explosive. Peak level at comfortable -12dB.
   */
  private playStarClimax(ctx: AudioContext): void {
    if (!this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const duration = 2.2;

    // Harmonic expansion: A Major 9th chord voiced across stereo field
    // Left group: A2 (110Hz), C#4 (277.2Hz), G#4 (415.3Hz), E6 (1318.5Hz)
    // Right group: E3 (164.8Hz), A3 (220Hz), E4 (329.6Hz), A5 (880Hz)
    const leftChord = [110, 277.18, 415.30, 1318.51];
    const rightChord = [164.81, 220, 329.63, 880];

    const climaxFilter = ctx.createBiquadFilter();
    climaxFilter.type = 'lowpass';
    // Opens rapidly to 2100Hz at climax peak (within 180ms), then rolls off to 800Hz
    climaxFilter.frequency.setValueAtTime(450, now);
    climaxFilter.frequency.exponentialRampToValueAtTime(2100, now + 0.18);
    climaxFilter.frequency.exponentialRampToValueAtTime(800, now + duration);
    climaxFilter.Q.setValueAtTime(1.0, now);

    const masterClimaxGain = ctx.createGain();
    masterClimaxGain.gain.setValueAtTime(0.0001, now);
    masterClimaxGain.gain.exponentialRampToValueAtTime(0.22, now + 0.15); // -13dB peak (warm, elegant, non-fatiguing)
    masterClimaxGain.gain.exponentialRampToValueAtTime(0.11, now + 0.85); // Natural decay into logo reveal
    masterClimaxGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    climaxFilter.connect(masterClimaxGain);
    masterClimaxGain.connect(this.masterGain);

    if (this.reverbConvolver) {
      const revSend = ctx.createGain();
      revSend.gain.setValueAtTime(0.30, now);
      masterClimaxGain.connect(revSend);
      revSend.connect(this.reverbConvolver);
    }

    // Spatial expansion: Left and Right channels widen outward over 400ms
    const pannerL = this.createPanner(ctx, 0);
    const pannerR = this.createPanner(ctx, 0);
    if ('pan' in pannerL && 'pan' in pannerR) {
      (pannerL as StereoPannerNode).pan.setValueAtTime(0, now);
      (pannerL as StereoPannerNode).pan.linearRampToValueAtTime(-0.55, now + 0.40);
      (pannerR as StereoPannerNode).pan.setValueAtTime(0, now);
      (pannerR as StereoPannerNode).pan.linearRampToValueAtTime(0.55, now + 0.40);
    }

    pannerL.connect(climaxFilter);
    pannerR.connect(climaxFilter);

    const oscs: OscillatorNode[] = [];
    leftChord.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.connect(pannerL);
      osc.start(now);
      osc.stop(now + duration);
      oscs.push(osc);
    });

    rightChord.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.connect(pannerR);
      osc.start(now);
      osc.stop(now + duration);
      oscs.push(osc);
    });

    this.trackVoice({
      stop: (t) => {
        const when = t ?? ctx.currentTime;
        oscs.forEach((o) => {
          try {
            o.stop(when);
          } catch {}
        });
      },
      disconnect: () => {
        try {
          masterClimaxGain.disconnect();
          climaxFilter.disconnect();
        } catch {}
      },
    });
  }

  /**
   * 6. logo_reveal (6.85s)
   * Gentle harmonic emergence. Climax resolving into identity.
   * No corporate chime, sting, or whoosh. Evolving star bloom into soft sustained layer.
   */
  private playLogoReveal(ctx: AudioContext): void {
    if (!this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const duration = 1.6;

    // Grounded identity chord: sub 55Hz (A1) + A2 (110Hz) + E3 (164.8Hz) + A3 (220Hz) + C#4 (277.2Hz)
    const chord = [55, 110, 164.81, 220, 277.18];
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(550, now);
    filter.Q.setValueAtTime(0.85, now);

    const revealGain = ctx.createGain();
    revealGain.gain.setValueAtTime(0.0001, now);
    revealGain.gain.exponentialRampToValueAtTime(0.11, now + 0.30);
    revealGain.gain.setValueAtTime(0.11, now + 0.55); // Sustains stably through logo hold transition
    revealGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    filter.connect(revealGain);
    revealGain.connect(this.masterGain);

    const oscs: OscillatorNode[] = [];
    chord.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'sine' : i < 3 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + duration);
      oscs.push(osc);
    });

    this.trackVoice({
      stop: (t) => {
        const when = t ?? ctx.currentTime;
        oscs.forEach((o) => {
          try {
            o.stop(when);
          } catch {}
        });
      },
      disconnect: () => {
        try {
          revealGain.disconnect();
          filter.disconnect();
        } catch {}
      },
    });
  }

  /**
   * 7. logo_hold (7.35s)
   * Logo settles. Gradually decay harmonic layer into near silence.
   * By approximately 8.5s–9.0s, the sound is extremely quiet, allowing the logo to breathe.
   */
  private playLogoHold(ctx: AudioContext): void {
    if (!this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const duration = 1.65; // 7.35s to 9.0s

    // Soft fading resonance: A2 (110Hz) + E3 (164.8Hz)
    const chord = [110, 164.81];
    const holdFilter = ctx.createBiquadFilter();
    holdFilter.type = 'lowpass';
    holdFilter.frequency.setValueAtTime(450, now);
    // Closes filter down to 70Hz as it vanishes
    holdFilter.frequency.exponentialRampToValueAtTime(70, now + duration);

    const holdGain = ctx.createGain();
    holdGain.gain.setValueAtTime(0.11, now);
    holdGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    holdFilter.connect(holdGain);
    holdGain.connect(this.masterGain);

    const oscs: OscillatorNode[] = [];
    chord.forEach((f) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.connect(holdFilter);
      osc.start(now);
      osc.stop(now + duration + 0.05);
      oscs.push(osc);
    });

    this.trackVoice({
      stop: (t) => {
        const when = t ?? ctx.currentTime;
        oscs.forEach((o) => {
          try {
            o.stop(when);
          } catch {}
        });
      },
      disconnect: () => {
        try {
          holdGain.disconnect();
          holdFilter.disconnect();
        } catch {}
      },
    });
  }

  // ==========================================================================
  // EVENT SUBSCRIPTIONS & ASSET BINDINGS
  // ==========================================================================

  /**
   * Subscribe to specific timeline sound events
   */
  public on(event: BrandRevealSoundEvent, handler: () => void): () => void {
    const set = this.listeners.get(event);
    if (set) {
      set.add(handler);
    }
    return () => {
      set?.delete(handler);
    };
  }

  /**
   * Set or update callbacks
   */
  public setEvents(events: Partial<BrandRevealAudioEvents>): void {
    this.events = { ...this.events, ...events };
  }

  /**
   * Future-proof asset binding registry.
   * Sound files or procedural generators can be attached later without touching timeline code.
   */
  public registerAssetBinding(event: BrandRevealSoundEvent, binding: SoundAssetBinding): void {
    this.assetBindings.set(event, binding);
  }

  public getAssetBinding(event: BrandRevealSoundEvent): SoundAssetBinding | undefined {
    return this.assetBindings.get(event);
  }

  // --- Muted Mode Control ---
  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.updateMasterGain();
  }

  public isAudioMuted(): boolean {
    return this.muted;
  }

  public toggleMuted(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  // --- Volume Control ---
  public setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
    this.updateMasterGain();
  }

  public getVolume(): number {
    return this.volume;
  }

  // --- Prefers Reduced Motion ---
  public setPrefersReducedMotion(reduced: boolean): void {
    this.prefersReducedMotion = reduced;
    this.updateMasterGain();
  }

  public getPrefersReducedMotion(): boolean {
    return this.prefersReducedMotion;
  }

  // --- Global Sound Preference ---
  public setGlobalSoundEnabled(enabled: boolean): void {
    this.globalSoundEnabled = enabled;
    this.updateMasterGain();
  }

  public isGlobalSoundEnabled(): boolean {
    return this.globalSoundEnabled;
  }

  public getAudioContextState(): AudioContextState | 'uninitialized' {
    return this.audioContext ? this.audioContext.state : 'uninitialized';
  }

  public isContextUnlocked(): boolean {
    return this.isUnlocked;
  }

  /**
   * Cleanly disposes all audio resources and disconnects graph
   */
  public dispose(): void {
    this.isDisposed = true;
    this.listeners.clear();
    this.assetBindings.clear();
    this.firedCues.clear();
    this.stopAllVoices(0);

    if (this.reverbGain) {
      try {
        this.reverbGain.disconnect();
      } catch {}
      this.reverbGain = null;
    }

    if (this.reverbFilter) {
      try {
        this.reverbFilter.disconnect();
      } catch {}
      this.reverbFilter = null;
    }

    if (this.reverbConvolver) {
      try {
        this.reverbConvolver.disconnect();
      } catch {}
      this.reverbConvolver = null;
    }

    if (this.compressor) {
      try {
        this.compressor.disconnect();
      } catch {}
      this.compressor = null;
    }

    if (this.masterGain) {
      try {
        this.masterGain.disconnect();
      } catch {}
      this.masterGain = null;
    }

    if (this.audioContext && this.audioContext.state !== 'closed') {
      try {
        this.audioContext.close();
      } catch {}
      this.audioContext = null;
    }
  }
}
