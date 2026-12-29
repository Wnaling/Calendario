const { app, BrowserWindow, Tray, Menu, Notification, globalShortcut, ipcMain, nativeImage, nativeTheme, protocol, net, screen, session, shell } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');

const DIST = path.join(__dirname, '..', 'dist');
const ICON = path.join(__dirname, 'icon.png');
const ORIGIN = 'racha://app';
const HIDDEN = process.argv.includes('--oculta');
const LOGIN = { args: ['--oculta'] };

let win = null, postit = null, alarm = null, alarmData = null, tray = null, quitting = false, updateReady = false;

app.setAppUserModelId('es.racha.app');
if (!app.requestSingleInstanceLock()) app.quit();
protocol.registerSchemesAsPrivileged([{ scheme: 'racha', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);

/* ---- posición de las ventanas ---- */
const stateFile = () => path.join(app.getPath('userData'), 'ventanas.json');
let state = {};
const loadState = () => { try { state = JSON.parse(fs.readFileSync(stateFile(), 'utf8')) || {}; } catch { state = {}; } };
const saveState = () => { try { fs.writeFileSync(stateFile(), JSON.stringify(state)); } catch {} };
function visible(b) {
  return !!b && screen.getAllDisplays().some(({ workArea: w }) => b.x < w.x + w.width - 60 && b.x + b.width > w.x + 60 && b.y >= w.y - 10 && b.y < w.y + w.height - 60);
}
function remember(w, key) {
  let t = null;
  const save = () => { clearTimeout(t); t = setTimeout(() => { if (!w.isDestroyed() && !w.isMinimized()) { state[key] = w.getNormalBounds(); saveState(); } }, 400); };
  w.on('move', save); w.on('resize', save);
}

const BG = { light: '#ECEDF1', medio: '#474E60', dark: '#0F1014' };
const SOURCE = { light: 'light', medio: 'dark', dark: 'dark', auto: 'system' };
const background = () => BG[state.theme] || (nativeTheme.shouldUseDarkColors ? BG.dark : BG.light);

const webPreferences = () => ({ preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, backgroundThrottling: false });
function guard(w) {
  w.webContents.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  w.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(ORIGIN + '/')) e.preventDefault(); });
}

function createMain() {
  const b = visible(state.main) ? state.main : { width: 1240, height: 800 };
  win = new BrowserWindow({ ...b, minWidth: 380, minHeight: 480, show: false, icon: ICON, title: 'Racha', autoHideMenuBar: true, backgroundColor: background(), webPreferences: webPreferences() });
  win.setMenu(null);
  guard(win); remember(win, 'main');
  win.once('ready-to-show', () => { if (!HIDDEN) win.show(); });
  win.on('close', e => {
    if (quitting) return;
    e.preventDefault(); win.hide();
    if (!state.trayHint) { state.trayHint = true; saveState(); notify('Racha sigue en la bandeja, junto al reloj, para poder avisarte. Para cerrarla del todo, clic derecho en su icono y «Salir de Racha».'); }
  });
  win.webContents.on('did-finish-load', () => { if (updateReady) win.webContents.send('update'); });
  win.loadURL(ORIGIN + '/index.html');
}
function showMain() { if (!win) return; if (win.isMinimized()) win.restore(); win.show(); win.focus(); }

function createPostit() {
  const wa = screen.getPrimaryDisplay().workArea;
  const b = visible(state.postit) ? state.postit : { width: 300, height: 440, x: wa.x + wa.width - 324, y: wa.y + 24 };
  postit = new BrowserWindow({ ...b, minWidth: 220, minHeight: 200, frame: false, alwaysOnTop: true, skipTaskbar: true, maximizable: false, fullscreenable: false, show: false, icon: ICON, title: 'Post-it de Racha', backgroundColor: '#ffd6e0', webPreferences: webPreferences() });
  guard(postit); remember(postit, 'postit');
  postit.once('ready-to-show', () => postit?.showInactive());
  postit.on('closed', () => { postit = null; });
  postit.loadURL(ORIGIN + '/index.html?ventana=postit');
}
function togglePostit(on) {
  const want = typeof on === 'boolean' ? on : !postit;
  if (want && !postit) createPostit(); else if (want) postit.show(); else postit?.destroy();
  state.postitOpen = want; saveState();
}

/* ---- alarma: ventana por encima de todo, sin quitar el teclado a lo que se esté haciendo ---- */
function setAlarm(data) {
  alarmData = data;
  if (!data.items.length) { alarm?.destroy(); return; }
  if (alarm) { alarm.webContents.send('alarm', data); return; }
  const w = alarm = new BrowserWindow({ width: 480, height: 260, useContentSize: true, frame: false, resizable: false, maximizable: false, minimizable: false, fullscreenable: false, alwaysOnTop: true, show: false, icon: ICON, title: 'Alarma de Racha', backgroundColor: background(), webPreferences: { ...webPreferences(), autoplayPolicy: 'no-user-gesture-required' } });
  w.setAlwaysOnTop(true, 'screen-saver');
  guard(w);
  w.webContents.on('did-finish-load', () => w.webContents.send('alarm', alarmData));
  // Cerrarla con Alt+F4 la da por vista. destroy() también pasa por aquí, pero ya sin avisos.
  w.on('closed', () => { alarm = null; if (!quitting && alarmData.items.length) win?.webContents.send('alarmAct', { a: 'all' }); });
  w.loadURL(ORIGIN + '/alarma.html');
}
function sizeAlarm(h) {
  if (!alarm || !Number.isFinite(h)) return;
  const first = !alarm.isVisible();
  const wa = (first ? screen.getDisplayNearestPoint(screen.getCursorScreenPoint()) : screen.getDisplayMatching(alarm.getBounds())).workArea;
  const height = Math.round(Math.min(Math.max(h, 160), wa.height * 0.8)), b = alarm.getBounds();
  alarm.setBounds(first ? { x: Math.round(wa.x + (wa.width - 480) / 2), y: Math.round(wa.y + (wa.height - height) / 3), width: 480, height }
    : { ...b, y: Math.max(wa.y, Math.min(b.y, wa.y + wa.height - height)), height });
  if (first) alarm.showInactive();
  alarm.moveTop();
}

