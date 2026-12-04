const puppeteer = require('puppeteer-core');

(async () => {
  console.log('🔊 Starting Real Chromium Web Audio Runtime Inspection...');
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--autoplay-policy=no-user-gesture-required', '--enable-gpu-rasterization']
  });

  const page = await browser.newPage();

  // Capture all browser console messages
  const consoleLogs = [];
  page.on('console', msg => consoleLogs.push(msg.text()));

  await page.goto('http://localhost:5174/?screen=brand-reveal', { waitUntil: 'networkidle0' });

  // 1. Initial State Check (should be muted by default)
  const initial = await page.evaluate(() => {
    const btn = document.querySelector('.brand-reveal-btn[aria-label="Unmute Sound"], .brand-reveal-btn[aria-label="Mute Sound"]');
    return {
      label: btn ? btn.getAttribute('aria-label') : null,
      text: btn ? btn.innerText.trim() : null
    };
  });
  console.log('1. Initial Audio State:', initial);

  // 2. Unmute and unlock gesture
  const unmuteBtn = await page.$('.brand-reveal-btn[aria-label="Unmute Sound"]');
  if (unmuteBtn) {
    await unmuteBtn.click();
    console.log('2. Clicked Unmute Sound button (user gesture triggered)');
  }
  await new Promise(r => setTimeout(r, 400));

  // 3. Inspect audio state after unmute
  const unmutedState = await page.evaluate(() => {
    const btn = document.querySelector('.brand-reveal-btn[aria-label="Mute Sound"]');
    return {
      label: btn ? btn.getAttribute('aria-label') : null,
      text: btn ? btn.innerText.trim() : null
    };
  });
  console.log('3. Post-unmute State:', unmutedState);

  // 4. Test Play/Pause toggle
  const playBtn = await page.$('.brand-reveal-btn[aria-label="Pause"], .brand-reveal-btn[aria-label="Play"]');
  if (playBtn) {
    await playBtn.click(); // Pause
    console.log('4. Clicked Pause button');
    await new Promise(r => setTimeout(r, 300));
    await playBtn.click(); // Resume
    console.log('5. Clicked Resume/Play button');
  }

  // 5. Test Scrubbing to Star Touch (6.40s) and advancing across touch & climax
  await page.evaluate(() => {
    const scrubber = document.querySelector('.brand-reveal-scrubber');
    if (scrubber) {
      scrubber.value = '6.40';
      scrubber.dispatchEvent(new Event('input', { bubbles: true }));
      scrubber.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
  console.log('6. Scrubbed to 6.40s (100ms before star touch)');

  // Let it play past star touch (6.50s), climax (6.70s), logo reveal (6.85s), and hold (7.35s)
  console.log('7. Listening to reveal progression from 6.40s through 7.50s...');
  await new Promise(r => setTimeout(r, 1500));

  // 6. Test Replay Reset
  const replayBtn = await page.$('.brand-reveal-btn[aria-label="Replay Animation"]');
  if (replayBtn) {
    await replayBtn.click();
    console.log('8. Clicked Replay button (reset to 0.0s)');
  }
  await new Promise(r => setTimeout(r, 600));

  const replayState = await page.evaluate(() => {
    const label = document.querySelector('.brand-reveal-time-label');
    return { time: label ? label.textContent.trim() : null };
  });
  console.log('9. Replay state:', replayState);

  await browser.close();

  console.log('\n--- Console Logs Captured ---');
  consoleLogs.forEach(log => console.log('  [Browser Console]:', log));
  console.log('✅ Real Chromium Web Audio Runtime Inspection Completed Successfully!');
})();
