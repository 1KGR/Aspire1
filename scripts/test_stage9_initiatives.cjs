/**
 * ASPIRE1 — STAGE 9 INITIATIVES VERIFICATION SUITE
 * 
 * Verifies the 3 Core Stage 9 Roadmap Initiatives:
 * 1. Initiative 1: Progressive Web App & Offline Storage Architecture
 * 2. Initiative 2: Multi-Candidate Synchronized Study Room Sprint Timers
 * 3. Initiative 3: Bidirectional Voice Socratic AI Teacher
 */

const fs = require('fs');
const path = require('path');
const http = require('http');

const PORT = 5173;
const HOSTNAME = 'localhost';
const ROOT = path.resolve(__dirname, '..');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition, testName, details = '') {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  ✓ [PASS] ${testName}`);
  } else {
    failedTests++;
    console.error(`  ✗ [FAIL] ${testName} ${details ? '(' + details + ')' : ''}`);
  }
}

function request(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        let parsed = null;
        try {
          parsed = JSON.parse(body);
        } catch {
          parsed = body;
        }
        resolve({ status: res.statusCode, headers: res.headers, body: parsed });
      });
    });

    req.on('error', reject);
    if (data) {
      req.write(typeof data === 'string' ? data : JSON.stringify(data));
    }
    req.end();
  });
}

async function runStage9Audit() {
  console.log('================================================================');
  console.log('ASPIRE1 — STAGE 9 ROADMAP INITIATIVES AUDIT & TEST SUITE');
  console.log('================================================================\n');

  // ----------------------------------------------------------------
  // INITIATIVE 1: PWA & OFFLINE STORAGE ARCHITECTURE
  // ----------------------------------------------------------------
  console.log('▶ Auditing Initiative 1: PWA & Offline Storage Architecture');
  
  // 1.1 manifest.json
  const manifestPath = path.join(ROOT, 'public', 'manifest.json');
  assert(fs.existsSync(manifestPath), 'public/manifest.json file exists');
  
  let manifest = {};
  try {
    manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assert(manifest.name && manifest.name.startsWith('Aspire1'), 'manifest has valid full name');
    assert(manifest.short_name === 'Aspire1', 'manifest has valid short_name');
    assert(manifest.display === 'standalone', 'manifest display mode is standalone');
    assert(manifest.theme_color === '#0c0f17', 'manifest theme_color matches dark palette (#0c0f17)');
    assert(manifest.background_color === '#0c0f17', 'manifest background_color matches (#0c0f17)');
    assert(Array.isArray(manifest.icons) && manifest.icons.length >= 2, 'manifest contains multiple resolution icons');
    assert(manifest.icons.some(i => i.purpose && i.purpose.includes('maskable')), 'manifest specifies maskable icon purpose');
    assert(manifest.categories && manifest.categories.includes('education'), 'manifest specifies education category');
  } catch (err) {
    assert(false, 'manifest.json is valid JSON', err.message);
  }

  // 1.2 Service Worker sw.js
  const swPath = path.join(ROOT, 'public', 'sw.js');
  assert(fs.existsSync(swPath), 'public/sw.js service worker file exists');
  const swContent = fs.readFileSync(swPath, 'utf8');
  assert(swContent.includes('aspire1-static-v1') && swContent.includes('aspire1-data-v1'), 'sw.js contains versioned cache names');
  assert(swContent.includes("addEventListener('install'"), 'sw.js handles install lifecycle event');
  assert(swContent.includes("addEventListener('activate'"), 'sw.js handles activate lifecycle event');
  assert(swContent.includes("addEventListener('fetch'"), 'sw.js intercepts network fetch events');
  assert(swContent.includes('/api/library/') && swContent.includes('/api/practice/pyqs'), 'sw.js implements cache-first for library and PYQs');
  assert(swContent.includes('offline: true'), 'sw.js returns structured offline fallback JSON for API routes');

  // 1.3 HTML & main.tsx integration
  const indexPath = path.join(ROOT, 'index.html');
  const indexContent = fs.readFileSync(indexPath, 'utf8');
  assert(indexContent.includes('rel="manifest"'), 'index.html links to manifest.json');
  assert(indexContent.includes('name="apple-mobile-web-app-capable"'), 'index.html includes apple-mobile-web-app-capable meta');
  assert(indexContent.includes('name="theme-color"'), 'index.html defines theme-color meta tag');

  const mainTsxPath = path.join(ROOT, 'src', 'main.tsx');
  const mainTsxContent = fs.readFileSync(mainTsxPath, 'utf8');
  assert(mainTsxContent.includes("register('/sw.js')"), 'src/main.tsx registers the service worker');

  // 1.4 Offline UI Components
  const offlineStatusBannerPath = path.join(ROOT, 'src', 'components', 'common', 'OfflineStatusBanner.tsx');
  assert(fs.existsSync(offlineStatusBannerPath), 'OfflineStatusBanner.tsx component exists');
  const offlineBannerPath = path.join(ROOT, 'src', 'components', 'common', 'OfflineBanner.tsx');
  assert(fs.existsSync(offlineBannerPath), 'OfflineBanner.tsx component exists');
  const offlineBannerContent = fs.readFileSync(offlineBannerPath, 'utf8');
  assert(offlineBannerContent.includes('ஆஃப்லைன் முறை') && offlineBannerContent.includes('Offline Mode Active'), 'Offline banner provides bilingual offline syllabus access information');

  console.log('');

  // ----------------------------------------------------------------
  // INITIATIVE 2: MULTI-CANDIDATE SYNCHRONIZED STUDY ROOM SPRINT TIMERS
  // ----------------------------------------------------------------
  console.log('▶ Auditing Initiative 2: Synchronized Study Room Sprint Timers');

  // 2.1 Types verification
  const studyCircleTypePath = path.join(ROOT, 'src', 'types', 'studyCircle.ts');
  const studyCircleTypeContent = fs.readFileSync(studyCircleTypePath, 'utf8');
  assert(studyCircleTypeContent.includes('StudyRoomSprintState'), 'studyCircle.ts exports StudyRoomSprintState interface');
  assert(studyCircleTypeContent.includes('ROOM_SPRINT_STARTED'), 'studyCircle.ts defines ROOM_SPRINT_STARTED event type');
  assert(studyCircleTypeContent.includes('ROOM_SPRINT_PAUSED'), 'studyCircle.ts defines ROOM_SPRINT_PAUSED event type');
  assert(studyCircleTypeContent.includes('ROOM_SPRINT_COMPLETED'), 'studyCircle.ts defines ROOM_SPRINT_COMPLETED event type');

  // 2.2 Server Service & API endpoint verification
  const roomServicePath = path.join(ROOT, 'server', 'services', 'roomRealtimeService.ts');
  const roomServiceContent = fs.readFileSync(roomServicePath, 'utf8');
  assert(roomServiceContent.includes('startRoomSprint'), 'roomRealtimeService exports startRoomSprint');
  assert(roomServiceContent.includes('pauseRoomSprint'), 'roomRealtimeService exports pauseRoomSprint');
  assert(roomServiceContent.includes('completeRoomSprint'), 'roomRealtimeService exports completeRoomSprint');
  assert(roomServiceContent.includes('getRoomSprintState'), 'roomRealtimeService exports getRoomSprintState');

  // 2.3 Live HTTP Sprint API test
  const testRoomId = 'test-room-sprint-01';
  
  // Start 25m sprint
  const startRes = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: `/api/community/rooms/${testRoomId}/sprint`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, {
    action: 'START_SPRINT',
    durationMinutes: 25,
    startedBy: 'test-user-initiator'
  });

  assert(startRes.status === 200, 'POST /api/community/rooms/:id/sprint START_SPRINT returns HTTP 200');
  assert(startRes.body && startRes.body.success === true, 'START_SPRINT response returns success: true');
  assert(startRes.body && startRes.body.sprint && startRes.body.sprint.isActive === true, 'Sprint is marked active');
  assert(startRes.body && startRes.body.sprint && startRes.body.sprint.durationMinutes === 25, 'Sprint duration set to 25 minutes');
  assert(startRes.body && startRes.body.sprint && startRes.body.sprint.remainingSeconds === 1500, 'Sprint initial remaining seconds is 1500s');

  // Pause sprint
  const pauseRes = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: `/api/community/rooms/${testRoomId}/sprint`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, {
    action: 'PAUSE_SPRINT',
    startedBy: 'test-user-initiator'
  });

  assert(pauseRes.status === 200, 'POST /api/community/rooms/:id/sprint PAUSE_SPRINT returns HTTP 200');
  assert(pauseRes.body && pauseRes.body.sprint && pauseRes.body.sprint.isPaused === true, 'Sprint is marked paused');

  // Resume sprint
  const resumeRes = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: `/api/community/rooms/${testRoomId}/sprint`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, {
    action: 'START_SPRINT',
    durationMinutes: 25,
    startedBy: 'test-user-initiator'
  });

  assert(resumeRes.status === 200, 'Resume START_SPRINT returns HTTP 200');
  assert(resumeRes.body && resumeRes.body.sprint && resumeRes.body.sprint.isPaused === false, 'Sprint is resumed (isPaused: false)');

  // Complete sprint
  const completeRes = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: `/api/community/rooms/${testRoomId}/sprint`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, {
    action: 'COMPLETE_SPRINT',
    startedBy: 'test-user-initiator'
  });

  assert(completeRes.status === 200, 'POST /api/community/rooms/:id/sprint COMPLETE_SPRINT returns HTTP 200');
  assert(completeRes.body && completeRes.body.sprint && completeRes.body.sprint.isActive === false, 'Sprint isActive marked false upon completion');
  assert(completeRes.body && completeRes.body.sprint && completeRes.body.sprint.remainingSeconds === 0, 'Sprint remainingSeconds reset to 0');

  // 2.4 Client Realtime integration
  const clientServicePath = path.join(ROOT, 'src', 'services', 'roomRealtimeClient.ts');
  const clientServiceContent = fs.readFileSync(clientServicePath, 'utf8');
  assert(clientServiceContent.includes('startSynchronizedSprint'), 'roomRealtimeClient exports startSynchronizedSprint');
  assert(clientServiceContent.includes('pauseSynchronizedSprint'), 'roomRealtimeClient exports pauseSynchronizedSprint');
  assert(clientServiceContent.includes('ROOM_SPRINT_STARTED'), 'roomRealtimeClient subscribes to ROOM_SPRINT_STARTED SSE events');

  // 2.5 UI Modal Integration
  const circlesModalPath = path.join(ROOT, 'src', 'components', 'community', 'StudyCirclesModal.tsx');
  const circlesModalContent = fs.readFileSync(circlesModalPath, 'utf8');
  assert(circlesModalContent.includes('activeSprint'), 'StudyCirclesModal tracks room activeSprint');
  assert(circlesModalContent.includes('startSynchronizedSprint(25)'), 'StudyCirclesModal provides 25m Pomodoro sprint button');
  assert(circlesModalContent.includes('startSynchronizedSprint(45)'), 'StudyCirclesModal provides 45m deep focus sprint button');
  assert(circlesModalContent.includes('Synchronized Study Sprint') || circlesModalContent.includes('ஒத்திசைக்கப்பட்ட பொமோடோரோ'), 'StudyCirclesModal renders bilingual synchronized sprint banner');

  console.log('');

  // ----------------------------------------------------------------
  // INITIATIVE 3: BIDIRECTIONAL SOCRATIC VOICE AI TEACHER
  // ----------------------------------------------------------------
  console.log('▶ Auditing Initiative 3: Bidirectional Voice Socratic AI Teacher');

  // 3.1 Teacher Voice Service
  const teacherVoicePath = path.join(ROOT, 'src', 'services', 'teacherVoiceService.ts');
  assert(fs.existsSync(teacherVoicePath), 'teacherVoiceService.ts exists');
  const teacherVoiceContent = fs.readFileSync(teacherVoicePath, 'utf8');
  assert(teacherVoiceContent.includes('speakLessonStep'), 'teacherVoiceService handles lesson step speech synthesis');
  assert(teacherVoiceContent.includes('listenForDoubt'), 'teacherVoiceService handles speech recognition for doubts');
  assert(teacherVoiceContent.includes('ta-IN') && teacherVoiceContent.includes('en-IN'), 'teacherVoiceService supports Tamil (ta-IN) and English (en-IN)');

  // 3.2 AiTeacherModal Voice Integration
  const aiTeacherPath = path.join(ROOT, 'src', 'components', 'study', 'AiTeacherModal.tsx');
  assert(fs.existsSync(aiTeacherPath), 'AiTeacherModal.tsx exists');
  const aiTeacherContent = fs.readFileSync(aiTeacherPath, 'utf8');
  assert(aiTeacherContent.includes('toggleMicListening'), 'AiTeacherModal contains toggleMicListening');
  assert(aiTeacherContent.includes('voiceTranscript'), 'AiTeacherModal manages voiceTranscript state');
  assert(aiTeacherContent.includes('data-testid="voice-interaction-banner"'), 'AiTeacherModal contains visual voice interaction banner');
  assert(aiTeacherContent.includes('handleVoiceCommand'), 'AiTeacherModal routes spoken input into Socratic dialogue');
  assert(aiTeacherContent.includes('teacherVoiceService.stop()'), 'AiTeacherModal provides explicit audio cancellation');

  // 3.3 Pedagogical Socratic Interaction Test via Backend API
  const socraticRes = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/study/ai-teacher',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' }
  }, {
    mode: 'SOCRATIC_DIALOGUE',
    concept: 'Preamble to the Constitution',
    studentUtterance: 'Can the preamble be amended under Article 368?',
    language: 'en'
  });

  assert(socraticRes.status === 200, 'POST /api/study/ai-teacher returns HTTP 200 for voice doubt query');
  assert(socraticRes.body && (socraticRes.body.text || socraticRes.body.explanation || socraticRes.body.response), 'AI Teacher generates pedagogical Socratic response');

  console.log('\n================================================================');
  console.log(`STAGE 9 AUDIT RESULTS:`);
  console.log(`  Total Checks: ${totalTests}`);
  console.log(`  Passed: ${passedTests} (${Math.round((passedTests / totalTests) * 100)}%)`);
  console.log(`  Failed: ${failedTests}`);
  console.log('================================================================\n');

  if (failedTests > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runStage9Audit().catch((err) => {
  console.error('Fatal audit failure:', err);
  process.exit(1);
});
