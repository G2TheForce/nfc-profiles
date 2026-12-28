/* Usage: node build.js <order.json> [--files <dir>] [--out <repo root>] [--replace]
   Builds <slug>/ (page, contact file, QR, resized images) and updates _orders/. */
const fs = require('fs'), path = require('path');
const QR = require('qrcode'), sharp = require('sharp');
const T = require('./themes.js');

const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf(n); return i < 0 ? null : args[i + 1]; };
const fail = m => { console.error('Error: ' + m); process.exit(1); };
const BASE = 'https://g2theforce.github.io/nfc-profiles/';
const ROOT = path.resolve(opt('--out') || path.join(__dirname, '..'));

(async () => {
  if (!args[0]) fail('give an order file');
  const src = path.resolve(args[0]);
  const o = JSON.parse(fs.readFileSync(src, 'utf8'));
  const from = path.resolve(opt('--files') || path.dirname(src));
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(o.slug || '')) fail('slug must be lowercase letters, digits and hyphens');
  if (!String(o.name || '').trim()) fail('name is missing');
  if (!o.html && !T.THEMES[o.theme]) fail('theme must be one of: ' + Object.keys(T.THEMES).join(', '));

  const dir = path.join(ROOT, o.slug), record = path.join(ROOT, '_orders', o.slug + '.json');
  if (fs.existsSync(dir) && !(fs.existsSync(record) && args.includes('--replace')))
    fail(`${o.slug}/ already exists. ${fs.existsSync(record) ? 'Pass --replace to rebuild it.' : 'It was not made by this tool, so it is left alone.'}`);

  // Every named file must exist inside the files folder before anything is written.
  const input = f => {
    const p = path.resolve(from, f);
    if (!p.startsWith(from + path.sep) || !fs.existsSync(p)) fail('file not found: ' + f);
    return p;
  };
  const photo = o.photo && input(o.photo), logo = o.logo && input(o.logo), html = o.html && input(o.html);
  const files = (o.files || []).map(f => ({ label: f.label || path.basename(f.file), from: input(f.file), src: path.basename(f.file).toLowerCase().replace(/[^a-z0-9.]+/g, '-') }));
  const covers = (o.reels || []).map(r => r.cover && input(r.cover));
  const taken = new Set(['index.html', 'contact.vcf', 'qr.png', 'qr.svg', 'photo.jpg', 'logo.png']);
  for (const f of files) { if (taken.has(f.src) || /^reel-\d+\.jpg$/.test(f.src)) fail('file name clashes: ' + f.src); taken.add(f.src); }

  const url = BASE + o.slug + '/';
  fs.mkdirSync(dir, { recursive: true });
  const d = { ...o, qr: 'qr.png', photo: photo && 'photo.jpg', logo: logo && 'logo.png', files, reels: (o.reels || []).map((r, i) => ({ ...r, cover: covers[i] && `reel-${i + 1}.jpg` })) };
  // Re-encoding also drops location and camera data from the photo.
  if (photo) await sharp(photo).rotate().resize(1000, 1200, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 82 }).toFile(path.join(dir, 'photo.jpg'));
  if (logo) await sharp(logo).rotate().resize(400, 200, { fit: 'inside', withoutEnlargement: true }).png().toFile(path.join(dir, 'logo.png'));
  for (const [i, c] of covers.entries()) if (c) await sharp(c).rotate().resize(540, 960, { fit: 'cover' }).jpeg({ quality: 80 }).toFile(path.join(dir, `reel-${i + 1}.jpg`));
  for (const f of files) fs.copyFileSync(f.from, path.join(dir, f.src));
  if (html) fs.copyFileSync(html, path.join(dir, 'index.html')); // client's own page, kept as it is
  else fs.writeFileSync(path.join(dir, 'index.html'), T.page(d, o.theme, url));

  const v = s => String(s || '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
  const words = o.name.trim().split(/\s+/), last = words.length > 1 ? words.pop() : '';
  const tel = T.phoneDigits(o.phone), web = T.webUrl(o.website);
  fs.writeFileSync(path.join(dir, 'contact.vcf'), ['BEGIN:VCARD', 'VERSION:3.0', `N:${v(last)};${v(words.join(' '))};;;`, `FN:${v(o.name)}`,
    o.company && `ORG:${v(o.company)}`, o.role && `TITLE:${v(o.role)}`, tel && `TEL;TYPE=CELL:+${tel}`, o.email && `EMAIL:${v(o.email)}`,
    o.address && `ADR;TYPE=WORK:;;${v(o.address)};;;;`, web && `URL:${web}`, `URL:${url}`, 'END:VCARD'].filter(Boolean).join('\r\n') + '\r\n');

  const q = { errorCorrectionLevel: 'M', margin: 4 };
  await QR.toFile(path.join(dir, 'qr.png'), url, { ...q, width: 1000 });
  await QR.toFile(path.join(dir, 'qr.svg'), url, { ...q, type: 'svg' });

  fs.mkdirSync(path.dirname(record), { recursive: true });
  const keep = ['slug', 'name', 'role', 'company', 'tagline', 'about', 'phone', 'whatsapp', 'viber', 'email', 'website', 'address', 'map', 'social', 'links', 'videos', 'reels', 'sections', 'theme'];
  fs.writeFileSync(record, JSON.stringify(Object.fromEntries(keep.filter(k => o[k]).map(k => [k, o[k]])), null, 2) + '\n');
  const all = fs.readdirSync(path.dirname(record)).filter(f => f.endsWith('.json')).sort().map(f => JSON.parse(fs.readFileSync(path.join(path.dirname(record), f), 'utf8')));
  const cell = s => String(s || '').replace(/[|\n]/g, ' ');
  fs.writeFileSync(path.join(path.dirname(record), 'LIST.md'), '# Profiles\n\n| Name | Theme | Link | QR |\n|---|---|---|---|\n' +
    all.map(p => `| ${cell(p.name)} | ${p.theme || 'own page'} | ${BASE}${p.slug}/ | [PNG](../${p.slug}/qr.png), [SVG](../${p.slug}/qr.svg) |`).join('\n') + '\n');
  console.log(url);
})().catch(e => fail(e.message));
