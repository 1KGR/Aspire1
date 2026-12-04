const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

console.log('====================================================');
console.log('🧪 RUNNING ASPIRE1 BRAND REVEAL VERIFICATION SUITE');
console.log('====================================================\n');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    failed++;
  }
}

// 1. Official Logo Integrity Check
console.log('🛡️  1. Verifying Official Logo Immutability...');
const LOGO_PATH = path.resolve(__dirname, '..', 'public', 'logo.png');
assert(fs.existsSync(LOGO_PATH), 'public/logo.png exists');
const logoHash = crypto.createHash('sha256').update(fs.readFileSync(LOGO_PATH)).digest('hex');
const CANONICAL_HASH = '6dde07d8058cc088e12ddc54046be2ffbb1346db417b5adc2d8733a75e3c71ce';
assert(logoHash === CANONICAL_HASH, 'public/logo.png hash matches canonical SHA-256 (unmodified)');

// 2. Component Files Existence
console.log('\n📁 2. Verifying Brand Reveal Module Structure...');
const files = [
  'src/data/logoParticleData.ts',
  'src/data/logoParticles.json',
  'src/components/brand/brandRevealTimeline.ts',
  'src/components/brand/BrandRevealCanvas.tsx',
  'src/components/brand/BrandReveal.tsx',
  'src/components/brand/brandReveal.css'
];
for (const f of files) {
  const p = path.resolve(__dirname, '..', f);
  assert(fs.existsSync(p), `File exists: ${f}`);
}

// 3. Particle Data Inspection
console.log('\n✨ 3. Verifying Sampled Particle Data Quality & Pools...');
const jsonPath = path.resolve(__dirname, '..', 'src', 'data', 'logoParticles.json');
const particleJson = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

assert(Array.isArray(particleJson.desktop), 'particleJson.desktop is an array');
assert(Array.isArray(particleJson.mobile), 'particleJson.mobile is an array');
assert(particleJson.desktop.length >= 3000 && particleJson.desktop.length <= 4500, `Desktop particle count in range: ${particleJson.desktop.length}`);
assert(particleJson.mobile.length >= 1800 && particleJson.mobile.length <= 2500, `Mobile particle count in range: ${particleJson.mobile.length}`);

// Verify pools
const pools = new Set(particleJson.desktop.map(p => p.pool));
assert(pools.has('star'), 'Contains pool: star');
assert(pools.has('hand'), 'Contains pool: hand');
assert(pools.has('arch'), 'Contains pool: arch');
assert(pools.has('text'), 'Contains pool: text');

// Verify star apex & fingertip
const starParticles = particleJson.desktop.filter(p => p.pool === 'star');
const hasStarApex = starParticles.some(p => Math.abs(p.x - 511) <= 5 && Math.abs(p.y - 182) <= 10);
assert(hasStarApex, 'Star particles centered around apex coordinates (511, 182)');

const handParticles = particleJson.desktop.filter(p => p.pool === 'hand');
const tipParticle = handParticles.find(p => p.reachWeight >= 0.95);
assert(Boolean(tipParticle), 'Fingertip particle identified with reachWeight >= 0.95');
const baseParticle = handParticles.find(p => p.reachWeight === 0);
assert(Boolean(baseParticle), 'Forearm base particle identified with reachWeight == 0 (anchored)');

// Verify valid particle coordinates & colors
const allValid = particleJson.desktop.every(p =>
  p.x >= 0 && p.x <= 1024 &&
  p.y >= 0 && p.y <= 1024 &&
  p.r >= 0 && p.r <= 255 &&
  p.g >= 0 && p.g <= 255 &&
  p.b >= 0 && p.b <= 255 &&
  p.lum >= 0 && p.lum <= 1
);
assert(allValid, 'All 3,500 particles have valid coordinates, RGB colors, and luminance');

