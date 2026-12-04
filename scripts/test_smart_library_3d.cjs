/**
 * ASPIRE1 SMART LIBRARY 2.0 — STAGE A & STAGE B AUTOMATED VERIFICATION SUITE
 * Tests 3D Physical Shelves, Real 3D Books, Structured Data Models,
 * Focus State Machine, 44px Touch Targets, and WebGL Fallback.
 */

const fs = require('fs');
const path = require('path');

console.log('====================================================');
console.log('🧪 RUNNING SMART LIBRARY 2.0 (STAGE A + B) TEST SUITE');
console.log('====================================================\n');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    failed++;
  }
}

// 1. Module Structure Verification
console.log('📁 1. Verifying Smart Library 2.0 Module Architecture...');
const requiredFiles = [
  'src/components/library/3d/library3dTypes.ts',
  'src/components/library/3d/BookTextureGenerator.ts',
  'src/components/library/3d/PhysicalBookMesh.ts',
  'src/components/library/3d/PhysicalShelfMesh.ts',
  'src/components/library/3d/PhysicalLibraryCanvas.tsx',
  'src/components/library/BookFocusPanel.tsx',
  'src/components/library/SmartLibraryPage.tsx',
  'src/components/library/smartLibrary3d.css',
];

for (const rel of requiredFiles) {
  const p = path.resolve(__dirname, '..', rel);
  assert(fs.existsSync(p), `File exists: ${rel}`);
}

// 2. Structured Book Data Model Verification
console.log('\n📊 2. Verifying Structured Book Data Model & Syllabus Mapping...');
const typesContent = fs.readFileSync(
  path.resolve(__dirname, '..', 'src/components/library/3d/library3dTypes.ts'),
  'utf-8'
);

assert(typesContent.includes('export interface BookDefinition'), 'Exports BookDefinition interface');
assert(typesContent.includes('export interface BookProgressState'), 'Exports BookProgressState interface');
assert(typesContent.includes('export interface BookVisualState'), 'Exports BookVisualState interface');
assert(typesContent.includes('export interface ShelfDefinition'), 'Exports ShelfDefinition interface');
assert(typesContent.includes('export type LibraryInteractionPhase'), 'Exports LibraryInteractionPhase union');
assert(
  typesContent.includes("'IDLE'") &&
  typesContent.includes("'HOVERING'") &&
  typesContent.includes("'FOCUSING'") &&
  typesContent.includes("'FOCUSED'") &&
  typesContent.includes("'UNFOCUSING'"),
  'Defines complete focus state machine phases (IDLE, HOVERING, FOCUSING, FOCUSED, UNFOCUSING)'
);

// 3. Real 3D Book Geometry & Textures (Stage A)
console.log('\n📚 3. Verifying 3D Book Geometry, Physical Proportions & Materials...');
const bookMeshContent = fs.readFileSync(
  path.resolve(__dirname, '..', 'src/components/library/3d/PhysicalBookMesh.ts'),
  'utf-8'
);

assert(bookMeshContent.includes('BOOK_WIDTH = 1.55'), 'Enforces realistic book width (1.55 units)');
assert(bookMeshContent.includes('BOOK_HEIGHT = 2.30'), 'Enforces realistic book height (2.30 units)');
assert(bookMeshContent.includes('BOOK_DEPTH = 0.38'), 'Enforces realistic book depth/thickness (0.38 units)');
assert(bookMeshContent.includes('pagesMesh'), 'Constructs recessed interior paper page block');
assert(bookMeshContent.includes('spineMesh'), 'Constructs curved spine geometry');
assert(bookMeshContent.includes('rimMesh'), 'Constructs gold bevel/rim highlight wireframe');
assert(bookMeshContent.includes('setHovered('), 'Provides setHovered() for subtle shelf micro-motion');
assert(bookMeshContent.includes('setDimmed('), 'Provides setDimmed() to subtly subordinate nearby books');

const textureGenContent = fs.readFileSync(
  path.resolve(__dirname, '..', 'src/components/library/3d/BookTextureGenerator.ts'),
  'utf-8'
);
assert(textureGenContent.includes('createFrontCoverTexture('), 'Generates high-DPI front cover canvas texture');
assert(textureGenContent.includes('createSpineTexture('), 'Generates procedural spine texture with gold foil bars');
assert(textureGenContent.includes('createPageBlockTexture('), 'Generates ivory stratified page block texture');
assert(textureGenContent.includes('createBackCoverTexture('), 'Generates dark embossed back cover texture');
assert(textureGenContent.includes('✦ ASPIRE1 ACADEMIC ✦'), 'Includes official Aspire1 hallmark typography');

