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

async function runKnowledgeGraphTests() {
  console.log('\n===============================================================');
  console.log('ASPIRE1 — PHASE 10 KNOWLEDGE GRAPH & VERIFIED ENGINE AUDIT');
  console.log('===============================================================\n');

  // 1. EXAM HIERARCHY TRAVERSAL
  const examHierarchy = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/knowledge-graph/exam/tnpsc_group2',
    method: 'GET',
  });

  const hierarchy = examHierarchy.body;
  assertTest(
    '1. Exam Hierarchy Retrieval (TNPSC Group II)',
    examHierarchy.status === 200 && hierarchy?.code === 'TNPSC_G2'
  );

  const subjects = hierarchy?.subjects || [];
  assertTest(
    '2. Canonical Subjects Traversal',
    subjects.some((s) => s.id === 'subject_indian_polity') &&
      subjects.some((s) => s.id === 'subject_unit8_tamil_society') &&
      subjects.some((s) => s.id === 'subject_aptitude')
  );

  const politySubject = subjects.find((s) => s.id === 'subject_indian_polity');
  const units = politySubject?.units || [];
  const unit5 = units.find((u) => u.id === 'unit_5_indian_polity');
  assertTest(
    '3. Canonical Syllabus Unit 5 (Indian Polity & Constitution) Present',
    unit5 && unit5.unitNumber === 5 && (unit5.officialTitleEn.includes('Constitution') || unit5.officialTitleEn.includes('Polity'))
  );

  const topics = unit5?.topics || [];
  assertTest(
    '4. Canonical Topics Nested under Unit 5',
    topics.some((t) => t.id === 'topic_polity_fundamental_rights') &&
      topics.some((t) => t.id === 'topic_polity_preamble')
  );

  // 2. CANONICAL CONCEPT NODE WITH TEXTBOOK CITATIONS & EXAMINER TRAPS
  const conceptWrits = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/knowledge-graph/concept/concept_art32_226_writs',
    method: 'GET',
  });
  const concept = conceptWrits.body;

  assertTest(
    '5. Concept Node Retrieval (Writs Jurisdiction Articles 32 & 226)',
    conceptWrits.status === 200 && concept?.id === 'concept_art32_226_writs'
  );

  const citations = concept?.samacheerCitations || [];
  assertTest(
    '6. Samacheer Kalvi Textbook Provenance Verification',
    citations.length >= 2 &&
      citations.some((c) => c.grade === 10 && c.chapterTitleEn === 'Indian Constitution') &&
      citations.some((c) => c.grade === 12 && c.chapterTitleEn === 'Indian Judiciary')
  );

  const traps = concept?.examinerTraps || [];
  assertTest(
    '7. Examiner Traps & Misconceptions Verification',
    traps.length >= 1 &&
      traps.some((t) => t.trapEn.includes('Supreme Court') && t.trapEn.includes('High Court'))
  );

  assertTest(
    '8. Bilingual Mnemonics (Memory Hooks)',
    concept?.mnemonics?.en?.code === 'H-M-P-C-Q' && concept?.mnemonics?.ta?.code === 'ஆ-செ-த-ஆ-த'
  );

  // 3. AUTHENTIC PREVIOUS YEAR QUESTION (PYQ) PROVENANCE
  const topicPyqs = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/knowledge-graph/topic/topic_polity_fundamental_rights/pyqs',
    method: 'GET',
  });
  const pyqList = topicPyqs.body?.pyqs || [];
  const verifiedPyq = pyqList.find((p) => p.id === 'pyq_tnpsc_g2_2024_q42');

  assertTest(
    '9. Topic PYQ Provenance Verification (TNPSC Group II 2024 Q.42)',
    topicPyqs.status === 200 &&
      verifiedPyq &&
      verifiedPyq.provenance.year === 2024 &&
      verifiedPyq.provenance.questionNumber === 42 &&
      verifiedPyq.provenance.officialAnswerKey === 'B'
  );

  // 4. GROUNDED AI CONTEXT BUNDLE BUILDER
  const grounding = await request({
    hostname: 'localhost',
    port: 5173,
    path: '/api/knowledge-graph/grounding/concept_art32_226_writs',
    method: 'GET',
  });
  const bundle = grounding.body;

  assertTest(
    '10. Grounded AI Context Bundle Construction',
    grounding.status === 200 &&
      bundle?.concept?.id === 'concept_art32_226_writs' &&
      bundle?.unitTitleEn.includes('Constitution') &&
      bundle?.groundingInstruction.includes('Samacheer Kalvi')
  );

  // 5. GROUNDED LESSON GENERATION
  const aiLesson = await request(
    {
      hostname: 'localhost',
      port: 5173,
      path: '/api/ai/generate-lesson',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { topicId: 'topic_polity_fundamental_rights', language: 'en' }
  );

  assertTest(
    '11. Grounded AI Lesson Generation with Samacheer Kalvi Citations',
    aiLesson.status === 200 &&
      typeof aiLesson.body?.title === 'string' &&
      typeof aiLesson.body?.samacheerCitation === 'string'
  );

  // 6. FINAL SUMMARY
  console.log('\n===============================================================');
  const passed = testResults.filter((r) => r.status === 'PASSED').length;
  const failed = testResults.filter((r) => r.status === 'FAILED').length;
  console.log(`TOTAL AUDIT TESTS: ${testResults.length} | PASSED: ${passed} | FAILED: ${failed}`);
  console.log('===============================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runKnowledgeGraphTests().catch((err) => {
  console.error('Fatal audit failure:', err);
  process.exit(1);
});
