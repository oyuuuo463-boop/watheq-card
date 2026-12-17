{
const $ = (s) => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const E = (s) => (s == null ? '' : String(s)).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const user = (base) => (v) => /^@?[A-Za-z0-9._-]{1,30}$/.test(v) ? base + v.replace(/^@/, '') : v;
const same = (v) => v;
// key, label, colour, icon colour, link builder, icon
const LINKS = [
  ['instagram', 'انستغرام', 'linear-gradient(50deg,#fc8a34,#f5404e 38%,#c4246d 68%,#88308a)', '#fff', user('https://www.instagram.com/'), '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.300 6.700h.01"/>'],
  ['menu', 'المنيو', '#e0336a', '#fff', same, '<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 21V3c-3 1-4 5-4 9h4"/>'],
  ['whatsapp', 'واتساب', '#1fa855', '#fff', (v) => /^[+\d\s-]{6,20}$/.test(v) ? 'https://wa.me/' + v.replace(/\D/g, '').replace(/^0/, '964') : v, '<path d="M3 21l1.700-5A9 9 0 1 1 8 19.300z"/><path d="M9 8.500c0 4 2.500 6.500 6.500 6.500l.5-2-2.200-1-1 1c-1-.5-1.800-1.300-2.300-2.300l1-1-1-2.200z"/>'],
  ['tiktok', 'تيك توك', '#2b2b36', '#fff', (v) => user('https://www.tiktok.com/@')(v), '<path d="M14 3v12.500a3.800 3.800 0 1 1-3.800-3.800M14 3c.3 3 2.200 4.800 5 5"/>'],
  ['snapchat', 'سناب شات', '#f5dd00', '#17171d', user('https://www.snapchat.com/add/'), '<path d="M12 3c3 0 4.800 2 4.800 5v2.500l2 .5-1.800 2c.6 1.800 2 2.800 3.500 3.200-1 1.300-2.500 1-3.500 1.300-.8 1.700-2.500 1-5 2.500-2.500-1.500-4.200-.8-5-2.500-1-.3-2.500 0-3.500-1.300C5 15.800 6.400 14.800 7 13l-1.800-2 2-.5V8c0-3 1.800-5 4.800-5z"/>'],
  ['facebook', 'فيسبوك', '#1877f2', '#fff', same, '<path d="M14 21v-8h3l.5-3.500H14V7.500c0-1.200.5-2 2-2h1.700V2.600C14 2 10.500 3 10.500 7v2.500H7.500V13h3v8"/>'],
  ['google_review', 'قيّمنا على Google', '#fff', '#d98200', same, '<path d="M12 3l2.800 5.800 6.200.9-4.500 4.400 1 6.200-5.500-3-5.500 3 1-6.200L3 9.700l6.200-.9z"/>'],
  ['maps', 'الموقع على الخريطة', '#0f9d58', '#fff', same, '<path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>'],
  ['website', 'الموقع الإلكتروني', '#4c4c5a', '#fff', same, '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>'],
];
const safeUrl = (fn, v) => { let t = String(fn(String(v).trim())); if (!/^https?:\/\//i.test(t)) t = 'https://' + t; try { const u = new URL(t); return /^https?:$/.test(u.protocol) ? u.href : null; } catch { return null; } };
const norm = (s) => (s || '').toLowerCase().replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^ال/, '').replace(/\sال/g, ' ').trim();
const plain = (s) => String(s || '').replace(/\s*\(.*?\)\s*/g, ' ').trim() || String(s || '');
const IG = 'https://www.instagram.com/watheq_tech/';

// ---------- line-art shops, one per type ----------
// each: label, icon on a 48 grid, what stands outside the door (w = white lines, h = accent lines)
const TYPES = {
  restaurant: ['مطعم', ['<circle cx="24" cy="24" r="10"/><path d="M6 9v9a3.500 3.500 0 0 0 7 0V9M9.500 9v30M41 39V9c-4 2-6 8-5 16h5"/>', '<circle cx="24" cy="24" r="4.500"/>'], ['<path d="M4 148h38M23 148v28M14 176h18M11 143a12 12 0 0 1 24 0z"/>', '<path class="puff" d="M17 122c-3-5 3-6 0-11M28 122c-3-5 3-6 0-11"/>']],
  cafe: ['كافيه', ['<path d="M9 20h23v10a9 9 0 0 1-9 9h-5a9 9 0 0 1-9-9zM32 22h3a5 5 0 0 1 0 10h-3M8 44h26"/>', '<path class="puff" d="M16 14c-3-4 3-4 0-8M25 14c-3-4 3-4 0-8"/>'], ['<path d="M23 112v64M12 148h22M15 176h16"/>', '<path d="M2 114q21-30 42 0z"/>']],
  accessories: ['اكسسوارات', ['<circle cx="24" cy="31" r="11"/>', '<path d="M18 7h12l5 6-11 8-11-8zM13 13h22"/>'], ['<path d="M13 176h20M23 176v-14M8 162c0-16 7-12 9-32h12c2 20 9 16 9 32z"/>', '<path d="M16 138q7 18 14 0"/><circle cx="23" cy="150" r="2.500"/>']],
  clothing: ['ملابس', ['<path d="M17 8L6 14l4 10 6-2v19h16V22l6 2 4-10-11-6c-2 6-12 6-14 0z"/>', '<path d="M20 29h8"/>'], ['<circle cx="23" cy="110" r="5"/><path d="M23 162v14M13 176h20"/>', '<path d="M16 121h14l-2 14 9 27H9l9-27z"/>']],
  pharmacy: ['صيدلية', ['<rect x="7" y="7" width="34" height="34" rx="10"/>', '<path d="M24 15v18M15 24h18"/>'], ['<rect x="6" y="100" width="34" height="34" rx="8"/><path d="M23 134v42M14 176h18"/>', '<path d="M23 108v18M14 117h18"/>']],
  shop: ['محل', ['<path d="M10 17h28l2 24H8z"/>', '<path d="M17 23v-7a7 7 0 0 1 14 0v7"/>'], ['<path d="M9 154h28l-4 22H13zM23 154v-26"/>', '<path d="M23 142c-10 0-13-6-13-12 8 0 13 4 13 12zM23 134c8 0 11-5 11-11-7 0-11 4-11 11z"/>']],
  sweets: ['حلويات', ['<path d="M12 25h24l-4 16H16zM20 26l1 14M28 26l-1 14"/>', '<path d="M11 25a6 6 0 0 1 3-11 10 10 0 0 1 20 0 6 6 0 0 1 3 11z"/>'], ['<path d="M4 150h38M23 150v26M14 176h18M12 150v-14h22v14"/>', '<path d="M12 143h22M23 136v-8"/>']],
  flowers: ['ورد', ['<path d="M24 25v18M24 38c-7 0-10-3-10-8 7 0 10 3 10 8zM24 40c6 0 9-3 9-8-6 0-9 3-9 8z"/>', '<circle cx="24" cy="15" r="3"/><path d="M24 12c-4-8 4-8 0 0M27 14c6-6 8 1 0 0M26 18c8 3 2 8 0 0M22 18c-2 8-8 3 0 0M21 14c-8 1-6-6 0 0"/>'], ['<path d="M10 150h26l-4 26H14zM16 150l-4-18M23 150v-26M30 150l4-18"/>', '<circle cx="12" cy="127" r="5"/><circle cx="23" cy="118" r="6"/><circle cx="34" cy="127" r="5"/>']],
  beauty: ['تجميل وعطور', ['<rect x="12" y="20" width="24" height="22" rx="6"/><path d="M19 20v-6h10v6"/>', '<path d="M18 31h12M34 9h1M39 6h1M39 12h1M21 9h6"/>'], ['<ellipse cx="23" cy="126" rx="14" ry="19"/><path d="M23 145v31M13 176h20"/>', '<path d="M15 124q2-9 8-11"/>']],
  games: ['ألعاب', ['<path d="M15 14h18a9 9 0 0 1 9 8l2 11a5 5 0 0 1-9 3l-4-5H17l-4 5a5 5 0 0 1-9-3l2-11a9 9 0 0 1 9-8z"/><path d="M12 22h7M15.500 18.500v7"/>', '<path d="M30 20h.1M34 24h.1"/>'], ['<path d="M9 176v-66h28v20l-6 9v37z"/>', '<rect x="14" y="117" width="17" height="13" rx="2"/><path d="M15 146h9"/>']],
  cars: ['سيارات', ['<path d="M9 34H5v-9l6-3 5-9h15l7 9 5 3v9h-4M18 34h12"/><circle cx="14" cy="34" r="4.500"/><circle cx="34" cy="34" r="4.500"/>', '<path d="M16 22h16M24 14v8"/>'], ['<circle cx="23" cy="162" r="14"/><circle cx="23" cy="134" r="14"/>', '<circle cx="23" cy="162" r="5"/><circle cx="23" cy="134" r="5"/>']],
};
const kind = (t) => TYPES[t] ? t : 'shop';
const glyph = (t) => { const [w, h] = TYPES[kind(t)][1]; return `<svg class="art" viewBox="0 0 48 48" aria-hidden="true">${w}<g class="ac">${h}</g></svg>`; };
// the roll-up shutter over the window and the door
let slats = ''; for (let y = 98; y < 170; y += 9) slats += `M73 ${y}h140`;
const shutter = `<svg x="73" y="91" width="140" height="85" viewBox="73 91 140 85"><g class="shut"><rect x="73" y="80" width="140" height="95" fill="#1d1d26" stroke="none"/><path d="${slats}" stroke="#50505e" stroke-width="1.500"/><path class="ac" d="M73 174h140"/></g></svg>`;
let scallops = ''; for (let i = 0; i < 6; i++) scallops += `M${62 + i * 27} 78a13.500 12 0 0 0 27 0`;
const goods = (g) => `<g transform="translate(97 105)"><g class="s-item">${g[0]}<g class="ac">${g[1]}</g></g></g>`;
const prop = (p) => `<g class="s-prop">${p[0]}<g class="ac">${p[1]}</g></g>`;
const FRONT = '<rect class="glow" x="80" y="102" width="82" height="54" rx="3"/><rect class="glow" x="176" y="102" width="32" height="74"/><rect x="80" y="102" width="82" height="54" rx="3"/><path d="M76 164h90M176 176v-74h32v74M183 138v8"/>';
function facade(t) {
  const [, g, p] = TYPES[kind(t)];
  return `<svg class="art fac" viewBox="0 0 240 190" aria-hidden="true">${FRONT}${goods(g)}${shutter}<path d="M2 176h236M72 92v84M214 92v84M90 22h106a6 6 0 0 1 6 6v20H84V28a6 6 0 0 1 6-6z"/><path d="M76 48h134l14 30H62z"/><path class="ac" d="${scallops}"/><path class="ac" d="M112 35h62"/>${prop(p)}</svg>`;
}
// the shop page's storefront, in parts, so it can be built in front of the customer
function grand(t, name) {
  const [, g, p] = TYPES[kind(t)], R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  return `${R(9, (i) => `<i class="streak" style="--a:${i * 40 + (i % 4) * 6}deg;--s:${(i % 5) * 45}ms"></i>`)}<i class="beam b1"></i><i class="beam b2"></i><div class="bld"><i class="aura"></i>
    <svg class="art fac" viewBox="0 -40 240 240" aria-hidden="true"><defs><linearGradient id="spill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb45c" stop-opacity=".5"/><stop offset="1" stop-color="#ffb45c" stop-opacity="0"/></linearGradient></defs>
      <g class="s-spill"><path d="M80 177h82l16 24H58zM176 177h32l18 24h-44z" fill="url(#spill)" stroke="none"/></g><path class="s-ground" d="M2 176h236"/>
      <g class="s-wall"><path d="M72 92v84h142V92z" fill="#101016" stroke="none"/><path d="M72 92v84M214 92v84"/>${FRONT}</g>${goods(g)}<g class="s-wall">${shutter}</g>
      <g class="s-awn"><path d="M76 48h134l14 30H62z" fill="#0b0b0d"/><path class="ac" d="${scallops}" fill="#0b0b0d"/></g>
      <g class="s-sign"><path d="M92 28v20M194 28v20"/><rect class="board" x="50" y="-34" width="186" height="62" rx="8"/><svg x="50" y="-34" width="186" height="62" viewBox="0 0 186 62"><path class="s-shine" d="M0 0h26l-22 62h-26z" fill="#fff" stroke="none"/></svg><g transform="translate(0 -10)"><g class="sign" data-name="${E(plain(name))}"></g></g></g>${prop(p)}</svg>
    <i class="ring"></i>${R(12, (i) => `<i class="spk" style="--a:${i * 30 + (i % 3) * 7}deg;--l:${(90 + (i * 37) % 70)}px;--c:${['#ffd79a', '#fc8a34', '#f5404e', '#c4246d'][i % 4]}"></i>`)}${R(5, (i) => `<i class="emb" style="left:${14 + i * 17}%;--t:${5 + (i * 3) % 4}s;--w:${(i * 1.700) % 5}s;--x:${(i % 2 ? 1 : -1) * (8 + i * 3)}px"></i>`)}
    <span class="spot">${glyph(t)}</span></div>`;
}
// writes the shop's name on its sign: one line, or two when that reads bigger, always inside the board
function paintSign() {
  const g = $('.sign'); if (!g) return;
  const w = g.dataset.name.split(/\s+/).filter(Boolean), W = 166;
  const put = (lines, max) => {
    g.innerHTML = lines.map((l) => `<text x="143" text-anchor="middle" direction="rtl" font-size="20">${E(l)}</text>`).join('');
    const t = [...g.children], fs = Math.min(max, 20 * W / Math.max(...t.map((x) => x.getComputedTextLength())));
    t.forEach((x, i) => { x.setAttribute('font-size', fs); x.setAttribute('y', 5 + fs * .3 + (i - (t.length - 1) / 2) * fs * 1.08); });
    return fs;
  };
  const single = put([w.join(' ')], 32); if (w.length < 2 || single >= 21) return;
  let best = null, size = 0;
  for (let i = 1; i < w.length; i++) { const l = [w.slice(0, i).join(' '), w.slice(i).join(' ')], fs = put(l, 21); if (fs > size) { size = fs; best = l; } }
  if (size > single) put(best, 21); else put([w.join(' ')], 32);
}

// ---------- ways to pay: a number and a copy button ----------
const PAY = [['zaincash', 'زين كاش'], ['qi', 'كي كارد'], ['fib', 'FIB'], ['asia_hawala', 'آسيا حوالة']];
const payments = (s) => {
  const P = PAY.filter(([k]) => String(s[k] || '').trim()); if (!P.length) return '';
  return `<h2>طرق الدفع</h2><ul class="pay">${P.map(([k, l], n) => `<li style="--n:${n}"><span><small>${l}</small><b dir="ltr">${E(s[k])}</b></span><button type="button" data-copy="${E(String(s[k]).replace(/\s+/g, ''))}" aria-label="انسخ رقم ${l}"><svg viewBox="0 0 24 24" aria-hidden="true"><g class="c1"><rect x="8" y="8" width="12" height="12" rx="2.500"/><path d="M5 16H4V4h12v1"/></g><path class="c2" pathLength="1" d="M5 12.500l4.500 4.500L19 7.500"/></svg>انسخ</button></li>`).join('')}</ul>`;
};
let toastTimer;
function toast(t) {
  $('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t;
  document.body.append(d); clearTimeout(toastTimer); toastTimer = setTimeout(() => d.remove(), 2200);
}
async function copy(b) {
  const v = b.dataset.copy; let ok = false;
  try { await navigator.clipboard.writeText(v); ok = true; } catch {
    const t = document.createElement('textarea'); t.value = v; t.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(t); t.select();
    try { ok = document.execCommand('copy'); } catch {} t.remove();
  }
  toast(ok ? 'تم النسخ' : 'ما انتسخ، الرقم: ' + v);
  if (ok) { b.classList.add('done'); setTimeout(() => b.classList.remove('done'), 1800); }
}

// ---------- home ----------
const item = (x, n, extra) => `<a class="it${n < 0 ? ' still' : ''}" data-slug="${E(x.slug)}" style="--n:${n}" href="./?s=${encodeURIComponent(x.slug)}"><span class="pic">${glyph(x.type)}</span><span><b>${E(x.name)}</b><small>${E([TYPES[kind(x.type)][0], x.area].filter(Boolean).join('، '))}</small></span><span class="go">${E(extra || 'افتح')}</span></a>`;

// the search box shows what people can type, one example after another
let typing;
function examples(q) {
  clearInterval(typing); if (calm) return;
  const W = ['فلافل...', 'كافيه...', 'صيدلية...', 'ملابس...']; let w = 0, n = W[0].length, back = true, wait = 26;
  typing = setInterval(() => {
    if (document.hidden || q.value || wait-- > 0) return;
    n += back ? -1 : 1; if (n === 0) { back = false; w = (w + 1) % W.length; } else if (n === W[w].length) { back = true; wait = 26; }
    q.placeholder = 'مثلاً: ' + W[w].slice(0, n);
  }, 90);
}

function home(S, missing, quiet) {
  const res = $('#res'), q = $('#q'), near = $('#near'), label = near.querySelector('span');
  let before = new Set(quiet ? S.map((x) => x.slug) : []);
  const show = (L, ex, none) => { const was = before; before = new Set(L.map((x) => x.slug)); let k = 0; res.innerHTML = L.map((x, i) => item(x, was.has(x.slug) ? -1 : k++, ex && ex[i])).join('') || `<p class="msg">${none || 'ما لگينا هالاسم، جرّب تكتبه غير شكل.'}</p>`; };
  const idle = () => {
    before = new Set();
    res.innerHTML = missing ? '<p class="msg">ما لگينا هالمحل، دوّر عليه بالاسم.</p>' : '';
  };
  const find = () => { const v = norm(q.value); if (!v) return idle(); show(S.filter((x) => norm(x.name + ' ' + (x.area || '')).includes(v)).slice(0, 8)); };
  q.addEventListener('input', find);
  q.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const a = q.value.trim() && res.querySelector('a'); if (a) a.click(); } });
  near.onclick = () => {
    const located = S.filter((x) => Number.isFinite(x.lat) && Number.isFinite(x.lng));
    if (!located.length) return show([], null, 'بعد ما انضافت مواقع المحلات، اكتب الاسم.');
    if (!navigator.geolocation) return show([], null, 'متصفحك ما يدعم تحديد الموقع، اكتب الاسم.');
    label.textContent = 'جاري تحديد موقعك...'; near.classList.add('scan');
    navigator.geolocation.getCurrentPosition((p) => {
      near.classList.remove('scan');
      const la = p.coords.latitude, lo = p.coords.longitude, r = Math.PI / 180;
      const d = (x) => 12742 * Math.asin(Math.sqrt(Math.sin((x.lat - la) * r / 2) ** 2 + Math.cos(la * r) * Math.cos(x.lat * r) * Math.sin((x.lng - lo) * r / 2) ** 2));
      const L = located.map((x) => [x, d(x)]).sort((a, b) => a[1] - b[1]).slice(0, 8);
      label.textContent = 'المحلات القريبة مني';
      show(L.map((a) => a[0]), L.map((a) => a[1] < 1 ? Math.round(a[1] * 1000) + ' م' : a[1].toFixed(1) + ' كم'));
    }, () => { near.classList.remove('scan'); label.textContent = 'المحلات القريبة مني'; show([], null, 'ما گدرنا نحدد موقعك، اكتب الاسم.'); }, { timeout: 8000 });
  };
  if (q.value) find(); else idle();
  examples(q);
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !location.hash) q.focus({ preventScroll: true });
}

