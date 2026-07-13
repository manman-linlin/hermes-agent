// Move to electron/dist directory to isolate from node_modules tree
const path = require('path');
const fs = require('fs');

// Write results to a known location
const outFile = 'D:/tmp/electron-test-output.txt';
try {
  const e = require('electron');
  fs.writeFileSync(outFile, 'electron type: ' + typeof e + '\n');
  if (e && e.app) {
    fs.appendFileSync(outFile, 'app found: ' + typeof e.app + '\n');
    fs.appendFileSync(outFile, 'BrowserWindow found: ' + typeof e.BrowserWindow + '\n');
  }
} catch(err) {
  fs.writeFileSync(outFile, 'ERROR: ' + err.message + '\n' + err.stack + '\n');
}
