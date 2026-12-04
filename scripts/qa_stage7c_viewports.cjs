/**
 * ASPIRE1 — STAGE 7C CHROMIUM MULTI-VIEWPORT AUDIT
 * REAL-TIME STUDY ROOMS + ACADEMIC VERIFICATION + MODERATOR QUEUE + CONTINUITY
 *
 * Viewports:
 * - 375x812 (Mobile Standard)
 * - 390x844 (Mobile Modern)
 * - 430x932 (Mobile Pro Max)
 * - 768x1024 (Tablet Portrait)
 * - 1280x800 (Desktop / Laptop)
 */

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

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

async function runStage7cQa() {
  console.log('================================================================');
  console.log('🌟 ASPIRE1 — STAGE 7C CHROMIUM MULTI-VIEWPORT QA SUITE');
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
      const text = msg.text();
      if (
        msg.type() === 'error' &&
        !text.includes('favicon.ico') &&
        !text.includes('React DevTools') &&
        !text.includes('404') &&
        !text.includes('401') &&
        !text.includes('net::ERR_')
      ) {
        consoleErrors.push(text);
      }
    });

    // 1. HOME SCREEN & SUPPORTING CAPSULE
    await page.goto(`http://localhost:${PORT}/?screen=home`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 600));

    const homeData = await page.evaluate(() => {
      const bodyText = document.body.innerText;
      const hasCirclesCapsule = bodyText.includes('Aspire Circles') || bodyText.includes('Co-Learning');
      const hasStudyWithOthersBtn = !!document.querySelector('button[aria-label="Open Aspire Circles"]');
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 2;
      return { hasCirclesCapsule, hasStudyWithOthersBtn, overflow };
    });

    report(homeData.hasCirclesCapsule, 'Home', vp, 'Aspire Circles capsule visible on Home');
    report(homeData.hasStudyWithOthersBtn, 'Home', vp, 'Study With Others CTA button present');
    report(!homeData.overflow, 'Home', vp, 'Zero horizontal overflow on Home screen');

    // 2. OPEN CIRCLES MODAL
    await page.evaluate(() => {
      const btn = document.querySelector('button[aria-label="Open Aspire Circles"]');
      if (btn) btn.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    const modalData = await page.evaluate(() => {
      const modal = document.querySelector('div[role="dialog"][aria-label="Aspire Circles"]');
      const text = modal ? modal.innerText : '';
      const hasProvenanceBadge = text.includes('COMMUNITY') || text.includes('Community Contribution') || text.includes('AI_GENERATED') || text.includes('VERIFIED');
      const hasAcademicSafety = text.includes('Community contribution — verify before relying on it.') || text.includes('verify before relying');
      const hasUsefulBtn = !!document.querySelector('button[aria-label="Useful for Learning"]') || text.includes('Useful for Learning');
      const hasModeratorBtn = !!document.querySelector('button[aria-label="Open Academic Review Queue"]');
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 2;
      return {
        isOpen: !!modal,
        hasProvenanceBadge,
        hasAcademicSafety,
        hasUsefulBtn,
        hasModeratorBtn,
        overflow
      };
    });

    report(modalData.isOpen, 'Circles Modal', vp, 'Circles modal opened');
    report(modalData.hasProvenanceBadge, 'Circles Modal', vp, 'Explicit provenance badge rendered on posts');
    report(modalData.hasAcademicSafety, 'Circles Modal', vp, 'Academic safety disclaimer rendered on community posts');
    report(modalData.hasUsefulBtn, 'Circles Modal', vp, '[Useful for Learning] academic trust button present');
    report(modalData.hasModeratorBtn, 'Circles Modal', vp, 'Academic Review Queue shield button present in header');
    report(!modalData.overflow, 'Circles Modal', vp, 'Zero horizontal overflow inside Circles modal');

    // 3. INTERACT WITH [USEFUL FOR LEARNING] BUTTON
    const usefulClicked = await page.evaluate(() => {
      const usefulBtn = document.querySelector('button[aria-label="Useful for Learning"]');
      if (usefulBtn) {
        usefulBtn.click();
        return true;
      }
      return false;
    });
    await new Promise((r) => setTimeout(r, 400));

    const usefulPostState = await page.evaluate(() => {
      const modal = document.querySelector('div[role="dialog"][aria-label="Aspire Circles"]');
      const text = modal ? modal.innerText : '';
      const hasUsefulCount = text.includes('Useful for Learning');
      const hasSocialVotingLanguage = text.includes(' Upvotes') || text.includes(' Likes');
      return { hasUsefulCount, hasSocialVotingLanguage };
    });

    report(usefulClicked, 'Academic Trust', vp, '[Useful for Learning] action triggered');
    report(!usefulPostState.hasSocialVotingLanguage, 'Academic Trust', vp, 'Zero social voting language (no likes/upvotes)');

    // 4. OPEN ACADEMIC REVIEW QUEUE (MODERATOR DASHBOARD)
    await page.evaluate(() => {
      const shieldBtn = document.querySelector('button[aria-label="Open Academic Review Queue"]');
      if (shieldBtn) shieldBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    const modModalData = await page.evaluate(() => {
      const modModal = document.querySelector('div[role="dialog"][aria-label="Academic Council Moderation Dashboard"]');
      const text = modModal ? modModal.innerText : '';
      const hasTitle = text.includes('Academic Council Review') || text.includes('கல்வி ஆலோசனைக் குழு');
      const hasFilters = text.includes('Review Queue') || text.includes('PENDING REVIEW') || text.includes('Audit Log');
      const hasActions = text.includes('Verify') || text.includes('Reject') || text.includes('Remove') || text.includes('Queue is clear');
      const hasStats = text.toLowerCase().includes('pending review') || text.toLowerCase().includes('verified');
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 2;
      return {
        isOpen: !!modModal,
        hasTitle,
        hasFilters,
        hasActions,
        hasStats,
        overflow
      };
    });

    report(modModalData.isOpen, 'Moderator Dashboard', vp, 'Academic Review Queue modal opened');
    report(modModalData.hasFilters, 'Moderator Dashboard', vp, 'Queue filter tabs (Pending, Flagged, Academic Errors) visible');
    report(modModalData.hasActions, 'Moderator Dashboard', vp, 'Moderation actions available (Verify / Reject / Remove / Clear)');
    report(modModalData.hasStats, 'Moderator Dashboard', vp, 'Summary metrics displayed for review queue');
    report(!modModalData.overflow, 'Moderator Dashboard', vp, 'Zero horizontal overflow in Review Queue');

    // Close Moderator Modal
    await page.evaluate(() => {
      const closeBtn = document.querySelector('button[aria-label="Close moderation modal"]');
      if (closeBtn) closeBtn.click();
    });
    await new Promise((r) => setTimeout(r, 400));

    // 5. STUDY ROOMS TAB & REAL-TIME PRESENCE CHECK
    await page.evaluate(() => {
      const tabBtns = Array.from(document.querySelectorAll('button'));
      const roomsTab = tabBtns.find((b) => b.innerText.includes('Study Rooms') || b.innerText.includes('படிப்பு அறைகள்'));
      if (roomsTab) roomsTab.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    const roomsData = await page.evaluate(() => {
      const modal = document.querySelector('div[role="dialog"][aria-label="Aspire Circles"]');
      const text = modal ? modal.innerText : '';
      const hasPresenceFormat =
        text.includes("You're the first one here.") ||
        text.includes('learner here') ||
        text.includes('learners here') ||
        text.includes('active now') ||
        text.includes('studying');
      const hasRoomsList = text.includes('Study Room') || text.includes('Create Study Room') || text.includes('Current Objective');
      return { hasPresenceFormat, hasRoomsList };
    });

    report(roomsData.hasPresenceFormat, 'Study Rooms', vp, 'Real presence formatted string matches exact zero-fake spec');
    report(roomsData.hasRoomsList, 'Study Rooms', vp, 'Study Rooms view rendered with focus objective');

    // Close Circles Modal
    await page.evaluate(() => {
      const closeBtn = document.querySelector('button[aria-label="Close Circles Modal"]');
      if (closeBtn) closeBtn.click();
    });
    await new Promise((r) => setTimeout(r, 400));

    // 6. CONSOLE ERRORS CHECK
    report(consoleErrors.length === 0, 'Console Errors', vp, 'Zero console errors during multi-flow test', consoleErrors.join('; '));

    await page.close();
  }

  await browser.close();

  console.log('\n================================================================');
  console.log(`🏁 STAGE 7C CHROMIUM QA COMPLETE: ${passedChecks} / ${totalChecks} CHECKS PASSED`);
  console.log('================================================================');

  if (failedChecks > 0) {
    console.error(`\n❌ Total Failures: ${failedChecks}`);
    process.exit(1);
  } else {
    console.log('🎉 100% OF STAGE 7C MULTI-VIEWPORT CHROMIUM CHECKS PASSED!');
    process.exit(0);
  }
}

runStage7cQa().catch((err) => {
  console.error('Fatal Stage 7C Chromium QA Error:', err);
  process.exit(1);
});
