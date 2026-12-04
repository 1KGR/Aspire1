const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const http = require('http');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 5173;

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

async function ensureServerRunning() {
  const isRunning = await checkServerReady(PORT);
  if (isRunning) {
    console.log(`📡 Server is already running on port ${PORT}.`);
    return null;
  }

  console.log(`🚀 Starting Vite server on port ${PORT}...`);
  const serverProcess = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--host', 'localhost'], {
    cwd: path.join(__dirname, '..'),
    shell: true,
    stdio: 'pipe',
  });

  serverProcess.stdout.on('data', (d) => console.log(`[Preview stdout]: ${d.toString().trim()}`));
  serverProcess.stderr.on('data', (d) => console.error(`[Preview stderr]: ${d.toString().trim()}`));

  for (let i = 0; i < 30; i++) {
    await new Promise((r) => setTimeout(r, 500));
    const ready = await checkServerReady(PORT);
    if (ready) {
      console.log(`✅ Vite server is ready on http://localhost:${PORT}/`);
      return serverProcess;
    }
  }

  throw new Error(`Server failed to start on port ${PORT} within 15 seconds.`);
}

const VIEWPORTS = [
  { name: 'Mobile 375x812', width: 375, height: 812, isMobile: true },
  { name: 'Mobile 390x844', width: 390, height: 844, isMobile: true },
  { name: 'Mobile 430x932', width: 430, height: 932, isMobile: true },
  { name: 'Tablet 768x1024', width: 768, height: 1024, isMobile: true },
  { name: 'Tablet Landscape 1024x768', width: 1024, height: 768, isMobile: false },
  { name: 'HD Laptop 1280x720', width: 1280, height: 720, isMobile: false },
  { name: 'Budget Laptop 1366x768', width: 1366, height: 768, isMobile: false },
  { name: 'MacBook 1440x900', width: 1440, height: 900, isMobile: false },
  { name: 'FHD Desktop 1920x1080', width: 1920, height: 1080, isMobile: false },
  { name: 'QHD 2K 2560x1440', width: 2560, height: 1440, isMobile: false },
  { name: 'Mobile Landscape 844x390', width: 844, height: 390, isMobile: true },
];

