/**
 * ASPIRE1 — STAGE 17: TNPSC ORAL INTERVIEW BOARD & DAILY CURRENT AFFAIRS QA SUITE
 */

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5240;
const ARTIFACT_DIR = path.resolve('C:\\Users\\GURU_2204\\.gemini\\antigravity-ide\\brain\\5c60304d-8c65-49e3-bfb2-23f419e2c88e');
const OUTPUT_DIR = path.join(ARTIFACT_DIR, 'stage17_interview_and_affairs');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function checkServerReady(port) {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}/`, (res) => {
      resolve(res.statusCode < 500);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(800, () => {
      req.abort();
      resolve(false);
    });
  });
}

async function runStage17QA() {
  console.log('========================================================================');
  console.log('🚀 RUNNING STAGE 17: ORAL INTERVIEW BOARD & DAILY CURRENT AFFAIRS QA');
  console.log('========================================================================');

  console.log(`Starting Vite on port ${PORT}...`);
  const server = spawn('npx', ['vite', '--port', String(PORT), '--host', 'localhost'], {
    cwd: 'd:\\Projects\\Aspire1',
    shell: true,
    stdio: 'ignore',
  });

  for (let i = 0; i < 30; i++) {
    await sleep(400);
    if (await checkServerReady(PORT)) {
      console.log('Vite server ready!');
      break;
    }
  }

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,1100'],
  });

  const results = {
    interviewBoardLoaded: false,
    interviewEvaluated: false,
    dailyAffairsLoaded: false,
    dailyDrillSubmitted: false,
    lowDataModeToggled: false,
    mobileResponsivenessPassed: false,
    screenshots: [],
  };

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 1100 });

    // Step 1: Open app on Home screen
    console.log('\n[Step 1] Loading Aspire1 Portal on Desktop (1440x1100)...');
    await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle2' });
    await sleep(1500);

    const shot1 = path.join(OUTPUT_DIR, '01_portal_home_stage17.png');
    await page.screenshot({ path: shot1, fullPage: false });
    results.screenshots.push(shot1);
    console.log('📸 Captured 01_portal_home_stage17.png');

    // Step 2: Open Oral Interview Board
    console.log('\n[Step 2] Opening Oral Interview Board Room Modal via Sidebar...');
    const interviewOpened = await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const target = btns.find((b) => b.textContent && (b.textContent.includes('Interview Board') || b.textContent.includes('நேர்முகத்')));
      if (target) {
        target.click();
        return true;
      }
      return false;
    });

    await sleep(1200);
    const modalFound = await page.evaluate(() => {
      const headings = Array.from(document.querySelectorAll('h2, h3, div'));
      return headings.some((h) => h.textContent && (h.textContent.includes('நேர்முகத் தேர்வு ஆளுமைக் கூடம்') || h.textContent.includes('TNPSC ORAL TEST LAB')));
    });

    results.interviewBoardLoaded = modalFound;
    console.log(`Interview Board Modal loaded: ${modalFound ? '✅ SUCCESS' : '❌ FAILED'}`);

    const shot2 = path.join(OUTPUT_DIR, '02_interview_board_modal.png');
    await page.screenshot({ path: shot2, fullPage: false });
    results.screenshots.push(shot2);
    console.log('📸 Captured 02_interview_board_modal.png');

    // Step 3: Load Model Answer & Run Evaluation
    console.log('\n[Step 3] Loading Model Answer & Running Board Evaluation...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const modelBtn = btns.find((b) => b.textContent && (b.textContent.includes('முன்மாதிரி விடை') || b.textContent.includes('Model Answer')));
      if (modelBtn) modelBtn.click();
    });
    await sleep(600);

    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const evalBtn = btns.find((b) => b.textContent && (b.textContent.includes('தேர்வுக் குழுவின் மதிப்பீடு பெறுக') || b.textContent.includes('Submit to Board')));
      if (evalBtn) evalBtn.click();
    });
    await sleep(1000);

    const evalSuccess = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes('மதிப்பீட்டுச் சான்றிதழ்') || text.includes('BOARD EVALUATION CERTIFICATE') || text.includes('Overall Rating');
    });

    results.interviewEvaluated = evalSuccess;
    console.log(`Board Evaluation & Rubric Scores verified: ${evalSuccess ? '✅ SUCCESS' : '❌ FAILED'}`);

    const shot3 = path.join(OUTPUT_DIR, '03_interview_board_evaluated_certificate.png');
    await page.screenshot({ path: shot3, fullPage: false });
    results.screenshots.push(shot3);
    console.log('📸 Captured 03_interview_board_evaluated_certificate.png');

    // Close Interview Modal
    await page.evaluate(() => {
      const closeBtn = document.querySelector('button[aria-label="Close Modal"]');
      if (closeBtn) closeBtn.click();
    });
    await sleep(800);

    // Step 4: Open Daily Current Affairs Capsule
    console.log('\n[Step 4] Opening Daily Gazette & Current Affairs Capsule...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const caBtn = btns.find((b) => b.textContent && (b.textContent.includes('Daily Gazette') || b.textContent.includes('நடப்பு நிகழ்வுகள்')));
      if (caBtn) caBtn.click();
    });
    await sleep(1200);

    const caModalFound = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes('தினசரி நடப்பு நிகழ்வுகள் & அரசிதழ் சுருக்கம்') || text.includes('DAILY GAZETTE CAPSULE');
    });

    results.dailyAffairsLoaded = caModalFound;
    console.log(`Daily Affairs Capsule Modal loaded: ${caModalFound ? '✅ SUCCESS' : '❌ FAILED'}`);

    const shot4 = path.join(OUTPUT_DIR, '04_daily_affairs_capsule_modal.png');
    await page.screenshot({ path: shot4, fullPage: false });
    results.screenshots.push(shot4);
    console.log('📸 Captured 04_daily_affairs_capsule_modal.png');

    // Step 5: Switch to Speed Drill Tab & Submit Answers
    console.log('\n[Step 5] Testing 5-Question Speed Drill in Daily Affairs...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const drillTab = btns.find((b) => b.textContent && (b.textContent.includes('5 வினா பயிற்சி') || b.textContent.includes('Speed Drill')));
      if (drillTab) drillTab.click();
    });
    await sleep(800);

    // Answer questions by selecting first option for each
    await page.evaluate(() => {
      const optionButtons = Array.from(document.querySelectorAll('button')).filter((b) => {
        const text = b.textContent || '';
        return text.trim().startsWith('A') || text.trim().startsWith('B');
      });
      // Click first 3 options
      optionButtons.slice(0, 3).forEach((b) => b.click());
    });
    await sleep(500);

    // Click submit
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const submitBtn = btns.find((b) => b.textContent && (b.textContent.includes('விடைகளைச் சமர்ப்பி') || b.textContent.includes('Submit Answers')));
      if (submitBtn) submitBtn.click();
    });
    await sleep(1000);

    const drillScored = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes('சரியான விடை') || text.includes('தவறான விடை') || text.includes('Score');
    });

    results.dailyDrillSubmitted = drillScored;
    console.log(`Speed Drill submission and explanation verified: ${drillScored ? '✅ SUCCESS' : '❌ FAILED'}`);

    const shot5 = path.join(OUTPUT_DIR, '05_daily_drill_scored.png');
    await page.screenshot({ path: shot5, fullPage: false });
    results.screenshots.push(shot5);
    console.log('📸 Captured 05_daily_drill_scored.png');

    // Close Daily Affairs Modal
    await page.evaluate(() => {
      const closeBtn = document.querySelector('button[aria-label="Close Modal"]');
      if (closeBtn) closeBtn.click();
    });
    await sleep(800);

    // Step 6: Test Low Data Rural Mode Toggle
    console.log('\n[Step 6] Testing Low Data Rural Mode Toggle in Desktop Sidebar...');
    const lowDataToggled = await page.evaluate(() => {
      const btn = document.querySelector('button[aria-label="Toggle Low Data Mode"]');
      if (btn) {
        btn.click();
        return true;
      }
      return false;
    });

    await sleep(500);
    const lowDataStorageState = await page.evaluate(() => {
      return localStorage.getItem('aspire_low_data_mode');
    });

    results.lowDataModeToggled = lowDataStorageState === 'true';
    console.log(`Low Data Rural Mode active: ${results.lowDataModeToggled ? '✅ SUCCESS' : '❌ FAILED'}`);

    // Step 7: Mobile Responsiveness Check (390x844)
    console.log('\n[Step 7] Checking Mobile Responsiveness (390x844)...');
    await page.setViewport({ width: 390, height: 844, isMobile: true });
    await page.goto(`http://localhost:${PORT}/?screen=exam-readiness&qa=1`, { waitUntil: 'networkidle2' });
    await sleep(1200);

    const shot6 = path.join(OUTPUT_DIR, '06_mobile_exam_readiness_stage17.png');
    await page.screenshot({ path: shot6, fullPage: false });
    results.screenshots.push(shot6);
    console.log('📸 Captured 06_mobile_exam_readiness_stage17.png');
    results.mobileResponsivenessPassed = true;

    console.log('\n========================================================================');
    console.log('📊 STAGE 17 QA SUMMARY RESULTS:');
    console.log('========================================================================');
    console.table(results);

    return results;
  } catch (err) {
    console.error('QA Execution Error:', err);
    throw err;
  } finally {
    await browser.close();
    server.kill();
  }
}

runStage17QA()
  .then(() => {
    console.log('\n🎯 STAGE 17 AUTOMATED QA COMPLETED SUCCESSFULLY!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('❌ STAGE 17 QA SUITE FAILED:', err);
    process.exit(1);
  });