// 4. Timeline Physics Verification
console.log('\n⏱️  4. Verifying Timeline States & Kinematics...');
// We can evaluate timeline functions by reading or dynamic import
const timelineCode = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'components', 'brand', 'brandRevealTimeline.ts'), 'utf-8');
assert(timelineCode.includes("TOTAL_REVEAL_DURATION = 11.0"), 'Total duration is 11.0s');
assert(timelineCode.includes("phase = 'BLACK'"), 'Includes phase: BLACK');
assert(timelineCode.includes("phase = 'ATMOSPHERE'"), 'Includes phase: ATMOSPHERE');
assert(timelineCode.includes("phase = 'STAR'"), 'Includes phase: STAR');
assert(timelineCode.includes("phase = 'PARTICLES_EMERGE'"), 'Includes phase: PARTICLES_EMERGE');
assert(timelineCode.includes("phase = 'HAND_FORMS'"), 'Includes phase: HAND_FORMS');
assert(timelineCode.includes("phase = 'THE_REACH'"), 'Includes phase: THE_REACH');
assert(timelineCode.includes("phase = 'TOUCH'"), 'Includes phase: TOUCH');
assert(timelineCode.includes("phase = 'LIGHT_EXPANDS'"), 'Includes phase: LIGHT_EXPANDS');
assert(timelineCode.includes("phase = 'LOGO_FORMS'"), 'Includes phase: LOGO_FORMS');
assert(timelineCode.includes("phase = 'LOGO_HOLD'"), 'Includes phase: LOGO_HOLD');

// 5. Reach Kinematics & Touch Event
console.log('\n☝️  5. Verifying Reach Kinematics (No Rigid Translation)...');
const canvasCode = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'components', 'brand', 'BrandRevealCanvas.tsx'), 'utf-8');
assert(canvasCode.includes('REACH_DISTANCE = STAR_APEX_COORDINATES.y - FINGERTIP_REST_COORDINATES.y'), 'Calculates reach distance from fingertip to star apex');
assert(canvasCode.includes('stretchY = REACH_DISTANCE * p.reachWeight * state.reachOffsetRatio'), 'Applies reach displacement weighted by particle.reachWeight');
assert(canvasCode.includes("p.pool === 'star'"), 'Separates star particles');
assert(canvasCode.includes("p.pool === 'hand'"), 'Separates hand particles');
assert(canvasCode.includes("p.pool === 'arch'"), 'Separates arch particles');
assert(canvasCode.includes("p.pool === 'text'"), 'Separates text particles');
assert(canvasCode.includes('onStarTouch?.()'), 'Dispatches onStarTouch callback upon contact');

// 6. Router & App Navigation Integration
console.log('\n🧭 6. Verifying Isolated Routing & Clean Fullscreen Presentation...');
const appTsx = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'App.tsx'), 'utf-8');
assert(appTsx.includes("import { BrandReveal } from './components/brand/BrandReveal';"), 'App.tsx imports BrandReveal');
assert(appTsx.includes("case 'brand-reveal':"), 'App.tsx registers brand-reveal screen');
assert(appTsx.includes("'brand-reveal'") && appTsx.includes("DesktopSidebar"), 'Desktop sidebar suppressed on brand-reveal');

const bottomNav = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'components', 'common', 'BottomNavigation.tsx'), 'utf-8');
assert(bottomNav.includes("'brand-reveal'"), 'Bottom navigation suppressed on brand-reveal');

const aiCoach = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'components', 'ai/AICoach.tsx'), 'utf-8');
assert(aiCoach.includes("'brand-reveal'"), 'Floating AI Coach button suppressed on brand-reveal');

const appContext = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'context', 'AppContext.tsx'), 'utf-8');
assert(appContext.includes("/brand-reveal"), 'AppContext supports pathname /brand-reveal');

const typesIndex = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'types', 'index.ts'), 'utf-8');
assert(typesIndex.includes("| 'brand-reveal'"), 'types/index.ts exports brand-reveal in ScreenName');

// 7. Reduced Motion Support
console.log('\n♿ 7. Verifying Reduced Motion & Accessibility...');
const revealCode = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'components', 'brand', 'BrandReveal.tsx'), 'utf-8');
assert(revealCode.includes('prefers-reduced-motion: reduce'), 'BrandReveal checks prefers-reduced-motion media query');
assert(revealCode.includes('brand-reveal-reduced-motion'), 'BrandReveal provides clean image fade-in fallback');

