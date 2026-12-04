const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const VIEWPORTS = [
  { name: '375x812', width: 375, height: 812, device: 'mobile_s' },
  { name: '390x844', width: 390, height: 844, device: 'mobile_m' },
  { name: '430x932', width: 430, height: 932, device: 'mobile_l' },
  { name: '768x1024', width: 768, height: 1024, device: 'tablet' },
  { name: '1280x800', width: 1280, height: 800, device: 'desktop' },
];

const SCREENS = [
  { id: '01_welcome', screen: 'welcome', name: 'Welcome' },
  { id: '02_authentication', screen: 'auth-phone', name: 'Authentication' },
  { id: '03_profile_setup', screen: 'profile-setup', name: 'Profile Setup' },
  { id: '04_exam_selection', screen: 'exam-select', name: 'Exam Selection' },
  { id: '05_target_year', screen: 'target-year', name: 'Target Year' },
  { id: '06_knowledge_level', screen: 'knowledge-level', name: 'Knowledge Level' },
  { id: '07_study_time', screen: 'study-time', name: 'Study Time' },
  { id: '08_academy_setup', screen: 'academy-setup', name: 'Academy Setup' },
  { id: '09_language_setup', screen: 'language-setup', name: 'Language Setup' },
  { id: '10_assessment', screen: 'assessment', name: 'Assessment' },
  { id: '11_plan_preview', screen: 'plan-preview', name: 'Plan Preview' },
  { id: '12_home', screen: 'home', name: 'Home' },
  { id: '13_today', screen: 'today', name: 'Today' },
  { id: '14_learn_home', screen: 'learn', name: 'Learn Home' },
  { id: '15_subject', screen: 'subject', name: 'Subject' },
  { id: '16_topic_lesson', screen: 'topic', name: 'Topic/Lesson' },
  { id: '17_practice_home', screen: 'practice', name: 'Practice Home' },
  { id: '18_practice_session', screen: 'practice-session', name: 'Practice Session' },
  { id: '19_practice_result', screen: 'mock-result', name: 'Practice Result' },
  { id: '20_ai_coach', screen: 'ai-coach', name: 'AI Coach' },
  { id: '21_exam_watch', screen: 'exam-calendar', name: 'Exam Watch' },
  { id: '22_notifications', screen: 'notification-center', name: 'Notifications' },
  { id: '23_profile', screen: 'profile', name: 'Profile' },
  { id: '24_more_settings', screen: 'settings', name: 'More Settings' },
  { id: '25_smart_library', screen: 'smart-library', name: 'Smart Library' },
];

const LOCAL_DIR = path.resolve(__dirname, '..', 'screenshots');
const ARTIFACTS_DIR = 'C:\\Users\\GURU_2204\\.gemini\\antigravity-ide\\brain\\64ed8fb2-a8ed-4211-aabe-6501c424d972\\screenshots';

if (!fs.existsSync(LOCAL_DIR)) fs.mkdirSync(LOCAL_DIR, { recursive: true });
if (!fs.existsSync(ARTIFACTS_DIR)) fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });

async function run() {
  console.log('Launching Chrome with hardware acceleration enabled...');
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: [
      '--enable-gpu-rasterization',
      '--enable-zero-copy',
      '--disable-gpu=false',
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--force-device-scale-factor=1',
      '--font-render-hinting=medium',
    ],
  });

  const page = await browser.newPage();
  const visualAuditResults = [];

  for (const vp of VIEWPORTS) {
    console.log(`\n========================================`);
    console.log(`Auditing Viewport: ${vp.name} (${vp.device})`);
    console.log(`========================================`);
    await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 1 });

    for (const sc of SCREENS) {
      const url = `http://localhost:5174/?qa=1&screen=${sc.screen}`;
      try {
        await page.goto(url, { waitUntil: 'networkidle0', timeout: 15000 });
      } catch (err) {
        // Retry with domcontentloaded if networkidle0 times out on streaming/websockets
        await page.goto(url, { waitUntil: 'domcontentloaded' });
      }

      // Allow animations and fonts to settle
      await new Promise(r => setTimeout(r, 400));

      const filename = `${sc.id}_${vp.name}.png`;
      const localPath = path.join(LOCAL_DIR, filename);
      const artifactPath = path.join(ARTIFACTS_DIR, filename);

      await page.screenshot({ path: localPath, fullPage: false });
      // Copy to artifacts dir
      fs.copyFileSync(localPath, artifactPath);

      // Inspect DOM metrics for visual review
      const metrics = await page.evaluate((vpWidth, vpHeight) => {
        const body = document.body;
        const html = document.documentElement;
        const scrollWidth = Math.max(body.scrollWidth, html.scrollWidth);
        const hasHorizontalOverflow = scrollWidth > (vpWidth + 2); // 2px tolerance

        // Small tap targets check for interactive elements
        const buttons = Array.from(document.querySelectorAll('button, a, input, select'));
        const smallTapTargets = buttons.filter(b => {
          const rect = b.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && (rect.width < 40 || rect.height < 40);
        }).length;

        // Check contrast / text elements
        const headings = Array.from(document.querySelectorAll('h1, h2, h3')).map(h => h.innerText.trim()).filter(Boolean);
        const primaryCta = document.querySelector('button[class*="gold"], button[class*="primary"], button.cta-btn, button[class*="bg-amber"], button[class*="bg-gradient"]') ? true : false;
        
        return {
          scrollWidth,
          hasHorizontalOverflow,
          overflowDelta: scrollWidth - vpWidth,
          smallTapTargets,
          headingsCount: headings.length,
          topHeading: headings[0] || null,
          hasPrimaryCta: primaryCta,
        };
      }, vp.width, vp.height);

      visualAuditResults.push({
        screenId: sc.id,
        screenName: sc.name,
        route: sc.screen,
        viewport: vp.name,
        device: vp.device,
        filename,
        localPath,
        artifactPath,
        metrics,
      });

      process.stdout.write(`  [${vp.name}] ${sc.name} captured (overflow: ${metrics.hasHorizontalOverflow ? 'YES +' + metrics.overflowDelta + 'px' : 'NO'})\n`);
    }
  }

  await browser.close();

  const summaryReportPath = path.join(LOCAL_DIR, 'visual_audit_summary.json');
  fs.writeFileSync(summaryReportPath, JSON.stringify(visualAuditResults, null, 2));
  fs.writeFileSync(path.join(ARTIFACTS_DIR, 'visual_audit_summary.json'), JSON.stringify(visualAuditResults, null, 2));

  console.log(`\n========================================`);
  console.log(`Visual Audit Complete!`);
  console.log(`Total Screenshots Captured: ${visualAuditResults.length}`);
  console.log(`Summary written to: ${summaryReportPath}`);
  console.log(`========================================`);
}

run().catch(err => {
  console.error('Visual capture failed:', err);
  process.exit(1);
});
