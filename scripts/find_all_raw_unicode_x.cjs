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
    } else if (file.endsWith('.tsx')) {
      results.push(fullPath);
    }
  });
  return results;
}

const files = walk(path.join(__dirname, '..', 'src', 'components'));
const matches = [];

files.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  const lines = content.split('\n');
  lines.forEach((l, i) => {
    // Look for raw close marks: ✕ or × inside buttons or spans acting as close
    if ((l.includes('✕') || l.includes('×')) && !l.includes('multiplier') && !l.includes('Math') && !l.includes('calc')) {
      matches.push({
        file: path.relative(path.join(__dirname, '..'), f),
        line: i + 1,
        snippet: l.trim(),
      });
    }
  });
});

console.log(`Found ${matches.length} raw close/times mark lines:`);
matches.forEach(m => console.log(`${m.file}:${m.line} -> ${m.snippet}`));
