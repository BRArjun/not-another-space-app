// The 3D map of the solar system, at its true scale. It knows nothing about the page around it.
import * as T from './lib/three.js';
import { BODIES as SOLAR, ZONES as NEAR } from './bodies.js';
import { DEEP, DEEP_ZONES, deepSky } from './deep.js';
import { ephemeris, AU_KM, follow, place } from './positions.js';
import { SMALL } from './data/orbits.js';
import { sky, milkyWay, belts, moonDots, tails } from './layers.js';
import { CRAFTS } from './craft.js';
import { SATELLITES, satsFit } from './sats.js';
import { TONE, SHARP, RELIEF } from './data/tone.js';
import { EXT } from './config.js';
import { ROVERS } from './data/rovers.js';
export const BODIES = [...SOLAR, ...DEEP], ZONES = [...NEAR, ...DEEP_ZONES];

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const KM = 4 / 71492, AU = AU_KM * KM;    // map units in one kilometre and in one Earth distance from the Sun
const UP = V(0, 1, 0), RAD = Math.PI / 180;
const toMap = (x, y, z, o = V()) => o.set(x, z, -y);            // the map's x and z span the plane of Earth's path, y points north of it
const km = (a, o) => toMap(a[0], a[1], a[2], o).multiplyScalar(KM);