// ---------- shop page ----------
function hub(s) {
  clearInterval(typing);
  document.title = s.name + ' | وَثّق'; document.body.classList.add('is-hub');
  const rows = LINKS.map(([k, label, c, ic, fn, icon]) => { const u = s[k] && safeUrl(fn, s[k]); return u && [label, c, ic, u, icon]; }).filter(Boolean);
  $('#app').innerHTML = `<section class="hub"><div class="scene" aria-hidden="true">${grand(s.type, s.name)}</div>
    <div class="hubin"><h1>${E(s.name)}</h1><p>${E([TYPES[kind(s.type)][0], s.area].filter(Boolean).join('، '))}</p>${rows.map(([l, c, ic, u, icon], n) => `<a class="lnk" style="--n:${n};--c:${c};--s:${ic}" href="${E(u)}"><i><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg></i><span>${l}</span><svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a>`).join('') || '<p>بعد ما انضافت روابط لهالمحل.</p>'}${payments(s)}
    <a class="other" href="./">مو هذا المحل؟ دوّر على غيره</a></div><a class="want" href="card.html">تريد نفسها؟</a></section>`;
  const sg = $('.sign'), letters = [...sg.dataset.name].filter((c) => !/[\u064b-\u0652]/.test(c)); // the neon is written letter by letter, from the side the name is read from
  sg.style.setProperty('--k', Math.max(3, letters.length)); sg.classList.toggle('ltr', !/[\u0600-\u06ff]/.test(sg.dataset.name));
  const sc = $('.hub .scene'); sc.classList.add('play'); sc.onclick = () => { // a tap jumps to the end of the opening, the next tap plays it again
    const run = sc.getAnimations({ subtree: true }).filter((x) => x.animationName !== 'away' && x.effect.getTiming().iterations !== Infinity && x.playState === 'running');
    if (run.length) return run.forEach((x) => x.finish());
    sc.classList.remove('play', 'landed'); void sc.offsetWidth; sc.classList.add('play'); };
  paintSign(); document.fonts?.load('30px Lalezar', s.name).then(paintSign).catch(() => {});
}

