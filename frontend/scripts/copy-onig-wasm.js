const fs = require('fs');
const path = require('path');

const src = path.join(
  __dirname,
  '..',
  'node_modules',
  'vscode-oniguruma',
  'release',
  'onig.wasm',
);
const dest = path.join(__dirname, '..', 'public', 'onig.wasm');

fs.copyFileSync(src, dest);
