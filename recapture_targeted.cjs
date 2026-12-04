const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.join(__dirname, 'qa_screenshots');
const screens = ['welcome', 'how-it-works', 'profile-setup', 'today', 'home', 'subject'];

const viewports = [
  { name: '390', width: 390, height: 844 },
  { name: 'desktop', width: 1280, height: 800 }
];

for (const s of screens) {
  for (const vp of viewports) {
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
console.log('Recapture finished.');
