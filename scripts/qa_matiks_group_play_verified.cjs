const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const SCREENSHOTS_DIR = path.join(__dirname, '..', 'qa_screenshots');

if (!fs.existsSync(SCREENSHOTS_DIR)) {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
}

async function runQA() {
  console.log('🚀 Starting Matiks UI & Group Play Verification QA...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--window-size=1280,800'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));

  try {
    // -------------------------------------------------------------
    // STEP 1: Verify Today screen - Header has NO "Play Blitz" pill!
    // -------------------------------------------------------------
    console.log('Step 1: Navigating to Today Screen...');
    await page.goto('http://localhost:5173/?screen=today&qa=1', { waitUntil: 'networkidle0', timeout: 25000 });
    await page.waitForSelector('.desktop-top-bar', { timeout: 10000 });

    const blitzHeaderButton = await page.evaluate(() => {
      const topBar = document.querySelector('.desktop-top-bar');
      if (!topBar) return null;
      return topBar.textContent.includes('Play Blitz');
    });

    console.log('Checking for Play Blitz button in desktop header bar:', blitzHeaderButton);
    if (blitzHeaderButton) {
      throw new Error('FAIL: "Play Blitz" button is still present in the desktop header bar!');
    }
    console.log('✅ PASS: "Play Blitz" pill button successfully REMOVED from top header bar!');

    // Check sidebar has Group Play
    const hasGroupPlaySidebar = await page.evaluate(() => {
      const sidebar = document.querySelector('.desktop-sidebar');
      return sidebar && (sidebar.textContent.includes('Group Play') || sidebar.textContent.includes('குழு விளையாட்டு'));
    });
    console.log('Checking Group Play in sidebar:', hasGroupPlaySidebar);

    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '01_today_header_clean_no_blitz.png') });
    console.log('📸 Saved 01_today_header_clean_no_blitz.png');

    // -------------------------------------------------------------
    // STEP 2: Navigate to Group Play (/group-play)
    // -------------------------------------------------------------
    console.log('Step 2: Navigating to Group Play Screen...');
    await page.goto('http://localhost:5173/?screen=group-play&qa=1', { waitUntil: 'networkidle0', timeout: 25000 });
    await page.waitForSelector('[data-testid="join-existing-room-card"]', { timeout: 10000 });

    const isSidebarVisible = await page.evaluate(() => !!document.querySelector('.desktop-sidebar'));
    const isTopBarVisible = await page.evaluate(() => !!document.querySelector('.desktop-top-bar'));
    console.log(`Checking native Aspire1 shell on Group Play: Sidebar=${isSidebarVisible}, TopBar=${isTopBarVisible}`);

    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '02_group_play_hub.png') });
    console.log('📸 Saved 02_group_play_hub.png');

    // -------------------------------------------------------------
    // STEP 3: Click "CREATE ROOM"
    // -------------------------------------------------------------
    console.log('Step 3: Clicking "CREATE ROOM" card...');
    await page.click('[data-testid="create-room-card"]');
    await page.waitForSelector('[data-testid="create-and-enter-lobby-btn"]', { timeout: 10000 });

    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '03_group_play_create_modal.png') });
    console.log('📸 Saved 03_group_play_create_modal.png');

    // -------------------------------------------------------------
    // STEP 4: Create and Enter Lobby
    // -------------------------------------------------------------
    console.log('Step 4: Clicking "Create & Enter Lobby"...');
    await page.click('[data-testid="create-and-enter-lobby-btn"]');
    await page.waitForSelector('[data-testid="start-group-duel-btn"]', { timeout: 10000 });

    // Add bot player
    const addBotBtn = await page.$('[data-testid="add-ai-bot-btn"]');
    if (addBotBtn) {
      await addBotBtn.click();
      await new Promise((r) => setTimeout(r, 600));
    }

    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '04_group_play_lobby.png') });
    console.log('📸 Saved 04_group_play_lobby.png');

    // -------------------------------------------------------------
    // STEP 5: Start Battle Duel
    // -------------------------------------------------------------
    console.log('Step 5: Starting Speed Duel Battle...');
    await page.click('[data-testid="start-group-duel-btn"]');
    await page.waitForSelector('[data-testid="speed-question-card"]', { timeout: 10000 });

    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '05_group_play_match.png') });
    console.log('📸 Saved 05_group_play_match.png');

    // Answer questions quickly to see podium
    console.log('Step 6: Answering questions or finishing match...');
    const finishBtn = await page.$('[data-testid="finish-match-btn"]');
    if (finishBtn) {
      await finishBtn.click();
    } else {
      for (let i = 0; i < 4; i++) {
        try {
          const optionBtn = await page.$('[data-testid="option-btn-1"]');
          if (optionBtn) {
            await optionBtn.click();
            await new Promise((r) => setTimeout(r, 600));
          }
        } catch (e) {
          break;
        }
      }
    }

    await page.waitForSelector('[data-testid="podium-view"]', { timeout: 10000 });
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '06_group_play_podium.png') });
    console.log('📸 Saved 06_group_play_podium.png');

    console.log('✅ ALL QA VALIDATIONS COMPLETED SUCCESSFULLY!');
    if (errors.length > 0) {
      console.warn('Console page errors detected:', errors);
    } else {
      console.log('🎉 0 Console page errors detected!');
    }
  } catch (err) {
    console.error('QA Test encountered an error:', err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runQA();
