const fs = require('fs');
const path = require('path');
const electron = require('electron');
fs.writeFileSync(path.join(__dirname, 'electron-test-output.txt'),
  'TYPEOF: ' + typeof electron + '\n' +
  'VALUE: ' + String(electron).slice(0, 200) + '\n'
);
// If it's the API, try accessing app
if (typeof electron === 'object' && electron !== null && electron.app) {
  fs.appendFileSync(path.join(__dirname, 'electron-test-output.txt'), 'app.isReady: ' + electron.app.isReady() + '\n');
}
