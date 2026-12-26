// The parts of the sky that aren't stops: stars, the Milky Way, belts, small moons and comet tails.
import * as T from './lib/three.js';
import { FITTED } from './positions.js';

const bin = u => fetch(u).then(r => { if (!r.ok) throw Error(u); return r.arrayBuffer(); });
const attr = (g, n, a, s) => g.setAttribute(n, new T.BufferAttribute(a, s));

// Stars are points at infinity: only the direction of the view moves them. They are drawn before the globes, never over them.
const SKY = 'vec4 sky(vec3 d){ vec4 c=projectionMatrix*vec4(mat3(viewMatrix)*d,1.); return vec4(c.xy,c.w*.999999,c.w); }';
export async function sky(scene, base, toMap) {
  const R = new T.Matrix4().makeBasis(toMap(1, 0, 0), toMap(0, 1, 0), toMap(0, 0, 1)), out = { milky: null, stars: null, px: { value: 2 }, fade: { value: 1 } };
  const a = new Float32Array(await bin(base + 'data/stars.bin')), n = a.length / 5, p = new Float32Array(n * 3), c = new Float32Array(n * 4), v = new T.Vector3();
  const bv = [[-.3, .62, .75, 1], [0, .8, .88, 1], [.4, 1, .97, .92], [.8, 1, .87, .68], [1.4, 1, .72, .46], [2, 1, .56, .34]];
  for (let i = 0; i < n; i++) {
    v.set(a[i * 5], a[i * 5 + 1], a[i * 5 + 2]).applyMatrix4(R).toArray(p, i * 3); const m = a[i * 5 + 3], q = Math.min(1.99, Math.max(-.3, a[i * 5 + 4])); let k = 1; while (bv[k][0] < q) k++;
    const f = (q - bv[k - 1][0]) / (bv[k][0] - bv[k - 1][0]); for (let j = 0; j < 3; j++) c[i * 4 + j] = bv[k - 1][j + 1] * (1 - f) + bv[k][j + 1] * f; c[i * 4 + 3] = m;
  }
  const g = new T.BufferGeometry(); attr(g, 'position', p, 3); attr(g, 'tint', c, 4);
  out.stars = new T.Points(g, new T.ShaderMaterial({ depthWrite: false, depthTest: false, blending: T.AdditiveBlending, uniforms: { px: out.px, fade: out.fade },
    vertexShader: `attribute vec4 tint; uniform float px; varying vec4 c; ${SKY} void main(){ gl_Position=sky(position); float k=6.2-tint.w; gl_PointSize=px*(.9+.1*k+.022*k*k); c=vec4(tint.rgb,clamp(.12+.15*k,0.,.9)); }`,
    fragmentShader: 'varying vec4 c; uniform float fade; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c.rgb,c.a*fade*smoothstep(1.,.25,d)); }' }));
  out.stars.frustumCulled = false; out.stars.renderOrder = -9; scene.add(out.stars);
  return out;
}
export function milkyWay(scene, tex, toMap) {
  const m = new T.Mesh(new T.SphereGeometry(1, 48, 32), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, depthTest: false, uniforms: { fade: { value: 1 }, map: { value: tex }, x: { value: toMap(1, 0, 0) }, y: { value: toMap(0, 1, 0) }, z: { value: toMap(0, 0, 1) } },
    vertexShader: `varying vec3 d; ${SKY} void main(){ d=position; gl_Position=sky(position); }`,
    // NASA's map has right ascension 0 in the middle and grows to the left. explicit derivatives hide the seam.
    fragmentShader: `varying vec3 d; uniform sampler2D map; uniform float fade; uniform vec3 x,y,z; void main(){ vec3 n=normalize(d); float a=atan(dot(n,y),dot(n,x))/6.2831853; vec2 uv=vec2(fract(.5-a),.5+asin(clamp(dot(n,z),-1.,1.))/3.14159265); vec3 c=textureLod(map,uv,0.).rgb; gl_FragColor=vec4(mix(vec3(dot(c,vec3(.33))),c,.6)*vec3(.17,.16,.19)*fade+vec3(.012,.008,.018),1.); }` }));
  m.frustumCulled = false; m.renderOrder = -10; scene.add(m); return m;
}

