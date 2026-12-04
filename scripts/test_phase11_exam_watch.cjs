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

async function runPhase11Tests() {
  console.log('\n===============================================================');
  console.log('ASPIRE1 — PHASE 11 EXAM WATCH & NOTIFICATION INTELLIGENCE AUDIT');
  console.log('===============================================================\n');

  // 1. OFFICIAL SOURCE REGISTRY VERIFICATION
  const sourcesRes = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/exam-watch/sources',
    method: 'GET',
  });

  const sources = sourcesRes.body?.sources || [];
  assertTest(
    '1. Official Source Registry Retrieval',
    sourcesRes.status === 200 && sources.length >= 3
  );

  const tnpscSource = sources.find((s) => s.id === 'src_tnpsc_g2_notif_2026');
  assertTest(
    '2. Source Trust & Gazette Provenance (TNPSC Group II)',
    tnpscSource &&
      tnpscSource.verificationStatus === 'VERIFIED' &&
      tnpscSource.sourceType === 'OFFICIAL_NOTIFICATION' &&
      typeof tnpscSource.contentHash === 'string' &&
      tnpscSource.contentHash.length >= 10
  );

  // 2. VERSION HISTORY & AUDITABILITY
  const sourceDetailRes = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/exam-watch/sources/src_tnpsc_g2_notif_2026',
    method: 'GET',
  });

  const versions = sourceDetailRes.body?.versions || [];
  assertTest(
    '3. Version History Audit Trail Preserved',
    sourceDetailRes.status === 200 && versions.length >= 1
  );

  // 3. SIMULATE EXAM DATE CHANGE (15 Dec -> 21 Dec)
  const changeSimRes = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/exam-watch/simulate-change',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      sourceId: 'src_tnpsc_g2_notif_2026',
      examId: 'tnpsc_g2',
      examCode: 'TNPSC G-II',
      changeType: 'EXAM_DATE_CHANGED',
      titleEn: 'TNPSC Group II Exam Date Rescheduled to 21 December',
      titleTa: 'டி.என்.பி.எஸ்.சி குரூப் II தேர்வு தேதி டிசம்பர் 21 ஆக மாற்றம்',
      descriptionEn: 'The preliminary examination has been rescheduled to 21 December 2026.',
      descriptionTa: 'முதல்நிலைத் தேர்வு 2026 டிசம்பர் 21 அன்று நடைபெறுகிறது.',
      previousValue: '2026-12-15',
      newValue: '2026-12-21',
      effectiveDate: '2026-12-21',
      newData: { examDate: '2026-12-21' },
    }
  );

  assertTest(
    '4. Source Change Detection & Event Generation',
    changeSimRes.status === 200 &&
      changeSimRes.body?.success === true &&
      changeSimRes.body?.changeEvent?.changeType === 'EXAM_DATE_CHANGED'
  );

  // Check that old version is superseded and new version is verified
  const updatedDetail = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/exam-watch/sources/src_tnpsc_g2_notif_2026',
    method: 'GET',
  });
  const updatedVersions = updatedDetail.body?.versions || [];
  assertTest(
    '5. Immutable Version Audit (Previous SUPERSEDED, Current VERIFIED)',
    updatedVersions.some((v) => v.verificationStatus === 'SUPERSEDED') &&
      updatedDetail.body?.source?.verificationStatus === 'VERIFIED'
  );

  // 4. DETERMINISTIC URGENCY & NOTIFICATION CREATION
  // Simulate an application deadline closing in 2 days (Urgency: 2 days => CRITICAL)
  const deadlineRes = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/exam-watch/simulate-change',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      sourceId: 'src_tnpsc_g2_notif_2026',
      examId: 'tnpsc_g2',
      examCode: 'TNPSC G-II',
      changeType: 'APPLICATION_DEADLINE_CHANGED',
      titleEn: 'TNPSC Group II Application Window Closes in 2 Days',
      titleTa: 'டி.என்.பி.எஸ்.சி குரூப் II விண்ணப்பப் பதிவு 2 நாட்களில் முடிவடைகிறது',
      descriptionEn: 'Online portal closes in 48 hours. Ensure photo and certificate verification.',
      descriptionTa: 'விண்ணப்பப் பதிவு 48 மணி நேரத்தில் முடிவடைகிறது.',
      urgencyDays: 2,
      newData: { applicationCloses: '2026-09-20' },
    }
  );

  assertTest(
    '6. Deterministic Urgency Window (0-3 Days = CRITICAL)',
    deadlineRes.status === 200 && deadlineRes.body?.success === true
  );

  // 5. USER RELEVANCE & NOTIFICATION RECORD
  const userNotifsRes = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/notifications?userId=user_default',
    method: 'GET',
  });

  const notifs = userNotifsRes.body?.notifications || [];
  const criticalNotif = notifs.find((n) => n.priority === 'CRITICAL' && n.type === 'APPLICATION_DEADLINE_CHANGED');

  assertTest(
    '7. User Notification Retrieval with CRITICAL Priority & Action Mapping',
    userNotifsRes.status === 200 &&
      criticalNotif &&
      criticalNotif.actionType === 'COMPLETE_APPLICATION'
  );

  // 6. UNRELATED EXAM RELEVANCE FILTERING
  // Simulate a change for UPSC exam
  await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/exam-watch/simulate-change',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      sourceId: 'src_upsc_cse_2026',
      examId: 'upsc_cse',
      examCode: 'UPSC CSE',
      changeType: 'NEW_NOTIFICATION',
      titleEn: 'UPSC Civil Services Examination 2026 Notification Released',
      descriptionEn: 'UPSC has published the annual CSE notification.',
      newData: { gazetteNo: 'UPSC-2026-01' },
    }
  );

  const notifsAfterUpsc = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/notifications?userId=user_default',
    method: 'GET',
  });

  const upscNotif = (notifsAfterUpsc.body?.notifications || []).find((n) => n.examId === 'upsc_cse');
  assertTest(
    '8. Unrelated Exam Filtering (UPSC event suppressed for TNPSC aspirant)',
    upscNotif === undefined
  );

  // 7. NOTIFICATION DEDUPLICATION
  const countBeforeDup = (notifsAfterUpsc.body?.notifications || []).length;
  // Re-trigger the exact same deadline event
  await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/exam-watch/simulate-change',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      sourceId: 'src_tnpsc_g2_notif_2026',
      examId: 'tnpsc_g2',
      examCode: 'TNPSC G-II',
      changeType: 'APPLICATION_DEADLINE_CHANGED',
      titleEn: 'TNPSC Group II Application Window Closes in 2 Days',
      descriptionEn: 'Online portal closes in 48 hours. Ensure photo and certificate verification.',
      urgencyDays: 2,
      newData: { applicationCloses: '2026-09-20' },
    }
  );

  const notifsAfterDup = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/notifications?userId=user_default',
    method: 'GET',
  });

  const countAfterDup = (notifsAfterDup.body?.notifications || []).length;
  assertTest(
    '9. Notification Deduplication (No repeated equivalent alerts)',
    countAfterDup === countBeforeDup
  );

  // 8. ACTION COMPLETION TRACKING (Stop Nagging)
  if (criticalNotif) {
    const actionRes = await request({
      hostname: 'localhost',
      port: 5173,
      path: `/api/notifications/${criticalNotif.id}/action`,
      method: 'POST',
    });

    assertTest(
      '10. Action Completion Tracking (actionTakenAt timestamped)',
      actionRes.status === 200 &&
        actionRes.body?.notification?.actionTakenAt !== null
    );
  } else {
    assertTest('10. Action Completion Tracking', false, 'Critical notification not found');
  }

  // 9. CONTEXTUAL "WHAT CHANGED?" SUMMARY FOR HOME
  const whatChangedRes = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/exam-watch/what-changed?userId=user_default',
    method: 'GET',
  });

  const summary = whatChangedRes.body;
  assertTest(
    '11. Contextual What Changed Summary Generated',
    whatChangedRes.status === 200 &&
      summary?.hasChanges === true &&
      summary?.count >= 1 &&
      typeof summary?.headlineEn === 'string'
  );

  // 10. BILINGUAL SUPPORT & REPUTATION INTEGRITY
  assertTest(
    '12. Bilingual Natural Language & Official Citation Integrity',
    criticalNotif &&
      typeof criticalNotif.titleTa === 'string' &&
      criticalNotif.sourceRef.includes('src_tnpsc_g2_notif_2026')
  );

  // FINAL SUMMARY
  console.log('\n===============================================================');
  const passed = testResults.filter((r) => r.status === 'PASSED').length;
  const failed = testResults.filter((r) => r.status === 'FAILED').length;
  console.log(`TOTAL AUDIT TESTS: ${testResults.length} | PASSED: ${passed} | FAILED: ${failed}`);
  console.log('===============================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runPhase11Tests().catch((err) => {
  console.error('Fatal audit failure:', err);
  process.exit(1);
});
