/**
 * qa_study_ecosystem.cjs
 * Visual QA capture script across 5 target viewports:
 * - 1440x900 (Desktop)
 * - 1024x768 (Tablet Landscape)
 * - 768x1024 (Tablet Portrait)
 * - 390x844 (Modern Mobile)
 * - 375x812 (Compact Mobile)
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUTPUT_DIR = path.resolve(__dirname, '..', 'qa_screenshots', 'study_ecosystem');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const VIEWPORTS = [
  { name: '1440x900_desktop', width: 1440, height: 900 },
  { name: '1024x768_tablet_landscape', width: 1024, height: 768 },
  { name: '768x1024_tablet_portrait', width: 768, height: 1024 },
  { name: '390x844_mobile_modern', width: 390, height: 844 },
  { name: '375x812_mobile_compact', width: 375, height: 812 },
];

const SCENARIOS = [
  { id: 'home_learning_pulse', screen: 'home', desc: 'Home Dashboard with 3-Ring Learning Pulse' },
  { id: 'pyq_archive_overview', screen: 'pyq-archive', desc: 'Unit-Wise PYQ Archive (12 Canonical Units & Provenance)' },
  { id: 'pyq_archive_unit_filtered', screen: 'pyq-archive&unit=6A', desc: 'Unit 6A Indian Polity Filtered Archive' },
  { id: 'exam_mode_hall', screen: 'exam-mode', desc: 'Realistic Timed Exam Hall Simulator' },
  { id: 'practice_modes_hub', screen: 'practice', desc: 'Targeted Practice Hub with PYQ Archive & Exam Hall Cards' },
];

function capture(name, width, height, screenQuery) {
  return new Promise((resolve, reject) => {
    const filename = `${name}.png`;
    const outputPath = path.join(OUTPUT_DIR, filename);
    const url = `http://localhost:5173/?screen=${screenQuery}`;

    const args = [
      '--headless=new',
      '--disable-gpu',
      `--window-size=${width},${height}`,
      '--virtual-time-budget=2000',
      `--screenshot=${outputPath}`,
      url,
    ];

    console.log(`[QA Capture] ${name} (${width}x${height}) -> ${screenQuery}`);
    const proc = spawn(CHROME_PATH, args, { stdio: 'pipe' });

    const timeout = setTimeout(() => {
      proc.kill();
      if (fs.existsSync(outputPath)) {
        const stats = fs.statSync(outputPath);
        console.log(`  ✓ Saved ${filename} (${stats.size} bytes)`);
        resolve(outputPath);
      } else {
        reject(new Error(`Timeout capturing ${name}`));
      }
    }, 8000);

    proc.on('exit', (code) => {
      clearTimeout(timeout);
      if (fs.existsSync(outputPath)) {
        const stats = fs.statSync(outputPath);
        console.log(`  ✓ Saved ${filename} (${stats.size} bytes)`);
        resolve(outputPath);
      } else {
        reject(new Error(`Exit code ${code} for ${name}`));
      }
    });

    proc.on('error', (err) => {
      clearTimeout(timeout);
      reject(err);
    });
  });
}

async function runQA() {
  console.log('\n======================================================');
  console.log('📸 ASPIRE1 STUDY ECOSYSTEM CHROMIUM VISUAL QA');
  console.log('======================================================\n');

  for (const vp of VIEWPORTS) {
    console.log(`\n--- Viewport: ${vp.name} (${vp.width}x${vp.height}) ---`);
    for (const sc of SCENARIOS) {
      const filename = `${vp.name}_${sc.id}`;
      try {
        await capture(filename, vp.width, vp.height, sc.screen);
      } catch (err) {
        console.error(`  ✗ Error capturing ${filename}:`, err.message);
      }
    }
  }

  console.log('\n======================================================');
  console.log(`✨ Visual QA complete! Screenshots stored in:\n   ${OUTPUT_DIR}`);
  console.log('======================================================\n');
}

runQA();
