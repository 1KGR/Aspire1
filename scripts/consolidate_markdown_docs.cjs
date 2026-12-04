const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const archiveDir = path.join(rootDir, 'docs', 'archive');
const targetMasterFile = path.join(rootDir, 'ASPIRE1_MASTER_DOCUMENTATION.md');

const sections = [
  {
    title: '1. Core Development, Environment & Deployment',
    files: [
      'DEVELOPMENT.md',
      'ENVIRONMENT.md',
      'SECURITY.md',
      'DEPLOYMENT_PRODUCTION_GUIDE.md',
      'ASPIRE1_GITHUB_GEMINI_SETUP_REPORT.md',
    ]
  },
  {
    title: '2. Architecture & Release Candidates (RC2 / RC3)',
    files: [
      'ASPIRE1_RC2_ARCHITECTURE.md',
      'RC2_CURRENT_ARCHITECTURE.md',
      'ASPIRE1_RC2_PRODUCTION_CHECKLIST.md',
      'ASPIRE1_RC2_REAL_SERVICE_MATRIX.md',
      'ASPIRE1_RC2_REAL_SERVICE_REPORT.md',
      'ASPIRE1_RC2_SECURITY_AUDIT.md',
      'ASPIRE1_RC2_TEST_REPORT.md',
      'ASPIRE1_RC3_DATA_MIGRATION.md',
      'ASPIRE1_RC3_DEPLOYMENT_GUIDE.md',
      'ASPIRE1_RC3_LIVE_SERVICE_VERIFICATION.md',
      'ASPIRE1_RC3_LIVE_VERIFICATION_REPORT.md',
      'ASPIRE1_RC3_PRODUCTION_MATRIX.md',
      'ASPIRE1_RC3_PRODUCTION_REPORT.md',
      'ASPIRE1_RC3_SECURITY_REPORT.md',
    ]
  },
  {
    title: '3. Stage Implementation & Validation (Stages 3 to 9)',
    files: [
      'ASPIRE1_STAGE3_PRACTICE_REPORT.md',
      'ASPIRE1_STAGE4_ADAPTIVE_REPORT.md',
      'ASPIRE1_STAGE5_AI_TEACHER_REPORT.md',
      'STAGE_7C_BETA_OBSERVATION_REPORT.md',
      'STAGE_8_BETA_OBSERVATION_REPORT.md',
      'STAGE_8_BETA_PROTOCOL.md',
      'STAGE_8_DAILY_METRICS.md',
      'STAGE_8_FIX_LOG.md',
      'STAGE_8_RELEASE_CERTIFICATION.md',
      'STAGE_8_RELEASE_GATE.md',
      'STAGE_8_UX_ISSUES.md',
      'STAGE_9_BACKLOG.md',
      'STAGE_9_IMPLEMENTATION_REPORT.md',
    ]
  },
  {
    title: '4. Phase Progress, Quality Assurance & Audit Reports',
    files: [
      'PHASE9_QA_REPORT.md',
      'PHASE11_QA_REPORT.md',
      'PHASE11_5_BRAND_MIGRATION.md',
      'PHASE11_5_QA_REPORT.md',
      'PHASE12_BETA_READINESS.md',
      'PHASE12_HUMAN_TEST_PROTOCOL.md',
      'PHASE12_PRODUCTION_GAP_REPORT.md',
      'PHASE12_QA_REPORT.md',
      'PHASE12_UX_FRICTION_LOG.md',
      'PHASE13_BETA_METRICS.md',
      'PHASE13_BETA_OBSERVATION_LOG.md',
      'PHASE13_BETA_TEST_PROTOCOL.md',
      'PHASE13_FEATURE_REQUESTS.md',
      'PHASE13_QA_REPORT.md',
      'ASPIRE1_RC1_ACCEPTANCE_REPORT.md',
      'ASPIRE1_RC1_HUMAN_TEST_LOG.md',
      'PHASE_FINAL_UI_UX_AUDIT.md',
      'ASPIRE1_FINAL_QA_REPORT.md',
    ]
  }
];

function sanitizeAnchor(filename) {
  return filename.toLowerCase().replace(/[^a-z0-9]/g, '-');
}

console.log('--- Starting Aspire1 Markdown Consolidation ---');

// Validate all files exist
let totalFilesCount = 0;
const allFilesToProcess = [];

for (const sec of sections) {
  for (const filename of sec.files) {
    const filePath = path.join(rootDir, filename);
    if (!fs.existsSync(filePath)) {
      console.error(`Error: File not found: ${filePath}`);
      process.exit(1);
    }
    allFilesToProcess.push(filename);
    totalFilesCount++;
  }
}

console.log(`Validated ${totalFilesCount} markdown files for consolidation.`);

// Build master content
let masterContent = `# Aspire1 Master Documentation\n\n`;
masterContent += `> Consolidated single-file documentation for Aspire1 encompassing architecture, environments, deployment guides, stage reports, test logs, and quality assurance audits.\n\n`;
masterContent += `* **Total Consolidated Documents**: ${totalFilesCount}\n`;
masterContent += `* **Consolidated Date**: ${new Date().toISOString()}\n`;
masterContent += `* **Archive Directory**: [\`docs/archive/\`](docs/archive/)\n\n`;
masterContent += `<a id="table-of-contents"></a>\n`;
masterContent += `## Table of Contents\n\n`;

for (const sec of sections) {
  masterContent += `### ${sec.title}\n\n`;
  for (const filename of sec.files) {
    const anchor = sanitizeAnchor(filename);
    masterContent += `- [${filename}](#${anchor})\n`;
  }
  masterContent += `\n`;
}

masterContent += `---\n\n`;

// Append content of each file
let fileIndex = 1;
for (const sec of sections) {
  for (const filename of sec.files) {
    const filePath = path.join(rootDir, filename);
    const rawContent = fs.readFileSync(filePath, 'utf8');
    const anchor = sanitizeAnchor(filename);

    console.log(`[${fileIndex}/${totalFilesCount}] Appending: ${filename}`);

    masterContent += `<a id="${anchor}"></a>\n\n`;
    masterContent += `## Section ${fileIndex}: ${filename}\n\n`;
    masterContent += `*Original File: [\`${filename}\`](docs/archive/${filename})* | [Back to Table of Contents](#table-of-contents)\n\n`;
    masterContent += rawContent.trim();
    masterContent += `\n\n---\n\n`;

    fileIndex++;
  }
}

// Write ASPIRE1_MASTER_DOCUMENTATION.md
fs.writeFileSync(targetMasterFile, masterContent, 'utf8');
console.log(`Master file written: ${targetMasterFile} (${(Buffer.byteLength(masterContent, 'utf8') / 1024).toFixed(1)} KB)`);

// Create docs/archive directory
if (!fs.existsSync(archiveDir)) {
  fs.mkdirSync(archiveDir, { recursive: true });
  console.log(`Created archive directory: ${archiveDir}`);
}

// Move individual files to docs/archive
console.log('Archiving original files to docs/archive/...');
for (const filename of allFilesToProcess) {
  const srcPath = path.join(rootDir, filename);
  const destPath = path.join(archiveDir, filename);
  fs.copyFileSync(srcPath, destPath);
  fs.unlinkSync(srcPath);
}

console.log('Successfully archived all 50 files.');
console.log('--- Consolidation Complete! ---');
