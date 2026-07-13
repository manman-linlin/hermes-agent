// Use electron from the specific dist path
const electronPath = 'D:\tmp\RuyiHermesAgent\node_modules\electron\dist\electron.exe';
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

// Write a script that the Electron binary will execute
const testScript = path.join(__dirname, 'test-electron-inner.cjs');
fs.writeFileSync(testScript, `
const fs = require('fs');
let result = '';
try {
  const e = require('electron');
  result = 'electron type: ' + typeof e + '\n';
  if (typeof e === 'object' && e !== null) {
    result += 'keys: ' + Object.keys(e).slice(0, 15).join(', ') + '\n';
    result += 'has app: ' + (!!e.app) + '\n';
    result += 'has BrowserWindow: ' + (!!e.BrowserWindow) + '\n';
  } else {
    result += 'value: ' + String(e).slice(0, 200) + '\n';
  }
} catch(err) {
  result = 'ERROR: ' + err.message + '\n' + err.stack + '\n';
}
fs.writeFileSync('D:/tmp/electron-inner-result.txt', result);
`);

const child = spawn(electronPath, [testScript], {
  stdio: ['ignore', 'pipe', 'pipe'],
  cwd: __dirname
});

let stdout = '', stderr = '';
child.stdout.on('data', d => stdout += d);
child.stderr.on('data', d => stderr += d);

child.on('close', code => {
  console.log('Exit:', code);
  if (stderr) console.log('STDERR:', stderr.slice(0, 500));
  if (stdout) console.log('STDOUT:', stdout.slice(0, 500));
  try {
    const result = fs.readFileSync('D:/tmp/electron-inner-result.txt', 'utf8');
    console.log(result);
  } catch(e) {
    console.log('No result file');
  }
});