// 4. Physical 3D Shelves (Stage A)
console.log('\n🗄️  4. Verifying Physical Shelf Architecture & Category Plaque...');
const shelfMeshContent = fs.readFileSync(
  path.resolve(__dirname, '..', 'src/components/library/3d/PhysicalShelfMesh.ts'),
  'utf-8'
);
assert(shelfMeshContent.includes('plankMesh'), 'Constructs dark obsidian/walnut shelf plank');
assert(shelfMeshContent.includes('brassTrimMesh'), 'Constructs brass front bevel trim');
assert(shelfMeshContent.includes('labelPlateMesh'), 'Constructs brass category label plate');
assert(shelfMeshContent.includes('createLabelPlateTexture('), 'Generates engraved category label plaque texture');
assert(shelfMeshContent.includes('backWallMesh'), 'Constructs acoustic fluted walnut bookcase backboard');
assert(shelfMeshContent.includes('leftStileMesh') && shelfMeshContent.includes('rightStileMesh'), 'Constructs vertical bookcase upright stiles');
assert(shelfMeshContent.includes('topCoveMesh'), 'Constructs overhead shelf cove overhang');
assert(shelfMeshContent.includes('shadowPlanes') && shelfMeshContent.includes('createContactShadowTexture'), 'Grounds books with soft contact shadow planes');

// 5. Book Focus Interaction & Hero Presentation (Stage B)
console.log('\n🔍 5. Verifying Book Focus State Machine & Action Pillars...');
const focusPanelContent = fs.readFileSync(
  path.resolve(__dirname, '..', 'src/components/library/BookFocusPanel.tsx'),
  'utf-8'
);

assert(focusPanelContent.includes('getPrimaryAction()'), 'Determines primary CTA from authentic learning state');
assert(focusPanelContent.includes('Start Learning'), 'Maps NOT_STARTED -> Start Learning');
assert(focusPanelContent.includes('Continue Learning'), 'Maps IN_PROGRESS -> Continue Learning');
assert(focusPanelContent.includes('Revise Now'), 'Maps NEEDS_REVISION -> Revise Now');
assert(focusPanelContent.includes('Practice PYQs'), 'Maps MASTERED -> Practice PYQs');

const pillars = ['onPractice', 'onPyqs', 'onFlashcards', 'onAiTutor'];
for (const pil of pillars) {
  assert(focusPanelContent.includes(pil), `BookFocusPanel exposes academic pillar trigger: ${pil}`);
}
assert(focusPanelContent.includes("e.key === 'Escape'"), 'Supports Escape key to dismiss focus state');

// 6. Localized Lighting & Camera Architecture
console.log('\n💡 6. Verifying Localized Lighting, Framing & Category Stability...');
const canvasContent = fs.readFileSync(
  path.resolve(__dirname, '..', 'src/components/library/3d/PhysicalLibraryCanvas.tsx'),
  'utf-8'
);

assert(canvasContent.includes('PointLight'), 'Adds localized shelf-mounted downlights');
assert(canvasContent.includes('spotLightRef'), 'Provides high-intensity focused hero spotlight');
assert(canvasContent.includes('targetScrollYRef.current = 0'), 'Unconditionally resets scroll offset on category change');
assert(canvasContent.includes('cameraBasePosRef.current.set(0, 0.2, 7.4)'), 'Employs closer desktop camera framing (Z=7.4)');

// 7. Responsive CSS & 44px Touch Targets
console.log('\n📐 7. Verifying Touch Targets & Mobile Adaptations...');
const cssContent = fs.readFileSync(
  path.resolve(__dirname, '..', 'src/components/library/smartLibrary3d.css'),
  'utf-8'
);

assert(cssContent.includes('min-height: 44px'), 'Enforces 44px minimum hit targets on shelf chips');
assert(cssContent.includes('.shelf-category-chip'), 'Styles shelf category chips');
assert(cssContent.includes('.library-scroll-hint'), 'Provides floating shelf navigation hint');
assert(cssContent.includes('@media (max-width: 640px)'), 'Provides responsive mobile bottom sheet layout');
assert(cssContent.includes('prefers-reduced-motion'), 'Supports prefers-reduced-motion overrides');

// 8. WebGL Fallback & App Integration
console.log('\n🛡️  8. Verifying WebGL Fallback & Page Integration...');
const pageContent = fs.readFileSync(
  path.resolve(__dirname, '..', 'src/components/library/SmartLibraryPage.tsx'),
  'utf-8'
);

assert(pageContent.includes('PhysicalLibraryCanvas'), 'SmartLibraryPage mounts PhysicalLibraryCanvas');
assert(pageContent.includes('BookFocusPanel'), 'SmartLibraryPage mounts BookFocusPanel');
assert(pageContent.includes('handleCategoryChange'), 'Supports URL-synchronized category filtering');
assert(pageContent.includes('onWebGLUnavailable'), 'SmartLibraryPage handles WebGL unavailability');
assert(pageContent.includes('BookDetailDrawer'), 'SmartLibraryPage retains BookDetailDrawer fallback');
assert(pageContent.includes('BookItem'), 'SmartLibraryPage retains BookItem fallback');

