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
  console.log('🚀 Running visual verification of Sidebar, 3D Library, and Book Opening...');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  try {
    // 1. Check Smart Library with Desktop Sidebar
    console.log('\n--- 1. Checking Desktop Sidebar & 3D Library ---');
    await page.goto(`${BASE_URL}/?screen=smart-library&qa=1`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 2000));

    // Check that floating AI widgets are absent
    const floatingWidgets = await page.evaluate(() => {
      const tutorBtn = document.querySelector('button[aria-label="Ask Fast AI Tutor"]');
      const coachAside = document.querySelector('aside[aria-label="Aspire1 AI Mentor Launcher"]');
      const floatingTutorText = Array.from(document.querySelectorAll('button, div')).find(
        (el) => el.innerText && el.innerText.trim() === 'AI Study Tutor' && window.getComputedStyle(el).position === 'fixed'
      );
      return {
        hasFloatingTutor: !!tutorBtn || !!floatingTutorText,
        hasFloatingCoach: !!coachAside,
      };
    });
    console.log('Floating widgets check:', floatingWidgets);
    if (!floatingWidgets.hasFloatingTutor && !floatingWidgets.hasFloatingCoach) {
      console.log('  ✅ SUCCESS: Zero floating AI tutor/coach widgets on screen!');
    } else {
      console.log('  ⚠️ WARNING: Floating AI widgets found:', floatingWidgets);
    }

    // Check Desktop Sidebar button styling
    const sidebarStyles = await page.evaluate(() => {
      const sidebar = document.querySelector('.desktop-sidebar');
      if (!sidebar) return { found: false };
      const navButtons = Array.from(sidebar.querySelectorAll('.sidebar-nav-item'));
      const activeBtn = sidebar.querySelector('.sidebar-nav-item.active');
      const firstInactive = sidebar.querySelector('.sidebar-nav-item:not(.active)');

      const activeStyle = activeBtn ? {
        borderLeft: window.getComputedStyle(activeBtn).borderLeft,
        background: window.getComputedStyle(activeBtn).background,
        color: window.getComputedStyle(activeBtn).color,
      } : null;

      const inactiveStyle = firstInactive ? {
        border: window.getComputedStyle(firstInactive).border,
        background: window.getComputedStyle(firstInactive).background,
        color: window.getComputedStyle(firstInactive).color,
      } : null;

      return {
        found: true,
        buttonCount: navButtons.length,
        activeStyle,
        inactiveStyle,
      };
    });
    console.log('Sidebar styling evaluation:', sidebarStyles);

    // Hover over an inactive sidebar button to verify hover style
    const practiceBtn = await page.$('button[aria-label="Open Practice"]');
    if (practiceBtn) {
      await practiceBtn.hover();
      await new Promise((r) => setTimeout(r, 400));
    }

    const shot1Path = path.join(OUTPUT_DIR, 'fixed_sidebar_and_library.png');
    await page.screenshot({ path: shot1Path, fullPage: false });
    console.log('  📸 Captured screenshot:', shot1Path);

    // 2. Click / Open Book to verify single clean drawer flow
    console.log('\n--- 2. Checking Book Focus & Opening Flow ---');
    await page.goto(`${BASE_URL}/?screen=smart-library&book=book-general-tamil-master&qa=1`, {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });
    await new Promise((r) => setTimeout(r, 2000));

    const bookModalCheck = await page.evaluate(() => {
      const focusPanel = document.querySelector('.book-focus-panel');
      const orientationOverlay = document.querySelector('.book-orientation-overlay');
      const glowPortal = document.querySelector('.book-opening-glow-portal');
      const openReaderBtn = document.querySelector('button[aria-label="Read Full Textbook in Dedicated Reader"]');
      const primaryBtn = document.querySelector('.focus-primary-btn');

      return {
        hasFocusPanel: !!focusPanel,
        hasOrientationOverlay: !!orientationOverlay,
        hasGlowPortal: !!glowPortal,
        openReaderBtnText: openReaderBtn ? openReaderBtn.innerText.trim() : null,
        primaryBtnText: primaryBtn ? primaryBtn.innerText.trim() : null,
      };
    });
    console.log('Book opening elements check:', bookModalCheck);

    if (bookModalCheck.hasFocusPanel && !bookModalCheck.hasOrientationOverlay && !bookModalCheck.hasGlowPortal) {
      console.log('  ✅ SUCCESS: Clean BookFocusPanel rendered without clashing orientation modal or glow portal!');
    } else {
      console.log('  ⚠️ Status:', bookModalCheck);
    }

    const shot2Path = path.join(OUTPUT_DIR, 'fixed_book_opened.png');
    await page.screenshot({ path: shot2Path, fullPage: false });
    console.log('  📸 Captured screenshot:', shot2Path);

    // 3. Test Clicking "Open Textbook Reader"
    console.log('\n--- 3. Testing Direct Reader Launch ---');
    const readerBtn = await page.$('button[aria-label="Read Full Textbook in Dedicated Reader"]');
    if (readerBtn) {
      await readerBtn.click();
      await new Promise((r) => setTimeout(r, 1500));

      const readerView = await page.evaluate(() => {
        const text = document.body.innerText;
        return {
          isReaderScreen: text.includes('General Tamil') || text.includes('பொதுத்தமிழ்'),
          hasTakeaways: text.includes('KEY EXAM TAKEAWAYS') || text.includes('முக்கிய குறிப்புகள்'),
          hasTableOfContents: text.includes('CHAPTERS') || text.includes('அத்தியாயங்கள்') || text.includes('Standard'),
        };
      });
      console.log('Dedicated Reader check:', readerView);

      const shot3Path = path.join(OUTPUT_DIR, 'fixed_book_reader_active.png');
      await page.screenshot({ path: shot3Path, fullPage: false });
      console.log('  📸 Captured screenshot:', shot3Path);
    }

    console.log('\n✨ Visual & Functional Verification Complete!');
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('Verification script error:', err);
  process.exit(1);
});
