const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.join(__dirname, 'qa_screenshots');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const viewports = [
  { name: '375', width: 375, height: 812 },
  { name: '390', width: 390, height: 844 },
  { name: '430', width: 430, height: 932 },
  { name: '768', width: 768, height: 1024 },
  { name: 'desktop', width: 1280, height: 800 }
];

const screens = [
  'splash',
  'auth',
  'auth-phone',
  'auth-verify',
  'profile-setup',
  'welcome',
  'how-it-works',
  'exam-select',
  'target-year',
  'knowledge-level',
  'study-time',
  'academy-setup',
  'language-setup',
  'permissions',
  'assessment',
  'home',
  'today',
  'learn',
  'subject',
  'topic',
  'learning-session',
  'practice',
  'practice-session',
  'mock-test',
  'mock-result',
  'exam-calendar',
  'exam-details',
  'notification-center',
  'ai-coach',
  'settings',
  'permissions-privacy'
];

async function run() {
  console.log('Starting screenshot capture for', screens.length, 'screens across', viewports.length, 'viewports...');
  
  // Test 390 first for all screens
  for (const s of screens) {
    const filename = `${s}_390.png`;
    const dest = path.join(outDir, filename);
    const url = `http://localhost:5173/?screen=${s}&qa=1`;
    const cmd = `"${chromePath}" --headless=new --disable-gpu --virtual-time-budget=2000 --window-size=390,844 --screenshot="${dest}" "${url}"`;
    try {
      execSync(cmd, { stdio: 'pipe' });
      console.log(`[OK] Captured ${filename}`);
    } catch (err) {
      console.error(`[ERR] Failed ${filename}:`, err.message);
    }
  }

  // Also capture key critical screens across 375, 430, 768, and desktop
  const keyScreens = ['home', 'today', 'profile-setup', 'learn', 'practice', 'settings', 'ai-coach', 'auth'];
  for (const vp of viewports.filter(v => v.name !== '390')) {
    for (const s of keyScreens) {
      const filename = `${s}_${vp.name}.png`;
      const dest = path.join(outDir, filename);
      const url = `http://localhost:5173/?screen=${s}&qa=1`;
      const cmd = `"${chromePath}" --headless=new --disable-gpu --virtual-time-budget=2000 --window-size=${vp.width},${vp.height} --screenshot="${dest}" "${url}"`;
      try {
        execSync(cmd, { stdio: 'pipe' });
        console.log(`[OK] Captured ${filename}`);
      } catch (err) {
        console.error(`[ERR] Failed ${filename}:`, err.message);
      }
    }
  }

  console.log('Finished capturing screenshots.');
}

run();
