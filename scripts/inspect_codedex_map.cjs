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
    console.log('Navigating to https://www.codedex.io/python ...');
    await page.goto('https://www.codedex.io/python', { waitUntil: 'networkidle2', timeout: 30000 });

    const courseData = await page.evaluate(() => {
      const title = document.title;
      const elements = Array.from(document.querySelectorAll('h1, h2, h3, h4, [class*="quest"], [class*="badge"], [class*="card"]'));
      const textList = elements.map(el => (el.innerText || '').trim()).filter(Boolean);
      return { title, sampleTexts: textList.slice(0, 20) };
    });

    console.log('Course Data:', JSON.stringify(courseData, null, 2));

    await page.screenshot({ path: 'qa_screenshots/codedex_course_map.png' });
    console.log('Screenshot saved to qa_screenshots/codedex_course_map.png');

    await browser.close();
  } catch(e) {
    console.error('Error:', e.message);
  }
})();
