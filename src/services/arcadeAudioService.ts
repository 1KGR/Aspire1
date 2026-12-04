/**
 * Arcade Audio & Haptic Synthesizer for Aspire1
 * 
 * Zero-dependency Web Audio API sound generator providing tactile 4D feedback:
 * - Mechanical keyboard / arcade button click transients
 * - Harmonious celebratory chimes & arpeggios
 * - Subtle mistake / trap damping
 * - Mobile haptic vibration pulses
 */

export type ArcadeSoundEffect = 
  | 'click' 
  | 'buttonPress' 
  | 'pop' 
  | 'toggle' 
  | 'correct' 
  | 'incorrect' 
  | 'fanfare' 
  | 'burst'
  | 'clockTick'
  | 'warningBell'
  | 'examOverBell'
  | 'levelUp'
  | 'mascotChirp'
  | 'xpGain';

export type HapticStyle = 'light' | 'medium' | 'success' | 'warning';

class ArcadeAudioService {
  private ctx: AudioContext | null = null;
  private isEnabled: boolean = true;
  private masterGain: GainNode | null = null;
  private initializedEvents: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('aspire_arcade_sound');
      this.isEnabled = stored !== null ? stored === 'true' : true;
    }
  }

  /**
   * Initializes or resumes the AudioContext on user interaction
   */
  private ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      try {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.12, this.ctx.currentTime); // Soft, comfortable ambient level
        this.masterGain.connect(this.ctx.destination);
      } catch (err) {
        console.warn('[ArcadeAudio] Failed to initialize AudioContext:', err);
        return null;
      }
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  public isSoundEnabled(): boolean {
    return this.isEnabled;
  }

  public setSoundEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
    if (typeof window !== 'undefined') {
      localStorage.setItem('aspire_arcade_sound', String(enabled));
      window.dispatchEvent(new CustomEvent('aspire-sound-setting-changed', { detail: { enabled } }));
    }
  }

  public toggleSound(): boolean {
    this.setSoundEnabled(!this.isEnabled);
    if (this.isEnabled) {
      this.play('pop');
    }
    return this.isEnabled;
  }

  /**
   * Mobile haptic vibration feedback
   */
  public haptic(style: HapticStyle = 'light'): void {
    if (typeof window === 'undefined' || !navigator || !navigator.vibrate) return;

    try {
      switch (style) {
        case 'light':
          navigator.vibrate(10);
          break;
        case 'medium':
          navigator.vibrate(25);
          break;
        case 'success':
          navigator.vibrate([15, 30, 20]);
          break;
        case 'warning':
          navigator.vibrate([35, 40, 35]);
          break;
      }
    } catch {
      // Haptics may be blocked by browser policy
    }
  }

  /**
   * Synthesizes and plays a tactile sound effect
   */
  public play(effect: ArcadeSoundEffect): void {
    if (!this.isEnabled) return;

    const ctx = this.ensureAudioContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;

    try {
      switch (effect) {
        case 'click':
          this.synthesizeClick(ctx, now);
          break;
        case 'buttonPress':
          this.synthesizeButtonPress(ctx, now);
          break;
        case 'pop':
          this.synthesizePop(ctx, now);
          break;
        case 'toggle':
          this.synthesizeToggle(ctx, now);
          break;
        case 'correct':
          this.synthesizeCorrect(ctx, now);
          break;
        case 'incorrect':
          this.synthesizeIncorrect(ctx, now);
          break;
        case 'fanfare':
          this.synthesizeFanfare(ctx, now);
          break;
        case 'burst':
          this.synthesizeBurst(ctx, now);
          break;
        case 'clockTick':
          this.synthesizeClockTick(ctx, now);
          break;
        case 'warningBell':
          this.synthesizeWarningBell(ctx, now);
          break;
        case 'examOverBell':
          this.synthesizeExamOverBell(ctx, now);
          break;
        case 'levelUp':
          this.synthesizeLevelUp(ctx, now);
          break;
        case 'mascotChirp':
          this.synthesizeMascotChirp(ctx, now);
          break;
        case 'xpGain':
          this.synthesizeXpGain(ctx, now);
          break;
      }
    } catch (err) {
      console.warn('[ArcadeAudio] Play error:', err);
    }
  }

  /**
   * Crisp mechanical switch snap (high-passed transient + gentle click)
   */
  private synthesizeClick(ctx: AudioContext, now: number): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.015);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

    osc.connect(gain);
    gain.connect(this.masterGain!);

    osc.start(now);
    osc.stop(now + 0.02);
  }

  /**
   * Arcade tactile bottom depression thump (40ms)
   */
  private synthesizeButtonPress(ctx: AudioContext, now: number): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.035);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(gain);
    gain.connect(this.masterGain!);

    osc.start(now);
    osc.stop(now + 0.045);
  }

  /**
   * Organic bubble / chip selection pop
   */
  private synthesizePop(ctx: AudioContext, now: number): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(450, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.03);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    osc.connect(gain);
    gain.connect(this.masterGain!);

    osc.start(now);
    osc.stop(now + 0.04);
  }

  /**
   * Crisp UI switch toggle
   */
  private synthesizeToggle(ctx: AudioContext, now: number): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.linearRampToValueAtTime(900, now + 0.025);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

    osc.connect(gain);
    gain.connect(this.masterGain!);

    osc.start(now);
    osc.stop(now + 0.035);
  }

  /**
   * Harmonious dual-bell chime for correct answer
   */
  private synthesizeCorrect(ctx: AudioContext, now: number): void {
    // Note 1: E5 (659Hz)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(659.25, now);
    gain1.gain.setValueAtTime(0.28, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc1.connect(gain1);
    gain1.connect(this.masterGain!);
    osc1.start(now);
    osc1.stop(now + 0.19);

    // Note 2: B5 (987Hz) slightly delayed
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(987.77, now + 0.06);
    osc2.frequency.exponentialRampToValueAtTime(1318.5, now + 0.18); // Glide to E6
    gain2.gain.setValueAtTime(0.001, now);
    gain2.gain.setValueAtTime(0.32, now + 0.06);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc2.connect(gain2);
    gain2.connect(this.masterGain!);
    osc2.start(now + 0.06);
    osc2.stop(now + 0.36);
  }

  /**
   * Subtle low double-thud damping for mistake/trap without being punishing
   */
  private synthesizeIncorrect(ctx: AudioContext, now: number): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.08);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain);
    gain.connect(this.masterGain!);

    osc.start(now);
    osc.stop(now + 0.11);
  }

  /**
   * Triumphant 4-note ascending arcade fanfare
   */
  private synthesizeFanfare(ctx: AudioContext, now: number): void {
    const notes = [
      { freq: 523.25, time: 0.00, dur: 0.08 }, // C5
      { freq: 659.25, time: 0.08, dur: 0.08 }, // E5
      { freq: 783.99, time: 0.16, dur: 0.08 }, // G5
      { freq: 1046.50, time: 0.24, dur: 0.32 }, // C6
    ];

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, now + n.time);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.setValueAtTime(0.24, now + n.time);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.time + n.dur);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + n.time);
      osc.stop(now + n.time + n.dur + 0.01);
    });
  }

  /**
   * Whoosh and shimmer burst for celebrations
   */
  private synthesizeBurst(ctx: AudioContext, now: number): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.exponentialRampToValueAtTime(1800, now + 0.12);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.masterGain!);

    osc.start(now);
    osc.stop(now + 0.23);
  }

  /**
   * Subtle ambient examination hall wall-clock tick
   */
  private synthesizeClockTick(ctx: AudioContext, now: number): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.012);

    // Very soft volume so it doesn't distract the candidate
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);

    osc.connect(gain);
    gain.connect(this.masterGain!);

    osc.start(now);
    osc.stop(now + 0.016);
  }

  /**
   * Official examination hall 10-minute warning bronze bell (dual chime)
   */
  private synthesizeWarningBell(ctx: AudioContext, now: number): void {
    const bells = [
      { freq: 587.33, time: 0.0, dur: 0.8 },  // D5
      { freq: 880.0,  time: 0.25, dur: 1.1 }, // A5
    ];

    bells.forEach((b) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(b.freq, now + b.time);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.setValueAtTime(0.28, now + b.time);
      gain.gain.exponentialRampToValueAtTime(0.001, now + b.time + b.dur);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + b.time);
      osc.stop(now + b.time + b.dur + 0.02);
    });
  }

  /**
   * Official exam final stop bell / pen-down gong (triple gong)
   */
  private synthesizeExamOverBell(ctx: AudioContext, now: number): void {
    const strikes = [0.0, 0.35, 0.7];
    strikes.forEach((t) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440.0, now + t); // A4 heavy gong
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.setValueAtTime(0.35, now + t);
      gain.gain.exponentialRampToValueAtTime(0.001, now + t + 0.7);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + t);
      osc.stop(now + t + 0.75);
    });
  }

  /**
   * Codédex-style triumphant 6-note Level-Up Arpeggio with rich harmonics
   */
  private synthesizeLevelUp(ctx: AudioContext, now: number): void {
    const notes = [
      { freq: 440.00, time: 0.00, dur: 0.09 }, // A4
      { freq: 554.37, time: 0.08, dur: 0.09 }, // C#5
      { freq: 659.25, time: 0.16, dur: 0.09 }, // E5
      { freq: 880.00, time: 0.24, dur: 0.12 }, // A5
      { freq: 1108.73, time: 0.34, dur: 0.14 }, // C#6
      { freq: 1318.51, time: 0.46, dur: 0.40 }, // E6 sustained
    ];

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.freq, now + n.time);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.setValueAtTime(0.26, now + n.time);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.time + n.dur);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + n.time);
      osc.stop(now + n.time + n.dur + 0.02);
    });
  }

  /**
   * Playful, friendly mascot chirp / greeting bubble (2-tone chirp)
   */
  private synthesizeMascotChirp(ctx: AudioContext, now: number): void {
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(620, now);
    osc1.frequency.exponentialRampToValueAtTime(940, now + 0.06);
    gain1.gain.setValueAtTime(0.22, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc1.connect(gain1);
    gain1.connect(this.masterGain!);
    osc1.start(now);
    osc1.stop(now + 0.075);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1050, now + 0.07);
    osc2.frequency.exponentialRampToValueAtTime(1420, now + 0.14);
    gain2.gain.setValueAtTime(0.001, now);
    gain2.gain.setValueAtTime(0.25, now + 0.07);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc2.connect(gain2);
    gain2.connect(this.masterGain!);
    osc2.start(now + 0.07);
    osc2.stop(now + 0.17);
  }

  /**
   * Crisp rising XP gain shimmer
   */
  private synthesizeXpGain(ctx: AudioContext, now: number): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(820, now);
    osc.frequency.exponentialRampToValueAtTime(1380, now + 0.08);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(this.masterGain!);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  /**
   * Global event delegation: wires mechanical click and haptic feedback
   * to all interactive buttons, 3D controls, and navigation items
   */
  public initArcadeEventListeners(): void {
    if (typeof window === 'undefined' || this.initializedEvents) return;
    this.initializedEvents = true;

    window.addEventListener('click', (e) => {
      const target = (e.target as HTMLElement)?.closest(
        'button, [role="button"], a, input[type="radio"], input[type="checkbox"], .btn-3d-gold, .btn-3d-volt, .btn-3d-dark, .card-3d-hover, [data-arcade-sound]'
      ) as HTMLElement | null;

      if (!target) return;
      if (target.getAttribute('data-no-arcade-sound') === 'true') return;

      const customSound = target.getAttribute('data-arcade-sound') as ArcadeSoundEffect | null;

      if (customSound) {
        this.play(customSound);
        this.haptic('light');
      } else if (
        target.classList.contains('btn-3d-gold') ||
        target.classList.contains('btn-3d-volt') ||
        target.classList.contains('btn-3d-dark')
      ) {
        this.play('buttonPress');
        this.haptic('medium');
      } else if (target.tagName.toLowerCase() === 'button' || target.getAttribute('role') === 'button') {
        this.play('click');
        this.haptic('light');
      }
    }, { capture: true, passive: true });
  }
}

export const arcadeAudio = new ArcadeAudioService();
