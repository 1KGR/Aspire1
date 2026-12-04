const puppeteer = require('puppeteer-core');

(async () => {
  try {
    const browser = await puppeteer.launch({
      executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto('https://www.codedex.io', { waitUntil: 'networkidle2', timeout: 30000 });

    const styles = await page.evaluate(() => {
      // Find cards, buttons, and badges
      const elements = Array.from(document.querySelectorAll('button, a, div[class*="card"], div[class*="box"]'));
      const sample = elements.slice(0, 15).map(el => {
        const cs = window.getComputedStyle(el);
        return {
          tag: el.tagName,
          text: el.innerText.trim().slice(0, 30),
          border: cs.border,
          borderRadius: cs.borderRadius,
          boxShadow: cs.boxShadow,
          backgroundColor: cs.backgroundColor,
          color: cs.color,
        };
      });
      return sample;
    });

    console.log('Codédex Elements Style Sample:\n', JSON.stringify(styles, null, 2));
    await browser.close();
  } catch(e) {
    console.error('Error:', e.message);
  }
})();
