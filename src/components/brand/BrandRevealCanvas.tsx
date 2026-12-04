import React, { useEffect, useRef, useMemo, useState } from 'react';
import {
  DESKTOP_LOGO_PARTICLES,
  MOBILE_LOGO_PARTICLES,
  STAR_APEX_COORDINATES,
  FINGERTIP_REST_COORDINATES,
  LogoParticleTarget,
} from '../../data/logoParticleData';
import {
  calculateTimelineState,
  TimelineState,
  TOTAL_REVEAL_DURATION,
} from './brandRevealTimeline';

interface BrandRevealCanvasProps {
  currentTime: number;
  onStarTouch?: () => void;
  isPaused?: boolean;
}

interface AmbientParticle {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  vx: number;
  vy: number;
  phase: number;
}

interface RuntimeLogoParticle {
  targetX: number;
  targetY: number;
  r: number;
  g: number;
  b: number;
  lum: number;
  pool: 'star' | 'hand' | 'arch' | 'text';
  reachWeight: number;
  // Deterministic origin offsets for convergence
  spawnOffsetX: number;
  spawnOffsetY: number;
  speed: number;
  size: number;
}

export interface ResponsiveComposition {
  width: number;
  height: number;
  isMobile: boolean;
  isShortHeight: boolean;
  targetSize: number;
  scale: number;
  offsetX: number;
  offsetY: number;
  starScreen: { x: number; y: number };
  fingertipRestScreen: { x: number; y: number };
  logoBoundsScreen: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  controlsReservedBottom: number;
  clearanceAboveControls: number;
  hasClipping: boolean;
  hasOverflow: boolean;
}

export function calculateResponsiveComposition(width: number, height: number): ResponsiveComposition {
  const isMobile = width < 768;
  const isShortHeight = height < 520;

  // Reserved vertical boundaries for chrome, progress track and controls pill
  const reservedTop = isShortHeight ? 16 : isMobile ? 28 : 36;
  const reservedBottom = isShortHeight ? 52 : isMobile ? 76 : 88;

  // Available content canvas area
  const availWidth = width * (isMobile ? 0.90 : 0.86);
  const availHeight = Math.max(120, height - reservedTop - reservedBottom);

  // Maximum dimension cap to keep proportions cinematic on large displays
  let maxDim = 860;
  if (width < 480) {
    maxDim = 400;
  } else if (width < 768) {
    maxDim = 520;
  } else if (width < 1024) {
    maxDim = 620;
  } else if (width < 1440) {
    maxDim = 720;
  } else if (width < 1920) {
    maxDim = 780;
  } else {
    maxDim = 860;
  }

  const targetSize = Math.max(140, Math.min(availWidth, availHeight, maxDim));
  const scale = targetSize / 1024;

  const offsetX = (width - 1024 * scale) / 2;
  const offsetY = reservedTop + (availHeight - 1024 * scale) / 2;

  const starScreen = {
    x: offsetX + STAR_APEX_COORDINATES.x * scale,
    y: offsetY + STAR_APEX_COORDINATES.y * scale,
  };

  const fingertipRestScreen = {
    x: offsetX + FINGERTIP_REST_COORDINATES.x * scale,
    y: offsetY + FINGERTIP_REST_COORDINATES.y * scale,
  };

  // Canonical logo visible boundaries in 1024 space:
  // Star apex / flare top: Y ~ 130
  // Tagline bottom: Y ~ 946
  // Arch left: X ~ 200
  // Arch right: X ~ 820
  const logoBoundsScreen = {
    top: offsetY + 130 * scale,
    bottom: offsetY + 946 * scale,
    left: offsetX + 200 * scale,
    right: offsetX + 820 * scale,
  };

  const controlsReservedBottom = reservedBottom;
  const clearanceAboveControls = height - controlsReservedBottom - logoBoundsScreen.bottom;

  const hasClipping =
    logoBoundsScreen.top < 4 ||
    logoBoundsScreen.left < 4 ||
    logoBoundsScreen.right > width - 4 ||
    logoBoundsScreen.bottom > height - reservedBottom + 16;

  const hasOverflow = logoBoundsScreen.right > width || offsetX < 0;

  return {
    width,
    height,
    isMobile,
    isShortHeight,
    targetSize,
    scale,
    offsetX,
    offsetY,
    starScreen,
    fingertipRestScreen,
    logoBoundsScreen,
    controlsReservedBottom,
    clearanceAboveControls,
    hasClipping,
    hasOverflow,
  };
}

