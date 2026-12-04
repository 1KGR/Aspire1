const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('============================================================');
console.log('🧪 TESTING ASPIRE1 CODÉDEX QUEST PLAYER & FLOW MEDIA ARCHITECTURE');
console.log('============================================================\n');

let pass = 0;
let fail = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${name}`);
    pass++;
  } catch (err) {
    console.error(`  ❌ FAIL: ${name}\n     ${err.message}`);
    fail++;
  }
}

// 1. Check public assets directory structure
test('Public assets directories created for all 4 realms and badges', () => {
  assert(fs.existsSync(path.join('public', 'assets', 'realms', 'polity')), 'Polity realm dir missing');
  assert(fs.existsSync(path.join('public', 'assets', 'realms', 'sangam')), 'Sangam realm dir missing');
  assert(fs.existsSync(path.join('public', 'assets', 'realms', 'aptitude')), 'Aptitude realm dir missing');
  assert(fs.existsSync(path.join('public', 'assets', 'realms', 'geography')), 'Geography realm dir missing');
  assert(fs.existsSync(path.join('public', 'assets', 'badges')), 'Badges dir missing');
  assert(fs.existsSync(path.join('public', 'assets', 'README.md')), 'Assets README missing');
});

// 2. RealmAssetService
test('RealmAssetService exports 4 core realms and fallback metadata', () => {
  const content = fs.readFileSync(path.join('src', 'services', 'realmAssetService.ts'), 'utf8');
  assert(content.includes("'polity'"), 'polity missing');
  assert(content.includes("'sangam'"), 'sangam missing');
  assert(content.includes("'aptitude'"), 'aptitude missing');
  assert(content.includes("'geography'"), 'geography missing');
  assert(content.includes('videoUrl'), 'videoUrl missing');
  assert(content.includes('imageUrl'), 'imageUrl missing');
});

// 3. RealmMediaBanner component
test('RealmMediaBanner has Google Flow video/image loader with retro SVG fallback', () => {
  const content = fs.readFileSync(path.join('src', 'components', 'plan', 'RealmMediaBanner.tsx'), 'utf8');
  assert(content.includes('<video'), 'video element missing');
  assert(content.includes('<img'), 'img element missing');
  assert(content.includes('renderFallbackSvg'), 'SVG fallback missing');
  assert(content.includes('FLOW READY'), 'Flow badge missing');
});

// 4. CodedexQuestPlayer component
test('CodedexQuestPlayer implements authentic Codédex dual-pane layout and arcade MCQ', () => {
  const content = fs.readFileSync(path.join('src', 'components', 'learn', 'CodedexQuestPlayer.tsx'), 'utf8');
  assert(content.includes('RealmMediaBanner'), 'RealmMediaBanner missing in Quest Player');
  assert(content.includes('GATEKEEPER CHALLENGE'), 'Gatekeeper Challenge missing');
  assert(content.includes('HISTORICAL PROLOGUE'), 'Historical Prologue missing');
  assert(content.includes('CONQUER QUEST & CLAIM XP'), 'Quest Conquer action missing');
  assert(content.includes('codedex-btn'), 'Codedex button styling missing');
});

// 5. App.tsx routes learning-session to CodedexQuestPlayer
test('App.tsx routes learning-session to CodedexQuestPlayer', () => {
  const content = fs.readFileSync(path.join('src', 'App.tsx'), 'utf8');
  assert(content.includes("import { CodedexQuestPlayer } from './components/learn/CodedexQuestPlayer';"), 'Import missing');
  assert(content.includes("case 'learning-session':\n        return <CodedexQuestPlayer />;"), 'Route missing');
});

// 6. DailyPlanPage incorporates RealmMediaBanner
test('DailyPlanPage embeds RealmMediaBanner in Active Realm header', () => {
  const content = fs.readFileSync(path.join('src', 'components', 'plan', 'DailyPlanPage.tsx'), 'utf8');
  assert(content.includes('RealmMediaBanner'), 'RealmMediaBanner missing in DailyPlanPage');
  assert(content.includes('realmId={selectedRealm}'), 'selectedRealm prop missing');
});

console.log('\n------------------------------------------------------------');
console.log(`Results: ${pass}/${pass + fail} tests passed (${Math.round((pass / (pass + fail)) * 100)}%)`);
console.log('------------------------------------------------------------\n');

if (fail > 0) process.exit(1);