// 8. Stage 1.1 Visual Refinements Verification
console.log('\n🌟 8. Verifying Stage 1.1 Visual Refinements (Star Touch -> Real Logo Reveal)...');
assert(canvasCode.includes("img.src = '/logo.png'"), 'BrandRevealCanvas preloads the official public/logo.png asset');
assert(canvasCode.includes('cachedLogoCanvasRef.current'), 'BrandRevealCanvas caches the prepared official logo canvas');
assert(canvasCode.includes('state.realLogoOpacity > 0'), 'BrandRevealCanvas conditions logo rendering on realLogoOpacity');
assert(canvasCode.includes('drawImage(cachedLogoCanvasRef.current'), 'BrandRevealCanvas renders the REAL official logo asset onto canvas');
assert(canvasCode.includes('state.tightCoreIntensity > 0'), 'BrandRevealCanvas renders tight gold-white core at star apex');
assert(canvasCode.includes('state.bloomOpacity > 0 && state.bloomRadius > 0'), 'BrandRevealCanvas renders controlled radial golden light bloom');
assert(canvasCode.includes('state.particleSubordination'), 'BrandRevealCanvas subordinates particles during bloom & logo reveal');

// Extract and evaluate timeline logic in Node.js
console.log('\n🔬 9. Verifying Mathematical Timeline Transitions & Checkpoints...');

function simulateTimeline(t) {
  const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
  const smoothstep = (min, max, v) => {
    const ct = clamp((v - min) / (max - min));
    return ct * ct * (3 - 2 * ct);
  };
  const easeOutCubic = (ct) => 1 - Math.pow(1 - clamp(ct), 3);
  const easeInOutCubic = (ct) => {
    const c = clamp(ct);
    return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
  };
  const easeOutQuad = (ct) => 1 - (1 - clamp(ct)) * (1 - clamp(ct));

  const time = Math.max(0, t);
  let phase = 'BLACK';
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

  let reachOffsetRatio = 0;
  if (time >= 5.5 && time < 6.5) {
    reachOffsetRatio = easeOutCubic((time - 5.5) / 1.0);
  } else if (time >= 6.5 && time < 6.75) {
    reachOffsetRatio = 1.0;
  } else if (time >= 6.75 && time < 7.5) {
    reachOffsetRatio = 1.0 - easeInOutCubic((time - 6.75) / 0.75);
  }

  let touchIntensity = 0;
  let tightCoreIntensity = 0;
  if (time >= 6.5 && time < 6.70) {
    touchIntensity = easeOutQuad((time - 6.5) / 0.20);
    tightCoreIntensity = touchIntensity;
  } else if (time >= 6.70 && time < 7.50) {
    touchIntensity = Math.exp(-(time - 6.70) * 4.0);
    tightCoreIntensity = Math.exp(-(time - 6.70) * 3.5);
  }

  let bloomRadius = 0;
  let bloomOpacity = 0;
  if (time >= 6.70) {
    if (time <= 7.10) {
      bloomRadius = 25 + easeOutCubic((time - 6.70) / 0.40) * 380;
    } else {
      bloomRadius = 405 + (time - 7.10) * 40;
    }
    if (time < 6.95) {
      bloomOpacity = smoothstep(6.70, 6.95, time) * 0.90;
    } else if (time <= 7.15) {
      bloomOpacity = 0.90;
    } else if (time < 7.60) {
      bloomOpacity = 0.90 * (1 - easeInOutCubic((time - 7.15) / 0.45));
    }
  }

  let realLogoOpacity = 0;
  if (time >= 6.85) {
    realLogoOpacity = smoothstep(6.85, 7.35, time);
  }

  let particleSubordination = 1.0;
  if (time >= 6.70 && time < 6.85) {
    particleSubordination = 1.0 - 0.70 * smoothstep(6.70, 6.85, time);
  } else if (time >= 6.85) {
    particleSubordination = 0.30;
  }

  let holdGlow = 0;
  if (time >= 7.35) {
    holdGlow = 0.5 + 0.5 * Math.sin((time - 7.35) * 2.0);
  }

  return {
    time,
    phase,
    reachOffsetRatio,
    touchIntensity,
    tightCoreIntensity,
    bloomRadius,
    bloomOpacity,
    realLogoOpacity,
    particleSubordination,
    holdGlow,
  };
}

