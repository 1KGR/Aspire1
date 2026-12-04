/**
 * ASPIRE1 Brand Reveal Timeline Choreography Engine
 * Pure mathematical timeline with deterministic easing and event dispatching.
 */

export type RevealPhase =
  | 'BLACK'
  | 'ATMOSPHERE'
  | 'STAR'
  | 'PARTICLES_EMERGE'
  | 'HAND_FORMS'
  | 'THE_REACH'
  | 'TOUCH'
  | 'LIGHT_EXPANDS'
  | 'LOGO_FORMS'
  | 'LOGO_HOLD';

export interface TimelineState {
  time: number;
  phase: RevealPhase;
  ambientOpacity: number;
  starBrightness: number;
  starShimmer: number;
  handEmergence: number;
  reachOffsetRatio: number; // 0 (rest at 240) -> 1 (touches star at 182) -> 1 (freezes 6.50-6.75) -> 0 (returns to rest)
  touchIntensity: number; // Rapid surge 6.50-6.70s (peaks ~200ms after contact), smooth decay
  tightCoreIntensity: number; // Tight gold-white core (6.50s - 7.20s)
  bloomRadius: number; // Controlled radial light bloom (expands 6.70s - 7.10s)
  bloomOpacity: number; // Radial bloom intensity (rises 6.70-6.95, falls back by 7.60)
  realLogoOpacity: number; // Official Aspire1 logo opacity: 0 -> 1 during 6.85s - 7.35s, holds at 1.0
  particleSubordination: number; // Particle opacity factor: drops to 0.30 during bloom/reveal so real logo shines
  lightWaveRadius: number; // Expands outward from apex
  lightWaveOpacity: number;
  fullLogoEmergence: number; // Arch & text particles 0 -> 1
  holdGlow: number; // Subtle breathing during hold (7.35s+)
}

// Clamping & Easing Utilities
export const clamp = (v: number, min: number = 0, max: number = 1): number =>
  Math.max(min, Math.min(max, v));

export const smoothstep = (min: number, max: number, v: number): number => {
  const t = clamp((v - min) / (max - min));
  return t * t * (3 - 2 * t);
};

export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - clamp(t), 3);
export const easeInOutCubic = (t: number): number => {
  const ct = clamp(t);
  return ct < 0.5 ? 4 * ct * ct * ct : 1 - Math.pow(-2 * ct + 2, 3) / 2;
};
export const easeOutQuad = (t: number): number => 1 - (1 - clamp(t)) * (1 - clamp(t));

export const TOTAL_REVEAL_DURATION = 11.0; // seconds

