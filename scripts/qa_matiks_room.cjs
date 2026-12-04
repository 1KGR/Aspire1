const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const outDir = 'D:\\Projects\\Aspire1\\artifacts_ui_qa';
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  console.log('--- 1. Navigating to Group Play (/room) ---');
  await page.goto('http://localhost:5173/?screen=group-play&qa=1', { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({ path: path.join(outDir, '12_matiks_room_group_play_hub.png') });
  console.log('Saved 12_matiks_room_group_play_hub.png');

  console.log('--- 2. Testing MORE popup menu ---');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const moreBtn = buttons.find(b => b.textContent && b.textContent.includes('MORE'));
    if (moreBtn) moreBtn.click();
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, '13_matiks_more_menu_popup.png') });
  console.log('Saved 13_matiks_more_menu_popup.png');

  // Close more menu
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const moreBtn = buttons.find(b => b.textContent && b.textContent.includes('MORE'));
    if (moreBtn) moreBtn.click();
  });
  await new Promise(r => setTimeout(r, 300));

  console.log('--- 3. Testing JOIN EXISTING ROOM modal ---');
  await page.click('[data-testid="join-existing-room-card"]');
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, '14_matiks_join_room_modal.png') });
  console.log('Saved 14_matiks_join_room_modal.png');

  // Cancel join modal
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const cancelBtn = buttons.find(b => b.textContent && b.textContent.trim() === 'Cancel');
    if (cancelBtn) cancelBtn.click();
  });
  await new Promise(r => setTimeout(r, 300));

  console.log('--- 4. Testing CREATE ROOM modal ---');
  await page.click('[data-testid="create-room-card"]');
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(outDir, '15_matiks_create_room_modal.png') });
  console.log('Saved 15_matiks_create_room_modal.png');

  console.log('--- 5. Entering Room Lobby ---');
  await page.click('[data-testid="create-and-enter-lobby-btn"]');
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: path.join(outDir, '16_matiks_room_lobby.png') });
  console.log('Saved 16_matiks_room_lobby.png');

  console.log('--- 6. Adding AI Bot and Starting Group Match ---');
  await page.click('[data-testid="add-ai-bot-btn"]');
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: path.join(outDir, '16b_matiks_room_lobby_with_bot.png') });
  console.log('Saved 16b_matiks_room_lobby_with_bot.png');

  await page.click('[data-testid="start-group-duel-btn"]');
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(outDir, '17_matiks_live_group_match.png') });
  console.log('Saved 17_matiks_live_group_match.png');

  // Answer a question in the match
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const optBtn = buttons.find(b => b.textContent && b.textContent.includes('72'));
    if (optBtn) optBtn.click();
  });
  await new Promise(r => setTimeout(r, 200));
  await page.screenshot({ path: path.join(outDir, '17b_matiks_group_match_correct_answer.png') });
  console.log('Saved 17b_matiks_group_match_correct_answer.png');

  console.log('--- 7. Navigating to ARENA tab ---');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const arenaBtn = buttons.find(b => b.textContent && b.textContent.includes('ARENA'));
    if (arenaBtn) arenaBtn.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, '18_matiks_arena_view.png') });
  console.log('Saved 18_matiks_arena_view.png');

  console.log('--- 8. Navigating to QUESTS tab ---');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const questsBtn = buttons.find(b => b.textContent && b.textContent.includes('QUESTS'));
    if (questsBtn) questsBtn.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, '19_matiks_quests_view.png') });
  console.log('Saved 19_matiks_quests_view.png');

  console.log('--- 9. Navigating to COMPETE tab ---');
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const competeBtn = buttons.find(b => b.textContent && b.textContent.includes('COMPETE'));
    if (competeBtn) competeBtn.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, '20_matiks_compete_view.png') });
  console.log('Saved 20_matiks_compete_view.png');

  await browser.close();
  console.log('All QA captures completed successfully!');
})();
