// Prepara dist/: la misma app que usan el .exe y el .apk.
import { build } from 'esbuild';
import { cp, mkdir, readFile, rm } from 'node:fs/promises';

const pkg = JSON.parse(await readFile('package.json', 'utf8'));
const out = process.env.RACHA_OUT || 'dist';
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp('app', out, { recursive: true });
await cp('node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2', out + '/fuente.woff2');
await build({
  entryPoints: ['src/host.js'], outfile: out + '/host.js', bundle: true, minify: true, format: 'iife', target: 'chrome110',
  define: {
    __VERSION__: JSON.stringify(process.env.RACHA_VERSION || pkg.version),
    __REPO__: JSON.stringify(process.env.GITHUB_REPOSITORY || ''),
    __EMULATOR__: JSON.stringify(process.env.RACHA_EMULATOR === '1'),
  },
});
console.log('Listo: ' + out);
