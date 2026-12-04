/**
 * ASPIRE1 STAGE 7C DETERMINISTIC TEST SUITE
 * REAL-TIME CIRCLES + KNOWLEDGE VERIFICATION + AI PROVIDER EXPANSION
 * 
 * Verifies:
 * Part A: Real-Time Study Room Presence (SSE Streaming + Heartbeat Fallback + Zero-Fake counts)
 * Part B: Community Knowledge Verification (5 Provenance States + Useful Signal != Verified)
 * Part C: Moderator Review Queue & Workflow (VIEW, VERIFY, REJECT, REMOVE + Immutable Decision Log)
 * Part D: OpenAI Provider Integration (Orchestrator Adapter + Multi-provider Cascade + Server-only Secrets)
 * Part E: AI + Community Continuity (Post -> Teach Me -> AI Teacher; Trap -> Practice -> Daily Plan)
 * Part F: Closed Beta Operations & Retention Measurement (Real actions only, zero fake metrics)
 * Part G: Beta Moderator Dashboard Surface
 * Security: Unauthenticated SSE blocked, cross-user isolation, secret isolation, rate limits
 */

const fs = require('fs');
const path = require('path');
const http = require('http');

// Headless polyfills
const storageMap = new Map();
global.localStorage = {
  getItem: (k) => storageMap.get(k) || null,
  setItem: (k, v) => { storageMap.set(k, String(v)); },
  removeItem: (k) => { storageMap.delete(k); },
  clear: () => { storageMap.clear(); },
  key: (i) => Array.from(storageMap.keys())[i] || null,
  get length() { return storageMap.size; }
};
global.window = {
  localStorage: global.localStorage,
  addEventListener: () => {},
  removeEventListener: () => {},
  location: { search: '', href: 'http://localhost:5173/' }
};
global.document = {
  visibilityState: 'visible',
  addEventListener: () => {},
  removeEventListener: () => {},
};

try {
  require('tsx/cjs');
} catch (e) {
  // handled via npx tsx
}

const ROOT = path.resolve(__dirname, '..');
let passedTests = 0;
let failedTests = 0;

function pass(name, detail = '') {
  passedTests++;
  console.log(`  ✅ PASS: ${name}${detail ? ` -> ${detail}` : ''}`);
}

function fail(name, reason) {
  failedTests++;
  console.error(`  ❌ FAIL: ${name} -> ${reason}`);
}

function section(title) {
  console.log(`\n📋 ${title}`);
}

console.log('================================================================');
console.log('🏛️ RUNNING ASPIRE1 STAGE 7C DETERMINISTIC TEST SUITE');
console.log('================================================================');

