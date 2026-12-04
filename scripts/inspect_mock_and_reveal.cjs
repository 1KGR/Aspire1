const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUTPUT_DIR = path.join(__dirname, 'qa_output');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function run() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  try {
    const page = await browser.newPage();
    page.on('console', msg => console.log('LOG:', msg.text()));
    page.on('pageerror', err => console.error('ERR:', err.message));

    // 1. Check Mock Test Hub on Desktop
    await page.setViewport({ width: 1440, height: 900 });
    console.log('Navigating to Mock Test Hub (Desktop)...');
    await page.goto('http://localhost:5173/?screen=mock-hub&qa=1', { waitUntil: 'networkidle2', timeout: 15000 });
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(OUTPUT_DIR, 'mock_hub_desktop.png'), fullPage: true });
    console.log('Saved mock_hub_desktop.png');

    // 2. Check Mock Test Hub on Mobile (iPhone 375x812)
    await page.setViewport({ width: 375, height: 812, isMobile: true });
    console.log('Navigating to Mock Test Hub (Mobile)...');
    await page.goto('http://localhost:5173/?screen=mock-hub&qa=1', { waitUntil: 'networkidle2', timeout: 15000 });
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(OUTPUT_DIR, 'mock_hub_mobile.png'), fullPage: true });
    console.log('Saved mock_hub_mobile.png');

    // 3. Inspect Brand Reveal at key kinematic moments
    await page.setViewport({ width: 412, height: 915, isMobile: true });
    console.log('Capturing Brand Reveal on mobile at t=3.5 (star condensing)...');
    await page.goto('http://localhost:5173/?time=3.5&qa=1', { waitUntil: 'networkidle2', timeout: 15000 });
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({ path: path.join(OUTPUT_DIR, 'reveal_star_t3_5.png') });

    console.log('Capturing Brand Reveal on mobile at t=6.5 (fingertip touching star)...');
    await page.goto('http://localhost:5173/?time=6.5&qa=1', { waitUntil: 'networkidle2', timeout: 15000 });
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({ path: path.join(OUTPUT_DIR, 'reveal_touch_t6_5.png') });

    console.log('Capturing Brand Reveal on mobile at t=7.2 (light bloom)...');
    await page.goto('http://localhost:5173/?time=7.2&qa=1', { waitUntil: 'networkidle2', timeout: 15000 });
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({ path: path.join(OUTPUT_DIR, 'reveal_bloom_t7_2.png') });

    console.log('Capturing Brand Reveal on mobile at t=9.0 (official logo hold)...');
    await page.goto('http://localhost:5173/?time=9.0&qa=1', { waitUntil: 'networkidle2', timeout: 15000 });
    await new Promise(r => setTimeout(r, 500));
    await page.screenshot({ path: path.join(OUTPUT_DIR, 'reveal_logo_t9_0.png') });

    console.log('All screenshots captured successfully!');
  } finally {
    await browser.close();
  }
}

run().catch(err => {
  console.error('Test run failed:', err);
  process.exit(1);
});
