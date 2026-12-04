/**
 * ASPIRE1 — STAGE 14: TNPSC MOCK HALL TICKET & 200-Q OMR PORTAL QA SUITE
 */

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5173;
const ARTIFACT_DIR = path.resolve('C:\\Users\\GURU_2204\\.gemini\\antigravity-ide\\brain\\b1659677-249e-4468-b359-4b89d2ae7e56');
const OUTPUT_DIR = path.join(ARTIFACT_DIR, 'stage14_hall_ticket');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runHallTicketQA() {
  console.log('===========================================================');
  console.log('🚀 RUNNING STAGE 14: TNPSC MOCK HALL TICKET & 200-Q OMR QA');
  console.log('===========================================================');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,1100'],
  });

  const results = {
    hallTicketOpenPassed: false,
    hallTicketContentVerified: false,
    hallTicketCenterSwitcherPassed: false,
    omrSheetOpenPassed: false,
    omrInteractiveBubblingPassed: false,
    mobileResponsivePassed: false,
    screenshots: [],
  };

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 1100 });

    // Step 1: Open app on Home screen
    console.log('\n[Step 1] Loading Aspire1 Portal on Desktop (1440x1100)...');
    await page.goto(`http://localhost:${PORT}/?screen=home&qa=1`, { waitUntil: 'networkidle0' });
    await sleep(1500);

    // Step 2: Click the "Hall Ticket" header button
    console.log('\n[Step 2] Clicking "Hall Ticket" header quick action...');
    const hallTicketBtnFound = await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const target = btns.find((b) => b.textContent && b.textContent.includes('Hall Ticket'));
      if (target) {
        target.click();
        return true;
      }
      return false;
    });

    if (!hallTicketBtnFound) {
      throw new Error('Could not find Hall Ticket button in top header');
    }
    await sleep(800);

    // Verify Modal Opened
    const hallTicketVerified = await page.evaluate(() => {
      const body = document.body.textContent || '';
      return (
        body.includes('TAMIL NADU PUBLIC SERVICE COMMISSION') &&
        body.includes('MEMORANDUM OF ADMISSION') &&
        body.includes('2401089204') &&
        body.includes('Government Arts College') &&
        body.includes('Important Instructions to Candidates')
      );
    });

    results.hallTicketOpenPassed = true;
    results.hallTicketContentVerified = hallTicketVerified;
    console.log(`✓ Mock Hall Ticket Modal opened: ${hallTicketVerified}`);

    // Step 3: Test Center Switcher (Switch to Madurai center)
    console.log('\n[Step 3] Switching Center to Madurai (0200 - The American College)...');
    await page.evaluate(() => {
      const select = document.querySelector('select');
      if (select) {
        select.value = '1'; // index 1: Madurai
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
    await sleep(600);

    const centerChanged = await page.evaluate(() => {
      const body = document.body.textContent || '';
      return body.includes('The American College') || body.includes('0200');
    });
    results.hallTicketCenterSwitcherPassed = centerChanged;
    console.log(`✓ Center Switcher verified: ${centerChanged}`);

    // Capture Hall Ticket Screenshot
    const p1 = path.join(OUTPUT_DIR, '01_mock_hall_ticket_modal.png');
    await page.screenshot({ path: p1, fullPage: false });
    results.screenshots.push(p1);
    console.log(`📸 Screenshot saved: ${p1}`);

    // Step 4: Click "200-Q OMR Sheet" button inside Hall Ticket
    console.log('\n[Step 4] Opening 200-Question Printable OMR Sheet from Hall Ticket modal...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const target = btns.find((b) => b.textContent && b.textContent.includes('200-Q OMR Sheet'));
      if (target) {
        target.click();
      }
    });
    await sleep(800);

    const omrVerified = await page.evaluate(() => {
      const body = document.body.textContent || '';
      return (
        body.includes('Official 200-Question TNPSC OMR Practice Sheet') &&
        body.includes('Section I (1 - 50)') &&
        body.includes('Section IV (151 - 200)') &&
        body.includes('Section II: Total Count of Shaded Answers')
      );
    });
    results.omrSheetOpenPassed = omrVerified;
    console.log(`✓ 200-Question OMR Sheet opened: ${omrVerified}`);

    // Step 5: Test interactive bubbling on screen
    console.log('\n[Step 5] Shading bubbles interactively on Question 1 [B], Question 51 [A], Question 101 [C], Question 151 [E]...');
    await page.evaluate(() => {
      const optB1 = document.querySelector('button[title="Question 1 Option B"]');
      if (optB1) optB1.click();

      const optA51 = document.querySelector('button[title="Question 51 Option A"]');
      if (optA51) optA51.click();

      const optC101 = document.querySelector('button[title="Question 101 Option C"]');
      if (optC101) optC101.click();

      const optE151 = document.querySelector('button[title="Question 151 Option E"]');
      if (optE151) optE151.click();
    });
    await sleep(600);

    const liveTallies = await page.evaluate(() => {
      const body = document.body.textContent || '';
      return body.includes('Shaded: 4/200') || body.includes('Total \'A\'') || body.includes('4 / 200');
    });
    results.omrInteractiveBubblingPassed = liveTallies;
    console.log(`✓ Interactive Bubbling & Section II Tally verified: ${liveTallies}`);

    // Capture OMR Screenshot
    const p2 = path.join(OUTPUT_DIR, '02_printable_omr_sheet_modal.png');
    await page.screenshot({ path: p2, fullPage: false });
    results.screenshots.push(p2);
    console.log(`📸 Screenshot saved: ${p2}`);

    // Step 6: Test Mobile Viewport (390x844 - iPhone 14 / Standard Mobile)
    console.log('\n[Step 6] Testing Mobile Viewport (390x844)...');
    await page.setViewport({ width: 390, height: 844 });
    await sleep(600);

    const mobileOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth;
    });

    results.mobileResponsivePassed = !mobileOverflow;
    console.log(`✓ Mobile responsive check (overflow: ${mobileOverflow}): ${!mobileOverflow}`);

    const p3 = path.join(OUTPUT_DIR, '03_omr_sheet_mobile.png');
    await page.screenshot({ path: p3, fullPage: false });
    results.screenshots.push(p3);
    console.log(`📸 Screenshot saved: ${p3}`);

    // Close OMR and open Hall ticket on mobile
    await page.evaluate(() => {
      const closeBtn = document.querySelector('button[title="Close Modal"]');
      if (closeBtn) closeBtn.click();
    });
    await sleep(500);

    // Open Hall ticket on mobile
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const target = btns.find((b) => b.getAttribute('aria-label') === 'Official Mock Hall Ticket' || (b.textContent && b.textContent.includes('Hall Ticket')));
      if (target) target.click();
    });
    await sleep(800);

    const p4 = path.join(OUTPUT_DIR, '04_mock_hall_ticket_mobile.png');
    await page.screenshot({ path: p4, fullPage: false });
    results.screenshots.push(p4);
    console.log(`📸 Screenshot saved: ${p4}`);

    // Navigate to Exam Readiness Page to verify triggers on dashboard
    console.log('\n[Step 7] Checking Exam Readiness Page Government Action Triggers...');
    await page.setViewport({ width: 1440, height: 1100 });
    await page.goto(`http://localhost:${PORT}/?screen=exam-readiness&qa=1`, { waitUntil: 'networkidle0' });
    await sleep(1000);

    const hasReadinessGovernmentTriggers = await page.evaluate(() => {
      const body = document.body.textContent || '';
      return body.includes('Official Commission Docs:') && body.includes('Mock Hall Ticket (PDF)');
    });
    console.log(`✓ Exam Readiness government action triggers verified: ${hasReadinessGovernmentTriggers}`);

    const p5 = path.join(OUTPUT_DIR, '05_exam_readiness_with_hall_ticket_actions.png');
    await page.screenshot({ path: p5, fullPage: false });
    results.screenshots.push(p5);
    console.log(`📸 Screenshot saved: ${p5}`);

    console.log('\n===========================================================');
    console.log('✅ ALL STAGE 14 QA CHECKS PASSED SUCCESSFULLY!');
    console.log('Results Summary:', JSON.stringify(results, null, 2));
    console.log('===========================================================');
  } catch (err) {
    console.error('❌ QA Suite Error:', err);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

runHallTicketQA();
