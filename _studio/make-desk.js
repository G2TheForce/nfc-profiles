/* Writes the public order desk (../desk/) from the sources in this folder. */
const fs = require('fs'), path = require('path');
const at = f => path.join(__dirname, f), out = path.join(__dirname, '..', 'desk');
let html = fs.readFileSync(at('desk.html'), 'utf8');
const swap = (a, b) => { if (!html.includes(a)) throw new Error('not found: ' + a); html = html.replace(a, b); };
swap('<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"></script>', '<script src="qrcode.js"></script>');
swap('<script src="themes.js"></script>', '<script src="themes.js"></script>\n<script src="gh.js"></script>');
const cut = html.indexOf('</style>') + 8;
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="referrer" content="no-referrer">
<style>[hidden]{display:none!important}</style>
${html.slice(0, cut)}
</head>
<body class="locked">${html.slice(cut)}</body>
</html>
`);
for (const f of ['themes.js', 'gh.js']) fs.copyFileSync(at(f), path.join(out, f));
fs.copyFileSync(require.resolve('qrcode-generator'), path.join(out, 'qrcode.js'));
// HEIC decoder (libheif, LGPL-3.0). The page loads it only when a HEIC photo is picked.
fs.copyFileSync(path.join(path.dirname(require.resolve('libheif-js/package.json')), 'libheif-wasm', 'libheif-bundle.js'), path.join(out, 'heif.js'));