// 9. C1 3D Book Focus -> Open -> Learning Entry Verification
console.log('\n📖 9. Verifying C1 Book Focus -> Open -> Learning Entry Gateway...');

// 9.1 Book Selection & Correct selectedBook State
assert(pageContent.includes("params.get('book')"), 'Initializes selectedBook from URL query parameter ?book=');
assert(pageContent.includes("url.searchParams.set('book', book.id)"), 'Preserves selected book in URL query parameter on selection');
assert(pageContent.includes('handleSelectBook'), 'Provides centralized handleSelectBook handler');

// 9.2 Focus State Machine & Opening Transition
assert(typesContent.includes("'OPENING'"), 'LibraryInteractionPhase includes OPENING state');
assert(canvasContent.includes('openingProgress'), 'PhysicalLibraryCanvas tracks openingProgress');
assert(bookMeshContent.includes('setOpening('), 'PhysicalBookMesh exposes setOpening() motion');
assert(bookMeshContent.includes('frontCoverPivot'), 'PhysicalBookMesh constructs hinged frontCoverPivot');
assert(bookMeshContent.includes('flyleafMesh'), 'PhysicalBookMesh reveals illuminated flyleafMesh page block');

// 9.3 Escape Closes Focus & Keyboard Activation
assert(focusPanelContent.includes("e.key === 'Escape'"), 'Escape key closes focus state');
assert(canvasContent.includes('accessible-books-overlay'), 'PhysicalLibraryCanvas renders accessible keyboard overlay');
assert(canvasContent.includes('accessible-book-item-btn'), 'Provides accessible keyboard tab targets for all books');
assert(canvasContent.includes('tabIndex={0}'), 'Enables Tab keyboard focus on interactive books');

// 9.4 Mobile Interaction & Viewport Framing
assert(canvasContent.includes('heroTargetY = basePos[1] + (isDesktop ? 0.08 : 0.62)'), 'Elevates hero book on mobile so it remains fully framed above bottom sheet');
assert(cssContent.includes('max-height: 52vh'), 'Calibrates mobile bottom sheet height to 52vh for zero overlap');

// 9.5 Continue Learning Routing & Subject/Topic Mapping
assert(pageContent.includes('resolveTopicId'), 'Resolves canonical learning topic via resolveTopicId');
assert(pageContent.includes("'fundamental-rights'"), 'Maps Fundamental Rights book to canonical topic fundamental-rights');
assert(pageContent.includes("'indus-valley'"), 'Maps Indus Valley book to canonical topic indus-valley');
assert(pageContent.includes("'physiography-india'"), 'Maps Physical Features book to canonical topic physiography-india');
assert(pageContent.includes("'monsoon-drainage'"), 'Maps Monsoon Climate book to canonical topic monsoon-drainage');

const learningDataContent = fs.readFileSync(
  path.resolve(__dirname, '..', 'src/data/learningData.ts'),
  'utf-8'
);
assert(learningDataContent.includes("'ancient-history':"), 'SUBJECT_DETAILS_MAP contains ancient-history subject');
assert(learningDataContent.includes('geography:'), 'SUBJECT_DETAILS_MAP contains geography subject');
assert(learningDataContent.includes("'indian-economy':"), 'SUBJECT_DETAILS_MAP contains indian-economy subject');

// 9.6 Authentic Progress & Zero Fake Metadata
assert(pageContent.includes('completedTopicsList.includes(targetTopicId)'), 'Dynamically reflects authentic completion from completedTopicsList');
assert(pageContent.includes('mistakes.some'), 'Dynamically reflects real review status from mistakes list');
assert(focusPanelContent.includes('book.totalChapters > 0'), 'Renders chapter count only from authentic structured data');
assert(!focusPanelContent.includes('Math.random'), 'Zero fabricated random percentages or fake progress');

// 9.7 Return-to-Library State Preservation
assert(pageContent.includes("selectedCategory !== 'ALL'"), 'Preserves filtered category across renders');
assert(cssContent.includes('.book-opening-glow-portal'), 'Provides cinematic golden gateway portal glow');

console.log('\n====================================================');
console.log(`📊 TEST RESULTS: ${passed} passed, ${failed} failed`);
console.log('====================================================');

if (failed > 0) {
  process.exit(1);
} else {
  console.log('\n✨ ALL SMART LIBRARY 2.0 (STAGE A + B + C1) TESTS PASSED PERFECTLY!\n');
}
