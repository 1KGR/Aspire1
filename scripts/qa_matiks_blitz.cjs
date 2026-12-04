const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  // 1. Visit Matiks Blitz Arena directly
  await page.goto('http://localhost:5173/?screen=blitz-arena&qa=1', { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 600));

  // Screenshot 1: Hero view
  await page.screenshot({ path: 'D:\\Projects\\Aspire1\\artifacts_ui_qa\\07_matiks_blitz_arena_hero.png' });
  console.log('Saved 07_matiks_blitz_arena_hero.png');

  // 2. Scroll main content column down to view Thinking is a Sport & Streaks
  await page.evaluate(() => {
    const mainCols = Array.from(document.querySelectorAll('div')).filter(
      d => d.style && d.style.overflowY === 'auto'
    );
    if (mainCols.length > 0) {
      mainCols[0].scrollTop = 580;
    } else {
      window.scrollBy(0, 580);
    }
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: 'D:\\Projects\\Aspire1\\artifacts_ui_qa\\08_matiks_blitz_modes_streaks.png' });
  console.log('Saved 08_matiks_blitz_modes_streaks.png');

  // 3. Scroll down further to view Game Modes & Total Duels Odometer Ticker
  await page.evaluate(() => {
    const mainCols = Array.from(document.querySelectorAll('div')).filter(
      d => d.style && d.style.overflowY === 'auto'
    );
    if (mainCols.length > 0) {
      mainCols[0].scrollTop = 1250;
    } else {
      window.scrollBy(0, 1250);
    }
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: 'D:\\Projects\\Aspire1\\artifacts_ui_qa\\09_matiks_blitz_odometer.png' });
  console.log('Saved 09_matiks_blitz_odometer.png');

  // 4. Scroll back to top and click Play on Browser to test the live in-browser duel runner
  await page.evaluate(() => {
    const mainCols = Array.from(document.querySelectorAll('div')).filter(
      d => d.style && d.style.overflowY === 'auto'
    );
    if (mainCols.length > 0) {
      mainCols[0].scrollTop = 0;
    }
  });
  await new Promise(r => setTimeout(r, 400));
  
  const playBtns = await page.$$('.matiks-pill-btn');
  if (playBtns.length > 0) {
    await playBtns[0].click();
    await new Promise(r => setTimeout(r, 600));

    // Click answer option '72' (correct)
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const btn72 = buttons.find(b => b.textContent && b.textContent.includes('72'));
      if (btn72) btn72.click();
    });

    await new Promise(r => setTimeout(r, 200));
    await page.screenshot({ path: 'D:\\Projects\\Aspire1\\artifacts_ui_qa\\11_matiks_correct_answer_feedback.png' });
    console.log('Saved 11_matiks_correct_answer_feedback.png');
  }

  await browser.close();
  console.log('QA captures finished successfully!');
})();