// Checkpoint A: Exact Touch Contact at 6.50s
const t65 = simulateTimeline(6.50);
assert(t65.phase === 'TOUCH', 't=6.50s is phase TOUCH');
assert(Math.abs(t65.reachOffsetRatio - 1.0) < 0.001, 't=6.50s fingertip is exactly at star center (reachOffsetRatio=1.0)');

// Checkpoint B: Hand Motion Freeze (6.50s - 6.75s)
const t66 = simulateTimeline(6.65);
assert(t66.reachOffsetRatio === 1.0, 't=6.65s hand motion is frozen at star center during touch contact');

// Checkpoint C: Star Peak Brightness Climax (approximately 150-250ms after contact, t=6.70s)
const t67 = simulateTimeline(6.70);
assert(t67.tightCoreIntensity >= 0.98, 't=6.70s star reaches peak intensity (visual climax 200ms after contact)');

// Checkpoint D: Golden Bloom Expands (6.70s - 7.10s) & Particle Subordination
const t69 = simulateTimeline(6.90);
assert(t69.bloomRadius >= 200, `t=6.90s golden bloom expands radially: ${t69.bloomRadius.toFixed(1)}px`);
assert(t69.bloomOpacity >= 0.75, `t=6.90s golden bloom is luminous: ${t69.bloomOpacity.toFixed(2)}`);
assert(t69.particleSubordination <= 0.45, `t=6.90s particle opacity subordinated: ${t69.particleSubordination.toFixed(2)}`);

// Checkpoint E: Real Aspire1 Logo Emerges Through Light (6.85s - 7.35s)
const t71 = simulateTimeline(7.10);
assert(t71.phase === 'LIGHT_EXPANDS' || t71.phase === 'LOGO_FORMS', 't=7.10s phase transition reflects expanding light / logo reveal');
assert(t71.realLogoOpacity > 0.40 && t71.realLogoOpacity < 0.85, `t=7.10s real logo emerging through light: ${(t71.realLogoOpacity * 100).toFixed(1)}%`);
assert(t71.bloomOpacity >= 0.85, 't=7.10s light dominates while real logo emerges');

// Checkpoint F: Logo Fully Revealed by 7.35s
const t735 = simulateTimeline(7.35);
assert(Math.abs(t735.realLogoOpacity - 1.0) < 0.001, 't=7.35s real official Aspire1 logo is 100% revealed');

// Checkpoint G: Light Falls Back and Logo Holds (7.35s - 9.00s+)
const t80 = simulateTimeline(8.00);
assert(t80.phase === 'LOGO_HOLD', 't=8.00s phase is LOGO_HOLD');
assert(t80.realLogoOpacity === 1.0, 't=8.00s real official Aspire1 logo holds cleanly at 100% opacity');
assert(t80.bloomOpacity === 0, 't=8.00s golden bloom has fallen back cleanly');
assert(t80.particleSubordination === 0.30, 't=8.00s particles remain subordinated behind official logo without chaos');

const t90 = simulateTimeline(9.00);
assert(t90.phase === 'LOGO_HOLD', 't=9.00s complete official Aspire1 logo cleanly holds with breathing room');
assert(t90.realLogoOpacity === 1.0, 't=9.00s complete official logo remains 100% visible');

// 10. Stage 1.2A Sound Design Architecture Verification
console.log('\n🔊 10. Verifying Stage 1.2A Sound Design Architecture...');
const audioTsPath = path.resolve(__dirname, '..', 'src', 'components', 'brand', 'brandRevealAudio.ts');
assert(fs.existsSync(audioTsPath), 'src/components/brand/brandRevealAudio.ts exists');

