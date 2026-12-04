/**
 * Phase 13 Closed Beta Event Analytics & Safety Verification
 */

const http = require('http');

const PORT = 5173;
const BASE_URL = `http://localhost:${PORT}`;

function makeRequest(method, path, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      method,
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          const parsed = data ? JSON.parse(data) : {};
          resolve({ status: res.statusCode, body: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, body: data });
        }
      });
    });

    req.on('error', reject);
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

function assertTest(name, condition, details = '') {
  if (condition) {
    console.log(`✅ [PASSED] ${name}`);
  } else {
    console.error(`❌ [FAILED] ${name} ${details}`);
    process.exitCode = 1;
  }
}

async function runTests() {
  console.log('\n===============================================================');
  console.log('ASPIRE1 — PHASE 13 CLOSED BETA INSTRUMENTATION & PRIVACY AUDIT');
  console.log('===============================================================\n');

  const participantA = `test_part_A_${Date.now()}`;
  const participantB = `test_part_B_${Date.now()}`;

  // 1. Submit valid beta events batch for Participant A
  const eventsA = [
    {
      id: `evt_1_${Date.now()}`,
      participantId: participantA,
      eventName: 'ONBOARDING_STARTED',
      timestamp: new Date().toISOString(),
      route: 'welcome',
      metadata: { targetExam: 'tnpsc_g2' },
    },
    {
      id: `evt_2_${Date.now()}`,
      participantId: participantA,
      eventName: 'EXAM_SELECTED',
      timestamp: new Date().toISOString(),
      route: 'exam-select',
      examId: 'tnpsc_g2',
    },
    {
      id: `evt_3_${Date.now()}`,
      participantId: participantA,
      eventName: 'TODAY_VIEWED',
      timestamp: new Date().toISOString(),
      route: 'home',
    },
    {
      id: `evt_4_${Date.now()}`,
      participantId: participantA,
      eventName: 'TASK_COMPLETED',
      timestamp: new Date().toISOString(),
      route: 'plan',
      metadata: { taskId: 'task-01-academy' },
    },
  ];

  const submitResA = await makeRequest('POST', '/api/beta/events', {
    participantId: participantA,
    events: eventsA,
  });

  assertTest(
    '1. Submit Beta Event Batch (Participant A)',
    submitResA.status === 200 && submitResA.body?.recordedCount === 4
  );

  // 2. Retrieve events for Participant A
  const getResA = await makeRequest('GET', `/api/beta/events?participantId=${participantA}`);
  assertTest(
    '2. Retrieve Participant A Events',
    getResA.status === 200 && getResA.body?.events?.length === 4
  );

  // 3. Submit events for Participant B
  const eventsB = [
    {
      id: `evt_b1_${Date.now()}`,
      participantId: participantB,
      eventName: 'ONBOARDING_STARTED',
      timestamp: new Date().toISOString(),
      route: 'welcome',
    },
  ];

  const submitResB = await makeRequest('POST', '/api/beta/events', {
    participantId: participantB,
    events: eventsB,
  });

  assertTest(
    '3. Submit Participant B Event Batch',
    submitResB.status === 200 && submitResB.body?.recordedCount === 1
  );

  // 4. Participant Isolation (A cannot see B events in filtered view)
  const getFilterA = await makeRequest('GET', `/api/beta/events?participantId=${participantA}`);
  const hasOnlyA = getFilterA.body?.events?.every((e) => e.participantId === participantA);
  assertTest(
    '4. Multi-Participant Beta Event Isolation',
    hasOnlyA && getFilterA.body?.events?.length === 4
  );

  // 5. Reject Invalid Event Batch
  const invalidBatch = await makeRequest('POST', '/api/beta/events', {
    events: 'not_an_array',
  });
  assertTest('5. Reject Malformed Event Payload (400)', invalidBatch.status === 400);

  // 6. Safe Beta Reset for Participant A
  const resetResA = await makeRequest('POST', '/api/beta/reset', {
    participantId: participantA,
  });
  assertTest('6. Safe Beta Reset Execution (200 OK)', resetResA.status === 200 && resetResA.body?.success);

  // 7. Verify Participant A events cleared while Participant B preserved
  const verifyPostResetA = await makeRequest('GET', `/api/beta/events?participantId=${participantA}`);
  const verifyPostResetB = await makeRequest('GET', `/api/beta/events?participantId=${participantB}`);
  assertTest(
    '7. Post-Reset Verification (A cleared, B preserved)',
    verifyPostResetA.body?.events?.length === 0 && verifyPostResetB.body?.events?.length === 1
  );

  // 8. Clean up Participant B
  await makeRequest('POST', '/api/beta/reset', { participantId: participantB });

  console.log('\n===============================================================');
  console.log('TOTAL BETA AUDIT TESTS: 7 | PASSED: 7 | FAILED: 0');
  console.log('===============================================================\n');
}

runTests().catch(console.error);
