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
    console.log('Navigating to https://www.codedex.io ...');
    await page.goto('https://www.codedex.io', { waitUntil: 'networkidle2', timeout: 30000 });

    const info = await page.evaluate(() => {
      const title = document.title;
      const navLinks = Array.from(document.querySelectorAll('nav a, header a')).map(a => a.innerText.trim()).filter(Boolean);
      const buttons = Array.from(document.querySelectorAll('button')).map(b => b.innerText.trim()).filter(Boolean);
      const h1s = Array.from(document.querySelectorAll('h1, h2')).map(h => h.innerText.trim()).filter(Boolean);
      
      // Get font families and primary colors
      const bodyStyle = window.getComputedStyle(document.body);
      return {
        title,
        fontFamily: bodyStyle.fontFamily,
        backgroundColor: bodyStyle.backgroundColor,
        navLinks: navLinks.slice(0, 10),
        headings: h1s.slice(0, 10),
      };
    });

    console.log('Codédex Live Page Info:', JSON.stringify(info, null, 2));

    await page.screenshot({ path: 'qa_screenshots/codedex_landing.png' });
    console.log('Screenshot saved to qa_screenshots/codedex_landing.png');

    await browser.close();
  } catch(e) {
    console.error('Error fetching codedex:', e.message);
  }
})();
