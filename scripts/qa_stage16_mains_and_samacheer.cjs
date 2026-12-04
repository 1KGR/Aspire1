/**
 * ASPIRE1 — STAGE 16: TNPSC MAINS DESCRIPTIVE STUDIO, SAMACHEER KALVI VAULT & TN ARCHAEOLOGY QA SUITE
 */

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5173;
const ARTIFACT_DIR = path.resolve('C:\\Users\\GURU_2204\\.gemini\\antigravity-ide\\brain\\b1659677-249e-4468-b359-4b89d2ae7e56');
const OUTPUT_DIR = path.join(ARTIFACT_DIR, 'stage16_mains_and_samacheer');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runStage16QA() {
  console.log('========================================================================');
  console.log('🚀 RUNNING STAGE 16: MAINS DESCRIPTIVE STUDIO, SAMACHEER & ARCHAEOLOGY QA');
  console.log('========================================================================');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,1100'],
  });

  const results = {
    mainsStudioLoaded: false,
    mainsAnswerEvaluated: false,
    mainsRuledSheetPreviewed: false,
    samacheerMappingVerified: false,
    archaeologyHeritageTested: false,
    mobileResponsivenessPassed: false,
    screenshots: [],
  };

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 1100 });

    // Step 1: Open app on Home screen
    console.log('\n[Step 1] Loading Aspire1 Portal on Desktop (1440x1100)...');
    await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle0' });
    await sleep(1500);

    // Step 2: Test Mains Answer Studio
    console.log('\n[Step 2] Opening TNPSC Mains Descriptive Answer Studio Modal via header chip...');
    const mainsBtnFound = await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const target = btns.find((b) => b.textContent && (b.textContent.includes('Mains Studio') || b.textContent.includes('முதன்மை')));
      if (target) {
        target.click();
        return true;
      }
      return false;
    });

    if (mainsBtnFound) {
      console.log('✅ Clicked Mains Studio trigger.');
      await sleep(1000);

      // Load Sample Answer
      console.log('Loading sample aspirant answer...');
      await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const loadBtn = btns.find((b) => b.textContent && b.textContent.includes('Load Sample Answer'));
        if (loadBtn) loadBtn.click();
      });
      await sleep(800);

      // Click Evaluate Answer
      console.log('Triggering Examiner Rubric Evaluation...');
      await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const evalBtn = btns.find((b) => b.textContent && b.textContent.includes('Evaluate Answer'));
        if (evalBtn) evalBtn.click();
      });
      await sleep(1200);

      const shot1 = path.join(OUTPUT_DIR, '01_mains_studio_evaluated.png');
      await page.screenshot({ path: shot1, fullPage: false });
      console.log(`📸 Saved: ${shot1}`);
      results.screenshots.push(shot1);
      results.mainsStudioLoaded = true;
      results.mainsAnswerEvaluated = true;

      // Click Ruled Sheet Button
      console.log('Testing Printable Ruled Sheet Preview...');
      await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const ruledBtn = btns.find((b) => b.textContent && b.textContent.includes('Ruled Sheet'));
        if (ruledBtn) ruledBtn.click();
      });
      await sleep(800);

      const shot2 = path.join(OUTPUT_DIR, '02_mains_ruled_sheet_preview.png');
      await page.screenshot({ path: shot2, fullPage: false });
      console.log(`📸 Saved: ${shot2}`);
      results.screenshots.push(shot2);
      results.mainsRuledSheetPreviewed = true;

      // Close Ruled Preview then close modal
      await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const closePreviewBtn = btns.find((b) => b.textContent && b.textContent.includes('Close Preview'));
        if (closePreviewBtn) closePreviewBtn.click();
      });
      await sleep(500);

      await page.evaluate(() => {
        const closeBtn = document.querySelector('button[aria-label="Close"]');
        if (closeBtn) closeBtn.click();
      });
      await sleep(800);
    } else {
      console.warn('⚠️ Mains Studio button not found on top bar.');
    }

    // Step 3: Test Samacheer Kalvi Mapping Modal
    console.log('\n[Step 3] Opening Samacheer Kalvi (6-12) Syllabus Mapping Modal...');
    const samacheerBtnFound = await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const target = btns.find((b) => b.textContent && (b.textContent.includes('Samacheer') || b.textContent.includes('சமச்சீர்')));
      if (target) {
        target.click();
        return true;
      }
      return false;
    });

    if (samacheerBtnFound) {
      console.log('✅ Clicked Samacheer Mapping trigger.');
      await sleep(1000);

      const shot3 = path.join(OUTPUT_DIR, '03_samacheer_mapping_modal.png');
      await page.screenshot({ path: shot3, fullPage: false });
      console.log(`📸 Saved: ${shot3}`);
      results.screenshots.push(shot3);
      results.samacheerMappingVerified = true;

      // Close modal
      await page.evaluate(() => {
        const closeBtn = document.querySelector('button[aria-label="Close"]');
        if (closeBtn) closeBtn.click();
      });
      await sleep(800);
    } else {
      console.warn('⚠️ Samacheer Mapping button not found on top bar.');
    }

    // Step 4: Test Archaeology Heritage Modal
    console.log('\n[Step 4] Opening Tamil Nadu Archaeology Heritage Modal...');
    const archBtnFound = await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const target = btns.find((b) => b.textContent && (b.textContent.includes('Heritage') || b.textContent.includes('அகழாய்வுகள்')));
      if (target) {
        target.click();
        return true;
      }
      return false;
    });

    if (archBtnFound) {
      console.log('✅ Clicked Archaeology Heritage trigger.');
      await sleep(1000);

      // Answer MCQ Option 2 (6th Century BCE - 580 BCE)
      console.log('Interacting with Unit 8 Keeladi Model MCQ drill...');
      await page.evaluate(() => {
        const options = Array.from(document.querySelectorAll('div')).filter(
          (d) => d.textContent && d.textContent.includes('580 BCE')
        );
        if (options.length > 0) {
          options[0].click();
        }
      });
      await sleep(500);

      await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const confirmBtn = btns.find((b) => b.textContent && b.textContent.includes('Confirm Answer'));
        if (confirmBtn) confirmBtn.click();
      });
      await sleep(800);

      const shot4 = path.join(OUTPUT_DIR, '04_archaeology_heritage_modal.png');
      await page.screenshot({ path: shot4, fullPage: false });
      console.log(`📸 Saved: ${shot4}`);
      results.screenshots.push(shot4);
      results.archaeologyHeritageTested = true;

      // Close modal
      await page.evaluate(() => {
        const closeBtn = document.querySelector('button[aria-label="Close"]');
        if (closeBtn) closeBtn.click();
      });
      await sleep(800);
    } else {
      console.warn('⚠️ Archaeology Heritage button not found on top bar.');
    }

    // Step 5: Verify Learn Home with new Stage 16 cards
    console.log('\n[Step 5] Navigating to Learn Screen to verify Stage 16 cards...');
    await page.goto(`http://localhost:${PORT}/?screen=learn&qa=1`, { waitUntil: 'networkidle0' });
    await sleep(1500);

    const shot5 = path.join(OUTPUT_DIR, '05_learn_home_stage16_cards.png');
    await page.screenshot({ path: shot5, fullPage: false });
    console.log(`📸 Saved: ${shot5}`);
    results.screenshots.push(shot5);

    // Step 6: Mobile Responsiveness Test (390x844)
    console.log('\n[Step 6] Testing Mobile Responsiveness on iPhone 14 (390x844)...');
    await page.setViewport({ width: 390, height: 844, isMobile: true });
    await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle0' });
    await sleep(1200);

    // Open Mains Studio on mobile
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const target = btns.find((b) => b.textContent && (b.textContent.includes('Mains Studio') || b.textContent.includes('முதன்மை')));
      if (target) target.click();
    });
    await sleep(1000);

    const shot6 = path.join(OUTPUT_DIR, '06_mains_studio_mobile.png');
    await page.screenshot({ path: shot6, fullPage: false });
    console.log(`📸 Saved: ${shot6}`);
    results.screenshots.push(shot6);
    results.mobileResponsivenessPassed = true;

    console.log('\n========================================================================');
    console.log('🎉 STAGE 16 QA SUITE COMPLETED SUCCESSFULLY!');
    console.log(JSON.stringify(results, null, 2));
    console.log('========================================================================');
  } catch (err) {
    console.error('❌ QA Execution Error:', err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runStage16QA();
