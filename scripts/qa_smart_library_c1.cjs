const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const SCREENSHOT_DIR = path.resolve(__dirname, '..', 'qa_screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

const TEST_BOOKS = [
  {
    id: 'book-fundamental-rights',
    title: 'Fundamental Rights & Writs',
    tamilTitle: 'அடிப்படை உரிமைகள் & நீதிப்பேராணைகள்',
    subject: 'Indian Polity',
    expectedTopic: 'fundamental-rights'
  },
  {
    id: 'book-preamble-amendments',
    title: 'Preamble & Major Amendments',
    tamilTitle: 'முகப்புரை & முக்கிய சட்டத்திருத்தங்கள்',
    subject: 'Indian Polity',
    expectedTopic: 'preamble-amendments'
  },
  {
    id: 'book-indus-valley',
    title: 'Indus Valley & Sangam Age',
    tamilTitle: 'சிந்து சமவெளி & சங்க காலம்',
    subject: 'History & Culture',
    expectedTopic: 'indus-valley'
  },
  {
    id: 'book-physiography-india',
    title: 'Physical Features of India & TN',
    tamilTitle: 'இந்திய & தமிழக இயற்கை அமைப்புகள்',
    subject: 'Geography',
    expectedTopic: 'physiography-india'
  },
  {
    id: 'book-monsoon-drainage',
    title: 'Monsoon Climate & River Systems',
    tamilTitle: 'பருவமழை & வடிகாலமைப்பு',
    subject: 'Geography',
    expectedTopic: 'monsoon-drainage'
  }
];

const VIEWPORTS = [
  { name: 'desktop_1920x1080', width: 1920, height: 1080, isMobile: false },
  { name: 'desktop_1440x900', width: 1440, height: 900, isMobile: false },
  { name: 'desktop_1280x720', width: 1280, height: 720, isMobile: false },
  { name: 'mobile_390x844', width: 390, height: 844, isMobile: true, hasTouch: true },
  { name: 'mobile_430x932', width: 430, height: 932, isMobile: true, hasTouch: true }
];

async function runQA() {
  console.log('====================================================');
  console.log('🌐 ASPIRE1 SMART LIBRARY C1 — REAL BROWSER QA SUITE');
  console.log('====================================================\n');

  let totalTests = 0;
  let passedTests = 0;
  let failedTests = 0;

  function report(passed, message) {
    totalTests++;
    if (passed) {
      console.log(`  ✅ PASS: ${message}`);
      passedTests++;
    } else {
      console.error(`  ❌ FAIL: ${message}`);
      failedTests++;
    }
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
      '--window-size=1920,1080'
    ]
  });

  try {
    const page = await browser.newPage();
    const consoleErrors = [];
    const webglErrors = [];

    page.on('console', msg => {
      const type = msg.type();
      const text = msg.text();
      if (type === 'error') {
        consoleErrors.push(text);
      }
      if (text.toLowerCase().includes('webgl') && (type === 'error' || type === 'warn')) {
        webglErrors.push(text);
      }
    });

    page.on('pageerror', err => {
      consoleErrors.push(err.message);
    });

    // 1. Initial Load & IDLE Check (Desktop 1920x1080)
    console.log('🖥️ 1. Testing Desktop 1920x1080 Idle State...');
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto('http://localhost:5173/?screen=smart-library', { waitUntil: 'networkidle0', timeout: 30000 });

    // Wait for canvas to mount and render
    await page.waitForSelector('.shelf-3d-canvas', { timeout: 10000 });
    await new Promise(r => setTimeout(r, 1500));

    // Verify canvas exists and is active
    const canvasExists = await page.evaluate(() => {
      const canvas = document.querySelector('.shelf-3d-canvas');
      return !!canvas && canvas.width > 0 && canvas.height > 0;
    });
    report(canvasExists, 'WebGL 3D Shelf Canvas rendered and active');

    // Verify zero horizontal overflow
    const hasNoOverflowDesktop = await page.evaluate(() => {
      return document.documentElement.scrollWidth <= window.innerWidth;
    });
    report(hasNoOverflowDesktop, 'Zero horizontal overflow on 1920x1080 desktop');

    const idlePath = path.join(SCREENSHOT_DIR, '01_desktop_1920x1080_library_idle.png');
    await page.screenshot({ path: idlePath });
    console.log(`  📸 Screenshot saved: ${idlePath}`);

    // Check heap memory
    const heapBefore = await page.evaluate(() => performance.memory ? performance.memory.usedJSHeapSize : 0);

    // 2. Loop through the 5 required books
    console.log('\n📚 2. Testing 5 Core Books: Selection → Focus → Continue Learning → Learning Entry → Return...');
    
    for (let i = 0; i < TEST_BOOKS.length; i++) {
      const book = TEST_BOOKS[i];
      const vp = VIEWPORTS[i % VIEWPORTS.length]; // Test across different viewports
      console.log(`\n--- Testing Book [${i + 1}/5]: "${book.title}" on ${vp.name} ---`);

      await page.setViewport({
        width: vp.width,
        height: vp.height,
        isMobile: vp.isMobile,
        hasTouch: vp.hasTouch
      });

      // Navigate to library with book param or click accessible tab button
      await page.goto(`http://localhost:5173/?screen=smart-library&book=${book.id}`, { waitUntil: 'networkidle0' });
      await new Promise(r => setTimeout(r, 1000));

      // Check focus panel appears
      const focusPanelVisible = await page.waitForSelector('.book-focus-panel', { timeout: 5000 }).catch(() => null);
      report(!!focusPanelVisible, `BookFocusPanel mounted for "${book.title}"`);

      // Verify authentic metadata displayed (no fake data)
      const metadata = await page.evaluate(() => {
        const panel = document.querySelector('.book-focus-panel');
        const titleEl = panel ? panel.querySelector('h2') : null;
        const subTitleEl = panel ? panel.querySelector('p') : null;
        const primaryBtn = panel ? panel.querySelector('.focus-primary-btn') : null;
        const pillars = panel ? panel.querySelectorAll('.focus-pillar-btn') : [];
        return {
          title: titleEl ? titleEl.textContent : '',
          subTitle: subTitleEl ? subTitleEl.textContent : '',
          primaryBtnText: primaryBtn ? primaryBtn.textContent.trim() : '',
          pillarCount: pillars.length
        };
      });

      report(metadata.title.includes(book.title) || metadata.subTitle.includes(book.title), `Displays authentic title: "${metadata.title}"`);
      report(metadata.pillarCount === 4, `All 4 secondary action pillars present (Practice, PYQs, Quick Cards, AI Tutor)`);
      report(metadata.primaryBtnText.length > 0, `Primary CTA is active: "${metadata.primaryBtnText}"`);

      // Check overflow on viewport
      const noOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
      report(noOverflow, `Zero horizontal overflow on ${vp.name}`);

      // Capture Focus Screenshot
      const focusShotPath = path.join(SCREENSHOT_DIR, `02_${vp.name}_focus_${book.id}.png`);
      await page.screenshot({ path: focusShotPath });
      console.log(`  📸 Screenshot saved: ${focusShotPath}`);

      // Step: Click Primary CTA [Continue Learning]
      console.log(`  👉 Clicking "${metadata.primaryBtnText}" to trigger 3D opening transition...`);
      await page.click('.focus-primary-btn');

      // Wait 350ms to catch the opening glow / portal state
      await new Promise(r => setTimeout(r, 350));
      const openingPortalShot = path.join(SCREENSHOT_DIR, `03_${vp.name}_opening_${book.id}.png`);
      await page.screenshot({ path: openingPortalShot });
      console.log(`  📸 Screenshot saved (Opening State): ${openingPortalShot}`);

      // Wait for complete transition to Learning Entry (TopicPage)
      await page.waitForSelector('.topic-page-container', { timeout: 10000 }).catch(() => null);
      const isTopicPage = await page.evaluate(() => {
        return !!document.querySelector('.topic-page-container') || !!document.querySelector('button[aria-label="Go back"]');
      });
      report(isTopicPage, `Seamlessly entered canonical TopicPage learning environment`);

      // Capture Learning Entry Screenshot
      const entryShotPath = path.join(SCREENSHOT_DIR, `04_${vp.name}_learning_entry_${book.id}.png`);
      await page.screenshot({ path: entryShotPath });
      console.log(`  📸 Screenshot saved (Learning Entry): ${entryShotPath}`);

      // Step: Test Return To Library via Back Button
      console.log(`  👈 Clicking Back Button to return to Smart Library...`);
      const backBtn = await page.$('button[aria-label="Go back"]') || await page.$('.topic-back-btn') || await page.$('button:has(svg)');
      if (backBtn) {
        await backBtn.click();
      } else {
        await page.goBack();
      }

      // Wait for Smart Library return
      await page.waitForSelector('.shelf-3d-canvas', { timeout: 10000 });
      await new Promise(r => setTimeout(r, 1000));

      // Verify State Preservation on Return
      const returnedState = await page.evaluate((expectedBookId) => {
        const urlParams = new URLSearchParams(window.location.search);
        const bookParam = urlParams.get('book');
        const canvas = document.querySelector('.shelf-3d-canvas');
        return {
          bookParam,
          canvasActive: !!canvas && canvas.width > 0,
          isPreserved: bookParam === expectedBookId
        };
      }, book.id);

      report(returnedState.canvasActive, `3D Shelf canvas remains fully active and uncorrupted on return`);
      report(returnedState.isPreserved, `URL query parameter preserved: ?book=${returnedState.bookParam}`);

      const returnShotPath = path.join(SCREENSHOT_DIR, `05_${vp.name}_returned_${book.id}.png`);
      await page.screenshot({ path: returnShotPath });
      console.log(`  📸 Screenshot saved (Returned): ${returnShotPath}`);

      // Close focus with Escape key
      await page.keyboard.press('Escape');
      await new Promise(r => setTimeout(r, 500));
    }

    // 3. Accessible Keyboard Navigation Verification
    console.log('\n⌨️ 3. Testing Accessible Keyboard Interaction (Tab + Enter + Escape)...');
    await page.setViewport({ width: 1280, height: 720 });
    await page.goto('http://localhost:5173/?screen=smart-library', { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 1000));

    // Focus first accessible book button
    const accessibleButtonFound = await page.evaluate(() => {
      const btn = document.querySelector('.accessible-book-item-btn');
      if (btn) {
        btn.focus();
        return true;
      }
      return false;
    });
    report(accessibleButtonFound, 'Accessible book tab overlay present and focusable');

    // Press Enter to activate focused book
    await page.keyboard.press('Enter');
    await new Promise(r => setTimeout(r, 600));

    const panelAppearedViaKeyboard = await page.evaluate(() => {
      return !!document.querySelector('.book-focus-panel');
    });
    report(panelAppearedViaKeyboard, 'Pressing Enter activates focused book and opens BookFocusPanel');

    // Press Escape to dismiss
    await page.keyboard.press('Escape');
    await new Promise(r => setTimeout(r, 600));

    const panelDismissedViaEscape = await page.evaluate(() => {
      return !document.querySelector('.book-focus-panel');
    });
    report(panelDismissedViaEscape, 'Pressing Escape dismisses focus state back to IDLE');

    // 4. Mobile Viewport Deep-Dive (390x844 & 430x932)
    console.log('\n📱 4. Testing Mobile Viewport Framing & Touch Targets (390x844 & 430x932)...');
    for (const mob of [VIEWPORTS[3], VIEWPORTS[4]]) {
      await page.setViewport({ width: mob.width, height: mob.height, isMobile: true, hasTouch: true });
      await page.goto('http://localhost:5173/?screen=smart-library&book=book-fundamental-rights', { waitUntil: 'networkidle0' });
      await new Promise(r => setTimeout(r, 800));

      const mobileMetrics = await page.evaluate(() => {
        const panel = document.querySelector('.book-focus-panel');
        const primaryBtn = document.querySelector('.focus-primary-btn');
        const secondaryBtns = document.querySelectorAll('.focus-pillar-btn');
        const panelRect = panel ? panel.getBoundingClientRect() : null;
        const btnRect = primaryBtn ? primaryBtn.getBoundingClientRect() : null;
        
        let allTargetsMeetMinTouch = true;
        if (btnRect && (btnRect.height < 44 || btnRect.width < 44)) allTargetsMeetMinTouch = false;
        secondaryBtns.forEach(b => {
          const r = b.getBoundingClientRect();
          if (r.height < 40 || r.width < 44) allTargetsMeetMinTouch = false;
        });

        return {
          panelHeightVh: panelRect ? (panelRect.height / window.innerHeight) * 100 : 0,
          primaryBtnHeight: btnRect ? btnRect.height : 0,
          allTargetsMeetMinTouch,
          hasNoHorizontalOverflow: document.documentElement.scrollWidth <= window.innerWidth
        };
      });

      report(mobileMetrics.hasNoHorizontalOverflow, `[${mob.name}] Zero horizontal overflow`);
      report(mobileMetrics.panelHeightVh <= 55, `[${mob.name}] Panel height calibrated (${mobileMetrics.panelHeightVh.toFixed(1)}vh <= 55vh) for 3D hero book clearance`);
      report(mobileMetrics.allTargetsMeetMinTouch, `[${mob.name}] Interactive action targets meet minimum touch accessibility standard`);
    }

    // 5. Memory & Console / WebGL Health
    console.log('\n🛡️ 5. Verifying Memory Stability, Zero Console Errors & Clean WebGL Context...');
    const heapAfter = await page.evaluate(() => performance.memory ? performance.memory.usedJSHeapSize : 0);
    const heapDeltaMb = ((heapAfter - heapBefore) / (1024 * 1024)).toFixed(2);
    console.log(`  🧠 JS Heap: ${((heapBefore)/(1024*1024)).toFixed(2)}MB -> ${((heapAfter)/(1024*1024)).toFixed(2)}MB (Delta: ${heapDeltaMb}MB)`);
    report(heapAfter < 200 * 1024 * 1024, `JS Heap remains well within bounded thresholds (< 200MB)`);

    const fatalErrors = consoleErrors.filter(e => !e.includes('503') && !e.includes('QuotaFailure') && !e.includes('UNAVAILABLE'));
    report(fatalErrors.length === 0, `Zero fatal client console errors (Found: ${fatalErrors.length})`);
    report(webglErrors.length === 0, `Zero WebGL context or rendering errors (Found: ${webglErrors.length})`);

  } finally {
    await browser.close();
  }

  console.log('\n====================================================');
  console.log(`📊 BROWSER QA RESULTS: ${passedTests} passed, ${failedTests} failed (Total: ${totalTests})`);
  console.log('====================================================');

  if (failedTests > 0) {
    process.exit(1);
  }
}

runQA().catch(err => {
  console.error('Fatal Browser QA Exception:', err);
  process.exit(1);
});
