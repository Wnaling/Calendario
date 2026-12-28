// Une la app con el sistema: nube (Firebase), Windows (Electron) y Android (Capacitor).
import { createCloud, errText } from './cloud.js';
import { createMobile } from './mobile.js';

const native = window.rachaNative || null; // lo pone electron/preload.js
const role = new URLSearchParams(location.search).get('ventana') === 'postit' ? 'postit' : 'app';
const channel = native ? new BroadcastChannel('racha') : null;

const newer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };

window.host = {
  role, native, errText,
  version: __VERSION__,
  /** Ajusta también lo que dibuja el sistema: barra de título en Windows, barra de estado en Android. */
  setTheme(t) { native?.setTheme(t); this.mobile?.setTheme(t); },
  mobile: createMobile(),
  // Solo la ventana principal habla con la nube; el post-it le pasa sus cambios.
  cloud: role === 'app' ? createCloud() : null,
  peer: channel && { send: m => channel.postMessage(m), on: cb => { channel.onmessage = e => cb(e.data); } },
  /** Android: busca un instalador más nuevo en GitHub. En Windows lo hace electron/main.js. */
  async newApk() {
    if (!this.mobile || !__REPO__) return null;
    try {
      const r = await fetch('https://api.github.com/repos/' + __REPO__ + '/releases/latest');
      if (!r.ok) return null;
      const j = await r.json(), v = String(j.tag_name || '').replace(/^v/, ''), a = (j.assets || []).find(x => /\.apk$/.test(x.name));
      return a && newer(v, __VERSION__) ? { version: v, url: a.browser_download_url } : null;
    } catch { return null; }
  },
};
if (window.host.mobile) document.documentElement.classList.add('android');
