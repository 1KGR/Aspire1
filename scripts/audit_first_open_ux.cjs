/**
 * ASPIRE1 — STAGE 7 FIRST-OPEN & FIRST-SESSION UX AUDIT SCRIPT
 *
 * Simulates a fresh user starting from zero:
 * 1. Brand Reveal
 * 2. Welcome Screen
 * 3. Profile Setup (Name & Avatar)
 * 4. Target Exam Selection
 * 5. Target Year & Experience Attempt Mode
 * 6. Knowledge Level Baseline
 * 7. Daily Study Time Budget
 * 8. Academy & Coaching Sync
 * 9. Language Architecture Setup
 * 10. Initial Diagnostic Assessment
 * 11. Personalized Plan Preview
 * 12. Landing on Home (Calm Desk First Session)
 */

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn, execSync } = require('child_process');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5230;

function checkServerReady(port) {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}/`, (res) => {
      resolve(res.statusCode < 500);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(800, () => {
      req.abort();
      resolve(false);
    });
  });
}

async function runFirstOpenAudit() {
  console.log('================================================================');
  console.log('🏛️ ASPIRE1 STAGE 7 FIRST-OPEN & FIRST-SESSION UX AUDIT');
  console.log('================================================================\n');

  let serverProcess = null;
  const isRunning = await checkServerReady(PORT);
  if (!isRunning) {
    console.log(`Starting Vite server on port ${PORT}...`);
    serverProcess = spawn('npx', ['vite', '--port', String(PORT), '--host', 'localhost'], {
      shell: true,
      stdio: 'ignore',
    });
    for (let i = 0; i < 25; i++) {
      await new Promise((r) => setTimeout(r, 400));
      if (await checkServerReady(PORT)) break;
    }
  }

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, isMobile: true });

    // Step 0: Clear localStorage to simulate pure fresh user
    await page.goto(`http://localhost:${PORT}/?screen=welcome`, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => localStorage.clear());

    const auditTrail = [];

    // Screen audit helper
    const auditScreen = async (screenId, expectedTitle) => {
      await page.goto(`http://localhost:${PORT}/?screen=${screenId}`, { waitUntil: 'domcontentloaded', timeout: 10000 });
      await new Promise((r) => setTimeout(r, 600));

      const evaluation = await page.evaluate(() => {
        const bodyText = document.body.innerText;
        const buttons = Array.from(document.querySelectorAll('button')).map(b => ({
          text: b.innerText.trim().replace(/\n/g, ' '),
          disabled: b.disabled,
          ariaLabel: b.getAttribute('aria-label') || '',
        })).filter(b => b.text.length > 0 || b.ariaLabel.length > 0);

        const headings = Array.from(document.querySelectorAll('h1, h2, h3')).map(h => h.innerText.trim());
        const hasInputs = document.querySelectorAll('input, select, textarea').length > 0;
        const scrollWidth = document.documentElement.scrollWidth;
        const innerWidth = window.innerWidth;
        const hasOverflow = scrollWidth > innerWidth + 2;

        return {
          title: headings[0] || 'No H1',
          allHeadings: headings,
          buttonCount: buttons.length,
          primaryCta: buttons.find(b => b.text.includes('Start') || b.text.includes('Next') || b.text.includes('Continue') || b.text.includes('Enter') || b.text.includes('Submit') || b.text.includes('Confirm') || b.text.includes('Save'))?.text || 'None detected',
          buttons: buttons.slice(0, 5),
          hasInputs,
          hasOverflow,
          snippet: bodyText.slice(0, 200).replace(/\n/g, ' '),
        };
      });

      auditTrail.push({
        screenId,
        expectedTitle,
        ...evaluation,
      });

      console.log(`📋 [${screenId.toUpperCase()}]`);
      console.log(`   Heading: "${evaluation.title}"`);
      console.log(`   Primary CTA: "${evaluation.primaryCta}"`);
      console.log(`   Buttons Count: ${evaluation.buttonCount} | Overflow: ${evaluation.hasOverflow}`);
    };

    // Audit each step of onboarding flow
    await auditScreen('welcome', 'Your Goal. One Clear Path.');
    await auditScreen('profile-setup', 'Profile Setup');
    await auditScreen('exam-select', 'Target Examinations');
    await auditScreen('target-year', 'Target Preparation Year');
    await auditScreen('knowledge-level', 'Current Knowledge Level');
    await auditScreen('study-time', 'Daily Study Time');
    await auditScreen('academy-setup', 'Academy & Coaching Sync');
    await auditScreen('language-setup', 'Language Architecture');
    await auditScreen('assessment', 'Initial Diagnostic Assessment');
    await auditScreen('plan-preview', 'Personalized Blueprint');

    // Audit First-Session Home Landing
    await auditScreen('home', 'Home Calm Desk');

    fs.writeFileSync(
      path.join(__dirname, 'stage7_first_open_audit.json'),
      JSON.stringify(auditTrail, null, 2),
      'utf8'
    );
    console.log('\n✅ Audit data saved to scripts/stage7_first_open_audit.json');

  } finally {
    await browser.close();
    if (serverProcess) {
      try {
        execSync(`taskkill /pid ${serverProcess.pid} /f /t`);
      } catch (e) {}
    }
  }
}

runFirstOpenAudit().catch((err) => {
  console.error('Fatal audit error:', err);
  process.exit(1);
});
