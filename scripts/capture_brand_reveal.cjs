const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.resolve(__dirname, '..', 'screenshots', 'brand_reveal_responsive');
if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const VIEWPORTS = [
  { name: '375x812', width: 375, height: 812, device: 'mobile' },
  { name: '390x844', width: 390, height: 844, device: 'mobile' },
  { name: '430x932', width: 430, height: 932, device: 'mobile' },
  { name: '768x1024', width: 768, height: 1024, device: 'tablet' },
  { name: '1024x768', width: 1024, height: 768, device: 'tablet_landscape' },
  { name: '1280x720', width: 1280, height: 720, device: 'laptop' },
  { name: '1366x768', width: 1366, height: 768, device: 'laptop' },
  { name: '1440x900', width: 1440, height: 900, device: 'laptop' },
  { name: '1920x1080', width: 1920, height: 1080, device: 'desktop' },
  { name: '2560x1440', width: 2560, height: 1440, device: 'desktop_2k' },
  { name: '844x390', width: 844, height: 390, device: 'mobile_landscape' },
];

const TIMELINE_CAPTURES = [
  { time: 0.0, name: '01_t00_black_void', desc: '0.0s Black Void' },
  { time: 2.5, name: '02_t25_atmosphere', desc: '2.5s Atmosphere' },
  { time: 3.5, name: '03_t35_the_star', desc: '3.5s The Star' },
  { time: 5.5, name: '04_t55_hand_forms', desc: '5.5s Hand Formed / Reach Starts' },
  { time: 6.5, name: '05_t65_star_touch', desc: '6.5s Exact Star Touch Contact' },
  { time: 6.7, name: '06_t67_star_climax', desc: '6.7s Star Climax' },
  { time: 6.85, name: '07_t685_logo_reveal', desc: '6.85s Official Logo Begins Appearing' },
  { time: 7.35, name: '08_t735_logo_hold', desc: '7.35s Official Logo Fully Revealed' },
  { time: 9.0, name: '09_t90_logo_settled', desc: '9.0s Complete Official Logo Holds' },
];

async function capture() {
  console.log('Launching Chrome for Brand Reveal Responsive Hardening QA...');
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
    ],
  });

  const page = await browser.newPage();
  const summary = [];
  let totalChecks = 0;
  let passedChecks = 0;

  for (const vp of VIEWPORTS) {
    console.log(`\n======================================================`);
    console.log(`📱 Auditing Viewport: ${vp.name} (${vp.device} ${vp.width}x${vp.height})`);
    console.log(`======================================================`);
    await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 1 });

    for (const cap of TIMELINE_CAPTURES) {
      const url = `http://localhost:5174/?screen=brand-reveal&time=${cap.time}`;
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 15000 });

      // Allow logo canvas render
      await new Promise((r) => setTimeout(r, 200));

      // Inspect DOM metrics & containment
      const metrics = await page.evaluate(() => {
        const scrollW = document.documentElement.scrollWidth;
        const innerW = window.innerWidth;
        const scrollH = document.documentElement.scrollHeight;
        const innerH = window.innerHeight;
        const canvas = document.querySelector('canvas');
        const controls = document.querySelector('.brand-reveal-controls');

        let controlsRect = null;
        if (controls) {
          const r = controls.getBoundingClientRect();
          controlsRect = {
            top: r.top,
            bottom: r.bottom,
            left: r.left,
            right: r.right,
            width: r.width,
            height: r.height,
          };
        }

        return {
          hasHorizontalOverflow: scrollW > innerW + 1,
          hasAccidentalVerticalScroll: scrollH > innerH + 1,
          scrollW,
          innerW,
          scrollH,
          innerH,
          canvasAttached: Boolean(canvas),
          controlsVisible: Boolean(controls),
          controlsRect,
        };
      });

      totalChecks++;
      if (!metrics.hasHorizontalOverflow && !metrics.hasAccidentalVerticalScroll && metrics.canvasAttached) {
        passedChecks++;
      }

      const filename = `${vp.name}_${cap.name}.png`;
      const filePath = path.join(OUTPUT_DIR, filename);
      await page.screenshot({ path: filePath, fullPage: false });

      console.log(
        `📸 [${vp.name}] ${cap.desc} -> ${filename} ` +
        `(Overflow: ${metrics.hasHorizontalOverflow ? 'FAIL' : 'OK'}, ` +
        `Controls: ${metrics.controlsRect ? Math.round(metrics.controlsRect.width) + 'px' : 'none'})`
      );

      summary.push({
        viewport: vp.name,
        width: vp.width,
        height: vp.height,
        time: cap.time,
        step: cap.name,
        overflow: metrics.hasHorizontalOverflow,
        controlsWidth: metrics.controlsRect?.width,
        file: filename,
      });
    }
  }

  await browser.close();
  console.log('\n======================================================');
  console.log(`📊 RESPONSIVE QA SUMMARY: ${passedChecks}/${totalChecks} viewport checkpoints passed with zero overflow!`);
  console.log(`📁 All ${summary.length} screenshots saved in: ${OUTPUT_DIR}`);
  console.log('======================================================\n');
}

capture().catch((err) => {
  console.error('Capture failed:', err);
  process.exit(1);
});
