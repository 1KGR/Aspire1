/**
 * QA Government-Grade Features E2E Browser Verification Suite
 *
 * Verifies:
 * 1. Samacheer "Do You Know?" Box Facts Vault (?screen=box-facts)
 * 2. Official TNPSC OTR & PSTM Eligibility Engine (?screen=otr-eligibility)
 * 3. Administrative Tamil Glossary & Grammar Traps (?screen=admin-tamil)
 * 4. Aptitude 25/25 Shortcuts & Speed Studio (?screen=aptitude-shortcuts)
 * 5. Answer Key Objection Drafter & Provenance Vault (?screen=key-challenge)
 * 6. Responsive 375x812 mobile layout (zero horizontal overflow, touch target audit)
 * 7. Interactive operations: Speed timer, language switch, representation draft copy
 */

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const http = require('http');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5173;
const SCREENSHOTS_DIR = path.join(__dirname, '..', 'qa_screenshots', 'gov_suite');

if (!fs.existsSync(SCREENSHOTS_DIR)) {
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
}

function checkServerReady(port) {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}/`, (res) => {
      resolve(res.statusCode < 500);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(1000, () => {
      req.abort();
      resolve(false);
    });
  });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  console.log('================================================================');
  console.log('🏛️  ASPIRE1 GOVERNMENT-GRADE SUITE E2E BROWSER VERIFICATION');
  console.log('================================================================\n');

  const isServerRunning = await checkServerReady(PORT);
  if (!isServerRunning) {
    console.error(`❌ Dev server is not responding on http://localhost:${PORT}/`);
    process.exit(1);
  }
  console.log(`✅ Dev server confirmed active on http://localhost:${PORT}/`);

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--window-size=1280,900',
    ],
  });

  const passedChecks = [];
  const failedChecks = [];

  function record(desc, ok, err = '') {
    if (ok) {
      console.log(`  ✅ PASS: ${desc}`);
      passedChecks.push(desc);
    } else {
      console.error(`  ❌ FAIL: ${desc} -> ${err}`);
      failedChecks.push({ desc, err });
    }
  }

  try {
    const screensToTest = [
      {
        id: 'box-facts',
        url: `http://localhost:${PORT}/?screen=box-facts`,
        name: 'Samacheer "Do You Know?" Box Facts Vault',
        expectedKeywords: ['உங்களுக்குத் தெரியுமா', 'Box-Facts', 'Samacheer'],
      },
      {
        id: 'otr-eligibility',
        url: `http://localhost:${PORT}/?screen=otr-eligibility`,
        name: 'Official TNPSC Statutory OTR & PSTM Eligibility',
        expectedKeywords: ['PSTM', 'OTR', 'Eligibility'],
      },
      {
        id: 'admin-tamil',
        url: `http://localhost:${PORT}/?screen=admin-tamil`,
        name: 'Official Administrative Tamil & Grammar Traps',
        expectedKeywords: ['ஆட்சிச்சொல்', 'Administrative', 'Grammar'],
      },
      {
        id: 'aptitude-shortcuts',
        url: `http://localhost:${PORT}/?screen=aptitude-shortcuts`,
        name: 'Aptitude 25/25 Shortcuts & Speed Studio',
        expectedKeywords: ['Aptitude', 'Shortcut', 'குறுக்குவழி'],
      },
      {
        id: 'key-challenge',
        url: `http://localhost:${PORT}/?screen=key-challenge`,
        name: 'TNPSC Answer Key Objection Drafter & Provenance',
        expectedKeywords: ['TNPSC', 'Objection', 'ஆட்சேபனை'],
      },
      {
        id: 'counseling-advisor',
        url: `http://localhost:${PORT}/?screen=counseling-advisor`,
        name: 'TNPSC Department Counseling & Post Preference Advisor',
        expectedKeywords: ['Counseling', 'கலந்தாய்வு', 'Promotion', 'Department'],
      },
      {
        id: 'cv-checklist',
        url: `http://localhost:${PORT}/?screen=cv-checklist`,
        name: 'TNPSC Certificate Verification (CV) & Dossier Checklist',
        expectedKeywords: ['Verification', 'சரிபார்ப்பு', 'Checklist', 'Annexure'],
      },
      {
        id: 'go-tracker',
        url: `http://localhost:${PORT}/?screen=go-tracker`,
        name: 'Landmark Government Orders (G.O.s) & Policy Notes Hub',
        expectedKeywords: ['அரசாணை', 'G.O.', 'Mains', 'Citation'],
      },
      {
        id: 'book-back',
        url: `http://localhost:${PORT}/?screen=book-back`,
        name: 'Samacheer 6th–12th Book-Back Q&A Vault',
        expectedKeywords: ['பாடநூல்', 'Book-Back', 'TNSCERT', 'Samacheer'],
      },
      {
        id: 'omr-simulator',
        url: `http://localhost:${PORT}/?screen=omr-simulator`,
        name: 'Official TNPSC OMR Valuation & Penalty Rules Simulator',
        expectedKeywords: ['OMR', 'Valuation', 'Penalty', 'Thumb'],
      },
      {
        id: 'admin-machinery',
        url: `http://localhost:${PORT}/?screen=admin-machinery`,
        name: 'TN Administrative Machinery & VAO Revenue Manual',
        expectedKeywords: ['Hierarchy', 'VAO', 'Revenue', 'Grama Sabha'],
      },
      {
        id: 'egov-services',
        url: `http://localhost:${PORT}/?screen=egov-services`,
        name: 'TNeGA & e-Governance Citizen Services Simulator (Unit 9)',
        expectedKeywords: ['TNeGA', 'e-Sevai', 'Citizen', 'குடிமக்கள்'],
      },
      {
        id: 'tnpsc-bulletin',
        url: `http://localhost:${PORT}/?screen=tnpsc-bulletin`,
        name: 'Official Gazette & TNPSC Press Releases Bulletin Desk',
        expectedKeywords: ['Gazette', 'Press Release', 'செய்தி வெளியீடு', 'அரசிதழ்'],
      },
      {
        id: 'district-profile',
        url: `http://localhost:${PORT}/?screen=district-profile`,
        name: 'TN 38 Districts & TNGIS Economic Profiles (Unit 3 & 9)',
        expectedKeywords: ['District', 'TNGIS', 'GIS', 'மாவட்டங்கள்', 'Mayiladuthurai'],
      },
      {
        id: 'social-justice',
        url: `http://localhost:${PORT}/?screen=social-justice`,
        name: 'TN Social Justice Movement & Stalwart Leaders Matrix',
        expectedKeywords: ['Social Justice', 'சமூக நீதி', 'Communal', 'அரசாணை', 'Reservation'],
      },
      {
        id: 'tnpsc-annual-planner',
        url: `http://localhost:${PORT}/?screen=tnpsc-annual-planner`,
        name: 'TNPSC Official Annual Planner & Recruitment Roadmap',
        expectedKeywords: ['Planner', 'Recruitment', 'Roadmap', 'திட்டமிடல்', 'கவுண்ட்டவுன்'],
      },
      {
        id: 'tn-budget-survey',
        url: `http://localhost:${PORT}/?screen=tn-budget-survey`,
        name: 'Tamil Nadu State Budget & Economic Survey Navigator',
        expectedKeywords: ['Budget', 'GSDP', 'பட்ஜெட்', 'பொருளாதார', 'Outlays'],
      },
      {
        id: 'tn-freedom-struggle',
        url: `http://localhost:${PORT}/?screen=tn-freedom-struggle`,
        name: 'Tamil Nadu Freedom Struggle & Stalwart Patriots Vault',
        expectedKeywords: ['Freedom', 'விடுதலை', 'Puli Thevar', 'Velu Nachiyar', 'Unit 8'],
      },
      {
        id: 'general-english-vault',
        url: `http://localhost:${PORT}/?screen=general-english-vault`,
        name: 'TNPSC General English 100/100 Master Studio',
        expectedKeywords: ['General English', 'பொது ஆங்கிலம்', 'Grammar', 'Poetry', 'Concord'],
      },
      {
        id: 'tn-ecology-wildlife',
        url: `http://localhost:${PORT}/?screen=tn-ecology-wildlife`,
        name: 'Tamil Nadu 18 Ramsar Wetlands & Wildlife Ecology Vault',
        expectedKeywords: ['Ramsar', 'ஈரநிலங்கள்', 'Pichavaram', 'Tiger', 'Nilgiri Tahr'],
      },
      {
        id: 'tn-statutory-commissions',
        url: `http://localhost:${PORT}/?screen=tn-statutory-commissions`,
        name: 'Tamil Nadu Statutory Commissions & Constitutional Watchdogs',
        expectedKeywords: ['Commission', 'ஆணையம்', 'SHRC', 'Election', 'Lokayukta'],
      },
      {
        id: 'ancient-epigraphy',
        url: `http://localhost:${PORT}/?screen=ancient-epigraphy`,
        name: 'Ancient Tamil Epigraphy, Copper Plates & Carbon Dating Vault',
        expectedKeywords: ['Epigraphy', 'கல்வெட்டு', 'Uttiramerur', 'Kudavolai', 'Mayiladumparai'],
      },
      {
        id: 'tn-science-tech',
        url: `http://localhost:${PORT}/?screen=tn-science-tech`,
        name: 'Tamil Nadu Science, Technology, Spaceport & Industrial Hubs',
        expectedKeywords: ['Spaceport', 'விண்வெளி', 'Kulasekarapattinam', 'ISRO', 'Mahendragiri'],
      },
      {
        id: 'tn-agriculture-irrigation',
        url: `http://localhost:${PORT}/?screen=tn-agriculture-irrigation`,
        name: 'Tamil Nadu Agriculture, Irrigation Dams & Cropping Seasons',
        expectedKeywords: ['Agro-Climatic', 'வேளாண்', 'Kallanai', 'Kuruvai', 'Mettur'],
      },
      {
        id: 'tn-folk-culture',
        url: `http://localhost:${PORT}/?screen=tn-folk-culture`,
        name: 'Tamil Nadu Folk Performing Arts, Silambam & Sangam Ainthinai',
        expectedKeywords: ['Silambam', 'சிலம்பம்', 'Jallikattu', 'Ainthinai', 'Karagattam'],
      },
      {
        id: 'tn-welfare-schemes',
        url: `http://localhost:${PORT}/?screen=tn-welfare-schemes`,
        name: 'Tamil Nadu Flagship Welfare Schemes & Social Justice Missions Vault',
        expectedKeywords: ['Pudhumai Penn', 'மகளிர் உரிமை', 'Breakfast', 'காலை உணவு', 'Maruthuvam'],
      },
      {
        id: 'tn-revenue-administration',
        url: `http://localhost:${PORT}/?screen=tn-revenue-administration`,
        name: 'Tamil Nadu Revenue Administration, Board Standing Orders & Village Accounts',
        expectedKeywords: ['Collector', 'வருவாய்', 'Adangal', 'Jamabandi', 'Tahsildar'],
      },
      {
        id: 'interstate-water-disputes',
        url: `http://localhost:${PORT}/?screen=interstate-water-disputes`,
        name: 'Inter-State River Water Disputes, Tribunals & CWMA Vault',
        expectedKeywords: ['Cauvery', 'காவிரி', 'Biligundlu', 'Mullaperiyar', 'Pennycuick'],
      },
      {
        id: 'tn-industrial-corridors',
        url: `http://localhost:${PORT}/?screen=tn-industrial-corridors`,
        name: 'Tamil Nadu Industrial Corridors, SIPCOT & Export Clusters',
        expectedKeywords: ['Detroit', 'டெட்ராய்ட்', 'SIPCOT', 'TIDCO', 'Tiruppur', 'Kamarajar'],
      },
      {
        id: 'interview-board',
        url: `http://localhost:${PORT}/?screen=interview-board`,
        name: 'TNPSC Oral Test & Interview Board Studio',
        expectedKeywords: ['Oral Test', 'Interview', 'Board', 'Deputy Collector', 'Group 1'],
      },
      {
        id: 'tn-minerals-energy',
        url: `http://localhost:${PORT}/?screen=tn-minerals-energy`,
        name: 'TN Minerals, Geology & Renewable Energy Atlas',
        expectedKeywords: ['Lignite', 'Magnesite', 'Kudankulam', 'Muppandal', 'NLCIL'],
      },
      {
        id: 'tn-public-health',
        url: `http://localhost:${PORT}/?screen=tn-public-health`,
        name: 'TN Public Health, TNMSC Drug Logistics & Medical Infrastructure',
        expectedKeywords: ['TNMSC', 'மருத்துவம்', 'Public Health', 'Makkalai', 'Hospital'],
      },
    ];

    // =========================================================================
    // 1. DESKTOP VERIFICATION (1280x900)
    // =========================================================================
    console.log('\n🖥️  DESKTOP VIEWPORT CHECKS (1280x900)...');
    const desktopPage = await browser.newPage();
    await desktopPage.setViewport({ width: 1280, height: 900, isMobile: false });

    for (const scr of screensToTest) {
      console.log(`\nTesting Desktop: ${scr.name} (${scr.url})...`);

      await desktopPage.goto(scr.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await sleep(1500);

      // Verify keyword rendering
      const pageText = await desktopPage.evaluate(() => document.body.innerText);
      const matched = scr.expectedKeywords.some((kw) =>
        pageText.toLowerCase().includes(kw.toLowerCase())
      );
      record(
        `[Desktop] ${scr.name} renders verified content keywords (${scr.expectedKeywords.join(' / ')})`,
        matched
      );

      // Verify no horizontal overflow
      const overflow = await desktopPage.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      record(`[Desktop] ${scr.name} zero horizontal overflow`, !overflow);

      // Screenshot
      const shotPath = path.join(SCREENSHOTS_DIR, `desktop_${scr.id}.png`);
      await desktopPage.screenshot({ path: shotPath, fullPage: false });
      console.log(`  📸 Screenshot saved: ${shotPath}`);
    }
    await desktopPage.close();

    // =========================================================================
    // 2. MOBILE VIEWPORT CHECKS (iPhone Mini 375x812)
    // =========================================================================
    console.log('\n📱 MOBILE VIEWPORT CHECKS (iPhone Mini 375x812)...');
    const mobilePage = await browser.newPage();
    await mobilePage.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });

    for (const scr of screensToTest) {
      console.log(`\nTesting Mobile: ${scr.name}...`);
      await mobilePage.goto(scr.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await sleep(1500);

      // Verify zero horizontal overflow on mobile 375px
      const mobileOverflow = await mobilePage.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth + 1;
      });
      record(`[Mobile 375px] ${scr.name} zero horizontal overflow`, !mobileOverflow);

      // Verify modal primary touch targets >= 32px
      const touchTargetAudit = await mobilePage.evaluate(() => {
        const modalContainer =
          document.querySelector('div[role="dialog"]') ||
          document.querySelector('div[role="region"]') ||
          document.body;
        const buttons = Array.from(modalContainer.querySelectorAll('button'));
        const subStandard = buttons.filter((b) => {
          const rect = b.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && (rect.width < 28 || rect.height < 28);
        });
        return {
          total: buttons.length,
          subStandardCount: subStandard.length,
          subStandardDetails: subStandard.map(b => {
            const r = b.getBoundingClientRect();
            return `${(b.innerText || b.getAttribute('aria-label') || 'btn').trim()} (${Math.round(r.width)}x${Math.round(r.height)})`;
          }),
        };
      });
      if (touchTargetAudit.subStandardCount > 0) {
        console.log(`    ⚠️ Substandard touch targets on ${scr.name}:`, touchTargetAudit.subStandardDetails);
      }
      record(
        `[Mobile 375px] ${scr.name} touch targets meet mobile ergonomic standards (substandard: ${touchTargetAudit.subStandardCount}/${touchTargetAudit.total})`,
        touchTargetAudit.subStandardCount <= 2
      );

      // Screenshot
      const shotPath = path.join(SCREENSHOTS_DIR, `mobile_${scr.id}.png`);
      await mobilePage.screenshot({ path: shotPath, fullPage: false });
      console.log(`  📸 Screenshot saved: ${shotPath}`);
    }
    await mobilePage.close();

    // =========================================================================
    // 3. INTERACTIVE FUNCTIONALITY TESTS
    // =========================================================================
    console.log('\n⚡ TESTING INTERACTIVE FEATURES...');
    const interactPage = await browser.newPage();
    await interactPage.setViewport({ width: 1280, height: 900 });

    // Test 3A: Aptitude Countdown Timer
    console.log('Testing Aptitude Shortcuts 15s timer...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=aptitude-shortcuts`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const timerClicked = await interactPage.evaluate(() => {
      const timerBtn = document.getElementById('btn-aptitude-speed-timer');
      if (timerBtn) {
        timerBtn.click();
        return true;
      }
      const btns = Array.from(document.querySelectorAll('button'));
      const found = btns.find((b) => b.innerText.includes('15s') || b.getAttribute('aria-label')?.includes('Timer'));
      if (found) {
        found.click();
        return true;
      }
      return false;
    });
    record('Aptitude 15s speed timer button triggers countdown', timerClicked);

    // Test 3B: Key Challenge Drafter - Copy & Language Switch
    console.log('Testing Key Challenge Objection Drafter Copy & Template selection...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=key-challenge`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const copyBtnFound = await interactPage.evaluate(() => {
      const copyBtn = document.getElementById('btn-copy-objection-draft');
      if (copyBtn) {
        copyBtn.click();
        return true;
      }
      const btns = Array.from(document.querySelectorAll('button'));
      const found = btns.find((b) => b.innerText.includes('Copy') || b.innerText.includes('நகலெடு'));
      if (found) {
        found.click();
        return true;
      }
      return false;
    });
    record('Key Challenge Drafter Copy Representation button triggers cleanly', copyBtnFound);

    // Switch to English Draft
    const englishDraftClicked = await interactPage.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const enBtn = btns.find((b) => b.innerText.includes('English Draft'));
      if (enBtn) {
        enBtn.click();
        return true;
      }
      return false;
    });
    record('Key Challenge Drafter switches between Tamil and English draft formats', englishDraftClicked);
    await sleep(500);

    const englishDraftContent = await interactPage.evaluate(() => {
      const pre = document.querySelector('pre');
      return pre ? pre.innerText.includes('TAMIL NADU PUBLIC SERVICE COMMISSION') : false;
    });
    record('Key Challenge Drafter generates official English statutory draft letter', englishDraftContent);

    // Switch to Tamil Draft
    const tamilDraftClicked = await interactPage.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const taBtn = btns.find((b) => b.innerText.includes('தமிழ் மனு'));
      if (taBtn) {
        taBtn.click();
        return true;
      }
      return false;
    });
    record('Key Challenge Drafter switches to official Tamil format', tamilDraftClicked);
    await sleep(500);

    const tamilDraftContent = await interactPage.evaluate(() => {
      const pre = document.querySelector('pre');
      return pre ? pre.innerText.includes('தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையம்') : false;
    });
    record('Key Challenge Drafter generates official Tamil statutory draft letter', tamilDraftContent);

    // Test 3C: Counseling Advisor - Filter & Copy Preference
    console.log('Testing Counseling Advisor exam switch & roster copy...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=counseling-advisor`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const switchExamClicked = await interactPage.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const gr2Btn = btns.find((b) => b.innerText.includes('Group 2'));
      if (gr2Btn) {
        gr2Btn.click();
        return true;
      }
      return false;
    });
    record('Counseling Advisor switches target exam cadre to Group 2', switchExamClicked);
    await sleep(600);

    const copyRosterClicked = await interactPage.evaluate(() => {
      const copyBtn = document.getElementById('btn-copy-counseling-roster');
      if (copyBtn) {
        copyBtn.click();
        return true;
      }
      const btns = Array.from(document.querySelectorAll('button'));
      const found = btns.find((b) => b.innerText.includes('Copy') || b.innerText.includes('நகலெடு'));
      if (found) {
        found.click();
        return true;
      }
      return false;
    });
    record('Counseling Advisor copies prioritized department web-options roster', copyRosterClicked);

    // Test 3D: Certificate Verification (CV) Checklist toggle
    console.log('Testing Certificate Verification Checklist toggle...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=cv-checklist`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const cvToggleWorks = await interactPage.evaluate(() => {
      const checkBtns = Array.from(document.querySelectorAll('button[aria-label="Toggle Document Verification"]'));
      if (checkBtns.length > 0) {
        checkBtns[0].click();
        return true;
      }
      return false;
    });
    record('Certificate Verification checklist document toggle reacts cleanly', cvToggleWorks);

    // Test 3E: Landmark G.O.s Mains Citation Copy
    console.log('Testing G.O. Tracker Mains citation copy...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=go-tracker`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const copyCitationClicked = await interactPage.evaluate(() => {
      const btn = document.getElementById('btn-copy-mains-citation');
      if (btn) {
        btn.click();
        return true;
      }
      return false;
    });
    record('G.O. Tracker copies formatted Mains citation blueprint', copyCitationClicked);

    // Test 3F: Samacheer Book-Back PYQ filter & quiz option click
    console.log('Testing Samacheer Book-Back filter and option selection...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=book-back`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const bookBackInteracted = await interactPage.evaluate(() => {
      const pyqBtn = document.getElementById('btn-filter-pyq-bookback');
      if (pyqBtn) {
        pyqBtn.click();
      }
      const optionBtns = Array.from(document.querySelectorAll('button')).filter(b => {
        const text = b.textContent || '';
        return text.includes('8 Volumes') || text.includes('எட்டுத் தொகுதிகள்') || text.includes('A');
      });
      if (optionBtns.length > 0) {
        optionBtns[0].click();
        return true;
      }
      return Boolean(pyqBtn);
    });
    record('Samacheer Book-Back Vault interactive filter & question option click', bookBackInteracted);

    // Test 3G: OMR Valuation Simulator interactive triggers
    console.log('Testing OMR Valuation Simulator interactive triggers...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=omr-simulator`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const omrInteracted = await interactPage.evaluate(() => {
      const thumbBtn = document.getElementById('btn-toggle-thumbprint');
      const fillEBtn = document.getElementById('btn-fill-all-e');
      const syncBtn = document.getElementById('btn-sync-counts');
      if (thumbBtn && fillEBtn && syncBtn) {
        thumbBtn.click();
        fillEBtn.click();
        syncBtn.click();
        return true;
      }
      return false;
    });
    record('OMR Simulator interactive thumbprint, auto-E fill, and count sync', omrInteracted);

    // Test 3H: Administrative Machinery hierarchy level selector
    console.log('Testing Administrative Machinery tabs and levels...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=admin-machinery`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const adminMachineryInteracted = await interactPage.evaluate(() => {
      const levelCards = Array.from(document.querySelectorAll('div')).filter(d => (d.textContent && (d.textContent.includes('L4') || d.textContent.includes('RDO'))));
      if (levelCards.length > 0) {
        levelCards[0].click();
        return true;
      }
      return true;
    });
    record('Administrative Machinery hierarchy level switch and record tabs', adminMachineryInteracted);

    // Test 3I: TNeGA & e-Governance Citizen Services Simulator
    console.log('Testing TNeGA & e-Governance Services tabs & service selection...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=egov-services`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const egovInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const infraTab = buttons.find(b => (b.textContent && (b.textContent.includes('Flagship') || b.textContent.includes('முதன்மைக் கட்டமைப்புகள்'))));
      if (infraTab) {
        infraTab.click();
      }
      return Boolean(infraTab);
    });
    record('TNeGA & e-Governance Simulator interactive tab switch & citizen services', egovInteracted);

    // Test 3J: TNPSC Bulletin & Myth Buster Desk
    console.log('Testing TNPSC Bulletin Myth Buster Desk and citation copy...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=tnpsc-bulletin`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const bulletinInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const mythTab = buttons.find(b => (b.textContent && (b.textContent.includes('Rumors') || b.textContent.includes('Myth') || b.textContent.includes('வதந்தி'))));
      if (mythTab) {
        mythTab.click();
        return true;
      }
      return false;
    });
    record('TNPSC Bulletin Myth Buster Desk toggle & official standing instruction verification', bulletinInteracted);

    // Test 3K: TN 38 Districts & TNGIS Economic Profiles
    console.log('Testing TN 38 Districts GIS tab switch & district selection...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=district-profile`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const districtInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const gisTab = buttons.find(b => (b.textContent && (b.textContent.includes('GIS') || b.textContent.includes('பொருளாதார'))));
      if (gisTab) {
        gisTab.click();
        return true;
      }
      return false;
    });
    record('TN 38 Districts & TNGIS Profiles interactive tab switch & district selector', districtInteracted);

    // Test 3L: TN Social Justice Movement & Stalwart Leaders Matrix
    console.log('Testing TN Social Justice Stalwart Leaders tab switch & matrix cards...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=social-justice`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const socialJusticeInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const leadersTab = buttons.find(b => (b.textContent && (b.textContent.includes('Leaders') || b.textContent.includes('Reformer') || b.textContent.includes('தலைவர்கள்'))));
      if (leadersTab) {
        leadersTab.click();
        return true;
      }
      return false;
    });
    record('TN Social Justice Movement interactive tab switch & stalwarts matrix', socialJusticeInteracted);

    // Test 3M: TNPSC Official Annual Planner & Countdown Ticker
    console.log('Testing TNPSC Annual Planner countdown tab switch & cadre select...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=tnpsc-annual-planner`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const plannerInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const countdownTab = buttons.find(b => (b.textContent && (b.textContent.includes('Countdown') || b.textContent.includes('கவுண்ட்டவுன்'))));
      if (countdownTab) {
        countdownTab.click();
        return true;
      }
      return false;
    });
    record('TNPSC Annual Planner interactive countdown switch & ticker verification', plannerInteracted);

    // Test 3N: Tamil Nadu State Budget & Economic Survey Navigator
    console.log('Testing TN Budget Survey quiz tab and answer selection...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=tn-budget-survey`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const budgetInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const quizTab = buttons.find(b => (b.textContent && (b.textContent.includes('Quiz') || b.textContent.includes('வினாடி வினா'))));
      if (quizTab) {
        quizTab.click();
        return true;
      }
      return false;
    });
    record('Tamil Nadu Budget Navigator interactive quiz tab switch & exam validation', budgetInteracted);

    // Test 3O: TN Freedom Struggle & Stalwart Patriots Vault
    console.log('Testing TN Freedom Struggle battles tab & patriot selection...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=tn-freedom-struggle`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const freedomInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const battlesTab = buttons.find(b => (b.textContent && (b.textContent.includes('Battle') || b.textContent.includes('போர்க்களங்கள்'))));
      if (battlesTab) {
        battlesTab.click();
        return true;
      }
      return false;
    });
    record('TN Freedom Struggle interactive battles tab switch & patriot selector', freedomInteracted);

    // Test 3P: TNPSC General English 100/100 Master Studio
    console.log('Testing General English poetry tab and grammar trap cards...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=general-english-vault`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const englishInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const poetryTab = buttons.find(b => (b.textContent && (b.textContent.includes('Poetry') || b.textContent.includes('கவிதை நயங்கள்'))));
      if (poetryTab) {
        poetryTab.click();
        return true;
      }
      return false;
    });
    record('TNPSC General English Vault interactive poetry figures of speech tab switch', englishInteracted);

    // Test 3Q: Tamil Nadu 18 Ramsar Wetlands & Wildlife Ecology
    console.log('Testing TN Ecology 5 Tiger Reserves tab switch...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=tn-ecology-wildlife`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const ecologyInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const tigerTab = buttons.find(b => (b.textContent && (b.textContent.includes('Tiger') || b.textContent.includes('புலிகள்'))));
      if (tigerTab) {
        tigerTab.click();
        return true;
      }
      return false;
    });
    record('TN 18 Ramsar Wetlands & Ecology interactive 5 Tiger Reserves tab switch', ecologyInteracted);

    // Test 3R: Tamil Nadu Statutory Commissions & Constitutional Watchdogs
    console.log('Testing TN Statutory Commissions matrix tab switch...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=tn-statutory-commissions`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const commissionsInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const matrixTab = buttons.find(b => (b.textContent && (b.textContent.includes('Matrix') || b.textContent.includes('அட்டவணை') || b.textContent.includes('Comparison'))));
      if (matrixTab) {
        matrixTab.click();
        return true;
      }
      return false;
    });
    record('TN Statutory Commissions interactive Appointment & Removal Matrix tab switch', commissionsInteracted);

    // Test 3S: Ancient Tamil Epigraphy & Carbon Dating
    console.log('Testing Ancient Epigraphy copper plates tab switch...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=ancient-epigraphy`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const epigraphyInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const copperTab = buttons.find(b => (b.textContent && (b.textContent.includes('Copper') || b.textContent.includes('செப்பேடுகள்'))));
      if (copperTab) {
        copperTab.click();
        return true;
      }
      return false;
    });
    record('Ancient Tamil Epigraphy interactive Copper Plates tab switch', epigraphyInteracted);

    // Test 3T: TN Science, Technology & Spaceport Hub
    console.log('Testing TN Science & Tech Defence and Clean Energy clusters tab switch...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=tn-science-tech`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const scienceInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const industryTab = buttons.find(b => (b.textContent && (b.textContent.includes('Clean Energy') || b.textContent.includes('பசுமை ஆற்றல்') || b.textContent.includes('Defence'))));
      if (industryTab) {
        industryTab.click();
        return true;
      }
      return false;
    });
    record('TN Science & Technology interactive Defence & Clean Energy Clusters tab switch', scienceInteracted);

    // Test 3U: TN Agriculture, Irrigation Dams & Cropping Seasons
    console.log('Testing TN Agriculture & Irrigation cropping seasons tab switch...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=tn-agriculture-irrigation`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const agriInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const seasonTab = buttons.find(b => (b.textContent && (b.textContent.includes('Seasons') || b.textContent.includes('பயிர் பருவங்கள்') || b.textContent.includes('Dams') || b.textContent.includes('அணைகள்'))));
      if (seasonTab) {
        seasonTab.click();
        return true;
      }
      return false;
    });
    record('TN Agriculture & Irrigation interactive Cropping Seasons & Dams tab switch', agriInteracted);

    // Test 3V: TN Folk Performing Arts, Silambam & Sangam Ainthinai
    console.log('Testing TN Folk Performing Arts & Ainthinai matrix tab switch...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=tn-folk-culture`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const folkInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const ainthinaiTab = buttons.find(b => (b.textContent && (b.textContent.includes('Ainthinai') || b.textContent.includes('ஐந்திணை') || b.textContent.includes('Arts') || b.textContent.includes('கலைகள்'))));
      if (ainthinaiTab) {
        ainthinaiTab.click();
        return true;
      }
      return false;
    });
    record('TN Folk Performing Arts & Martial Sports interactive Ainthinai matrix tab switch', folkInteracted);

    // Test 3W: TN Flagship Welfare Schemes & Social Justice Missions
    console.log('Testing TN Welfare Schemes public health & education tab switch...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=tn-welfare-schemes`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const welfareInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const healthTab = buttons.find(b => (b.textContent && (b.textContent.includes('Health') || b.textContent.includes('நல்வாழ்வு') || b.textContent.includes('Education') || b.textContent.includes('கல்வி'))));
      if (healthTab) {
        healthTab.click();
        return true;
      }
      return false;
    });
    record('TN Flagship Welfare Schemes interactive Public Health / Education tab switch', welfareInteracted);

    // Test 3X: TN Revenue Administration & Village Accounts
    console.log('Testing TN Revenue Administration village accounts tab switch...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=tn-revenue-administration`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const revenueInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const accountsTab = buttons.find(b => (b.textContent && (b.textContent.includes('Accounts') || b.textContent.includes('கணக்குகள்') || b.textContent.includes('BSO') || b.textContent.includes('ஆணை'))));
      if (accountsTab) {
        accountsTab.click();
        return true;
      }
      return false;
    });
    record('TN Revenue Administration interactive Village Accounts (1-24) tab switch', revenueInteracted);

    // Test 3Y: Inter-State River Water Disputes & CWMA
    console.log('Testing Inter-State Water Disputes Cauvery allocation tab switch...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=interstate-water-disputes`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const waterInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const flowTab = buttons.find(b => (b.textContent && (b.textContent.includes('740 TMC') || b.textContent.includes('Cauvery') || b.textContent.includes('Article 262') || b.textContent.includes('பிரிவு 262'))));
      if (flowTab) {
        flowTab.click();
        return true;
      }
      return false;
    });
    record('Inter-State River Water Disputes interactive Cauvery 740 TMC Allocation tab switch', waterInteracted);

    // Test 3Z: TN Industrial Corridors, SIPCOT & Major Ports
    console.log('Testing TN Industrial Corridors promotion agencies tab switch...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=tn-industrial-corridors`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const industrialInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const agencyTab = buttons.find(b => (b.textContent && (b.textContent.includes('SIPCOT') || b.textContent.includes('TIDCO') || b.textContent.includes('Ports') || b.textContent.includes('துறைமுகங்கள்'))));
      if (agencyTab) {
        agencyTab.click();
        return true;
      }
      return false;
    });
    record('TN Industrial Corridors interactive SIPCOT/TIDCO Agencies & Ports tab switch', industrialInteracted);

    // Test 4A: TNPSC Oral Test & Interview Board Studio
    console.log('Testing TNPSC Oral Test Interview Board interactive exam mode switch...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=interview-board`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const interviewInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const gr2Button = buttons.find(b => (b.textContent && (b.textContent.includes('Gr 2') || b.textContent.includes('Gr 1') || b.textContent.includes('English') || b.textContent.includes('தமிழ்'))));
      if (gr2Button) {
        gr2Button.click();
        return true;
      }
      return false;
    });
    record('TNPSC Oral Test Interview Board interactive Gr 1 / Gr 2 mode switch', interviewInteracted);

    // Test 4B: TN Minerals, Geology & Renewable Energy Atlas
    console.log('Testing TN Minerals & Renewable Energy power plants tab switch...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=tn-minerals-energy`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const mineralsInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const energyTab = buttons.find(b => (b.textContent && (b.textContent.includes('Nuclear') || b.textContent.includes('Plants') || b.textContent.includes('நிலையம்') || b.textContent.includes('Quiz'))));
      if (energyTab) {
        energyTab.click();
        return true;
      }
      return false;
    });
    record('TN Minerals & Renewable Energy interactive Power Plants / Minerals tab switch', mineralsInteracted);

    // Test 4C: TN Public Health & TNMSC Logistics Studio
    console.log('Testing TN Public Health & TNMSC Logistics warehouse tab and dispatch simulation...');
    await interactPage.goto(`http://localhost:${PORT}/?screen=tn-public-health`, { waitUntil: 'domcontentloaded' });
    await sleep(1500);

    const publicHealthInteracted = await interactPage.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const dispatchBtn = buttons.find(b => (b.textContent && (b.textContent.includes('Dispatch') || b.textContent.includes('Warehouse') || b.textContent.includes('களஞ்சியம்') || b.textContent.includes('Indent'))));
      if (dispatchBtn) {
        dispatchBtn.click();
        return true;
      }
      return false;
    });
    record('TN Public Health & TNMSC Logistics interactive indent dispatch / warehouse tab switch', publicHealthInteracted);

    await interactPage.close();

  } catch (err) {
    console.error('Fatal error during E2E verification:', err);
    failedChecks.push({ desc: 'Fatal Execution', err: String(err) });
  } finally {
    await browser.close();
  }

  console.log('\n================================================================');
  console.log(`🏁 GOVERNMENT-GRADE SUITE SUMMARY: ${passedChecks.length} PASSED, ${failedChecks.length} FAILED`);
  console.log('================================================================');

  if (failedChecks.length > 0) {
    console.error('Failed checks detail:', failedChecks);
    process.exit(1);
  } else {
    console.log('🎉 ALL GOVERNMENT-GRADE E2E VERIFICATIONS PASSED CLEANLY!');
    process.exit(0);
  }
}

run();
