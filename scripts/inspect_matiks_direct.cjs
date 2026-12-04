const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUTPUT_DIR = path.join(__dirname, '..', 'artifacts_ui_qa');

async function run() {
  console.log('Visiting https://matiks.com/home?gameCategory=BLITZ via local Chrome...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    ],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  try {
    const res = await page.goto('https://matiks.com/home?gameCategory=BLITZ', {
      waitUntil: 'networkidle2',
      timeout: 30000,
    });
    console.log('Response status:', res ? res.status() : 'null');

    await new Promise((r) => setTimeout(r, 4000));

    const pageInfo = await page.evaluate(() => {
      return {
        title: document.title,
        url: window.location.href,
        bodyTextSnippet: document.body.innerText.slice(0, 1500),
        headings: Array.from(document.querySelectorAll('h1, h2, h3, h4, h5')).map(h => ({
          tag: h.tagName,
          text: h.innerText.trim(),
        })),
        buttons: Array.from(document.querySelectorAll('button, a')).map(b => b.innerText.trim()).filter(Boolean).slice(0, 30),
      };
    });

    console.log('Page Title:', pageInfo.title);
    console.log('Headings:', JSON.stringify(pageInfo.headings, null, 2));
    console.log('Buttons:', JSON.stringify(pageInfo.buttons, null, 2));
    console.log('Body snippet:\n', pageInfo.bodyTextSnippet);

    const screenshotPath = path.join(OUTPUT_DIR, 'matiks_blitz_real.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });
    console.log('Saved screenshot to', screenshotPath);

  } catch (e) {
    console.error('Error fetching matiks:', e.message);
  } finally {
    await browser.close();
  }
}

run();
