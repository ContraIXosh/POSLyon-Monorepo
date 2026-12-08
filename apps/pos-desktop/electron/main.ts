import path from 'node:path';
import { app, BrowserWindow, ipcMain } from 'electron';
import { getLocalSchemaVersion, LocalDatabase, openLocalDatabase } from './db/sqlite';

let localDb: LocalDatabase | null = null;

function createMainWindow(): BrowserWindow {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    title: 'POSLyon — Terminal POS Local-First',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) {
    void win.loadURL(devUrl);
  } else {
    void win.loadFile(path.join(__dirname, '../dist/renderer/index.html'));
  }

  return win;
}

void app.whenReady().then(() => {
  const dbPath =
    process.env.POSLYON_SQLITE_PATH ??
    path.join(app.getPath('userData'), 'poslyon-local.db');
  localDb = openLocalDatabase(dbPath);

  ipcMain.handle('poslyon:get-terminal-info', () => ({
    platform: process.platform,
    sqliteSchemaVersion: localDb ? getLocalSchemaVersion(localDb) : 0,
  }));

  createMainWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on('window-all-closed', () => {
  localDb?.close();
  localDb = null;
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
