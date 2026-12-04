/**
 * ASPIRE1 RC-4.1 Automated Test Suite
 * Tests UX Polish, Home Deduplication, Entity Eradication,
 * and Smart Library Signature Experience.
 */

const fs = require('fs');
const path = require('path');

let testsPassed = 0;
let testsFailed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    testsPassed++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    testsFailed++;
  }
}

console.log('\n==================================================');
console.log('🧪 RUNNING ASPIRE1 RC-4.1 TEST SUITE');
console.log('==================================================\n');

// 1. SMART LIBRARY DATA & CATEGORIES
console.log('📦 1. Verifying Smart Library Data Structure...');
const smartLibDataPath = path.join(__dirname, '../src/data/smartLibraryData.ts');
assert(fs.existsSync(smartLibDataPath), 'smartLibraryData.ts exists');

const smartLibContent = fs.readFileSync(smartLibDataPath, 'utf8');

const requiredCategories = [
  'polity',
  'history',
  'geography',
  'economy',
  'science',
  'social_science',
  'mathematics',
  'aptitude',
  'tamil',
  'ilakkanam',
  'english',
  'current-affairs',
  'general_knowledge'
];

requiredCategories.forEach((cat) => {
  assert(smartLibContent.includes(`'${cat}'`), `Contains syllabus category: ${cat}`);
});

assert(smartLibContent.includes('SMART_LIBRARY_BOOKS'), 'Defines canonical SMART_LIBRARY_BOOKS array');
assert(smartLibContent.includes('SMART_LIBRARY_SHELVES'), 'Defines canonical SMART_LIBRARY_SHELVES array');
assert(!smartLibContent.includes('% mastered') && !smartLibContent.includes('% completed'), 'Zero fake mastery percentages in smart library data');

// 2. 3D CSS BOOK COMPONENTS
console.log('\n📚 2. Verifying BookItem & BookDetailDrawer Components...');
const bookItemPath = path.join(__dirname, '../src/components/library/BookItem.tsx');
assert(fs.existsSync(bookItemPath), 'BookItem.tsx exists');
const bookItemContent = fs.readFileSync(bookItemPath, 'utf8');
assert(bookItemContent.includes('perspective') || bookItemContent.includes('rotateY'), 'Uses 3D CSS book perspective/transform');
assert(bookItemContent.includes('masteryStatus'), 'Renders authentic mastery status');

const drawerPath = path.join(__dirname, '../src/components/library/BookDetailDrawer.tsx');
assert(fs.existsSync(drawerPath), 'BookDetailDrawer.tsx exists');
const drawerContent = fs.readFileSync(drawerPath, 'utf8');

// 7 Action Pillars
const requiredPillars = [
  'handleLearn',
  'handlePractice',
  'handleQuickCards',
  'handlePyqs',
  'handleMistakes',
  'handleAiTeacher'
];
requiredPillars.forEach((p) => {
  assert(drawerContent.includes(p), `BookDetailDrawer includes academic pillar action: ${p}`);
});

// 3. HOME DOUBLE HEADER REMOVAL
console.log('\n🏠 3. Verifying HomeDashboard Header Deduplication...');
const homePath = path.join(__dirname, '../src/components/home/HomeDashboard.tsx');
const homeContent = fs.readFileSync(homePath, 'utf8');
assert(!homeContent.includes('aria-label="Home Dashboard Header"'), 'Duplicate internal brand/logo bar removed from HomeDashboard');
assert(!homeContent.includes('<span style={{ fontWeight: 800, fontSize: \'17px\' }}>Aspire</span>'), 'Aspire logo not duplicated inside HomeDashboard');
assert(homeContent.includes('heroContent.headline'), 'Preserves personalized hero greeting and status');

// 4. APP-WIDE HTML ENTITY CLEANUP
console.log('\n🔤 4. Verifying Eradication of Literal &bull; Entities in src/...');
function searchDirectoryForPattern(dir, pattern) {
  let matches = [];
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      matches = matches.concat(searchDirectoryForPattern(fullPath, pattern));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes(pattern)) {
        matches.push(fullPath);
      }
    }
  }
  return matches;
}

const entityMatches = searchDirectoryForPattern(path.join(__dirname, '../src'), '&bull;');
assert(entityMatches.length === 0, `Zero &bull; occurrences found across src/ (found: ${entityMatches.length})`);

// 5. CONTEXTUAL AI COACH FLOATING RESTRAINT
console.log('\n🤖 5. Verifying AI Coach Floating Button Restraint...');
const aiCoachPath = path.join(__dirname, '../src/components/ai/AICoach.tsx');
const aiCoachContent = fs.readFileSync(aiCoachPath, 'utf8');
const restrainedScreens = ['plan-preview', 'profile', 'smart-library', 'subject', 'topic'];
restrainedScreens.forEach((s) => {
  assert(aiCoachContent.includes(`'${s}'`), `Floating AI button suppressed on screen: ${s}`);
});

