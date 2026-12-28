const [owner, repo] = (process.env.GITHUB_REPOSITORY || 'usuario/racha').split('/');
module.exports = {
  appId: 'es.racha.app',
  productName: 'Racha',
  directories: { output: 'salida', buildResources: 'build' },
  files: ['electron/**', 'dist/**', 'package.json'],
  extraMetadata: { version: process.env.RACHA_VERSION || require('./package.json').version },
  win: { target: [{ target: 'nsis', arch: ['x64'] }], icon: 'build/icon.png' },
  nsis: { oneClick: true, perMachine: false, artifactName: 'Racha-Windows.${ext}', shortcutName: 'Racha', language: '3082' },
  electronLanguages: ['es', 'en-US'],
  publish: { provider: 'github', owner, repo },
};
