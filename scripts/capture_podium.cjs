const puppeteer = require('puppeteer-core');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto('http://localhost:5173/?screen=group-play&qa=1', { waitUntil: 'networkidle0' });
  await page.click('[data-testid="create-room-card"]');
  await new Promise(r => setTimeout(r, 300));
  await page.click('[data-testid="create-and-enter-lobby-btn"]');
  await new Promise(r => setTimeout(r, 300));
  await page.click('[data-testid="start-group-duel-btn"]');
  await new Promise(r => setTimeout(r, 500));

  // Answer correctly twice to get 100+ points and lock 1st place!
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes('72'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 650));

  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find(b => b.textContent && b.textContent.includes('6 days'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 650));

  // Finish match to show Victory Podium
  await page.click('[data-testid="finish-match-btn"]');
  await new Promise(r => setTimeout(r, 500));

  await page.screenshot({ path: 'D:\\Projects\\Aspire1\\artifacts_ui_qa\\21_matiks_victory_podium.png' });
  console.log('Saved 21_matiks_victory_podium.png');

  await browser.close();
})();