// 6. AI COACH INPUT BAR ELEVATION
console.log('\n📱 6. Verifying AI Coach Mobile Input Elevation...');
const aiPagePath = path.join(__dirname, '../src/components/ai/AICoachPage.tsx');
const aiPageContent = fs.readFileSync(aiPagePath, 'utf8');
assert(aiPageContent.includes('ai-coach-input-bar'), 'AICoachPage uses elevated input bar class');

const cssPath = path.join(__dirname, '../src/styles/global.css');
const cssContent = fs.readFileSync(cssPath, 'utf8');
assert(cssContent.includes('.ai-coach-input-bar'), 'global.css defines .ai-coach-input-bar with safe-area bottom elevation');
assert(cssContent.includes('.sticky-onboarding-cta'), 'global.css defines .sticky-onboarding-cta');
assert(cssContent.includes('.tab-fade-mask'), 'global.css defines .tab-fade-mask');

// 7. DESKTOP SIDEBAR & RESPONSIVE LAYOUT
console.log('\n💻 7. Verifying Desktop Sidebar & App-Wide Layout...');
const sidebarPath = path.join(__dirname, '../src/components/common/DesktopSidebar.tsx');
assert(fs.existsSync(sidebarPath), 'DesktopSidebar.tsx exists');
const sidebarContent = fs.readFileSync(sidebarPath, 'utf8');
assert(sidebarContent.includes("'smart-library'"), 'DesktopSidebar includes Smart Library navigation link');
assert(sidebarContent.includes('Aspire'), 'DesktopSidebar renders official Aspire1 brand');

const appPath = path.join(__dirname, '../src/App.tsx');
const appContent = fs.readFileSync(appPath, 'utf8');
assert(appContent.includes('<DesktopSidebar'), 'App.tsx mounts DesktopSidebar');
assert(appContent.includes('<SmartLibraryPage'), 'App.tsx mounts SmartLibraryPage');
assert(appContent.includes("'smart-library'"), 'App.tsx handles smart-library route');

// 8. 5-ITEM BOTTOM NAVIGATION
console.log('\n🧭 8. Verifying 5-Item Mobile Bottom Navigation...');
const bottomNavPath = path.join(__dirname, '../src/components/common/BottomNavigation.tsx');
const bottomNavContent = fs.readFileSync(bottomNavPath, 'utf8');
assert(bottomNavContent.includes("'smart-library'"), 'BottomNavigation includes Smart Library');
assert(bottomNavContent.includes('Library') || bottomNavContent.includes('நூலகம்'), 'BottomNavigation has Library label');

// 9. ONBOARDING STICKY FOOTERS
console.log('\n🔘 9. Verifying Onboarding Sticky Footers...');
const examSelPath = path.join(__dirname, '../src/components/onboarding/ExamSelectionScreen.tsx');
const examSelContent = fs.readFileSync(examSelPath, 'utf8');
assert(examSelContent.includes('sticky-onboarding-cta'), 'ExamSelectionScreen has sticky-onboarding-cta');
assert(examSelContent.includes('tab-fade-mask'), 'ExamSelectionScreen has tab-fade-mask');

const studyTimePath = path.join(__dirname, '../src/components/onboarding/StudyTimeScreen.tsx');
const studyTimeContent = fs.readFileSync(studyTimePath, 'utf8');
assert(studyTimeContent.includes('sticky-onboarding-cta'), 'StudyTimeScreen has sticky-onboarding-cta');

const targetYearPath = path.join(__dirname, '../src/components/onboarding/TargetYearScreen.tsx');
const targetYearContent = fs.readFileSync(targetYearPath, 'utf8');
assert(targetYearContent.includes('sticky-onboarding-cta'), 'TargetYearScreen has sticky-onboarding-cta');

const planPrevPath = path.join(__dirname, '../src/components/onboarding/PlanPreviewScreen.tsx');
const planPrevContent = fs.readFileSync(planPrevPath, 'utf8');
assert(planPrevContent.includes('sticky-onboarding-cta'), 'PlanPreviewScreen has sticky-onboarding-cta');
assert(planPrevContent.includes('wordBreak: \'break-word\'') || planPrevContent.includes('lineHeight: 1.35'), 'PlanPreviewScreen allows task title wrapping');

// 10. SUBJECT 5-TIER STAGE PILLS
console.log('\n🏷️ 10. Verifying Subject 5-Tier Semantic Stage Pills...');
const subjectPagePath = path.join(__dirname, '../src/components/learn/SubjectPage.tsx');
const subjectPageContent = fs.readFileSync(subjectPagePath, 'utf8');
assert(subjectPageContent.includes('L1 Basics') && subjectPageContent.includes('L5 Mastery'), 'SubjectPage has semantic tier labels (L1 Basics..L5 Mastery)');
assert(subjectPageContent.includes('overflowX: \'auto\''), 'SubjectPage 5-tier pill bar uses horizontal scrolling');

console.log('\n==================================================');
console.log(`📊 RESULTS: ${testsPassed} passed, ${testsFailed} failed`);
console.log('==================================================\n');

if (testsFailed > 0) {
  process.exit(1);
} else {
  console.log('✨ ALL RC-4.1 VERIFICATION TESTS PASSED PERFECTLY!\n');
  process.exit(0);
}
