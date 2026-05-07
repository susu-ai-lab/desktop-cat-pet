const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getWindowPosition() {
    return ipcRenderer.invoke('pet-window-get-position');
  },
  moveWindow(deltaX, deltaY) {
    ipcRenderer.send('pet-window-move', { deltaX, deltaY });
  },
  startWindowDrag() {
    ipcRenderer.send('pet-window-drag-start');
  },
  endWindowDrag() {
    ipcRenderer.send('pet-window-drag-end');
  }
});
