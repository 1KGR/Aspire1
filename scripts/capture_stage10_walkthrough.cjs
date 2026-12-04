/**
 * ASPIRE1 — STAGE 10 & 9 VISUAL VERIFICATION & SCREENSHOT CAPTURE
 * Captures high-res visuals for Examiner Trap Vision OCR, Spoken AI Teacher, and Study Circles Sprint
 */

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5173;
const ARTIFACT_DIR = path.resolve('C:\\Users\\GURU_2204\\.gemini\\antigravity-ide\\brain\\b1659677-249e-4468-b359-4b89d2ae7e56');
const OUTPUT_DIR = path.join(ARTIFACT_DIR, 'stage10_visuals');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runVisualWalkthrough() {
  console.log('Launching local Chrome for visual walkthrough...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,850'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 850 });

    // 1. Learn Screen -> Mistakes Notebook -> Scanner
    console.log('Navigating to Learn screen with QA bypass...');
    await page.goto(`http://localhost:${PORT}/?screen=learn&qa=1`, { waitUntil: 'networkidle2', timeout: 20000 });
    await sleep(1500);

    console.log('Clicking Mistakes Notebook card...');
    await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll('.practice-3d-card'));
      const mistakeCard = cards.find(c => c.textContent && (c.textContent.includes('Mistake Notebook') || c.textContent.includes('தவறு') || c.textContent.includes('Gap Drills')));
      if (mistakeCard) mistakeCard.click();
    });
    await sleep(1500);

    console.log('Opening Offline Academy Paper Scanner modal...');
    const scannerBtn = await page.waitForSelector('[data-testid="open-offline-scanner-btn"]', { timeout: 8000 });
    if (scannerBtn) await scannerBtn.click();
    await sleep(1200);

    // Click "Load Sample Polity Trap Question"
    console.log('Loading sample question snippet...');
    await page.evaluate(() => {
      const sampleBtn = Array.from(document.querySelectorAll('button')).find(b => 
        b.textContent && (b.textContent.includes('Load Sample') || b.textContent.includes('மாதிரி வினாவை'))
      );
      if (sampleBtn) sampleBtn.click();
    });
    await sleep(1200);

    // Scroll to and Click "Diagnose Examiner Trap & Auto-Save"
    console.log('Executing Examiner Trap Diagnosis...');
    await page.evaluate(() => {
      const scanBtn = Array.from(document.querySelectorAll('button')).find(b => 
        b.textContent && (b.textContent.includes('Diagnose Examiner Trap') || b.textContent.includes('பொறியைக் கண்டறி'))
      );
      if (scanBtn) {
        scanBtn.scrollIntoView({ behavior: 'instant', block: 'center' });
        scanBtn.click();
      }
    });
    console.log('Waiting for multimodal vision OCR diagnosis...');
    await sleep(5000); // Wait for diagnosis resolution and state update

    // Scroll modal down to reveal the full diagnosis card
    await page.evaluate(() => {
      const modalBody = document.querySelector('[aria-labelledby="scanner-modal-title"]')?.parentElement || document.querySelector('.overflow-y-auto');
      if (modalBody) {
        modalBody.scrollTop = modalBody.scrollHeight;
      }
    });
    await sleep(1000);

    const diagnosedShot = path.join(OUTPUT_DIR, '06_examiner_trap_diagnosed.png');
    await page.screenshot({ path: diagnosedShot });
    console.log(`Saved: ${diagnosedShot}`);

    // 2. Study Circles & Synchronized Sprint
    console.log('Navigating to Home Dashboard to open Study Circles...');
    await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle2', timeout: 20000 });
    await sleep(1500);

    console.log('Opening Study Circles via sidebar...');
    await page.evaluate(() => {
      // Find Study Circles in sidebar
      const sidebarItems = Array.from(document.querySelectorAll('button, div, a'));
      const circlesItem = sidebarItems.find(el => el.textContent && el.textContent.includes('Study Circles'));
      if (circlesItem) circlesItem.click();
    });
    await sleep(1500);

    const circlesModalShot = path.join(OUTPUT_DIR, '08_study_circles_modal.png');
    await page.screenshot({ path: circlesModalShot });
    console.log(`Saved: ${circlesModalShot}`);

    // Click into first study circle
    console.log('Entering study circle room...');
    await page.evaluate(() => {
      const circleCards = Array.from(document.querySelectorAll('button, div')).filter(el => 
        el.textContent && (el.textContent.includes('Enter Room') || el.textContent.includes('Join Circle') || el.textContent.includes('Group 1 Prelims') || el.textContent.includes('Mastermind'))
      );
      if (circleCards.length > 0) circleCards[0].click();
    });
    await sleep(1500);

    const sprintShot = path.join(OUTPUT_DIR, '09_synchronized_room_sprint.png');
    await page.screenshot({ path: sprintShot });
    console.log(`Saved: ${sprintShot}`);

    console.log('Walkthrough completed successfully!');
  } finally {
    await browser.close();
  }
}

runVisualWalkthrough().catch(err => {
  console.error('Walkthrough error:', err);
  process.exit(1);
});
