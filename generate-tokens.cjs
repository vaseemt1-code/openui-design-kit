const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const t = require('../tokens/tokens.json');
const kebab = k => k.replace(/[A-Z]/g, x => '-' + x.toLowerCase());
const vars = (prefix, data) => Object.entries(data).map(([k,v]) => '  --' + prefix + '-' + kebab(k) + ': ' + v + ';').join('\n');
const common = ['font','space','radius'].map(k => vars(k,t[k])).join('\n');
const palette = mode => vars('color', t.color[mode]) + '\n  --shadow: ' + t.shadow[mode] + ';';
const css = '/* Generated from tokens/tokens.json; run npm run tokens. */\n:root {\n  color-scheme: light;\n' + common + '\n' + palette('light') + '\n}\n[data-theme="dark"] {\n  color-scheme: dark;\n' + palette('dark') + '\n}\n@media (prefers-color-scheme: dark) {\n  :root:not([data-theme]) {\n    color-scheme: dark;\n' + palette('dark') + '\n  }\n}\n';
if (process.argv.includes('--check')) {
  if (fs.readFileSync(path.join(root,'css/tokens.css'),'utf8') !== css) throw Error('Generated tokens are out of date.');
} else fs.writeFileSync(path.join(root,'css/tokens.css'),css);
