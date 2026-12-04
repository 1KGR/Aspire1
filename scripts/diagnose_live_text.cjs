const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5200; // Use clean port 5200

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
  console.log(`🚀 Starting Vite server on port ${PORT}...`);
  const serverProcess = spawn('npx', ['vite', '--port', String(PORT), '--host', 'localhost'], {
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

async function run() {
  const server = await ensureServerRunning();
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, isMobile: true });

    // 1. HOME SCREEN
    console.log('\n--- FETCHING HOME SCREEN TEXT ---');
    await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle2', timeout: 15000 });
    await new Promise(r => setTimeout(r, 1000));
    const homeText = await page.evaluate(() => document.body.innerText);
    console.log('=== EXACT HOME SCREEN TEXT ===\n' + homeText + '\n=== END HOME SCREEN TEXT ===');

    // 2. EXAM READINESS SCREEN
    console.log('\n--- FETCHING EXAM READINESS SCREEN TEXT ---');
    await page.goto(`http://localhost:${PORT}/?screen=exam-readiness&qa=1`, { waitUntil: 'networkidle2', timeout: 15000 });
    await new Promise(r => setTimeout(r, 1000));
    const readinessText = await page.evaluate(() => document.body.innerText);
    console.log('=== EXACT EXAM READINESS TEXT ===\n' + readinessText + '\n=== END EXAM READINESS TEXT ===');

  } finally {
    await browser.close();
    server.kill('SIGTERM');
  }
}

run().catch(err => {
  console.error('Diagnostic error:', err);
  process.exit(1);
});
