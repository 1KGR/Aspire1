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
    } else if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.css')) {
      results.push(fullPath);
    }
  });
  return results;
}

const files = walk(path.join(__dirname, '..', 'src'));

console.log('Searching for search inputs and X marks...');
files.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  const rel = path.relative(path.join(__dirname, '..'), f);

  if (content.includes('type="search"') || content.includes("type='search'")) {
    console.log(`[type="search"] in ${rel}`);
  }

  // Count <X or <XIcon occurrences in each file
  const xMatches = content.match(/<X\s/g) || [];
  if (xMatches.length > 2) {
    console.log(`[multiple <X /> icons (${xMatches.length})] in ${rel}`);
  }
});
