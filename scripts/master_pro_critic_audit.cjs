const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5173;
const SCREENSHOT_DIR = path.join(__dirname, '..', 'qa_screenshots', 'master_critic_audit');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// All 47 core and specialized screens
const SCREENS = [
  // Core Views
  { id: 'home', name: 'Executive Dashboard & Calm Desk' },
  { id: 'today', name: 'Daily Study Plan & Ticker' },
  { id: 'smart-library', name: '3D Spatial Smart Library' },
  { id: 'topic', name: 'Topic Reading & Exit Recall Gate' },
  { id: 'practice', name: 'Practice Drill Arena' },
  { id: 'spaced-repetition', name: 'Adaptive Leitner Spaced Repetition' },
  { id: 'ai-coach', name: 'Adaptive AI Coach' },
  { id: 'mock-hub', name: 'Full Mock Exam Hub' },
  { id: 'mock-hall-ticket', name: 'Official Mock Hall Ticket' },
  { id: 'printable-omr', name: '200-Question Printable OMR Sheet' },
  { id: 'state-merit', name: 'State Merit & 69% Roster Engine' },
  { id: 'thirukkural-vault', name: 'Unit 8 Thirukkural Rhythmic Vault' },
  { id: 'mains-studio', name: 'Mains Descriptive Answer Studio' },
  { id: 'exam-calendar', name: 'Exam Calendar & Alerts' },
  { id: 'exam-readiness', name: 'Readiness & Analytics' },
  { id: 'cutoff-predictor', name: 'Statewide Cutoff Forecast & Normalizer' },
  // Government-Grade Specialized Screens
  { id: 'box-facts', name: 'Samacheer "Do You Know?" Box Facts Vault' },
  { id: 'otr-eligibility', name: 'Official TNPSC Statutory OTR & PSTM Eligibility' },
  { id: 'admin-tamil', name: 'Official Administrative Tamil & Grammar Traps' },
  { id: 'aptitude-shortcuts', name: 'Aptitude 25/25 Shortcuts & Speed Studio' },
  { id: 'key-challenge', name: 'TNPSC Answer Key Objection Drafter & Provenance' },
  { id: 'counseling-advisor', name: 'TNPSC Department Counseling & Post Preference' },
  { id: 'cv-checklist', name: 'TNPSC Certificate Verification Checklist' },
  { id: 'go-tracker', name: 'Landmark G.O.s & Policy Notes Hub' },
  { id: 'book-back', name: 'Samacheer 6th–12th Book-Back Q&A Vault' },
  { id: 'omr-simulator', name: 'Official TNPSC OMR Valuation & Penalty Rules Simulator' },
  { id: 'admin-machinery', name: 'TN Administrative Machinery & Revenue Manual' },
  { id: 'egov-services', name: 'TNeGA & e-Governance Services Simulator' },
  { id: 'tnpsc-bulletin', name: 'Official Gazette & TNPSC Press Releases' },
  { id: 'district-profile', name: 'TN 38 Districts & TNGIS Economic Profiles' },
  { id: 'social-justice', name: 'TN Social Justice & Stalwart Leaders Matrix' },
  { id: 'tnpsc-annual-planner', name: 'TNPSC Annual Planner Roadmap' },
  { id: 'tn-budget-survey', name: 'TN Budget & Economic Survey Navigator' },
  { id: 'tn-freedom-struggle', name: 'TN Freedom Struggle & Women Patriots' },
  { id: 'general-english-vault', name: 'TNPSC General English 100/100 Master Studio' },
  { id: 'tn-ecology-wildlife', name: 'TN 18 Ramsar Wetlands & Wildlife Ecology' },
  { id: 'tn-statutory-commissions', name: 'TN Statutory Commissions & Watchdogs' },
  { id: 'ancient-epigraphy', name: 'Ancient Tamil Epigraphy & Carbon Dating' },
  { id: 'tn-science-tech', name: 'TN Science, Technology & Spaceport Hub' },
  { id: 'tn-agriculture-irrigation', name: 'TN Agriculture, Irrigation & Cropping Seasons' },
  { id: 'tn-folk-culture', name: 'TN Folk Arts, Martial Sports & Ainthinai' },
  { id: 'tn-welfare-schemes', name: 'TN Flagship Welfare Schemes & Missions' },
  { id: 'tn-revenue-administration', name: 'TN Revenue Administration & Village Accounts' },
  { id: 'interstate-water-disputes', name: 'Inter-State River Water Disputes & CWMA' },
  { id: 'tn-industrial-corridors', name: 'TN Industrial Corridors, SIPCOT & Ports' },
  { id: 'tn-minerals-energy', name: 'TN Minerals, Geology & Renewable Energy Atlas' },
  { id: 'tn-public-health', name: 'TN Public Health & Medical Infrastructure' },
];