function notify(body) {
  if (!Notification.isSupported()) return;
  const n = new Notification({ title: 'Racha', body: String(body).slice(0, 300), icon: ICON });
  n.on('click', showMain); n.show();
}

function quit() { quitting = true; app.quit(); }

/* ---- bandeja ---- */
const toMenu = items => items.map(({ id, submenu, label, type, checked, enabled }) => ({
  label, type, checked, enabled, ...(submenu ? { submenu: toMenu(submenu) } : {}), ...(id ? { click: () => win?.webContents.send('tray', id) } : {}),
}));
function createTray() {
  tray = new Tray(nativeImage.createFromPath(ICON).resize({ width: 32, height: 32 }));
  tray.setToolTip('Racha');
  tray.setContextMenu(Menu.buildFromTemplate([{ label: 'Abrir Racha', click: showMain }, { label: 'Salir de Racha', click: quit }]));
  tray.on('click', showMain);
}

/* ---- mensajes de la app ---- */
const own = e => { try { return new URL(e.senderFrame.url).protocol === 'racha:'; } catch { return false; } };
const on = (c, fn) => ipcMain.on(c, (e, ...a) => { if (own(e)) fn(...a); });
const handle = (c, fn) => ipcMain.handle(c, (e, ...a) => { if (!own(e)) throw new Error('Origen no permitido'); return fn(...a); });
const backupDir = () => path.join(app.getPath('documents'), 'Racha', 'Copias');

function wire() {
  on('notify', notify);
  on('alarm', setAlarm);
  on('alarm:size', sizeAlarm);
  on('alarm:act', x => win?.webContents.send('alarmAct', x));
  on('show', showMain);
  on('postit', togglePostit);
  on('quit', quit);
  on('theme', t => {
    if (!SOURCE[t]) return;
    nativeTheme.themeSource = SOURCE[t];
    if (state.theme !== t) { state.theme = t; saveState(); }
    win?.setBackgroundColor(background());
  });
  on('tray:set', t => {
    if (!tray) return;
    tray.setImage(nativeImage.createFromDataURL(t.icon)); tray.setToolTip(t.tip);
    tray.setContextMenu(Menu.buildFromTemplate(toMenu(t.menu)));
  });
  on('shortcuts', want => {
    globalShortcut.unregisterAll();
    if (!want) return;
    globalShortcut.register('Alt+Shift+T', () => win?.webContents.send('add'));
    globalShortcut.register('Alt+Shift+P', () => togglePostit());
  });
  on('update:install', () => { if (updateReady) { quitting = true; require('electron-updater').autoUpdater.quitAndInstall(true, true); } });
  on('backups:open', () => { fs.mkdirSync(backupDir(), { recursive: true }); shell.openPath(backupDir()); });
  handle('autostart:get', () => app.getLoginItemSettings(LOGIN).openAtLogin);
  handle('autostart:set', v => { app.setLoginItemSettings({ ...LOGIN, openAtLogin: !!v }); });
  handle('backup', async (day, json) => {
    if (!/^\d{4}-\d\d-\d\d$/.test(day) || typeof json !== 'string') throw new Error('Copia no válida');
    const dir = backupDir(); await fs.promises.mkdir(dir, { recursive: true });
    await fs.promises.writeFile(path.join(dir, `racha-${day}.json`), json);
    const old = (await fs.promises.readdir(dir)).filter(f => /^racha-\d{4}-\d\d-\d\d\.json$/.test(f)).sort().slice(0, -14);
    for (const f of old) await fs.promises.unlink(path.join(dir, f));
  });
}

/* ---- actualizaciones desde GitHub ---- */
function updates() {
  if (!app.isPackaged) return;
  const { autoUpdater } = require('electron-updater');
  autoUpdater.on('error', () => {});
  autoUpdater.on('update-downloaded', () => { updateReady = true; win?.webContents.send('update'); });
  const check = () => autoUpdater.checkForUpdates().catch(() => {});
  setTimeout(check, 10000); setInterval(check, 6 * 36e5);
}

app.on('second-instance', showMain);
app.on('before-quit', () => { quitting = true; });
app.on('window-all-closed', () => { if (quitting) app.quit(); });
app.whenReady().then(() => {
  loadState();
  protocol.handle('racha', req => {
    const file = path.normalize(path.join(DIST, decodeURIComponent(new URL(req.url).pathname)));
    if (!file.startsWith(DIST + path.sep)) return new Response('No encontrado', { status: 404 });
    return net.fetch(pathToFileURL(file).toString());
  });
  session.defaultSession.setPermissionRequestHandler((_w, p, cb) => cb(p === 'clipboard-sanitized-write'));
  nativeTheme.themeSource = SOURCE[state.theme] || 'system';
  wire(); createTray(); createMain();
  if (state.postitOpen) createPostit();
  updates();
});