// ---------- motion ----------
function motion() {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach((x) => io.observe(x));
  const ly = $('#layers'); let tick = false;
  const open = () => { tick = false; const r = ly.getBoundingClientRect(), p = (innerHeight * .92 - r.top) / (innerHeight * .55); ly.style.setProperty('--g', calm ? 1 : Math.min(1, Math.max(0, p)).toFixed(3)); };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(open); } }, { passive: true }); addEventListener('resize', open); open();
  // pause looping scenes that are off screen
  const po = new IntersectionObserver((es) => es.forEach((e) => e.target.getAnimations({ subtree: true }).forEach((a) => { if (a.effect.getTiming().iterations === Infinity) e.isIntersecting ? a.play() : a.pause(); })));
  document.querySelectorAll('.tap,.steps,.inside,.end').forEach((x) => po.observe(x));
}

try { localStorage.removeItem('wlast'); } catch {}
const load = (f) => fetch(f, { cache: 'no-store' }).then((r) => { if (!r.ok) throw 0; return r.json(); });
if ($('#layers')) { // card.html
  $('#row').innerHTML = ['restaurant', 'cafe', 'accessories', 'clothing', 'pharmacy', 'shop'].map((t, i) => `<li style="--n:${i}">${facade(t)}<span>${TYPES[t][0]}</span></li>`).join('');
  motion();
} else {
  // moving between the search and a shop happens inside the page, so the drawing can grow out of the result that was tapped
  const app = $('#app'), start = app.innerHTML, here = () => new URLSearchParams(location.search).get('s');
  let S = null, typed = '', shown = here();
  if (shown) app.style.visibility = 'hidden';
  const draw = () => {
    const slug = here(), s = slug && S.find((x) => x.slug === slug); shown = s ? slug : null;
    if (s) return hub(s);
    document.title = 'وَثّق | وين انت اليوم؟'; document.body.classList.remove('is-hub'); app.innerHTML = start; $('#q').value = typed; home(S, !!slug, true);
  };
  const row = (slug) => [...document.querySelectorAll('.it')].find((x) => x.dataset.slug === slug)?.querySelector('.pic');
  let turn = 0;
  const move = async (slug, y = 0) => { // slug: the shop being opened or left
    const opening = here() === slug, root = document.documentElement, id = ++turn;
    if (opening && $('#q')) typed = $('#q').value;
    const swap = () => { draw(); root.classList.add('moved'); scrollTo({ top: y, behavior: 'instant' }); };
    if (calm || !document.startViewTransition) return swap();
    const name = (el) => { if (el) el.style.viewTransitionName = 'shop'; return el; };
    const from = name(opening ? row(slug) : $('.hub .bld')); let to;
    root.classList.add(opening ? 'zoom-in' : 'zoom-out');
    if (!opening) { $('.hub .scene')?.classList.add('lights-out'); await new Promise((r) => setTimeout(r, 190)); if (id !== turn) return; }
    const t = document.startViewTransition(() => { if (from) from.style.viewTransitionName = ''; swap(); if (opening) $('.hub .scene').classList.add('landed'); to = name(opening ? $('.hub .spot') : row(slug)); });
    t.ready.catch(() => {}); t.finished.catch(() => {}).finally(() => { if (to) to.style.viewTransitionName = ''; if (id === turn) root.classList.remove('zoom-in', 'zoom-out'); });
  };
  app.addEventListener('click', (e) => {
    const c = e.target.closest('[data-copy]'); if (c) return copy(c);
    const a = e.target.closest('.it, .other'); if (!a || !S || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); const slug = a.dataset.slug || shown; if (!a.dataset.slug) typed = '';
    history.pushState(null, '', a.getAttribute('href')); move(slug);
  });
  $('.brand').addEventListener('click', (e) => { if (S && shown && !(e.metaKey || e.ctrlKey || e.shiftKey)) { e.preventDefault(); const slug = shown; typed = ''; history.pushState(null, '', './'); move(slug); } });
  addEventListener('popstate', () => { const next = here(); if (S && next !== shown) move(next || shown); });
  load('shops.json').then((d) => { S = d; if (shown) draw(); else home(S); })
    .catch(() => { const r = $('#res'); if (r) r.innerHTML = '<p class="msg">صار خطأ بتحميل المحلات، حدّث الصفحة.</p>'; })
    .finally(() => { app.style.visibility = ''; });
}
}
