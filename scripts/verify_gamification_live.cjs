const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const os = require('os');

(async () => {
  const randSuffix = `${Date.now()}_${process.pid}_${Math.floor(Math.random() * 10000)}`;
  const tempDir = path.join(os.tmpdir(), `pptr_v_${randSuffix}`);
  fs.mkdirSync(tempDir, { recursive: true });

  try {
    const browser = await puppeteer.launch({
      executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--no-first-run',
        '--disable-gpu',
        '--disable-dev-shm-usage',
        `--user-data-dir=${tempDir}`
      ]
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1366, height: 860 });

    // 1. Check Home Screen (Codedex Realm Hub)
    await page.goto('http://localhost:5173/?screen=home', { waitUntil: 'networkidle2', timeout: 15000 });
    await page.screenshot({ path: 'qa_screenshots/live_home_codedex.png' });
    console.log('Home screenshot saved to qa_screenshots/live_home_codedex.png');

    // 2. Check Overworld Adventure Quest Map Screen
    await page.goto('http://localhost:5173/?screen=today', { waitUntil: 'networkidle2', timeout: 15000 });
    await page.screenshot({ path: 'qa_screenshots/live_overworld_map.png' });
    console.log('Overworld Map screenshot saved to qa_screenshots/live_overworld_map.png');

    // Scroll down the main scrollable container to capture the winding quest trail
    await page.evaluate(() => {
      const el = document.querySelector('.flex-1') || document.querySelector('main') || document.documentElement;
      el.scrollTop = 900;
      window.scrollTo(0, 900);
    });
    await new Promise(r => setTimeout(r, 600));
    await page.screenshot({ path: 'qa_screenshots/live_overworld_trail.png' });
    console.log('Overworld Trail screenshot saved to qa_screenshots/live_overworld_trail.png');

    // 3. Check Full Codédex Quest Player Screen
    await page.goto('http://localhost:5173/?screen=learning-session', { waitUntil: 'networkidle2', timeout: 15000 });
    await page.screenshot({ path: 'qa_screenshots/live_codedex_quest_player.png' });
    console.log('Quest Player screenshot saved to qa_screenshots/live_codedex_quest_player.png');

    await browser.close();
  } catch(e) {
    console.error('Error during verification:', e.message);
  } finally {
    try {
      fs.rmSync(tempDir, { recursive: true, force: true });
    } catch {}
  }
})();