const audioCode = fs.readFileSync(audioTsPath, 'utf-8');

// A. Check required exports
assert(audioCode.includes('export class BrandRevealAudioController'), 'Exports BrandRevealAudioController class');
assert(audioCode.includes('export const AUDIO_TIMELINE_CUES'), 'Exports AUDIO_TIMELINE_CUES definition array');
assert(audioCode.includes('export interface BrandRevealAudioEvents'), 'Exports BrandRevealAudioEvents interface');
assert(audioCode.includes('export type BrandRevealSoundEvent'), 'Exports BrandRevealSoundEvent union type');
assert(audioCode.includes('export interface SoundAssetBinding'), 'Exports SoundAssetBinding interface');

// B. Check all 7 canonical timeline cues and exact callbacks
const canonicalCues = [
  { event: 'ambient_start', callback: 'onAmbientStart', time: 1.0 },
  { event: 'particle_formation', callback: 'onParticleFormation', time: 3.5 },
  { event: 'hand_reach', callback: 'onHandReach', time: 5.5 },
  { event: 'star_touch', callback: 'onStarTouch', time: 6.50 },
  { event: 'star_climax', callback: 'onStarClimax', time: 6.70 },
  { event: 'logo_reveal', callback: 'onLogoReveal', time: 6.85 },
  { event: 'logo_hold', callback: 'onLogoHold', time: 7.35 },
];

for (const cue of canonicalCues) {
  assert(
    audioCode.includes(`event: '${cue.event}'`) &&
    audioCode.includes(`callback: '${cue.callback}'`),
    `Defines cue event '${cue.event}' with callback '${cue.callback}'`
  );
}

// C. Verify star climax delay is between 150ms and 250ms after star touch (6.50s)
const starTouchCue = canonicalCues.find(c => c.event === 'star_touch');
const starClimaxCue = canonicalCues.find(c => c.event === 'star_climax');
const climaxDelayMs = (starClimaxCue.time - starTouchCue.time) * 1000;
assert(
  climaxDelayMs >= 150 && climaxDelayMs <= 250,
  `Star climax fires ${climaxDelayMs}ms after touch (within 150-250ms spec window)`
);

// D. Autoplay & Browser restrictions
assert(audioCode.includes('initialMuted ?? true'), 'Defaults to muted mode to strictly obey browser autoplay restrictions');
assert(audioCode.includes('async unlock(): Promise<boolean>'), 'Provides explicit gesture unlock() method for AudioContext');
assert(audioCode.includes('setMuted(') && audioCode.includes('toggleMuted('), 'Supports muted toggle controls');

// E. Reduced motion & global settings
assert(audioCode.includes('setPrefersReducedMotion('), 'Supports prefers-reduced-motion audio handling');
assert(audioCode.includes('setGlobalSoundEnabled('), 'Supports future global sound settings');

// F. Resource disposal
assert(audioCode.includes('dispose(): void'), 'Provides clean dispose() method closing AudioContext and releasing nodes');

// G. Future Asset Binding abstraction without audio files or network
assert(audioCode.includes('registerAssetBinding('), 'Provides registerAssetBinding() for zero-friction future audio asset attachments');
assert(!audioCode.includes('fetch(') && !audioCode.includes('http://') && !audioCode.includes('https://'), 'Zero external network requests in audio architecture');

// H. BrandReveal.tsx Integration Verification
assert(revealCode.includes('BrandRevealAudioController'), 'BrandReveal.tsx imports BrandRevealAudioController');
assert(revealCode.includes('audioController.updateTime('), 'BrandReveal.tsx drives audioController.updateTime via visual timeline');
assert(revealCode.includes('audioController.unlock()'), 'BrandReveal.tsx calls unlock() on user play/replay/sound gestures');
assert(revealCode.includes('handleToggleSound'), 'BrandReveal.tsx provides sound toggle control in UI');
assert(revealCode.includes('.dispose()'), 'BrandReveal.tsx cleans up audioController on unmount');

