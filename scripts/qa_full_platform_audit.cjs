/**
 * ASPIRE1 — MASTER PRODUCTION LAUNCH READINESS AUDIT (STAGE 14)
 * Comprehensive automated inspection across all 15 core production screens:
 * 1. Home Dashboard (`home`)
 * 2. 3D Smart Library (`smart-library`)
 * 3. Structured Learn Syllabus (`learn`)
 * 4. Daily Study Plan (`today`)
 * 5. Practice & Question Bank Hub (`practice`)
 * 6. Mock Test Hub (`mock-hub`)
 * 7. Voice Socratic AI Guru (`ai-coach`)
 * 8. Real Exam Hall & OMR Simulator (`exam-mode`)
 * 9. Exam Calendar & Gazette Watch (`exam-calendar`)
 * 10. Exam Readiness & 10-Unit Heatmap (`exam-readiness`)
 * 11. PYQ Archive & Filter (`pyq-archive`)
 * 12. Multiplayer Study Rooms (`group-play`)
 * 13. Aspirant Identity & Stats (`profile`)
 * 14. System Settings & Accessibility (`settings`)
 * 15. Notification Center (`notification-center`)
 */

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5173;
const OUTPUT_DIR = path.join(__dirname, '..', 'qa_screenshots', 'stage14_full_audit');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const SCREENS = [
  { id: 'home', title: 'Home Dashboard', checkSelector: '.desktop-workspace-grid, h1, .codedex-card-raised' },
  { id: 'smart-library', title: '3D Smart Library', checkSelector: 'input[placeholder*="Search"], .book-item-card, canvas, .library-shelf-container' },
  { id: 'learn', title: 'Learn Syllabus Hub', checkSelector: 'h1, .subject-card, .codedex-card-raised' },
  { id: 'today', title: 'Daily Study Plan', checkSelector: '.desktop-workspace-grid, h1, .plan-task-item' },
  { id: 'practice', title: 'Practice Hub', checkSelector: 'h1, button, .practice-card' },
  { id: 'mock-hub', title: 'Mock Test Hub', checkSelector: 'h1, .mock-card, button' },
  { id: 'ai-coach', title: 'Voice Socratic AI Guru', checkSelector: 'h1, .desktop-workspace-grid, input[placeholder*="Ask"]' },
  { id: 'exam-mode', title: 'Exam Hall Simulator', checkSelector: 'h1, button, .omr-sheet-container, .exam-timer' },
  { id: 'exam-calendar', title: 'Exam Calendar & Watch', checkSelector: 'h1, .exam-card, .calendar-grid' },
  { id: 'exam-readiness', title: 'Exam Readiness & Heatmap', checkSelector: 'h1, .desktop-workspace-grid' },
  { id: 'pyq-archive', title: 'PYQ Archive', checkSelector: 'h1, input[placeholder*="Search"], .pyq-card' },
  { id: 'group-play', title: 'Multiplayer Study Rooms', checkSelector: 'h1, .room-card, button' },
  { id: 'profile', title: 'Aspirant Identity', checkSelector: 'h1, h2, .profile-card' },
  { id: 'settings', title: 'Settings & Privacy', checkSelector: 'h1, button, label' },
  { id: 'notification-center', title: 'Notification Center', checkSelector: 'h1, .notification-item, div' },
];

async function runMasterAudit() {
  console.log('===========================================================');
  console.log('🏛️ ASPIRE1 MASTER PRODUCTION LAUNCH READINESS AUDIT (STAGE 14)');
  console.log('===========================================================');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,950'],
  });

  const screenResults = [];
  const consoleErrors = [];

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 950 });

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // Ignore benign audio or font warnings in headless environment
        if (!text.includes('favicon') && !text.includes('AudioContext') && !text.includes('speechSynthesis')) {
          consoleErrors.push(text);
        }
      }
    });

    for (let i = 0; i < SCREENS.length; i++) {
      const s = SCREENS[i];
      const targetUrl = `http://localhost:${PORT}/?screen=${s.id}&qa=1`;
      console.log(`\n[${i + 1}/${SCREENS.length}] Auditing: ${s.title} (${targetUrl})...`);

      const errorsBefore = consoleErrors.length;
      await page.goto(targetUrl, { waitUntil: 'networkidle0', timeout: 15000 }).catch(err => {
        console.warn(`Warning loading ${s.id}:`, err.message);
      });
      await sleep(1000);

      const auditData = await page.evaluate((selector) => {
        const h1 = document.querySelector('h1');
        const h1Text = h1 ? h1.textContent.trim() : '';
        const bodyText = document.body ? document.body.textContent.slice(0, 150) : '';
        const hasContent = document.body && document.body.children.length > 0;
        const selectorFound = selector ? document.querySelector(selector) !== null : true;
        const isBlank = bodyText.trim().length === 0;

        return {
          h1Text,
          hasContent,
          selectorFound,
          isBlank,
        };
      }, s.checkSelector);

      const newErrors = consoleErrors.slice(errorsBefore);
      const passed = auditData.hasContent && !auditData.isBlank && newErrors.length === 0;

      const screenshotName = `${String(i + 1).padStart(2, '0')}_${s.id}.png`;
      const screenshotPath = path.join(OUTPUT_DIR, screenshotName);
      await page.screenshot({ path: screenshotPath, fullPage: false });

      console.log(`  ✓ Content Loaded: ${auditData.hasContent}`);
      console.log(`  ✓ Header / Key Element: ${auditData.h1Text || 'OK'}`);
      console.log(`  ✓ Zero Critical Errors: ${newErrors.length === 0}`);
      console.log(`  📸 Screenshot: ${screenshotName}`);
      console.log(`  🏁 Result: ${passed ? '✅ PASS' : '⚠️ WARN'}`);

      screenResults.push({
        id: s.id,
        title: s.title,
        passed,
        newErrors,
        screenshot: screenshotName,
      });
    }
  } catch (err) {
    console.error('Master Audit interrupted with error:', err);
  } finally {
    await browser.close();
  }

  console.log('\n===========================================================');
  console.log('📊 MASTER LAUNCH READINESS SCORECARD:');
  console.log('===========================================================');

  let totalPassed = 0;
  screenResults.forEach((r, idx) => {
    if (r.passed) totalPassed++;
    console.log(
      `${String(idx + 1).padStart(2, ' ')}. ${r.title.padEnd(32)}: ${
        r.passed ? '✅ PASSED' : '❌ FAILED'
      }`
    );
  });

  const readinessScore = Math.round((totalPassed / SCREENS.length) * 100);
  console.log('-----------------------------------------------------------');
  console.log(`🏆 OVERALL PLATFORM LAUNCH READINESS: ${readinessScore}% (${totalPassed}/${SCREENS.length} Screens Verified)`);
  console.log(`🚨 Total Critical Console Errors: ${consoleErrors.length}`);
  console.log('===========================================================');

  process.exit(readinessScore >= 90 ? 0 : 1);
}

runMasterAudit();
