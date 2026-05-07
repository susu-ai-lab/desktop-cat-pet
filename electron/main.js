import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { app, BrowserWindow, ipcMain, screen } = require('electron');
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let mainWindow;
const PET_WINDOW_SIZE = 256;

const isDev = process.env.NODE_ENV !== 'production' && !app.isPackaged;

function createWindow() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;

  mainWindow = new BrowserWindow({
    width: PET_WINDOW_SIZE,
    height: PET_WINDOW_SIZE,
    x: width - PET_WINDOW_SIZE,
    y: height - PET_WINDOW_SIZE,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    hasShadow: false,
    skipTaskbar: true,
    backgroundColor: '#00000000',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  mainWindow.setAlwaysOnTop(true, 'floating');
  mainWindow.webContents.on('did-finish-load', async () => {
    const hasElectronApi = await mainWindow.webContents.executeJavaScript(
      'Boolean(window.electronAPI?.moveWindow)'
    );
    console.log('[desktop-cat-pet] preload electronAPI available:', hasElectronApi);
  });

  if (isDev) {
    mainWindow.loadURL('http://127.0.0.1:5173');
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

ipcMain.handle('pet-window-get-position', (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win || win.isDestroyed()) return [0, 0];
  return win.getPosition();
});

ipcMain.on('pet-window-move', (event, payload = {}) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win || win.isDestroyed()) return;
  const deltaX = Number(payload.deltaX) || 0;
  const deltaY = Number(payload.deltaY) || 0;
  if (deltaX === 0 && deltaY === 0) return;
  const [windowX, windowY] = win.getPosition();

  win.setPosition(
    Math.round(windowX + deltaX),
    Math.round(windowY + deltaY)
  );
});

ipcMain.on('pet-window-drag-start', () => {});
ipcMain.on('pet-window-drag-end', () => {});
