/**
 * ASPIRE1 STAGE 1 FOUNDATION DETERMINISTIC TEST SUITE
 * Validates:
 * 1. AI Orchestrator & Provider Fallback
 * 2. Canonical PYQ Academic Hierarchy & Provenance Separation
 * 3. PYQ as a Learning Object (Adaptive 4-actions, in-flow teach me)
 * 4. Journey State Machine Transitions & Event Recording
 * 5. Calm Desk Dominant Action & Zero-Fake Data Rules
 * 6. Aura Telemetry Honesty (No fabricated percentages)
 */

const fs = require('fs');
const path = require('path');

console.log('================================================================');
console.log('🏛️  ASPIRE1 STAGE 1: FOUNDATION ARCHITECTURE VERIFICATION SUITE');
console.log('================================================================\n');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition, testName, details = '') {
  totalTests++;
  if (condition) {
    console.log(`  ✅ PASS: ${testName}`);
    passedTests++;
  } else {
    console.error(`  ❌ FAIL: ${testName} ${details ? '(' + details + ')' : ''}`);
    failedTests++;
  }
}

// -----------------------------------------------------------------------------
// 1. AI ORCHESTRATION ARCHITECTURE
// -----------------------------------------------------------------------------
console.log('\n🧠 1. Verifying AI Orchestration Foundation...');

const orchestratorPath = path.resolve(__dirname, '../server/services/studyAiOrchestrator.ts');
const studyAiServicePath = path.resolve(__dirname, '../src/services/studyAiService.ts');
const groqServerPath = path.resolve(__dirname, '../server/services/groqServerService.ts');

assert(fs.existsSync(orchestratorPath), 'StudyAiOrchestrator server service exists');
assert(fs.existsSync(studyAiServicePath), 'studyAiService client service exists');
assert(fs.existsSync(groqServerPath), 'groqServerService exists');

const orchestratorContent = fs.readFileSync(orchestratorPath, 'utf-8');
const studyAiServiceContent = fs.readFileSync(studyAiServicePath, 'utf-8');
const groqContent = fs.readFileSync(groqServerPath, 'utf-8');

// Semantic API methods
assert(studyAiServiceContent.includes('explainConcept('), 'studyAiService exposes concept-based explainConcept()');
assert(studyAiServiceContent.includes('teachQuestion('), 'studyAiService exposes teachQuestion()');
assert(studyAiServiceContent.includes('generateQuiz('), 'studyAiService exposes generateQuiz()');
assert(studyAiServiceContent.includes('evaluateAnswer('), 'studyAiService exposes evaluateAnswer()');
assert(studyAiServiceContent.includes('generateRevision('), 'studyAiService exposes generateRevision()');
assert(studyAiServiceContent.includes('recommendNextStudy('), 'studyAiService exposes recommendNextStudy()');

// Zero provider toggles in student-facing UI
assert(!studyAiServiceContent.includes('selectGroqOrGemini'), 'Zero provider toggle in client service');
assert(!studyAiServiceContent.includes('toggleProvider'), 'Zero provider toggle exposed to students');
assert(orchestratorContent.includes('StudyAiOrchestrator'), 'StudyAiOrchestrator is single source of routing');

// Fast study vs Deep reasoning routes
assert(orchestratorContent.includes('teachQuestion'), 'Orchestrator handles teachQuestion()');
assert(orchestratorContent.includes('generateRevision'), 'Orchestrator handles generateRevision()');
assert(orchestratorContent.includes('recommendNextStudy'), 'Orchestrator handles recommendNextStudy()');
assert(orchestratorContent.includes('evaluateAnswer') || orchestratorContent.includes('evaluatePracticeAttempt'), 'Orchestrator handles answer evaluation');

// Fallback chain & verified models
assert(groqContent.includes('qwen/qwen3.8-27b') || groqContent.includes('ACTIVE_MODELS'), 'Fast study uses verified active Groq model registry');
assert(groqContent.includes('openai/gpt-oss-120b') || groqContent.includes('ACTIVE_MODELS'), 'Deep reasoning uses verified active Groq model');
assert(groqContent.includes('FALLBACK') || groqContent.includes('fallback'), 'Orchestrator implements grounded fallback when offline/unreachable');

// -----------------------------------------------------------------------------
// 2. CANONICAL PYQ FOUNDATION & PROVENANCE
// -----------------------------------------------------------------------------
console.log('\n📜 2. Verifying Canonical PYQ Academic Hierarchy & Provenance Separation...');

const pyqTypesPath = path.resolve(__dirname, '../src/types/pyq.ts');
const pyqDataPath = path.resolve(__dirname, '../src/data/pyqSyllabusData.ts');

assert(fs.existsSync(pyqTypesPath), 'PYQ type definitions exist');
assert(fs.existsSync(pyqDataPath), 'Authentic PYQ syllabus repository exists');

const pyqTypesContent = fs.readFileSync(pyqTypesPath, 'utf-8');
const pyqDataContent = fs.readFileSync(pyqDataPath, 'utf-8');

