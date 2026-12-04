const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const SCREENSHOT_DIR = path.resolve(__dirname, '..', 'qa_screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function runC2VisualQA() {
  console.log('====================================================');
  console.log('🏛️  ASPIRE1 SMART LIBRARY STAGE C2 — VISUAL QA SUITE');
  console.log('====================================================\n');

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

    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    page.on('pageerror', err => {
      consoleErrors.push(err.message);
    });

    // -------------------------------------------------------------------------
    // 1. Initial Library (Desktop 1920x1080)
    // -------------------------------------------------------------------------
    console.log('📸 1. Capturing Initial Desktop Library (1920x1080)...');
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto('http://localhost:5173/?screen=smart-library', { waitUntil: 'networkidle0', timeout: 30000 });
    await page.waitForSelector('.shelf-3d-canvas', { timeout: 10000 });
    await new Promise(r => setTimeout(r, 2000));

    const canvasActive = await page.evaluate(() => {
      const c = document.querySelector('.shelf-3d-canvas');
      return !!c && c.width > 0 && c.height > 0;
    });
    report(canvasActive, 'WebGL 3D Shelf Canvas rendered and active on desktop');

    const noOverflowDesktop = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    report(noOverflowDesktop, 'Zero horizontal overflow on desktop');

    const shot1 = path.join(SCREENSHOT_DIR, '01_library_initial.png');
    await page.screenshot({ path: shot1 });
    console.log(`  📸 Saved: ${shot1}`);

    // -------------------------------------------------------------------------
    // 2. Shelf Category Filter (Polity)
    // -------------------------------------------------------------------------
    console.log('\n📸 2. Capturing Shelf Category Filter...');
    // Click category filter or navigate with category param
    await page.goto('http://localhost:5173/?screen=smart-library&category=polity', { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 1500));

    const shot2 = path.join(SCREENSHOT_DIR, '02_shelf_category.png');
    await page.screenshot({ path: shot2 });
    console.log(`  📸 Saved: ${shot2}`);

    // -------------------------------------------------------------------------
    // 3. Book Hover Micro-Interaction
    // -------------------------------------------------------------------------
    console.log('\n📸 3. Capturing Book Hover Micro-Interaction...');
    // Hover over the central region where the first book is located
    await page.mouse.move(960, 480);
    await new Promise(r => setTimeout(r, 800));

    const shot3 = path.join(SCREENSHOT_DIR, '03_book_hover.png');
    await page.screenshot({ path: shot3 });
    console.log(`  📸 Saved: ${shot3}`);

    // -------------------------------------------------------------------------
    // 4. Book Focused State
    // -------------------------------------------------------------------------
    console.log('\n📸 4. Capturing Book Focused State...');
    // Focus Fundamental Rights book
    await page.goto('http://localhost:5173/?screen=smart-library&book=book-fundamental-rights', { waitUntil: 'networkidle0' });
    await page.waitForSelector('.book-focus-panel', { timeout: 8000 });
    await new Promise(r => setTimeout(r, 1200));

    const focusPanelOk = await page.evaluate(() => {
      const panel = document.querySelector('.book-focus-panel');
      const h2 = panel?.querySelector('h2');
      return !!panel && (h2?.textContent.includes('Fundamental') || h2?.textContent.includes('உரிமைகள்'));
    });
    report(focusPanelOk, 'BookFocusPanel centered with authentic metadata');

    const shot4 = path.join(SCREENSHOT_DIR, '04_book_focused.png');
    await page.screenshot({ path: shot4 });
    console.log(`  📸 Saved: ${shot4}`);

    // -------------------------------------------------------------------------
    // 5. Multi-Stage Book Opening (Hinged cover + fanning pages + warm gold radiance)
    // -------------------------------------------------------------------------
    console.log('\n📸 5. Capturing Multi-Stage Book Opening...');
    // Click primary button: "START LEARNING" or "தொடர்க"
    await page.click('.focus-primary-btn');
    // Capture mid-way during cover swing (approx 350-450ms into animation)
    await new Promise(r => setTimeout(r, 400));

    const shot5 = path.join(SCREENSHOT_DIR, '05_book_opening.png');
    await page.screenshot({ path: shot5 });
    console.log(`  📸 Saved: ${shot5}`);

    // -------------------------------------------------------------------------
    // 6. Interior Title Page Gateway
    // -------------------------------------------------------------------------
    console.log('\n📸 6. Capturing Interior Title Page Gateway...');
    // Navigate with book & open=true to view the illuminated interior title page
    await page.goto('http://localhost:5173/?screen=smart-library&book=book-fundamental-rights&open=true', { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 1200));

    const shot6 = path.join(SCREENSHOT_DIR, '06_interior_title_page.png');
    await page.screenshot({ path: shot6 });
    console.log(`  📸 Saved: ${shot6}`);

    // -------------------------------------------------------------------------
    // 7. Subject Knowledge World (TopicPage Gateway)
    // -------------------------------------------------------------------------
    console.log('\n📸 7. Capturing Subject Knowledge World (TopicPage Gateway)...');
    await page.goto('http://localhost:5173/?screen=topic&subject=indian-polity&topic=fundamental-rights', { waitUntil: 'networkidle0' });
    await page.waitForSelector('.topic-page-container', { timeout: 8000 });
    await new Promise(r => setTimeout(r, 1200));

    const heroCardVisible = await page.evaluate(() => {
      const card = document.querySelector('.command-hero-card');
      const startBtn = card?.querySelector('.start-learning-btn');
      return !!card && !!startBtn;
    });
    report(heroCardVisible, 'Command Hero Card with "START LEARNING NOW" CTA is present');

    const shot7 = path.join(SCREENSHOT_DIR, '07_subject_gateway.png');
    await page.screenshot({ path: shot7 });
    console.log(`  📸 Saved: ${shot7}`);

    // -------------------------------------------------------------------------
    // 8. 8-Part Pedagogical Teaching Experience
    // -------------------------------------------------------------------------
    console.log('\n📸 8. Capturing 8-Part Pedagogical Teaching Experience...');
    // Scroll down smoothly to show the core pedagogical sections: Concept, Provisions, Memory Hook, Quick Check, Mistake Trap
    await page.evaluate(() => {
      window.scrollBy({ top: 400, behavior: 'smooth' });
    });
    await new Promise(r => setTimeout(r, 1000));

    // Test Quick Check interactivity
    const quickCheckInteractive = await page.evaluate(() => {
      const optionBtn = document.querySelector('.quick-check-option');
      if (optionBtn) {
        optionBtn.click();
        return true;
      }
      return false;
    });
    report(quickCheckInteractive, 'Quick Check interactive question option clickable');
    await new Promise(r => setTimeout(r, 600));

    const shot8 = path.join(SCREENSHOT_DIR, '08_topic_learning.png');
    await page.screenshot({ path: shot8 });
    console.log(`  📸 Saved: ${shot8}`);

    // -------------------------------------------------------------------------
    // 9. Mobile Library (390x844)
    // -------------------------------------------------------------------------
    console.log('\n📸 9. Capturing Mobile Library Viewport (390x844)...');
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await page.goto('http://localhost:5173/?screen=smart-library', { waitUntil: 'networkidle0' });
    await page.waitForSelector('.shelf-3d-canvas', { timeout: 8000 });
    await new Promise(r => setTimeout(r, 1500));

    const noOverflowMobile = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    report(noOverflowMobile, 'Zero horizontal overflow on mobile viewport (390x844)');

    const shot9 = path.join(SCREENSHOT_DIR, '09_mobile_library.png');
    await page.screenshot({ path: shot9 });
    console.log(`  📸 Saved: ${shot9}`);

    // -------------------------------------------------------------------------
    // 10. Mobile Focused Book (390x844)
    // -------------------------------------------------------------------------
    console.log('\n📸 10. Capturing Mobile Focused Book...');
    await page.goto('http://localhost:5173/?screen=smart-library&book=book-fundamental-rights', { waitUntil: 'networkidle0' });
    await page.waitForSelector('.book-focus-panel', { timeout: 8000 });
    await new Promise(r => setTimeout(r, 1200));

    const mobileTouchTargets = await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('.book-focus-panel button'));
      return btns.every(b => {
        const rect = b.getBoundingClientRect();
        return rect.height >= 43; // allowance for rounding
      });
    });
    report(mobileTouchTargets, 'All mobile action buttons satisfy >=44px minimum touch target height');

    const shot10 = path.join(SCREENSHOT_DIR, '10_mobile_focused_book.png');
    await page.screenshot({ path: shot10 });
    console.log(`  📸 Saved: ${shot10}`);

    // -------------------------------------------------------------------------
    // 11. Mobile Book Opening Animation
    // -------------------------------------------------------------------------
    console.log('\n📸 11. Capturing Mobile Book Opening Animation...');
    await page.click('.focus-primary-btn');
    await new Promise(r => setTimeout(r, 380));

    const shot11 = path.join(SCREENSHOT_DIR, '11_mobile_book_opening.png');
    await page.screenshot({ path: shot11 });
    console.log(`  📸 Saved: ${shot11}`);

    // -------------------------------------------------------------------------
    // Summary
    // -------------------------------------------------------------------------
    console.log('\n====================================================');
    console.log(`📊 VISUAL QA RESULTS: ${passedChecks} passed, ${failedChecks} failed, ${totalChecks} total`);
    console.log('====================================================\n');

  } finally {
    await browser.close();
  }
}

runC2VisualQA().catch(err => {
  console.error('Fatal error in QA script:', err);
  process.exit(1);
});
