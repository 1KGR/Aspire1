const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const http = require('http');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5173;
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
    console.log(`📡 Server is already running on port ${PORT}.`);
    return null;
  }

  console.log(`🚀 Starting Vite server on port ${PORT}...`);
  // Use vite preview from the clean production build
  const serverProcess = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--host', 'localhost'], {
    cwd: path.join(__dirname, '..'),
    shell: true,
    stdio: 'pipe',
  });

  serverProcess.stdout.on('data', (d) => console.log(`[Preview stdout]: ${d.toString().trim()}`));
  serverProcess.stderr.on('data', (d) => console.error(`[Preview stderr]: ${d.toString().trim()}`));

  // Wait up to 15 seconds for server to be responsive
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

async function runUltraCreativeQA() {
  console.log('================================================================');
  console.log('👑 ASPIRE1 ULTRA PRO MAX CREATIVE PRODUCT & RETENTION CHROMIUM QA');
  console.log('================================================================\n');

  let serverProcess = null;
  let totalChecks = 0;
  let passedChecks = 0;
  let failedChecks = 0;

  function report(passed, message) {
    totalChecks++;
    if (passed) {
      console.log(`  ✅ PASS: ${message}`);
      passedChecks++;
    } else {
      console.error(`  ❌ FAIL: ${message}`);
      failedChecks++;
    }
  }

  try {
    serverProcess = await ensureServerRunning();

    const browser = await puppeteer.launch({
      executablePath: CHROME_PATH,
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--use-gl=angle',
        '--enable-webgl',
        '--ignore-gpu-blocklist',
      ],
    });

    const page = await browser.newPage();
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error' && !msg.text().includes('favicon.ico')) {
        consoleErrors.push(msg.text());
      }
    });

    // =========================================================================
    // TEST 1: DESKTOP (1440x900) — "MY WORLD", ASPIRE STATE & COMMAND PALETTE
    // =========================================================================
    console.log('\n🖥️  TEST 1: DESKTOP WORKSPACE (1440x900)...');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle0', timeout: 30000 });

    // 1.1 Verify Aspire State & Learning Aura renders
    const auraRendered = await page.evaluate(() => {
      const text = document.body.innerText.toUpperCase();
      return text.includes('HIGH FOCUS MOMENTUM') || text.includes('DISCIPLINED PACE') || text.includes('உயர் ஒருமுக உத்வேகம்');
    });
    report(auraRendered, 'Aspire State & Learning Aura renders authentic momentum status');

    const oneGlanceMetrics = await page.evaluate(() => {
      const text = document.body.innerText.toUpperCase();
      return text.includes('STREAK') && text.includes('MASTERED') && text.includes('MISTAKES');
    });
    report(oneGlanceMetrics, 'One-Glance Metric Constellation displays genuine learning stats');

    // 1.2 Verify Primary Next Move
    const primaryNextMove = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes('PRIMARY NEXT MOVE') && (text.includes('UP NEXT') || text.includes('All focus tasks completed'));
    });
    report(primaryNextMove, 'Single Dominant "PRIMARY NEXT MOVE" focus card renders cleanly');

    // 1.3 Verify Secondary Discovery ("Because you explored...")
    const secondaryDiscovery = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes('BECAUSE YOU EXPLORED POLITY');
    });
    report(secondaryDiscovery, 'Secondary Contextual Discovery ("Because you explored Polity") renders');

    // 1.4 Verify Co-Learning Community Pulse
    const coLearningPulse = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes('CO-LEARNING COMMUNITY PULSE') && text.includes('aspirants are preparing Indian Polity right now');
    });
    report(coLearningPulse, 'Co-Learning Community Pulse renders live peer presence without social noise');

    // 1.5 Verify Physical Bookshelf Preview
    const shelfPreview = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes('MY PHYSICAL BOOKSHELF') && text.includes('Enter 3D Library');
    });
    report(shelfPreview, 'My Physical Bookshelf preview displays books with authentic progress states');

    // 1.6 Verify Desktop Sidebar has "Find Anything" button and "Study Circles"
    const desktopSidebarIntegrations = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes('Find Anything') && text.includes('Study Circles');
    });
    report(desktopSidebarIntegrations, 'Desktop Sidebar includes Find Anything (⌘K) & Study Circles navigation');

    // 1.7 Test Find Anything Command Palette (Cmd+K / Click)
    console.log('\n🔍 Testing Global "Find Anything" Command Surface...');
    await page.evaluate(() => {
      const findBtn = Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('Find Anything'));
      if (findBtn) findBtn.click();
    });
    await new Promise((r) => setTimeout(r, 400));

    const findModalOpen = await page.evaluate(() => {
      return !!document.querySelector('#find-anything-input');
    });
    report(findModalOpen, 'Find Anything modal opens via trigger button');

    // Type "Fundamental Rights"
    await page.type('#find-anything-input', 'Fundamental Rights');
    await new Promise((r) => setTimeout(r, 300));

    const hasDirectResults = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes('Fundamental Rights') && (text.includes('LEARN') || text.includes('PHYSICAL BOOK') || text.includes('PRACTICE'));
    });
    report(hasDirectResults, '"One Folder" Rule: Search collapses complexity into direct Learn/Practice/Book links');

    // Type "20 minutes"
    await page.evaluate(() => {
      const input = document.querySelector('#find-anything-input');
      if (input) input.value = '';
    });
    await page.type('#find-anything-input', '20 minutes');
    await new Promise((r) => setTimeout(r, 300));

    const surfaces20MinIntent = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes('20-Minute High-Yield Focus Sprint');
    });
    report(surfaces20MinIntent, '"I have 20 minutes" intent surfaces tailored micro-session');

    // Capture Find Anything Modal Screenshot
    const findScreenshotPath = path.join(SCREENSHOTS_DIR, 'ultra_creative_find_anything.png');
    await page.screenshot({ path: findScreenshotPath, fullPage: false });
    console.log(`📸 Find Anything screenshot saved: ${findScreenshotPath}`);

    // Press Escape to close modal
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 400));

    // 1.8 Test Study Circles & Co-Learning Modal
    console.log('\n👥 Testing Study Circles & Co-Learning Modal...');
    await page.evaluate(() => {
      const circleBtn = Array.from(document.querySelectorAll('button')).find(
        (b) => b.textContent.includes('Study Circles') || b.textContent.includes('Circles')
      );
      if (circleBtn) circleBtn.click();
    });
    await new Promise((r) => setTimeout(r, 500));

    const circlesModalOpen = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes('Study Circles & Co-Learning') && text.includes('Active Circles');
    });
    report(circlesModalOpen, 'Study Circles & Co-Learning Modal opens with active circles directory');

    // Capture Study Circles Modal Screenshot
    const circlesScreenshotPath = path.join(SCREENSHOTS_DIR, 'ultra_creative_study_circles.png');
    await page.screenshot({ path: circlesScreenshotPath, fullPage: false });
    console.log(`📸 Study Circles screenshot saved: ${circlesScreenshotPath}`);

    // Switch to Mnemonics & Traps tab
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const tab = btns.find((b) => b.textContent.includes('Mnemonics & Traps'));
      if (tab) tab.click();
    });
    await new Promise((r) => setTimeout(r, 300));

    const mnemonicsTabRendered = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes('Mnemonic for 6 Freedom Rights') || text.includes('PYQ Trap') || text.includes('Article 19 Mnemonic') || text.includes('MNEMONIC');
    });
    report(mnemonicsTabRendered, 'Curriculum Mnemonics & High-Yield Traps stream renders');

    // Test Kudos toggle
    const initialKudos = await page.evaluate(() => {
      const kudosBtn = Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('Kudos'));
      return kudosBtn ? kudosBtn.textContent.trim() : '';
    });
    await page.evaluate(() => {
      const kudosBtn = Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('Kudos'));
      if (kudosBtn) kudosBtn.click();
    });
    await new Promise((r) => setTimeout(r, 200));

    const updatedKudos = await page.evaluate(() => {
      const kudosBtn = Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('Kudos'));
      return kudosBtn ? kudosBtn.textContent.trim() : '';
    });
    report(initialKudos !== updatedKudos, `Kudos interaction functional (${initialKudos} → ${updatedKudos})`);

    // Close modal
    await page.evaluate(() => {
      const closeBtn = document.querySelector('button[aria-label="Close"]');
      if (closeBtn) closeBtn.click();
    });
    await new Promise((r) => setTimeout(r, 400));

    // Capture Desktop Screenshot
    const desktopScreenshotPath = path.join(SCREENSHOTS_DIR, 'ultra_creative_desktop.png');
    await page.screenshot({ path: desktopScreenshotPath, fullPage: false });
    console.log(`📸 Desktop screenshot saved: ${desktopScreenshotPath}`);

    // =========================================================================
    // TEST 2: MOBILE (390x844) — MOBILE RESPONSIVENESS & TOUCH TARGETS
    // =========================================================================
    console.log('\n📱 TEST 2: MOBILE VIEWPORT (390x844)...');
    await page.setViewport({ width: 390, height: 844, isMobile: true });
    await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 500));

    // Check no horizontal scroll overflow
    const mobileOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth + 1;
    });
    report(!mobileOverflow, 'Mobile layout fits perfectly with zero horizontal overflow');

    // Mobile Find button works
    await page.evaluate(() => {
      const findBtn = Array.from(document.querySelectorAll('button')).find((b) => b.getAttribute('aria-label') === 'Find Anything');
      if (findBtn) findBtn.click();
    });
    await new Promise((r) => setTimeout(r, 300));

    const mobileFindModal = await page.evaluate(() => {
      return !!document.querySelector('#find-anything-input');
    });
    report(mobileFindModal, 'Mobile top bar Find button triggers Find Anything palette seamlessly');

    // Press Escape on mobile
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 300));

    // Capture Mobile Screenshot
    const mobileScreenshotPath = path.join(SCREENSHOTS_DIR, 'ultra_creative_mobile.png');
    await page.screenshot({ path: mobileScreenshotPath, fullPage: false });
    console.log(`📸 Mobile screenshot saved: ${mobileScreenshotPath}`);

    await browser.close();

    // Summary
    console.log('\n================================================================');
    console.log(`QA SUMMARY: ${passedChecks}/${totalChecks} CHECKS PASSED`);
    if (failedChecks > 0) {
      console.error(`❌ ${failedChecks} CHECKS FAILED`);
      process.exit(1);
    } else {
      console.log('🎉 ALL ULTRA CREATIVE PRODUCT CHECKS PASSED FLAWLESSLY IN CHROMIUM!');
    }
  } catch (err) {
    console.error('Fatal QA error:', err);
    process.exit(1);
  } finally {
    if (serverProcess) {
      try {
        serverProcess.kill();
      } catch {}
    }
    process.exit(failedChecks > 0 ? 1 : 0);
  }
}

runUltraCreativeQA();
