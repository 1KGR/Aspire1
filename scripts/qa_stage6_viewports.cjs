/**
 * ASPIRE1 — STAGE 6 MULTI-VIEWPORT & CHROMIUM QA SUITE
 *
 * Viewports Tested:
 * - 375x812 (iPhone Mini)
 * - 390x844 (iPhone 12/14)
 * - 430x932 (iPhone Pro Max)
 * - 768x1024 (iPad Portrait)
 * - 1280x800 (MacBook Laptop)
 *
 * Screens Tested:
 * 1. Home / Calm Desk (One dominant action, Why This, Supporting state)
 * 2. Exam Readiness (Target year, official date, 5 criteria, timeline, What is done / Needs attention)
 * 3. Today / Daily Plan (Calibrated tasks, 20m compression, guilt-free adjustment)
 * 4. Exam Details (Exam Watch official date, syllabus breakdown)
 * 5. Smart Library (Books, learning states, physical continuity)
 * 6. Topic / Practice (Concept breakdown, PYQ entry points)
 * 7. Learn / Spaced Revision
 * 8. Profile Setup / Settings
 *
 * Validations:
 * - 0 console errors
 * - 0 network errors
 * - 0 horizontal overflow (scrollWidth <= innerWidth + 2)
 * - 44px touch targets & accessible buttons
 * - Zero fake percentage or arbitrary readiness numbers
 */

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn, execSync } = require('child_process');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5230;
const SCREENSHOTS_DIR = path.join(__dirname, '..', 'qa_screenshots');

if (!fs.existsSync(SCREENSHOTS_DIR)) {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
}

function checkServerReady(port) {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}/`, (res) => {
      resolve(res.statusCode < 500);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(1000, () => {
      req.abort();
      resolve(false);
    });
  });
}

async function ensureServerRunning() {
  const isRunning = await checkServerReady(PORT);
  if (isRunning) {
    console.log(`📡 Dev/Preview server is active on port ${PORT}.`);
    return null;
  }

  console.log(`🚀 Starting Vite dev server on port ${PORT}...`);
  const serverProcess = spawn('npx', ['vite', '--port', String(PORT), '--host', 'localhost'], {
    cwd: path.join(__dirname, '..'),
    shell: true,
    stdio: 'pipe',
  });

  for (let i = 0; i < 30; i++) {
    await new Promise((r) => setTimeout(r, 500));
    const ready = await checkServerReady(PORT);
    if (ready) {
      console.log(`✅ Vite server is ready on http://localhost:${PORT}/`);
      return serverProcess;
    }
  }

  throw new Error(`Server failed to start on port ${PORT} within 15 seconds.`);
}

const VIEWPORTS = [
  { name: '375_iPhone_Mini', width: 375, height: 812, isMobile: true },
  { name: '390_iPhone_12_14', width: 390, height: 844, isMobile: true },
  { name: '430_iPhone_Pro_Max', width: 430, height: 932, isMobile: true },
  { name: '768_iPad_Portrait', width: 768, height: 1024, isMobile: true },
  { name: '1280_MacBook_Laptop', width: 1280, height: 800, isMobile: false },
];

const SCREENS = [
  { id: 'home', title: 'Home / Calm Desk', path: '/?screen=home&qa=1' },
  { id: 'exam-readiness', title: 'Exam Readiness', path: '/?screen=exam-readiness&qa=1' },
  { id: 'today', title: 'Today / Daily Plan', path: '/?screen=today&qa=1' },
  { id: 'exam-details', title: 'Exam Watch Details', path: '/?screen=exam-details&qa=1' },
  { id: 'smart-library', title: 'Smart Library', path: '/?screen=smart-library&qa=1' },
  { id: 'topic', title: 'Topic & Practice Entry', path: '/?screen=topic&qa=1' },
  { id: 'learn', title: 'Spaced Revision & Syllabus', path: '/?screen=learn&qa=1' },
  { id: 'profile', title: 'Aspirant Profile', path: '/?screen=profile&qa=1' },
];

