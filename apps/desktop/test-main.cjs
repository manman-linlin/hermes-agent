
const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 800, height: 600 });
  win.loadURL('data:text/html,<h1>Test</h1>');
  console.log('Window created');
  setTimeout(() => app.quit(), 2000);
});
