import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { App } from '@capacitor/app';

const hash = s => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h & 0x7fffffff) || 1; };

export function createMobile() {
  if (!Capacitor.isNativePlatform()) return null;
  let last = '', queue = Promise.resolve();
  const ready = (async () => {
    await LocalNotifications.createChannel({ id: 'avisos', name: 'Avisos de tareas y eventos', importance: 5, visibility: 1, vibration: true });
    await LocalNotifications.createChannel({ id: 'resumen', name: 'Resumen de la mañana y de la noche', importance: 3, visibility: 1 });
    await LocalNotifications.registerActionTypes({ types: [
      { id: 'tarea', actions: [{ id: 'hecha', title: 'Hecha' }, { id: 'p10', title: 'En 10 min' }, { id: 'p60', title: 'En 1 h' }] },
      { id: 'evento', actions: [{ id: 'hecha', title: 'Completado' }, { id: 'p10', title: 'En 10 min' }, { id: 'p60', title: 'En 1 h' }] },
    ] });
  })().catch(() => {});
  return {
    setTheme: t => SystemBars.setStyle({ style: t === 'dark' || t === 'medio' ? SystemBarsStyle.Dark : t === 'auto' ? SystemBarsStyle.Default : SystemBarsStyle.Light }).catch(() => {}),
    permission: async () => (await LocalNotifications.checkPermissions()).display,
    request: async () => (await LocalNotifications.requestPermissions()).display,
    /** Sustituye todos los avisos programados. list: [{key, at, title, body, type, extra}] */
    schedule(list) {
      const sig = JSON.stringify(list);
      if (sig === last) return queue;
      last = sig;
      queue = queue.then(async () => {
        await ready;
        const { notifications: old } = await LocalNotifications.getPending();
        const keep = new Set(list.map(n => hash(n.key)));
        const gone = old.filter(n => !keep.has(n.id)).map(n => ({ id: n.id }));
        if (gone.length) await LocalNotifications.cancel({ notifications: gone });
        if (list.length) await LocalNotifications.schedule({ notifications: list.map(n => ({
          id: hash(n.key), title: n.title, body: n.body, channelId: n.type ? 'avisos' : 'resumen',
          schedule: { at: new Date(n.at), allowWhileIdle: true }, ...(n.type ? { actionTypeId: n.type } : {}), extra: n.extra || {}, autoCancel: true,
        })) });
      }).catch(() => { last = ''; });
      return queue;
    },
    onAction: cb => LocalNotifications.addListener('localNotificationActionPerformed', a => cb(a.actionId, a.notification?.extra || {})),
    onActive: cb => App.addListener('appStateChange', s => cb(s.isActive)),
    onBack: cb => App.addListener('backButton', () => { if (!cb()) App.minimizeApp(); }),
  };
}
