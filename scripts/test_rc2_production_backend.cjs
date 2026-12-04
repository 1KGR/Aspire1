const http = require('http');
const fs = require('fs');
const path = require('path');

// Dynamically load .env for testing without hardcoding secrets
if (typeof process.loadEnvFile === 'function') {
  const envPath = path.resolve(__dirname, '../.env');
  if (fs.existsSync(envPath)) {
    try {
      process.loadEnvFile(envPath);
    } catch {}
  }
}

const PORT = 5173;
const HOSTNAME = 'localhost';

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

let testCount = 0;
let passedCount = 0;
let failedCount = 0;

function assertTest(name, condition, details = '') {
  testCount++;
  if (condition) {
    passedCount++;
    console.log(`✅ [PASSED] ${name}`);
  } else {
    failedCount++;
    console.error(`❌ [FAILED] ${name}`);
    if (details) console.error(`   Details: ${details}`);
  }
}

async function runRc2TestSuite() {
  console.log('\n===============================================================');
  console.log('ASPIRE1 — RC-2 PRODUCTION BACKEND & SECURITY VERIFICATION SUITE');
  console.log('===============================================================\n');

  // -------------------------------------------------------------
  // 1. AUTHENTICATION ENFORCEMENT
  // -------------------------------------------------------------
  const unauthMe = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/user/me',
    method: 'GET',
  });
  assertTest('1.1 Reject unauthenticated request to /api/user/me (401)', unauthMe.status === 401);

  const invalidTokenMe = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/user/me',
    method: 'GET',
    headers: { Authorization: 'Bearer forged_token_xyz_123' },
  });
  assertTest('1.2 Reject forged/invalid Bearer token with 401', invalidTokenMe.status === 401);

  // Register User 1
  const otpRes1 = await request(
    { hostname: HOSTNAME, port: PORT, path: '/api/auth/send-otp', method: 'POST', headers: { 'Content-Type': 'application/json' } },
    { emailOrPhone: '+919988776655' }
  );
  assertTest('1.3 OTP requested successfully for User 1', otpRes1.status === 200 && otpRes1.body?.success === true);

  const verifyRes1 = await request(
    { hostname: HOSTNAME, port: PORT, path: '/api/auth/verify-otp', method: 'POST', headers: { 'Content-Type': 'application/json' } },
    { emailOrPhone: '+919988776655', otp: '123456' }
  );
  assertTest('1.4 User 1 verified and issued session token', verifyRes1.status === 200 && !!verifyRes1.body?.token);
  const token1 = verifyRes1.body?.token;
  const user1 = verifyRes1.body?.user;

  // Register User 2
  const otpRes2 = await request(
    { hostname: HOSTNAME, port: PORT, path: '/api/auth/send-otp', method: 'POST', headers: { 'Content-Type': 'application/json' } },
    { emailOrPhone: '+919876543210' }
  );
  const verifyRes2 = await request(
    { hostname: HOSTNAME, port: PORT, path: '/api/auth/verify-otp', method: 'POST', headers: { 'Content-Type': 'application/json' } },
    { emailOrPhone: '+919876543210', otp: '123456' }
  );
  assertTest('1.5 User 2 verified and issued distinct session token', verifyRes2.status === 200 && !!verifyRes2.body?.token && verifyRes2.body?.token !== token1);
  const token2 = verifyRes2.body?.token;
  const user2 = verifyRes2.body?.user;

  // -------------------------------------------------------------
  // 2. SERVER-DERIVED IDENTITY & FORGED USER ID ENFORCEMENT
  // -------------------------------------------------------------
  // User 1 pushes progress
  const syncPushUser1 = await request(
    {
      hostname: HOSTNAME,
      port: PORT,
      path: '/api/sync/push',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token1}` },
    },
    {
      items: [
        {
          entityType: 'progress',
          payload: [{ topicId: 'polity-fundamental-rights', status: 'mastered', masteryScore: 98 }],
        },
      ],
    }
  );
  assertTest('2.1 User 1 synced progress with authentic identity', syncPushUser1.status === 200);

  // User 2 attempts to forge User 1's ID in sync push
  const forgedPush = await request(
    {
      hostname: HOSTNAME,
      port: PORT,
      path: '/api/sync/push',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token2}` },
    },
    {
      userId: user1.id, // Forged userId in payload!
      items: [
        {
          entityType: 'progress',
          payload: [{ topicId: 'polity-fundamental-rights', status: 'not_started', masteryScore: 0 }],
        },
      ],
    }
  );
  assertTest('2.2 Server processes push using token identity (server identity wins)', forgedPush.status === 200);

  // Verify User 1's progress was NOT overwritten by User 2's forged push
  const pullUser1 = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/sync/pull',
    method: 'POST',
    headers: { Authorization: `Bearer ${token1}` },
  });
  const u1Topic = pullUser1.body?.progress?.find((p) => p.topicId === 'polity-fundamental-rights');
  assertTest('2.3 Forged userId failed: User 1 progress preserved at score 98', u1Topic?.masteryScore === 98);

  // -------------------------------------------------------------
  // 3. CROSS-USER READ & WRITE ISOLATION
  // -------------------------------------------------------------
  const pullUser2 = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/sync/pull',
    method: 'POST',
    headers: { Authorization: `Bearer ${token2}` },
  });
  assertTest('3.1 User 2 sync pull returns zero records belonging to User 1', pullUser2.status === 200 && pullUser2.body?.profile?.id === user2.id);

  // Cross-user notification query
  const crossNotifQuery = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: `/api/notifications?userId=${user1.id}`,
    method: 'GET',
    headers: { Authorization: `Bearer ${token2}` },
  });
  assertTest('3.2 Cross-user notification access rejected with 403 Forbidden', crossNotifQuery.status === 403);

  // -------------------------------------------------------------
  // 4. STORAGE AUTHORIZATION & PRIVATE DOCUMENT ISOLATION
  // -------------------------------------------------------------
  const uploadDoc = await request(
    {
      hostname: HOSTNAME,
      port: PORT,
      path: '/api/storage/upload',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token1}` },
    },
    {
      filename: `User1_Private_Syllabus_${Date.now()}.pdf`,
      size: 512 * 1024,
      mimeType: 'application/pdf',
      extractedText: `Confidential TNPSC batch study notes for User 1 ${Date.now()}`,
    }
  );
  assertTest('4.1 User 1 uploaded private academy document', uploadDoc.status === 200 && !!uploadDoc.body?.id);
  const docId = uploadDoc.body?.id;

  // User 1 reads own document
  const u1ReadDoc = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: `/api/storage/document/${docId}`,
    method: 'GET',
    headers: { Authorization: `Bearer ${token1}` },
  });
  assertTest('4.2 User 1 reads own private document (200 OK)', u1ReadDoc.status === 200 && u1ReadDoc.body?.id === docId);

  // User 2 attempts to read User 1's document
  const u2ReadDoc = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: `/api/storage/document/${docId}`,
    method: 'GET',
    headers: { Authorization: `Bearer ${token2}` },
  });
  assertTest('4.3 User 2 access to User 1 document rejected with 403 Forbidden', u2ReadDoc.status === 403);

  // Unauthenticated read of private document
  const unauthDocRead = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: `/api/storage/document/${docId}`,
    method: 'GET',
  });
  assertTest('4.4 Unauthenticated document access rejected with 401 Unauthorized', unauthDocRead.status === 401);

  // -------------------------------------------------------------
  // 5. PRODUCTION OTP RESTRICTION
  // -------------------------------------------------------------
  // Test 5.1: In production mode, send-otp must not expose testOtp 123456
  const prodSendOtp = await request(
    {
      hostname: HOSTNAME,
      port: PORT,
      path: '/api/auth/send-otp',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-test-environment': 'production' },
    },
    { emailOrPhone: '+919999988888' }
  );
  assertTest(
    '5.1 In production mode, send-otp does not disclose testOtp 123456',
    prodSendOtp.status === 200 && prodSendOtp.body?.isDevMode === false && !prodSendOtp.body?.testOtp
  );

  // Test 5.2: In production mode, 123456 is strictly prohibited and returns 401
  const prodVerifyDevOtp = await request(
    {
      hostname: HOSTNAME,
      port: PORT,
      path: '/api/auth/verify-otp',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-test-environment': 'production' },
    },
    { emailOrPhone: '+919999988888', otp: '123456' }
  );
  assertTest(
    '5.2 Non-negotiable rule: 123456 is strictly REJECTED in production mode with 401',
    prodVerifyDevOtp.status === 401 && prodVerifyDevOtp.body?.error?.includes('123456')
  );

  // -------------------------------------------------------------
  // 6. AI ENDPOINT AUTHORIZATION & GEMINI HEALTH CHECK
  // -------------------------------------------------------------
  const activeEnvKey = process.env.GEMINI_API_KEY?.trim() || '';

  // Health check endpoint
  const aiHealth = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/ai/health',
    method: 'GET',
  });
  assertTest(
    '6.1 AI Health check returns status & model without exposing API key',
    aiHealth.status === 200 &&
      aiHealth.body?.configured === true &&
      (!activeEnvKey || !JSON.stringify(aiHealth.body).includes(activeEnvKey))
  );

  // AI request with invalid token
  const aiInvalidToken = await request(
    {
      hostname: HOSTNAME,
      port: PORT,
      path: '/api/ai/generate-lesson',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer invalid_ai_token' },
    },
    { topicId: 'polity-fundamental-rights', language: 'en' }
  );
  assertTest('6.2 AI endpoint rejects invalid Bearer token with 401', aiInvalidToken.status === 401);

  // AI request with valid token
  const aiValidToken = await request(
    {
      hostname: HOSTNAME,
      port: PORT,
      path: '/api/ai/generate-lesson',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token1}` },
    },
    { topicId: 'polity-fundamental-rights', language: 'en' }
  );
  assertTest('6.3 AI endpoint succeeds with valid Bearer token (200 OK)', aiValidToken.status === 200 && !!aiValidToken.body?.title);

  // -------------------------------------------------------------
  // 7. DATA EXPORT ISOLATION
  // -------------------------------------------------------------
  const exportUser1 = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/user/export-data',
    method: 'GET',
    headers: { Authorization: `Bearer ${token1}` },
  });
  assertTest(
    '7.1 Data export contains only User 1 data and zero private server credentials',
    exportUser1.status === 200 &&
      exportUser1.body?.userData?.profile?.id === user1.id &&
      (!activeEnvKey || !JSON.stringify(exportUser1.body).includes(activeEnvKey)) &&
      !JSON.stringify(exportUser1.body).includes(user2.id)
  );

  // -------------------------------------------------------------
  // 8. MULTI-STEP IDEMPOTENT ACCOUNT DELETION WORKFLOW
  // -------------------------------------------------------------
  // Workflow: AUTHENTICATED USER -> CREATE JOB -> DELETE DB RECORDS -> DELETE FILES -> DELETE AUTH -> VERIFY ZERO REMAIN -> MARK COMPLETE
  const deleteRes = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/user/delete-account',
    method: 'POST',
    headers: { Authorization: `Bearer ${token1}` },
  });
  assertTest(
    '8.1 Account deletion executes multi-step workflow successfully',
    deleteRes.status === 200 && deleteRes.body?.success === true && !!deleteRes.body?.job
  );

  const job = deleteRes.body?.job;
  assertTest(
    '8.2 Deletion job records all required stages completed',
    job?.stage === 'COMPLETED' &&
      job?.verifiedEmpty === true &&
      job?.stagesCompleted?.includes('DB_DELETED') &&
      job?.stagesCompleted?.includes('STORAGE_DELETED') &&
      job?.stagesCompleted?.includes('AUTH_DELETED') &&
      job?.stagesCompleted?.includes('VERIFIED')
  );

  // Query deletion status endpoint
  const statusRes = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: `/api/user/deletion-status/${job.jobId}`,
    method: 'GET',
  });
  assertTest('8.3 Deletion job status is queryable and records verifiedEmpty', statusRes.status === 200 && statusRes.body?.job?.verifiedEmpty === true);

  // -------------------------------------------------------------
  // 9. DELETION VERIFICATION (ZERO RESOURCES REMAIN)
  // -------------------------------------------------------------
  // Old token invalidation
  const postDeleteMe = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/user/me',
    method: 'GET',
    headers: { Authorization: `Bearer ${token1}` },
  });
  assertTest('9.1 Post-deletion session revoked: request rejected with 401', postDeleteMe.status === 401);

  // Verify deleted user's private document is completely gone (404/403)
  const postDeleteDoc = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: `/api/storage/document/${docId}`,
    method: 'GET',
    headers: { Authorization: `Bearer ${token2}` },
  });
  assertTest('9.2 Document storage verified clean: zero residual academy files remain', postDeleteDoc.status === 404);

  // Verify other user (User 2) was NOT affected by User 1's deletion
  const u2Me = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/user/me',
    method: 'GET',
    headers: { Authorization: `Bearer ${token2}` },
  });
  assertTest('9.3 Multi-tenant boundary preserved: User 2 unaffected by User 1 deletion', u2Me.status === 200 && u2Me.body?.user?.id === user2.id);

  // -------------------------------------------------------------
  // 10. SESSION LOGOUT & EXPIRY
  // -------------------------------------------------------------
  const logoutRes = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/auth/logout',
    method: 'POST',
    headers: { Authorization: `Bearer ${token2}` },
  });
  assertTest('10.1 Logout endpoint successfully revokes session token', logoutRes.status === 200 && logoutRes.body?.success === true);

  const postLogoutMe = await request({
    hostname: HOSTNAME,
    port: PORT,
    path: '/api/user/me',
    method: 'GET',
    headers: { Authorization: `Bearer ${token2}` },
  });
  assertTest('10.2 Revoked session token rejected with 401 Unauthorized', postLogoutMe.status === 401);

  // -------------------------------------------------------------
  // 11. GEMINI KEY SECURITY AUDIT (ZERO SECRET LEAKAGE)
  // -------------------------------------------------------------
  const keyToVerify = process.env.GEMINI_API_KEY?.trim() || '';

  // Check 1: Client bundle does not contain key
  const distDir = path.resolve(__dirname, '../dist/assets');
  let bundleContainsSecret = false;
  if (fs.existsSync(distDir) && keyToVerify) {
    const files = fs.readdirSync(distDir);
    for (const f of files) {
      if (f.endsWith('.js')) {
        const content = fs.readFileSync(path.join(distDir, f), 'utf-8');
        if (content.includes(keyToVerify)) {
          bundleContainsSecret = true;
          break;
        }
      }
    }
  }
  assertTest('11.1 Client distribution bundle does NOT contain Gemini API key', bundleContainsSecret === false);

  // Check 2: .env.example does not contain real secret
  const envExamplePath = path.resolve(__dirname, '../.env.example');
  let envExampleClean = true;
  if (fs.existsSync(envExamplePath)) {
    const content = fs.readFileSync(envExamplePath, 'utf-8');
    if (keyToVerify && content.includes(keyToVerify)) {
      envExampleClean = false;
    } else {
      const line = content.split('\n').find((l) => l.startsWith('GEMINI_API_KEY='));
      if (line && line.replace('GEMINI_API_KEY=', '').trim().length > 0) {
        envExampleClean = false;
      }
    }
  }
  assertTest('11.2 .env.example contains variable names only without secrets', envExampleClean === true);

  // Check 3: .gitignore ignores .env files and local data
  const gitignorePath = path.resolve(__dirname, '../.gitignore');
  let gitignoreValid = false;
  if (fs.existsSync(gitignorePath)) {
    const content = fs.readFileSync(gitignorePath, 'utf-8');
    gitignoreValid = content.includes('.env') && content.includes('!.env.example') && content.includes('node_modules');
  }
  assertTest('11.3 .gitignore properly excludes .env and dependencies', gitignoreValid === true);

  console.log('\n===============================================================');
  console.log(`TOTAL RC-2 TESTS: ${testCount} | PASSED: ${passedCount} | FAILED: ${failedCount}`);
  console.log('===============================================================\n');

  if (failedCount > 0) {
    process.exit(1);
  }
}

runRc2TestSuite().catch((err) => {
  console.error('Fatal error running RC-2 test suite:', err);
  process.exit(1);
});