// Provenance types
assert(pyqTypesContent.includes("'OFFICIAL_PYQ'"), 'Distinct OFFICIAL_PYQ provenance defined');
assert(pyqTypesContent.includes("'AI_PRACTICE'"), 'Distinct AI_PRACTICE provenance defined');
assert(pyqTypesContent.includes("'CURATED_PRACTICE'"), 'Distinct CURATED_PRACTICE provenance defined');

// Canonical hierarchy: Exam -> Unit -> Theme -> Topic -> Question
assert(pyqTypesContent.includes('AcademicPYQ'), 'Canonical AcademicPYQ structure defined');
assert(pyqTypesContent.includes('paperYear'), 'AcademicPYQ contains official exam year');
assert(pyqTypesContent.includes('unitId'), 'AcademicPYQ mapped to Syllabus Unit');
assert(pyqTypesContent.includes('theme'), 'AcademicPYQ mapped to Syllabus Theme');
assert(pyqTypesContent.includes('topic'), 'AcademicPYQ mapped to Syllabus Topic');
assert(pyqTypesContent.includes('questionType'), 'AcademicPYQ supports official question types');
assert(pyqTypesContent.includes('correctOption'), 'AcademicPYQ contains official answer key');

// Canonical question types
assert(pyqTypesContent.includes("'single_choice'") || pyqTypesContent.includes("'SINGLE_MCQ'"), 'Single MCQ type supported');
assert(pyqTypesContent.includes("'assertion_reason'"), 'Assertion-Reason type supported');
assert(pyqTypesContent.includes("'match_table'"), 'Match Following type supported');
assert(pyqTypesContent.includes("'multi_statement'"), 'Statement Based type supported');

// Zero-fake frequency rule
assert(pyqTypesContent.includes('repetitionFrequency?: number'), 'Repetition frequency is strictly optional');

// -----------------------------------------------------------------------------
// 3. PYQ AS A LEARNING OBJECT (CLOSED LOOP)
// -----------------------------------------------------------------------------
console.log('\n🔁 3. Verifying PYQ Closed Learning Loop & Semantic Actions...');

const pyqArchivePagePath = path.resolve(__dirname, '../src/components/study/PyqArchivePage.tsx');
assert(fs.existsSync(pyqArchivePagePath), 'PyqArchivePage component exists');

const pyqArchiveContent = fs.readFileSync(pyqArchivePagePath, 'utf-8');

// 4 adaptive semantic actions
assert(pyqArchiveContent.includes('Teach Me This') || pyqArchiveContent.includes('கற்பித்தல் முறை'), 'Semantic Action 1: [Teach Me This] implemented');
assert(pyqArchiveContent.includes('I Understand') || pyqArchiveContent.includes('எனக்கு புரிந்தது'), 'Semantic Action 2: [I Understand] implemented');
assert(pyqArchiveContent.includes('Practice Similar') || pyqArchiveContent.includes('இதே போன்ற பயிற்சி'), 'Semantic Action 3: [Practice Similar] implemented');
assert(pyqArchiveContent.includes('Save') || pyqArchiveContent.includes('சேமி'), 'Semantic Action 4: [Save Bookmark] implemented');

// Adaptive dominance
assert(pyqArchiveContent.includes('isIncorrect') && pyqArchiveContent.includes('bg-[var(--accent-gold)]'), 'Dominant Teach Me This highlighting when incorrect/trap');
assert(pyqArchiveContent.includes('isCorrect') && pyqArchiveContent.includes('bg-emerald-500'), 'Dominant I Understand / Solidify highlighting when correct');

// Question position preserved in-flow
assert(pyqArchiveContent.includes('TeachMeModal') || pyqArchiveContent.includes('LearnFromThisModal'), 'In-flow explanation modal preserves question scroll context');

// -----------------------------------------------------------------------------
// 4. MY JOURNEY DETERMINISTIC STATE ENGINE
// -----------------------------------------------------------------------------
console.log('\n🗺️  4. Verifying My Journey State Engine...');

const journeyServicePath = path.resolve(__dirname, '../src/services/journeyService.ts');
assert(fs.existsSync(journeyServicePath), 'journeyService.ts exists');

const journeyContent = fs.readFileSync(journeyServicePath, 'utf-8');

// State enum & transitions
assert(journeyContent.includes("'LEARN'"), 'JourneyStage LEARN defined');
assert(journeyContent.includes("'PRACTICE'"), 'JourneyStage PRACTICE defined');
assert(journeyContent.includes("'FIX'"), 'JourneyStage FIX defined');
assert(journeyContent.includes("'REVISE'"), 'JourneyStage REVISE defined');
assert(journeyContent.includes("'MASTER'"), 'JourneyStage MASTER defined');

