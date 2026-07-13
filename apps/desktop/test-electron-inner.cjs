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
  result = 'ERROR: ' + err.message + '\n';
}
fs.writeFileSync('D:/tmp/electron-inner-result.txt', result);
