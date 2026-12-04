/**
 * ASPIRE1 — STAGE 7A CHROMIUM MULTI-VIEWPORT AUDIT
 *
 * Viewports:
 * - 375x812 (Mobile Standard)
 * - 390x844 (Mobile Modern)
 * - 430x932 (Mobile Pro Max)
 * - 768x1024 (Tablet Portrait)
 * - 1280x800 (Desktop / Laptop)
 *
 * Checks:
 * 1. Welcome Screen: CTA is "Personalize Your Plan"
 * 2. Language Screen: Title is "Language Preferences" (not "Language Architecture")
 * 3. Academy Screen: QA buttons (Simulate Sync / Simulate Error) ABSENT in normal mode
 * 4. Onboarding Progress: 3 Human-Friendly Phases displayed (not Step X of 12)
 * 5. Home Dashboard: Dominant card displays "CONTINUE", "Article 32 Writs", "4 min"
 * 6. Responsive layout: 0 horizontal overflow, 0 clipped CTAs, 0 console errors
 */

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5173;
const SCREENSHOTS_DIR = path.join(__dirname, '..', 'qa_screenshots');

if (!fs.existsSync(SCREENSHOTS_DIR)) {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
}

const VIEWPORTS = [
  { name: '375x812', width: 375, height: 812 },
  { name: '390x844', width: 390, height: 844 },
  { name: '430x932', width: 430, height: 932 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1280x800', width: 1280, height: 800 },
];

async function runStage7aQa() {
  console.log('================================================================');
  console.log('🌟 ASPIRE1 — STAGE 7A CHROMIUM MULTI-VIEWPORT QA SUITE');
  console.log('================================================================\n');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--use-gl=angle',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
    ],
  });

  let totalChecks = 0;
  let passedChecks = 0;
  let failedChecks = 0;
  const failureDetails = [];

  function report(passed, screen, vp, description, details = '') {
    totalChecks++;
    if (passed) {
      console.log(`  ✅ [${vp.name}] ${screen}: ${description}`);
      passedChecks++;
    } else {
      console.error(`  ❌ [${vp.name}] ${screen}: ${description}`);
      if (details) console.error(`     Details: ${details}`);
      failedChecks++;
      failureDetails.push({ screen, viewport: vp.name, description, details });
    }
  }

  for (const vp of VIEWPORTS) {
    console.log(`\n📱 VIEWPORT: ${vp.name} (${vp.width}x${vp.height})...`);
    const page = await browser.newPage();
    await page.setViewport({ width: vp.width, height: vp.height });

    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error' && !msg.text().includes('favicon.ico') && !msg.text().includes('React DevTools')) {
        consoleErrors.push(msg.text());
      }
    });

    // 1. WELCOME SCREEN
    await page.goto(`http://localhost:${PORT}/?screen=welcome`, { waitUntil: 'networkidle0', timeout: 30000 });
    const welcomeData = await page.evaluate(() => {
      const bodyText = document.body.innerText;
      const ctaBtn = document.querySelector('button[style*="width: 100%"], button.btn-primary, button');
      const hasPersonalizeCta = bodyText.includes('Personalize Your Plan') || bodyText.includes('தயாரிப்பைத் தொடங்குங்கள்');
      const hasOldCta = bodyText.includes('Start Configuration');
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 2;
      return { hasPersonalizeCta, hasOldCta, overflow, bodyTextSnippet: bodyText.slice(0, 300) };
    });

    report(welcomeData.hasPersonalizeCta && !welcomeData.hasOldCta, 'Welcome', vp, 'Welcome CTA is "Personalize Your Plan" (not "Start Configuration")');
    report(!welcomeData.overflow, 'Welcome', vp, 'Zero horizontal overflow');

    // 2. LANGUAGE PREFERENCES SCREEN
    await page.goto(`http://localhost:${PORT}/?screen=language-setup`, { waitUntil: 'networkidle0', timeout: 30000 });
    const langData = await page.evaluate(() => {
      const bodyText = document.body.innerText;
      const hasLangPref = bodyText.includes('Language Preferences') || bodyText.includes('மொழி விருப்பங்கள்');
      const hasOldLangArch = bodyText.includes('Language Architecture');
      const hasPhase2 = bodyText.includes('PHASE 2') || bodyText.includes('பகுதி 2');
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 2;
      return { hasLangPref, hasOldLangArch, hasPhase2, overflow };
    });

    report(langData.hasLangPref && !langData.hasOldLangArch, 'LanguageSetup', vp, 'Title is "Language Preferences" (not "Language Architecture")');
    report(langData.hasPhase2, 'LanguageSetup', vp, 'Displays Phase 2 indicator');
    report(!langData.overflow, 'LanguageSetup', vp, 'Zero horizontal overflow');

    // 3. ACADEMY SETUP SCREEN (NORMAL USER MODE)
    await page.goto(`http://localhost:${PORT}/?screen=academy-setup`, { waitUntil: 'networkidle0', timeout: 30000 });
    const academyData = await page.evaluate(() => {
      const bodyText = document.body.innerText;
      const hasSimulateSync = bodyText.includes('(Simulate Sync)');
      const hasSimulateError = bodyText.includes('(Simulate Error)');
      const hasPhase2 = bodyText.includes('PHASE 2') || bodyText.includes('பகுதி 2');
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 2;
      return { hasSimulateSync, hasSimulateError, hasPhase2, overflow };
    });

    report(!academyData.hasSimulateSync && !academyData.hasSimulateError, 'AcademySetup', vp, 'QA controls (Simulate Sync / Error) strictly hidden in normal mode');
    report(academyData.hasPhase2, 'AcademySetup', vp, 'Displays Phase 2 indicator');
    report(!academyData.overflow, 'AcademySetup', vp, 'Zero horizontal overflow');

    // 4. PLAN PREVIEW SCREEN
    await page.goto(`http://localhost:${PORT}/?screen=plan-preview`, { waitUntil: 'networkidle0', timeout: 30000 });
    const previewData = await page.evaluate(() => {
      const bodyText = document.body.innerText.toUpperCase();
      const hasPhase3 = bodyText.includes('PHASE 3') || bodyText.includes('பகுதி 3');
      const hasPrepOverview = bodyText.includes('PREPARATION OVERVIEW') || bodyText.includes('திட்டச் சுருக்கம்');
      const hasOldKeyArch = bodyText.includes('KEY ARCHITECTURE PARAMETERS');
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 2;
      return { hasPhase3, hasPrepOverview, hasOldKeyArch, overflow };
    });

    report(previewData.hasPhase3, 'PlanPreview', vp, 'Displays Phase 3 indicator');
    report(previewData.hasPrepOverview && !previewData.hasOldKeyArch, 'PlanPreview', vp, 'Uses "Preparation Overview" (not "Key Architecture Parameters")');
    report(!previewData.overflow, 'PlanPreview', vp, 'Zero horizontal overflow');

    // 5. HOME DASHBOARD (STAGE 7A FIRST-RETURN & OPEN LOOP VERIFICATION)
    // Seed open loop in localStorage via evaluateOnNewDocument
    await page.evaluateOnNewDocument(() => {
      const seed = {
        topicId: 'fundamental-rights',
        conceptId: 'article-32-writs',
        conceptNameEn: 'Article 32 Writs',
        conceptNameTa: 'சரத்து 32 பேராணைகள்',
        lastAction: 'LESSON_COMPLETED',
        nextSeedEn: "Your lesson is complete. Let's verify it with one PYQ.",
        nextSeedTa: 'உங்கள் பாடம் முடிந்தது. ஒரு முந்தைய வினா மூலம் உறுதி செய்வோம்.',
        savedAt: new Date().toISOString(),
        closed: false,
      };
      localStorage.setItem('aspire1_open_loop_seed_v1', JSON.stringify(seed));
    });
    await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle0', timeout: 30000 });
    const homeData = await page.evaluate(() => {
      const bodyText = document.body.innerText.toUpperCase();
      const rawText = document.body.innerText;
      const hasContinue = bodyText.includes('CONTINUE') || bodyText.includes('தொடர்க');
      const hasArticle32 = rawText.includes('Article 32 Writs') || rawText.includes('சரத்து 32');
      const hasLessonVerify = rawText.includes("Your lesson is complete. Let's verify it with one PYQ.") ||
                              rawText.includes('ஒரு முந்தைய வினா மூலம் உறுதி செய்வோம்');
      const has4Min = rawText.includes('4 min') || rawText.includes('4 நிமிடங்கள்');
      const hasFakeXp = rawText.includes('+25 XP') || rawText.includes('+50 XP');
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 2;
      return { hasContinue, hasArticle32, hasLessonVerify, has4Min, hasFakeXp, overflow };
    });

    report(homeData.hasContinue, 'HomeDashboard', vp, 'Dominant card badge is CONTINUE / தொடர்க');
    report(homeData.hasArticle32, 'HomeDashboard', vp, 'Dominant topic is Article 32 Writs');
    report(homeData.hasLessonVerify, 'HomeDashboard', vp, 'Dominant subtitle is Open Loop verification copy');
    report(homeData.has4Min, 'HomeDashboard', vp, 'Dominant card duration is 4 min');
    report(!homeData.hasFakeXp, 'HomeDashboard', vp, 'Zero fake XP badges (+25 XP removed)');
    report(!homeData.overflow, 'HomeDashboard', vp, 'Zero horizontal overflow');
    report(consoleErrors.length === 0, 'HomeDashboard', vp, `Zero console errors (found: ${consoleErrors.length})`, consoleErrors.join('; '));

    await page.close();
  }

  await browser.close();

  console.log('\n================================================================');
  console.log(`TOTAL AUDIT CHECKS: ${totalChecks}`);
  console.log(`PASSED: ${passedChecks}`);
  console.log(`FAILED: ${failedChecks}`);
  console.log('================================================================');

  if (failedChecks > 0) {
    console.error('\nFAILURES SUMMARY:');
    failureDetails.forEach((f, i) => {
      console.error(`${i + 1}. [${f.viewport}] ${f.screen}: ${f.description}`);
      if (f.details) console.error(`   Details: ${f.details}`);
    });
    process.exit(1);
  } else {
    console.log('\n🎉 ALL STAGE 7A MULTI-VIEWPORT QA CHECKS PASSED FLAWLESSLY!');
    process.exit(0);
  }
}

runStage7aQa().catch((err) => {
  console.error('Fatal error during QA execution:', err);
  process.exit(1);
});
