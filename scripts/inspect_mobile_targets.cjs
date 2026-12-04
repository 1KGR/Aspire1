const os = require('os');
const path = require('path');
const puppeteer = require('puppeteer-core');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function inspect() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 812 });

  // Test AI Coach
  await page.goto('http://localhost:5173/?screen=ai-coach', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1500));

  const aiCoachButtons = await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    return btns.map(b => {
      const rect = b.getBoundingClientRect();
      const style = window.getComputedStyle(b);
      return {
        text: b.innerText?.slice(0, 20) || b.getAttribute('aria-label') || '',
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        flexShrink: style.flexShrink,
        display: style.display,
        minWidth: style.minWidth,
        minHeight: style.minHeight,
        className: b.className,
      };
    }).filter(b => b.height < 40 || b.width < 40);
  });

  console.log('AI Coach Substandard Buttons on Mobile (375px):');
  console.dir(aiCoachButtons, { depth: null });

  // Test Home
  await page.goto('http://localhost:5173/?screen=home', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1500));

  const homeButtons = await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button, a, [role="button"]'));
    return btns.map(b => {
      const rect = b.getBoundingClientRect();
      const style = window.getComputedStyle(b);
      return {
        text: b.innerText?.slice(0, 20) || b.getAttribute('aria-label') || '',
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        className: b.className,
      };
    }).filter(b => (b.height < 38 || b.width < 38) && b.width > 0 && b.height > 0);
  });

  console.log('\nHome Substandard Buttons on Mobile (375px):');
  console.dir(homeButtons, { depth: null });

  await browser.close();
}

inspect();
