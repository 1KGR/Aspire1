const http = require('http');
const { spawn } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const cp = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--window-size=390,844',
  '--remote-debugging-port=9222',
  'http://localhost:5173/?screen=target-year&qa=1'
]);

setTimeout(() => {
  http.get('http://127.0.0.1:9222/json/list', (res) => {
    let data = '';
    res.on('data', c => data += c);
    res.on('end', () => {
      const tabs = JSON.parse(data);
      const pageTab = tabs.find(t => t.type === 'page');
      if (!pageTab) {
        console.log('No page tab');
        cp.kill();
        return;
      }
      const WebSocket = require('ws'); // wait, is ws installed?
    });
  });
}, 1000);