function buildRuntimeParticles(sourceList: readonly LogoParticleTarget[]): RuntimeLogoParticle[] {
  let seed = 554433221;
  function rand() {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  }

  return sourceList.map((p) => {
    let spawnOffsetX = 0;
    let spawnOffsetY = 0;

    if (p.pool === 'star') {
      spawnOffsetX = (rand() - 0.5) * 20;
      spawnOffsetY = (rand() - 0.5) * 20;
    } else if (p.pool === 'hand') {
      spawnOffsetX = (rand() - 0.5) * 140;
      spawnOffsetY = 120 + rand() * 260;
    } else {
      const angle = rand() * Math.PI * 2;
      const dist = 60 + rand() * 200;
      spawnOffsetX = Math.cos(angle) * dist;
      spawnOffsetY = Math.sin(angle) * dist + 40;
    }

    return {
      targetX: p.x,
      targetY: p.y,
      r: p.r,
      g: p.g,
      b: p.b,
      lum: p.lum,
      pool: p.pool,
      reachWeight: p.reachWeight,
      spawnOffsetX,
      spawnOffsetY,
      speed: 0.8 + rand() * 0.4,
      size: p.lum > 0.85 ? 2.2 : 1.6,
    };
  });
}

export const BrandRevealCanvas: React.FC<BrandRevealCanvasProps> = ({
  currentTime,
  onStarTouch,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const touchTriggeredRef = useRef(false);
  const cachedLogoCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [logoReady, setLogoReady] = useState(false);

  // Preload and cache the REAL official Aspire1 logo asset (public/logo.png)
  useEffect(() => {
    function processLogo(img: HTMLImageElement) {
      const off = document.createElement('canvas');
      off.width = 1024;
      off.height = 1024;
      const offCtx = off.getContext('2d');
      if (offCtx) {
        offCtx.drawImage(img, 0, 0);

        // Soft squircle perimeter feathering so borders melt seamlessly into canvas
        offCtx.globalCompositeOperation = 'destination-in';
        const maskCanvas = document.createElement('canvas');
        maskCanvas.width = 1024;
        maskCanvas.height = 1024;
        const mCtx = maskCanvas.getContext('2d');
        if (mCtx) {
          mCtx.fillStyle = '#000';
          if ('filter' in mCtx) {
            mCtx.filter = 'blur(24px)';
          }
          const x = 110, y = 60, w = 804, h = 860, r = 180;
          mCtx.beginPath();
          mCtx.moveTo(x + r, y);
          mCtx.arcTo(x + w, y, x + w, y + h, r);
          mCtx.arcTo(x + w, y + h, x, y + h, r);
          mCtx.arcTo(x, y + h, x, y, r);
          mCtx.arcTo(x, y, x + w, y, r);
          mCtx.closePath();
          mCtx.fill();
          offCtx.drawImage(maskCanvas, 0, 0);
        }
        cachedLogoCanvasRef.current = off;
        setLogoReady(true);
      }
    }

    const img = new Image();
    img.onload = () => processLogo(img);
    img.src = '/logo.png';
    if (img.complete && img.naturalWidth > 0) {
      processLogo(img);
    }
  }, []);

  // Initialize deterministic ambient particles (60 particles)
  const ambientParticles = useMemo<AmbientParticle[]>(() => {
    let seed = 987654321;
    function rand() {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    }
    const list: AmbientParticle[] = [];
    for (let i = 0; i < 75; i++) {
      list.push({
        x: rand(),
        y: rand(),
        size: 1.0 + rand() * 1.6,
        baseAlpha: 0.15 + rand() * 0.25,
        vx: (rand() - 0.5) * 0.025,
        vy: -0.015 - rand() * 0.02,
        phase: rand() * Math.PI * 2,
      });
    }
    return list;
  }, []);

  // Pre-memoize particles so ZERO allocations happen during 60fps render loop
  const desktopParticles = useMemo<RuntimeLogoParticle[]>(() => {
    return buildRuntimeParticles(DESKTOP_LOGO_PARTICLES);
  }, []);

  const mobileParticles = useMemo<RuntimeLogoParticle[]>(() => {
    return buildRuntimeParticles(MOBILE_LOGO_PARTICLES);
  }, []);

  // Main Render Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI (cap at 2 to avoid battery drain / overdraw on mobile 3x screens)
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Responsive Viewport-Aware Composition System
    const comp = calculateResponsiveComposition(width, height);
    const { scale, offsetX, offsetY, starScreen, isMobile } = comp;

    const particles = isMobile ? mobileParticles : desktopParticles;
    const state: TimelineState = calculateTimelineState(currentTime);

    // Fire onStarTouch exactly once as time reaches or passes 6.5s
    if (currentTime >= 6.5 && !touchTriggeredRef.current) {
      touchTriggeredRef.current = true;
      onStarTouch?.();
    } else if (currentTime < 6.4) {
      touchTriggeredRef.current = false;
    }

    // 1. Clear Canvas with Deep Obsidian / Black Background (#060608)
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#060608';
    ctx.fillRect(0, 0, width, height);

    // Subtle Radial Vignette
    const bgGlow = ctx.createRadialGradient(
      width / 2,
      height / 2,
      width * 0.1,
      width / 2,
      height / 2,
      Math.max(width, height) * 0.75
    );
    bgGlow.addColorStop(0, 'rgba(15, 14, 18, 0.4)');
    bgGlow.addColorStop(1, 'rgba(4, 4, 6, 0.95)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, width, height);

    // 2. Render Ambient Atmosphere Particles (1.0s - 2.5s and ongoing)
    if (state.ambientOpacity > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const p of ambientParticles) {
        // Slow organic drift
        const curX = ((p.x + p.vx * currentTime) % 1 + 1) % 1 * width;
        const curY = ((p.y + p.vy * currentTime + Math.sin(currentTime * 0.8 + p.phase) * 0.01) % 1 + 1) % 1 * height;
        const alpha = p.baseAlpha * state.ambientOpacity * (0.8 + 0.2 * Math.sin(currentTime * 2 + p.phase));

        ctx.fillStyle = `rgba(214, 168, 79, ${alpha})`;
        ctx.beginPath();
        ctx.arc(curX, curY, p.size * scale * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Coordinates of Star Apex in Canvas pixels
    const starScreenX = offsetX + STAR_APEX_COORDINATES.x * scale;
    const starScreenY = offsetY + STAR_APEX_COORDINATES.y * scale;

    // Delta Y for Fingertip to reach Star: (182 - 240) = -58px in 1024 space
    const REACH_DISTANCE = STAR_APEX_COORDINATES.y - FINGERTIP_REST_COORDINATES.y; // -58

    // 3. Render Logo Particles with Additive Blending
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (const p of particles) {
      let opacity = 0;
      let curX = p.targetX;
      let curY = p.targetY;
      let particleScale = 1.0;

      // Pool A: The Star
      if (p.pool === 'star') {
        if (state.starBrightness > 0) {
          opacity = Math.min(1.0, state.starBrightness * (p.lum * 0.9 + 0.1));
          curX = p.targetX;
          curY = p.targetY;

          // Touch burst makes star particles bloom
          if (state.touchIntensity > 0) {
            particleScale = 1.0 + state.touchIntensity * 0.8;
          }
        }
      }
      // Pool B: The Hand (Forearm, Kada, Palm, Fingers, Pointing Index)
      else if (p.pool === 'hand') {
        if (state.handEmergence > 0) {
          opacity = state.handEmergence * (p.lum * 0.85 + 0.15);

          // Emergence interpolation from spawn origin to rest coordinates
          const emergeProgress = Math.min(1.0, state.handEmergence * p.speed);
          const invEmerge = 1 - emergeProgress;

          curX = p.targetX + p.spawnOffsetX * invEmerge;
          curY = p.targetY + p.spawnOffsetY * invEmerge;

          // Physical Reach Kinematics:
          // Forearm (reachWeight ~ 0) stays anchored; Upper finger (reachWeight ~ 1.0) stretches up to star
          if (state.reachOffsetRatio > 0 && emergeProgress >= 0.9) {
            const stretchY = REACH_DISTANCE * p.reachWeight * state.reachOffsetRatio;
            curY += stretchY;
          }

          // Ambient light wave boost after touch
          if (state.lightWaveRadius > 0) {
            const distFromStar = Math.hypot(curX - STAR_APEX_COORDINATES.x, curY - STAR_APEX_COORDINATES.y);
            if (distFromStar < state.lightWaveRadius) {
              const proximityFactor = 1 - distFromStar / state.lightWaveRadius;
              opacity = Math.min(1.0, opacity + proximityFactor * 0.3 * state.lightWaveOpacity);
            }
          }
        }
      }
      // Pool C & D: The Arch & Typography (6.50s - 7.35s)
      else if (p.pool === 'arch' || p.pool === 'text') {
        if (state.fullLogoEmergence > 0) {
          opacity = state.fullLogoEmergence * (p.lum * 0.85 + 0.15);
          const emergeProgress = Math.min(1.0, state.fullLogoEmergence * p.speed);
          const invEmerge = 1 - emergeProgress;

          curX = p.targetX + p.spawnOffsetX * invEmerge;
          curY = p.targetY + p.spawnOffsetY * invEmerge;
        }
      }

      // Apply particle subordination during bloom / real logo reveal
      opacity *= state.particleSubordination;

      // Skip fully transparent particles
      if (opacity <= 0.01) continue;

      // In Hold Phase (7.35s+), apply subtle breathing shimmer
      if (state.holdGlow > 0) {
        opacity = Math.min(1.0, opacity * (0.92 + 0.08 * state.holdGlow));
      }

      // Convert from 1024x1024 coordinate space to screen pixels
      const screenX = offsetX + curX * scale;
      const screenY = offsetY + curY * scale;
      const renderRadius = Math.max(0.7, p.size * scale * particleScale);

      // Draw particle with authentic gold / warm tones
      ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${opacity})`;
      ctx.beginPath();
      ctx.arc(screenX, screenY, renderRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    // 4. Render REAL Official Aspire1 Logo Asset (public/logo.png)
    // Emerges through the golden light from 6.85s to 7.35s, holds at 1.0
    if (state.realLogoOpacity > 0 && cachedLogoCanvasRef.current) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = state.realLogoOpacity;
      ctx.drawImage(cachedLogoCanvasRef.current, offsetX, offsetY, 1024 * scale, 1024 * scale);
      ctx.restore();
    }

    // 5. Render Controlled Radial Light Bloom (6.70s - 7.60s)
    // Expands outward from star apex (511, 182) as star reaches peak brightness
    if (state.bloomOpacity > 0 && state.bloomRadius > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const bloomRadiusPx = state.bloomRadius * scale;
      const bloomGrad = ctx.createRadialGradient(
        starScreenX,
        starScreenY,
        0,
        starScreenX,
        starScreenY,
        bloomRadiusPx
      );
      bloomGrad.addColorStop(0, `rgba(255, 252, 240, ${state.bloomOpacity * 0.95})`);
      bloomGrad.addColorStop(0.18, `rgba(245, 215, 140, ${state.bloomOpacity * 0.72})`);
      bloomGrad.addColorStop(0.55, `rgba(214, 168, 79, ${state.bloomOpacity * 0.32})`);
      bloomGrad.addColorStop(1, 'rgba(214, 168, 79, 0)');

      ctx.fillStyle = bloomGrad;
      ctx.beginPath();
      ctx.arc(starScreenX, starScreenY, bloomRadiusPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 6. Render Star Shimmer, Tight Gold-White Core & Halo at Apex (511, 182)
    if (state.starBrightness > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const baseHaloRadius = (16 + state.starShimmer * 6) * scale;
      const touchBonus = state.touchIntensity * 36 * scale;
      const haloRadius = baseHaloRadius + touchBonus;

      // Soft Golden Radial Halo
      const haloGrad = ctx.createRadialGradient(
        starScreenX,
        starScreenY,
        0,
        starScreenX,
        starScreenY,
        haloRadius
      );
      haloGrad.addColorStop(0, `rgba(255, 250, 230, ${Math.min(1.0, state.starBrightness * 0.95)})`);
      haloGrad.addColorStop(0.35, `rgba(214, 168, 79, ${Math.min(0.85, state.starBrightness * 0.55)})`);
      haloGrad.addColorStop(1, 'rgba(214, 168, 79, 0)');

      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(starScreenX, starScreenY, haloRadius, 0, Math.PI * 2);
      ctx.fill();

      // Tight Gold-White Core (Visual Climax at ~6.70s, 200ms after touch)
      if (state.tightCoreIntensity > 0) {
        const coreRadius = (7 + 5 * state.touchIntensity) * scale;
        const coreGrad = ctx.createRadialGradient(
          starScreenX,
          starScreenY,
          0,
          starScreenX,
          starScreenY,
          coreRadius
        );
        coreGrad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1.0, 0.7 + state.touchIntensity * 0.3)})`);
        coreGrad.addColorStop(0.45, `rgba(255, 248, 220, ${Math.min(1.0, 0.5 + state.touchIntensity * 0.5)})`);
        coreGrad.addColorStop(0.8, `rgba(214, 168, 79, ${0.4 * state.touchIntensity})`);
        coreGrad.addColorStop(1, 'rgba(214, 168, 79, 0)');

        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(starScreenX, starScreenY, coreRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Slender Four-Point Cross Star Flare
      const flareLen = (24 + state.touchIntensity * 52) * scale;
      const flareAlpha = Math.min(1.0, 0.4 + state.touchIntensity * 0.6);
      ctx.strokeStyle = `rgba(255, 245, 220, ${flareAlpha})`;
      ctx.lineWidth = Math.max(1, 1.5 * scale);

      // Vertical ray
      ctx.beginPath();
      ctx.moveTo(starScreenX, starScreenY - flareLen);
      ctx.lineTo(starScreenX, starScreenY + flareLen);
      ctx.stroke();

      // Horizontal ray (proportionately slightly shorter, matching official logo star)
      ctx.beginPath();
      ctx.moveTo(starScreenX - flareLen * 0.72, starScreenY);
      ctx.lineTo(starScreenX + flareLen * 0.72, starScreenY);
      ctx.stroke();

      ctx.restore();
    }

    // 7. Subtle Peripheral Golden Light Ripple
    if (state.lightWaveRadius > 0 && state.lightWaveOpacity > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const waveRadiusPx = state.lightWaveRadius * scale;
      ctx.beginPath();
      ctx.arc(starScreenX, starScreenY, waveRadiusPx, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(214, 168, 79, ${state.lightWaveOpacity * 0.35})`;
      ctx.lineWidth = Math.max(1, 2.5 * scale);
      ctx.stroke();

      ctx.restore();
    }

    ctx.restore();
  }, [currentTime, ambientParticles, desktopParticles, mobileParticles, onStarTouch, logoReady]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
      }}
      aria-label="Aspire1 Official Logo Brand Reveal Animation"
    />
  );
};