export function calculateTimelineState(t: number): TimelineState {
  const time = Math.max(0, t);
  let phase: RevealPhase = 'BLACK';

  // 1. Phase Determination
  if (time < 1.0) phase = 'BLACK';
  else if (time < 2.5) phase = 'ATMOSPHERE';
  else if (time < 3.5) phase = 'STAR';
  else if (time < 4.5) phase = 'PARTICLES_EMERGE';
  else if (time < 5.5) phase = 'HAND_FORMS';
  else if (time < 6.5) phase = 'THE_REACH';
  else if (time < 6.75) phase = 'TOUCH';
  else if (time < 7.10) phase = 'LIGHT_EXPANDS';
  else if (time < 7.35) phase = 'LOGO_FORMS';
  else phase = 'LOGO_HOLD';

  // 2. Ambient Atmosphere (1.0s - 2.5s fade-in, remains present)
  const ambientOpacity = smoothstep(1.0, 2.5, time);

  // 3. The Star (2.5s - 3.5s emerges, reaches base shimmer, spikes at touch 6.5s)
  let starBrightness = 0;
  let starShimmer = 0;
  if (time >= 2.5) {
    const starBase = smoothstep(2.5, 3.8, time);
    const shimmerSine = 0.88 + 0.12 * Math.sin(time * 6.28);
    starBrightness = starBase * shimmerSine;
    starShimmer = Math.sin(time * 8.0) * 0.5 + 0.5;
  }

  // 4. Hand Particles Emerge (3.5s - 4.5s) & Settle (4.5s - 5.5s)
  const handEmergence = smoothstep(3.5, 5.0, time);

  // 5. The Reach: Fingertip (y=240) reaches star (y=182) from 5.5s to 6.50s
  // Freeze / slow motion for a brief moment (6.50s - 6.75s)
  // Then gracefully settles back to resting position as real logo emerges (6.75s - 7.50s)
  let reachOffsetRatio = 0;
  if (time >= 5.5 && time < 6.5) {
    const reachProgress = (time - 5.5) / 1.0;
    reachOffsetRatio = easeOutCubic(reachProgress);
  } else if (time >= 6.5 && time < 6.75) {
    // Exact contact hold / freeze (250ms hold)
    reachOffsetRatio = 1.0;
  } else if (time >= 6.75 && time < 7.5) {
    // Smoothly relax back to anatomical resting position
    const returnProgress = (time - 6.75) / 0.75;
    reachOffsetRatio = 1.0 - easeInOutCubic(returnProgress);
  } else {
    reachOffsetRatio = 0;
  }

  // 6. Touch Event & Star Climax (Contact at 6.50s, peak brightness at ~6.70s, i.e. 200ms after contact)
  let touchIntensity = 0;
  let tightCoreIntensity = 0;
  if (time >= 6.5 && time < 6.70) {
    // Rapid rise over 200ms to visual climax
    const rise = (time - 6.5) / 0.20;
    touchIntensity = easeOutQuad(rise);
    tightCoreIntensity = touchIntensity;
  } else if (time >= 6.70 && time < 7.50) {
    // Smooth decay after peak climax
    const decayAge = time - 6.70;
    touchIntensity = Math.exp(-decayAge * 4.0);
    tightCoreIntensity = Math.exp(-decayAge * 3.5);
  }

  // 7. Golden Bloom Expands (6.70s - 7.10s expands, holds through 7.15s, falls back by 7.60s)
  let bloomRadius = 0;
  let bloomOpacity = 0;
  if (time >= 6.70) {
    if (time <= 7.10) {
      const bloomProgress = (time - 6.70) / 0.40;
      bloomRadius = 25 + easeOutCubic(bloomProgress) * 380;
    } else {
      bloomRadius = 405 + (time - 7.10) * 40;
    }

    if (time < 6.95) {
      bloomOpacity = smoothstep(6.70, 6.95, time) * 0.90;
    } else if (time <= 7.15) {
      bloomOpacity = 0.90;
    } else if (time < 7.60) {
      // Light falls back, revealing the crisp official logo
      bloomOpacity = 0.90 * (1 - easeInOutCubic((time - 7.15) / 0.45));
    } else {
      bloomOpacity = 0;
    }
  }

  // 8. Actual Official Aspire1 Logo Reveal (6.85s - 7.35s fades in, 7.35s+ holds at 1.0)
  let realLogoOpacity = 0;
  if (time >= 6.85) {
    realLogoOpacity = smoothstep(6.85, 7.35, time);
  }

  // 9. Particle Subordination: Reduce particle opacity during bloom & logo emergence so light dominates
  let particleSubordination = 1.0;
  if (time >= 6.70 && time < 6.85) {
    particleSubordination = 1.0 - 0.70 * smoothstep(6.70, 6.85, time); // Drops to 0.30 by 6.85s
  } else if (time >= 6.85) {
    particleSubordination = 0.30; // Subtle underlying presence, no chaos
  }

  // Light wave radius & opacity (for subtle peripheral resonance)
  let lightWaveRadius = 0;
  let lightWaveOpacity = 0;
  if (time >= 6.50) {
    const waveAge = time - 6.50;
    lightWaveRadius = waveAge * 460;
    lightWaveOpacity = clamp(1.0 - waveAge / 1.8) * 0.85;
  }

  // 10. Arch & Typography Particle Convergence (6.50s - 7.35s)
  const fullLogoEmergence = smoothstep(6.50, 7.35, time);

  // 11. Final Logo Hold Breathing Glow (7.35s - 11.0s)
  let holdGlow = 0;
  if (time >= 7.35) {
    holdGlow = 0.5 + 0.5 * Math.sin((time - 7.35) * 2.0);
  }

  return {
    time,
    phase,
    ambientOpacity,
    starBrightness: clamp(starBrightness + touchIntensity * 2.4, 0, 3.5),
    starShimmer,
    handEmergence,
    reachOffsetRatio,
    touchIntensity,
    tightCoreIntensity,
    bloomRadius,
    bloomOpacity,
    realLogoOpacity,
    particleSubordination,
    lightWaveRadius,
    lightWaveOpacity,
    fullLogoEmergence,
    holdGlow,
  };
}