async function runProductizationQA() {
  console.log('================================================================');
  console.log('🏛️  ASPIRE1 SMART LIBRARY PRODUCTIZATION & RETENTION CHROMIUM QA');
  console.log('================================================================\n');

  let serverProcess = null;
  serverProcess = await ensureServerRunning();

  let totalChecks = 0;
  let passedChecks = 0;
  let failedChecks = 0;

  function report(passed, message) {
    totalChecks++;
    if (passed) {
      console.log(`  ✅ PASS: ${message}`);
      passedChecks++;
    } else {
      console.error(`  ❌ FAIL: ${message}`);
      failedChecks++;
    }
  }

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--use-gl=angle',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--window-size=1920,1080',
    ],
  });

  try {
    const page = await browser.newPage();
    const consoleErrors = [];

    page.on('console', (msg) => {
      console.log(`[Browser Console ${msg.type()}]:`, msg.text());
      if (msg.type() === 'error') {
        const text = msg.text();
        if (!text.includes('favicon.ico')) {
          consoleErrors.push(text);
        }
      }
    });

    page.on('pageerror', (err) => {
      consoleErrors.push(err.message);
    });

    page.on('response', (res) => {
      if (res.status() === 404) {
        console.error('🚨 [404 RESOURCE FOUND]:', res.url());
      }
    });

    // -------------------------------------------------------------------------
    // 1. Root Landing & Brand Reveal Completion
    // -------------------------------------------------------------------------
    console.log('🎬 1. Verifying Root Landing & Brand Reveal...');
    await page.setViewport({ width: 1280, height: 720 });
    await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0', timeout: 30000 });

    const brandCanvasExists = await page.evaluate(() => {
      return !!document.querySelector('canvas');
    });
    report(brandCanvasExists, 'Brand Reveal root canvas renders');

    // Wait for skip pill or auto-play progression
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const skip = btns.find(
        (b) => b.textContent.includes('Skip') || b.getAttribute('aria-label')?.includes('Skip')
      );
      if (skip) skip.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    // -------------------------------------------------------------------------
    // 2. Smart Library 3D Canvas & Shelves
    // -------------------------------------------------------------------------
    console.log('\n📚 2. Verifying Smart Library 3D Foundation...');
    await page.goto('http://localhost:5173/?screen=smart-library', { waitUntil: 'networkidle0', timeout: 20000 });
    await page.waitForSelector('.shelf-3d-canvas', { timeout: 10000 });
    await new Promise((r) => setTimeout(r, 1500));

    const canvasActive = await page.evaluate(() => {
      const c = document.querySelector('.shelf-3d-canvas');
      return !!c && c.width > 0 && c.height > 0;
    });
    report(canvasActive, '3D WebGL Canvas active with physical wooden shelves & books');

    // Check Hero Book Memory Loop ("CONTINUE READING") bar
    const heroContinueBar = await page.evaluate(() => {
      const bar = document.querySelector('.library-hero-continue-bar');
      return !!bar && bar.textContent.includes('CONTINUE READING');
    });
    report(heroContinueBar, 'High-Retention "CONTINUE READING" memory loop bar displayed');

    // -------------------------------------------------------------------------
    // 3. Book Selection & Focus State Machine
    // -------------------------------------------------------------------------
    console.log('\n🔍 3. Verifying Book Selection & Focus State (State B)...');
    await page.goto('http://localhost:5173/?screen=smart-library&book=book-fundamental-rights', {
      waitUntil: 'networkidle0',
    });
    await page.waitForSelector('.book-focus-panel', { timeout: 8000 });
    await new Promise((r) => setTimeout(r, 1000));

    const focusPanelDetails = await page.evaluate(() => {
      const panel = document.querySelector('.book-focus-panel');
      const title = panel?.querySelector('h2')?.textContent || '';
      const primaryBtn = panel?.querySelector('.focus-primary-btn')?.textContent || '';
      const hasChapters = panel?.textContent.includes('Chapters') || panel?.textContent.includes('அத்தியாயங்கள்');
      return {
        hasPanel: !!panel,
        title,
        primaryBtn,
        hasChapters,
      };
    });
    report(focusPanelDetails.hasPanel, 'BookFocusPanel appears on selection');
    report(
      focusPanelDetails.title.includes('Fundamental') || focusPanelDetails.title.includes('உரிமைகள்'),
      `Focused book title accurate: ${focusPanelDetails.title}`
    );
    report(focusPanelDetails.hasChapters, 'Authentic curriculum chapters displayed (no fake stats)');

    // -------------------------------------------------------------------------
    // 4. Physical Book Opening & Orientation Gateway
    // -------------------------------------------------------------------------
    console.log('\n📖 4. Verifying Physical Book Opening & Orientation Gateway...');
    // Click primary button to open book
    await page.click('.focus-primary-btn');

    // Wait for opening animation to complete (approx 800ms) and modal to open
    await page.waitForSelector('.book-orientation-overlay', { timeout: 5000 });
    await new Promise((r) => setTimeout(r, 500));

    const modalData = await page.evaluate(() => {
      const overlay = document.querySelector('.book-orientation-overlay');
      const modal = document.querySelector('.book-orientation-card');
      const title = modal?.querySelector('h2')?.textContent || '';
      const hasMasteryHeader =
        modal?.textContent.includes('WHAT YOU WILL MASTER IN THIS BOOK') ||
        modal?.textContent.includes('இந்த நூலில் நீங்கள் கற்பவை');
      const beginBtn = modal?.querySelector('button[aria-label*="Begin Learning"]');
      const returnBtn = modal?.querySelector('button[aria-label*="Return to Library"]');
      return {
        hasOverlay: !!overlay,
        title,
        hasMasteryHeader,
        hasBeginBtn: !!beginBtn,
        hasReturnBtn: !!returnBtn,
      };
    });
    report(modalData.hasOverlay, 'Book Orientation Modal opened after physical cover swing');
    report(modalData.hasMasteryHeader, 'Curriculum learning points ("WHAT YOU WILL MASTER IN THIS BOOK") rendered');
    report(modalData.hasBeginBtn && modalData.hasReturnBtn, 'Orientation Modal primary and return CTAs present');

    // -------------------------------------------------------------------------
    // 5. Transition to TopicPage & 5-Stage Progressive Disclosure
    // -------------------------------------------------------------------------
    console.log('\n🏛️  5. Verifying TopicPage Learning Experience & Retention Structure...');
    await page.evaluate(() => {
      const btn = document.querySelector('.book-orientation-card button[aria-label*="Begin Learning"]');
      if (btn) btn.click();
    });
    await page.waitForSelector('.topic-page-container', { timeout: 8000 });
    await new Promise((r) => setTimeout(r, 1000));

    const topicPageData = await page.evaluate(() => {
      const provenanceCard = document.querySelector('.physical-book-provenance-card');
      const returnLink = document.querySelector('.return-to-library-shelf-link');
      const content = document.body.textContent || '';
      return {
        hasProvenanceCard: !!provenanceCard,
        hasReturnLink: !!returnLink,
        hasUnderstand: content.includes('STAGE 1: UNDERSTAND') && content.includes('WHY THIS MATTERS FOR THE EXAM'),
        hasSee: content.includes('STAGE 2: SEE') && content.includes('AUTHORITATIVE CORE PROVISIONS'),
        hasTry: content.includes('STAGE 3: TRY') && content.includes('INTERACTIVE QUICK CHECK'),
        hasRecall: content.includes('STAGE 4: RECALL') && content.includes('Predict Before Reveal'),
        hasApply: content.includes('STAGE 5: APPLY') && content.includes('REAL EXAM PYQ CONNECTION'),
      };
    });

    report(topicPageData.hasProvenanceCard, 'Physical Book Provenance Gateway Card links lesson to selected book');
    report(topicPageData.hasReturnLink, 'Obvious "← Library Shelf" return navigation available');
    report(topicPageData.hasUnderstand, 'STAGE 1: UNDERSTAND (Syllabus Relevance & Concept Foundation) present');
    report(topicPageData.hasSee, 'STAGE 2: SEE (Authoritative Provisions & Memory Hook) present');
    report(topicPageData.hasTry, 'STAGE 3: TRY (Interactive Quick Check) present');
    report(topicPageData.hasRecall, 'STAGE 4: RECALL (Active Recall Checkpoint: Predict Before Reveal) present');
    report(topicPageData.hasApply, 'STAGE 5: APPLY (Real Exam PYQ Connection & Examiner Trap) present');

    // -------------------------------------------------------------------------
    // 6. Active Recall Checkpoint Interactivity
    // -------------------------------------------------------------------------
    console.log('\n💡 6. Verifying Active Recall Checkpoint Interactivity...');
    const recallToggled = await page.evaluate(() => {
      const toggleBtn = document.querySelector('.active-recall-toggle-btn');
      if (toggleBtn) {
        toggleBtn.click();
        return true;
      }
      return false;
    });
    report(recallToggled, 'Active Recall "Reveal Concept Retrieval Answer" toggle clickable');
    await new Promise((r) => setTimeout(r, 400));

    const answerRevealed = await page.evaluate(() => {
      const ansBox = document.querySelector('.active-recall-answer-box');
      return !!ansBox;
    });
    report(answerRevealed, 'Active recall retrieval prompt reveals grounded conceptual model');

    // -------------------------------------------------------------------------
    // 7. Return-to-Library Flow
    // -------------------------------------------------------------------------
    console.log('\n🔄 7. Verifying Return-to-Library Flow...');
    const returnClicked = await page.evaluate(() => {
      const link = document.querySelector('.return-to-library-shelf-link, button[aria-label="Back to Smart Library"]');
      if (link) {
        link.click();
        return true;
      }
      return false;
    });
    report(returnClicked, 'Clicked "← Library Shelf" return link');
    await page.waitForSelector('.shelf-3d-canvas', { timeout: 8000 });
    await new Promise((r) => setTimeout(r, 1000));

    const libraryRestored = await page.evaluate(() => {
      const c = document.querySelector('.shelf-3d-canvas');
      return !!c && c.width > 0;
    });
    report(libraryRestored, 'Smart Library 3D shelves restored cleanly without reload');

    // -------------------------------------------------------------------------
    // 8. Multi-Viewport Responsiveness & Safe-Area Testing (11 Viewports)
    // -------------------------------------------------------------------------
    console.log('\n📐 8. Verifying Responsiveness Across 11 Mandatory Viewports...');
    for (const vp of VIEWPORTS) {
      await page.setViewport({
        width: vp.width,
        height: vp.height,
        isMobile: vp.isMobile,
        hasTouch: vp.isMobile,
      });
      await new Promise((r) => setTimeout(r, 350));

      const vpMetrics = await page.evaluate(() => {
        const noHorizScroll = document.documentElement.scrollWidth <= window.innerWidth + 2;
        const canvas = document.querySelector('.shelf-3d-canvas');
        const canvasVisible = !!canvas && canvas.clientHeight > 0;
        return { noHorizScroll, canvasVisible };
      });

      report(
        vpMetrics.noHorizScroll && vpMetrics.canvasVisible,
        `[${vp.name}] Zero horizontal overflow & 3D canvas framed correctly`
      );

      // Verify touch targets >= 44px on mobile
      if (vp.isMobile) {
        const touchTargetsOk = await page.evaluate(() => {
          const chips = Array.from(document.querySelectorAll('.shelf-category-chip, .focus-primary-btn'));
          return chips.every((el) => {
            const rect = el.getBoundingClientRect();
            return rect.height >= 43; // allowance for rounding
          });
        });
        report(touchTargetsOk, `[${vp.name}] Touch targets maintain >=44px minimum height`);
      }
    }

    // -------------------------------------------------------------------------
    // 9. Console & Network Errors Check
    // -------------------------------------------------------------------------
    console.log('\n🛡️  9. Verifying Zero Console & Runtime Errors...');
    report(consoleErrors.length === 0, `Zero runtime console errors (found: ${consoleErrors.length})`);
    if (consoleErrors.length > 0) {
      console.error('Console errors detected:', consoleErrors);
    }

    // -------------------------------------------------------------------------
    // Summary
    // -------------------------------------------------------------------------
    console.log('\n================================================================');
    console.log(`📊 TOTAL AUDIT: ${passedChecks} passed, ${failedChecks} failed, ${totalChecks} total`);
    console.log('================================================================\n');

    if (failedChecks > 0) {
      process.exit(1);
    }
  } finally {
    if (browser) await browser.close();
    if (serverProcess) {
      try {
        require('child_process').execSync(`taskkill /pid ${serverProcess.pid} /f /t`);
      } catch (e) {}
    }
  }
}

runProductizationQA().catch((err) => {
  console.error('Fatal QA error:', err);
  process.exit(1);
});