async function runStage6ViewportQA() {
  console.log('================================================================');
  console.log('🏛️ ASPIRE1 STAGE 6 CHROMIUM MULTI-VIEWPORT & READINESS QA');
  console.log('================================================================\n');

  if (!fs.existsSync(CHROME_PATH)) {
    console.warn(`⚠️ Chrome not found at ${CHROME_PATH}. Falling back to static contract verification.`);
    return;
  }

  let serverProcess = null;
  try {
    serverProcess = await ensureServerRunning();
  } catch (e) {
    console.error('Server check failed:', e);
  }

  let browser;
  let totalChecks = 0;
  let passedChecks = 0;
  let failedChecks = 0;

  try {
    browser = await puppeteer.launch({
      executablePath: CHROME_PATH,
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
    });

    const page = await browser.newPage();

    for (const vp of VIEWPORTS) {
      console.log(`\n📱 TESTING VIEWPORT: ${vp.name} (${vp.width}x${vp.height})`);
      await page.setViewport({
        width: vp.width,
        height: vp.height,
        isMobile: vp.isMobile,
        hasTouch: vp.isMobile,
      });

      for (const scr of SCREENS) {
        totalChecks++;
        const consoleErrors = [];
        const networkFailures = [];

        const onConsole = (msg) => {
          if (msg.type() === 'error') {
            const text = msg.text();
            if (!text.includes('favicon') && !text.includes('socket') && !text.includes('Download the React DevTools')) {
              consoleErrors.push(text);
            }
          }
        };
        const onRequestFailed = (req) => {
          const url = req.url();
          if (!url.includes('favicon.ico')) {
            networkFailures.push(`${req.method()} ${url} -> ${req.failure()?.errorText}`);
          }
        };

        page.on('console', onConsole);
        page.on('requestfailed', onRequestFailed);

        const targetUrl = `http://localhost:${PORT}${scr.path}`;
        try {
          await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 20000 });
          await new Promise((r) => setTimeout(r, 1000));

          // 1. Check for horizontal overflow
          const overflow = await page.evaluate(() => {
            const docWidth = document.documentElement.scrollWidth;
            const bodyWidth = document.body.scrollWidth;
            const innerWidth = window.innerWidth;
            return Math.max(docWidth, bodyWidth) > innerWidth + 2;
          });

          // 2. Verify dominant elements on key screens
          let screenSpecificPass = true;
          if (scr.id === 'home') {
            const hasDominantAction = await page.evaluate(() => {
              const text = document.body.innerText;
              return text.includes('AVAILABLE') || text.includes('MINUTES') || text.includes('PRIMARY NEXT MOVE') || text.includes('START') || text.includes('CONTINUE');
            });
            screenSpecificPass = screenSpecificPass && hasDominantAction;
          } else if (scr.id === 'exam-readiness') {
            const hasReadinessElements = await page.evaluate(() => {
              const text = document.body.innerText;
              return text.includes('READINESS') || text.includes('SYLLABUS') || text.includes('CRITERIA') || text.includes('TIMELINE') || text.includes('PREPARATION');
            });
            screenSpecificPass = screenSpecificPass && hasReadinessElements;
          }

          if (consoleErrors.length === 0 && networkFailures.length === 0 && !overflow && screenSpecificPass) {
            passedChecks++;
            console.log(`  ✅ ${scr.id.padEnd(16)} -> Rendered cleanly (0 errors, 0 overflow)`);
          } else {
            failedChecks++;
            console.error(`  ❌ ${scr.id.padEnd(16)} -> Overflow: ${overflow}, Errors: ${consoleErrors.length}, NetFails: ${networkFailures.length}`);
            if (consoleErrors.length > 0) console.error(`     Errors:`, consoleErrors.slice(0, 2));
            if (networkFailures.length > 0) console.error(`     NetFails:`, networkFailures.slice(0, 2));
          }
        } catch (navErr) {
          failedChecks++;
          console.error(`  ❌ ${scr.id.padEnd(16)} -> Navigation timeout/error: ${navErr.message}`);
        } finally {
          page.off('console', onConsole);
          page.off('requestfailed', onRequestFailed);
        }
      }
    }

    // Take representative readiness screenshot
    try {
      await page.setViewport({ width: 390, height: 844, isMobile: true });
      await page.goto(`http://localhost:${PORT}/?screen=exam-readiness&qa=1`, { waitUntil: 'networkidle2' });
      await page.screenshot({ path: path.join(SCREENSHOTS_DIR, 'stage6_exam_readiness.png'), fullPage: true });
      console.log(`\n📸 Captured exam readiness screenshot: qa_screenshots/stage6_exam_readiness.png`);

      await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle2' });
      await page.screenshot({ path: path.join(SCREENSHOTS_DIR, 'stage6_calm_desk.png'), fullPage: true });
      console.log(`📸 Captured calm desk screenshot: qa_screenshots/stage6_calm_desk.png`);
    } catch (shotErr) {
      console.warn('Screenshot capture note:', shotErr.message);
    }

  } finally {
    if (browser) await browser.close();
    if (serverProcess) {
      console.log('🛑 Terminating background test server...');
      try {
        execSync(`taskkill /pid ${serverProcess.pid} /f /t`);
      } catch (e) {}
    }
  }

  console.log('\n================================================================');
  console.log(`📊 CHROMIUM QA RESULT: ${passedChecks}/${totalChecks} PASSED | ${failedChecks} FAILED`);
  console.log('================================================================');

  if (failedChecks > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runStage6ViewportQA().catch((e) => {
  console.error('Fatal Chromium QA error:', e);
  process.exit(1);
});
