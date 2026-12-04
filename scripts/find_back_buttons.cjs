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
  // Match <button ... > ... </button>
  const regex = /<button[^>]*class(?:Name)?=["'][^"']*(?:py-1|py-1\.5|h-7|h-8|h-9)[^"']*["'][^>]*>[\s\S]*?<\/button>/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    matches.push({
      file: path.relative(path.join(__dirname, '..'), f),
      snippet: match[0].replace(/\s+/g, ' ').slice(0, 120),
    });
  }
});

console.log(`Found ${matches.length} substandard button blocks:`);
matches.slice(0, 30).forEach(m => console.log(`${m.file} -> ${m.snippet}`));