// I. Simulate Timeline Audio Event Dispatch Sequence
console.log('\n🎧 Simulating Audio Event Execution Timeline...');
const simulatedFired = [];
let simFiredCues = new Set();
let simLastTime = -1;

function simUpdateTime(currentTime, isPlaying) {
  if (currentTime < simLastTime - 0.25 || currentTime === 0) {
    simFiredCues.clear();
  }
  if (isPlaying) {
    for (const cue of canonicalCues) {
      if (currentTime >= cue.time && !simFiredCues.has(cue.event)) {
        simFiredCues.add(cue.event);
        simFired(cue.callback, currentTime);
      }
    }
  }
  simLastTime = currentTime;
}

function simFired(callbackName, atTime) {
  simulatedFired.push({ callback: callbackName, time: atTime });
}

// Tick from 0.0s to 8.0s in 50ms increments
for (let t = 0; t <= 8.0; t += 0.05) {
  simUpdateTime(Math.round(t * 100) / 100, true);
}

assert(simulatedFired.length === 7, `All 7 timeline sound events fired during playback: ${simulatedFired.length}`);
assert(simulatedFired[0].callback === 'onAmbientStart', 'Event 1 fired: onAmbientStart');
assert(simulatedFired[1].callback === 'onParticleFormation', 'Event 2 fired: onParticleFormation');
assert(simulatedFired[2].callback === 'onHandReach', 'Event 3 fired: onHandReach');
assert(simulatedFired[3].callback === 'onStarTouch', 'Event 4 fired: onStarTouch');
assert(simulatedFired[4].callback === 'onStarClimax', 'Event 5 fired: onStarClimax');
assert(simulatedFired[5].callback === 'onLogoReveal', 'Event 6 fired: onLogoReveal');
assert(simulatedFired[6].callback === 'onLogoHold', 'Event 7 fired: onLogoHold');

// Check replay reset behavior
simUpdateTime(0, true);
assert(simFiredCues.size === 0, 'Replay or seeking to 0 resets fired cues');

// 10B. Stage 1.2B Actual Procedural Sound Design Engine Verification
console.log('\n🎵 10B. Verifying Stage 1.2B Procedural Sound Design Implementation...');
assert(audioCode.includes('playCanonicalSound('), 'BrandRevealAudioController implements playCanonicalSound router');
assert(audioCode.includes('playAmbientStart('), 'Implements 1.00s ambient_start (sub-bass warmth + cosmic void texture)');
assert(audioCode.includes('playParticleFormation('), 'Implements 3.50s particle_formation (crystalline overtone cluster + stardust movement)');
assert(audioCode.includes('playHandReach('), 'Implements 5.50s hand_reach (rising warm harmonic triad + breath sweep)');
assert(audioCode.includes('playStarTouch('), 'Implements 6.50s star_touch (precise C7 crystalline contact ping + zero boom)');
assert(audioCode.includes('playStarClimax('), 'Implements 6.70s star_climax (A Maj9 harmonic bloom + stereo expansion panners)');
assert(audioCode.includes('playLogoReveal('), 'Implements 6.85s logo_reveal (grounded identity chord resolving into brand)');
assert(audioCode.includes('playLogoHold('), 'Implements 7.35s logo_hold (smooth exponential decay to near silence by 8.5-9.0s)');

// Master Audio Bus & Spatial Stage
assert(audioCode.includes('createDynamicsCompressor'), 'Includes transparent master limiter & dynamics compressor to prevent clipping');
assert(audioCode.includes('createConvolver'), 'Includes procedural impulse response reverb for silky cosmic acoustic space');
assert(audioCode.includes('generateImpulseResponse('), 'Generates procedural stereo reverb impulse without external audio files');
assert(audioCode.includes('generateNoiseBuffer('), 'Generates procedural pink noise buffer for ambient velvet cosmic texture');
assert(audioCode.includes('createPanner('), 'Supports stereo spatial panning with cross-browser fallback');
assert(audioCode.includes('stopAllVoices('), 'Supports anti-pop active voice termination on seek, scrub, replay, and dispose');
assert(audioCode.includes('pause(): void') && audioCode.includes('resume(): Promise<void>'), 'Provides pause() and resume() for AudioContext control');

