const fs = require('fs');
const electron = require('electron');
fs.writeFileSync('test-electron-result.txt', 
  'electron type: ' + typeof electron + '\n' +
  'keys: ' + (electron ? Object.keys(electron).slice(0, 20).join(', ') : 'N/A') + '\n'
);
console.log('type:', typeof electron);
console.log('electron:', electron);
if (typeof electron === 'string') {
  console.log('electron path:', electron);
}
