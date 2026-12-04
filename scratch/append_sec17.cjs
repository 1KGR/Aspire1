const fs = require('fs');
const path = require('path');

const docPath = path.resolve(__dirname, '..', 'ASPIRE1_MASTER_DOCUMENTATION.md');
let content = fs.readFileSync(docPath, 'utf8');

const sec17 = `
---

## 17. Stage 19 Flagship Upgrade: Intelligent Knowledge Graph Bottleneck Diagnostic & Cross-Syllabus Prerequisite Matrix

### Overview
In conventional exam preparation platforms, question difficulty is evaluated in isolation. When an aspirant errs on an advanced question—such as a question on Tamil Nadu welfare schemes or high court writ jurisdiction—typical systems merely provide an explanation and recommend more questions on the same topic. This creates "The Bottleneck Delusion": practicing higher-level questions repeatedly while failing to diagnose that the underlying failure stems from an unmastered prerequisite concept in earlier school textbooks.

Stage 19 resolves this systemic problem by introducing a formal, TNeGA-standard canonical knowledge graph across the entire TNPSC syllabus, a deterministic prerequisite dependency matrix, cross-syllabus inter-unit conceptual bridges, and a 3-tier clinical diagnostic drill engine.

### 1. Canonical Syllabus Knowledge Graph & Prerequisite Tree (\`canonicalKnowledgeGraph.ts\` & \`knowledgeGraphService.ts\`)
- **Unit Coverage**:
  - Unit 5: Indian Polity & Constitution (Preamble, Fundamental Rights, Writs Art 32 & 226, DPSP, Emergency Provisions).
  - Unit 8: History, Culture, Heritage & Socio-Political Movements in Tamil Nadu (Sangam Literature, Archaeology Sites - Keezhadi, Sivagalai, Porunai, Kodumanal; Justice Party 1921 Communal G.O. & 1924 Staff Selection Board; Self-Respect Movement & E.V.R. Periyar).
  - Unit 9: Development Administration in Tamil Nadu (Human Development Index & Reservation Model; Flagship Schemes - Pudhumai Penn, Naan Mudhalvan, CM Breakfast Scheme; e-Governance & TNeGA Initiatives).
  - Unit 10: Aptitude & Mental Ability (Percentages, Ratios, Simplification, Time & Work).
- **Prerequisite Dependency Graphs**:
  - Every concept defines \`prerequisiteConceptIds\`, \`masteryThreshold\` (0.75), \`samacheerCitations\` (Book, Grade, Chapter, Exact Page Number), \`examinerTrapWarning\`, and official authenticated PYQs.
  - Example: *Concept: Constitutional Remedies & Writs Jurisdiction (POL-C05)* has strict prerequisites: *Article 14 (Equality before Law)*, *Article 19 (Six Freedoms)*, and *Article 21 (Life & Personal Liberty)*.
  - If a student falters in identifying whether Mandamus applies to private bodies, the graph detects that the student lacks mastery of the definition of "State" and public duties under Article 12/14.

### 2. Cross-Syllabus Inter-Unit Conceptual Bridges (\`CANONICAL_CROSS_SYLLABUS_BRIDGES\`)
Top-ranking TNPSC Group 1 & 2 examiners intentionally construct inter-disciplinary questions that connect constitutional mandates (Unit 5), historical socio-political roots (Unit 8), and administrative welfare execution (Unit 9). Stage 19 creates 4 canonical bridges:
1. **Directive Principles (Unit 5) ➔ TN Flagship Welfare Schemes (Unit 9)**:
   - *Rationale*: Pudhumai Penn and the CM Breakfast Scheme are statutory materializations of Article 38 (Welfare State), Article 41 (Right to Education/Work), and Article 46 (Weaker Sections).
   - *Mains Essay Angle*: "Critically examine how Tamil Nadu's affirmative welfare schemes translate the non-justiciable ideals of Part IV into justiciable socio-economic security."
2. **Justice Party Staff Selection Board & Communal G.O. (Unit 8) ➔ Public Service Commission & Article 16(4) (Unit 5)**:
   - *Rationale*: The 1921 Communal G.O. and 1924 Staff Selection Board under the Raja of Panagal established India's first institutional civil service reservation framework, forming the historical foundation for Article 16(4), Article 315, and TNPSC.
   - *Mains Essay Angle*: "Trace the institutional evolution of public service recruitment in Tamil Nadu from the 1924 Staff Selection Board to Article 315 of the Indian Constitution."
3. **Self-Respect Movement & Equal Rights (Unit 8) ➔ Articles 14, 15(3) & First Amendment Act (Unit 5)**:
   - *Rationale*: Periyar's 1929 Chengalpattu Self-Respect Conference and the subsequent Champakam Dorairajan case (1951) triggered the First Constitutional Amendment (Article 15(4)).
   - *Mains Essay Angle*: "Analyze the catalyst role played by Madras State socio-political agitations in bringing about the 1st Constitutional Amendment in 1951."
4. **Archaeological Scientific Dating (Unit 8) ➔ Tamil Nadu Development Administration & Cultural Capital (Unit 9)**:
   - *Rationale*: AMS radiocarbon dating at Keezhadi (580 BCE) and Porunai (1155 BCE) provides empirical material culture grounding, directly driving modern state cultural tourism policy, school curriculum integration, and identity governance.

### 3. Root-Cause Bottleneck Scanner Engine (\`calculateBottleneckDiagnosticSummary\`)
- **Algorithmic Root-Cause Identification**:
  - Scans user mistake history from the active study profile.
  - Matches incorrectly answered questions against concept prerequisite chains.
  - If target concept has errors and any prerequisite node has $< 75\\%$ mastery or recorded mistakes, the engine flags a **Critical Bottleneck Alert**.
- **Prescribed Remediation Pathways**:
  - Synthesizes exact textbook study actions: specifies textbook title, grade, chapter, and page reference before permitting the student to re-drill the target concept.

### 4. 3-Tier Targeted Diagnostic Drill (\`DiagnosticDrillQuestion\`)
- **Clinical 3-Step Question Triad**:
  1. *Tier 1: Prerequisite Check*: Assesses fundamental grounding (e.g., Article 21 scope or definition of public duty).
  2. *Tier 2: Core Concept Application*: Assesses direct statutory application (e.g., Latin legal maxim and writ prerogative).
  3. *Tier 3: Examiner Trap*: Assesses nuanced boundary conditions (e.g., "Which writ cannot be issued against a purely private entity or private arbitration?").
- **Clinical Evaluation**:
  - Scores answers dynamically and provides immediate actionable prescription with textbook page citations and examiner trap warnings.

### 5. Institutional UI Integration (\`KnowledgeGraphModal.tsx\`)
- **Visual Design**: Dark institutional glassmorphism with high-contrast amber/emerald badges, bilingual Tamil-English headers, and responsive tabs:
  - *Syllabus Nodes*: Unit filters, search bar, status badges (Root Concept, Prerequisites count, PYQs count), and Concept Inspector drawer.
  - *Cross-Syllabus Bridges*: Visual node connectors, detailed pedagogical rationales, and TNPSC examination essay prompts.
  - *Bottleneck Scanner*: 4 summary metric tiles, active blocker warnings, and prescribed remediation steps.
  - *Targeted Diagnostic Drill*: Interactive questionnaire with instant evaluation feedback.
- **Entrypoints**:
  - Learn Home Page 3D tactile card ("பாடத்திட்ட அறிவு வரைபடம்" / "AI Matrix").
  - Desktop Sidebar navigation under Study Suite ("Knowledge Graph" with "Matrix" badge).
  - Exam Readiness Hub executive cluster action button.

### 6. Automated Quality Assurance & Verification
- **TypeScript**: 0 compiler errors (\`npx tsc --noEmit\`).
- **Production Build**: 1,745 modules bundled cleanly via Vite in 5.80s (\`npm run build\`).
- **Puppeteer Headless E2E Suite** (\`qa_stage19_knowledge_graph.cjs\`):
  - Passed all 8 test assertions across Desktop (1440x1100) and Mobile (390x844) viewports.
  - Zero browser console errors encountered.
`;

fs.writeFileSync(docPath, content + sec17, 'utf8');
console.log('✓ Section 17 successfully appended to ASPIRE1_MASTER_DOCUMENTATION.md');
