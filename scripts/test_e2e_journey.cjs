const http = require('http');

function request(options, data) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(body) });
        } catch {
          resolve({ status: res.statusCode, body });
        }
      });
    });
    req.on('error', reject);
    if (data) {
      req.write(typeof data === 'string' ? data : JSON.stringify(data));
    }
    req.end();
  });
}

const testResults = [];

function assertTest(name, condition, details = '') {
  if (condition) {
    testResults.push({ name, status: 'PASSED', details });
    console.log(`✅ [PASSED] ${name}`);
  } else {
    testResults.push({ name, status: 'FAILED', details });
    console.error(`❌ [FAILED] ${name} - Details: ${details}`);
  }
}

async function runEndToEndJourney() {
  console.log('\n======================================================');
  console.log('ASPIRE1 — PHASE 9 END-TO-END JOURNEY & HARDENING TEST');
  console.log('======================================================\n');

  // 1. HEALTH & METRICS CHECK
  const health = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/health',
    method: 'GET',
  });
  assertTest('1. Server Health Check', health.status === 200 && health.body?.status === 'online', JSON.stringify(health.body));

  // 2. AUTHENTICATION (USER A)
  const phoneA = '9876543210';
  const sendOtpA = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/auth/send-otp',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { emailOrPhone: phoneA }
  );
  assertTest('2. User A Request OTP (Dev Mode)', sendOtpA.status === 200 && sendOtpA.body?.testOtp === '123456');

  const verifyOtpA = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/auth/verify-otp',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { emailOrPhone: phoneA, otp: '123456' }
  );
  const tokenA = verifyOtpA.body?.token;
  const userA = verifyOtpA.body?.user;
  assertTest('3. User A Verify OTP & Issue Token', verifyOtpA.status === 200 && !!tokenA && !!userA?.id);

  // 3. GET USER PROFILE VIA BEARER TOKEN
  const userMeA = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/user/me',
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  });
  assertTest('4. Authenticated /api/user/me Retrieval', userMeA.status === 200 && userMeA.body?.user?.id === userA.id);

  // 4. UNAUTHORIZED REQUEST REJECTION
  const unauthMe = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/user/me',
    method: 'GET',
  });
  assertTest('5. Reject Unauthenticated Request (401)', unauthMe.status === 401);

  // 5. ACADEMY DOCUMENT UPLOAD (USER A)
  const uploadDoc = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/storage/upload',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenA}`,
      },
    },
    {
      filename: 'Suresh_IAS_Polity_Unit5.pdf',
      size: 1024 * 500,
      mimeType: 'application/pdf',
      extractedText: 'Articles 12 to 35 (Fundamental Rights) & Writs under Art 32/226',
    }
  );
  const docId = uploadDoc.body?.id || uploadDoc.body?.fileId;
  assertTest('6. User A Upload Academy Portion Document', uploadDoc.status === 200 && !!docId);

  // 6. DUPLICATE ACADEMY DOCUMENT DETECTION
  const duplicateDoc = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/storage/upload',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenA}`,
      },
    },
    {
      filename: 'Suresh_IAS_Polity_Unit5.pdf',
      size: 1024 * 500,
      mimeType: 'application/pdf',
      extractedText: 'Articles 12 to 35 (Fundamental Rights) & Writs under Art 32/226',
    }
  );
  assertTest('7. Detect Duplicate Academy Document & Skip Duplication', duplicateDoc.body?.isDuplicate === true);

  // 7. USER B REGISTRATION & CROSS-USER DATA ISOLATION ATTACK
  const phoneB = '9123456789';
  const verifyOtpB = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/auth/verify-otp',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { emailOrPhone: phoneB, otp: '123456' }
  );
  const tokenB = verifyOtpB.body?.token;
  assertTest('8. User B Registered & Issued Separate Token', verifyOtpB.status === 200 && !!tokenB && tokenB !== tokenA);

  // User B attempts to access User A's private document
  const crossUserDocAccess = await request({
    hostname: 'localhost',
    port: 5173,
    path: `/api/storage/document/${docId}`,
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenB}` },
  });
  assertTest('9. Cross-User Data Isolation: User B Cannot Read User A Document (403)', crossUserDocAccess.status === 403);

  // 8. CLOUD SYNC PUSH (USER A: PROGRESS, MISTAKES, ATTEMPTS)
  const syncPushA = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/sync/push',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenA}`,
      },
    },
    {
      items: [
        {
          id: 'sync_p1',
          userId: userA.id,
          entityType: 'progress',
          operation: 'UPDATE',
          payload: [
            { topicId: 'polity-fundamental-rights', status: 'completed', score: 95 },
            { topicId: 'polity-dpsp', status: 'in_progress', score: 60 },
          ],
        },
        {
          id: 'sync_m1',
          userId: userA.id,
          entityType: 'mistake',
          operation: 'CREATE',
          payload: [
            {
              id: 'mstk_001',
              questionId: 'q_writ_certiorari',
              concept: 'Certiorari vs Prohibition',
              errorType: 'CONCEPT_GAP',
              questionTextEn: 'Which writ is corrective in nature?',
              chosenOption: 'Prohibition',
              correctOption: 'Certiorari',
              timestamp: new Date().toISOString(),
            },
          ],
        },
        {
          id: 'sync_a1',
          userId: userA.id,
          entityType: 'attempt',
          operation: 'CREATE',
          payload: [
            {
              id: 'att_001',
              userId: userA.id,
              questionId: 'q_writ_certiorari',
              selectedAnswer: 1,
              isCorrect: false,
              timeSpentSeconds: 42,
              timestamp: new Date().toISOString(),
            },
          ],
        },
      ],
    }
  );
  assertTest('10. User A Sync Push Mutations to Cloud', syncPushA.status === 200 && syncPushA.body?.success === true);

  // 9. MULTI-DEVICE SIMULATION (DEVICE B LOGS IN AS USER A)
  const syncPullDeviceB = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/sync/pull',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenA}`,
      },
    },
    {}
  );
  const pulledProgress = syncPullDeviceB.body?.progress || [];
  const pulledMistakes = syncPullDeviceB.body?.mistakes || [];
  const pulledAttempts = syncPullDeviceB.body?.attempts || [];

  assertTest(
    '11. Device B Sync Pull: Restores Exact Learning Progress',
    pulledProgress.some((p) => p.topicId === 'polity-fundamental-rights' && p.status === 'completed')
  );
  assertTest(
    '12. Device B Sync Pull: Restores Mistake Notebook',
    pulledMistakes.some((m) => m.id === 'mstk_001' && m.concept === 'Certiorari vs Prohibition')
  );
  assertTest(
    '13. Device B Sync Pull: Restores Question Attempt History',
    pulledAttempts.some((a) => a.id === 'att_001' && a.isCorrect === false)
  );

  // 10. DEVICE B COMPLETES QUIZ & DEVICE A PULLS
  const syncPushDeviceB = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/sync/push',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenA}`,
      },
    },
    {
      items: [
        {
          id: 'sync_a2',
          userId: userA.id,
          entityType: 'attempt',
          operation: 'CREATE',
          payload: [
            {
              id: 'att_002',
              userId: userA.id,
              questionId: 'q_writ_habeas',
              selectedAnswer: 0,
              isCorrect: true,
              timeSpentSeconds: 28,
              timestamp: new Date().toISOString(),
            },
          ],
        },
      ],
    }
  );
  assertTest('14. Device B Submits New Quiz Attempt', syncPushDeviceB.status === 200);

  const syncPullDeviceA = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/sync/pull',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenA}`,
      },
    },
    {}
  );
  const deviceAAttempts = syncPullDeviceA.body?.attempts || [];
  assertTest(
    '15. Device A Synchronizes New Attempt Submitted from Device B',
    deviceAAttempts.some((a) => a.id === 'att_002' && a.isCorrect === true)
  );

  // 11. AI ENDPOINTS VALIDATION (8 SERVICE BOUNDARIES)
  const aiLesson = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/ai/generate-lesson',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { topicId: 'polity-fundamental-rights', language: 'en' }
  );
  assertTest('16. AI generateLesson Schema Validation', aiLesson.status === 200 && typeof aiLesson.body?.title === 'string');

  const aiExplain = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/ai/explain-answer',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { questionId: 'q_writ_certiorari', selectedAnswer: 'Prohibition', language: 'en' }
  );
  assertTest('17. AI explainAnswer Schema Validation', aiExplain.status === 200 && typeof aiExplain.body?.explanation === 'string');

  const aiQuickCheck = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/ai/generate-quick-check',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { topicId: 'polity-fundamental-rights', language: 'en' }
  );
  assertTest('18. AI generateQuickCheck Schema Validation', aiQuickCheck.status === 200 && Array.isArray(aiQuickCheck.body?.options));

  const aiPractice = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/ai/generate-practice',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { topicId: 'polity-fundamental-rights', count: 2, language: 'en' }
  );
  assertTest('19. AI generatePracticeQuestions Schema Validation', aiPractice.status === 200 && Array.isArray(aiPractice.body?.questions));

  const aiMistake = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/ai/analyze-mistake',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { mistake: { concept: 'Writs Jurisdiction', errorType: 'CONCEPT_GAP' }, language: 'en' }
  );
  assertTest('20. AI analyzeMistake Schema Validation', aiMistake.status === 200 && typeof aiMistake.body?.diagnostic === 'string');

  const aiMemoryHook = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/ai/memory-hook',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { concept: 'Articles 14 to 18 (Right to Equality)', language: 'en' }
  );
  assertTest('21. AI generateMemoryHook Schema Validation', aiMemoryHook.status === 200 && typeof aiMemoryHook.body?.mnemonic === 'string');

  const aiRecommend = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/ai/recommend-next',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { userProgress: { completed: ['fundamental-rights'] }, language: 'en' }
  );
  assertTest('22. AI recommendNextLesson Schema Validation', aiRecommend.status === 200 && (typeof aiRecommend.body?.title === 'string' || typeof aiRecommend.body?.nextTopicId === 'string'));

  const aiPlanExp = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/ai/daily-plan-explanation',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { tasks: [{ title: 'Polity Revision' }], language: 'en' }
  );
  assertTest('23. AI generateDailyPlanExplanation Schema Validation', aiPlanExp.status === 200 && typeof aiPlanExp.body?.summary === 'string');

  // 12. OFFICIAL VERIFIED SOURCES INTEGRITY
  const sources = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/sources/verified',
    method: 'GET',
  });
  assertTest(
    '24. Official Verified Sources Provenance Check',
    sources.status === 200 && sources.body?.length >= 2 && sources.body.every((s) => s.status === 'OFFICIAL')
  );

  // 13. GDPR DATA EXPORT
  const exportData = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/user/export-data',
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  });
  assertTest(
    '25. GDPR Data Export (Complete User Record without server secrets)',
    exportData.status === 200 && !!exportData.body?.userData?.profile && !exportData.body?.userData?.sessions
  );

  // 14. GDPR ACCOUNT PURGE & DELETION
  const deleteAccount = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/user/delete-account',
    method: 'POST',
    headers: { Authorization: `Bearer ${tokenA}` },
  });
  assertTest('26. Permanent User Account Purge', deleteAccount.status === 200 && deleteAccount.body?.success === true);

  // Verify User A session is permanently invalidated
  const postDeleteMe = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/user/me',
    method: 'GET',
    headers: { Authorization: `Bearer ${tokenA}` },
  });
  assertTest('27. Post-Purge Authorization Invalidation (401)', postDeleteMe.status === 401);

  // 15. FINAL SUMMARY
  console.log('\n======================================================');
  const passed = testResults.filter((r) => r.status === 'PASSED').length;
  const failed = testResults.filter((r) => r.status === 'FAILED').length;
  console.log(`TOTAL TESTS: ${testResults.length} | PASSED: ${passed} | FAILED: ${failed}`);
  console.log('======================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runEndToEndJourney().catch((err) => {
  console.error('Fatal execution error:', err);
  process.exit(1);
});
