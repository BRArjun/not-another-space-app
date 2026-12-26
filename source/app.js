import { createMap, BODIES, ZONES, KM } from './scene.js';
import { PHOTOS } from './photos.js';
import { SITE, EXT, SLUG } from './config.js';
import { refresh, made } from './sats.js';
import { ROVERS } from './data/rovers.js';

const $ = id => document.getElementById(id);
const el = (t, p = {}) => Object.assign(document.createElement(t), p);
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const BODY = Object.fromEntries(BODIES.map(b => [b.id, b])), ZONE = Object.fromEntries(ZONES.map(z => [z.id, z]));
const ROUTE = ZONES.flatMap(z => [z.id, ...BODIES.filter(b => b.zone === z.id).map(b => b.id)]);
const NAME = { map: 'Whole map' }; for (const x of [...ZONES, ...BODIES]) NAME[x.id] = x.name;
const shots = id => PHOTOS[id] || [], TOTAL = Object.values(PHOTOS).reduce((a, l) => a + l.length, 0);
const DAY = 864e5, FIRST = Date.UTC(1950, 0, 1), LAST = Date.UTC(2099, 11, 31, 12);

// Addresses. The public site gives each place its own page, such as /mars/. The private page uses #mars.
const ROOT = SITE ? new URL(document.documentElement.dataset.root || './', location.href).href : '', slug = id => SLUG[id] || id, FROM = Object.fromEntries(ROUTE.map(id => [slug(id), id]));
if (SITE) { const b = el('base'); b.href = ROOT; document.head.prepend(b); }
const address = id => ROOT + (id === 'map' ? '' : slug(id) + '/');
const here = () => { const k = SITE ? FROM[location.href.split(/[?#]/)[0].slice(ROOT.length).replace(/\/(index\.html)?$/, '')] : location.hash.slice(1); return ROUTE.includes(k) ? k : 'map'; };
let map = null, at = 'map', labels = {}, pool = [], testing = null, dpr = Math.min(devicePixelRatio || 1, innerWidth < 820 ? 3 : 2), dirty = 3, lastTouch = 0;

// Photos
function thumb(id, i, open) {
  const n = shots(id).length, b = el('button', { className: 'th', title: shots(id)[i].title }); b.setAttribute('aria-label', shots(id)[i].title);
  b.style.backgroundImage = `url(${ROOT}thumb/${id}.${EXT})`; b.style.backgroundSize = n * 100 + '% 100%'; b.style.backgroundPosition = (n > 1 ? i / (n - 1) * 100 : 0) + '% 0';
  b.onclick = open; return b;
}
let shown = [], back = null;
function openPhoto(id, i) { openShots(shots(id), i); }
function openShots(list, i) {
  back = document.activeElement; shown = list;
  $('slides').replaceChildren(...shown.map(p => {
    const s = el('div', { className: 'sl' }), img = el('img', { alt: p.title + '. ' + p.caption, loading: 'lazy', src: `${ROOT}img/${p.n}.${EXT}` }), t = el('div');
    t.append(el('h2', { textContent: p.title }), el('p', { textContent: [p.date, p.caption].filter(Boolean).join('. ') }), ...(DAYS[p.id] ? [el('p', { textContent: DAYS[p.id] })] : []), el('p', { className: 'cr', textContent: 'Credit: ' + p.credit + (p.lic ? `. ${p.lic}` : '') }), el('a', { href: p.page, target: '_blank', rel: 'noopener', textContent: 'See it at its source' }));
    s.append(img, t); return s;
  }));
  $('view').showModal(); slide(i, 'instant'); count(i);
}
const cur = () => Math.round($('slides').scrollLeft / ($('slides').clientWidth || 1));
const slide = (i, how = calm.matches ? 'instant' : 'smooth') => $('slides').scrollTo({ left: Math.max(0, Math.min(shown.length - 1, i)) * $('slides').clientWidth, behavior: how });
function count(i = cur()) { const t = `${i + 1} of ${shown.length}`; if ($('count').textContent !== t) $('count').textContent = t; $('vprev').disabled = i === 0; $('vnext').disabled = i === shown.length - 1; }
$('slides').onscroll = () => count();
$('vprev').onclick = () => slide(cur() - 1); $('vnext').onclick = () => slide(cur() + 1); $('vclose').onclick = () => $('view').close();
$('view').onkeydown = e => { if (e.key === 'ArrowRight') { e.preventDefault(); slide(cur() + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); slide(cur() - 1); } };
$('view').onclose = () => { $('slides').replaceChildren(); back?.focus?.(); dirty = 3; };

// Where the rovers stood. Each pin is NASA's record of the rover's place on the photo's Martian day.
const SHOT = Object.fromEntries(Object.values(PHOTOS).flat().map(p => [p.id, p])), DAYS = {}, SPOT = {}, CAP = r => r[0].toUpperCase() + r.slice(1), num = n => n.toLocaleString('en');
for (const [r, d] of Object.entries(ROVERS)) { SPOT[r] = d.pins.filter(q => SHOT[q[0]]); for (const [id, sol] of SPOT[r]) DAYS[id] = `${CAP(r)} took it on its Martian day ${num(sol)}.`; }
let rover = 'curiosity';
const svg = (t, a, text) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) e.setAttribute(k, a[k]); if (text) e.textContent = text; return e; };
function track(r) {
  const d = ROVERS[r], pins = SPOT[r], xs = d.path.map(p => p[0]), ys = d.path.map(p => p[1]), W = Math.max(280, Math.min(720, ($('rmap').clientWidth || 358))), pad = 30;
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), k = Math.min((W - pad * 2) / (x1 - x0), 400 / (y1 - y0)), H = Math.round((y1 - y0) * k + pad * 2 + 34), left = (W - (x1 - x0) * k) / 2;
  const at = (x, y) => [left + (x - x0) * k, pad + (y1 - y) * k], s = svg('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'group', 'aria-label': `${CAP(r)}'s path, north up` });
  s.append(svg('path', { d: 'M' + d.path.map(p => at(...p).map(v => v.toFixed(1)).join()).join('L'), class: 'way' }));
  // Pins that would touch share one marker
  const sets = []; pins.forEach(([id, sol, x, y], i) => { const p = at(x, y), g = sets.find(q => Math.hypot(q.p[0] - p[0], q.p[1] - p[1]) < 30); if (g) g.n.push(i); else sets.push({ p, n: [i] }); });
  for (const { p, n } of sets) {
    const t = n.length > 1 ? (n[n.length - 1] - n[0] === n.length - 1 ? `${n[0] + 1}–${n[n.length - 1] + 1}` : n.map(i => i + 1).join(', ')) : `${n[0] + 1}`, w = Math.max(26, 12 + t.length * 8.5), b = svg('g', { class: 'pin', tabindex: 0, role: 'button', 'aria-label': n.length > 1 ? `Photos ${t}` : `Photo ${t}, ${SHOT[pins[n[0]][0]].title}` });
    b.append(svg('rect', { x: p[0] - Math.max(22, w / 2), y: p[1] - 22, width: Math.max(44, w), height: 44, fill: 'transparent' }), svg('rect', { x: p[0] - w / 2, y: p[1] - 13, width: w, height: 26, rx: 13 }), svg('text', { x: p[0], y: p[1] + 5, 'text-anchor': 'middle' }, t));
    const go = () => openShots(pins.map(q => SHOT[q[0]]), n[0]); b.onclick = go; b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; s.append(b);
  }
  const bar = [5000, 2000, 1000].find(m => m * k < W * .4) || 500, by = H - 12; s.append(svg('path', { d: `M16 ${by - 6}V${by}H${(16 + bar * k).toFixed(1)}V${by - 6}`, class: 'bar' }), svg('text', { x: 24 + bar * k, y: by + 1, class: 'small' }, `${bar / 1000} km`), svg('text', { x: W - 16, y: by + 1, 'text-anchor': 'end', class: 'small' }, 'North is up'));
  return s;
}
function openRover(r) {
  rover = r; const d = ROVERS[r], pins = SPOT[r]; if (!$('rover').open) $('rover').showModal();
  for (const q of ['curiosity', 'perseverance']) $('r-' + q).setAttribute('aria-pressed', q === r);
  $('rmap').replaceChildren(track(r)); $('rline').textContent = `${{ curiosity: 'Gale Crater', perseverance: 'Jezero Crater' }[r]}. The line is its drive of ${d.km} km up to Martian day ${num(d.last)}.`;
  $('rlist').replaceChildren(...pins.map(([id, sol], i) => { const p = SHOT[id], b = el('button', { className: 'row' }), t = el('span'); t.append(el('b', { textContent: `${i + 1}. ${p.title}` }), [`Martian day ${num(sol)}`, p.date].filter(Boolean).join(', ')); const n = Object.entries(PHOTOS).find(([, l]) => l.includes(p)), th = thumb(n[0], n[1].indexOf(p)), im = el('span', { className: 'rth' }); im.style.cssText = th.style.cssText; b.append(im, t); b.onclick = () => openShots(pins.map(q => SHOT[q[0]]), i); return b; }));
  $('rover').scrollTop = 0;
}
for (const q of ['curiosity', 'perseverance']) $('r-' + q).onclick = () => openRover(q);
$('rclose2').onclick = () => $('rover').close(); $('rover').onclose = () => { dirty = 3; }; $('rovers').onclick = () => openRover(rover);

let listed = false;
function openList(note) {
  if (!listed) { listed = true; for (const { id } of BODIES) { if (!shots(id).length) continue; const g = el('div', { className: 'g' }); g.append(...shots(id).map((_, i) => thumb(id, i, () => openPhoto(id, i)))); $('all').append(el('h3', { textContent: NAME[id] }), g); } }
  $('lnote').hidden = !note; $('lnote').textContent = note || ''; $('lclose').hidden = !!note && !map; $('list').showModal(); $('list').scrollTop = 0;
}
const pickMenu = (id, f) => { $(id).onclick = () => { $('menu').close(); f(); }; };
$('menub').onclick = () => $('menu').showModal(); $('mclose').onclick = () => $('menu').close(); $('menu').onclose = () => { dirty = 3; };
pickMenu('listb', () => openList()); pickMenu('aboutb', () => { openList(); $('about').scrollIntoView(); }); $('lclose').onclick = () => $('list').close(); $('list').onclose = () => { dirty = 3; };

// The date. Until someone picks one, the map follows the clock.
let day = null, playing = false;
const RATE = { map: 150, inner: 6, belt: 25, outer: 150, kuiper: 1500, sun: 2, earth: 1 / 240, moon: .4, mars: 1 / 24, phobos: 1 / 48, jupiter: 1 / 6, io: 1 / 24, saturn: 1 / 4, uranus: 1 / 4, neptune: 1 / 2, pluto: 1 / 2, charon: 1 / 2, halley: 1, halebopp: 1.5, neowise: 1 };
const dayText = ms => new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const moment = () => day ?? Date.now();
function rateText(d) { const n = (v, u) => `${Math.round(v * 10) / 10} ${u}${v >= 1.05 ? 's' : ''}`; return 'One second is ' + (d >= 360 ? n(d / 365.25, 'year') : d >= 1 ? n(d, 'day') : d >= 1 / 24 ? n(d * 24, 'hour') : n(d * 1440, 'minute')); }
const deep = () => !!(BODY[at]?.ly || ZONE[at]?.deep);
function showDate() { $('bar').hidden = day === null || deep(); $('pause').hidden = !playing; const t = playing ? `${dayText(day)}. ${rateText(RATE[at] ?? 1)}` : day === null ? '' : dayText(day); if ($('rate').textContent !== t) $('rate').textContent = t; }
function setDay(ms, { go = null } = {}) { playing = false; day = ms; map.setTime(moment(), true); showDate(); closeCard(); if (go && go !== at) travel(go); else if (deep()) travel('map'); else { fill(); map.go(at); } dirty = 3; }
function stop() { playing = false; showDate(); }
pickMenu('play', () => { if (!map) return; if (deep()) travel('map'); playing = true; day = moment(); showDate(); });
$('pause').onclick = () => { stop(); fill(false); }; $('today').onclick = () => setDay(null);
const MOMENTS = [['1986-02-09', 'halley', 'Halley\'s Comet at its closest to the Sun'], ['1989-08-25', 'outer', 'Voyager 2 reaches Neptune'], ['1997-04-01', 'halebopp', 'Hale-Bopp at its brightest'], ['2015-07-14', 'kuiper', 'New Horizons reaches Pluto'], ['2020-07-12', 'neowise', 'Comet NEOWISE in the sky'], ['2061-07-28', 'halley', 'Halley\'s Comet comes back']];
for (const [d, id, text] of MOMENTS) { const b = el('button'); b.append(el('b', { textContent: text }), dayText(Date.parse(d + 'T12:00Z'))); b.onclick = () => { $('when').close(); setDay(Date.parse(d + 'T12:00Z'), { go: id }); }; $('moments').append(b); }
pickMenu('dateb', () => { if (!map) return; $('day').value = new Date(moment()).toISOString().slice(0, 10); $('derr').textContent = ''; $('when').showModal(); });
$('dgo').onclick = () => { const t = Date.parse($('day').value + 'T12:00Z'); if (!(t >= FIRST && t <= LAST)) { $('derr').textContent = 'Please pick a day from 1950 to 2099.'; return; } $('when').close(); setDay(t); };
$('dclose').onclick = () => $('when').close(); $('when').onclose = () => { dirty = 3; };

// Panel
const nf = new Intl.NumberFormat('en');
const chip = id => { const b = el('button', { className: 'chip', textContent: BODY[id]?.short || NAME[id] }); b.onclick = () => travel(id); return b; };
function lightYears(n) { return n >= 1e9 ? (n / 1e9).toFixed(1) + ' billion' : n >= 1e6 ? nf.format(n / 1e6) + ' million' : nf.format(n); }
function farText(b, it) {
  if (b.ly) return `About ${lightYears(b.ly)} light-years from the Sun`;
  if (b.id === 'sun') return '1.4 million km wide';
  const d = (it.host ? it.off.length() : it.pos.length()) / KM, m = d / 1e6;
  return `${d < 1e6 ? nf.format(Math.round(d / 1000) * 1000) : m < 1e3 ? nf.format(m < 10 ? Math.round(m * 10) / 10 : Math.round(m)) + ' million' : (m / 1e3).toFixed(1) + ' billion'} km from ${it.host ? it.host.name : 'the Sun'}`;
}
function fill(all = true) {
  const b = BODY[at], z = ZONE[at], i = ROUTE.indexOf(at), it = map?.items[at];
  document.documentElement.style.setProperty('--tint', b?.tint || z?.tint || '#e9d8c4');
  $('name').textContent = b?.name || z?.name || 'The solar system';
  $('far').textContent = b && it ? farText(b, it) : ''; $('far').hidden = !b;
  $('line').textContent = b?.line || z?.line || `${TOTAL} real photos, each at the place it shows.`;
  $('rovers').hidden = at !== 'mars'; showUnder(b, it);
  $('visit').hidden = !b?.comet || !map; if (b?.comet) { const near = it && it.sunAU < 4; $('visit').textContent = near ? 'Back to today' : `See it near the Sun in ${b.visit.slice(0, 4)}`; $('visit').onclick = () => setDay(near ? null : Date.parse(b.visit + 'T12:00Z')); }
  $('prev').hidden = i < 0; $('prev').textContent = i > 0 ? short(ROUTE[i - 1]) : 'Whole map'; $('next').textContent = i < 0 ? 'Start at the Sun' : i < ROUTE.length - 1 ? short(ROUTE[i + 1]) : 'Whole map';
  if (!all) return;
  $('strip').replaceChildren(...(at === 'map' ? ZONES.map(q => chip(q.id)) : z ? BODIES.filter(x => x.zone === at).map(x => chip(x.id)) : shots(at).map((_, k) => thumb(at, k, () => openPhoto(at, k))))); $('strip').scrollLeft = 0; $('strip').setAttribute('aria-label', at === 'map' ? 'Zones' : z ? 'Places here' : `Photos of ${b.name}`);
}
// Some worlds hide their ground under cloud: one tap swaps the clouds for a radar map
function showUnder(b, it) {
  const u = map && b?.under, on = !!(u && it.peek), k = $('under'); k.hidden = !u; if (!u) return;
  k.textContent = on ? u.back : u.ask; k.onclick = () => { map.under(at, !on); fill(false); layout(); dirty = 3; $('say').textContent = on ? b.line : u.line; };
  if (on) $('line').textContent = u.line;
}
const short = id => BODY[id]?.short || NAME[id];
// Tell screen readers where the flight is going, and get the next stop ready
let quiet = 0; function hear(id) { clearTimeout(quiet); quiet = setTimeout(() => { const n = shots(id).length; $('say').textContent = [$('name').textContent, $('far').textContent, $('line').textContent, n ? `${n} photo${n > 1 ? 's' : ''}.` : ''].filter(Boolean).join('. ').replace(/\.\./g, '.'); const k = ROUTE[ROUTE.indexOf(id) + 1]; if (id !== 'map' && k && !ZONE[k]) map?.closer(k); }, 1500); }
function travel(id, { jump = false, hash = true } = {}) {
  if (!map || testing || (id === at && !hash)) return;
  if (playing) stop(); at = id; showDate(); closeCard(); fill(); layout(false);
  if (hash) { if (SITE) history.pushState(null, '', address(id) + location.search); else { const h = id === 'map' ? '#map' : '#' + id; if (location.hash !== h) location.hash = h; } }
  if (SITE) document.title = id === 'map' ? 'Not Another Space App' : `${NAME[id]} · Not Another Space App`;
  hear(id);
  if (jump || calm.matches) { $('map').style.opacity = 0; setTimeout(() => { map.go(id, { jump: true }); dirty = 3; $('map').style.opacity = 1; }, jump ? 0 : 250); }
  else map.go(id);
  dirty = 3;
}
const hop = d => { if (at === 'map') { travel(d > 0 ? 'sun' : ROUTE[ROUTE.length - 1]); return; } const i = ROUTE.indexOf(at) + d; travel(i < 0 || i >= ROUTE.length ? 'map' : ROUTE[i]); };
$('next').onclick = () => hop(1); $('prev').onclick = () => hop(-1); $('home').onclick = () => travel('map');
addEventListener(SITE ? 'popstate' : 'hashchange', () => { const id = here(); if (id !== at) travel(id, { hash: false }); });
addEventListener('keydown', e => {
  if (document.querySelector('dialog[open]') || e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('#strip')) return;
  if (e.key === 'ArrowRight') hop(1); else if (e.key === 'ArrowLeft') hop(-1); else if (e.key === 'Escape') { if (map?.picked) closeCard(); else travel('map'); } else return;
  e.preventDefault();
});

// The switch for things people have launched
$('satb').onclick = () => { if (!map) return; const on = !map.satsOn; map.setSats(on); $('satb').setAttribute('aria-checked', on); $('sats').textContent = on ? 'On' : 'Off'; if (!map.picked) closeCard(); dirty = 3; };

// A card for things that have no photos here
let cardAt = 0;
function closeCard() { $('card').hidden = true; map?.pick(null); dirty = 3; }
$('cclose').onclick = closeCard;
const big = n => nf.format(n >= 1e6 ? Math.round(n / 1e5) / 10 : n >= 1e4 ? Math.round(n / 1000) * 1000 : Math.round(n)) + (n >= 1e6 ? ' million' : '');
function lapText(days) { const h = days * 24; return h < 3 ? `${Math.round(h * 60)} minutes` : h < 72 ? `${Math.round(h * 10) / 10} hours` : days < 900 ? `${Math.round(days * (days < 30 ? 10 : 1)) / (days < 30 ? 10 : 1)} days` : `${Math.round(days / 36.525) / 10} years`; }
function describe(x) {
  const P = map.items, d = (x.host ? x.pos.length() : x.near ? x.pos.distanceTo(P[x.near].pos) : x.pos.length()) / KM;
  if (x.sat) return [x.name, `${big(d - 6371)} km up`, `${x.line} It circles Earth every ${lapText(x.lap / DAY)}.`];
  if (x.key[0] === 's') return [x.name, `${d > 5e8 ? (d / 1e9).toFixed(1) + ' billion km' : big(d) + ' km'} from ${x.near ? P[x.near].name : 'the Sun'}`, x.line];
  return [x.name, `Moon of ${P[x.host].name}`, `About ${big(x.r * 2)} km wide. It has no photos here yet.`];
}
function openCard(x) { if (x.rover) { openRover(x.rover); return; } if (x.go) { travel(x.go); return; } map.pick(x); const [h, k, f] = describe(x); $('ch').textContent = h; $('ck').textContent = k; $('cf').textContent = f; $('card').hidden = false; cardAt = performance.now(); dirty = 3; }

// Touch: drag turns the view, pinch zooms, a tap picks the nearest thing. A sideways swipe on the panel moves on.
const pts = new Map(); let moved = 0, gap = 0;
const c = $('map');
c.onpointerdown = e => { pts.set(e.pointerId, [e.clientX, e.clientY]); c.setPointerCapture(e.pointerId); if (pts.size === 1) moved = 0; gap = 0; };
c.onpointermove = e => {
  const p = pts.get(e.pointerId); if (!p || !map || testing) return;
  const dx = e.clientX - p[0], dy = e.clientY - p[1]; moved += Math.abs(dx) + Math.abs(dy); pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) map.zoom(gap / d); gap = d; } else if (moved > 6) map.turn(dx, dy);
  dirty = 3; lastTouch = performance.now();
};
function tap(x, y) {
  if (map.flying) return;
  let best = null, d = 30; for (const b of BODIES) { if (b.id === at) continue; const s = map.spot(b.id); if (!s) continue; const k = Math.hypot(s.x - x, s.y - y) - s.r; if (k < d) { d = k; best = b.id; } }
  let near = null, n = 24; for (const q of map.extras()) { const w = map.where(q); if (!w || map.hidden(w)) continue; const s = map.screen(w); if (!s) continue; const k = Math.hypot(s.x - x, s.y - y); if (k < n) { n = k; near = q; } }
  if (best && d <= n) { travel(best); return; }
  if (near) { openCard(near); return; }
  closeCard();
}
c.onpointerup = c.onpointercancel = e => { const one = pts.size === 1; pts.delete(e.pointerId); gap = 0; if (e.type !== 'pointerup' || !one || moved > 10 || !map || testing) return; tap(e.clientX, e.clientY); };
c.onwheel = e => { e.preventDefault(); map?.zoom(1 + Math.max(-60, Math.min(60, e.deltaY)) * .003); dirty = 3; lastTouch = performance.now(); };
let sx = null; $('head').onpointerdown = e => { sx = e.clientX; }; $('head').onpointerup = e => { if (sx !== null && Math.abs(e.clientX - sx) > 50) hop(e.clientX < sx ? 1 : -1); sx = null; };

// Drawing
let covered = ''; const pinEls = [0, 1].map(() => { const e = el('i', { className: 'dot', hidden: true }); $('labels').append(e); return e; });
function layout(force = true) {
  if (!map) return; const r = $('panel').getBoundingClientRect(), wide = innerWidth >= 820, pad = wide ? { left: r.width, bottom: 0 } : { left: 0, bottom: r.height }, k = [innerWidth, innerHeight, pad.left, Math.round(pad.bottom), dpr].join();
  if (!force && k === covered) return; covered = k; map.size(innerWidth, innerHeight, pad, dpr); dirty = 3;
}
addEventListener('resize', () => layout());
function tags() {
  const used = [], top = $('panel').getBoundingClientRect(), wide = innerWidth >= 820, z = ZONE[at], here = BODY[at];
  const wanted = b => map.flying ? b.id === at : at === 'map' ? (b.r > 20000 && b.id !== 'sun') || b.id === 'pluto' : z ? b.zone === at && !b.of : b.of === at || b.id === here.of || (here.of && b.of === here.of);
  const free = (x, y, w) => x > 0 && x < innerWidth - w && y > 40 && (wide ? x > top.right : y < top.top - 96) && !used.some(u => x < u[0] + u[2] && u[0] < x + w && Math.abs(u[1] - y) < 21);
  const put = (L, s, w) => { const y = s.y - 22; let x = s.x + s.r; if (!free(x, y, w)) { x = s.x - s.r - w; if (!free(x, y, w)) return false; } used.push([x, y, w]); L.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; return true; };
  let n = 0; const things = map.flying ? [] : map.extras();
  const name = x => {
    if (n >= pool.length) return; if (!x.tag && x !== map.picked) return; const w = map.where(x); if (!w || map.hidden(w)) return; const s = map.screen(w, 3); if (!s) return;
    const L = pool[n]; if (!put(L, s, 20 + x.name.length * 7)) return; if (L.x !== x) { L.x = x; L.textContent = x.name; } L.hidden = false; n++;
  };
  for (const x of things) if (x.go) name(x);                      // home is always marked first
  for (const b of BODIES) {
    const L = labels[b.id], s = wanted(b) && (b.id !== at || map.flying) ? map.spot(b.id) : null, ok = !!s && s.r < 90 && put(L, s, 20 + (b.short || b.name).length * 8);
    if (L.hidden === ok) L.hidden = !ok;
  }
  for (const x of things) if (!x.go) name(x);
  let k = 0; for (const x of things) if (x.rover) { const w = map.where(x), s = map.hidden(w) ? null : map.screen(w), e = pinEls[k++]; e.hidden = !s; if (s) e.style.transform = `translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px)`; } for (; k < 2; k++) pinEls[k].hidden = true;
  for (; n < pool.length; n++) if (!pool[n].hidden) pool[n].hidden = true;
}
let last = 0, slow = 0, skip = false, lastFill = 0;
function frame(t) {
  requestAnimationFrame(frame);
  if (!map || document.hidden || document.querySelector('dialog[open]')) { last = 0; return; }
  const busy = testing || playing || map.flying || dirty > 0 || t - lastTouch < 400;
  if (!busy) { skip = !skip; if (skip || calm.matches) { last = 0; return; } }      // a still view is drawn at half rate
  if (busy && last) {
    const d = t - last; testing?.d.push(d);
    slow = d > 30 ? slow + 1 : Math.max(0, slow - .25);
    if (slow > 24 && dpr > 1) { dpr = Math.max(1, dpr - .5); slow = 0; layout(); }    // a slow phone gets a slightly softer picture
  }
  if (playing && !map.flying && last) { day += Math.min(100, t - last) / 1000 * (RATE[at] ?? 1) * DAY; if (day >= LAST) { day = LAST; stop(); } map.setTime(day); if (t - lastFill > 250) { lastFill = t; showDate(); if (BODY[at]) $('far').textContent = farText(BODY[at], map.items[at]); } }
  else if (day === null && !map.flying) map.setTime(Date.now());
  last = busy ? t : 0; if (dirty > 0) dirty--;
  if (map.picked && t - cardAt > 1000) { cardAt = t; $('ck').textContent = describe(map.picked)[1]; }
  map.render(t, !calm.matches); tags();
}

// Speed test: fly a route that shows the heaviest views and time every frame
const wait = ms => new Promise(r => setTimeout(r, ms)), TRIP = ['belt', 'earth', 'saturn', 'galaxy', 'orion', 'map'];
let store = null;
async function speed() {
  if (!map || testing) return;
  setDay(null); $('status').textContent = 'Getting the test ready…'; TRIP.forEach(id => map.closer(id)); await map.ready();
  for (const id of TRIP) { map.go(id, { jump: true }); map.render(performance.now()); }   // upload every surface first
  map.go('map', { jump: true }); map.render(performance.now()); await wait(400);
  testing = { d: [], stopped: false }; $('panel').inert = true; last = 0;
  const hide = () => { if (document.hidden) testing.stopped = true; }; document.addEventListener('visibilitychange', hide);
  for (const id of TRIP) { if (testing.stopped) break; $('status').textContent = 'Speed test: ' + (id === 'map' ? 'back to the map' : NAME[id]); await wait(map.go(id) + 500); }
  document.removeEventListener('visibilitychange', hide);
  const { d, stopped } = testing; testing = null; $('panel').inert = false; $('status').textContent = ''; at = 'map'; fill(); layout();
  if (stopped || d.length < 60) { map.go('map', { jump: true }); say('The test stopped early', 'Keep this page in front until it finishes, about half a minute.', ''); return; }
  const s = [...d].sort((a, b) => a - b), fps = 1000 * d.length / d.reduce((a, b) => a + b, 0), low = 1000 / s[Math.floor(s.length * .95)];
  const dbg = map.renderer.getContext().getExtension('WEBGL_debug_renderer_info'), run = { version: 7, at: new Date().toISOString(), fps: +fps.toFixed(1), low: +low.toFixed(1), frames: d.length, over50ms: d.filter(x => x > 50).length, satellites: map.satsOn, layers: [map.belt && 'belts', map.starry && 'stars', 'calm'].filter(Boolean).join(), ratio: dpr, w: innerWidth, h: innerHeight, ua: navigator.userAgent.slice(0, 200), gpu: dbg ? String(map.renderer.getContext().getParameter(dbg.UNMASKED_RENDERER_WEBGL)).slice(0, 120) : '' };
  say(Math.round(fps) + ' frames a second', `The target is 30. In the slowest moments it dropped to about ${Math.round(low)}.`, SITE ? 'Nothing is saved or sent.' : 'Saving the result…');
  if (SITE) return;
  try { if (!store) throw 0; await store.doc('runs/' + Date.now()).set(run); $('rs').textContent = 'The result is saved with this page, with your browser, screen size and graphics chip.'; }
  catch { $('rs').textContent = "The result couldn't be saved. Please send the number in the chat."; $('words').textContent = `Speed test: ${run.fps} average, ${run.low} at its slowest.`; }
}
function say(h, t, s) { $('rh').textContent = h; $('rt').textContent = t; $('rs').textContent = s; $('note').textContent = ''; $('result').showModal(); }
pickMenu('test', speed); $('again').onclick = () => { $('result').close(); speed(); }; $('rclose').onclick = () => $('result').close(); $('result').onclose = () => { dirty = 3; };

const use = n => window.claude?.use ? window.claude.use(n).catch(() => null) : Promise.resolve(null);
use('db').then(d => { store = d; });
use('room').then(async room => {
  const can = await room?.canSendToClaudeSession?.().catch(() => 'off'); $('send').hidden = can !== 'available';
  const deliver = 'userActivation' in MessageEvent.prototype ? 'send' : 'stage';
  $('send').onclick = () => { $('note').textContent = ''; room.sendToClaudeSession({ choice: $('words').textContent }, { deliver }).then(() => { $('note').textContent = 'Check the channel.'; }).catch(() => { $('note').textContent = 'This may not have reached Claude.'; }); };
});

// Extras that only the public site has
if (SITE) {
  $('test').hidden = !/[?&]test\b/.test(location.search); $('send').hidden = $('wordsp').hidden = true; $('share').hidden = false;
  pickMenu('share', async () => { const url = address(at); try { if (navigator.share) await navigator.share({ title: document.title, url }); else { await navigator.clipboard.writeText(url); flash('Link copied'); } } catch (e) { if (e?.name !== 'AbortError') flash(url); } });
}
function flash(t) { $('status').textContent = t; setTimeout(() => { if ($('status').textContent === t) $('status').textContent = ''; }, 4000); }
const madeOn = () => { $('madeon').textContent = new Date(made).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }; madeOn();

// Start
try {
  map = createMap({ canvas: c, Astronomy: window.Astronomy, date: new Date(), onChange: () => { dirty = 3; } });
  for (const b of BODIES) { const L = labels[b.id] = el('button', { textContent: b.short || b.name, hidden: true, tabIndex: -1 }); L.onclick = () => travel(b.id); $('labels').append(L); }
  for (let i = 0; i < 4; i++) { const L = el('button', { className: 'x', hidden: true, tabIndex: -1 }); L.onclick = () => L.x && openCard(L.x); pool.push(L); $('labels').append(L); }
  at = here();
  fill(); layout(); map.go(at, { jump: true }); requestAnimationFrame(frame);
  $('status').textContent = ''; document.fonts?.ready.then(() => layout());
  if (SITE) fetch(ROOT + 'data/sats.json').then(r => r.ok ? r.json() : null).then(j => { if (refresh(j)) { madeOn(); dirty = 3; } }).catch(() => {});
  map.ready().then(() => { if (!map.belt || !map.starry) $('status').textContent = "The belts or stars didn't load. Reload the page to try again."; });
  c.addEventListener('webglcontextlost', e => { e.preventDefault(); $('status').textContent = 'The 3D view stopped. Reload the page, or open All photos.'; });
} catch (err) {
  console.error(err); map = null; $('status').textContent = ''; $('move').hidden = $('start').hidden = $('menub').hidden = true;
  openList("The 3D map can't run in this browser, so here is every photo instead.");
}
