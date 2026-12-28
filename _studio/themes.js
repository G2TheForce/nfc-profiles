/* Profile themes. Used by build.js (Node) and by the order desk page (browser). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ProfileThemes = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const phoneDigits = v => {
    let n = String(v || '').replace(/\D/g, '').replace(/^00/, '');
    if (/^9[678]\d{8}$/.test(n)) n = '977' + n; // Nepali mobile without country code
    else if (/^0\d{7,9}$/.test(n)) n = '977' + n.slice(1); // Nepali landline, such as 01-5551234
    return n;
  };
  const webUrl = v => {
    v = String(v || '').trim();
    if (!v) return '';
    if (!/^[a-z][a-z0-9+.-]*:/i.test(v)) v = 'https://' + v.replace(/^\/+/, '');
    return /^https?:\/\/[^\s"<>]+$/i.test(v) ? v : '';
  };
  const SOCIAL = {
    facebook: ['Facebook', 'https://facebook.com/', '<path fill="currentColor" stroke="none" d="M14 22v-8h3l.5-3.500H14V8.200c0-1 .5-1.9 2-1.900h1.600V3.300S16.2 3 14.8 3C12 3 10.2 4.7 10.2 7.700v2.800H7V14h3.200v8z"/>'],
    instagram: ['Instagram', 'https://instagram.com/', '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".7" fill="currentColor"/>'],
    tiktok: ['TikTok', 'https://tiktok.com/@', '<path d="M14 3v12.500a4 4 0 1 1-4-4M14 3c.3 3 2.3 5 5.5 5.2"/>'],
    youtube: ['YouTube', 'https://youtube.com/@', '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path fill="currentColor" d="M10 9l5 3-5 3z"/>'],
    linkedin: ['LinkedIn', 'https://linkedin.com/in/', '<path d="M5 10v9M10 19v-9M10 14c0-5 8-5.5 8 0v5"/><circle cx="5" cy="5.5" r="1" fill="currentColor"/>'],
    x: ['X', 'https://x.com/', '<path d="M4 4l16 16M20 4L4 20"/>'],
    threads: ['Threads', 'https://www.threads.com/@', '<text x="12" y="17" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="currentColor" stroke="none">@</text>'],
    snapchat: ['Snapchat', 'https://www.snapchat.com/add/', '<path d="M12 3c-3 0-4.5 2-4.5 5v2.500L5.5 11l2 1.500c-.5 2-2 3-3.5 3.5 1 1 2.5 1 3.5 1.200C8.5 19 10 18.5 12 20c2-1.5 3.5-1 4.5-2.8 1-.2 2.5-.2 3.5-1.2-1.5-.5-3-1.5-3.5-3.500l2-1.5-2-.5V8c0-3-1.5-5-4.5-5z"/>'],
    pinterest: ['Pinterest', 'https://www.pinterest.com/', '<text x="12" y="17" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="currentColor" stroke="none">P</text>'],
    github: ['GitHub', 'https://github.com/', '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'],
    behance: ['Behance', 'https://www.behance.net/', '<text x="12" y="17" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="currentColor" stroke="none">Be</text>']
  };
  const handleUrl = (base, v) => {
    v = String(v || '').trim();
    if (!v) return '';
    if (/^https?:/i.test(v) || /^(www\.|m\.)?[\w-]+\.(com|net|me|be|tv|gle)\b/i.test(v)) return webUrl(v);
    return webUrl(base + encodeURIComponent(v.replace(/^@/, '')).replace(/%2F/g, '/'));
  };
  const socialUrl = (k, v) => handleUrl(SOCIAL[k][1], v);
  const ytId = v => (webUrl(v).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})/) || [])[1] || '';
  const site = v => { const h = (webUrl(v).match(/^https?:\/\/([^/]+)/) || [])[1] || ''; return /facebook|fb\./.test(h) ? 'Facebook' : /instagram/.test(h) ? 'Instagram' : /tiktok/.test(h) ? 'TikTok' : /youtu/.test(h) ? 'YouTube' : /vimeo/.test(h) ? 'Vimeo' : h.replace(/^www\./, ''); };
  const PLAY = '<svg class="play" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#000" opacity=".65"/><path fill="#fff" d="M19 14l16 10-16 10z"/></svg>';
  const I = {
    call: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.9.7 2.800a2 2 0 0 1-.5 2.100L8.1 9.900a16 16 0 0 0 6 6l1.3-1.300a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.8.7a2 2 0 0 1 1.7 2z"/>',
    chat: '<path d="M4 20l1.3-4A8 8 0 1 1 8.5 19z"/>',
    office: '<path d="M5 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M16 10h2a2 2 0 0 1 2 2v9M3 21h18M9 7h3M9 11h3M9 15h3"/>',
    whatsapp: '<path d="M3.5 20.5l1.2-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l.5-2-2-.8-1 .9a5 5 0 0 1-2.2-2.2l.9-1-.8-2z"/>',
    viber: '<path d="M6 3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-5l-4 4v-4H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z"/><path d="M12.5 6.5a4 4 0 0 1 4 4M8 7c0 4 2.5 6.5 6.5 6.5"/>',
    telegram: '<path d="M21 3.5L3 10.700l6.5 2.500L12.5 20.500z"/><path d="M9.5 13.200L21 3.5"/>',
    messenger: '<path d="M12 3a9 8.5 0 0 0-5 15.500V21.500l3-1.600A9 8.5 0 1 0 12 3z"/><path d="M7.5 13l3-3 3 2.5 3-3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    file: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6"/>',
    day: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    link: '<path d="M7 17L17 7M9 7h8v8"/>'
  };
  const icon = p => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

  const petals = (n, d, r) => Array.from({ length: n }, (_, i) => `<path d="${d}" transform="rotate(${i * 360 / n})"/>`).join('');
  const THEMES = {
    himal: {
      name: 'Himal', bg: '#fff7ec', note: 'साँझको हिमाल, शान्त र न्यानो', bar: '#f6a57a',
      fonts: 'family=Yeseva+One&family=Mukta:wght@400;600;700',
      art: `<svg class="art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9785f"/><stop offset="1" stop-color="#fbd3a1"/></linearGradient></defs><path fill="url(#hs)" d="M0 0h400v300H0z"/><circle cx="292" cy="136" r="27" fill="#fff1d0"/><path fill="#d98d86" d="M0 205l58-46 40 26 62-78 48 58 36-32 60 62 44-34 52 40v99H0z"/><path fill="#fff4e6" d="M160 107l-31 39 17-6 12 9 13-10 20 7zM244 133l-21 19 13-2 9 7 10-6 9 2z"/><path fill="#8a5270" d="M0 238l70-50 66 48 70-62 72 60 56-38 66 46v58H0z"/><path fill="#3d2b4f" d="M0 268c60-34 110-18 170-6s130-34 230-8v46H0z"/></svg>`,
      css: `.np{background:#fff7ec;color:#33233f;--a:#3d2b4f;--on:#fff7ec;--line:#ecd6c2;--soft:#fbe6d0;font-family:Mukta,system-ui,sans-serif}
.np h1{font-family:"Yeseva One",Georgia,serif;font-weight:400}.np .hero{padding-top:148px}.np .art{height:205px}
.np .face{border:4px solid #fff7ec;border-radius:50%}.np .main{border-radius:99px}`
    },
    neon: {
      name: 'Neon', bg: '#03110f', note: 'भविष्यको प्रविधि जस्तो, अँध्यारो', bar: '#03110f',
      fonts: 'family=Oxanium:wght@500;700&family=Mukta:wght@400;600',
      art: `<svg class="art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path fill="#03110f" d="M0 0h400v300H0z"/><g fill="none" stroke="#0a2c27"><path d="M0 230h400M0 246h400M0 268h400M0 298h400M200 218L-120 300M200 218L0 300M200 218L110 300M200 218V300M200 218L290 300M200 218L400 300M200 218L520 300"/></g><g fill="none" stroke="var(--a,#2fe6c0)"><circle cx="200" cy="100" r="66" stroke-width="2" stroke-dasharray="90 18 6 18"/><circle cx="200" cy="100" r="78" stroke="#167a69" stroke-dasharray="2 10" stroke-width="6"/><path d="M20 48h46l14 14M380 48h-46l-14 14M20 150h40l12-12M380 150h-40l-12-12"/></g></svg>`,
      css: `.np{background:#03110f;color:#e2fff8;--a:#2fe6c0;--on:#03110f;--line:#124239;--soft:#08241f;--f:#08241f;font-family:Mukta,system-ui,sans-serif}
.np h1{font-family:Oxanium,system-ui,sans-serif;font-weight:700}.np .hero{padding-top:43px}.np .art{height:240px}
.np .face{width:108px;height:108px;border-radius:50%;margin-bottom:32px}.np .main,.np .side{border-radius:0;clip-path:polygon(9px 0,100% 0,100% calc(100% - 9px),calc(100% - 9px) 100%,0 100%,0 9px)}
.np .cover~.who{padding-top:12px}.np .foot{color:inherit;border-top:2px solid var(--a)}.np .row{border-radius:3px;border-left:2px solid var(--a)}.np .row i{border-radius:0;background:none;color:var(--a);width:22px}.np .social i{border-radius:8px}`
    },
    executive: {
      name: 'Executive', bg: '#ffffff', note: 'ठूलो फोटो, सफा सेतो, अफिसका लागि', bar: '#ffffff',
      fonts: 'family=Newsreader:opsz,wght@6..72,500&family=Mukta:wght@400;600;700',
      art: '',
      css: `.np{background:#fff;color:#14181c;--a:#7a1730;--on:#fff;--line:#dcdfe2;--soft:#f3f1f1;font-family:Mukta,system-ui,sans-serif}
.np h1{font-family:Newsreader,Georgia,serif;font-weight:500;font-size:34px}.np .hero{padding:0;text-align:left}
.np .face{width:100%;height:auto;aspect-ratio:1.2/1;border-radius:0;margin:0;font-size:84px}.np .who{padding:16px 18px 0}
.np .logo{left:16px;right:auto}.np .cover{position:static}.np .cover~.face{width:104px;height:116px;aspect-ratio:auto;margin:-60px 0 0 18px;font-size:34px;position:relative;border:4px solid #fff}.np .main{border-radius:4px}.np .side{border-radius:4px}.np .about{text-align:left}.np .row,.np .row i,.np .social i{border-radius:6px}`
    },
    mandala: {
      name: 'Mandala', bg: '#fff3d6', note: 'सिन्दूर र सयपत्री, नेपाली परम्परा', bar: '#b3151f',
      fonts: 'family=Yatra+One&family=Mukta:wght@400;600;700',
      art: `<svg class="art" viewBox="-240 -150 480 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="var(--a,#b3151f)" d="M-400-300h800v600h-800z"/><g fill="#000" fill-opacity=".2">${petals(16, 'M0-100C26-130 22-168 0-196C-22-168-26-130 0-100', 0)}</g><g fill="#f7a21b">${petals(20, 'M0-84C13-100 11-118 0-130C-11-118-13-100 0-84', 0)}</g><g fill="#ffd873">${petals(20, 'M0-80C6-88 6-96 0-104C-6-96-6-88 0-80', 0)}</g><circle r="80" fill="#fff3d6"/></svg>`,
      css: `.np{background:#fff3d6;color:#4a0d12;--a:#b3151f;--on:#fff3d6;--line:#efcf94;--soft:#ffe3a6;font-family:Mukta,system-ui,sans-serif}
.np h1{font-family:"Yatra One",Mukta,serif;font-weight:400}.np .hero{padding-top:64px}.np .art{height:240px}
.np .face{width:112px;height:112px;border-radius:50%;margin-bottom:76px}.np .main,.np .side{border-radius:12px}.np .row i{background:#f7a21b;color:#4a0d12}`
    },
    bazaar: {
      name: 'Bazaar', bg: '#ffd21f', note: 'चम्किलो रङ, पसल र क्रिएटरका लागि', bar: '#ffd21f',
      fonts: 'family=Baloo+2:wght@700;800&family=Mukta:wght@400;600;700',
      art: `<svg class="art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="#ffd21f" d="M0 0h400v260H0z"/><circle cx="40" cy="60" r="78" fill="#ff5c8a"/><path fill="#1747d1" d="M400 0v170A170 170 0 0 1 230 0z"/><path fill="#ff7a2f" d="M0 260v-70h70v70z"/><path fill="#fff" d="M330 260a35 35 0 0 1 70 0z"/></svg>`,
      css: `.np{background:#ffd21f;color:#141a33;--a:#1747d1;--on:#fff;--line:#141a33;--soft:#fff;font-family:Mukta,system-ui,sans-serif}
.np h1{font-family:"Baloo 2",Mukta,sans-serif;font-weight:800}.np .hero{padding-top:42px}.np .art{height:180px}
.np .face{width:126px;height:126px;border-radius:28px;border:5px solid #fff;transform:rotate(-3deg)}.np .main,.np .side{border-radius:13px}
.np .row{background:#fff}.np .row:nth-child(4n+2){background:#ff9fbb}.np .row:nth-child(4n+3){background:#a9c4ff}`
    }
  };
  // Button, icon and footer colours: [name, background, text]. The first is the theme's own.
  const COLORS = {
    himal: [['Plum', '#3d2b4f', '#fff7ec'], ['Forest', '#1f5245', '#fff7ec'], ['Rust', '#a03a20', '#fff7ec'], ['Navy', '#1d3a66', '#fff7ec']],
    neon: [['Teal', '#2fe6c0', '#03110f'], ['Sky', '#62c6ff', '#03110f'], ['Pink', '#ff7ab8', '#03110f'], ['Amber', '#ffc247', '#03110f']],
    executive: [['Wine', '#7a1730', '#ffffff'], ['Navy', '#173a6b', '#ffffff'], ['Green', '#1c5a3c', '#ffffff'], ['Black', '#14181c', '#ffffff']],
    mandala: [['Vermilion', '#b3151f', '#fff3d6'], ['Maroon', '#6b1230', '#fff3d6'], ['Green', '#0f5a3c', '#fff3d6'], ['Blue', '#1c3f7a', '#fff3d6']],
    bazaar: [['Blue', '#1747d1', '#ffffff'], ['Ink', '#141a33', '#ffffff'], ['Red', '#b81428', '#ffffff'], ['Purple', '#6a1b9a', '#ffffff']]
  };
  const color = (theme, name) => (COLORS[theme] || COLORS.himal).find(c => c[0] === name) || (COLORS[theme] || COLORS.himal)[0];
  // Sections whose items can have a photo and description; GRID ones show as cards unless set to a list.
  const CARDS = ['services', 'products', 'packages', 'projects', 'clients', 'team', 'events'], GRID = CARDS.slice(1);
  const viewOf = s => s.view || (s.type === 'cards' || GRID.includes(s.kind) ? 'grid' : 'list');
  const CHIPS = ['skills', 'languages', 'interests'];
  const BASE = `.np,.np *{box-sizing:border-box}.np{min-height:100%;display:flex;flex-direction:column;font-size:15px;line-height:1.45;overflow-wrap:anywhere}
.np .card{width:100%;max-width:460px;margin:0 auto;position:relative;flex:1;display:flex;flex-direction:column}.np .hero{position:relative;text-align:center;padding-inline:16px;isolation:isolate}
.np .art{position:absolute;inset:0 0 auto;width:100%;z-index:-1;display:block}
.np .face{width:108px;height:108px;object-fit:cover;display:grid;place-items:center;margin:0 auto 10px;background:var(--soft);color:var(--a);font-size:36px;font-weight:700}
.np .logo{position:absolute;top:12px;right:12px;height:40px;max-width:100px;object-fit:contain;background:#fff;border-radius:9px;padding:5px}
.np h1{font-size:30px;line-height:1.12;margin:0 0 3px;text-wrap:balance}.np p{margin:0}.np .role{font-weight:600}.np .tag{margin-top:5px}
.np .acts{display:flex;gap:8px;padding:14px 16px 2px}.np .acts>*{flex:1;min-height:44px;display:grid;place-items:center;font:600 15px Mukta,system-ui,sans-serif;text-decoration:none;cursor:pointer;border:0;border-radius:99px}
.np .main{background:var(--a);color:var(--on)}.np .side{background:var(--soft);color:inherit}
.np .about{padding:10px 18px 2px;white-space:pre-line;text-align:center}.np .rows{padding:14px 16px 2px;display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:dense;gap:7px}
.np .row{display:flex;align-items:center;gap:9px;min-height:50px;padding:8px 9px;background:var(--soft);border-radius:12px;color:inherit;text-decoration:none}.np .row.wide{grid-column:1/-1}.np .row i{flex:none;width:32px;height:32px;border-radius:10px;background:var(--a);color:var(--on);display:grid;place-items:center;font-style:normal}.np .row span{min-width:0}.np .row b,.np .row small{display:block;line-height:1.25}.np .row b{font-size:14px}.np .row small{font-size:13px;opacity:.82}
.np .social{display:flex;gap:4px;overflow-x:auto;margin-inline:-16px;padding:2px 12px 4px}.np .social a{flex:0 0 67px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:inherit;text-decoration:none;text-align:center;font-size:13px;line-height:1.25;font-weight:600}.np .social i{font-style:normal;font-weight:700;font-size:17px;width:42px;height:42px;margin:0 auto 4px;display:grid;place-items:center;border-radius:13px;background:var(--a);color:var(--on)}
.np .bg{position:sticky;top:0;flex:none;height:var(--vh,100vh);margin-bottom:calc(-1*var(--vh,100vh));overflow:hidden}.np .bg img,.np .bg span{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.np .hero.plain{padding-top:36px}.np .plain .face{margin-bottom:10px}.np.hasbg .foot{background:color-mix(in srgb,var(--f,var(--a)) 90%,transparent)}
.np .foot{background:var(--f,var(--a));color:var(--on);padding:18px 16px calc(12px + env(safe-area-inset-bottom,0px));font-size:14px;line-height:1.4}
.np .fhead{display:flex;justify-content:space-between;align-items:center;gap:18px}.np .fhead>:only-child{margin-inline:0 auto}.np .fname{display:block;font-size:17px;line-height:1.25;margin-bottom:3px}.np .fhead p{font-size:13px;opacity:.88}
.np .qr{flex:none;margin:0;text-align:center;font-size:13px}.np .qr img{display:block;width:92px;height:92px;border-radius:7px;background:#fff;margin-bottom:4px}.np .fhead>.qr:only-child{margin-inline:auto}
.np .foot dl{display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:dense;gap:8px 16px;margin:14px 0 0;padding-top:12px;border-top:1px solid color-mix(in srgb,currentColor 28%,transparent)}.np .foot dl div{min-width:0}.np .foot .long{grid-column:1/-1}.np .foot dt{font-size:13px;opacity:.82}.np .foot dd{margin:0}.np .foot a{display:inline-block;padding:2px 0;color:inherit;text-decoration:none;font-weight:600}.np .foot a:hover{text-decoration:underline}
.np .legal{margin-top:12px;padding-top:9px;border-top:1px solid color-mix(in srgb,currentColor 28%,transparent);font-size:13px;opacity:.88}
.np .gap{flex:1 0 22px}
.np img.cover{height:170px;object-fit:cover}.np .cover~.face{margin-bottom:10px}.np h1 small{font-size:.55em}.np .badge{display:inline-block;margin-top:8px;background:var(--a);color:var(--on);border-radius:99px;padding:2px 12px;font-weight:600;font-size:13px}
.np .photos{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.np .photos img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px}
.np .sec{padding:16px 16px 0}.np h2{font-size:18px;line-height:1.25;margin:0 0 8px;font-weight:700}
.np .shot{display:grid;place-items:center;position:relative;overflow:hidden;background:var(--a);border-radius:10px}.np .shot img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.np .play{position:relative}
.np .vid,.np .reel{display:block;color:inherit;text-decoration:none}.np .vid .shot{aspect-ratio:16/9}.np .vid b,.np .reel b{display:block;margin-top:4px;font-size:13px;line-height:1.3}.np .vids{display:grid;grid-template-columns:1fr 1fr;gap:9px 7px}.np .vid.on{grid-column:1/-1}.np .shot .play{width:28px;height:28px}.np .vid iframe{display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:12px}
.np .reels{display:grid;grid-template-columns:repeat(4,1fr);gap:8px 7px}.np .reel .shot{aspect-ratio:4/5}
.np ul{list-style:none;margin:0;padding:0}.np .items li{padding:7px 0;border-top:1px solid var(--line)}.np .items b,.np .items span{display:block}.np .items a{color:inherit;text-underline-offset:3px}.np .cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}.np article{display:flex;flex-direction:column;background:var(--soft);border-radius:12px;overflow:hidden;font-size:13px;line-height:1.35}.np .pic{display:block;aspect-ratio:4/3;color:inherit;text-decoration:none}.np .pic img,.np .nopic{display:grid;place-items:center;width:100%;height:100%;object-fit:cover}.np .nopic{background:var(--a);color:var(--on);font-size:32px;font-weight:700}
.np .info{flex:1;display:flex;flex-direction:column;gap:1px;padding:8px 10px 9px}.np .nm{color:inherit;font-size:14px;font-weight:700;line-height:1.3;text-decoration:none}.np .pr{font-weight:600}.np .info p{white-space:pre-line;opacity:.86}.np .info>:nth-last-child(2):not(:only-child){margin-bottom:6px}.np .buy{margin-top:auto;min-height:36px;display:grid;place-items:center;background:var(--a);color:var(--on);border-radius:9px;font-weight:600;font-size:14px;text-decoration:none}
.np .lines{grid-template-columns:1fr;gap:7px}.np .lines article{flex-direction:row}.np .lines .pic{flex:0 0 72px;aspect-ratio:auto;min-height:72px}
.np .text{white-space:pre-line}.np .btns{display:grid;gap:7px}.np .btns a{min-height:44px;display:grid;place-items:center;text-align:center;padding:8px 16px;background:var(--a);color:var(--on);font-weight:600;text-decoration:none;border-radius:12px}.np .chips{display:flex;flex-wrap:wrap;gap:6px}.np .chips li{background:var(--soft);border-radius:99px;padding:3px 12px;font-size:14px;font-weight:600}
.np a:focus-visible,.np button:focus-visible{outline:3px solid currentColor;outline-offset:3px}`;

  // Nothing is compulsory. Without a name, the best other detail becomes the heading.
  function named(d) {
    if (String(d.name || '').trim()) return d;
    const s = Object.values(d.social || {}).find(v => v && !/[/:]/.test(v));
    const name = d.company || d.role || (s && s.replace(/^@/, '')) || d.email || d.phone || d.phone2 || d.whatsapp || d.viber || 'Digital profile';
    return { ...d, name, company: name === d.company ? '' : d.company, role: name === d.role ? '' : d.role };
  }

  // Page sections in order. Built-in ones have fixed keys; added ones use their own id.
  const BUILTIN = { about: '', social: 'Social media', contact: '', videos: 'Videos', reels: 'Reels', photos: 'Photos' };
  const secId = (s, i) => s.id || 's' + i;
  function layoutOf(d) {
    const ids = (d.sections || []).map(secId), saved = (d.layout || []).filter(l => l.k in BUILTIN || ids.includes(l.k)), has = k => saved.some(l => l.k === k);
    const end = k => ({ k, hide: !!(d.layout || []).find(l => l.k === k)?.hide });
    return [...saved.map(l => ({ k: l.k, ...(l.k in BUILTIN ? { title: l.title ?? BUILTIN[l.k] } : {}), hide: !!l.hide })),
      ...Object.keys(BUILTIN).filter(k => !has(k)).map(k => ({ k, title: BUILTIN[k], hide: false })),
      ...ids.filter(k => !has(k)).map(k => ({ k, hide: false })), end('footer'), end('qr')];
  }

  function body(d, theme) {
    d = named(d);
    const t = THEMES[theme] || THEMES.himal;
    const initials = String(d.name || '?').trim().split(/\s+/).map(w => [...w][0]).slice(0, 2).join('').toUpperCase();
    const row = (href, ic, label, small) => href ? `<a class="row" href="${esc(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ''}><i>${icon(ic)}</i><span><b>${esc(label)}</b>${small ? `<small>${esc(small)}</small>` : ''}</span></a>` : '';
    const tel = phoneDigits(d.phone), wa = phoneDigits(d.whatsapp), vb = phoneDigits(d.viber), tel2 = phoneDigits(d.phone2);
    const tg = d.telegram && handleUrl('https://t.me/', d.telegram), ms = d.messenger && handleUrl('https://m.me/', d.messenger), book = webUrl(d.booking);
    const rows = [
      tel && row('tel:+' + tel, I.call, 'Call', d.phone),
      tel2 && row('tel:+' + tel2, I.office, 'Office', d.phone2),
      wa && row('https://wa.me/' + wa, I.whatsapp, 'WhatsApp', d.whatsapp),
      vb && row('viber://chat?number=%2B' + vb, I.viber, 'Viber', d.viber),
      tg && row(tg, I.telegram, 'Telegram', /[/:]/.test(d.telegram) ? '' : d.telegram),
      ms && row(ms, I.messenger, 'Messenger', /[/:]/.test(d.messenger) ? '' : d.messenger),
      d.email && row('mailto:' + d.email, I.mail, 'Email', d.email),
      d.email2 && d.email2 !== d.email && row('mailto:' + d.email2, I.mail, 'Email 2', d.email2),
      row(book, I.day, 'Book now'),
      row(webUrl(d.website), I.web, 'Website', String(d.website || '').replace(/^https?:\/\//, '').replace(/\/$/, '')),
      (d.address || webUrl(d.map)) && row(webUrl(d.map) || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(d.address), I.pin, 'Location', d.address || 'Open map'),
      ...(d.links || []).map(l => row(webUrl(l.url), I.link, l.label)),
      ...(d.files || []).map(f => f.src && `<a class="row" href="${esc(f.src)}" target="_blank" rel="noopener"><i>${icon(I.file)}</i><span><b>${esc(f.label)}</b><small>Open file</small></span></a>`)
    ].filter(Boolean);
    const wide = rows.map(r => ((r.match(/<small>(.*?)<\/small>/) || [])[1] || '').length > 15), narrow = rows.map((r, i) => i).filter(i => !wide[i]);
    if (narrow.length % 2) wide[narrow[narrow.length - 1]] = true;
    const contact = rows.map((r, i) => wide[i] ? r.replace('class="row"', 'class="row wide"') : r).join('');
    const social = Object.keys(SOCIAL).map(k => {
      const u = socialUrl(k, (d.social || {})[k]);
      return u ? `<a href="${esc(u)}" target="_blank" rel="noopener" ><i>${icon(SOCIAL[k][2])}</i>${SOCIAL[k][0]}</a>` : '';
    }).join('');
    const others = (d.others || []).filter(o => webUrl(o.url)).map(o => `<a href="${esc(webUrl(o.url))}" target="_blank" rel="noopener"><i>${esc([...(o.name || site(o.url))][0].toUpperCase())}</i>${esc(o.name || site(o.url))}</a>`).join('');
    const out = 'target="_blank" rel="noopener"';
    const video = v => {
      const id = ytId(v.url);
      return webUrl(v.url) ? `<a class="vid" href="${esc(webUrl(v.url))}" ${out}${id ? ` data-yt="${id}"` : ''}><span class="shot">${id ? `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy">` : ''}${PLAY}</span><b>${esc(v.title || (id ? 'Watch video' : 'Watch on ' + site(v.url)))}</b></a>` : '';
    };
    const grid = list => list.some(Boolean) ? `<div class="vids">${list.join('')}</div>` : '';
    const photos = list => list && list.length ? `<div class="photos">${list.map((g, i) => `<a href="${esc(g)}" ${out}><img src="${esc(g)}" alt="Photo ${i + 1}" loading="lazy"></a>`).join('')}</div>` : '';
    const reels = (d.reels || []).filter(r => webUrl(r.url)).map(r => `<a class="reel" href="${esc(webUrl(r.url))}" ${out}><span class="shot">${r.cover ? `<img src="${esc(r.cover)}" alt="" loading="lazy">` : ''}${PLAY}</span><b>${esc(r.title || site(r.url))}</b></a>`).join('');
    const content = s => {
      const items = (s.items || []).filter(i => i.a), list = f => items.length ? f() : '';
      if (s.type === 'text') return s.text ? `<p class="text">${esc(s.text)}</p>` : '';
      if (s.type === 'photos') return photos(s.photos);
      if (s.type === 'videos') return grid((s.items || []).map(i => video({ url: i.url, title: i.a })));
      if (s.type === 'buttons') return list(() => `<div class="btns">${items.filter(i => webUrl(i.url)).map(i => `<a href="${esc(webUrl(i.url))}" ${out}>${esc(i.a)}</a>`).join('')}</div>`);
      if (s.type === 'tags' || CHIPS.includes(s.kind)) return list(() => `<ul class="chips">${items.map(i => `<li>${esc(i.a)}</li>`).join('')}</ul>`);
      if (s.type === 'cards' || CARDS.includes(s.kind)) {
        const all = (s.items || []).filter(i => i.a || i.photo); if (!all.length) return '';
        const some = all.some(i => i.photo), asGrid = viewOf(s) === 'grid';
        return `<div class="${asGrid ? 'cards' : 'cards lines'}">${all.map(i => {
          const link = webUrl(i.url), order = s.order && wa && i.a ? 'https://wa.me/' + wa + '?text=' + encodeURIComponent('Hello, I am interested in ' + i.a + (i.b ? ' (' + i.b + ')' : '') + '.') : '';
          const pic = i.photo ? `<img src="${esc(i.photo)}" alt="${esc(i.a || '')}" loading="lazy">` : some && asGrid ? `<span class="nopic" aria-hidden="true">${esc([...i.a][0].toUpperCase())}</span>` : '';
          const wrap = (h, c) => h && (link ? `<a class="${c}" href="${esc(link)}" ${out}>${h}</a>` : `<span class="${c}">${h}</span>`);
          return `<article>${wrap(pic, 'pic')}<div class="info">${i.a ? wrap(esc(i.a), 'nm') : ''}${i.b ? `<span class="pr">${esc(i.b)}</span>` : ''}${i.c ? `<p>${esc(i.c)}</p>` : ''}${order ? `<a class="buy" href="${esc(order)}" ${out}>Order</a>` : link && asGrid ? `<a class="buy" href="${esc(link)}" ${out}>View</a>` : ''}</div></article>`;
        }).join('')}</div>`;
      }
      return list(() => `<ul class="items">${items.map(i => `<li><b>${webUrl(i.url) ? `<a href="${esc(webUrl(i.url))}" ${out}>${esc(i.a)}</a>` : esc(i.a)}</b>${i.b ? `<span>${esc(i.b)}</span>` : ''}</li>`).join('')}</ul>`);
    };
    const parts = {
      about: d.about ? `<p class="about">${esc(d.about)}</p>` : '',
      social: social || others ? `<div class="social">${social}${others}</div>` : '',
      contact: contact ? `<nav class="rows" aria-label="Contact">${contact}</nav>` : '',
      videos: grid((d.videos || []).map(video)),
      reels: reels ? `<div class="reels">${reels}</div>` : '',
      photos: photos(d.gallery)
    }, titles = {};
    (d.sections || []).forEach((s, i) => { parts[secId(s, i)] = content(s); titles[secId(s, i)] = s.title; });
    const layout = layoutOf(d), hidden = k => layout.find(l => l.k === k).hide;
    const sections = layout.filter(l => parts[l.k] && !l.hide).map(l => {
      const title = titles[l.k] ?? l.title, wide = l.k === 'about' || l.k === 'contact'; // these carry their own side padding
      const head = title ? `<h2>${esc(title)}</h2>` : '';
      return wide ? (head ? `<section><div class="sec">${head}</div>${parts[l.k]}</section>` : parts[l.k]) : `<section class="sec">${head}${parts[l.k]}</section>`;
    }).join('');
    // Footer: every contact detail as text; one line when the same number is used for several apps.
    const lines = [], same = {};
    for (const [label, v, href] of [['Phone', d.phone, 'tel:+' + tel], ['Office', d.phone2, 'tel:+' + tel2], ['WhatsApp', d.whatsapp, 'https://wa.me/' + wa], ['Viber', d.viber, 'viber://chat?number=%2B' + vb]]) {
      const n = phoneDigits(v); if (!n) continue;
      if (same[n]) same[n].label += ', ' + label; else lines.push(same[n] = { label, v, href });
    }
    if (d.email) lines.push({ label: 'Email', v: d.email, href: 'mailto:' + d.email });
    if (d.email2 && d.email2 !== d.email) lines.push({ label: 'Email 2', v: d.email2, href: 'mailto:' + d.email2 });
    if (webUrl(d.website)) lines.push({ label: 'Website', v: String(d.website).replace(/^https?:\/\//, '').replace(/\/$/, ''), href: webUrl(d.website) });
    if (d.address) lines.push({ label: 'Address', v: d.address, href: webUrl(d.map) || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(d.address) });
    const sub = [d.role, d.dept, d.company].filter(Boolean).join(', ');
    const foot = !hidden('footer'), qr = d.qr && !hidden('qr');
    const code = qr ? `<figure class="qr"><img src="${esc(d.qr)}" alt="QR code for this profile" width="92" height="92"><figcaption>Scan to open</figcaption></figure>` : '';
    const footer = !foot && !qr ? '' : `<footer class="foot"><div class="fhead">${foot ? `<div><b class="fname">${esc(d.name)}</b>${sub ? `<p>${esc(sub)}</p>` : ''}</div>` : ''}${code}</div>${foot && lines.length ? `<dl>${lines.map(l => `<div${String(l.v).length > 19 ? ' class="long"' : ''}><dt>${l.label}</dt><dd><a href="${esc(l.href)}"${/^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : ''}>${esc(l.v)}</a></dd></div>`).join('')}</dl>` : ''}${foot ? `<p class="legal">© ${new Date().getFullYear()} ${esc(d.company || d.name)}</p>` : ''}</footer>`;
    const c = color(theme, d.color);
    // Whole-page picture under a tint of the theme's own background, strong enough to keep text readable.
    const tint = { soft: 88, strong: 66 }[d.bgtone] || 78, plain = d.bg && !d.cover && t.art;
    return `<div class="np${d.bg ? ' hasbg' : ''}" style="--a:${c[1]};--on:${c[2]}">${d.bg ? `<div class="bg" aria-hidden="true"><img src="${esc(d.bg)}" alt=""><span style="background:${t.bg};opacity:${tint / 100}"></span></div>` : ''}<main class="card"><header class="hero${plain ? ' plain' : ''}">${plain ? '' : d.cover ? `<img class="art cover" src="${esc(d.cover)}" alt="">` : t.art}${d.logo ? `<img class="logo" src="${esc(d.logo)}" alt="${esc(d.company || 'Logo')}">` : ''}${d.photo ? `<img class="face" src="${esc(d.photo)}" alt="${esc(d.name)}">` : `<div class="face" aria-hidden="true">${esc(initials)}</div>`}<div class="who"><h1>${esc(d.name)}${d.cred ? `<small>, ${esc(d.cred)}</small>` : ''}</h1>${sub ? `<p class="role">${esc(sub)}</p>` : ''}${d.tagline ? `<p class="tag">${esc(d.tagline)}</p>` : ''}${d.badge ? `<span class="badge">${esc(d.badge)}</span>` : ''}</div></header>
<div class="acts"><a class="main" href="contact.vcf">Save contact</a><button class="side" type="button" data-share>Share</button></div>
${sections}<div class="gap"></div>${footer}</main></div>`;
  }

  const css = theme => BASE + (THEMES[theme] || THEMES.himal).css;
  const fontUrl = names => 'https://fonts.googleapis.com/css2?' + names.map(n => THEMES[n].fonts).join('&') + '&display=swap';

  function page(d, theme, url) {
    d = named(d);
    const t = THEMES[theme];
    const title = [d.name, d.role || d.company].filter(Boolean).join(' | ');
    const desc = d.tagline || [d.role, d.company].filter(Boolean).join(', ') || d.name;
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="${theme === 'mandala' ? color(theme, d.color)[1] : t.bar}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="profile">
<meta property="og:url" content="${esc(url)}">${d.photo ? `\n<meta property="og:image" content="${esc(url + d.photo)}">` : ''}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${esc(fontUrl([theme]))}">
<style>
html,body{margin:0;height:100%}
${css(theme)}
</style>
</head>
<body>
${body(d, theme)}
<script>
document.querySelector('[data-share]').onclick = async e => {
  const b = e.currentTarget, url = location.href.split('#')[0];
  try {
    if (navigator.share) return await navigator.share({ title: document.title, url });
    await navigator.clipboard.writeText(url);
    b.textContent = 'Link copied';
  } catch (err) {}
};
document.querySelectorAll('[data-yt]').forEach(a => a.onclick = e => {
  if (e.ctrlKey || e.metaKey || a.querySelector('iframe')) return;
  e.preventDefault();
  a.classList.add('on');
  const f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.yt + '?autoplay=1&playsinline=1';
  f.title = a.textContent.trim(); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  a.querySelector('.shot').replaceWith(f);
});
</script>
</body>
</html>
`;
  }
  function vcard(o, url) {
    const v = s => String(s || '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
    const name = named(o).name, words = name.trim().split(/\s+/), last = words.length > 1 ? words.pop() : '';
    const tel = phoneDigits(o.phone), tel2 = phoneDigits(o.phone2), web = webUrl(o.website);
    return ['BEGIN:VCARD', 'VERSION:3.0', `N:${v(last)};${v(words.join(' '))};;;`, `FN:${v(name)}`,
      (o.company || o.dept) && `ORG:${v(o.company)}${o.dept ? ';' + v(o.dept) : ''}`, o.role && `TITLE:${v(o.role)}`, tel && `TEL;TYPE=CELL:+${tel}`, tel2 && `TEL;TYPE=WORK:+${tel2}`, o.email && `EMAIL:${v(o.email)}`, o.email2 && `EMAIL;TYPE=WORK:${v(o.email2)}`,
      o.address && `ADR;TYPE=WORK:;;${v(o.address)};;;;`, web && `URL:${web}`, `URL:${url}`, 'END:VCARD'].filter(Boolean).join('\r\n') + '\r\n';
  }
  function list(orders, base) {
    const cell = s => String(s || '').replace(/[|\n]/g, ' ');
    return '# Profiles\n\n| Name | Theme | Link | QR |\n|---|---|---|---|\n' + [...orders].sort((a, b) => a.slug < b.slug ? -1 : 1)
      .map(p => `| ${cell(named(p).name)} | ${p.theme || 'own page'} | ${base}${p.slug}/ | [PNG](../${p.slug}/qr.png), [SVG](../${p.slug}/qr.svg) |`).join('\n') + '\n';
  }
  return { CARDS, viewOf, BUILTIN, layoutOf, COLORS, CHIPS, named, vcard, list, THEMES, SOCIAL, esc, body, css, page, fontUrl, phoneDigits, webUrl, socialUrl, ytId, icon };
});
