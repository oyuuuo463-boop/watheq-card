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

// ---------- illustrated storefront ----------
let uid = 0;
function storefront(kind, name, seed) {
  const id = 'g' + uid++, pal = [['#f5404e', '#ffe9dc'], ['#88308a', '#f6dcf5'], ['#fc8a34', '#fff0dd'], ['#c4246d', '#ffe0ec']][seed % 4];
  const wall = ['#1d1830', '#231a2e', '#191a30'][seed % 3], H = 420, top = [34, 0, 58, 18][seed % 4];
  const r = (n) => ((seed * 37 + n * 53) % 11) / 11;
  let win = '';
  for (let y = top + 34, k = 0; y < 150; y += 58) for (let x = 30; x < 250; x += 56, k++) {
    const on = r(k) > .45;
    win += `<rect x="${x}" y="${y}" width="32" height="40" rx="2" fill="${on ? '#ffbe63' : '#100d1c'}"/>` + (on ? `<rect x="${x}" y="${y}" width="32" height="13" fill="#e58a3a"/>` : '') + `<path d="M${x + 16} ${y}v40M${x - 3} ${y + 42}h38" stroke="#0c0a16" stroke-width="3"/>`;
  }
  const t = plain(name), fs = Math.min(33, Math.max(15, 330 / Math.max(6, t.length)));
  const sign = `<rect x="18" y="178" width="244" height="50" rx="5" fill="#0c0a14"/><rect x="18" y="178" width="244" height="3" fill="#4a3f5e"/><text class="sign" x="140" y="${203 + fs * .33}" font-size="${fs}" font-family="Lalezar,'Noto Sans Arabic',sans-serif" text-anchor="middle" direction="rtl">${E(t)}</text>`;
  if (kind === 'shut') {
    let s = ''; for (let y = 244; y < 412; y += 11) s += `<path d="M24 ${y}h232" stroke="#2d2740" stroke-width="3"/>`;
    return `<svg viewBox="0 0 280 ${H}" aria-hidden="true"><rect y="${top}" width="280" height="${H}" fill="${wall}"/><rect x="-2" y="${top}" width="284" height="10" fill="#332a45"/>${win}<rect x="18" y="178" width="244" height="50" rx="5" fill="#110e1b"/><rect x="18" y="236" width="244" height="184" fill="#1a1627"/>${s}<rect x="122" y="396" width="36" height="7" rx="3" fill="#4a3f5e"/></svg>`;
  }
  let aw = ''; for (let i = 0; i < 8; i++) aw += `<path d="M${18 + i * 30.5} 230h30.500l${(i - 3) * 2} 30a15 13 0 0 1-31 0z" fill="${i % 2 ? pal[1] : pal[0]}"/>`;
  const cols = ['#fc8a34', '#f5404e', '#c4246d', '#88308a', '#fff0dd', '#7fb8c9', '#ffd166'];
  let goods = ''; for (let row = 0; row < 2; row++) { const y = 314 + row * 35; for (let i = 0; i < 9; i++) { const h = 12 + ((i * 7 + seed * 3 + row * 5) % 12); goods += `<rect x="${34 + i * 14.5}" y="${y - h}" width="10" height="${h}" rx="${i % 3 ? 2 : 5}" fill="${cols[(i + row * 2 + seed) % 7]}"/>`; } goods += `<rect x="28" y="${y}" width="136" height="4" fill="#8a4f2d"/>`; }
  const inner = (warm) => warm
    ? `<rect x="24" y="250" width="148" height="132" fill="url(#${id})"/><rect x="184" y="250" width="72" height="170" fill="url(#${id})"/>${goods}<g class="swing"><path d="M64 250v22" stroke="#5c3520" stroke-width="2"/><path d="M52 284a12 12 0 0 1 24 0z" fill="#5c3520"/><circle cx="64" cy="285" r="4" fill="#fff6dc"/></g><g class="swing" style="animation-delay:-2s"><path d="M130 250v22" stroke="#5c3520" stroke-width="2"/><path d="M118 284a12 12 0 0 1 24 0z" fill="#5c3520"/><circle cx="130" cy="285" r="4" fill="#fff6dc"/></g>
      <path d="M204 420v-62q0-20 17-20t17 20v62z" fill="#3a1f2b"/><circle cx="221" cy="325" r="12" fill="#8c5236"/><path d="M208 323q1-14 13-14t13 14q-13-7-26 0z" fill="#1f1118"/>`
    : `<rect x="24" y="250" width="148" height="132" fill="#12101d"/><rect x="184" y="250" width="72" height="170" fill="#12101d"/>`;
  const frame = `<path d="M24 250h148v132H24zM98 250v132M184 250h72v170h-72z" fill="none" stroke="#3a2f4c" stroke-width="5"/><path d="M34 372l46-112h16l-46 112z" fill="#fff" opacity=".09"/><rect x="18" y="384" width="160" height="36" fill="#2b2238"/><rect x="18" y="384" width="160" height="4" fill="#4a3f5e"/><circle cx="194" cy="346" r="3.500" fill="#e8c79a"/>`;
  return `<svg viewBox="0 0 280 ${H}" ${kind === 'you' ? '' : 'aria-hidden="true"'}><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0a0"/><stop offset="1" stop-color="#f29a48"/></linearGradient></defs>
    <rect y="${top}" width="280" height="${H}" fill="${wall}"/><rect x="-2" y="${top}" width="284" height="10" fill="#3a2f4c"/>${win}<rect y="236" width="280" height="184" fill="#150f1f"/>${inner(false)}<g class="lit">${inner(true)}</g>${frame}${aw}${sign}</svg>`;
}

