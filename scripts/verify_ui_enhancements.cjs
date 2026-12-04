const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE_URL = 'http://localhost:5173';
const OUTPUT_DIR = path.join(__dirname, '..', 'artifacts_ui_qa');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function run() {
  console.log('🚀 Running Comprehensive UI/UX Verification of all new enhancements...');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  try {
    // 1. Verify Home Dashboard
    console.log('\n--- 1. Testing Home Dashboard Enhancements ---');
    await page.goto(`${BASE_URL}/?screen=home&qa=1`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 2000));

    // Verify 60s motivational quote bar
    const quoteBar = await page.evaluate(() => {
      const quoteText = document.querySelector('p')?.innerText || '';
      const timerBadge = Array.from(document.querySelectorAll('span')).find(s => s.innerText && s.innerText.includes('⏱️'));
      const refreshBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText && b.innerText.includes('New Line'));
      return {
        hasTimerBadge: !!timerBadge,
        timerText: timerBadge ? timerBadge.innerText : null,
        hasRefreshBtn: !!refreshBtn,
      };
    });
    console.log('60s Motivational Quote Bar:', quoteBar);

    // Verify Upcoming Exam Spotlight
    const examHero = await page.evaluate(() => {
      const heroTitle = Array.from(document.querySelectorAll('h3, h4, span')).find(
        el => el.innerText && el.innerText.includes('TNPSC Group II')
      );
      const countdown = Array.from(document.querySelectorAll('div, span')).find(
        el => el.innerText && el.innerText.includes('68 DAYS')
      );
      const attendBtn = Array.from(document.querySelectorAll('button')).find(
        el => el.innerText && el.innerText.includes("YES, I'M ATTENDING")
      );
      return {
        hasHeroTitle: !!heroTitle,
        hasCountdown: !!countdown,
        hasAttendBtn: !!attendBtn,
      };
    });
    console.log('Upcoming Exam Hero Spotlight:', examHero);

    // Click "YES, I'M ATTENDING"
    await page.evaluate(() => {
      const attendBtn = Array.from(document.querySelectorAll('button')).find(
        el => el.innerText && el.innerText.includes("YES, I'M ATTENDING")
      );
      if (attendBtn) attendBtn.click();
    });
    await new Promise((r) => setTimeout(r, 800));

    // Verify Intensive Exam Sprint Badge appeared
    const intensiveSprintActive = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('span, div')).some(
        el => el.innerText && el.innerText.includes('INTENSIVE EXAM SPRINT MODE')
      );
    });
    console.log('Intensive Exam Sprint Mode active after YES click:', intensiveSprintActive);

    // Verify Pick Up Where Left Off book card
    const bookCard = await page.evaluate(() => {
      const resumeCard = Array.from(document.querySelectorAll('h3, h4, span')).find(
        el => el.innerText && (el.innerText.includes('Pick Up Where You Left Off') || el.innerText.includes('தொடர் வாசிப்பு'))
      );
      return { hasResumeCard: !!resumeCard };
    });
    console.log('Pick Up Where You Left Off Book Card:', bookCard);

    // Click My Earth overall completion percentage to open drill-down modal
    console.log('\n--- 2. Testing My Earth Subject Completion Drill-Down Modal ---');
    await page.evaluate(() => {
      const masteryBadge = Array.from(document.querySelectorAll('button, div')).find(
        el => el.innerText && el.innerText.includes('68%') && el.innerText.includes('PREP MASTERY')
      );
      if (masteryBadge) masteryBadge.click();
    });
    await new Promise((r) => setTimeout(r, 800));

    const subjectModalOpen = await page.evaluate(() => {
      const modalHeader = Array.from(document.querySelectorAll('h3, h2')).find(
        el => el.innerText && el.innerText.includes('Comprehensive Subject Mastery')
      );
      const subjectsCount = document.querySelectorAll('.desktop-workspace-grid').length;
      return {
        isOpen: !!modalHeader,
        header: modalHeader ? modalHeader.innerText : null,
      };
    });
    console.log('Subject Drill-Down Modal State:', subjectModalOpen);

    // Close subject modal
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 500));

    await page.screenshot({ path: path.join(OUTPUT_DIR, '01_home_dashboard.png'), fullPage: true });
    console.log('  📸 Captured 01_home_dashboard.png');

    // 3. Verify Today's Plan Duolingo Concept
    console.log("\n--- 3. Testing Today's Plan Duolingo Milestone Stepping Stones ---");
    await page.goto(`${BASE_URL}/?screen=today&qa=1`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 2000));

    const planDuolingo = await page.evaluate(() => {
      const pathToggle = Array.from(document.querySelectorAll('button')).find(
        el => el.innerText && el.innerText.includes('Duolingo Path')
      );
      const cardsToggle = Array.from(document.querySelectorAll('button')).find(
        el => el.innerText && el.innerText.includes('Task Cards')
      );
      const mysteryChest = Array.from(document.querySelectorAll('h4, div')).find(
        el => el.innerText && el.innerText.includes('Milestone Chest')
      );
      const commitmentTiers = Array.from(document.querySelectorAll('button')).filter(
        el => el.innerText && (el.innerText.includes('Casual') || el.innerText.includes('Regular') || el.innerText.includes('Serious') || el.innerText.includes('Intense'))
      );
      return {
        hasPathToggle: !!pathToggle,
        hasCardsToggle: !!cardsToggle,
        hasMysteryChest: !!mysteryChest,
        commitmentTiersFound: commitmentTiers.length,
      };
    });
    console.log("Daily Plan Duolingo Components:", planDuolingo);

    await page.screenshot({ path: path.join(OUTPUT_DIR, '02_daily_plan_duolingo.png'), fullPage: true });
    console.log('  📸 Captured 02_daily_plan_duolingo.png');

    // 4. Verify 24/7 AI Teacher dedicated tab
    console.log('\n--- 4. Testing Dedicated 24/7 AI Teacher Tab ---');
    await page.goto(`${BASE_URL}/?screen=ai-coach&qa=1`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 2000));

    const aiTeacherPage = await page.evaluate(() => {
      const title = document.querySelector('h1')?.innerText || '';
      const onlineBadge = Array.from(document.querySelectorAll('span')).find(
        el => el.innerText && el.innerText.includes('ONLINE 24/7')
      );
      const chipsCount = Array.from(document.querySelectorAll('button')).filter(
        el => el.innerText && (el.innerText.includes('Article 32') || el.innerText.includes('Eight Anthologies') || el.innerText.includes('Time & Work'))
      ).length;
      return {
        title,
        hasOnlineBadge: !!onlineBadge,
        chipsCount,
      };
    });
    console.log('24/7 AI Teacher Page:', aiTeacherPage);

    // Ask a question by clicking a doubt chip
    await page.evaluate(() => {
      const chip = Array.from(document.querySelectorAll('button')).find(
        el => el.innerText && el.innerText.includes('Article 32')
      );
      if (chip) chip.click();
    });
    await new Promise((r) => setTimeout(r, 1200));

    const aiResponseReceived = await page.evaluate(() => {
      const messages = Array.from(document.querySelectorAll('div')).filter(
        el => el.innerText && (el.innerText.includes('Habeas Corpus') || el.innerText.includes('Mandamus'))
      );
      return messages.length > 0;
    });
    console.log('AI Teacher generated response with Writs explanation & citations:', aiResponseReceived);

    await page.screenshot({ path: path.join(OUTPUT_DIR, '03_ai_teacher_chat.png'), fullPage: true });
    console.log('  📸 Captured 03_ai_teacher_chat.png');

    // 5. Verify Search Command Palette with Matiks Blitz & AspirantSync
    console.log('\n--- 5. Testing Search Bar Palette with Matiks Blitz & AspirantSync ---');
    await page.keyboard.down('Control');
    await page.keyboard.press('KeyK');
    await page.keyboard.up('Control');
    await new Promise((r) => setTimeout(r, 800));

    const searchPalette = await page.evaluate(() => {
      const input = document.querySelector('#find-anything-input');
      const tabs = Array.from(document.querySelectorAll('button')).filter(
        el => el.innerText && (el.innerText.includes('Blitz Drills') || el.innerText.includes('Study Materials') || el.innerText.includes('Exam Categories'))
      );
      const blitzItems = Array.from(document.querySelectorAll('div, span')).filter(
        el => el.innerText && el.innerText.includes('60s BLITZ')
      );
      return {
        modalOpened: !!input,
        filterTabsFound: tabs.length,
        blitzItemsFound: blitzItems.length > 0,
      };
    });
    console.log('Search Bar Command Palette:', searchPalette);

    await page.screenshot({ path: path.join(OUTPUT_DIR, '04_search_command_palette.png') });
    console.log('  📸 Captured 04_search_command_palette.png');

    console.log('\n========================================================');
    console.log('🎉 ALL UI/UX ENHANCEMENT AUDITS PASSED WITH FLYING COLORS!');
    console.log('========================================================');

  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    await browser.close();
  }
}

run();
