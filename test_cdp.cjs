const http = require('http');
const { spawn } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  'http://localhost:5173/?screen=home&qa=1'
]);

setTimeout(() => {
  http.get('http://127.0.0.1:9222/json/list', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log('Tabs:', data);
      cp.kill();
      process.exit(0);
    });
  }).on('error', (err) => {
    console.error('CDP Error:', err.message);
    cp.kill();
    process.exit(1);
  });
}, 1500);