const VERT = `
varying vec3 vN; varying vec3 vP; varying vec3 vW; varying vec2 vUv;
void main(){ vUv=uv; mat3 m=mat3(modelMatrix); vN=normalMatrix*normal; vN=(vec4(vN,0.)*viewMatrix).xyz; vP=m*position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz-cameraPosition;
gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const GLOBE = `
uniform sampler2D map; uniform sampler2D ringMap; uniform vec3 sun; uniform vec3 haze; uniform vec3 warm; uniform vec3 pole; uniform vec2 ring; uniform float hazy; uniform float plain; uniform sampler2D relief; uniform float bumpy;
varying vec3 vN; varying vec3 vP; varying vec3 vW; varying vec2 vUv;
void main(){ vec3 n=normalize(vN); float l=dot(n,sun);
 if(bumpy>0.){ vec2 s=(texture2D(relief,vUv).rg-.502)*bumpy; vec3 e=normalize(cross(pole,n)); l=dot(normalize(n-e*s.x-cross(n,e)*s.y),sun)*smoothstep(-.12,.02,l)+min(l,0.); }
 float day=mix(smoothstep(-.06,.9,l),1.,plain);
 if(ring.y>0.){ float d=dot(sun,pole); float t=-dot(vP,pole)/d; if(t>0.){ float q=(length(vP+sun*t)-ring.x)/(ring.y-ring.x); if(q>0.&&q<1.) day*=1.-.72*texture2D(ringMap,vec2(q,.5)).a; } }
 vec3 c=texture2D(map,vUv).rgb*warm*(day*1.18+.012);
 float rim=pow(1.-max(dot(n,normalize(-vW)),0.),3.5);
 gl_FragColor=vec4(c+haze*rim*hazy*smoothstep(-.18,.55,l),1.);
 #include <colorspace_fragment>
}`;
const RINGS = `
uniform sampler2D map; uniform vec3 sun; uniform vec3 pole; uniform vec2 ring; uniform float body; varying vec3 vP; varying vec3 vW;
void main(){ float q=(length(vP)-ring.x)/(ring.y-ring.x); vec4 c=texture2D(map,vec2(q,.5)); float b=dot(vP,sun);
 float m=length(vP-sun*b); float sh=b<0.?smoothstep(body*.96,body*1.0,m):1.;
 float lit=dot(sun,pole)*dot(-vW,pole)>0.?1.:.42;
 gl_FragColor=vec4(c.rgb*(.04+.96*sh)*lit,c.a);
 #include <colorspace_fragment>
}`;
const SUN = `
varying vec3 vN; varying vec3 vW; varying vec3 vO; uniform float time,plain;
float h(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float no(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
void main(){ float m=max(dot(normalize(vN),normalize(-vW)),0.); float g=.5*no(vO*13.+time)+.3*no(vO*36.-time)+.2*no(vO*90.); float s=smoothstep(.3,.75,g);
 vec3 c=mix(vec3(.97,.5,.12),vec3(1.,.78,.34),s); c+=vec3(.5,.35,.2)*smoothstep(.62,.85,g); gl_FragColor=vec4(mix(c*(.45+.62*pow(m,.55)),vec3(1.,.95,.8),plain),1.); }`;
// A path fades behind the thing that travels it
const PATH_V = 'attribute float k; varying float vk; void main(){ vk=k; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
const PATH_F = 'uniform vec3 color; uniform float now,power,loop; varying float vk; void main(){ float b=loop>.5?fract(now-vk):now-vk; if(b<0.) discard; gl_FragColor=vec4(color,power*(loop>.5?.16+.84*pow(1.-b,2.5):.25+.75*pow(max(0.,1.-b),1.5))); }';

function paint(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; }
const bandTexture = stops => paint(4, 512, g => { const f = g.createLinearGradient(0, 0, 0, 512); stops.forEach(([p, c]) => f.addColorStop(p, c)); g.fillStyle = f; g.fillRect(0, 0, 4, 512); });

export function createMap({ canvas, gl, Astronomy, date = new Date(), base = './', onChange = () => {} }) {
  const renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: true, powerPreference: 'high-performance' });
  renderer.setClearColor('#0b0710');
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, .01, 1e7), eph = ephemeris(Astronomy);
  const loader = new T.TextureLoader(), pending = [], E1 = Astronomy.Rotation_EQJ_ECL();
  const eqj = v => { const e = Astronomy.RotateVector(E1, v); return toMap(e.x, e.y, e.z); };
  const eqDir = (x, y, z) => eqj(new Astronomy.Vector(x, y, z, Astronomy.MakeTime(date)));
  const surface = name => load(name + '.' + EXT);
  const load = file => { let done; const p = new Promise(r => { done = r; }), t = loader.load(base + 'tex/' + file, () => { onChange(); done(true); }, undefined, () => done(false)); p.tex = t; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; pending.push(p); return t; };
  const later = p => { const q = p.then(x => { onChange(); return x; }).catch(e => { console.error(e); return null; }); pending.push(q); return q; };
  let time = Astronomy.MakeTime(date), ms = +date;

  // Paths: a line that knows when each of its points is reached
  function path(color, power, loop = true) {
    const g = new T.BufferGeometry(), u = { color: { value: new T.Color(color).convertLinearToSRGB() }, now: { value: 0 }, power: { value: power }, loop: { value: loop ? 1 : 0 } };
    const l = new T.Line(g, new T.ShaderMaterial({ vertexShader: PATH_V, fragmentShader: PATH_F, uniforms: u, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); l.frustumCulled = false; l.visible = false; l.renderOrder = -2; scene.add(l);
    return { l, u, power, t0: null, days: 1, set(a, k) { g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setAttribute('k', new T.BufferAttribute(k, 1)); } };
  }
  const trace = (p, n, fn) => { const a = new Float32Array((n + 1) * 3), k = new Float32Array(n + 1), v = V(); for (let i = 0; i <= n; i++) { fn(i / n, v); v.toArray(a, i * 3); k[i] = i / n; } p.set(a, k); };

  const items = {}, tail = tails(scene), FINE = new T.SphereGeometry(1, 224, 112), ROUND = new T.SphereGeometry(1, 64, 32);   // a smooth globe for the one you are near, a lighter one for the rest
  for (const b of SOLAR) {
    const it = items[b.id] = { ...b, pos: V(), off: null, R: (b.span || b.r * (b.shape ? 1 : 1)) * KM, pole: UP.clone(), sunDir: V(1, 0, 0), sunAU: 1, s: 1, px: 1 };
    if (b.of) it.host = items[b.of];
    const g = it.group = new T.Group(); scene.add(g);
    const file = b.map || b.mesh, tex = b.id === 'sun' ? null : bandTexture(b.bands || [[0, TONE[file]], [1, TONE[file]]]);
    const ringTex = b.rings ? load('rings.png') : null, ring = { x: 0, y: 0 };
    const u = b.id === 'sun' ? { time: it.clock = { value: 0 }, plain: it.plain = { value: 0 } } : { map: { value: tex }, ringMap: { value: ringTex || tex }, plain: it.plain = { value: 0 }, relief: { value: tex }, bumpy: { value: 0 }, sun: { value: it.sunDir }, haze: { value: new T.Color(b.haze || '#fff') }, warm: { value: new T.Color(b.warm || '#fff') }, hazy: { value: b.hazy ?? (b.haze ? b.of ? .1 : .5 : 0) }, pole: { value: it.pole }, ring: { value: ring } };
    it.ringUniform = ring;
    const mat = b.id === 'sun' ? new T.ShaderMaterial({ vertexShader: VERT.replace('varying vec3 vN;', 'varying vec3 vN; varying vec3 vO;').replace('vUv=uv;', 'vUv=uv; vO=normal;'), fragmentShader: SUN, uniforms: u }) : new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: GLOBE, uniforms: u });
    const globe = it.globe = new T.Mesh(ROUND, mat); it.u = u; it.file = file; it.first = tex; it.hazy = u.hazy?.value; globe.frustumCulled = false;
    if (b.shape) globe.scale.set(...b.shape.map(x => x * KM)); else globe.scale.set(it.R, it.R * (1 - (b.flat || 0)), it.R);
    // The real surface and shape are fetched only when someone comes close
    it.full = file ? () => {
      it.full = null; const t = surface(file); if (b.mesh) { t.wrapS = t.wrapT = T.RepeatWrapping; t.flipY = false; }
      const shape = b.mesh ? later(fetch(base + `mesh/${b.mesh}.bin`).then(r => { if (!r.ok) throw Error(b.mesh); return r.arrayBuffer(); }).then(d => {
        const [n, m] = new Uint32Array(d, 0, 2), p = new Int16Array(d, 8, n * 3), t = new Int16Array(d, 8 + n * 6, n * 2), ix = new Uint16Array(d.slice(8 + n * 10, 8 + n * 10 + m * 2)), G = new T.BufferGeometry();
        G.setAttribute('position', new T.BufferAttribute(Float32Array.from(p, x => x / 32767), 3)); G.setAttribute('uv', new T.BufferAttribute(Float32Array.from(t, x => x / 16384), 2)); G.setIndex(new T.BufferAttribute(ix, 1)); G.computeVertexNormals(); return G;
      })) : null;
      Promise.all([pending.find(p => p.tex === t), shape]).then(([ok, G]) => { if (!ok || (b.mesh && !G)) return; if (G) { it.shaped = true; globe.geometry = G; } u.map.value = it.soft = t; onChange(); });
    } : null;
    g.add(globe);
    const flatRing = (a, z, m) => { const r = new T.Mesh(new T.RingGeometry(a, z, 128, 1), m); r.rotation.x = -Math.PI / 2; r.frustumCulled = false; g.add(r); };
    if (b.rings) {
      it.ringR = b.rings[1] * KM;
      it.ringMat = new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: RINGS, side: T.DoubleSide, transparent: true, depthWrite: false, uniforms: { map: { value: ringTex }, sun: { value: it.sunDir }, pole: { value: it.pole }, ring: { value: { x: b.rings[0] * KM, y: b.rings[1] * KM } }, body: { value: it.R } } });
      flatRing(b.rings[0] * KM, b.rings[1] * KM, it.ringMat);
    }
    for (const [r, w, col, op] of b.thin || []) flatRing((r - w) * KM, (r + w) * KM, new T.MeshBasicMaterial({ color: col, transparent: true, opacity: op, side: T.DoubleSide, depthWrite: false }));
    if (b.id !== 'sun') it.path = path(b.tint, b.of ? .32 : .42);
    if (b.comet) it.tailOf = tail.make();
  }
  const glow = new T.Sprite(new T.SpriteMaterial({ map: paint(128, 128, g => { const f = g.createRadialGradient(64, 64, 0, 64, 64, 64); f.addColorStop(0, '#fff'); f.addColorStop(.1, '#fff6dc'); f.addColorStop(.17, 'rgba(255,221,150,.5)'); f.addColorStop(.45, 'rgba(255,190,110,.13)'); f.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = f; g.fillRect(0, 0, 128, 128); }), blending: T.AdditiveBlending, depthWrite: false, transparent: true }));
  scene.add(glow);

  // Layers that arrive a moment after the globes
  let stars = null, belt = null, dots = null, satsOn = true, picked = null;
  const milky = milkyWay(scene, (() => { const t = surface('milkyway'); t.generateMipmaps = false; t.minFilter = T.LinearFilter; t.colorSpace = ''; return t; })(), eqDir);
  later(sky(scene, base, eqDir).then(s => { stars = s; sizes(); }));
  later(belts(scene, base, AU).then(b => { belt = b; sizes(); place3(true); }));
  dots = moonDots(scene, ['jupiter', 'saturn', 'uranus', 'neptune'], new Set(SOLAR.map(b => b.id)), eph, KM);
  const craft = [...CRAFTS.map(c => ({ ...c, pos: V(), on: false, trail: c.far ? path('#9fe3d0', .5, false) : null })), ...SATELLITES.map(c => ({ ...c, pos: V(), near: 'earth', where: ['earth', 'moon'], sat: true }))], skyTurn = new T.Matrix4();
  const craftDots = (() => { const g = new T.BufferGeometry(), a = new Float32Array(craft.length * 3); const b = new T.BufferAttribute(a, 3); b.setUsage(T.DynamicDrawUsage); g.setAttribute('position', b);
    const p = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthTest: true, depthWrite: false, uniforms: { px: { value: 9 } }, vertexShader: 'uniform float px; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); gl_PointSize=px; }', fragmentShader: 'void main(){ vec2 q=abs(gl_PointCoord-.5)*2.; float d=q.x+q.y; if(d>1.) discard; gl_FragColor=vec4(.62,.95,.84,d<.55?1.:.45); }' })); p.frustumCulled = false; p.renderOrder = 4; scene.add(p); return { p, a, b }; })();
  const lap = path('#ffffff', .9), spotDot = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(3), 3)), new T.ShaderMaterial({ transparent: true, depthTest: false, uniforms: { px: { value: 14 } }, vertexShader: 'uniform float px; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_PointSize=px; }', fragmentShader: 'void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(1.,1.,1.,smoothstep(1.,.86,d)*(smoothstep(.5,.62,d)+1.-smoothstep(.2,.3,d))); }' }));
  spotDot.frustumCulled = false; spotDot.renderOrder = 5; spotDot.visible = false; scene.add(spotDot);

  const deep = deepSky(scene, surface, eqDir, KM); Object.assign(items, deep.items);

  // Where everything is
  const m4 = new T.Matrix4(), tmp = V(), tmp2 = V();
  function turnTo(it, t) {                                       // point the north pole and the zero meridian the right way
    const a = Astronomy.RotationAxis(it.axis, t), n = eqj(a.north).normalize(), node = tmp.crossVectors(eqDir(0, 0, 1), n).normalize(), x = tmp2.copy(node).applyAxisAngle(n, a.spin * RAD);
    it.pole.copy(n); it.group.quaternion.setFromRotationMatrix(m4.makeBasis(x, n, V().crossVectors(x, n)));
  }
  let slowAt = null;
  function place3(all) {
    const t = time, tt = t.tt, big = all || slowAt === null || Math.abs(tt - slowAt) > .5; if (big) slowAt = tt;
    for (const b of SOLAR) {
      const it = items[b.id];
      if (b.id !== 'sun') { if (it.host) { it.off = km(eph.at(b.id, t), it.off || V()); it.pos.copy(it.host.pos).add(it.off); } else if (big || !['pluto', 'uranus', 'neptune'].includes(b.id)) km(eph.at(b.id, t), it.pos); }
      it.sunAU = it.pos.length() / AU; if (b.id !== 'sun') it.sunDir.copy(it.pos).negate().normalize();
      if (b.axis) turnTo(it, t);
      else if (b.face) it.group.quaternion.setFromUnitVectors(tmp.set(0, 0, 1), tmp2.copy(it.sunDir).applyAxisAngle(UP, -.5));   // the only side that has been photographed
      else if (it.host) { it.pole.copy(it.host.pole); const x = tmp.copy(it.off).negate().normalize(), n = it.pole.clone().addScaledVector(x, -it.pole.dot(x)).normalize(); it.group.quaternion.setFromRotationMatrix(m4.makeBasis(x, n, V().crossVectors(x, n))); }
      if (b.comet) {
        const L = it.sunAU < 4 ? b.tail * Math.min(1.25, (1.15 / Math.max(.25, it.sunAU)) ** 1.1) * Math.min(1, (4 - it.sunAU) / 1.6) : 0, T0 = it.tailOf; it.L = L * AU; T0.len = it.L; T0.power = Math.min(1, L / b.tail * 1.6);
        T0.away.copy(it.pos).normalize(); if (L) { km(follow(SMALL[b.id], tt + .5).map(x => x * AU_KM), tmp).sub(it.pos).negate().normalize(); T0.back.copy(tmp).addScaledVector(T0.away, -tmp.dot(T0.away)); }
      }
    }
    if (belt) belt.u.days.value = tt - 9855.5;
    skyTurn.copy(eqTurn(t));
    for (const c of craft) { if (c.sat) continue; const p = c.at(tt); c.on = !!p; if (p) { km(p, c.pos); if (c.near) c.pos.add(items[c.near].pos); } }
    if (all) for (const d of Object.values(dots)) d.made = null;
  }
  function eqTurn(t) { const r = Astronomy.Rotation_EQD_EQJ(t), f = (x, y, z) => eqj(Astronomy.RotateVector(r, new Astronomy.Vector(x, y, z, t))); return new T.Matrix4().makeBasis(f(1, 0, 0), f(0, 1, 0), f(0, 0, 1)); }
  function draw(it, id) {                                        // build a path the first time it is needed, and again after a long jump in time
    const p = it.path, tt = time.tt, b = it; if (p.t0 !== null && Math.abs(tt - p.t0) < (it.host ? 40 * Math.max(1, p.days / 30) : 9000)) { p.u.now.value = (tt - p.t0) / p.days; return; }
    p.t0 = tt; p.u.now.value = 0;
    if (b.comet || (SMALL[id] && !b.host)) {
      const T1 = SMALL[id]; let j = 0; while (j < T1.length - 1 && Math.abs(T1[j + 1][0] - tt) < Math.abs(T1[j][0] - tt)) j++; const r = T1[j], e = r[1], a = r[2] / (1 - e), far = 160, whole = a * (1 + e) < far;
      p.days = 365.256 * a ** 1.5; const Emax = whole ? Math.PI : Math.acos((1 - far / a) / e), M = E => (E - e * Math.sin(E)) / (2 * Math.PI) + (r[6] - tt) / p.days, n = 360, P = new Float32Array((n + 1) * 3), k = new Float32Array(n + 1);
      for (let i = 0; i <= n; i++) { const f = i / n * 2 - 1, E = Emax * (e > .6 ? Math.sign(f) * Math.abs(f) ** 1.5 : f), q = place(a, e, r[3] * RAD, r[4] * RAD, r[5] * RAD, E - e * Math.sin(E)); toMap(...q, tmp).multiplyScalar(AU).toArray(P, i * 3); k[i] = M(E); }
      p.set(P, k); if (!whole) { p.u.loop.value = 1; } return;
    }
    p.days = eph.period(id); trace(p, it.host ? 180 : 360, (f, v) => km(eph.at(id, time.AddDays(p.days * f)), v));
  }

  // Camera: it looks at `focus` from `dir`, `dist` away. pad is the part of the view that the page covers.
  const view = { focus: V(), up: UP.clone(), dir: V(0, 1, 0), dist: 1, yaw: 0, pitch: 0, zoom: 1 };
  let W = 1, H = 1, pad = { left: 0, bottom: 0 }, at = 'map', flight = null, ratio = 1;
  const tan = Math.tan(cam.fov * Math.PI / 360);
  const fit = (R, fill) => { const w = W - pad.left, h = H - pad.bottom - 56; return R * H / tan / (fill * Math.min(w, h * 1.15)); };
  const zone = id => ZONES.find(z => z.id === id);
  function goal(id) {
    const z = zone(id); if (z?.deep || items[id]?.half) return deep.goal(id, W, H, pad, tan);
    if (id === 'map' || z) {
      const e = (id === 'map' ? 34 : id === 'kuiper' ? 24 : 42) * RAD, a = { map: 1.1, inner: .7, belt: 1.5, outer: 1.1, kuiper: 2.2 }[id], w = W - pad.left, h = (H - pad.bottom - 56) / Math.sin(e), R = id === 'map' ? 47 : z.au;
      return { focus: V(), dir: V(Math.cos(e) * Math.sin(a), Math.sin(e), Math.cos(e) * Math.cos(a)), dist: R * AU * H / tan / (.98 * Math.min(w, h)) * 1.06 };
    }
    const it = items[id], dir = it.sunDir.clone();
    if (id === 'sun') return { focus: V(), dir: V(.5, .22, .84).normalize(), dist: fit(it.R, .62) };
    if (it.L > .02 * AU) {                                      // a comet near the Sun: show the whole tail from the side
      const away = it.tailOf.away, d = V().crossVectors(away, it.tailOf.back).normalize(); if (d.y < 0) d.negate(); d.addScaledVector(away, -.18).normalize();
      return { focus: it.pos.clone(), look: away.clone().multiplyScalar(it.L * .36), dir: d, dist: fit(it.L * .5, .9) };
    }
    if (it.off) {                                               // stand so that the moon is lit and its planet is behind it
      const o = it.off.clone().normalize();
      if (o.dot(dir) > -.15) dir.multiplyScalar(Math.max(0, .75 - o.dot(dir))).add(o).normalize().applyAxisAngle(UP, it.host.R / it.off.length() * .75 + .06).addScaledVector(UP, -.05).normalize();
      else dir.multiplyScalar(.85).addScaledVector(o, .8).addScaledVector(it.pole, .1).normalize();
      return { focus: it.pos.clone(), dir, dist: fit(it.R, .5) };
    }
    dir.applyAxisAngle(UP, -.62).addScaledVector(it.pole.y < .3 ? UP : it.pole, it.rings ? .3 : .12).normalize();
    return { focus: it.pos.clone(), dir, dist: it.rings ? fit(it.ringR, .98) : fit(it.R, id === 'earth' ? .62 : it.r < 1000 ? .6 : .7) };
  }
  // Smooth zoom and pan after van Wijk and Nuij: pull back, travel, close in. Long flights linger where the whole neighbourhood is in view.
  function plan(a, b) {
    const rho = 3, D = a.focus.distanceTo(b.focus), w0 = a.dist, w1 = b.dist; let S, at;
    if (D < 1e-9) { const k = Math.log(w1 / w0); S = Math.abs(k) / rho; at = s => [0, w0 * Math.exp(Math.sign(k) * rho * s), 1]; }
    else {
      const f = (i, w) => (w1 * w1 - w0 * w0 + (i ? -1 : 1) * rho ** 4 * D * D) / (2 * w * rho * rho * D);
      const r0 = -Math.asinh(f(0, w0)), r1 = -Math.asinh(f(1, w1)); S = (r1 - r0) / rho;
      at = s => { const c = Math.cosh(rho * s + r0); return [w0 * Math.sinh(rho * s) / c / (rho * rho) / D, w0 * Math.cosh(r0) / c, w1 * Math.sinh(rho * (S - s)) / c / (rho * rho) / D]; };    // the share travelled, the width, and the share left: both stay exact over any distance
    }
    return { S, at, ms: Math.min(a.far || b.far ? 7400 : 5600, Math.max(900, Math.abs(S) * 580)) };
  }
  // The sharpest surface is fetched only for the world being visited, and let go when you leave
  let sharp = null, sharpTex = [];
  function sharpen(it) {
    if (sharp === it) return;
    if (sharp?.u) { sharp.u.map.value = sharp.soft || sharp.first; sharp.u.bumpy.value = 0; sharp.u.hazy.value = sharp.hazy; for (const t of sharpTex) { t.image?.close?.(); t.dispose(); } sharpTex = []; }
    sharp = it; const small = renderer.capabilities.maxTextureSize < 4096, src = it?.peek ? it.under.map : it?.file; if (!it || (small && !it.peek)) return;
    const side = b => createImageBitmap(b, { imageOrientation: it.mesh ? 'none' : 'flipY', colorSpaceConversion: 'none' });
    const get = (name, put) => pending.push(fetch(base + `tex/${src}${small ? '' : '-' + name}.${EXT}`).then(r => { if (!r.ok) throw Error(it.file); return r.blob(); }).then(side).then(img => {
      if (sharp !== it || src !== (it.peek ? it.under.map : it.file)) { img.close?.(); return; }
      const t = new T.Texture(img); t.flipY = false; t.anisotropy = 8; if (it.mesh) t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = name === 'hd' ? T.SRGBColorSpace : ''; t.needsUpdate = true; renderer.initTexture(t); sharpTex.push(t); put(t); onChange();
    }).catch(() => {}));                                          // without it, the first surface simply stays
    get('hd', t => { it.u.map.value = t; if (it.peek) it.u.hazy.value = .12; }); if (!it.peek && RELIEF[it.file]) get('relief', t => { it.u.relief.value = t; it.u.bumpy.value = RELIEF[it.file]; });
  }
  function under(id, on) { const it = items[id]; if (!it?.under) return; if (sharp === it) sharpen(null); it.peek = on; onChange(); }
  // Fetch what a stop needs: its own surface, its planet's and its moons'
  function closer(id) { if (id === 'galaxy' || items[id]?.half) deep.wake(); for (const b of SOLAR) if (b.id === id || b.of === id || items[id]?.of === b.id) items[b.id].full?.(); }
  const now = () => ({ focus: view.focus.clone(), up: view.up.clone(), far: view.far, dir: eye(), dist: view.dist * view.zoom });
  function eye() { const d = view.dir.clone(), side = V().crossVectors(view.up, d).normalize(); const e = Math.asin(Math.max(-1, Math.min(1, d.dot(view.up)))), p = Math.max(-1.45, Math.min(1.45, e + view.pitch)) - e; return d.applyAxisAngle(side, -p).applyAxisAngle(view.up, view.yaw); }
  const seat = b => { b.far = !!b.up; b.up ||= UP.clone(); b.focus = b.focus.clone().add(b.look || V()); return b; };
  function go(id, { jump = false, t = 0 } = {}) {
    if (id === 'kuiper' || zone(id)?.deep || items[id]?.half) deep.wake(); closer(id); if (sharp && sharp.id !== id) sharpen(null); for (const b of SOLAR) if (b.under && b.id !== id) items[b.id].peek = false; const a = now(), b = seat(goal(id)); at = id;
    Object.assign(view, { yaw: 0, pitch: 0, zoom: 1 });
    if (jump) { flight = null; Object.assign(view, { look: null }, b); return 0; }
    flight = { ...plan(a, b), a, b, t0: t, qa: new T.Quaternion().setFromUnitVectors(a.dir, b.dir) };
    if (a.dir.dot(b.dir) < -.999) flight.qa.setFromAxisAngle(UP, Math.PI);
    return flight.ms;
  }
  const ease = k => k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2, id4 = new T.Quaternion(), q = new T.Quaternion();
  function step(t) {
    if (!flight) { const it = items[at]; if (it) { if (view.look && it.tailOf) view.look.copy(it.tailOf.away).multiplyScalar(it.L * .36); view.focus.copy(it.pos); if (view.look) view.focus.add(view.look); } return; }
    if (!flight.t0) flight.t0 = t;
    const k = Math.min(1, (t - flight.t0) / flight.ms), e = flight.a.focus.distanceTo(flight.b.focus) > .1 * AU ? k - .88 * Math.sin(4 * Math.PI * k) / (4 * Math.PI) : ease(k), [u, w, left] = flight.at(e * flight.S), { a, b } = flight;
    if (u < .5) view.focus.copy(b.focus).sub(a.focus).multiplyScalar(u).add(a.focus); else view.focus.copy(a.focus).sub(b.focus).multiplyScalar(left).add(b.focus);
    view.up.copy(a.up).lerp(b.up, smooth(.15, .85, e)); if (view.up.lengthSq() < 1e-4) view.up.copy(b.up); view.up.normalize();
    view.dist = w; view.dir.copy(a.dir).applyQuaternion(q.copy(id4).slerp(flight.qa, e)).normalize();
    const lift = a.far || b.far ? 0 : Math.sin(Math.PI * e) * smooth(.05, .8, w / AU / Math.max(1, view.focus.length() / AU / 10)); if (lift) { view.dir.addScaledVector(UP, (.95 - view.dir.y) * lift).normalize(); view.focus.multiplyScalar(1 - .72 * lift); }
    if (k === 1) { flight = null; view.look = null; Object.assign(view, b); }
  }
  function sizes() { const r = ratio; if (stars) stars.px.value = 1.15 * r; if (belt) belt.u.px.value = 1.25 * r; for (const d of Object.values(dots || {})) { d.u.px.value = 1.7 * r; d.u.h.value = H * r; } craftDots.p.material.uniforms.px.value = 7 * r; spotDot.material.uniforms.px.value = 20 * r; }

  const O = V(), rel = V(), smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  let lastT = 0;
  function render(t = 0, drift = true) {
    if (drift && !flight && t - lastT < 120 && t > lastT && at !== 'map') view.yaw += (t - lastT) * (view.far ? 1e-5 * Math.cos(t / 9000) : zone(at) ? 6e-6 : 1.4e-5); lastT = t;
    step(t); O.copy(view.focus);
    const dist = view.dist * view.zoom, d = eye();
    cam.position.copy(d).multiplyScalar(dist); cam.up.copy(view.up); cam.lookAt(0, 0, 0);
    cam.near = dist * .02; cam.far = Math.max(dist * 60, 4e6, dist > 1e5 * deep.LY ? 6e9 * deep.LY : 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const show = deep.draw(cam, O, dist, at, !!flight, H, tan); milky.material.uniforms.fade.value = show.sky;   if (stars) { stars.fade.value = show.sky; stars.stars.visible = show.sky > 0; }
    const wide = smooth(.02, 1.2, dist / AU);                    // 0 beside a world, 1 when the whole neighbourhood is in view
    glow.position.copy(O).negate(); const sf = glow.position.distanceTo(cam.position); glow.scale.setScalar(Math.max(sf * (.1 - .055 * (1 - show.belt)), items.sun.R * 5.2)); glow.material.opacity = (at === 'sun' && !flight ? .5 : 1) * show.sun; glow.visible = show.sun > 0;
    if (belt) { belt.u.origin.value.copy(O); belt.u.fade.value = (at === 'belt' || at === 'kuiper' ? 1 : .75) * smooth(.1, 1.6, dist / AU) * show.belt; belt.mesh.visible = show.belt > 0; belt.u.core.value = Math.min(1, Math.max(.12, 11 * AU / dist)); }
    for (const b of SOLAR) {
      const it = items[b.id]; rel.copy(it.pos).sub(O); it.group.position.copy(rel);
      const far = cam.position.distanceTo(rel); it.px = it.R / far / tan * H / 2;
      const parent = it.host ? it.off.length() : it.pos.length(); it.sep = parent / far / tan * H / 2;
      const mine = b.id === at || b.of === at || SOLAR.find(x => x.id === at)?.of === b.id || (it.host && it.host.of === at), quiet = !mine && wide < .5 && !flight;
      const want = quiet ? 1.4 : b.id === 'sun' ? 7 - 4 * (1 - show.belt) : it.host ? 2.6 : it.rings ? 6.5 : b.comet ? 1.3 : b.r > 2000 ? 4 + 2.6 * Math.min(1, b.r / 60000) : b.r > 1000 ? 2.6 : 2.1;
      it.s = Math.max(1, want / it.px); it.px *= it.s; if (it.full && it.px > 14 && it.group.visible && !flight) it.full(); it.group.scale.setScalar(it.s); if (!it.shaped) it.globe.geometry = it.px > 40 ? FINE : ROUND; if (b.id === at && !flight && (it.peek || (it.soft && SHARP.has(it.file)))) sharpen(it); if (it.plain) it.plain.value = Math.min(b.id === 'sun' ? 1 : it.host ? .35 : .6, (it.s - 1) * .5) || (it.peek ? .55 : 0);
      it.group.visible = b.id === 'sun' ? show.sun > .5 : at === b.id || it.sep > (it.host ? it.host.px + 5 : 9);
      if (it.ringMat || b.id === 'saturn') { const k = it.s * KM, r = it.ringMat.uniforms; it.ringUniform.x = b.rings[0] * k; it.ringUniform.y = b.rings[1] * k; r.ring.value.x = it.ringUniform.x; r.ring.value.y = it.ringUniform.y; r.body.value = it.R * it.s; }
      if (b.spin && drift) it.globe.rotation.y = t / 1000 * b.spin; if (it.clock) it.clock.value = drift ? t / 9000 : 0;
      if (it.path) {
        const p = it.path, show = it.group.visible && (it.host ? it.sep < H * 6 && at !== b.id : it.px < 60 || it.s > 1) && (it.host || b.r > 2000 || at === b.id || at === b.zone);
        p.l.visible = show; if (show) { draw(it, b.id); p.l.position.copy(it.host ? it.host.pos : UP).sub(it.host ? O : UP); if (!it.host) p.l.position.copy(O).negate(); p.u.power.value = p.power * (it.host ? smooth(6, 40, it.sep) * .8 : wide) * (b.r < 2000 && !it.host ? .45 : 1); }
      }
      if (it.tailOf) it.tailOf.show(it.L > 0, rel, far / H * tan * 2);
    }
    for (const [h, l] of Object.entries(dots)) {
      const it = items[h], far = cam.position.distanceTo(it.group.position), reach = 900 / far / tan * H / 2; l.points.visible = reach > it.px + 6 && reach > 14; if (!l.points.visible) continue;
      if (l.made === null || Math.abs(l.made - ms) > 1000) { l.made = ms; l.list.forEach((m, i) => { m.pos ||= V(); km(m.at(time), m.pos); m.pos.toArray(l.pos, i * 3); }); l.points.geometry.attributes.position.needsUpdate = true; }
      l.points.position.copy(it.group.position); l.u.sun.value.copy(it.sunDir); l.u.fade.value = smooth(14, 60, reach);
    }
    craft.forEach((c, i) => { if (c.sat) { const e = items.earth, seen = satsOn && satsFit(ms) && e.px > 12, p = seen && c.at(ms); c.on = !!p; if (p) c.pos.set(p.x, p.y, p.z).applyMatrix4(skyTurn).multiplyScalar(KM).add(e.pos); }
      c.show = satsOn && c.on && c.where.includes(at) && !flight; const o = c.near ? c.pos.distanceTo(items[c.near].pos) : c.pos.length(); rel.copy(c.pos).sub(O); c.far2 = cam.position.distanceTo(rel); if (c.show && o / c.far2 / tan * H / 2 < 16) c.show = false; (c.show ? rel : tmp.set(0, 0, 0).copy(cam.position).addScaledVector(d, dist)).toArray(craftDots.a, i * 3);
      if (c.trail) { const p = c.trail; p.l.visible = c.show && picked === c; if (p.l.visible) { if (p.t0 === null) { p.t0 = c.from; p.days = c.to - c.from; trace(p, 480, (f, v) => km(c.at(Math.min(c.to, c.from + p.days * f ** 1.7)) || [0, 0, 0], v)); const k = p.l.geometry.attributes.k; for (let j = 0; j <= 480; j++) k.array[j] = (j / 480) ** 1.7; } p.u.now.value = (time.tt - p.t0) / p.days; p.l.position.copy(O).negate(); p.u.power.value = p.power * wide; } } });
    craftDots.b.needsUpdate = true; craftDots.p.visible = satsOn;
    spotDot.visible = false; lap.l.visible = false;
    if (picked) { const w = where(picked); if (w) { spotDot.position.copy(w).sub(O); spotDot.visible = true; if (picked.sat) { lap.l.visible = true; lap.l.position.copy(items.earth.group.position); } } }
    renderer.render(scene, cam);
  }
  // A thing you can tap: a body, a small moon, a named asteroid, a comet, a spacecraft or a satellite
  function where(x) {
    if (x.rover) return x.pos.set(x.up[0], x.up[1], x.up[2]).applyQuaternion(items.mars.group.quaternion).multiplyScalar(items.mars.R).add(items.mars.pos);
    const k = x.key; if (k[0] === 'm') { const h = x.host, l = dots[h]; return l.points.visible && x.pos ? V().copy(x.pos).add(items[h].pos) : null; }
    return x.show ? x.pos : null;
  }
  for (const [h, l] of Object.entries(dots)) for (const m of l.list) m.host = h;
  const P = V();
  const screen = (w, r = 1) => { P.copy(w).sub(O).project(cam); if (P.z > 1 || P.z < -1) return null; return { x: (P.x + 1) / 2 * W, y: (1 - P.y) / 2 * H, r }; };
  const hidden = w => { const b = items[at]; if (!b || at === 'sun' || b.half) return false; const eye = cam.position.clone().add(O), c = b.pos.clone().sub(eye), e = V().copy(w).sub(eye), n = c.length(); return e.length() > n && e.angleTo(c) < Math.asin(Math.min(1, b.R / n)); };
  function spot(id) { const it = items[id]; if (it.half) return it.shown > .5 ? screen(it.pos, it.px * .8) : null; if (!it.group.visible || (id !== at && !flight && hidden(it.pos))) return null; return screen(it.pos, Math.max(it.px, 1)); }   // where a body sits on the page, in CSS pixels
  function extras() {                                            // everything else that can carry a name right now
    const out = [];
    for (const [h, l] of Object.entries(dots)) if (l.points.visible) for (const m of l.list) if (m.pos) { const s = m.pos.length() / cam.position.distanceTo(items[h].group.position) / tan * H / 2; if (s > items[h].px * 1.15 + 6 && s < H * 3) out.push(m); }
    if (at === 'mars' && !flight) out.push(...rovers);
    if (satsOn) out.push(...craft.filter(c => c.show)); out.push(...deep.marks.filter(m => m.show)); return out;
  }
  // The two rovers, at the middle of their drives. Longitude runs east, and the map's x axis points at longitude 0.
  const rovers = Object.entries(ROVERS).map(([id, r]) => { const a = r.lat * RAD, o = r.lon * RAD; return { key: 'r:' + id, rover: id, name: id[0].toUpperCase() + id.slice(1), tag: true, pos: V(), up: [Math.cos(a) * Math.cos(o), Math.sin(a), -Math.cos(a) * Math.sin(o)] }; });
  place3(true);
  return {
    items, renderer, render, go, under, closer, spot, extras, screen, where, hidden, dots, craft, ready: () => Promise.all(pending),
    get at() { return at; }, get flying() { return !!flight; }, get ratio() { return ratio; }, get belt() { return belt; }, get starry() { return !!stars; }, get time() { return time; }, get ms() { return ms; }, get dist() { return view.dist * view.zoom; }, get focus() { return view.focus; },
    setTime(t, all = false) { const jump = Math.abs(t - ms) > 864e5 * 3; ms = t; time = Astronomy.MakeTime(new Date(t)); place3(all || jump); },
    get satsOn() { return satsOn; }, setSats(on) { satsOn = on; if (!on && /^[es]/.test(picked?.key || '')) picked = null; onChange(); },
    pick(x) { picked = x; if (x?.sat) { const a = new Float32Array(129 * 3), k = new Float32Array(129).map((_, i) => i / 128); for (let i = 0; i <= 128; i++) { const p = x.at(ms + x.lap * i / 128); if (p) tmp.set(p.x, p.y, p.z).applyMatrix4(skyTurn).multiplyScalar(KM).toArray(a, i * 3); } lap.set(a, k); lap.u.now.value = 0; } onChange(); }, get picked() { return picked; },
    size(w, h, pd, r) { W = w; H = h; pad = pd; ratio = r; renderer.setPixelRatio(r); renderer.setSize(w, h, false); cam.aspect = w / h; cam.setViewOffset(w, h, -pad.left / 2, (pad.bottom - 56) / 2, w, h); sizes(); if (!flight) { const g = seat(goal(at)); view.look = null; Object.assign(view, g); } },
    turn(dx, dy) { view.yaw -= dx * .006; view.pitch += dy * .006; if (items[at]?.half) { view.yaw = Math.max(-.6, Math.min(.6, view.yaw)); view.pitch = Math.max(-.5, Math.min(.5, view.pitch)); } }, zoom(k) { if (view.far) { view.zoom = Math.max(.3, Math.min(3, view.zoom * k)); return; } view.zoom = Math.max(zone(at) || at === 'map' ? .06 : .4, Math.min(zone(at) || at === 'map' ? 5 : 60, view.zoom * k)); },
    calls: () => renderer.info.render,
  };
}