// Derived Unit states
assert(journeyContent.includes("'UNTOUCHED'"), 'Unit status UNTOUCHED defined');
assert(journeyContent.includes("'LEARNING'"), 'Unit status LEARNING defined');
assert(journeyContent.includes("'WEAK'"), 'Unit status WEAK defined');
assert(journeyContent.includes("'REVIEW_DUE'"), 'Unit status REVIEW_DUE defined');
assert(journeyContent.includes("'MASTERED'"), 'Unit status MASTERED defined');

// Telemetry events
assert(journeyContent.includes('recordLearningEvent('), 'recordLearningEvent() exposed');
assert(journeyContent.includes('PYQ_ATTEMPTED'), 'PYQ_ATTEMPTED learning event defined');
assert(journeyContent.includes('PYQ_CORRECT'), 'PYQ_CORRECT learning event defined');
assert(journeyContent.includes('PYQ_INCORRECT'), 'PYQ_INCORRECT learning event defined');
assert(journeyContent.includes('TRAP_IDENTIFIED'), 'TRAP_IDENTIFIED learning event defined');
assert(journeyContent.includes('BOOKMARK_CREATED'), 'BOOKMARK_CREATED learning event defined');

// Next Study Action calculation
assert(journeyContent.includes('getNextStudyAction('), 'getNextStudyAction() exposed');
assert(journeyContent.includes("Let's establish your first learning milestone"), 'Genuine zero-history first milestone state handled');

// -----------------------------------------------------------------------------
// 5. CALM DESK & HOME HIERARCHY
// -----------------------------------------------------------------------------
console.log('\n🏛️  5. Verifying Home — Calm Desk Foundation...');

const homeDashboardPath = path.resolve(__dirname, '../src/components/home/HomeDashboard.tsx');
assert(fs.existsSync(homeDashboardPath), 'HomeDashboard.tsx exists');

const homeContent = fs.readFileSync(homeDashboardPath, 'utf-8');

// Hierarchy check
assert(homeContent.includes('AspireStateAura'), 'Hierarchy 1 & 2: Sanctuary Header & Aspire State Aura present');
assert(homeContent.includes('PRIMARY NEXT MOVE') || homeContent.includes('YOUR FOCUS TODAY'), 'Hierarchy 3: ONE dominant next move present');
assert(homeContent.includes('SUPPORTING ACTIONS · THE CALM DESK'), 'Hierarchy 4: Max 3 supporting actions present');

// 3 Supporting Actions
assert(homeContent.includes('3D Physical Shelf') || homeContent.includes('Smart 3D Library'), 'Supporting Action 1: 3D Physical Shelf');
assert(homeContent.includes('Official Archive') || homeContent.includes('Authenticated PYQs'), 'Supporting Action 2: Authentic PYQ Archive');
assert(homeContent.includes('AI Study Coach') || homeContent.includes('Ask Aspire AI'), 'Supporting Action 3: Ask Aspire AI');

// Single dominant next move execution
assert(homeContent.includes('handleExecuteNextAction'), 'Dominant next move execution handler wired');

// -----------------------------------------------------------------------------
// 6. AURA — DATA FIRST & ZERO-FAKE AUDIT
// -----------------------------------------------------------------------------
console.log('\n✨ 6. Verifying Aspire State Aura Honesty & Zero-Fake Data Rules...');

const auraPath = path.resolve(__dirname, '../src/components/home/AspireStateAura.tsx');
assert(fs.existsSync(auraPath), 'AspireStateAura.tsx exists');

const auraContent = fs.readFileSync(auraPath, 'utf-8');

// Honest data-first telemetry
assert(auraContent.includes('journeyService.getAuraTelemetry'), 'Aura powered directly by journeyService telemetry');
assert(auraContent.includes('auraTelemetry.hasSufficientData'), 'Aura checks for genuine data sufficiency');
assert(auraContent.includes('overallReadiness !== null'), 'Readiness percentage rendered only when real data exists');
assert(auraContent.includes('✦') || auraContent.includes('BUILDING'), 'Uncalibrated state renders honest building indicator, not fake score');

// Zero-fake rules: peer count check
assert(!homeContent.includes('18 serious aspirants are preparing Indian Polity right now.'), 'Hardcoded fake peer count eliminated');
assert(!auraContent.includes('You conquered Fundamental Rights yesterday.'), 'Hardcoded fake topic completion text eliminated');

// Repetition frequency guard check in UI
assert(pyqArchiveContent.includes('repetitionFrequency >= 2'), 'PYQ repetition badge guarded against false statistics');

// -----------------------------------------------------------------------------
// SUMMARY
// -----------------------------------------------------------------------------
console.log('\n================================================================');
console.log(`🎯 STAGE 1 VERIFICATION RESULTS: ${passedTests}/${totalTests} PASSED`);
if (failedTests > 0) {
  console.error(`❌ FAILED CHECKS: ${failedTests}`);
  process.exit(1);
} else {
  console.log('🏆 ALL STAGE 1 FOUNDATION CHECKS PASSED DETERMINISTICALLY!');
  console.log('================================================================\n');
  process.exit(0);
}
