// The last two zones: nebulae and galaxies, on the same true scale as the planets. Each is one of the approved photos, hung in the
// direction where it really is (J2000 right ascension and declination, as published) and at its estimated distance in light-years.
import * as T from './lib/three.js';
export const DEEP_ZONES = [
  { id: 'galaxy', deep: 1, name: 'Milky Way', tint: '#d5c6ef', line: 'Distances are now in light-years. One is about 63,000 times as far as the Sun is from Earth. The glow marks our galaxy.' },
  { id: 'deep', deep: 1, name: 'Deep universe', tint: '#c3d0f4', line: 'Our whole galaxy is now one small glow. These are other galaxies, millions of light-years away and more.' },
];
// wide: how many light-years the photo spans from left to right, about
export const DEEP = [
  { zone: 'galaxy', id: 'orion', name: 'Orion Nebula', short: 'Orion', ra: [5, 35, 9.73], dec: [-5, 24, 50.32], ly: 1400, wide: 12, ratio: 1, tint: '#f3bfa0', line: 'The nearest large place where new stars are forming.' },
  { zone: 'galaxy', id: 'carina', name: 'Carina Nebula', short: 'Carina', ra: [10, 44, 5.06], dec: [-59, 29, 42.82], ly: 7500, wide: 10.5, ratio: 1, tint: '#b9d2d6', line: 'Young, hot stars are carving this cloud into peaks.' },
  { zone: 'galaxy', id: 'eagle', name: 'Eagle Nebula', short: 'Eagle', ra: [18, 18, 55.18], dec: [-13, 51, 6.26], ly: 6500, wide: 8, ratio: .58, tint: '#e9b98f', line: 'Home of the Pillars of Creation, where stars are still being born.' },
  { zone: 'galaxy', id: 'crab', name: 'Crab Nebula', short: 'Crab', ra: [5, 34, 32.56], dec: [22, 0, 58.8], ly: 6500, wide: 11, ratio: 1, tint: '#bfd9c6', line: 'What is left of a star that people saw explode in 1054.' },
  { zone: 'galaxy', id: 'centre', name: 'Milky Way centre', short: 'Centre', ra: [17, 45, 40], dec: [-29, 0, 28], ly: 26000, wide: 890, ratio: 1.39, tint: '#f7b27e', line: 'A black hole about four million times as heavy as the Sun sits here, behind thick dust.' },
  { zone: 'deep', id: 'andromeda', name: 'Andromeda Galaxy', short: 'Andromeda', ra: [0, 42, 44.3], dec: [41, 16, 9], ly: 2.5e6, wide: 1.3e5, ratio: 1, tint: '#b4cdf5', line: 'The nearest large galaxy to ours. The light in these photos left it 2.5 million years ago.' },
  { zone: 'deep', id: 'm83', name: 'M83', ra: [13, 37, .37], dec: [-29, 51, 47.48], ly: 1.5e7, wide: 5e4, ratio: 1, tint: '#e6c3d2', line: 'A spiral galaxy that we see almost face on.' },
  { zone: 'deep', id: 'field', name: "Webb's First Deep Field", short: 'Deep field', ra: [7, 23, 19.5], dec: [-73, 27, 15.6], ly: 4.24e9, wide: 3e6, ratio: .98, tint: '#dccfae', line: "Thousands of galaxies in a patch of sky that a grain of sand would cover at arm's length." },
];
const RAD = Math.PI / 180, sexa = a => (a[0] < 0 ? -1 : 1) * (Math.abs(a[0]) + a[1] / 60 + a[2] / 3600);
export const LY_KM = 9.4607304725808e12;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export function deepSky(scene, load, eqDir, KM) {
  const LY = LY_KM * KM, V = () => new T.Vector3(), dirOf = b => { const a = sexa(b.ra) * 15 * RAD, d = sexa(b.dec) * RAD; return eqDir(Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)).normalize(); };
  const items = {}, plane = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); plane.setIndex(new T.BufferAttribute(new Uint16Array([0, 1, 2, 0, 2, 3]), 1));
  for (const b of DEEP) {
    const dir = dirOf(b), it = items[b.id] = { ...b, dir, pos: dir.clone().multiplyScalar(b.ly * LY), half: [b.wide * LY / 2, b.wide * LY / 2 / b.ratio], px: 1, shown: 0 }; it.R = Math.max(...it.half);
    const u = it.u = { map: { value: null }, fade: { value: 0 } };
    const m = it.mesh = new T.Mesh(plane, new T.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false,
      vertexShader: 'varying vec2 q; void main(){ q=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 q; uniform sampler2D map; uniform float fade; void main(){ vec2 a=abs(q); float d=pow(pow(a.x,2.6)+pow(a.y,2.6),1./2.6); float k=1.-smoothstep(.5,1.,d); if(k<=0.) discard; gl_FragColor=vec4(texture2D(map,q*.5+.5).rgb,k*fade);
 #include <colorspace_fragment>
}` })); m.frustumCulled = false; m.visible = false; m.renderOrder = 2; scene.add(m);
  }
  let awake = false; const wake = () => { if (awake) return; awake = true; for (const b of DEEP) items[b.id].u.map.value = load('deep/' + b.id); };
  // Our galaxy: a soft glow with the right place, tilt and width. Its look is drawn by eye.
  const north = eqDir(Math.cos(27.12825 * RAD) * Math.cos(192.85948 * RAD), Math.cos(27.12825 * RAD) * Math.sin(192.85948 * RAD), Math.sin(27.12825 * RAD)).normalize(), centre = items.centre.dir.clone().addScaledVector(north, -items.centre.dir.dot(north)).normalize(), right = V().crossVectors(centre, north).normalize();
  const disc = new T.Mesh(plane, new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { fade: { value: 0 } }, vertexShader: 'varying vec2 q; void main(){ q=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec2 q; uniform float fade; void main(){ float r=length(q); if(r>1.) discard; float k=(.34*exp(-r*2.6)+.5*exp(-r*r*46.))*smoothstep(1.,.55,r); vec3 c=mix(vec3(.62,.68,1.),vec3(1.,.8,.58),exp(-r*4.)); gl_FragColor=vec4(c*k*fade,1.); }' }));
  disc.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(right, centre, north)); disc.frustumCulled = false; disc.renderOrder = -4; scene.add(disc);
  // Faint threads from home to each place, so its position in depth can be read
  const threads = Object.fromEntries(DEEP_ZONES.map(z => { const l = DEEP.filter(b => b.zone === z.id), a = new Float32Array(l.length * 6); l.forEach((b, i) => items[b.id].pos.toArray(a, i * 6 + 3)); const t = new T.Line(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(a, 3)), new T.LineBasicMaterial({ color: '#b9b0e0', transparent: true, opacity: 0, depthTest: false, depthWrite: false, blending: T.AdditiveBlending })); t.frustumCulled = false; t.renderOrder = -1; scene.add(t); return [z.id, t]; }));
  const marks = [{ key: 'g1', name: 'You are here', tag: 1, go: 'map', on: 'galaxy', pos: V() }, { key: 'g2', name: 'Milky Way', tag: 1, go: 'galaxy', on: 'deep', pos: items.centre.pos.clone() }], rel = V();
  return {
    items, LY, north, centre, right, marks, wake,
    // How much of the solar system's surroundings to show, and the sky as seen from here
    draw(cam, O, dist, at, flying, H, tan) {
      const d = dist / LY, inGalaxy = smooth(2500, 9000, d) * (1 - smooth(1.5e5, 9e5, d)), beyond = smooth(6e5, 4e6, d);
      for (const b of DEEP) {
        const it = items[b.id], m = it.mesh; rel.copy(it.pos).sub(O); const far = cam.position.distanceTo(rel), k = far * tan * 2 / H, want = b.zone === 'deep' ? 27 : 19, big = it.half[1] / k, wideBig = it.half[0] / k, real = Math.max(big, wideBig);
        let see = Math.max(b.zone === 'galaxy' ? inGalaxy : beyond, smooth(want * .5, want * 1.5, real) * smooth(1, 6, d)); if (b.zone === 'deep' && d < 1e5) see = 0;
        if (at === b.id) see = Math.max(see, b.zone === 'deep' ? smooth(1e4, 1e5, d) : 1 - smooth(1.5e5, 9e5, d), flying ? 0 : 1); if (!it.u.map.value) see = 0;
        it.shown = flying ? it.shown + (see - it.shown) * .14 : see;                                         // on the way, pictures fade in and out
        m.visible = it.shown > .01; it.px = Math.max(want, real); if (!m.visible) continue;
        const s = Math.max(1, want / real); m.position.copy(rel); m.quaternion.copy(cam.quaternion); m.scale.set(it.half[0] * s, it.half[1] * s, 1); it.u.fade.value = it.shown;
      }
      rel.copy(items.centre.pos).sub(O); const R = 52000 * LY, px = R / cam.position.distanceTo(rel) / tan * H / 2, s = Math.max(1, 34 / px); disc.position.copy(rel); disc.scale.set(R * s, R * s, 1); disc.material.uniforms.fade.value = smooth(1500, 15000, d) * (1 + 1.3 * smooth(1.5e5, 2e6, d)); disc.visible = disc.material.uniforms.fade.value > .01;
      for (const [z, t] of Object.entries(threads)) { t.material.opacity = (z === 'galaxy' ? inGalaxy : beyond) * .16; t.visible = t.material.opacity > .01; t.position.copy(O).negate(); }
      for (const m of marks) m.show = !flying && at === m.on;
      return { sun: 1 - smooth(6e4, 4e5, d), sky: 1 - smooth(.1, .6, d / (O.length() / LY + 3)), belt: 1 - smooth(300, 3000, d * 63241) };
    },
    goal(id, W, H, pad, tan) {
      const w = W - pad.left, h = H - pad.bottom - 56, back = (R, px) => R * H / 2 / tan / px;
      if (id === 'galaxy') { const e = 48 * RAD; return { up: north.clone(), focus: centre.clone().multiplyScalar(7400 * LY).addScaledVector(right, 1500 * LY), dir: centre.clone().multiplyScalar(-Math.cos(e)).addScaledVector(north, Math.sin(e)).normalize(), dist: Math.max(back(17500 * Math.sin(e) * LY, h * .35), back(9000 * LY, w * .4)) }; }
      if (id === 'deep') {                                       // look past our neighbours, towards the deep field
        const f = items.field.dir, m = items.m83.pos, up = m.clone().addScaledVector(f, -m.dot(f)).normalize(), side = V().crossVectors(f, up).normalize(), v = f.clone().addScaledVector(side, -Math.tan(Math.min(5, 4.2 * w / 390) * RAD)).addScaledVector(up, -Math.tan(1.5 * RAD)).normalize();
        return { up, focus: m.clone().multiplyScalar(.36), dir: v.negate(), dist: back(m.length() * .56, h * .36) };
      }
      const it = items[id], up = eqDir(0, 0, 1); return { up, focus: it.pos.clone(), dir: it.dir.clone().negate(), dist: Math.max(back(it.half[0], w * .56), back(it.half[1], h * .54)) };
    },
  };
}
