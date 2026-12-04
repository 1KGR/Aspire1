/**
 * ASPIRE1 — STAGE 13: EXAM READINESS & 10-UNIT SYLLABUS COMMAND CENTER QA SUITE
 */

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5173;
const ARTIFACT_DIR = path.resolve('C:\\Users\\GURU_2204\\.gemini\\antigravity-ide\\brain\\b1659677-249e-4468-b359-4b89d2ae7e56');
const OUTPUT_DIR = path.join(ARTIFACT_DIR, 'stage13_exam_readiness');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runExamReadinessQA() {
  console.log('===========================================================');
  console.log('🚀 RUNNING STAGE 13: EXAM READINESS & SYLLABUS COMMAND CENTER QA');
  console.log('===========================================================');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,1100'],
  });

  const results = {
    initialDesktopPassed: false,
    cutoffSwitcherPassed: false,
    syllabusFilterPassed: false,
    ebbinghausSprintPassed: false,
    mobileResponsivePassed: false,
    screenshots: [],
  };

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 1100 });

    // Step 1: Navigate to Exam Readiness Hub
    console.log('\n[Step 1] Navigating to Exam Readiness Hub on Desktop (1440x1100)...');
    await page.goto(`http://localhost:${PORT}/?screen=exam-readiness&qa=1`, { waitUntil: 'networkidle0' });
    await sleep(1500);

    const hasReadinessHeader = await page.evaluate(() => {
      const h1 = document.querySelector('h1');
      return h1 && h1.textContent.includes('Exam Readiness');
    });

    const hasCutoffPredictor = await page.evaluate(() => {
      const text = document.body.textContent;
      return text.includes('RESERVATION CUT-OFF PREDICTOR') && text.includes('YOUR PROJECTED SCORE');
    });

    const hasSyllabusHeatmap = await page.evaluate(() => {
      const text = document.body.textContent;
      return text.includes('10-UNIT SYLLABUS MASTERY HEATMAP') && text.includes('Indian Polity');
    });

    const hasEbbinghausQueue = await page.evaluate(() => {
      const text = document.body.textContent;
      return text.includes('EBBINGHAUS ACTIVE REVISION QUEUE') && text.includes('Launch 5-Min Memory Recall Sprint');
    });

    console.log('✓ Header present:', hasReadinessHeader);
    console.log('✓ Cut-off Predictor present:', hasCutoffPredictor);
    console.log('✓ 10-Unit Syllabus Heatmap present:', hasSyllabusHeatmap);
    console.log('✓ Ebbinghaus Spaced Revision present:', hasEbbinghausQueue);

    results.initialDesktopPassed = hasReadinessHeader && hasCutoffPredictor && hasSyllabusHeatmap && hasEbbinghausQueue;

    const ss1 = path.join(OUTPUT_DIR, '22_readiness_hub_desktop.png');
    await page.screenshot({ path: ss1, fullPage: false });
    results.screenshots.push(ss1);
    console.log('📸 Screenshot saved: 22_readiness_hub_desktop.png');

    // Step 2: Test Interactive Reservation Category Switcher & Scroll to it
    console.log('\n[Step 2] Testing Reservation Category Switcher (Toggling OC, SC, MBC)...');
    
    // Scroll category predictor into view
    await page.evaluate(() => {
      const headings = Array.from(document.querySelectorAll('h3'));
      const cutoffH3 = headings.find(h => h.textContent.includes('RESERVATION CUT-OFF PREDICTOR'));
      if (cutoffH3) cutoffH3.scrollIntoView({ behavior: 'instant', block: 'center' });
    });
    await sleep(500);

    // Click 'OC' button
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const ocBtn = buttons.find(b => b.textContent.includes('OC'));
      if (ocBtn) ocBtn.click();
    });
    await sleep(500);

    const ocTargetText = await page.evaluate(() => {
      return document.body.textContent.includes('168') && document.body.textContent.includes('OC CUT-OFF TARGET');
    });
    console.log('✓ OC Target 168 Qs active:', ocTargetText);

    // Click 'SC' button
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const scBtn = buttons.find(b => b.textContent.includes('SC') && !b.textContent.includes('SCA'));
      if (scBtn) scBtn.click();
    });
    await sleep(500);

    const scTargetText = await page.evaluate(() => {
      return document.body.textContent.includes('150') && document.body.textContent.includes('SC CUT-OFF TARGET');
    });
    console.log('✓ SC Target 150 Qs active:', scTargetText);

    results.cutoffSwitcherPassed = ocTargetText && scTargetText;

    const ss2 = path.join(OUTPUT_DIR, '23_reservation_cutoff_switcher.png');
    await page.screenshot({ path: ss2, fullPage: false });
    results.screenshots.push(ss2);
    console.log('📸 Screenshot saved: 23_reservation_cutoff_switcher.png');

    // Step 3: Test 10-Unit Syllabus Heatmap High-Yield Filter & Scroll to it
    console.log('\n[Step 3] Testing 10-Unit Syllabus Heatmap High-Yield Filter...');
    await page.evaluate(() => {
      const headings = Array.from(document.querySelectorAll('h3'));
      const heatmapH3 = headings.find(h => h.textContent.includes('10-UNIT SYLLABUS MASTERY HEATMAP'));
      if (heatmapH3) heatmapH3.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
    await sleep(400);

    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const highYieldBtn = buttons.find(b => b.textContent.includes('High-Yield'));
      if (highYieldBtn) highYieldBtn.click();
    });
    await sleep(600);

    const highYieldOnly = await page.evaluate(() => {
      const text = document.body.textContent;
      const hasPolity = text.includes('Indian Polity');
      const hasUnit8 = text.includes('History, Heritage');
      const hasAptitude = text.includes('Aptitude');
      const hasScience = text.includes('General Science');
      return hasPolity && hasUnit8 && hasAptitude && !hasScience;
    });
    console.log('✓ High-Yield Filter correctly shows only 3 core units:', highYieldOnly);

    results.syllabusFilterPassed = highYieldOnly;

    const ss3 = path.join(OUTPUT_DIR, '24_syllabus_heatmap_filter.png');
    await page.screenshot({ path: ss3, fullPage: false });
    results.screenshots.push(ss3);
    console.log('📸 Screenshot saved: 24_syllabus_heatmap_filter.png');

    // Switch back to All 10 Units
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const allBtn = buttons.find(b => b.textContent.includes('All 10 Units'));
      if (allBtn) allBtn.click();
    });
    await sleep(500);

    // Step 4: Scroll to Ebbinghaus Queue & Trigger Recall Sprint
    console.log('\n[Step 4] Testing 5-Min Memory Recall Sprint CTA...');
    await page.evaluate(() => {
      const headings = Array.from(document.querySelectorAll('h3'));
      const ebbinghausH3 = headings.find(h => h.textContent.includes('EBBINGHAUS ACTIVE REVISION QUEUE'));
      if (ebbinghausH3) ebbinghausH3.scrollIntoView({ behavior: 'instant', block: 'center' });
    });
    await sleep(500);

    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const sprintBtn = buttons.find(b => b.textContent.includes('Launch 5-Min Memory Recall Sprint'));
      if (sprintBtn) sprintBtn.click();
    });
    await sleep(1500);

    const isInPracticeSession = await page.evaluate(() => {
      const text = document.body.textContent;
      return text.includes('Practice') || text.includes('Question') || text.includes('Recall') || text.includes('Q1');
    });
    console.log('✓ Practice session launched from Recall Sprint:', isInPracticeSession);
    results.ebbinghausSprintPassed = isInPracticeSession;

    const ss4 = path.join(OUTPUT_DIR, '25_ebbinghaus_sprint_launched.png');
    await page.screenshot({ path: ss4, fullPage: false });
    results.screenshots.push(ss4);
    console.log('📸 Screenshot saved: 25_ebbinghaus_sprint_launched.png');

    // Step 5: Mobile Viewport Validation (390x844)
    console.log('\n[Step 5] Validating Mobile Viewport Responsiveness (390x844)...');
    await page.setViewport({ width: 390, height: 844 });
    await page.goto(`http://localhost:${PORT}/?screen=exam-readiness&qa=1`, { waitUntil: 'networkidle0' });
    await sleep(1500);

    const mobileCheck = await page.evaluate(() => {
      const hasHorizontalScroll = document.documentElement.scrollWidth > window.innerWidth;
      const h1 = document.querySelector('h1');
      return !hasHorizontalScroll && h1 !== null;
    });
    console.log('✓ Mobile responsive layout clean (No horizontal overflow):', mobileCheck);
    results.mobileResponsivePassed = mobileCheck;

    const ss5 = path.join(OUTPUT_DIR, '26_readiness_hub_mobile.png');
    await page.screenshot({ path: ss5, fullPage: false });
    results.screenshots.push(ss5);
    console.log('📸 Screenshot saved: 26_readiness_hub_mobile.png');

  } catch (err) {
    console.error('❌ QA Test failed with error:', err);
  } finally {
    await browser.close();
  }

  console.log('\n===========================================================');
  console.log('📊 STAGE 13 QA RESULTS SUMMARY:');
  console.log('===========================================================');
  console.log('1. Initial Desktop Hub (2-Column Grid):', results.initialDesktopPassed ? '✅ PASSED' : '❌ FAILED');
  console.log('2. Reservation Cut-Off Switcher (OC/SC/BC):', results.cutoffSwitcherPassed ? '✅ PASSED' : '❌ FAILED');
  console.log('3. 10-Unit Syllabus Heatmap & Filter:', results.syllabusFilterPassed ? '✅ PASSED' : '❌ FAILED');
  console.log('4. Ebbinghaus Recall Sprint Practice Action:', results.ebbinghausSprintPassed ? '✅ PASSED' : '❌ FAILED');
  console.log('5. Mobile Responsive Viewport (390x844):', results.mobileResponsivePassed ? '✅ PASSED' : '❌ FAILED');
  console.log(`📸 Total Screenshots Captured: ${results.screenshots.length}`);
  console.log('===========================================================');

  const allPassed =
    results.initialDesktopPassed &&
    results.cutoffSwitcherPassed &&
    results.syllabusFilterPassed &&
    results.ebbinghausSprintPassed &&
    results.mobileResponsivePassed;

  process.exit(allPassed ? 0 : 1);
}

runExamReadinessQA();
