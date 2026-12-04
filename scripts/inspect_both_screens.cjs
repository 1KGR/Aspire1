const puppeteer = require('puppeteer-core');
const http = require('http');
const { spawn, execSync } = require('child_process');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5230;

function checkServerReady(port) {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}/`, (res) => {
      resolve(res.statusCode < 500);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(800, () => {
      req.abort();
      resolve(false);
    });
  });
}

async function run() {
  console.log(`Starting Vite on port ${PORT}...`);
  const server = spawn('npx', ['vite', '--port', String(PORT), '--host', 'localhost'], {
    shell: true,
    stdio: 'ignore',
  });

  for (let i = 0; i < 25; i++) {
    await new Promise((r) => setTimeout(r, 400));
    if (await checkServerReady(PORT)) {
      console.log('Server ready!');
      break;
    }
  }

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, isMobile: true });

    // 1. HOME SCREEN
    console.log('--- NAVIGATING TO HOME ---');
    await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle2', timeout: 15000 });
    await new Promise((r) => setTimeout(r, 1500));
    const homeTitle = await page.title();
    const homeText = await page.evaluate(() => document.body.innerText);

    console.log('==================== ACTUAL HOME DOM TEXT ====================');
    console.log('TITLE:', homeTitle);
    console.log(homeText);
    console.log('==================== END ACTUAL HOME DOM TEXT ====================\n');

    // 2. EXAM READINESS SCREEN
    console.log('--- NAVIGATING TO EXAM READINESS ---');
    await page.goto(`http://localhost:${PORT}/?screen=exam-readiness&qa=1`, { waitUntil: 'networkidle2', timeout: 15000 });
    await new Promise((r) => setTimeout(r, 600));
    const readinessTitle = await page.title();
    const readinessText = await page.evaluate(() => document.body.innerText);

    console.log('==================== ACTUAL EXAM READINESS DOM TEXT ====================');
    console.log('TITLE:', readinessTitle);
    console.log(readinessText);
    console.log('==================== END ACTUAL EXAM READINESS DOM TEXT ====================');

  } catch (err) {
    console.error('Extraction error:', err);
  } finally {
    await browser.close();
    try {
      execSync(`taskkill /pid ${server.pid} /f /t`);
    } catch (e) {}
    process.exit(0);
  }
}

run().catch((e) => {
  console.error('Fatal error:', e);
  process.exit(1);
});