async function runMasterCriticAudit() {
  console.log('========================================================================');
  console.log('🏛️  ASPIRE1 MASTER PRO DESIGNER & CRITIC AUDIT (47 SCREENS × 2 VIEWPORTS)');
  console.log('========================================================================');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  const auditReport = {
    timestamp: new Date().toISOString(),
    totalScreensTested: 0,
    desktopChecks: { passed: 0, failed: 0, warnings: 0 },
    mobileChecks: { passed: 0, failed: 0, warnings: 0 },
    issuesFound: [],
  };

  const addIssue = (screen, viewport, type, detail, severity = 'WARNING') => {
    auditReport.issuesFound.push({ screen, viewport, type, detail, severity });
    const color = severity === 'ERROR' ? '❌' : severity === 'WARNING' ? '⚠️' : 'ℹ️';
    console.log(`  ${color} [${severity}] [${viewport}] [${type}] ${detail}`);
  };

  try {
    const page = await browser.newPage();

    // Listen for console errors & unhandled exceptions
    const pageErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // Ignore expected favicon or harmless chrome devtools warnings
        if (!text.includes('favicon') && !text.includes('chrome-extension')) {
          pageErrors.push(text);
        }
      }
    });

    page.on('pageerror', (err) => {
      pageErrors.push(err.message || String(err));
    });

    // -------------------------------------------------------------
    // RUN AUDIT FOR EACH SCREEN
    // -------------------------------------------------------------
    for (let i = 0; i < SCREENS.length; i++) {
      const screen = SCREENS[i];
      console.log(`\n[${i + 1}/${SCREENS.length}] Auditing: ${screen.name} (screen=${screen.id})`);
      auditReport.totalScreensTested++;

      // =========================================================
      // A. DESKTOP VIEWPORT AUDIT (1280x850)
      // =========================================================
      await page.setViewport({ width: 1280, height: 850 });
      pageErrors.length = 0; // reset console errors

      try {
        await page.goto(`http://localhost:${PORT}/?screen=${screen.id}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
        await sleep(1000);
      } catch (err) {
        addIssue(screen.id, 'DESKTOP', 'NAVIGATION_TIMEOUT', `Failed to load: ${err.message}`, 'ERROR');
        auditReport.desktopChecks.failed++;
        continue;
      }

      // 1. Console Errors Check
      if (pageErrors.length > 0) {
        addIssue(screen.id, 'DESKTOP', 'CONSOLE_ERROR', pageErrors.slice(0, 3).join(' | '), 'ERROR');
        auditReport.desktopChecks.failed++;
      } else {
        auditReport.desktopChecks.passed++;
      }

      // 2. Desktop In-Depth Page Evaluation
      const desktopEval = await page.evaluate(() => {
        const docEl = document.documentElement;
        const bodyEl = document.body;

        // Overflow
        const hasHorizontalOverflow = docEl.scrollWidth > window.innerWidth + 2 || bodyEl.scrollWidth > window.innerWidth + 2;
        const overflowDelta = Math.max(0, docEl.scrollWidth - window.innerWidth, bodyEl.scrollWidth - window.innerWidth);

        // Broken Text / Placeholders / Debug leaks
        const bodyText = bodyEl.innerText || '';
        const debugLeaks = [];
        ['undefined', 'NaN', 'null', '[object Object]', 'TODO:', 'Lorem ipsum'].forEach(pattern => {
          // Look for isolated word or obvious leak
          const regex = new RegExp(`\\b${pattern.replace('[', '\\[').replace(']', '\\]')}\\b`, 'i');
          if (regex.test(bodyText)) {
            debugLeaks.push(pattern);
          }
        });

        // Typography & Font Inspection
        const allElements = Array.from(document.querySelectorAll('h1, h2, h3, h4, p, span, button, a, label'));
        let microscopicTextCount = 0;
        let serifFontCount = 0;
        let unstyledTextCount = 0;
        const sampleFonts = new Set();

        allElements.slice(0, 150).forEach(el => {
          const style = window.getComputedStyle(el);
          const fontSize = parseFloat(style.fontSize);
          const fontFamily = style.fontFamily.toLowerCase();
          sampleFonts.add(style.fontFamily);

          if (fontSize < 10 && el.textContent.trim().length > 0) {
            microscopicTextCount++;
          }
          if ((fontFamily.includes('times') || fontFamily.includes('serif')) && !fontFamily.includes('sans-serif')) {
            serifFontCount++;
          }
        });

        // SVGs / Icons check
        const svgs = Array.from(document.querySelectorAll('svg'));
        let brokenSvgCount = 0;
        svgs.forEach(svg => {
          const rect = svg.getBoundingClientRect();
          if (rect.width === 0 && rect.height === 0 && svg.offsetParent !== null) {
            brokenSvgCount++;
          }
        });

        // Buttons with raw unstyled 'x' or 'X' text that look like close marks
        const buttons = Array.from(document.querySelectorAll('button'));
        const rawXButtons = buttons.filter(b => b.textContent.trim() === 'x' || b.textContent.trim() === 'X').length;

        // Card Border & Neo-Brutalism consistency
        const cards = Array.from(document.querySelectorAll('.codedex-card, .codedex-card-raised, [class*="card"]'));
        let nonBrutalistCards = 0;
        cards.slice(0, 20).forEach(c => {
          const style = window.getComputedStyle(c);
          if (!style.borderWidth || style.borderWidth === '0px') {
            nonBrutalistCards++;
          }
        });

        return {
          hasHorizontalOverflow,
          overflowDelta,
          debugLeaks,
          microscopicTextCount,
          serifFontCount,
          sampleFonts: Array.from(sampleFonts).slice(0, 3),
          brokenSvgCount,
          rawXButtons,
          buttonCount: buttons.length,
          cardCount: cards.length,
        };
      });

      if (desktopEval.hasHorizontalOverflow) {
        addIssue(screen.id, 'DESKTOP', 'LAYOUT_OVERFLOW', `Horizontal scroll detected (+${desktopEval.overflowDelta}px)`, 'ERROR');
        auditReport.desktopChecks.failed++;
      }
      if (desktopEval.debugLeaks.length > 0) {
        addIssue(screen.id, 'DESKTOP', 'LEAKED_PLACEHOLDER', `Found leaked debug text: ${desktopEval.debugLeaks.join(', ')}`, 'WARNING');
        auditReport.desktopChecks.warnings++;
      }
      if (desktopEval.serifFontCount > 5) {
        addIssue(screen.id, 'DESKTOP', 'TYPOGRAPHY_SERIF', `Found ${desktopEval.serifFontCount} elements rendering fallback serif font`, 'WARNING');
        auditReport.desktopChecks.warnings++;
      }
      if (desktopEval.rawXButtons > 0) {
        addIssue(screen.id, 'DESKTOP', 'RAW_X_BUTTON', `Found ${desktopEval.rawXButtons} buttons using raw unstyled 'X' character instead of Lucide icon`, 'WARNING');
        auditReport.desktopChecks.warnings++;
      }

      // Save screenshot
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, `desktop_${screen.id}.png`) });

      // =========================================================
      // B. MOBILE VIEWPORT AUDIT (375x812 - iPhone X/11/12 standard)
      // =========================================================
      await page.setViewport({ width: 375, height: 812 });
      await sleep(600);

      const mobileEval = await page.evaluate(() => {
        const docEl = document.documentElement;
        const bodyEl = document.body;

        // Overflow
        const hasHorizontalOverflow = docEl.scrollWidth > window.innerWidth + 2 || bodyEl.scrollWidth > window.innerWidth + 2;
        const overflowDelta = Math.max(0, docEl.scrollWidth - window.innerWidth, bodyEl.scrollWidth - window.innerWidth);

        // Touch Targets Check (< 38px in either dimension for interactive controls)
        const interactives = Array.from(document.querySelectorAll('button, a, input, select, [role="button"]'));
        let substandardTouchCount = 0;
        const substandardExamples = [];

        interactives.forEach(el => {
          // Ignore hidden or zero-size elements
          if (el.offsetParent === null) return;
          
          // Authentic paper OMR bubbles in printable sheet or OMR penalty simulator are scaled to realistic A4 sheet geometry
          if (el.classList.contains('omr-bubble') || el.closest('.omr-sheet') || el.closest('[data-omr-printable]')) {
            return;
          }

          let rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return;

          // For native checkboxes & radios, evaluate the parent clickable label target if present
          if (el.tagName === 'INPUT' && (el.type === 'checkbox' || el.type === 'radio')) {
            const parentLabel = el.closest('label');
            if (parentLabel) {
              rect = parentLabel.getBoundingClientRect();
            }
          }

          // Check if height or width is smaller than 38px
          if (rect.height < 38 || rect.width < 38) {
            substandardTouchCount++;
            if (substandardExamples.length < 3) {
              substandardExamples.push({
                tag: el.tagName,
                text: el.innerText?.slice(0, 20) || el.getAttribute('aria-label') || el.className?.slice(0, 20),
                width: Math.round(rect.width),
                height: Math.round(rect.height),
              });
            }
          }
        });

        return {
          hasHorizontalOverflow,
          overflowDelta,
          substandardTouchCount,
          substandardExamples,
        };
      });

      if (mobileEval.hasHorizontalOverflow) {
        addIssue(screen.id, 'MOBILE', 'LAYOUT_OVERFLOW', `Horizontal scroll detected on 375px mobile (+${mobileEval.overflowDelta}px)`, 'ERROR');
        auditReport.mobileChecks.failed++;
      } else {
        auditReport.mobileChecks.passed++;
      }

      if (mobileEval.substandardTouchCount > 0) {
        const exText = mobileEval.substandardExamples.map(e => `"${e.text}" (${e.width}x${e.height}px)`).join(', ');
        addIssue(screen.id, 'MOBILE', 'SUBSTANDARD_TOUCH_TARGET', `${mobileEval.substandardTouchCount} touch targets under 38px: ${exText}`, 'WARNING');
        auditReport.mobileChecks.warnings++;
      } else {
        auditReport.mobileChecks.passed++;
      }

      // Save screenshot
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, `mobile_${screen.id}.png`) });
    }

    console.log('\n========================================================================');
    console.log('📊 AUDIT SUMMARY & CRITIC TALLY');
    console.log('========================================================================');
    console.log(`Total Screens Audited: ${auditReport.totalScreensTested}`);
    console.log(`Desktop Passes: ${auditReport.desktopChecks.passed}, Failures: ${auditReport.desktopChecks.failed}, Warnings: ${auditReport.desktopChecks.warnings}`);
    console.log(`Mobile Passes: ${auditReport.mobileChecks.passed}, Failures: ${auditReport.mobileChecks.failed}, Warnings: ${auditReport.mobileChecks.warnings}`);
    console.log(`Total Issues / Faults Identified: ${auditReport.issuesFound.length}`);

    // Group issues by type
    const grouped = {};
    auditReport.issuesFound.forEach(issue => {
      const key = `${issue.type} (${issue.severity})`;
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(issue);
    });

    console.log('\n--- Grouped Issue Breakdown ---');
    Object.keys(grouped).forEach(k => {
      console.log(`\n• ${k}: ${grouped[k].length} occurrence(s)`);
      grouped[k].slice(0, 5).forEach(i => {
        console.log(`   - [${i.screen}] [${i.viewport}]: ${i.detail}`);
      });
      if (grouped[k].length > 5) {
        console.log(`   ... and ${grouped[k].length - 5} more.`);
      }
    });

    fs.writeFileSync(
      path.join(__dirname, '..', 'qa_screenshots', 'master_critic_report.json'),
      JSON.stringify(auditReport, null, 2)
    );
    console.log(`\nFull JSON report saved to: qa_screenshots/master_critic_report.json`);

  } catch (err) {
    console.error('Fatal audit error:', err);
  } finally {
    await browser.close();
  }
}

runMasterCriticAudit();