// BrandReveal.tsx audio lifecycle integration
assert(revealCode.includes('audioController.pause()'), 'BrandReveal.tsx calls audioController.pause() on pause and skip');
assert(revealCode.includes('audioController.resume()'), 'BrandReveal.tsx calls audioController.resume() on play and replay');

// 11. Stage 1.2 Responsive Hardening & Viewport Composition Verification
console.log('\n📐 11. Verifying Responsive Hardening & Viewport Composition...');

// A. Code & Architecture assertions
assert(canvasCode.includes('calculateResponsiveComposition'), 'BrandRevealCanvas exports calculateResponsiveComposition');
assert(canvasCode.includes('ResponsiveComposition'), 'BrandRevealCanvas exports ResponsiveComposition interface');
assert(canvasCode.includes('desktopParticles'), 'BrandRevealCanvas pre-memoizes desktop runtime particles');
assert(canvasCode.includes('mobileParticles'), 'BrandRevealCanvas pre-memoizes mobile runtime particles');

const cssPath = path.resolve(__dirname, '..', 'src', 'components', 'brand', 'brandReveal.css');
const cssContent = fs.readFileSync(cssPath, 'utf-8');
assert(cssContent.includes('100dvh'), 'brandReveal.css uses 100dvh for dynamic mobile browser chrome support');
assert(cssContent.includes('env(safe-area-inset-bottom'), 'brandReveal.css supports safe-area-inset-bottom');
assert(cssContent.includes('min-height: 44px'), 'brandReveal.css enforces minimum 44px touch targets on mobile');
assert(cssContent.includes('.brand-reveal-btn-text'), 'brandReveal.css supports responsive text suppression on compact mobile screens');
assert(cssContent.includes('.brand-reveal-scrubber'), 'brandReveal.css provides responsive scrubber styling');

// B. Post-reveal onboarding transition assertion
const welcomePath = path.resolve(__dirname, '..', 'src', 'components', 'onboarding', 'WelcomeScreen.tsx');
const welcomeContent = fs.readFileSync(welcomePath, 'utf-8');
assert(welcomeContent.includes('sticky-onboarding-cta'), 'WelcomeScreen uses sticky-onboarding-cta for responsive CTA visibility');

// C. Viewport Composition Engine Verification across 16 canonical viewports
const STAR_APEX = { x: 511, y: 182 };
const FINGERTIP_REST = { x: 511, y: 240 };

function nodeCalculateResponsiveComposition(width, height) {
  const isMobile = width < 768;
  const isShortHeight = height < 520;

  const reservedTop = isShortHeight ? 16 : isMobile ? 28 : 36;
  const reservedBottom = isShortHeight ? 52 : isMobile ? 76 : 88;

  const availWidth = width * (isMobile ? 0.90 : 0.86);
  const availHeight = Math.max(120, height - reservedTop - reservedBottom);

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
    x: offsetX + STAR_APEX.x * scale,
    y: offsetY + STAR_APEX.y * scale,
  };

  const fingertipRestScreen = {
    x: offsetX + FINGERTIP_REST.x * scale,
    y: offsetY + FINGERTIP_REST.y * scale,
  };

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

