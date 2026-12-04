const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUTPUT_DIR = path.resolve(__dirname, '..', 'screenshots', 'smart-library');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

function capture(name, width, height, query = '') {
  return new Promise((resolve, reject) => {
    const outputPath = path.join(OUTPUT_DIR, `${name}.png`);
    const url = `http://localhost:5174/?screen=smart-library${query}`;
    const args = [
      '--headless=new',
      '--disable-gpu',
      '--enable-webgl',
      `--window-size=${width},${height}`,
      '--virtual-time-budget=2500',
      `--screenshot=${outputPath}`,
      url
    ];

    console.log(`[Capture] Starting ${name} (${width}x${height})...`);
    const proc = spawn(CHROME_PATH, args, { stdio: 'pipe' });

    const timeout = setTimeout(() => {
      proc.kill();
      if (fs.existsSync(outputPath)) {
        const stats = fs.statSync(outputPath);
        console.log(`[Capture] Finished ${name} (${stats.size} bytes)`);
        resolve(outputPath);
      } else {
        reject(new Error(`Timeout capturing ${name}`));
      }
    }, 10000);

    proc.on('exit', (code) => {
      clearTimeout(timeout);
      if (fs.existsSync(outputPath)) {
        const stats = fs.statSync(outputPath);
        console.log(`[Capture] Success ${name} (${stats.size} bytes)`);
        resolve(outputPath);
      } else {
        reject(new Error(`Exit code ${code}, file not found for ${name}`));
      }
    });

    proc.on('error', (err) => {
      clearTimeout(timeout);
      reject(err);
    });
  });
}

const VIEWPORTS = [
  { name: 'mobile_375x812_portrait', width: 375, height: 812 },
  { name: 'mobile_390x844_portrait', width: 390, height: 844 },
  { name: 'mobile_430x932_portrait', width: 430, height: 932 },
  { name: 'mobile_844x390_landscape', width: 844, height: 390 },
  { name: 'tablet_768x1024_portrait', width: 768, height: 1024 },
  { name: 'tablet_1024x768_landscape', width: 1024, height: 768 },
  { name: 'laptop_1280x720', width: 1280, height: 720 },
  { name: 'laptop_1366x768', width: 1366, height: 768 },
  { name: 'desktop_1440x900', width: 1440, height: 900 },
  { name: 'desktop_1920x1080', width: 1920, height: 1080 },
];

async function run() {
  console.log('[Capture Suite] Starting Smart Library 3D Visual Inspection captures...');

  // 1. Base 3D Shelf viewports
  for (const vp of VIEWPORTS) {
    try {
      await capture(`3d_shelves_${vp.name}`, vp.width, vp.height);
    } catch (err) {
      console.error(`Failed ${vp.name}:`, err.message);
    }
  }

  // 2. Category Filters (Testing Category Filter Bug fix & proper book grouping)
  try {
    await capture('category_filter_polity_4_books_1440x900', 1440, 900, '&category=polity');
    await capture('category_filter_history_3_books_1440x900', 1440, 900, '&category=history');
    await capture('category_filter_tamil_2_books_1440x900', 1440, 900, '&category=tamil-society');
  } catch (err) {
    console.error('Failed category filter capture:', err.message);
  }

  // 3. Focused Book (Stage B Hero state)
  try {
    await capture('stage_b_focused_book_desktop_1440x900', 1440, 900, '&book=book-fundamental-rights');
    await capture('stage_b_focused_book_mobile_390x844', 390, 844, '&book=book-fundamental-rights');
  } catch (err) {
    console.error('Failed Stage B capture:', err.message);
  }

  // 4. Accessible 2D view
  try {
    await capture('accessible_2d_grid_desktop_1440x900', 1440, 900, '&view=2d');
    await capture('accessible_2d_grid_mobile_390x844', 390, 844, '&view=2d');
  } catch (err) {
    console.error('Failed 2D grid capture:', err.message);
  }

  console.log('[Capture Suite] All captures complete!');
}

run();
