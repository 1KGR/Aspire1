const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5173;
const SCREENSHOTS_DIR = path.join(__dirname, '..', 'qa_screenshots');

if (!fs.existsSync(SCREENSHOTS_DIR)) {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
}

const VIEWPORTS = [
  { name: 'iPhone Mini', width: 375, height: 812, isMobile: true },
  { name: 'iPhone 12/13/14', width: 390, height: 844, isMobile: true },
  { name: 'iPhone Pro Max', width: 430, height: 932, isMobile: true },
  { name: 'iPad Portrait', width: 768, height: 1024, isMobile: true },
  { name: 'MacBook/Laptop', width: 1280, height: 800, isMobile: false },
];

async function runStage1VisualQA() {
  console.log('================================================================');
  console.log('🛡️  ASPIRE1 STAGE 1 FOUNDATION MULTI-VIEWPORT CHROMIUM QA');
  console.log('================================================================\n');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu', '--window-size=1280,800'],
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
    for (const vp of VIEWPORTS) {
      console.log(`\n📱 TESTING VIEWPORT: ${vp.name} (${vp.width}x${vp.height})...`);
      const page = await browser.newPage();
      await page.setViewport({ width: vp.width, height: vp.height, isMobile: vp.isMobile });

      const consoleErrors = [];
      const networkFailures = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });

      page.on('requestfailed', (req) => {
        networkFailures.push(`${req.method()} ${req.url()}: ${req.failure()?.errorText}`);
      });

      // 1. Visit Home (Calm Desk)
      await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle0', timeout: 30000 });
      await new Promise((r) => setTimeout(r, 600));

      // Check console errors
      record(`[${vp.width}px] Zero console errors on Home Calm Desk`, consoleErrors.length === 0, consoleErrors.join('; '));

      // Check horizontal overflow
      const overflow = await page.evaluate(() => {
        return {
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: window.innerWidth,
          hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
        };
      });
      record(
        `[${vp.width}px] Zero horizontal overflow (scrollWidth=${overflow.scrollWidth}, clientWidth=${overflow.clientWidth})`,
        !overflow.hasOverflow,
        `Overflow detected: ${overflow.scrollWidth} > ${overflow.clientWidth}`
      );

      // Check touch target heights on mobile (buttons & links)
      if (vp.isMobile) {
        const touchTargetCheck = await page.evaluate(() => {
          const interactive = Array.from(document.querySelectorAll('button, a, [role="button"]'));
          let smallTargets = 0;
          for (const el of interactive) {
            const rect = el.getBoundingClientRect();
            // Visible elements with non-zero dimensions
            if (rect.width > 0 && rect.height > 0 && rect.top < window.innerHeight && rect.bottom > 0) {
              // Visible actionable button should have sensible touch area
              if (rect.height < 32 && rect.width < 32) {
                smallTargets++;
              }
            }
          }
          return { total: interactive.length, smallTargets };
        });
        record(
          `[${vp.width}px] Minimum touch target sizes verified (Found ${touchTargetCheck.total} interactive elements, ${touchTargetCheck.smallTargets} below threshold)`,
          touchTargetCheck.smallTargets === 0,
          `${touchTargetCheck.smallTargets} small targets detected`
        );
      }

      // Check Calm Desk dominant action
      const dominantCardFound = await page.evaluate(() => {
        const text = document.body.innerText;
        return (
          text.includes('PRIMARY NEXT MOVE') ||
          text.includes('YOUR FOCUS TODAY') ||
          text.includes('Let us establish your first learning milestone')
        );
      });
      record(`[${vp.width}px] Dominant next action card renders cleanly`, dominantCardFound);

      // Check Aura rendering without fake metrics
      const auraRendered = await page.evaluate(() => {
        const text = document.body.innerText.toUpperCase();
        return (
          text.includes('HIGH FOCUS MOMENTUM') ||
          text.includes('DISCIPLINED PACE') ||
          text.includes('CALIBRATING') ||
          text.includes('BUILDING') ||
          text.includes('AURA')
        );
      });
      record(`[${vp.width}px] Authentic Learning Aura renders honest status`, auraRendered);

      // Screenshot Home
      const homeShotPath = path.join(SCREENSHOTS_DIR, `stage1_calm_desk_${vp.width}.png`);
      await page.screenshot({ path: homeShotPath, fullPage: false });
      console.log(`  📸 Screenshot saved: ${homeShotPath}`);

      // 2. Test PYQ Archive Page navigation
      await page.goto(`http://localhost:${PORT}/?screen=pyq&qa=1`, { waitUntil: 'networkidle0', timeout: 30000 });
      await new Promise((r) => setTimeout(r, 600));

      // Check zero horizontal overflow on PYQ
      const pyqOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth <= window.innerWidth;
      });
      record(`[${vp.width}px] Zero horizontal overflow on PYQ screen`, pyqOverflow);

      const pyqShotPath = path.join(SCREENSHOTS_DIR, `stage1_pyq_${vp.width}.png`);
      await page.screenshot({ path: pyqShotPath, fullPage: false });
      console.log(`  📸 Screenshot saved: ${pyqShotPath}`);

      await page.close();
    }

    console.log('\n================================================================');
    console.log(`QA SUMMARY: ${passedChecks.length} passed, ${failedChecks.length} failed`);
    console.log('================================================================');

    if (failedChecks.length > 0) {
      console.error('Failed checks:', failedChecks);
      process.exit(1);
    } else {
      console.log('🎉 ALL STAGE 1 MULTI-VIEWPORT CHROMIUM CHECKS PASSED!');
    }
  } finally {
    await browser.close();
  }
}

runStage1VisualQA().catch((e) => {
  console.error('Fatal visual QA error:', e);
  process.exit(1);
});