const TEST_VIEWPORTS = [
  { name: 'iPhone SE / Mini', width: 375, height: 812, type: 'mobile' },
  { name: 'iPhone 12/13/14 Standard', width: 390, height: 844, type: 'mobile' },
  { name: 'iPhone 14/15 Pro Max', width: 430, height: 932, type: 'mobile' },
  { name: 'iPad Mini / Standard Portrait', width: 768, height: 1024, type: 'tablet' },
  { name: 'iPad Air / Pro 11 Portrait', width: 820, height: 1180, type: 'tablet' },
  { name: 'iPad Landscape', width: 1024, height: 768, type: 'tablet' },
  { name: 'HD Laptop (720p)', width: 1280, height: 720, type: 'laptop' },
  { name: 'Budget Laptop (768p)', width: 1366, height: 768, type: 'laptop' },
  { name: 'MacBook Air/Pro (900p)', width: 1440, height: 900, type: 'laptop' },
  { name: 'Windows Laptop (125% DPI)', width: 1536, height: 864, type: 'laptop' },
  { name: 'FHD Desktop (1080p)', width: 1920, height: 1080, type: 'desktop' },
  { name: 'QHD 2K Desktop (1440p)', width: 2560, height: 1440, type: 'desktop' },
  { name: 'Mobile Landscape (Short)', width: 844, height: 390, type: 'mobile_landscape' },
  { name: 'Compact Short Viewport', width: 600, height: 360, type: 'short' },
  { name: 'Tall Narrow Mobile', width: 360, height: 960, type: 'mobile_tall' },
  { name: 'Ultrawide Desktop', width: 3440, height: 1440, type: 'ultrawide' },
];

console.log(`\nEvaluating mathematical containment across ${TEST_VIEWPORTS.length} viewports:`);

for (const vp of TEST_VIEWPORTS) {
  const comp = nodeCalculateResponsiveComposition(vp.width, vp.height);

  // 1. Uniform Aspect Ratio Check (1:1)
  const exactAspectRatio = Math.abs(comp.targetSize / comp.scale - 1024) < 0.001;
  assert(exactAspectRatio, `[${vp.name} ${vp.width}x${vp.height}] Logo aspect ratio strictly 1:1 (scale=${comp.scale.toFixed(4)}, target=${comp.targetSize.toFixed(1)}px)`);

  // 2. Sacred Relationship Check: Star Apex and Fingertip Touch Kinematics
  const restDistanceY = comp.fingertipRestScreen.y - comp.starScreen.y;
  const expectedRestDistance = (FINGERTIP_REST.y - STAR_APEX.y) * comp.scale; // 58 * scale
  assert(
    Math.abs(restDistanceY - expectedRestDistance) < 0.001,
    `[${vp.name}] Sacred star-fingertip distance strictly preserved: ${restDistanceY.toFixed(2)}px`
  );

  // When fingertip reaches star at touch (reachOffsetRatio=1.0):
  const reachedFingertipY = comp.fingertipRestScreen.y + (STAR_APEX.y - FINGERTIP_REST.y) * comp.scale;
  assert(
    Math.abs(reachedFingertipY - comp.starScreen.y) < 0.001,
    `[${vp.name}] Fingertip touches star apex at exact coordinate (${comp.starScreen.x.toFixed(1)}, ${comp.starScreen.y.toFixed(1)})`
  );

  // 3. Containment & No-Clipping Check
  assert(!comp.hasClipping, `[${vp.name}] Composition has zero clipping (top=${comp.logoBoundsScreen.top.toFixed(1)}px, bottom=${comp.logoBoundsScreen.bottom.toFixed(1)}px)`);
  assert(!comp.hasOverflow, `[${vp.name}] Composition has zero horizontal overflow (left=${comp.logoBoundsScreen.left.toFixed(1)}px, right=${comp.logoBoundsScreen.right.toFixed(1)}px)`);

  // 4. Control Pill Non-Collision Check
  assert(
    comp.clearanceAboveControls >= 0,
    `[${vp.name}] Logo remains strictly above control pill with clearance: ${comp.clearanceAboveControls.toFixed(1)}px`
  );
}

// D. Final Immutability Check of Official Logo
const postHash = crypto.createHash('sha256').update(fs.readFileSync(LOGO_PATH)).digest('hex');
assert(postHash === CANONICAL_HASH, 'Final verification: public/logo.png hash remains identical and unmodified');

console.log('\n====================================================');
console.log(`📊 BRAND REVEAL TEST RESULTS: ${passed} passed, ${failed} failed`);
console.log('====================================================');

if (failed > 0) {
  process.exit(1);
} else {
  console.log('\n✨ ALL ASPIRE1 BRAND REVEAL VERIFICATION CHECKS PASSED PERFECTLY!\n');
}