// The largest asteroids and icy worlds, faint, as background. The graphics chip works out where each one is on the date.
export async function belts(scene, base, AU) {
  const a = new Float32Array(await bin(base + 'data/belt.bin')), n = a.length / 8, el = new Float32Array(n * 4), P = new Float32Array(n * 3), Q = new Float32Array(n * 3), k = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const [A, e, inc, node, w, M, H, c] = a.subarray(i * 8, i * 8 + 8), cw = Math.cos(w), sw = Math.sin(w), co = Math.cos(node), so = Math.sin(node), ci = Math.cos(inc), si = Math.sin(inc), b = Math.sqrt(1 - e * e);
    el.set([e, M, .01720209895 / A ** 1.5, 0], i * 4);
    P.set([A * (cw * co - sw * ci * so), A * sw * si, -A * (cw * so + sw * ci * co)], i * 3); Q.set([A * b * (-sw * co - cw * ci * so), A * b * cw * si, -A * b * (-sw * so + cw * ci * co)], i * 3);
    k.set([c, c === 3 ? Math.max(0, 7.6 - H) / 4 : Math.max(0, (c === 2 ? 18 : 12.6) - H) / 5], i * 2);
  }
  const g = new T.BufferGeometry(); attr(g, 'position', P, 3); attr(g, 'q', Q, 3); attr(g, 'el', el, 4); attr(g, 'kind', k, 2);
  const u = { days: { value: 0 }, origin: { value: new T.Vector3() }, px: { value: 1 }, fade: { value: 1 }, core: { value: 1 }, scale: { value: AU } };
  const m = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: u,
    vertexShader: `attribute vec3 q; attribute vec4 el; attribute vec2 kind; uniform float days,px,fade,scale,core; uniform vec3 origin; varying vec4 c;
void main(){ float M=mod(el.y+el.z*days+3.14159265,6.2831853)-3.14159265, e=el.x, E=M+e*sin(M)*(1.+e*cos(M)); if(e>.75) E=M>0.?max(E,.6):min(E,-.6);
 for(int i=0;i<6;i++) E-=(E-e*sin(E)-M)/(1.-e*cos(E));
 vec3 w=(position*(cos(E)-e)+q*sin(E))*scale-origin; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_PointSize=px;
 vec3 t=kind.x<.5?vec3(.86,.74,.62):kind.x<1.5?vec3(.62,.78,.7):kind.x<2.5?vec3(1.,.66,.45):vec3(.6,.76,1.); c=vec4(t,fade*(.7+.3*min(kind.y,1.))*(kind.x<2.5?core:1.)); }`,
    fragmentShader: 'varying vec4 c; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c.rgb,c.a*smoothstep(1.,.5,d)); }' }));
  m.frustumCulled = false; m.renderOrder = -3; scene.add(m);
  return { mesh: m, u, count: n };
}

// The larger moons that have no stop of their own. Each dot is a tiny lit ball that never gets smaller than you can see.
export function moonDots(scene, hosts, skip, eph, KM) {
  const out = {};
  for (const h of hosts) {
    const list = [];
    for (const [id, f] of Object.entries(FITTED)) if (f.of === h && !skip.has(id)) list.push({ key: 'm:' + id, name: f.name, r: f.r || 5, days: f.P,  at: time => eph.at(id, time) });
    if (h === 'jupiter') list.push({ key: 'm:callisto', name: 'Callisto', r: 2410.3, days: 16.689, at: time => eph.at('callisto', time) });
    if (!list.length) continue;
    const n = list.length, pos = new Float32Array(n * 3), rad = new Float32Array(list.map(m => m.r * KM)), g = new T.BufferGeometry(); attr(g, 'position', pos, 3); attr(g, 'rad', rad, 1); g.attributes.position.setUsage(T.DynamicDrawUsage);
    const u = { px: { value: 2 }, h: { value: 800 }, sun: { value: new T.Vector3(1, 0, 0) }, fade: { value: 1 } };
    const p = new T.Points(g, new T.ShaderMaterial({ transparent: true, uniforms: u,
      vertexShader: 'attribute float rad; uniform float px,h; varying float s; varying float a; void main(){ vec4 v=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; float d=rad*2.*projectionMatrix[1][1]*h*.5/max(1e-6,gl_Position.w); s=max(px*(rad>.005?1.6:1.),d); a=rad>.005?1.:.8; gl_PointSize=s; }',
      fragmentShader: 'uniform vec3 sun; uniform float px,fade; varying float s; varying float a; void main(){ vec2 q=(gl_PointCoord-.5)*vec2(2.,-2.); float r=dot(q,q); if(r>1.) discard; vec3 n=vec3(q,sqrt(1.-r)); vec3 l=normalize(mat3(viewMatrix)*sun); float day=mix(1.,smoothstep(-.05,.8,dot(n,l)),smoothstep(px*2.,px*5.,s)); gl_FragColor=vec4(vec3(.93,.9,.84)*(.05+.95*day),a*fade*smoothstep(1.,.7,r)); }' }));
    p.frustumCulled = false; scene.add(p); out[h] = { points: p, u, list, pos, made: null };
  }
  return out;
}

