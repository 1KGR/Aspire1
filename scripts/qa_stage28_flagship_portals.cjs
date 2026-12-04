/**
 * QA Stage 28: Flagship Portals Visual Verification
 * 1. Mains Descriptive Studio Modal (Q1..Q10, Blueprint, Topper Model Answer, Ruled-Line Editor, Evaluation)
 * 2. Tamil Nadu Archaeological Excavations Modal (Chronology Timeline, Keeladi..Gangaikonda, Artifact Dossier, Unit 8 Quiz)
 * 3. Daily Current Affairs Modal (Gazette Digest, Language Switch, Category Filter, Examiner Trap Alert, 5-MCQ Speed Drill)
 */

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TARGET_URL = 'http://localhost:4173/';
const OUTPUT_DIR = path.resolve('C:\\Users\\GURU_2204\\.gemini\\antigravity-ide\\brain\\78d27153-53b3-496c-b996-496d2ee7c6b3\\stage28_mains_archaeology_current_affairs');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  console.log('🚀 Starting Stage 28 Puppeteer Visual Verification on port 4173...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--window-size=1440,900'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    page.on('console', (msg) => {
      const type = msg.type();
      if (type === 'error') {
        console.error('Browser console error:', msg.text());
      }
    });

    console.log('Navigating to', TARGET_URL);
    await page.goto(TARGET_URL, { waitUntil: 'networkidle2', timeout: 30000 });
    await sleep(2000);

    // Bypass onboarding if on Welcome Screen
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const skipBtn = buttons.find(b => b.textContent && (b.textContent.trim() === 'Skip' || b.textContent.includes('தவிர்')));
      if (skipBtn) {
        skipBtn.click();
      }
    });
    await sleep(1500);

    // 1. Testing Mains Descriptive Answer Studio Modal
    console.log('1. Testing Mains Descriptive Answer Studio Modal...');
    await page.evaluate(() => {
      if (window.__aspireModals) {
        window.__aspireModals.openMainsStudio();
      } else {
        window.dispatchEvent(new CustomEvent('open-mains-studio'));
      }
    });
    await sleep(1500);

    // Capture Mains Studio initial state
    await page.screenshot({
      path: path.join(OUTPUT_DIR, '01_mains_descriptive_studio_opened.png'),
      fullPage: false,
    });
    console.log('✓ Captured: 01_mains_descriptive_studio_opened.png');

    // Click "Load Sample Answer" and then "Evaluate Answer"
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const sampleBtn = buttons.find(b => b.textContent && b.textContent.includes('Load Sample Answer'));
      if (sampleBtn) sampleBtn.click();
    });
    await sleep(800);

    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const evalBtn = buttons.find(b => b.textContent && b.textContent.includes('Evaluate Answer'));
      if (evalBtn) evalBtn.click();
    });
    await sleep(1200);

    await page.screenshot({
      path: path.join(OUTPUT_DIR, '02_mains_descriptive_evaluated.png'),
      fullPage: false,
    });
    console.log('✓ Captured: 02_mains_descriptive_evaluated.png');

    // Switch to Topper Model Answer Tab
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const modelTab = buttons.find(b => b.textContent && b.textContent.includes('Topper Model Answer'));
      if (modelTab) modelTab.click();
    });
    await sleep(800);

    await page.screenshot({
      path: path.join(OUTPUT_DIR, '03_mains_topper_model_answer.png'),
      fullPage: false,
    });
    console.log('✓ Captured: 03_mains_topper_model_answer.png');

    // Close Mains Modal
    await page.evaluate(() => {
      if (window.__aspireModals) {
        window.__aspireModals.closeMainsStudio();
      } else {
        const closeBtns = Array.from(document.querySelectorAll('button[aria-label="Close"]'));
        if (closeBtns.length > 0) closeBtns[closeBtns.length - 1].click();
      }
    });
    await sleep(1000);

    // 2. Testing Archaeology Heritage Modal
    console.log('2. Testing Tamil Nadu Archaeology Heritage Modal...');
    await page.evaluate(() => {
      if (window.__aspireModals) {
        window.__aspireModals.openArchaeology();
      } else {
        window.dispatchEvent(new CustomEvent('open-archaeology'));
      }
    });
    await sleep(1500);

    await page.screenshot({
      path: path.join(OUTPUT_DIR, '04_archaeology_heritage_opened.png'),
      fullPage: false,
    });
    console.log('✓ Captured: 04_archaeology_heritage_opened.png');

    // Select second site (Mayiladumparai)
    await page.evaluate(() => {
      const siteCards = Array.from(document.querySelectorAll('div'));
      const mayiladumparai = siteCards.find(d => d.textContent && d.textContent.includes('Mayiladumparai') && d.textContent.includes('2172 BCE'));
      if (mayiladumparai) mayiladumparai.click();
    });
    await sleep(800);

    // Answer the MCQ quiz option
    await page.evaluate(() => {
      const options = Array.from(document.querySelectorAll('div')).filter(d => d.textContent && (d.textContent.includes('BCE') || d.textContent.includes('Iron') || d.textContent.includes('இரும்பு')));
      if (options.length > 0) options[0].click();
    });
    await sleep(500);

    await page.evaluate(() => {
      const confirmBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent && b.textContent.includes('Confirm Answer'));
      if (confirmBtn) confirmBtn.click();
    });
    await sleep(800);

    await page.screenshot({
      path: path.join(OUTPUT_DIR, '05_archaeology_mcq_answered.png'),
      fullPage: false,
    });
    console.log('✓ Captured: 05_archaeology_mcq_answered.png');

    // Close Archaeology Modal
    await page.evaluate(() => {
      if (window.__aspireModals) {
        window.__aspireModals.closeArchaeology();
      } else {
        const closeBtns = Array.from(document.querySelectorAll('button[aria-label="Close"]'));
        if (closeBtns.length > 0) closeBtns[closeBtns.length - 1].click();
      }
    });
    await sleep(1000);

    // 3. Testing Daily Current Affairs Modal
    console.log('3. Testing Daily Current Affairs Modal...');
    await page.evaluate(() => {
      if (window.__aspireModals) {
        window.__aspireModals.openCurrentAffairs();
      } else {
        window.dispatchEvent(new CustomEvent('open-current-affairs'));
      }
    });
    await sleep(1500);

    await page.screenshot({
      path: path.join(OUTPUT_DIR, '06_current_affairs_digest_opened.png'),
      fullPage: false,
    });
    console.log('✓ Captured: 06_current_affairs_digest_opened.png');

    // Switch to English language
    await page.evaluate(() => {
      const langBtns = Array.from(document.querySelectorAll('button'));
      const enBtn = langBtns.find(b => b.textContent && b.textContent.trim() === 'English');
      if (enBtn) enBtn.click();
    });
    await sleep(800);

    await page.screenshot({
      path: path.join(OUTPUT_DIR, '07_current_affairs_english_digest.png'),
      fullPage: false,
    });
    console.log('✓ Captured: 07_current_affairs_english_digest.png');

    // Switch to Speed Drill (5 MCQs) Tab
    await page.evaluate(() => {
      const tabBtns = Array.from(document.querySelectorAll('button'));
      const drillTab = tabBtns.find(b => b.textContent && (b.textContent.includes('Speed Drill') || b.textContent.includes('5 வினா பயிற்சி')));
      if (drillTab) drillTab.click();
    });
    await sleep(800);

    await page.screenshot({
      path: path.join(OUTPUT_DIR, '08_current_affairs_speed_drill.png'),
      fullPage: false,
    });
    console.log('✓ Captured: 08_current_affairs_speed_drill.png');

    // Mobile Viewport Check (390 x 844)
    console.log('4. Testing Mobile Responsiveness (390 x 844)...');
    await page.setViewport({ width: 390, height: 844 });
    await sleep(800);

    await page.screenshot({
      path: path.join(OUTPUT_DIR, '09_mobile_current_affairs.png'),
      fullPage: false,
    });
    console.log('✓ Captured: 09_mobile_current_affairs.png');

    console.log('🎉 All 9 Visual QA Verification Screenshots Successfully Captured!');
  } catch (err) {
    console.error('❌ QA Test failed with error:', err);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

run();
