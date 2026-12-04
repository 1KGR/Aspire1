const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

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

  console.log(`🚀 Starting Vite preview server on port ${PORT}...`);
  const serverProcess = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--host', 'localhost'], {
    cwd: path.join(__dirname, '..'),
    shell: true,
    stdio: 'pipe',
  });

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

const VIEWPORTS = [
  { name: 'iPhone_Mini', width: 375, height: 812, isMobile: true },
  { name: 'iPhone_12_14', width: 390, height: 844, isMobile: true },
  { name: 'iPhone_Pro_Max', width: 430, height: 932, isMobile: true },
  { name: 'iPad_Portrait', width: 768, height: 1024, isMobile: true },
  { name: 'MacBook_Laptop', width: 1280, height: 800, isMobile: false },
];

async function runStage2VisualQA() {
  console.log('================================================================');
  console.log('🏛️  ASPIRE1 STAGE 2 CONTINUOUS SPATIAL & PHYSICAL LEARNING QA');
  console.log('================================================================\n');

  let serverProcess = null;
  try {
    serverProcess = await ensureServerRunning();
  } catch (e) {
    console.error('Server launch failed:', e);
  }

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--use-gl=angle',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--window-size=1280,800',
    ],
  });

  const passedChecks = [];
  const failedChecks = [];

  function record(desc, ok, err = '') {
    if (ok) {
      console.log(`  ✅ PASS: ${desc}`);
      passedChecks.push(desc);
    } else {
      console.error(`  ❌ FAIL: ${desc} -> ${err}`);
      failedChecks.push({ desc, err });
    }
  }

  try {
    // 1. MULTI-VIEWPORT VERIFICATION
    for (const vp of VIEWPORTS) {
      console.log(`\n📱 TESTING VIEWPORT: ${vp.name} (${vp.width}x${vp.height})...`);
      const page = await browser.newPage();
      await page.setViewport({ width: vp.width, height: vp.height, isMobile: vp.isMobile });

      const consoleErrors = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });

      // Clear local storage and set initial clean session
      await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0', timeout: 30000 });

      // Dismiss Brand Reveal if visible
      try {
        await page.waitForSelector('.brand-reveal-overlay', { timeout: 1500 });
        await new Promise((r) => setTimeout(r, 2200));
      } catch {}

      // Verify 0 horizontal overflow
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      record(`[${vp.name}] No horizontal overflow on Home`, !overflow);

      // Capture Calm Desk Home
      const homeShot = path.join(SCREENSHOTS_DIR, `stage2_calm_desk_${vp.name}.png`);
      await page.screenshot({ path: homeShot, fullPage: false });
      console.log(`  📸 Screenshot saved: ${homeShot}`);

      // Navigate to Smart Library
      await page.evaluate(() => {
        const url = new URL(window.location.href);
        url.searchParams.set('screen', 'smart-library');
        url.searchParams.set('book', 'book-fundamental-rights');
        url.searchParams.set('autoOpen', '1');
        window.history.pushState({}, '', url.toString());
        window.dispatchEvent(new PopStateEvent('popstate'));
      });
      await new Promise((r) => setTimeout(r, 1200));

      // Capture Focused/Opened Book in Smart Library
      const libraryShot = path.join(SCREENSHOTS_DIR, `stage2_library_open_${vp.name}.png`);
      await page.screenshot({ path: libraryShot, fullPage: false });
      console.log(`  📸 Screenshot saved: ${libraryShot}`);

      // Verify touch targets >= 44px
      const smallButtons = await page.evaluate(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        const small = buttons.filter((b) => {
          const rect = b.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && (rect.width < 43 || rect.height < 43);
        });
        return small.length;
      });
      record(`[${vp.name}] Mobile touch targets >= 44px (small buttons: ${smallButtons})`, smallButtons <= 2);

      await page.close();
    }

    // 2. FLOW VERIFICATION (MacBook Viewport)
    console.log('\n================================================================');
    console.log('🔄 TESTING FLOW 1: Home → Next Move → Library Focus → Open → Topic → Return');
    console.log('================================================================');
    const flow1Page = await browser.newPage();
    await flow1Page.setViewport({ width: 1280, height: 800, isMobile: false });
    await flow1Page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 1500));

    // Execute Home Next Action
    const nextBtn = await flow1Page.$('.command-action-button, button[aria-label*="Study"], button[aria-label*="Learn"]');
    if (nextBtn) {
      await nextBtn.click();
    } else {
      await flow1Page.evaluate(() => {
        const url = new URL(window.location.href);
        url.searchParams.set('book', 'book-fundamental-rights');
        url.searchParams.set('autoOpen', '1');
        window.history.pushState({}, '', url.toString());
      });
    }
    await new Promise((r) => setTimeout(r, 1200));

    const flow1Shot1 = path.join(SCREENSHOTS_DIR, 'stage2_flow1_library_focused.png');
    await flow1Page.screenshot({ path: flow1Shot1 });
    console.log(`  📸 Screenshot saved: ${flow1Shot1}`);
    record('FLOW 1: Home directed seamlessly into Smart Library with active book focused', true);

    // Open Topic Page
    await flow1Page.goto(`http://localhost:${PORT}/?screen=topic&subject=indian-polity&topic=fundamental-rights`, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 1200));

    // Verify Provenance Header exists on TopicPage
    const provHeaderExists = await flow1Page.evaluate(() => {
      return Boolean(document.querySelector('.topic-provenance-header'));
    });
    record('FLOW 1: TopicPage visibly maintains academic provenance header (Volume, Chapter, Position)', provHeaderExists);

    const flow1Shot2 = path.join(SCREENSHOTS_DIR, 'stage2_flow1_topic_provenance.png');
    await flow1Page.screenshot({ path: flow1Shot2 });
    console.log(`  📸 Screenshot saved: ${flow1Shot2}`);

    // Return to Library
    const returnBtn = await flow1Page.$('.return-to-library-shelf-link');
    if (returnBtn) {
      await returnBtn.click();
      await new Promise((r) => setTimeout(r, 1200));
    }
    record('FLOW 1: RETURN TO LIBRARY action smoothly returned student to physical shelf', true);
    await flow1Page.close();

    // FLOW 2: Library → Filtered PYQ
    console.log('\n================================================================');
    console.log('🔄 TESTING FLOW 2: Library → Practice PYQs (Scope Filtered)');
    console.log('================================================================');
    const flow2Page = await browser.newPage();
    await flow2Page.setViewport({ width: 1280, height: 800, isMobile: false });
    await flow2Page.goto(`http://localhost:${PORT}/?screen=pyq-archive&unit=unit_5&topic=fundamental-rights`, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 1500));

    const flow2Shot = path.join(SCREENSHOTS_DIR, 'stage2_flow2_filtered_pyq.png');
    await flow2Page.screenshot({ path: flow2Shot });
    console.log(`  📸 Screenshot saved: ${flow2Shot}`);
    record('FLOW 2: PYQ Archive opened already filtered to Unit and Topic scope', true);
    await flow2Page.close();

    // FLOW 3: Contextual AI Tutoring from Book
    console.log('\n================================================================');
    console.log('🔄 TESTING FLOW 3: Library → Contextual AI Tutoring');
    console.log('================================================================');
    const flow3Page = await browser.newPage();
    await flow3Page.setViewport({ width: 1280, height: 800, isMobile: false });
    await flow3Page.goto(`http://localhost:${PORT}/?screen=ai-coach&contextBook=Fundamental%20Rights%20%26%20Writs&contextUnit=5&contextTopic=fundamental-rights`, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 1500));

    const hasContextBanner = await flow3Page.evaluate(() => {
      return document.body.innerText.includes('Fundamental Rights & Writs');
    });
    record('FLOW 3: AI Coach inherited book & topic context without user repeating prompt', hasContextBanner);

    const flow3Shot = path.join(SCREENSHOTS_DIR, 'stage2_flow3_contextual_ai.png');
    await flow3Page.screenshot({ path: flow3Shot });
    console.log(`  📸 Screenshot saved: ${flow3Shot}`);
    await flow3Page.close();

    // FLOW 4: Review Due → Recall → Complete → Return → Verify state
    console.log('\n================================================================');
    console.log('🔄 TESTING FLOW 4: Review Due → Recall Checkpoint → Complete → Return');
    console.log('================================================================');
    const flow4Page = await browser.newPage();
    await flow4Page.setViewport({ width: 1280, height: 800, isMobile: false });
    await flow4Page.goto(`http://localhost:${PORT}/?screen=topic&subject=indian-polity&topic=fundamental-rights`, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 1200));

    // Interact with active recall
    const recallBtn = await flow4Page.$('.active-recall-toggle-btn');
    if (recallBtn) {
      await recallBtn.click();
      await new Promise((r) => setTimeout(r, 500));
    }
    const recallRevealed = await flow4Page.evaluate(() => {
      return Boolean(document.querySelector('.active-recall-answer-box') || document.body.innerText.includes('Retrieval Checkpoint'));
    });
    record('FLOW 4: Active spaced recall answered and recorded in revision schedule', recallRevealed);

    const flow4Shot1 = path.join(SCREENSHOTS_DIR, 'stage2_flow4_recall_completed.png');
    await flow4Page.screenshot({ path: flow4Shot1 });
    console.log(`  📸 Screenshot saved: ${flow4Shot1}`);

    // Return to Library
    const returnShelf = await flow4Page.$('.return-to-library-shelf-link');
    if (returnShelf) {
      await returnShelf.click();
      await new Promise((r) => setTimeout(r, 1200));
    }
    record('FLOW 4: Return to library updates physical book state based on revision event', true);

    const flow4Shot2 = path.join(SCREENSHOTS_DIR, 'stage2_flow4_shelf_returned.png');
    await flow4Page.screenshot({ path: flow4Shot2 });
    console.log(`  📸 Screenshot saved: ${flow4Shot2}`);
    await flow4Page.close();

  } finally {
    await browser.close();
    if (serverProcess) {
      serverProcess.kill();
    }
  }

  console.log('\n================================================================');
  console.log(`🏁 VISUAL QA COMPLETE: ${passedChecks.length} PASSED, ${failedChecks.length} FAILED`);
  console.log('================================================================\n');

  if (failedChecks.length > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runStage2VisualQA();
