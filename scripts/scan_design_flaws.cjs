const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(fullPath));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      results.push(fullPath);
    }
  });
  return results;
}

const files = walk(path.join(__dirname, '..', 'src'));
console.log(`Scanning ${files.length} source files for UI/UX flaws...`);

const findings = [];

files.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');

  lines.forEach((line, idx) => {
    const lineNum = idx + 1;

    // 1. Raw 'x' or 'X' in button or close link
    if (/<button[^>]*>\s*[xX✕×]\s*<\/button>/.test(line) || />\s*&times;\s*<\/button>/.test(line)) {
      findings.push({
        file: path.relative(path.join(__dirname, '..'), file),
        line: lineNum,
        type: 'RAW_X_MARK',
        snippet: line.trim(),
      });
    }

    // 2. Both Lucide <X /> and text 'x' in same button or duplicated close button
    if (line.includes('<X ') && line.includes('className') && (line.includes('✕') || line.includes('Close') || line.includes('×'))) {
      findings.push({
        file: path.relative(path.join(__dirname, '..'), file),
        line: lineNum,
        type: 'DUPLICATE_CLOSE_MARK',
        snippet: line.trim(),
      });
    }

    // 3. Substandard padding or tiny button classes
    if (line.includes('<button') && (line.includes('p-0.5') || line.includes('p-1 ') || line.includes('h-6 ') || line.includes('h-5 ') || line.includes('h-4 '))) {
      if (!line.includes('min-h-') && !line.includes('minHeight')) {
        findings.push({
          file: path.relative(path.join(__dirname, '..'), file),
          line: lineNum,
          type: 'TINY_TOUCH_TARGET',
          snippet: line.trim(),
        });
      }
    }

    // 4. Broken font or inline style anomalies
    if (line.includes('fontFamily:') && (line.includes('Times') || line.includes('serif'))) {
      findings.push({
        file: path.relative(path.join(__dirname, '..'), file),
        line: lineNum,
        type: 'SERIF_FALLBACK',
        snippet: line.trim(),
      });
    }

    // 5. Hardcoded unstyled font sizes
    if (line.includes('fontSize:') && (/fontSize:\s*['"]?[6789]px/.test(line))) {
      findings.push({
        file: path.relative(path.join(__dirname, '..'), file),
        line: lineNum,
        type: 'MICROSCOPIC_FONT',
        snippet: line.trim(),
      });
    }
  });
});

console.log(`Found ${findings.length} design flaw candidates:`);
const byType = {};
findings.forEach(f => {
  byType[f.type] = (byType[f.type] || 0) + 1;
});
console.log(byType);

console.log('\nTop 25 specific findings:');
findings.slice(0, 35).forEach(f => {
  console.log(`[${f.type}] ${f.file}:${f.line} -> ${f.snippet.slice(0, 100)}`);
});
