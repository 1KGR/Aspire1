/**
 * ASPIRE1 — STAGE 10 AUTOMATED VERIFICATION SUITE
 * 
 * Verifies Stage 10 Innovations:
 * 1. Multimodal Vision OCR Physical Test Paper Scanner (Gemini Vision + Knowledge Graph Grounding)
 * 2. Automatic Mistake Notebook & Spaced Repetition Logging
 * 3. Zero-Anxiety Web Push Notifications & Service Worker Push Handlers
 * 4. UI Components & Bilingual Integration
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

async function runStage10Audit() {
  console.log('================================================================');
  console.log('ASPIRE1 — STAGE 10 VISION SCANNER & WEB PUSH AUDIT');
  console.log('================================================================\n');

  // ----------------------------------------------------------------
  // PART 1: MULTIMODAL PHYSICAL TEST PAPER SCANNER (GEMINI OCR)
  // ----------------------------------------------------------------
  console.log('▶ Auditing Part 1: Multimodal Vision OCR Scanner & Examiner Trap Engine');

  const testUserId = 'test_aspirant_stage10';
  const sampleBase64 = 'data:image/jpeg;base64,' + Buffer.from('FAKE_MOCK_TEST_PAPER_IMAGE_BYTES').toString('base64');

  const scanRes = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/study/scan-question',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  }, {
    imageBase64: sampleBase64,
    mimeType: 'image/jpeg',
    examContext: 'TNPSC Group II & IV Prelims',
    userNotes: 'I got confused between High Court and Supreme Court writ scope',
    saveToMistakes: true,
    userId: testUserId,
    language: 'ta',
  });

  assert(scanRes.status === 200, 'POST /api/study/scan-question returns HTTP 200');
  assert(scanRes.body && scanRes.body.success === true, 'Response returns success: true');
  
  const diag = scanRes.body?.diagnosis;
  assert(diag && diag.questionTextEn && diag.questionTextTa, 'Diagnosis contains bilingual question text');
  assert(Array.isArray(diag?.options) && diag.options.length === 4, 'Diagnosis extracts exactly 4 options (A, B, C, D)');
  assert(diag?.detectedCorrectOption === 'C', 'Diagnosis identifies correct option key');
  assert(diag?.examinerTrapType === 'NEGATIVE_PHRASING', 'Diagnosis identifies examiner trap type (NEGATIVE_PHRASING)');
  assert(diag?.examinerTrapExplanationEn && diag?.examinerTrapExplanationTa, 'Diagnosis provides bilingual examiner trap explanation');
  assert(diag?.samacheerSourceCitation && diag.samacheerSourceCitation.includes('Samacheer Kalvi'), 'Diagnosis cites authoritative Samacheer Kalvi textbook source');
  assert(diag?.recommendedFixEn && diag?.recommendedFixTa, 'Diagnosis generates bilingual mental rule / memory fix');
  assert(!!scanRes.body?.savedMistakeId, 'Scanned question automatically logged with a savedMistakeId');

  console.log('');

  // ----------------------------------------------------------------
  // PART 2: ZERO-ANXIETY WEB PUSH NOTIFICATIONS
  // ----------------------------------------------------------------
  console.log('▶ Auditing Part 2: Web Push Notifications & Service Worker Handlers');

  // 2.1 sw.js handles push and notificationclick
  const swPath = path.join(ROOT, 'public', 'sw.js');
  const swContent = fs.readFileSync(swPath, 'utf8');
  assert(swContent.includes("addEventListener('push'"), 'sw.js handles push background event');
  assert(swContent.includes("addEventListener('notificationclick'"), 'sw.js handles notificationclick event');
  assert(swContent.includes('Daily Preparation Anchor') || swContent.includes('Daily Study Anchor'), 'sw.js configures non-anxiety daily preparation anchor');

  // 2.2 VAPID Public Key Endpoint
  const vapidRes = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/notifications/vapid-public-key',
    method: 'GET',
  });
  assert(vapidRes.status === 200, 'GET /api/notifications/vapid-public-key returns HTTP 200');
  assert(vapidRes.body && typeof vapidRes.body.publicKey === 'string' && vapidRes.body.publicKey.length > 20, 'Returns valid VAPID public key string');

  // 2.3 Subscribe Endpoint
  const fakeSubscription = {
    endpoint: 'https://fcm.googleapis.com/fcm/send/test-endpoint-stage10',
    keys: {
      p256dh: 'BNcRdreALRFXTkOOUHK1EtK2wtaz5Ry4YfYCA_0QT9AcPP313T12Eu1mK1qU_C8Gj',
      auth: 'tBHItJAhAXXRsv2gITj6w==',
    },
  };

  const subRes = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/notifications/subscribe',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  }, {
    userId: testUserId,
    subscription: fakeSubscription,
  });

  assert(subRes.status === 200, 'POST /api/notifications/subscribe returns HTTP 200');
  assert(subRes.body && subRes.body.success === true, 'Returns success: true on push subscription');

  // 2.4 Dispatch Anchor Notification Endpoint
  const dispatchRes = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/notifications/dispatch-anchor',
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  }, {
    userId: testUserId,
    title: 'Aspire1 — Daily Preparation Anchor',
    body: 'Your 3 core syllabus goals for today are scheduled. Ready when you are.',
    targetUrl: '/',
    type: 'MORNING_GOAL',
  });

  assert(dispatchRes.status === 200, 'POST /api/notifications/dispatch-anchor returns HTTP 200');
  assert(dispatchRes.body && dispatchRes.body.success === true, 'Dispatches study anchor successfully');
  assert(dispatchRes.body && dispatchRes.body.notification?.type === 'MORNING_GOAL', 'Preserves MORNING_GOAL study anchor type');

  console.log('');

  // ----------------------------------------------------------------
  // PART 3: UI INTEGRATION & CLIENT SERVICES
  // ----------------------------------------------------------------
  console.log('▶ Auditing Part 3: UI Integration & Client Push Services');

  const scannerModalPath = path.join(ROOT, 'src', 'components', 'study', 'OfflineQuestionScannerModal.tsx');
  assert(fs.existsSync(scannerModalPath), 'OfflineQuestionScannerModal.tsx exists');
  const scannerModalContent = fs.readFileSync(scannerModalPath, 'utf8');
  assert(scannerModalContent.includes('GEMINI VISION OCR'), 'OfflineQuestionScannerModal features Gemini Vision OCR branding');
  assert(scannerModalContent.includes('samacheerSourceCitation'), 'OfflineQuestionScannerModal renders Samacheer source citation');
  assert(scannerModalContent.includes('examinerTrapExplanation'), 'OfflineQuestionScannerModal renders examiner trap explanation');

  const mistakesModalPath = path.join(ROOT, 'src', 'components', 'learn', 'MistakesModal.tsx');
  const mistakesModalContent = fs.readFileSync(mistakesModalPath, 'utf8');
  assert(mistakesModalContent.includes('OfflineQuestionScannerModal'), 'MistakesModal imports OfflineQuestionScannerModal');
  assert(mistakesModalContent.includes('data-testid="open-offline-scanner-btn"'), 'MistakesModal features open-offline-scanner-btn trigger');

  const pushClientPath = path.join(ROOT, 'src', 'services', 'pushNotificationClient.ts');
  assert(fs.existsSync(pushClientPath), 'pushNotificationClient.ts exists');
  const pushClientContent = fs.readFileSync(pushClientPath, 'utf8');
  assert(pushClientContent.includes('subscribeToStudyAnchors'), 'pushNotificationClient exports subscribeToStudyAnchors');
  assert(pushClientContent.includes('triggerTestAnchor'), 'pushNotificationClient exports triggerTestAnchor');

  console.log('\n================================================================');
  console.log(`STAGE 10 AUDIT RESULTS:`);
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

runStage10Audit().catch((err) => {
  console.error('Fatal audit failure:', err);
  process.exit(1);
});
