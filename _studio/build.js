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
  const cover = o.cover && input(o.cover), bg = o.bg && input(o.bg), gallery = (o.gallery || []).map(input);
  const pics = (o.sections || []).map(s => (s.photos || []).map(input));
  const itemPics = (o.sections || []).map(s => (s.items || []).map(i => i.photo && input(i.photo)));
  const taken = new Set(['index.html', 'contact.vcf', 'qr.png', 'qr.svg', 'photo.jpg', 'logo.png']);
  for (const f of files) { if (taken.has(f.src) || /^(reel|gallery|sec|item)-|^(cover|bg)\.jpg$/.test(f.src)) fail('file name clashes: ' + f.src); taken.add(f.src); }

  const url = BASE + o.slug + '/';
  fs.mkdirSync(dir, { recursive: true });
  const d = { ...o, qr: 'qr.png', photo: photo && 'photo.jpg', logo: logo && 'logo.png', files, sections: (o.sections || []).map((s, i) => s.items ? { ...s, items: s.items.map((x, j) => x.photo ? { ...x, photo: `item-${i + 1}-${j + 1}.jpg` } : x) } : s.photos ? { ...s, photos: pics[i].map((p, j) => `sec-${i + 1}-${j + 1}.jpg`) } : s), bg: bg && 'bg.jpg', cover: cover && 'cover.jpg', gallery: gallery.map((g, i) => `gallery-${i + 1}.jpg`), reels: (o.reels || []).map((r, i) => ({ ...r, cover: covers[i] && `reel-${i + 1}.jpg` })) };
  // Re-encoding also drops location and camera data from the photo.
  if (photo) await sharp(photo).rotate().resize(1000, 1200, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 82 }).toFile(path.join(dir, 'photo.jpg'));
  if (logo) await sharp(logo).rotate().resize(400, 200, { fit: 'inside', withoutEnlargement: true }).png().toFile(path.join(dir, 'logo.png'));
  if (bg) await sharp(bg).rotate().resize(1600, 1600, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 78 }).toFile(path.join(dir, 'bg.jpg'));
  if (cover) await sharp(cover).rotate().resize(1400, 1000, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 82 }).toFile(path.join(dir, 'cover.jpg'));
  for (const [i, g] of gallery.entries()) await sharp(g).rotate().resize(1400, 1400, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 82 }).toFile(path.join(dir, `gallery-${i + 1}.jpg`));
  for (const [i, l] of pics.entries()) for (const [j, p] of l.entries()) await sharp(p).rotate().resize(1400, 1400, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 82 }).toFile(path.join(dir, `sec-${i + 1}-${j + 1}.jpg`));
  for (const [i, l] of itemPics.entries()) for (const [j, p] of l.entries()) if (p) await sharp(p).rotate().resize(900, 900, { fit: 'inside', withoutEnlargement: true }).flatten({ background: '#fff' }).jpeg({ quality: 82 }).toFile(path.join(dir, `item-${i + 1}-${j + 1}.jpg`));
  for (const [i, c] of covers.entries()) if (c) await sharp(c).rotate().resize(540, 960, { fit: 'cover' }).jpeg({ quality: 80 }).toFile(path.join(dir, `reel-${i + 1}.jpg`));
  for (const f of files) fs.copyFileSync(f.from, path.join(dir, f.src));
  if (html) fs.copyFileSync(html, path.join(dir, 'index.html')); // client's own page, kept as it is
  else fs.writeFileSync(path.join(dir, 'index.html'), T.page(d, o.theme, url));

  fs.writeFileSync(path.join(dir, 'contact.vcf'), T.vcard(o, url));

  const q = { errorCorrectionLevel: 'M', margin: 4 };
  await QR.toFile(path.join(dir, 'qr.png'), url, { ...q, width: 1000 });
  await QR.toFile(path.join(dir, 'qr.svg'), url, { ...q, type: 'svg' });

  fs.mkdirSync(path.dirname(record), { recursive: true });
  const keep = ['slug', 'name', 'role', 'company', 'tagline', 'about', 'phone', 'whatsapp', 'viber', 'email', 'website', 'address', 'map', 'social', 'links', 'videos', 'reels', 'sections', 'layout', 'others', 'bg', 'bgtone', 'photo', 'logo', 'cover', 'gallery', 'files', 'own', 'color', 'theme', 'cred', 'dept', 'badge', 'phone2', 'email2', 'telegram', 'messenger', 'booking'];
  // The record names the built files, so the order desk can load it again.
  const r = { ...o, photo: d.photo, logo: d.logo, bg: d.bg, cover: d.cover, gallery: d.gallery, sections: d.sections, own: !!html, files: files.map(f => ({ label: f.label, file: f.src })), reels: d.reels.map(({ cover, ...x }) => cover ? { ...x, cover } : x) };
  fs.writeFileSync(record, JSON.stringify(Object.fromEntries(keep.filter(k => r[k] && r[k].length !== 0).map(k => [k, r[k]])), null, 2) + '\n');
  const all = fs.readdirSync(path.dirname(record)).filter(f => f.endsWith('.json')).map(f => JSON.parse(fs.readFileSync(path.join(path.dirname(record), f), 'utf8')));
  fs.writeFileSync(path.join(path.dirname(record), 'LIST.md'), T.list(all, BASE));
  console.log(url);
})().catch(e => fail(e.message));