function skyline() {
  let far = '', near = '', lights = '';
  const b = [0, 90, 150, 250, 330, 420, 1010, 1110, 1200, 1290, 1370, 1480, 1600], h = [150, 220, 120, 190, 250, 140, 160, 240, 180, 260, 150, 210];
  b.slice(0, -1).forEach((x, i) => { const w = b[i + 1] - x; if (w > 200) return; far += `<rect x="${x}" y="${420 - h[i]}" width="${w + 1}" height="${h[i]}"/>`; for (let k = 0; k < 9; k++) { const wx = x + 12 + (k * 29 + i * 13) % (w - 22), wy = 434 - h[i] + (k * 47) % (h[i] - 40); lights += `<rect x="${wx}" y="${wy}" width="6" height="9"/>`; } });
  // golden dome and two minarets
  const min = (x) => `<path d="M${x} 420V150h20v270z" fill="#3a2440"/><path d="M${x - 6} 186h32v10h-32zM${x - 4} 150h28v7h-28z" fill="#d48a35"/><path d="M${x} 150V118q10-26 20 0v32z" fill="#e9a544"/><path d="M${x + 10} 100V78" stroke="#ffd27c" stroke-width="3"/>`;
  return `<defs><linearGradient id="dome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd98a"/><stop offset=".45" stop-color="#e49a3c"/><stop offset="1" stop-color="#8f4a2a"/></linearGradient></defs><g fill="#17112a">${far}</g><g fill="#ffbe63" opacity=".75">${lights}</g><path d="M1290 38a30 30 0 1 1-36 36 26 26 0 0 0 36-36z" fill="#ffe9c9"/>
    <rect x="470" y="300" width="500" height="120" fill="#24183a"/>${min(540)}${min(880)}<rect x="650" y="246" width="140" height="60" fill="#3a2440"/><path d="M650 246h140v9H650z" fill="#d48a35"/><path d="M652 246c-26-50 14-96 68-128 54 32 94 78 68 128z" fill="url(#dome)"/><path d="M720 118V90" stroke="#ffd27c" stroke-width="4"/><path d="M684 226c-12-32 4-62 26-82" fill="none" stroke="#fff1c9" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
}

const PEOPLE = {
  man: (c) => `<svg viewBox="0 0 46 110"><g class="leg"><rect x="18" y="66" width="8" height="42" rx="4" fill="#16121f"/></g><g class="leg b"><rect x="21" y="66" width="8" height="42" rx="4" fill="#221b30"/></g><g class="bob"><rect x="13" y="28" width="20" height="45" rx="9" fill="${c}"/><circle cx="24" cy="16" r="10" fill="#a8684a"/><path d="M13 16q0-13 12-13 10 0 10 8-12-3-15 6z" fill="#130d16"/><path d="M26 38l12 12" stroke="${c}" stroke-width="7" stroke-linecap="round"/><rect x="37" y="40" width="5" height="11" rx="1" fill="#fff"/></g></svg>`,
  woman: () => `<svg viewBox="0 0 46 110"><g class="bob"><path d="M23 2c11 0 14 10 14 22 4 26 7 56 7 83H4c0-30 3-60 6-84C10 11 13 2 23 2z" fill="#0d0a13"/><path d="M18 14q0-7 8-7t8 8q0 9-8 9t-8-10z" fill="#b97a59"/><path d="M36 48l6 4" stroke="#0d0a13" stroke-width="7" stroke-linecap="round"/><path d="M12 107q4-40 8-60" stroke="#2c2438" stroke-width="2" fill="none"/></g></svg>`,
  dish: () => `<svg viewBox="0 0 46 110"><g class="bob"><path d="M14 30q10-6 20 0l5 76H9z" fill="#e6dfe6"/><path d="M27 29q5 0 7 1l5 76H28z" fill="#b7adbd"/><circle cx="24" cy="16" r="10" fill="#9a5f42"/><path d="M12 30q-2-27 13-27 12 0 10 9-9-4-15 2-1 10-3 17z" fill="#f7f3f5"/><path d="M13 10q10-6 21 0" stroke="#17121d" stroke-width="3" fill="none"/></g></svg>`,
};

// ---------- home ----------
function buildStreet(S) {
  const street = $('#street'), real = S.slice(0, 24).map((x, i) => `<a class="store on" data-slug="${E(x.slug)}" href="?s=${encodeURIComponent(x.slug)}" aria-label="${E(x.name)}">${storefront('shop', x.name, i)}</a>`);
  const you = `<a class="store on you" href="${IG}" aria-label="محلك هنا، راسلنا على الإنستغرام">${storefront('you', 'محلك هنا', 3)}</a>`;
  const shut = (i) => `<div class="store" aria-hidden="true">${storefront('shut', '', i)}</div>`;
  const items = [...real, you]; let i = 5, side = 0;
  while (items.length < 9) (side++ % 2 ? items.push(shut(i++)) : items.unshift(shut(i++)));
  street.innerHTML = items.join('');
  const first = street.querySelector('[data-slug]'); if (first) center(first, true);
}
function center(el, now) { const st = $('#street'), a = el.getBoundingClientRect(), b = st.getBoundingClientRect(); st.scrollBy({ left: a.left + a.width / 2 - b.left - b.width / 2, behavior: now || calm ? 'instant' : 'smooth' }); }
function light(list) {
  const st = $('#street'); st.classList.toggle('find', !!list);
  st.querySelectorAll('.hit').forEach((x) => x.classList.remove('hit'));
  if (!list) return;
  list.forEach((x) => { const el = st.querySelector(`[data-slug="${CSS.escape(x.slug)}"]`); if (el) el.classList.add('hit'); });
  const h = st.querySelector('.hit'); if (h) center(h);
}
const item = (x, n, extra) => `<a class="it" style="--n:${n}" href="?s=${encodeURIComponent(x.slug)}"><span class="disc" aria-hidden="true">${E(Array.from(norm(plain(x.name)))[0] || '')}</span><span><b>${E(x.name)}</b><small>${E(x.area)}</small></span><span class="go">${E(extra || 'افتح')}</span></a>`;

function home(S, missing) {
  const res = $('#res'), q = $('#q'), near = $('#near'), label = near.querySelector('span');
  const show = (L, ex, none) => { res.innerHTML = L.map((x, i) => item(x, i, ex && ex[i])).join('') || `<p class="msg">${none || 'ما لگينا هالاسم، جرّب تكتبه غير شكل.'}</p>`; light(L.length ? L : null); };
  const idle = () => {
    res.innerHTML = missing ? '<p class="msg">ما لگينا هالمحل، دوّر عليه بالاسم.</p>' : ''; light(null);
    try { const l = localStorage.getItem('wlast'), x = l && S.find((s) => s.slug === l); if (x) res.innerHTML += item(x, 0, 'آخر مكان زرته'); } catch {}
  };
  const find = () => { const v = norm(q.value); if (!v) return idle(); show(S.filter((x) => norm(x.name + ' ' + (x.area || '')).includes(v)).slice(0, 8)); };
  q.addEventListener('input', find);
  q.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const a = q.value.trim() && res.querySelector('a'); if (a) location.href = a.href; } });
  near.onclick = () => {
    const located = S.filter((x) => Number.isFinite(x.lat) && Number.isFinite(x.lng));
    if (!located.length) return show([], null, 'بعد ما انضافت مواقع المحلات، اكتب الاسم.');
    if (!navigator.geolocation) return show([], null, 'متصفحك ما يدعم تحديد الموقع، اكتب الاسم.');
    label.textContent = 'جاري تحديد موقعك...';
    navigator.geolocation.getCurrentPosition((p) => {
      const la = p.coords.latitude, lo = p.coords.longitude, r = Math.PI / 180;
      const d = (x) => 12742 * Math.asin(Math.sqrt(Math.sin((x.lat - la) * r / 2) ** 2 + Math.cos(la * r) * Math.cos(x.lat * r) * Math.sin((x.lng - lo) * r / 2) ** 2));
      const L = located.map((x) => [x, d(x)]).sort((a, b) => a[1] - b[1]).slice(0, 8);
      label.textContent = 'المحلات القريبة مني';
      show(L.map((a) => a[0]), L.map((a) => a[1] < 1 ? Math.round(a[1] * 1000) + ' م' : a[1].toFixed(1) + ' كم'));
    }, () => { label.textContent = 'المحلات القريبة مني'; show([], null, 'ما گدرنا نحدد موقعك، اكتب الاسم.'); }, { timeout: 8000 });
  };
  buildStreet(S);
  if (q.value) find(); else idle();
}

// ---------- shop page ----------
function hub(s) {
  document.title = s.name + ' | وَثّق'; document.body.classList.add('is-hub');
  try { localStorage.setItem('wlast', s.slug); } catch {}
  const rows = LINKS.map(([k, label, c, ic, fn, icon]) => { const u = s[k] && safeUrl(fn, s[k]); return u && [label, c, ic, u, icon]; }).filter(Boolean);
  $('#app').innerHTML = `<section class="hub"><div class="stars" aria-hidden="true"></div><div class="scene" aria-hidden="true"><div class="store on">${storefront('shop', s.name, 0)}</div></div>
    <div class="hubin"><h1>${E(s.name)}</h1><p>${E(s.area)}</p>${rows.map(([l, c, ic, u, icon], n) => `<a class="lnk" style="--n:${n};--c:${c};--s:${ic}" href="${E(u)}"><i><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg></i><span>${l}</span><svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a>`).join('') || '<p>بعد ما انضافت روابط لهالمحل.</p>'}
    <a class="other" href="./">مو هذا المحل؟ دوّر على غيره</a></div></section>`;
}

// ---------- motion ----------
function motion() {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach((x) => io.observe(x));
  const vids = document.querySelectorAll('.vid');
  const vo = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target.querySelector('video'); if (!e.isIntersecting) v.pause(); else if (!calm && !e.target.dataset.stop) v.play().catch(() => {}); }), { threshold: .55 });
  vids.forEach((b) => { const v = b.querySelector('video'); v.onplay = () => b.classList.add('play'); v.onpause = () => b.classList.remove('play'); b.onclick = () => { if (v.paused) { delete b.dataset.stop; v.play().catch(() => {}); } else { b.dataset.stop = 1; v.pause(); } }; vo.observe(b); });
  const ly = $('#layers'); let tick = false;
  const open = () => { tick = false; const r = ly.getBoundingClientRect(), p = (innerHeight * .92 - r.top) / (innerHeight * .55); ly.style.setProperty('--g', calm ? 1 : Math.min(1, Math.max(0, p)).toFixed(3)); };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(open); } }, { passive: true }); addEventListener('resize', open); open();
  $('#road').innerHTML = [['man', '#7c2d52', 26, 0], ['woman', '', 38, -14, 1], ['dish', '', 44, -30], ['man', '#37508a', 31, -19, 1]].map(([k, c, t, d, back]) => `<div class="walker${back ? ' back' : ''}" style="animation-duration:${t}s;animation-delay:${d - 4}s">${PEOPLE[k](c)}</div>`).join('');
  // pause looping scenes that are off screen
  const po = new IntersectionObserver((es) => es.forEach((e) => e.target.getAnimations({ subtree: true }).forEach((a) => { if (a.effect.getTiming().iterations === Infinity) e.isIntersecting ? a.play() : a.pause(); })));
  document.querySelectorAll('.hero,.tap,.steps,.inside').forEach((x) => po.observe(x));
}

const slug = new URLSearchParams(location.search).get('s');
if (slug) $('#app').style.visibility = 'hidden'; else { $('#sky').innerHTML = skyline(); motion(); }
fetch('shops.json', { cache: 'no-store' }).then((r) => { if (!r.ok) throw 0; return r.json(); }).then((S) => {
  const s = slug && S.find((x) => x.slug === slug);
  if (s) hub(s); else { if (slug) { $('#sky').innerHTML = skyline(); motion(); } home(S, !!slug); }
}).catch(() => { const r = $('#res'); if (r) r.innerHTML = '<p class="msg">صار خطأ بتحميل المحلات، حدّث الصفحة.</p>'; }).finally(() => { $('#app').style.visibility = ''; });
}
