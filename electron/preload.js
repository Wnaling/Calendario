const { contextBridge, ipcRenderer } = require('electron');
const send = c => (...a) => ipcRenderer.send(c, ...a);
const EVENTS = new Set(['tray', 'add', 'update', 'alarm', 'alarmAct']);
contextBridge.exposeInMainWorld('rachaNative', {
  notify: send('notify'),
  alarm: send('alarm'),
  alarmAct: send('alarm:act'),
  alarmSize: send('alarm:size'),
  setTray: send('tray:set'),
  setShortcuts: send('shortcuts'),
  togglePostit: send('postit'),
  showMain: send('show'),
  openBackups: send('backups:open'),
  installUpdate: send('update:install'),
  quit: send('quit'),
  setTheme: send('theme'),
  getAutostart: () => ipcRenderer.invoke('autostart:get'),
  setAutostart: v => ipcRenderer.invoke('autostart:set', v),
  backup: (day, json) => ipcRenderer.invoke('backup', day, json),
  on: (name, cb) => { if (EVENTS.has(name)) ipcRenderer.on(name, (_e, v) => cb(v)); },
});
