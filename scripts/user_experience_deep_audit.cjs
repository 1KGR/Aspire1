const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5173;
const SCREENSHOT_DIR = path.join(__dirname, '..', 'qa_screenshots', 'user_audit');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runAudit() {
  console.log('================================================================');
  console.log('🕵️ ASPIRE1 PRO ASPIRANT & R&D COGNITIVE RETENTION AUDIT');
  console.log('================================================================');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  const findings = [];
  const note = (category, issue, impact, recommendation, severity = 'MEDIUM') => {
    findings.push({ category, issue, impact, recommendation, severity });
    console.log(`[${severity}] [${category}] ${issue}`);
  };

  try {
    const page = await browser.newPage();
    const consoleLogs = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleLogs.push(msg.text());
      }
    });

    // -------------------------------------------------------------
    // PHASE 1: DESKTOP HOME / CALM DESK USER EXPERIENCE (1280x800)
    // -------------------------------------------------------------
    await page.setViewport({ width: 1280, height: 800 });
    console.log('\n--- 1. Testing Home Dashboard (Desktop) ---');
    await page.goto(`http://localhost:${PORT}/?screen=home`, { waitUntil: 'domcontentloaded' });
    await sleep(2500);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '01_desktop_home.png') });

    // Check Home Visual Hierarchy & Cognitive Load
    const homeElements = await page.evaluate(() => {
      const cards = document.querySelectorAll('.codedex-card, .codedex-card-raised');
      const buttons = document.querySelectorAll('button');
      const textNodes = Array.from(document.querySelectorAll('h1, h2, h3, h4, p, span'));
      const truncated = textNodes.filter(t => t.offsetWidth < t.scrollWidth && getComputedStyle(t).overflow === 'hidden');
      return {
        cardCount: cards.length,
        buttonCount: buttons.length,
        truncatedCount: truncated.length,
        truncatedExamples: truncated.slice(0, 5).map(t => t.textContent?.trim() || ''),
      };
    });
    console.log(`Home metrics: ${homeElements.cardCount} cards, ${homeElements.buttonCount} buttons, ${homeElements.truncatedCount} truncated text elements`);

    // -------------------------------------------------------------
    // PHASE 2: 3D SMART SPATIAL LIBRARY & FLYLEAF EXPERIENCE
    // -------------------------------------------------------------
    console.log('\n--- 2. Testing 3D Spatial Library & Book Opening ---');
    await page.goto(`http://localhost:${PORT}/?screen=smart-library`, { waitUntil: 'domcontentloaded' });
    await sleep(2500);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '02_smart_library.png') });

    // Attempt to click on a book in the library
    const bookClicked = await page.evaluate(() => {
      const books = Array.from(document.querySelectorAll('canvas, button, [role="button"]'));
      const targetBook = books.find(b => b.getAttribute('aria-label')?.includes('Fundamental Rights') || b.textContent?.includes('Fundamental Rights') || b.textContent?.includes('Polity'));
      if (targetBook) {
        targetBook.click();
        return true;
      }
      return false;
    });
    console.log('Book clicked:', bookClicked);
    await sleep(1500);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '03_library_book_focus.png') });

    // -------------------------------------------------------------
    // PHASE 3: TOPIC READING & TRAP RESOLUTION (TopicPage)
    // -------------------------------------------------------------
    console.log('\n--- 3. Testing Topic Reading & Active Recall (Fundamental Rights) ---');
    await page.goto(`http://localhost:${PORT}/?screen=topic`, { waitUntil: 'domcontentloaded' });
    await sleep(2500);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '04_topic_reading.png') });

    const topicPageData = await page.evaluate(() => {
      const heading = document.querySelector('h1')?.textContent?.trim();
      const quickChecks = document.querySelectorAll('[data-testid="quick-check-card"], .quick-check-card, .quiz-card');
      const trapCards = document.querySelectorAll('[data-testid="trap-card"], .trap-alert, .trap-box');
      const buttons = Array.from(document.querySelectorAll('button')).map(b => b.textContent?.trim());
      return {
        heading,
        quickCheckCount: quickChecks.length,
        trapCardCount: trapCards.length,
        buttonLabels: buttons.slice(0, 8),
      };
    });
    console.log('Topic Page Data:', topicPageData);

    // Test Exit Recall Gate trigger when trying to leave topic without testing
    console.log('Testing Exit Recall Gate trigger...');
    const returnClicked = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const returnBtn = buttons.find(b => b.textContent?.includes('Return') || b.textContent?.includes('நூலகம்') || b.textContent?.includes('Back') || b.getAttribute('aria-label')?.includes('Return'));
      if (returnBtn) {
        returnBtn.click();
        return true;
      }
      return false;
    });
    console.log('Return button clicked:', returnClicked);
    await sleep(1500);

    const exitGateTriggered = await page.evaluate(() => {
      const dialog = document.querySelector('[role="dialog"]');
      const text = dialog?.textContent || '';
      return text.includes('EXIT GATE') || text.includes('அறிவாற்றல்') || text.includes('Recall');
    });
    console.log('Exit Recall Gate triggered successfully:', exitGateTriggered);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '04b_exit_recall_gate.png') });

    // -------------------------------------------------------------
    // PHASE 4: PRACTICE SESSION & OMR BUBBLE DRILL (PracticeSessionPage)
    // -------------------------------------------------------------
    console.log('\n--- 4. Testing Practice Session (OMR, Timer, Traps) ---');
    await page.goto(`http://localhost:${PORT}/?screen=practice`, { waitUntil: 'domcontentloaded' });
    await sleep(2000);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '05_practice_home.png') });

    // Click to start a practice drill
    const practiceStarted = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const startBtn = buttons.find(b => b.textContent?.includes('Start') || b.textContent?.includes('பயிற்சி') || b.textContent?.includes('Sprint') || b.textContent?.includes('Practice'));
      if (startBtn) {
        startBtn.click();
        return true;
      }
      return false;
    });
    console.log('Practice drill trigger clicked:', practiceStarted);
    await sleep(2000);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '06_practice_session_active.png') });

    // Check Question layout, options, timer, explanation state
    const questionLayout = await page.evaluate(() => {
      const options = document.querySelectorAll('button[data-option], .option-btn, [role="radio"]');
      const timer = document.querySelector('.timer, [data-testid="timer"]')?.textContent?.trim();
      return {
        optionCount: options.length,
        hasTimer: !!timer,
        timerText: timer,
      };
    });
    console.log('Practice question layout:', questionLayout);

    // -------------------------------------------------------------
    // PHASE 5: SPACED REPETITION ENGINE & FLASHCARDS
    // -------------------------------------------------------------
    console.log('\n--- 5. Testing Spaced Repetition Engine ---');
    await page.goto(`http://localhost:${PORT}/?screen=spaced-repetition`, { waitUntil: 'domcontentloaded' });
    await sleep(2000);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '07_spaced_repetition.png') });

    // -------------------------------------------------------------
    // PHASE 6: HIGH RETENTION MODULE: THIRUKKURAL VAULT
    // -------------------------------------------------------------
    console.log('\n--- 6. Testing Thirukkural Vault (Rhythmic Recitation & Traps) ---');
    await page.goto(`http://localhost:${PORT}/?screen=thirukkural-vault`, { waitUntil: 'domcontentloaded' });
    await sleep(2000);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '08_thirukkural_vault.png') });

    // -------------------------------------------------------------
    // PHASE 7: HIGH YIELD MODULE: TN SCHEMES DIRECTORY
    // -------------------------------------------------------------
    console.log('\n--- 7. Testing TN Welfare Schemes Vault ---');
    await page.goto(`http://localhost:${PORT}/?screen=tn-welfare-schemes`, { waitUntil: 'domcontentloaded' });
    await sleep(2000);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '09_tn_schemes.png') });

    // -------------------------------------------------------------
    // PHASE 8: HIGH YIELD MODULE: TN PUBLIC HEALTH & TNMSC STUDIO
    // -------------------------------------------------------------
    console.log('\n--- 8. Testing TN Public Health & TNMSC Logistics Studio ---');
    await page.goto(`http://localhost:${PORT}/?screen=tn-public-health`, { waitUntil: 'domcontentloaded' });
    await sleep(2000);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '10_tn_public_health.png') });

    // -------------------------------------------------------------
    // PHASE 9: MOBILE VIEWPORT EXPERIENCE (375x667)
    // -------------------------------------------------------------
    console.log('\n--- 9. Testing Mobile 375px Real User Ergonomics ---');
    await page.setViewport({ width: 375, height: 667, isMobile: true, hasTouch: true });
    await page.goto(`http://localhost:${PORT}/?screen=home`, { waitUntil: 'domcontentloaded' });
    await sleep(2000);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '11_mobile_home.png') });

    // Check Mobile navigation & bottom bar
    const mobileMetrics = await page.evaluate(() => {
      const bottomNav = document.querySelector('nav, .bottom-navigation, [role="navigation"]');
      const bodyWidth = document.body.scrollWidth;
      const windowWidth = window.innerWidth;
      const smallTouchTargets = Array.from(document.querySelectorAll('button, a')).filter(el => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (r.width < 40 || r.height < 40);
      }).map(el => `${el.textContent?.trim().slice(0, 15) || el.getAttribute('aria-label') || 'btn'} (${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)})`);

      return {
        hasBottomNav: !!bottomNav,
        hasHorizontalOverflow: bodyWidth > windowWidth,
        smallTouchTargetsCount: smallTouchTargets.length,
        smallTouchTargetsSample: smallTouchTargets.slice(0, 6),
      };
    });
    console.log('Mobile metrics:', mobileMetrics);

    // Write complete findings report
    console.log('\n--- Console Errors Encountered ---');
    console.log(consoleLogs.length ? consoleLogs : 'Zero console errors!');

  } catch (err) {
    console.error('Audit encountered error:', err);
  } finally {
    await browser.close();
  }
}

runAudit();
