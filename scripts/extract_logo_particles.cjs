const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const LOGO_PATH = path.resolve(__dirname, '..', 'public', 'logo.png');
const OUTPUT_PATH = path.resolve(__dirname, '..', 'src', 'data', 'logoParticleData.ts');

async function extractParticles() {
  console.log('Sampling official Aspire1 logo particles from:', LOGO_PATH);
  const b64 = fs.readFileSync(LOGO_PATH).toString('base64');
  const dataUrl = 'data:image/jpeg;base64,' + b64;

  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox']
  });

  const page = await browser.newPage();
  await page.goto('about:blank');

  const particleData = await page.evaluate(async (src) => {
    const img = new Image();
    img.src = src;
    await new Promise((res, rej) => {
      img.onload = res;
      img.onerror = rej;
    });

    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);

    const idata = ctx.getImageData(0, 0, 1024, 1024);
    const data = idata.data;

    // Classification boundaries:
    // Star: centered around (511, 182), radius ~65px + vertical cross beam
    // Hand: X in [395, 625], Y in [235, 690]
    // Arch: metallic chevron legs and crescent arc
    // Text: Y >= 690 (Aspire1 wordmark and tagline)

    const starCenter = { x: 511, y: 182 };
    const candidates = [];

    // Deterministic pseudo-random number generator for uniform distribution
    let seed = 123456789;
    function rand() {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    }

    for (let y = 30; y < 980; y += 2) {
      for (let x = 40; x < 984; x += 2) {
        const i = (y * 1024 + x) * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

        // Skip background
        if (lum < 0.11) continue;

        let pool = 'arch';
        let reachWeight = 0;

        // 1. Star region: apex diamond and rays
        const distToStar = Math.hypot(x - starCenter.x, y - starCenter.y);
        const isStarRays = (Math.abs(x - starCenter.x) < 6 && y > 100 && y < 260) ||
                           (Math.abs(y - starCenter.y) < 6 && x > 430 && x < 590);

        if (distToStar < 48 || (isStarRays && distToStar < 85)) {
          pool = 'star';
        } 
        // 2. Hand region: forearm, kada, palm, fingers, pointing index finger
        else if (y >= 235 && y < 690 && x >= 398 && x <= 622) {
          // Check if this pixel is the hand vs the outer chevron background
          // Hand is predominantly center column with distinct contours
          const isFingerCol = (x >= 478 && x <= 542 && y < 380);
          const isPalmCol = (x >= 405 && x <= 590 && y >= 380 && y < 550);
          const isForearmCol = (x >= 430 && x <= 585 && y >= 550);

          if (isFingerCol || isPalmCol || isForearmCol) {
            pool = 'hand';
            // reachWeight: 0 at forearm base (y=680) to 1.0 at index fingertip (y=240)
            if (y <= 245) {
              reachWeight = 1.0;
            } else if (y >= 650) {
              reachWeight = 0.0;
            } else {
              // Smooth S-curve transition
              const t = Math.max(0, Math.min(1, (650 - y) / (650 - 240)));
              reachWeight = Math.pow(t, 1.35); // Lower parts stay more anchored
            }
          }
        } 
        // 3. Text region
        else if (y >= 685) {
          // Wordmark Aspire1 & ASPIRE • ACT • ACHIEVE
          if (x >= 200 && x <= 824) {
            pool = 'text';
          }
        }

        candidates.push({
          x,
          y,
          r,
          g,
          b,
          lum: Math.round(lum * 1000) / 1000,
          pool,
          reachWeight: Math.round(reachWeight * 1000) / 1000
        });
      }
    }

    // Separate by pool and sub-sample deterministically to target budgets:
    // Star: ~180
    // Hand: ~1,150
    // Arch: ~1,450
    // Text: ~720
    // Total Desktop: ~3,500
    const starList = candidates.filter(c => c.pool === 'star');
    const handList = candidates.filter(c => c.pool === 'hand');
    const archList = candidates.filter(c => c.pool === 'arch');
    const textList = candidates.filter(c => c.pool === 'text');

    function sampleTarget(list, targetCount) {
      if (list.length <= targetCount) return list;
      // Sort deterministically by pseudo-random tag + brightness weighting
      const sorted = list
        .map(item => ({ item, sortKey: rand() * (0.6 + item.lum * 0.4) }))
        .sort((a, b) => b.sortKey - a.sortKey)
        .slice(0, targetCount)
        .map(o => o.item);
      // Sort back into spatial reading order (y then x) for cache locality
      return sorted.sort((a, b) => a.y - b.y || a.x - b.x);
    }

    const sampledStar = sampleTarget(starList, 180);
    const sampledHand = sampleTarget(handList, 1150);
    const sampledArch = sampleTarget(archList, 1450);
    const sampledText = sampleTarget(textList, 720);

    const allDesktop = [...sampledStar, ...sampledHand, ...sampledArch, ...sampledText];

    // Mobile subsample (~2,100 particles)
    const allMobile = [
      ...sampleTarget(sampledStar, 110),
      ...sampleTarget(sampledHand, 750),
      ...sampleTarget(sampledArch, 850),
      ...sampleTarget(sampledText, 440)
    ];

    return {
      desktop: allDesktop,
      mobile: allMobile,
      summary: {
        desktopTotal: allDesktop.length,
        mobileTotal: allMobile.length,
        star: sampledStar.length,
        hand: sampledHand.length,
        arch: sampledArch.length,
        text: sampledText.length
      }
    };
  }, dataUrl);

  await browser.close();

  const JSON_PATH = path.resolve(__dirname, '..', 'src', 'data', 'logoParticles.json');
  fs.writeFileSync(JSON_PATH, JSON.stringify(particleData, null, 2), 'utf-8');
  console.log('Wrote particle JSON to:', JSON_PATH);

  // Output as TypeScript wrapper
  const tsContent = `/**
 * ASPIRE1 Official Logo Particle Target Coordinates
 * Extracted deterministically from public/logo.png (1024x1024)
 * DO NOT EDIT MANUALLY - Generated by scripts/extract_logo_particles.cjs
 */

import particlesJson from './logoParticles.json';

export interface LogoParticleTarget {
  x: number;
  y: number;
  r: number;
  g: number;
  b: number;
  lum: number;
  pool: 'star' | 'hand' | 'arch' | 'text';
  reachWeight: number;
}

export const STAR_APEX_COORDINATES = { x: 511, y: 182 } as const;
export const FINGERTIP_REST_COORDINATES = { x: 511, y: 240 } as const;

export const DESKTOP_LOGO_PARTICLES: LogoParticleTarget[] = particlesJson.desktop as unknown as LogoParticleTarget[];
export const MOBILE_LOGO_PARTICLES: LogoParticleTarget[] = particlesJson.mobile as unknown as LogoParticleTarget[];

export const LOGO_PARTICLE_METRICS = particlesJson.summary;
`;

  fs.writeFileSync(OUTPUT_PATH, tsContent, 'utf-8');
  console.log('Wrote particle targets wrapper to:', OUTPUT_PATH);
}

extractParticles().catch(err => {
  console.error('Extraction failed:', err);
  process.exit(1);
});
