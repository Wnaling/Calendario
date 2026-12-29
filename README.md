# Racha

Tareas, calendario y rachas, con la misma app en Windows y Android y sincronización por Firebase.

## Instalar
En **Releases**, descarga `Racha-Windows.exe` para el PC o `Racha-Android.apk` para el móvil.

## Cómo está hecho
- `app/`: la app (pantallas y lógica).
- `src/`: conexión con Firebase, Windows y Android. `src/config.js` indica qué nube se usa.
- `electron/`: ventanas, alarma (`app/alarma.html`), bandeja, avisos y actualizaciones de Windows.
- `android/`: proyecto de Android (Capacitor).
- `firestore.rules`: reglas que hay que publicar en Firestore.
- `.github/workflows/fabricar.yml`: cada cambio en `main` fabrica los dos instaladores y publica una versión.

Para firmar el `.apk` hace falta el secreto `RACHA_ANDROID` (Settings → Secrets and variables → Actions).

## Probar en local
Con Node 24: `npm ci` y `npm start`.
