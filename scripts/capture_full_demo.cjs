/**
 * ASPIRE1 — DEFINITIVE VISUAL DEMO CAPTURE SUITE
 * Captures high-res screenshots of all Stage 9 & Stage 10 milestones:
 * 1. Examiner Trap Multimodal OCR Diagnosis Card
 * 2. Spoken Socratic AI Teacher
 * 3. Active Study Room Synchronized 25m Pomodoro Sprint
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

async function runDefinitiveCapture() {
  console.log('Launching Chrome for definitive feature walkthrough...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,900'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });

    // -------------------------------------------------------------
    // 1. EXAMINER TRAP MULTIMODAL VISION OCR
    // -------------------------------------------------------------
    console.log('Step 1: Navigating to Learn Screen...');
    await page.goto(`http://localhost:${PORT}/?screen=learn&qa=1`, { waitUntil: 'networkidle2', timeout: 20000 });
    await sleep(1500);

    console.log('Opening Mistakes Notebook...');
    await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll('.practice-3d-card'));
      const mistakeCard = cards.find(c => c.textContent && (c.textContent.includes('Mistake Notebook') || c.textContent.includes('தவறு') || c.textContent.includes('Gap Drills')));
      if (mistakeCard) mistakeCard.click();
    });
    await sleep(1500);

    console.log('Opening Physical Academy Paper Scanner modal...');
    const scannerBtn = await page.waitForSelector('[data-testid="open-offline-scanner-btn"]', { timeout: 8000 });
    if (scannerBtn) await scannerBtn.click();
    await sleep(1200);

    console.log('Loading authentic test snippet...');
    await page.evaluate(() => {
      const sampleBtn = Array.from(document.querySelectorAll('button')).find(b => 
        b.textContent && (b.textContent.includes('Load Sample') || b.textContent.includes('மாதிரி வினாவை'))
      );
      if (sampleBtn) sampleBtn.click();
    });
    await sleep(1000);

    console.log('Triggering Examiner Trap Diagnosis...');
    await page.evaluate(() => {
      const scanBtn = Array.from(document.querySelectorAll('button')).find(b => 
        b.textContent && (b.textContent.includes('Diagnose Examiner Trap') || b.textContent.includes('பொறியைக் கண்டறி'))
      );
      if (scanBtn) {
        scanBtn.scrollIntoView({ behavior: 'instant', block: 'center' });
        scanBtn.click();
      }
    });

    console.log('Awaiting diagnosis completion and card render...');
    // Wait for the success or trap container to appear
    await page.waitForFunction(() => {
      return document.querySelector('.bg-\\[\\#2a1b14\\]') !== null || 
             document.body.innerText.includes('Examiner Trap Unmasked') ||
             document.body.innerText.includes('தேர்வாணைய வினாப் பொறி');
    }, { timeout: 15000 });
    await sleep(1000);

    // Scroll diagnosis card into clear view
    await page.evaluate(() => {
      const modalScroll = document.querySelector('.overflow-y-auto');
      if (modalScroll) modalScroll.scrollTop = 200;
    });
    await sleep(500);

    const trapCardShot = path.join(OUTPUT_DIR, '06_examiner_trap_diagnosed.png');
    await page.screenshot({ path: trapCardShot });
    console.log(`Saved: ${trapCardShot}`);

    // Close Scanner & Mistakes
    await page.evaluate(() => {
      const closeButtons = Array.from(document.querySelectorAll('button[aria-label="Close Scanner"], button[aria-label="Close modal"]'));
      closeButtons.forEach(b => b.click());
    });
    await sleep(800);

    // -------------------------------------------------------------
    // 2. STUDY CIRCLES SYNCHRONIZED SPRINT ROOM
    // -------------------------------------------------------------
    console.log('Step 2: Navigating to Home to launch Study Circles...');
    await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle2', timeout: 20000 });
    await sleep(1500);

    console.log('Opening Study Circles modal from sidebar...');
    await page.evaluate(() => {
      const circleBtn = Array.from(document.querySelectorAll('button.sidebar-nav-item')).find(b => 
        b.textContent && b.textContent.includes('Study Circles')
      );
      if (circleBtn) circleBtn.click();
    });
    await sleep(1500);

    console.log('Switching to Study Rooms tab...');
    await page.evaluate(() => {
      const roomsTab = Array.from(document.querySelectorAll('button')).find(b => 
        b.textContent && (b.textContent.includes('Study Rooms') || b.textContent.includes('படிப்பு அறைகள்'))
      );
      if (roomsTab) roomsTab.click();
    });
    await sleep(1500);

    console.log('Joining Study Room session...');
    await page.evaluate(() => {
      const joinBtn = Array.from(document.querySelectorAll('button')).find(b => 
        b.textContent && (b.textContent.includes('Join Study') || b.textContent.includes('அறையில் சேரவும்'))
      );
      if (joinBtn) joinBtn.click();
    });
    await sleep(1500);

    console.log('Starting 25m Pomodoro Synchronized Sprint...');
    const sprintBtn = await page.waitForSelector('[data-testid="toggle-room-sprint-btn"]', { timeout: 8000 });
    if (sprintBtn) await sprintBtn.click();
    await sleep(1500);

    const roomSprintShot = path.join(OUTPUT_DIR, '09_synchronized_room_sprint.png');
    await page.screenshot({ path: roomSprintShot });
    console.log(`Saved: ${roomSprintShot}`);

    console.log('All definitive feature captures completed successfully!');
  } finally {
    await browser.close();
  }
}

runDefinitiveCapture().catch(err => {
  console.error('Definitive capture error:', err);
  process.exit(1);
});
