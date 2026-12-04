const puppeteer = require('puppeteer-core');
const os = require('os');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 850 });
  await page.goto('http://localhost:5173/?screen=smart-library', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => {
    localStorage.setItem('aspire1_theme', 'light');
    document.documentElement.setAttribute('data-theme', 'light');
    document.body.setAttribute('data-theme', 'light');
  });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await new Promise((r) => setTimeout(r, 800));

  const darkEls = await page.evaluate(() => {
    function parseRgb(colorStr) {
      const match = colorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (!match) return null;
      return {
        r: parseInt(match[1]),
        g: parseInt(match[2]),
        b: parseInt(match[3]),
        a: match[4] !== undefined ? parseFloat(match[4]) : 1,
      };
    }
    const res = [];
    document.querySelectorAll('*').forEach((el) => {
      if (el.closest('.codedex-btn') || el.closest('pre') || el.closest('code')) return;
      const s = window.getComputedStyle(el);
      const bg = parseRgb(s.backgroundColor);
      if (bg && bg.a >= 0.8 && bg.r < 30 && bg.g < 35 && bg.b < 50) {
        res.push({
          tag: el.tagName,
          className: el.className.toString().slice(0, 120),
          bg: s.backgroundColor,
          inlineStyle: el.getAttribute('style') || '',
          text: el.innerText ? el.innerText.slice(0, 40).replace(/\n/g, ' ') : '',
        });
      }
    });
    return res;
  });

  console.log(`Found ${darkEls.length} dark surfaces in light home:`);
  darkEls.slice(0, 10).forEach((d, i) => {
    console.log(`[${i + 1}] <${d.tag}> class: "${d.className}" | style: "${d.inlineStyle}"`);
  });

  await browser.close();
})();
