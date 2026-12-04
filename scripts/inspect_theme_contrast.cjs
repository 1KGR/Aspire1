const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const SCREENSHOT_DIR = path.join(__dirname, '..', 'qa_screenshots', 'theme_audit');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function inspectThemeContrast() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 850 });

  const testScreens = ['home', 'today', 'smart-library', 'topic', 'practice', 'exam-readiness', 'ai-coach'];

  for (const theme of ['dark', 'light']) {
    console.log(`\n======================================================`);
    console.log(`🎨 INSPECTING THEME: ${theme.toUpperCase()}`);
    console.log(`======================================================`);

    for (const s of testScreens) {
      await page.goto(`http://localhost:5173/?screen=${s}`, { waitUntil: 'domcontentloaded' });
      await page.evaluate((th) => {
        localStorage.setItem('aspire1_theme', th);
        document.documentElement.setAttribute('data-theme', th);
        document.body.setAttribute('data-theme', th);
      }, theme);
      await page.reload({ waitUntil: 'domcontentloaded' });
      await new Promise((r) => setTimeout(r, 800));

      const screenshotPath = path.join(SCREENSHOT_DIR, `${theme}_${s}.png`);
      await page.screenshot({ path: screenshotPath });

      // Inspect contrast, text-on-background legibility, hardcoded dark backgrounds
      const analysis = await page.evaluate((th) => {
        const textNodes = Array.from(document.querySelectorAll('h1, h2, h3, h4, p, span, button, a, label'));
        let lowContrastCount = 0;
        let whiteOnWhiteCount = 0;
        let darkOnDarkCount = 0;
        const contrastIssues = [];

        // Helper to parse rgb/rgba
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

        // Relative luminance
        function getLuminance(r, g, b) {
          const a = [r, g, b].map((v) => {
            v /= 255;
            return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
          });
          return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
        }

        textNodes.slice(0, 100).forEach((el) => {
          if (el.offsetParent === null || !el.textContent.trim()) return;
          const style = window.getComputedStyle(el);
          const textColor = parseRgb(style.color);
          if (!textColor) return;

          // Find background
          let bgEl = el;
          let bgColor = null;
          while (bgEl && bgEl !== document.documentElement) {
            const bgStyle = window.getComputedStyle(bgEl);
            const parsed = parseRgb(bgStyle.backgroundColor);
            if (parsed && parsed.a > 0.4) {
              bgColor = parsed;
              break;
            }
            bgEl = bgEl.parentElement;
          }

          if (!bgColor) {
            bgColor = th === 'dark' ? { r: 11, g: 11, b: 13, a: 1 } : { r: 248, g: 249, b: 250, a: 1 };
          }

          const l1 = getLuminance(textColor.r, textColor.g, textColor.b);
          const l2 = getLuminance(bgColor.r, bgColor.g, bgColor.b);
          const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

          // WCAG AA requires at least 4.5:1 for normal text, 3:1 for large text
          if (ratio < 2.5 && el.textContent.trim().length > 3) {
            lowContrastCount++;
            if (contrastIssues.length < 3) {
              contrastIssues.push({
                text: el.textContent.trim().slice(0, 30),
                ratio: ratio.toFixed(2),
                fg: style.color,
                bg: `rgb(${bgColor.r},${bgColor.g},${bgColor.b})`,
              });
            }
          }
        });

        // Check cards with hardcoded dark backgrounds in light theme
        let hardcodedDarkInLight = 0;
        if (th === 'light') {
          const allElements = Array.from(document.querySelectorAll('*'));
          allElements.forEach((el) => {
            const s = window.getComputedStyle(el);
            const bg = parseRgb(s.backgroundColor);
            // If background is very dark in light mode
            if (bg && bg.a >= 0.8 && bg.r < 30 && bg.g < 35 && bg.b < 50) {
              // But not deliberate dark buttons or specific chips
              if (!el.closest('.codedex-btn') && !el.closest('pre') && !el.closest('code') && !el.closest('.brand-badge')) {
                hardcodedDarkInLight++;
              }
            }
          });
        }

        return {
          lowContrastCount,
          contrastIssues,
          hardcodedDarkInLight,
        };
      }, theme);

      console.log(`  [${s}] Low Contrast Text: ${analysis.lowContrastCount}`);
      if (analysis.contrastIssues.length > 0) {
        console.log(`     ⚠️ Examples:`, analysis.contrastIssues.map((c) => `"${c.text}" (ratio: ${c.ratio}, fg: ${c.fg}, bg: ${c.bg})`).join(' | '));
      }
      if (theme === 'light' && analysis.hardcodedDarkInLight > 0) {
        console.log(`     ⚠️ Hardcoded Dark Surfaces in Light Mode: ${analysis.hardcodedDarkInLight}`);
      }
    }
  }

  await browser.close();
  console.log(`\nAudit complete! Screenshots in: ${SCREENSHOT_DIR}`);
}

inspectThemeContrast().catch(console.error);