// A comet's tail points away from the Sun and is longest close to it. The blue part is gas, the pale part is dust.
export function tails(scene) {
  const n = 40, v = new Float32Array((n + 1) * 6), ix = []; for (let i = 0; i <= n; i++) { v.set([i / n, -1, 0, i / n, 1, 0], i * 6); if (i < n) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
  const g = new T.BufferGeometry(); attr(g, 'position', v, 3); g.setIndex(new T.BufferAttribute(new Uint16Array(ix), 1));
  const VS = `uniform vec3 head,away,back; uniform float len,wide,bend; varying vec2 q; void main(){ float s=position.x; vec3 p=head+away*len*s+back*len*bend*s*s, t=normalize(away+back*bend*2.*s), side=normalize(cross(t,cameraPosition-p)); p+=side*position.y*len*wide*(.035+.965*pow(s,.8)); q=vec2(s,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
  const FS = 'uniform vec3 color; uniform float power; varying vec2 q; void main(){ float a=power*pow(1.-q.x,1.7)*exp(-q.y*q.y*4.5)*smoothstep(0.,.02,q.x)*(1.-smoothstep(.75,1.,abs(q.y))); gl_FragColor=vec4(color,a); }';
  const comaTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), f = x.createRadialGradient(32, 32, 0, 32, 32, 32); f.addColorStop(0, '#fff'); f.addColorStop(.12, 'rgba(225,255,240,.75)'); f.addColorStop(.4, 'rgba(150,235,205,.18)'); f.addColorStop(1, 'rgba(120,220,200,0)'); x.fillStyle = f; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
  const make = () => {
    const part = (color, wide) => { const u = { head: { value: new T.Vector3() }, away: { value: new T.Vector3() }, back: { value: new T.Vector3() }, len: { value: 1 }, wide: { value: wide }, bend: { value: 0 }, power: { value: 1 }, color: { value: new T.Color(color).convertLinearToSRGB() } }; const m = new T.Mesh(g, new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: u, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending })); m.frustumCulled = false; scene.add(m); return { m, u }; };
    const gas = part('#7fb4ff', .05), dust = part('#ffe9c4', .17), coma = new T.Sprite(new T.SpriteMaterial({ map: comaTex, blending: T.AdditiveBlending, transparent: true, depthWrite: false })); scene.add(coma);
    const t = { pos: new T.Vector3(), away: new T.Vector3(), back: new T.Vector3(), len: 0, power: 0, coma,
      show(on, rel, px) { gas.m.visible = dust.m.visible = coma.visible = on; if (!on) return; for (const [p, k, b] of [[gas, 1, .02], [dust, .8, .32]]) { p.u.head.value.copy(rel); p.u.away.value.copy(t.away); p.u.back.value.copy(t.back); p.u.len.value = t.len * k; p.u.bend.value = b; p.u.power.value = t.power * (p === gas ? .7 : .8); } coma.position.copy(rel); coma.scale.setScalar(Math.max(t.len * .1, px * 9)); coma.material.opacity = Math.min(1, t.power); } };
    t.show(false); return t;
  };
  return { make };
}
