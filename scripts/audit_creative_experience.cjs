const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const http = require('http');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5173;
const SCREENSHOTS_DIR = path.join(__dirname, '..', 'qa_screenshots', 'audit_ultra');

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

  serverProcess.stdout.on('data', (d) => console.log(`[Preview stdout]: ${d.toString().trim()}`));
  serverProcess.stderr.on('data', (d) => console.error(`[Preview stderr]: ${d.toString().trim()}`));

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

async function runAudit() {
  console.log('================================================================');
  console.log('🔍 PHASE A: ASPIRE1 ULTRA PRO MAX CREATIVE UX AUDIT');
  console.log('================================================================\n');

  let serverProcess = null;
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
    const consoleLogs = [];
    page.on('console', (msg) => consoleLogs.push(`[${msg.type()}] ${msg.text()}`));

    // Viewports to test
    const viewports = [
      { name: 'desktop_1440x900', width: 1440, height: 900 },
      { name: 'tablet_landscape_1024x768', width: 1024, height: 768 },
      { name: 'tablet_portrait_768x1024', width: 768, height: 1024 },
      { name: 'mobile_390x844', width: 390, height: 844 },
      { name: 'mobile_375x812', width: 375, height: 812 },
    ];

    // 1. Audit Home Screen across viewports
    for (const vp of viewports) {
      console.log(`📸 Capturing Home at ${vp.name}...`);
      await page.setViewport({ width: vp.width, height: vp.height });
      await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle0', timeout: 30000 });
      await new Promise((r) => setTimeout(r, 1200));
      await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `home_${vp.name}.png`), fullPage: false });
    }

    // 2. Audit 3D Smart Library & Book Selection
    console.log('\n📚 Auditing 3D Smart Library...');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`http://localhost:${PORT}/?screen=smart-library&qa=1`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 1500));
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `library_shelf_desktop.png`) });

    // Focus a book
    await page.goto(`http://localhost:${PORT}/?screen=smart-library&book=book-fundamental-rights&qa=1`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 1500));
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `library_book_focus_desktop.png`) });

    // Mobile Library Book Focus
    await page.setViewport({ width: 390, height: 844 });
    await page.goto(`http://localhost:${PORT}/?screen=smart-library&book=book-fundamental-rights&qa=1`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 1500));
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `library_book_focus_mobile.png`) });

    // 3. Audit Find Anything Command Palette
    console.log('\n🔎 Auditing Find Anything Command Palette...');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 800));
    await page.keyboard.down('Control');
    await page.keyboard.press('KeyK');
    await page.keyboard.up('Control');
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `find_anything_empty.png`) });

    // Type query "Fundamental Rights"
    await page.keyboard.type('Fundamental Rights');
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `find_anything_fundamental_rights.png`) });

    // Type query "20 minutes"
    await page.evaluate(() => {
      const input = document.querySelector('input');
      if (input) input.value = '';
    });
    await page.keyboard.type('20 minutes');
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `find_anything_20min.png`) });

    // Close palette
    await page.keyboard.press('Escape');

    // 4. Audit Topic Page & Provenance Gateway
    console.log('\n📖 Auditing Topic Page...');
    await page.goto(`http://localhost:${PORT}/?screen=topic&subject=indian-polity&topic=fundamental-rights&qa=1`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `topic_page_desktop.png`) });

    await page.setViewport({ width: 390, height: 844 });
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `topic_page_mobile.png`) });

    // 5. Audit Study Circles Modal
    console.log('\n👥 Auditing Study Circles Modal...');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 800));
    // Click on Study Circles card
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button, div'));
      const circleBtn = btns.find(b => b.innerText && (b.innerText.includes('STUDY CIRCLES') || b.innerText.includes('Explore Circles') || b.innerText.includes('கூட்டமைப்புகள்')));
      if (circleBtn) (circleBtn).click();
    });
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `study_circles_modal.png`) });

    // 6. Audit Profile Page
    console.log('\n👤 Auditing Profile Page...');
    await page.goto(`http://localhost:${PORT}/?screen=profile&qa=1`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 1200));
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `profile_desktop.png`) });

    await page.setViewport({ width: 390, height: 844 });
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, `profile_mobile.png`) });

    await browser.close();
    console.log('\n✅ AUDIT SCREENSHOTS CAPTURED IN: qa_screenshots/audit_ultra');
  } finally {
    if (serverProcess) {
      serverProcess.kill();
    }
  }
}

runAudit().catch((err) => {
  console.error('Audit failed:', err);
  process.exit(1);
});
