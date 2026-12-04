/**
 * Automated Verification Suite: Codédex-Style Mascot & Gamification Engine
 * Tests Arivu Mascot, Gamification Bar, Web Audio Synthesizer, and Quest System.
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('\n============================================================');
console.log('🧪 TESTING ASPIRE1 MASCOT, GAMIFICATION & TACTILE AUDIO');
console.log('============================================================\n');

let passedTests = 0;
let totalTests = 0;

function runTest(testName, fn) {
  totalTests++;
  try {
    fn();
    console.log(`  ✅ PASS: ${testName}`);
    passedTests++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${testName}`);
    console.error(`     Error: ${err.message}\n`);
  }
}

// 1. Verify Arcade Audio additions
runTest('arcadeAudioService exports levelUp, mascotChirp, and xpGain sound effects', () => {
  const filePath = path.resolve(__dirname, '../src/services/arcadeAudioService.ts');
  const content = fs.readFileSync(filePath, 'utf-8');
  assert(content.includes("'levelUp'"), 'Missing levelUp sound effect type');
  assert(content.includes("'mascotChirp'"), 'Missing mascotChirp sound effect type');
  assert(content.includes("'xpGain'"), 'Missing xpGain sound effect type');
  assert(content.includes('synthesizeLevelUp'), 'Missing synthesizeLevelUp implementation');
  assert(content.includes('synthesizeMascotChirp'), 'Missing synthesizeMascotChirp implementation');
  assert(content.includes('synthesizeXpGain'), 'Missing synthesizeXpGain implementation');
});

// 2. Verify Gamification Service
runTest('gamificationService has XP thresholds, Daily Quests, and Streak Shield logic', () => {
  const filePath = path.resolve(__dirname, '../src/services/gamificationService.ts');
  const content = fs.readFileSync(filePath, 'utf-8');
  assert(content.includes('Junior Aspirant'), 'Missing Junior Aspirant rank');
  assert(content.includes('VAO Track Aspirant'), 'Missing VAO Track Aspirant rank');
  assert(content.includes('Sub-Collector Track'), 'Missing Sub-Collector Track rank');
  assert(content.includes('District Collector Hall of Fame'), 'Missing District Collector Hall of Fame rank');
  assert(content.includes('addXp'), 'Missing addXp method');
  assert(content.includes('progressQuest'), 'Missing progressQuest method');
  assert(content.includes('triggerConfetti'), 'Missing triggerConfetti method');
});

// 3. Verify Mascot AI Flow Service
runTest('mascotAiService integrates Google Gemini flow with grounded Tamil curriculum fallback', () => {
  const filePath = path.resolve(__dirname, '../src/services/mascotAiService.ts');
  const content = fs.readFileSync(filePath, 'utf-8');
  assert(content.includes('askArivu'), 'Missing askArivu flow method');
  assert(content.includes('getContextWisdom'), 'Missing getContextWisdom method');
  assert(content.includes('திருக்குறள்'), 'Missing Thirukkural heritage fallback');
  assert(content.includes('GROUNDED_MENTOR_WISDOM'), 'Missing GROUNDED_MENTOR_WISDOM');
});

// 4. Verify Arivu Mascot Component
runTest('ArivuMascot component has Neo-Brutalist SVG, IAS Cap, Spectacles, and Speech Bubble', () => {
  const filePath = path.resolve(__dirname, '../src/components/mascot/ArivuMascot.tsx');
  const content = fs.readFileSync(filePath, 'utf-8');
  assert(content.includes('ArivuMascot'), 'Missing ArivuMascot export');
  assert(content.includes('arivu-avatar-button'), 'Missing mascot avatar button class');
  assert(content.includes('handleAskArivu'), 'Missing instant doubt asking handler');
  assert(content.includes('mascotState'), 'Missing animated mascotState');
  assert(content.includes('polygon'), 'Missing SVG mortarboard cap');
  assert(content.includes('0284C7'), 'Missing blue sovereign spectacles');
});

// 5. Verify GamificationBar Component
runTest('GamificationBar renders Level badge, XP bar, Streak flame, and Sound toggle', () => {
  const filePath = path.resolve(__dirname, '../src/components/mascot/GamificationBar.tsx');
  const content = fs.readFileSync(filePath, 'utf-8');
  assert(content.includes('GamificationBar'), 'Missing GamificationBar export');
  assert(content.includes('showQuests'), 'Missing daily quests toggle');
  assert(content.includes('handleToggleSound'), 'Missing sound effect toggle');
  assert(content.includes('floatingXp'), 'Missing floating XP badge indicator');
});

// 6. Verify Confetti Cannon Component
runTest('ConfettiCannon listens to custom celebration events without bundle weight', () => {
  const filePath = path.resolve(__dirname, '../src/components/mascot/ConfettiCannon.tsx');
  const content = fs.readFileSync(filePath, 'utf-8');
  assert(content.includes('ConfettiCannon'), 'Missing ConfettiCannon export');
  assert(content.includes('aspire1-trigger-confetti'), 'Missing confetti trigger event listener');
  assert(content.includes('requestAnimationFrame'), 'Missing high-performance canvas loop');
});

// 7. Verify App.tsx Integration
runTest('App.tsx wires the Confetti Cannon and Codédex Gamification Bar globally', () => {
  const appPath = path.resolve(__dirname, '../src/App.tsx');
  const appContent = fs.readFileSync(appPath, 'utf-8');
  assert(appContent.includes('<ConfettiCannon />'), 'App.tsx missing ConfettiCannon');
  assert(appContent.includes('<GamificationBar'), 'App.tsx missing GamificationBar');
});

console.log('\n------------------------------------------------------------');
console.log(`Results: ${passedTests}/${totalTests} tests passed (${Math.round((passedTests / totalTests) * 100)}%)`);
console.log('------------------------------------------------------------\n');

if (passedTests !== totalTests) {
  process.exit(1);
}
