import { initializeApp } from 'firebase/app';
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, onAuthStateChanged, signInWithEmailAndPassword, sendPasswordResetEmail, signOut, connectAuthEmulator } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentSingleTabManager, memoryLocalCache, collection, doc, setDoc, updateDoc, deleteDoc, deleteField, onSnapshot, FieldPath, connectFirestoreEmulator, waitForPendingWrites } from 'firebase/firestore';
import { firebaseConfig } from './config.js';
import { changes } from './diff.js';

const ERR = {
  'auth/invalid-credential': 'El correo o la contraseña no son correctos.',
  'auth/invalid-login-credentials': 'El correo o la contraseña no son correctos.',
  'auth/wrong-password': 'El correo o la contraseña no son correctos.',
  'auth/user-not-found': 'El correo o la contraseña no son correctos.',
  'auth/invalid-email': 'Ese correo no es válido.',
  'auth/missing-password': 'Escribe la contraseña.',
  'auth/user-disabled': 'Ese usuario está desactivado en Firebase.',
  'auth/too-many-requests': 'Demasiados intentos. Espera unos minutos y prueba otra vez.',
  'auth/network-request-failed': 'No hay conexión con la nube. Revisa tu internet.',
  'auth/operation-not-allowed': 'Falta activar «Correo electrónico/contraseña» en Firebase.',
};
export const errText = e => ERR[e?.code] || 'No se pudo entrar (' + (e?.code || 'error desconocido') + ').';

export function createCloud() {
  const app = initializeApp(firebaseConfig);
  const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
  let localCache;
  try { localCache = persistentLocalCache({ tabManager: persistentSingleTabManager({ forceOwnership: true }) }); } catch { localCache = memoryLocalCache(); }
  const db = initializeFirestore(app, { localCache });
  if (__EMULATOR__) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    connectFirestoreEmulator(db, '127.0.0.1', 8080);
  }

  return {
    onUser: cb => onAuthStateChanged(auth, u => cb(u ? { uid: u.uid, email: u.email } : null)),
    signIn: (email, pass) => signInWithEmailAndPassword(auth, email.trim(), pass),
    reset: email => sendPasswordResetEmail(auth, email.trim()),
    /** Espera a que suba lo pendiente (máx. 5 s) y cierra la sesión. Devuelve false si quedaba algo sin subir. */
    async signOut() {
      const ok = await Promise.race([waitForPendingWrites(db).then(() => true), new Promise(r => setTimeout(() => r(false), 5000))]);
      if (!ok) return false;
      await signOut(auth);
      return true;
    },
    /** Colección privada del usuario. Las escrituras se guardan al momento en el dispositivo y suben cuando hay conexión. */
    items(uid, onError) {
      const col = collection(db, 'users', uid, 'items');
      const known = new Map();
      const fail = e => onError(e);
      return {
        set(id, data) {
          const ref = doc(col, id), prev = known.get(id);
          known.set(id, data);
          if (!prev) { setDoc(ref, data).catch(fail); return; }
          const ch = changes(prev, data);
          if (!ch.length) return;
          const args = ch.flatMap(c => [new FieldPath(...c.path), c.del ? deleteField() : c.value]);
          updateDoc(ref, ...args).catch(e => (e?.code === 'not-found' ? setDoc(ref, data).catch(fail) : fail(e)));
        },
        remove(id) { known.delete(id); deleteDoc(doc(col, id)).catch(fail); },
        listen(cb) {
          return onSnapshot(col, { includeMetadataChanges: true }, s => {
            const docs = {};
            s.forEach(d => { docs[d.id] = d.data(); known.set(d.id, docs[d.id]); });
            for (const k of [...known.keys()]) if (!docs[k] && !s.metadata.fromCache && !s.metadata.hasPendingWrites) known.delete(k);
            cb({ docs, offline: s.metadata.fromCache, pending: s.metadata.hasPendingWrites });
          }, fail);
        },
      };
    },
  };
}
