const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5210;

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

async function run() {
  const server = spawn('npx', ['vite', '--port', String(PORT), '--host', 'localhost'], {
    cwd: path.join(__dirname, '..'),
    shell: true,
    stdio: 'pipe',
  });

  for (let i = 0; i < 30; i++) {
    await new Promise((r) => setTimeout(r, 500));
    if (await checkServerReady(PORT)) break;
  }

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  try {
    const page = await browser.newPage();
    page.on('console', msg => console.log('BROWSER CONSOLE:', msg.type(), msg.text()));
    page.on('pageerror', err => console.error('BROWSER PAGE ERROR:', err.message));

    console.log('Navigating to http://localhost:' + PORT + '/?screen=home&qa=1');
    await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle2', timeout: 15000 });
    await new Promise(r => setTimeout(r, 1000));

    const rootHtml = await page.evaluate(() => document.getElementById('root')?.innerHTML?.slice(0, 300));
    console.log('ROOT HTML:', rootHtml);
    const innerText = await page.evaluate(() => document.body.innerText);
    console.log('BODY INNER TEXT LENGTH:', innerText.length);
    console.log('BODY INNER TEXT:\n' + innerText);

  } finally {
    await browser.close();
    server.kill('SIGTERM');
  }
}

run().catch(console.error);