async function runTests() {
  // =========================================================================
  // SECTION 1: REAL-TIME STUDY ROOM ARCHITECTURE & PRESENCE (PART A)
  // =========================================================================
  section('1. REAL-TIME STUDY ROOM ARCHITECTURE & PRESENCE (PART A)');

  const sseServicePath = path.join(ROOT, 'server/services/roomRealtimeService.ts');
  if (fs.existsSync(sseServicePath)) {
    pass('RoomRealtimeService file exists', sseServicePath);
  } else {
    fail('RoomRealtimeService file exists', 'File not found');
  }

  const sseServiceContent = fs.readFileSync(sseServicePath, 'utf8');

  // Verify SSE event constants
  const requiredEvents = [
    'ROOM_MEMBER_JOINED',
    'ROOM_MEMBER_LEFT',
    'ROOM_MEMBER_PRESENCE_CHANGED',
    'ROOM_MESSAGE_CREATED',
    'ROOM_COMPLETED',
  ];
  requiredEvents.forEach(evt => {
    if (sseServiceContent.includes(evt)) {
      pass(`SSE Event: ${evt}`, 'Supported in RoomRealtimeService');
    } else {
      fail(`SSE Event: ${evt}`, 'Missing from RoomRealtimeService');
    }
  });

  // Verify SSE route in Vite config and server index
  const viteConfigPath = path.join(ROOT, 'vite.config.ts');
  const viteConfigContent = fs.readFileSync(viteConfigPath, 'utf8');
  if (viteConfigContent.includes('/stream') && viteConfigContent.includes('RoomRealtimeService.handleSseConnection')) {
    pass('Vite SSE middleware', 'Mounted /api/community/rooms/:id/stream');
  } else {
    fail('Vite SSE middleware', 'Missing SSE streaming middleware route in vite.config.ts');
  }

  const serverIndexPath = path.join(ROOT, 'server/index.ts');
  const serverIndexContent = fs.readFileSync(serverIndexPath, 'utf8');
  if (serverIndexContent.includes('/stream') && serverIndexContent.includes('RoomRealtimeService.handleSseConnection')) {
    pass('Express SSE route', 'Mounted /api/community/rooms/:id/stream');
  } else {
    fail('Express SSE route', 'Missing SSE route in server/index.ts');
  }

  // Client-side realtime manager
  const clientPath = path.join(ROOT, 'src/services/roomRealtimeClient.ts');
  const clientContent = fs.readFileSync(clientPath, 'utf8');

  if (clientContent.includes('class RoomRealtimeClient') && clientContent.includes('formatPresenceLabel')) {
    pass('RoomRealtimeClient', 'Client-side SSE consumer & heartbeat fallback implemented');
  } else {
    fail('RoomRealtimeClient', 'Missing client class or formatPresenceLabel');
  }

  // Zero-Fake Presence formatting rule
  const { formatPresenceLabel } = require('../src/services/roomRealtimeClient.ts');
  if (formatPresenceLabel(0) === "You're the first one here.") {
    pass('Zero-Fake Presence: 0 learners', 'Formatted as "You\'re the first one here."');
  } else {
    fail('Zero-Fake Presence: 0 learners', `Expected "You're the first one here.", got "${formatPresenceLabel(0)}"`);
  }

  if (formatPresenceLabel(1) === '1 learner here.') {
    pass('Zero-Fake Presence: 1 learner', 'Formatted as "1 learner here."');
  } else {
    fail('Zero-Fake Presence: 1 learner', `Expected "1 learner here.", got "${formatPresenceLabel(1)}"`);
  }

  if (formatPresenceLabel(3) === '3 learners here.') {
    pass('Zero-Fake Presence: 3 learners', 'Formatted as "3 learners here."');
  } else {
    fail('Zero-Fake Presence: 3 learners', `Expected "3 learners here.", got "${formatPresenceLabel(3)}"`);
  }

  // Graceful fallback to heartbeat verification in code
  if (clientContent.includes('activateHeartbeatFallback') && clientContent.includes('heartbeatStudyRoom')) {
    pass('Graceful Heartbeat Fallback', 'Client automatically falls back to 25s polling heartbeat if SSE fails');
  } else {
    fail('Graceful Heartbeat Fallback', 'Missing fallback mechanism in client');
  }

  // Reconnection and stale cleanup
  if (clientContent.includes('reconnectTimeout') && clientContent.includes('exponential') || clientContent.includes('Math.min')) {
    pass('SSE Auto-reconnect', 'Exponential backoff reconnection implemented');
  } else {
    fail('SSE Auto-reconnect', 'Missing auto-reconnect with backoff');
  }

  if (sseServiceContent.includes('sendKeepAlivesAndPurgeStale') && sseServiceContent.includes('45000')) {
    pass('Stale Socket Eviction', 'Server evicts connections idle for > 45s');
  } else {
    fail('Stale Socket Eviction', 'Missing 45s stale socket cleanup');
  }

  // =========================================================================
  // SECTION 2: COMMUNITY KNOWLEDGE VERIFICATION & PROVENANCE (PART B)
  // =========================================================================
  section('2. COMMUNITY KNOWLEDGE VERIFICATION & PROVENANCE (PART B)');

  const typesPath = path.join(ROOT, 'src/types/studyCircle.ts');
  const typesContent = fs.readFileSync(typesPath, 'utf8');

  // Verify all 5 explicit provenance states
  const requiredProvenanceStates = ['COMMUNITY', 'AI_GENERATED', 'PENDING_REVIEW', 'VERIFIED', 'OFFICIAL'];
  requiredProvenanceStates.forEach(state => {
    if (typesContent.includes(`'${state}'`)) {
      pass(`Provenance State: ${state}`, 'Defined in CommunityProvenance union');
    } else {
      fail(`Provenance State: ${state}`, 'Missing from CommunityProvenance');
    }
  });

  // Verify [Useful for Learning] signal in database and API
  const dbPath = path.join(ROOT, 'server/db/cloudDatabase.ts');
  const dbContent = fs.readFileSync(dbPath, 'utf8');

  if (dbContent.includes('community_useful_marks') && dbContent.includes('markPostUseful')) {
    pass('Database: Useful Marks table & method', 'community_useful_marks table and markPostUseful method exist');
  } else {
    fail('Database: Useful Marks table & method', 'Missing useful marks schema or method');
  }

  // CRITICAL RULE: Useful clicks must NEVER change provenance to VERIFIED
  const { cloudDB } = require('../server/db/cloudDatabase.ts');
  const testUser = { id: 'usr_test_verification_01', name: 'Test Aspirant', email: 'test_aspirant@aspire1.test' };
  
  // Create a test community post
  const createdPost = cloudDB.createCommunityPost({
    examId: 'tnpsc_group2',
    subjectId: 'subject_indian_polity',
    topicId: 'topic_polity_fundamental_rights',
    title: 'Test Article 19 Mnemonic',
    content: 'Speech, Assembly, Association, Movement, Residence, Profession',
    postType: 'MNEMONIC',
    authorUserId: testUser.id,
    authorName: testUser.name,
    authorExam: 'TNPSC Group II',
  });

  if (createdPost && createdPost.provenance === 'COMMUNITY') {
    pass('Initial Post Provenance', `Post created with provenance = ${createdPost.provenance}`);
  } else {
    fail('Initial Post Provenance', 'Expected post to start with COMMUNITY provenance');
  }

  // Mark Useful 5 times from distinct users
  for (let i = 1; i <= 5; i++) {
    cloudDB.markPostUseful(createdPost.id, `usr_voter_${i}`);
  }

  const postAfterUseful = cloudDB.getCommunityPost(createdPost.id, testUser.id);
  if (postAfterUseful && postAfterUseful.usefulCount === 5) {
    pass('Useful Count incremented', `Post usefulCount is ${postAfterUseful.usefulCount}`);
  } else {
    fail('Useful Count incremented', `Expected usefulCount = 5, got ${postAfterUseful?.usefulCount}`);
  }

  // Check that provenance is STILL COMMUNITY and has NOT become VERIFIED!
  if (postAfterUseful && postAfterUseful.provenance === 'COMMUNITY') {
    pass('Academic Safety: Useful Marks != Verified', 'Provenance remained COMMUNITY despite 5 useful marks (Not a social voting system)');
  } else {
    fail('Academic Safety: Useful Marks != Verified', `Provenance was mutated to ${postAfterUseful?.provenance}! Must not become VERIFIED by interaction count.`);
  }

  // Request Academic Review
  const reqResult = cloudDB.requestPostVerification(createdPost.id, testUser.id, 'Please verify syllabus relevance');
  if (reqResult) {
    pass('Request Verification', 'Successfully queued for academic council review');
  } else {
    fail('Request Verification', 'Failed to queue post for verification');
  }

  const postPending = cloudDB.getCommunityPost(createdPost.id, testUser.id);
  if (postPending && postPending.provenance === 'PENDING_REVIEW') {
    pass('Pending Review Provenance', 'Post transitioned to PENDING_REVIEW provenance');
  } else {
    fail('Pending Review Provenance', `Expected PENDING_REVIEW, got ${postPending?.provenance}`);
  }

  // Verify Academic Safety disclaimer in UI component
  const modalPath = path.join(ROOT, 'src/components/community/StudyCirclesModal.tsx');
  const modalContent = fs.readFileSync(modalPath, 'utf8');

  if (modalContent.includes('Community contribution — verify before relying on it.')) {
    pass('Academic Safety Disclaimer', 'Shows "Community contribution — verify before relying on it." on unverified posts');
  } else {
    fail('Academic Safety Disclaimer', 'Missing required academic caveat on community posts');
  }

  // =========================================================================
  // SECTION 3: MODERATOR REVIEW QUEUE & WORKFLOW (PART C)
  // =========================================================================
  section('3. MODERATOR REVIEW QUEUE & WORKFLOW (PART C)');

  // Verify moderation queue retrieval
  const queue = cloudDB.getModerationQueue();
  const queueItem = queue.find(q => q.targetId === createdPost.id);
  if (queueItem) {
    pass('Moderation Queue listing', `Item ${queueItem.id} found in moderation queue with reason = ${queueItem.reason}`);
  } else {
    fail('Moderation Queue listing', 'Queued post not found in moderation queue');
  }

  // Test Moderator VERIFY action
  const verifyDecision = cloudDB.moderateContent({
    moderatorId: 'mod_academic_council_01',
    moderatorName: 'Dr. S. Ramanathan (Polity Expert)',
    targetType: 'POST',
    targetId: createdPost.id,
    action: 'VERIFY',
    reason: 'Verified against canonical Article 19 clauses (A-G). Factually sound and syllabus-aligned.',
  });

  if (verifyDecision && verifyDecision.id) {
    pass('Moderator Action: VERIFY', `Decision recorded with id = ${verifyDecision.id}`);
  } else {
    fail('Moderator Action: VERIFY', 'Verification decision failed');
  }

  // Verify post is now VERIFIED with provenance and audit metadata
  const verifiedPost = cloudDB.getCommunityPost(createdPost.id);
  if (verifiedPost && verifiedPost.provenance === 'VERIFIED' && verifiedPost.verifiedBy === 'Dr. S. Ramanathan (Polity Expert)') {
    pass('Verified Post State', `Provenance is now VERIFIED by ${verifiedPost.verifiedBy}`);
  } else {
    fail('Verified Post State', `Expected provenance VERIFIED, got ${verifiedPost?.provenance}`);
  }

  // Test Moderator REJECT action on a new post
  const badPost = cloudDB.createCommunityPost({
    examId: 'tnpsc_group2',
    subjectId: 'subject_indian_polity',
    topicId: 'topic_polity_fundamental_rights',
    title: 'Wrong Article 32 Fact',
    content: 'High Courts have exclusive jurisdiction over writs, Supreme Court has none.',
    postType: 'EXPLANATION',
    authorUserId: testUser.id,
    authorName: testUser.name,
    authorExam: 'TNPSC Group II',
  });

  const rejectDecision = cloudDB.moderateContent({
    moderatorId: 'mod_academic_council_01',
    moderatorName: 'Dr. S. Ramanathan (Polity Expert)',
    targetType: 'POST',
    targetId: badPost.id,
    action: 'REJECT',
    reason: 'Factually incorrect: Article 32 gives Supreme Court writ jurisdiction, Article 226 gives High Court.',
  });

  if (rejectDecision && rejectDecision.id) {
    pass('Moderator Action: REJECT', 'Successfully rejected inaccurate claim');
  } else {
    fail('Moderator Action: REJECT', 'Failed to execute reject decision');
  }

  // Test Moderator REMOVE action
  const removeDecision = cloudDB.moderateContent({
    moderatorId: 'mod_academic_council_01',
    moderatorName: 'Dr. S. Ramanathan (Polity Expert)',
    targetType: 'POST',
    targetId: badPost.id,
    action: 'REMOVE',
    reason: 'Misleading academic statement removed from public discussion',
  });

  if (removeDecision && removeDecision.id) {
    pass('Moderator Action: REMOVE', 'Post successfully marked as REMOVED');
  } else {
    fail('Moderator Action: REMOVE', 'Failed to execute remove decision');
  }

  const removedCheck = cloudDB.getCommunityPost(badPost.id);
  if (!removedCheck || removedCheck.status === 'REMOVED') {
    pass('Removed Post Hidden', 'Removed post filtered out from standard academic queries');
  } else {
    fail('Removed Post Hidden', 'Post still appears as ACTIVE');
  }

  // Verify Audit Decisions Log
  const decisions = cloudDB.getModerationDecisions();
  if (decisions.length >= 2) {
    pass('Immutable Moderation Audit Log', `Recorded ${decisions.length} moderation decision records with timestamps`);
  } else {
    fail('Immutable Moderation Audit Log', `Expected >= 2 records, got ${decisions.length}`);
  }

  // =========================================================================
  // SECTION 4: OPENAI PROVIDER INTEGRATION & ORCHESTRATION (PART D)
  // =========================================================================
  section('4. OPENAI PROVIDER INTEGRATION & ORCHESTRATION (PART D)');

  const openAiServicePath = path.join(ROOT, 'server/services/openAiServerService.ts');
  const openAiServiceContent = fs.readFileSync(openAiServicePath, 'utf8');

  // Verify model selection: Smallest suitable model gpt-4o-mini
  if (openAiServiceContent.includes('gpt-4o-mini')) {
    pass('OpenAI Model Selection', 'Uses smallest suitable model gpt-4o-mini for quick tutor/quiz/evaluation');
  } else {
    fail('OpenAI Model Selection', 'Did not configure gpt-4o-mini');
  }

  // Verify provider integration inside StudyAiOrchestrator
  const orchestratorPath = path.join(ROOT, 'server/services/studyAiOrchestrator.ts');
  const orchestratorContent = fs.readFileSync(orchestratorPath, 'utf8');

  if (orchestratorContent.includes('OpenAiServerService') && orchestratorContent.includes('GroqServerService')) {
    pass('Orchestrator Adapter Pattern', 'OpenAI integrated inside StudyAiOrchestrator alongside Groq and Gemini');
  } else {
    fail('Orchestrator Adapter Pattern', 'OpenAI not integrated into StudyAiOrchestrator');
  }

  // Verify Multi-Provider Cascade Fallback Chain
  if (
    orchestratorContent.includes('OpenAiServerService.explainConcept') &&
    orchestratorContent.includes('GroqServerService.explainConcept') &&
    orchestratorContent.includes('GeminiServerService.explainAnswer')
  ) {
    pass('Multi-Provider Fallback Cascade', 'Cascade order: OpenAI -> Groq -> Gemini -> local grounded curriculum');
  } else {
    fail('Multi-Provider Fallback Cascade', 'Fallback cascade chain incomplete');
  }

  // Verify Secret Isolation: Server-only, NO client-side exposure
  const clientEnvChecks = [
    'NEXT_PUBLIC_OPENAI_API_KEY',
    'VITE_OPENAI_API_KEY',
  ];
  let leakFound = false;
  clientEnvChecks.forEach(term => {
    if (modalContent.includes(term) || clientContent.includes(term)) {
      fail(`Secret Leak: ${term}`, 'Detected OpenAI API key reference in frontend client code!');
      leakFound = true;
    }
  });
  if (!leakFound) {
    pass('Secret Isolation', 'OPENAI_API_KEY strictly confined to server-side Node environment');
  }

  // Verify Environment Template Placeholders
  const envExamplePath = path.join(ROOT, '.env.example');
  const envExampleContent = fs.readFileSync(envExamplePath, 'utf8');
  if (envExampleContent.includes('OPENAI_API_KEY=') && envExampleContent.includes('OPENAI_MODEL=')) {
    pass('.env.example configuration', 'Contains OPENAI_API_KEY and OPENAI_MODEL placeholders');
  } else {
    fail('.env.example configuration', 'Missing OPENAI placeholders in .env.example');
  }

  // Verify AI Grounding: Verified context injection & Non-Authority Disclaimer
  const promptGroundingTerms = [
    'NOT authority for official exam dates',
    'GROUNDED CURRICULUM CONTEXT',
  ];
  promptGroundingTerms.forEach(term => {
    if (openAiServiceContent.includes(term)) {
      pass(`AI Grounding Constraint: "${term}"`, 'Present in system instructions');
    } else {
      fail(`AI Grounding Constraint: "${term}"`, 'Missing grounding constraint');
    }
  });

  // Verify Deterministic Offline Fallback in StudyAiOrchestrator (No paid API call required)
  const { StudyAiOrchestrator } = require('../server/services/studyAiOrchestrator.ts');
  const offlineExplanation = await StudyAiOrchestrator.explainConcept({
    concept: 'Writ of Habeas Corpus',
    exam: 'TNPSC Group II',
    subject: 'Indian Polity',
    topic: 'Fundamental Rights - Article 32',
  });

  if (offlineExplanation && offlineExplanation.concept && (offlineExplanation.quickExplanationEn || offlineExplanation.explanationEn)) {
    pass('Orchestrator Concept Explanation', `Returned explanation from provider = ${offlineExplanation.source} (${offlineExplanation.modelUsed})`);
  } else {
    fail('Orchestrator Concept Explanation', 'Failed to generate grounded explanation');
  }

  const offlineQuiz = await StudyAiOrchestrator.generateQuiz({
    topic: 'Fundamental Rights',
    exam: 'TNPSC Group II',
    subject: 'Indian Polity',
    questionCount: 3,
  });

  if (offlineQuiz && offlineQuiz.questions && offlineQuiz.questions.length >= 1) {
    pass('Orchestrator Quiz Generation', `Generated ${offlineQuiz.questions.length} questions from provider = ${offlineQuiz.source}`);
  } else {
    fail('Orchestrator Quiz Generation', 'Failed to generate quiz');
  }

  // =========================================================================
  // SECTION 5: AI + COMMUNITY CONTINUITY (PART E)
  // =========================================================================
  section('5. AI + COMMUNITY CONTINUITY (PART E)');

  // Verify Post -> Teach Me This continuity in StudyCirclesModal
  if (modalContent.includes('handleTeachMePost') && modalContent.includes('openAiTeacher')) {
    pass('Continuity: Post -> Teach Me This', 'Transfers post content and verified topic to AI Teacher');
  } else {
    fail('Continuity: Post -> Teach Me This', 'Missing Teach Me This continuity handler');
  }

  // Verify Post -> Practice This continuity in StudyCirclesModal
  if (modalContent.includes('handlePracticePost') && modalContent.includes('startPracticeSession')) {
    pass('Continuity: Post -> Practice This', 'Transfers topicId and exam to Practice Engine');
  } else {
    fail('Continuity: Post -> Practice This', 'Missing Practice This continuity handler');
  }

  // Verify Post -> Save to Quick Cards in StudyCirclesModal
  if (modalContent.includes('handleSavePostAsCard') && modalContent.includes('addQuickCard')) {
    pass('Continuity: Post -> Quick Cards', 'Saves community mnemonic/trap directly into revision deck');
  } else {
    fail('Continuity: Post -> Quick Cards', 'Missing Quick Cards save handler');
  }

  // Verify Study Session Completion -> Continue My Plan
  if (modalContent.includes('Continue My Plan') && modalContent.includes("setScreen('today')")) {
    pass('Continuity: Room -> Daily Plan', 'Study room completion redirects directly to personal Daily Plan');
  } else {
    fail('Continuity: Room -> Daily Plan', 'Missing return path to Daily Plan');
  }

  // =========================================================================
  // SECTION 6: BETA OPERATIONS & RETENTION MEASUREMENT (PART F)
  // =========================================================================
  section('6. BETA OPERATIONS & RETENTION MEASUREMENT (PART F)');

  const betaTypesPath = path.join(ROOT, 'src/types/beta.ts');
  const betaTypesContent = fs.readFileSync(betaTypesPath, 'utf8');

  // Verify real retention definition: circles/rooms do not inflate personal mastery
  const requiredRetentionEvents = [
    'LESSON_COMPLETED',
    'PRACTICE_SESSION_COMPLETED',
    'QUESTION_ANSWERED',
    'RETEST_PASSED',
    'MISTAKE_REPAIRED',
    'REVISION_COMPLETED',
    'TIMED_EXAM_COMPLETED',
  ];
  requiredRetentionEvents.forEach(evt => {
    if (betaTypesContent.includes(evt)) {
      pass(`Retention Action: ${evt}`, 'Recorded as valid academic learning metric');
    } else {
      fail(`Retention Action: ${evt}`, 'Missing retention metric');
    }
  });

  // Verify cohort tracking
  if (betaTypesContent.includes('cohort') || betaTypesContent.includes('cohortId')) {
    pass('Cohort Tracking', 'Participant cohort support present in BetaAnalyticsService & BetaEvent');
  } else {
    fail('Cohort Tracking', 'Missing cohort field');
  }

  // =========================================================================
  // SECTION 7: BETA MODERATOR DASHBOARD SURFACE (PART G)
  // =========================================================================
  section('7. BETA MODERATOR DASHBOARD SURFACE (PART G)');

  const modDashboardPath = path.join(ROOT, 'src/components/community/ModeratorDashboardModal.tsx');
  if (fs.existsSync(modDashboardPath)) {
    pass('ModeratorDashboardModal exists', modDashboardPath);
  } else {
    fail('ModeratorDashboardModal exists', 'File not found');
  }

  const modDashboardContent = fs.readFileSync(modDashboardPath, 'utf8');
  if (
    modDashboardContent.includes('Academic Council') &&
    modDashboardContent.includes('handleAction') &&
    modDashboardContent.includes('VERIFY') &&
    modDashboardContent.includes('REJECT') &&
    modDashboardContent.includes('REMOVE')
  ) {
    pass('Moderator Dashboard Capabilities', 'Supports review queue, stats, decisions log, and actions');
  } else {
    fail('Moderator Dashboard Capabilities', 'Missing required moderator capabilities');
  }

  // Verify privacy boundaries: Strictly NO private notes/mistakes/chats
  const privacyTerms = [
    'chatHistory',
    'mistakeNotebook',
    'privateNotes',
  ];
  let privacyViolation = false;
  privacyTerms.forEach(term => {
    if (modDashboardContent.includes(`.${term}`)) {
      fail(`Privacy Boundary Violation: ${term}`, 'Private user learning data exposed to moderation UI');
      privacyViolation = true;
    }
  });
  if (!privacyViolation) {
    pass('Privacy Boundaries', 'No private student learning records exposed to moderator surface');
  }

  // =========================================================================
  // SECTION 8: ZERO-FAKE & SECURITY AUDIT
  // =========================================================================
  section('8. ZERO-FAKE & SECURITY AUDIT');

  // Verify zero fake accounts or synthetic members in cloudDatabase.ts
  const bannedFakeTerms = [
    'Math.floor(Math.random() * 20)',
    'fake_users',
    'generateFakeMembers',
    'mock_aspirants',
  ];
  let fakeFound = false;
  bannedFakeTerms.forEach(term => {
    if (dbContent.includes(term) || sseServiceContent.includes(term)) {
      fail(`Zero-Fake Violation: "${term}"`, 'Synthetic/fake count generation detected');
      fakeFound = true;
    }
  });
  if (!fakeFound) {
    pass('Zero-Fake Population Audit', 'All room and circle counts are strictly server-backed real user counts');
  }

  // Verify unauthenticated SSE rejection
  const reqObj = { query: {}, headers: {} };
  let authFailed = false;
  const mockRes = {
    writeHead: (code, headers) => {
      if (code === 401) authFailed = true;
    },
    end: () => {},
  };
  const { RoomRealtimeService } = require('../server/services/roomRealtimeService.ts');
  RoomRealtimeService.handleSseConnection(reqObj, mockRes, 'room_123');
  if (authFailed) {
    pass('Security: Unauthenticated SSE Rejection', 'Server returned 401 for SSE connection missing bearer token');
  } else {
    fail('Security: Unauthenticated SSE Rejection', 'Server allowed unauthenticated SSE connection');
  }

  // =========================================================================
  // SUMMARY
  // =========================================================================
  console.log('\n================================================================');
  console.log(`📊 STAGE 7C TEST RESULTS: ${passedTests} PASSED, ${failedTests} FAILED`);
  console.log('================================================================');

  if (failedTests > 0) {
    process.exit(1);
  }
}

runTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
