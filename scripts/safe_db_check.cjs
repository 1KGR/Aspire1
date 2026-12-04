const fs = require('fs');
const path = require('path');

const envPath = path.resolve(__dirname, '../.env');
if (!fs.existsSync(envPath)) {
  console.log('Error: .env file does not exist');
  process.exit(1);
}

const content = fs.readFileSync(envPath, 'utf8');

function maskUrl(urlStr) {
  try {
    const u = new URL(urlStr.trim().replace(/^["']|["']$/g, ''));
    return {
      valid: true,
      protocol: u.protocol,
      host: u.hostname,
      port: u.port,
      database: u.pathname,
      user: u.username,
      hasPassword: Boolean(u.password && u.password.length > 0),
      searchParams: u.search
    };
  } catch (err) {
    return { valid: false, error: err.message };
  }
}

const dbMatch = content.match(/^DATABASE_URL\s*=\s*(.+)$/m);
const directMatch = content.match(/^DIRECT_URL\s*=\s*(.+)$/m);

console.log('--- SAFELY AUDITING ENVIRONMENT VARIABLES (CREDENTIALS MASKED) ---');
if (dbMatch) {
  const info = maskUrl(dbMatch[1]);
  console.log('DATABASE_URL detected:');
  console.log('  Protocol:    ', info.protocol);
  console.log('  Host:        ', info.host);
  console.log('  Port:        ', info.port);
  console.log('  Database:    ', info.database);
  console.log('  User:        ', info.user);
  console.log('  Password Set:', info.hasPassword ? 'YES (Length: ' + (info.hasPassword ? 'Configured' : 'No') + ')' : 'NO');
  console.log('  Params:      ', info.searchParams);
} else {
  console.log('DATABASE_URL: NOT FOUND in .env');
}

if (directMatch) {
  const info = maskUrl(directMatch[1]);
  console.log('DIRECT_URL detected:');
  console.log('  Protocol:    ', info.protocol);
  console.log('  Host:        ', info.host);
  console.log('  Port:        ', info.port);
  console.log('  Database:    ', info.database);
  console.log('  User:        ', info.user);
  console.log('  Password Set:', info.hasPassword ? 'YES (Length: ' + (info.hasPassword ? 'Configured' : 'No') + ')' : 'NO');
  console.log('  Params:      ', info.searchParams);
} else {
  console.log('DIRECT_URL: NOT FOUND in .env');
}
