// Where everything is on a given date. Answers are kilometres in the plane of Earth's path (ecliptic, J2000):
// planets, asteroids and comets from the Sun, moons from their planet.
import { SMALL, MOONS } from './data/orbits.js';

export const AU_KM = 149597870.7;
const RAD = Math.PI / 180, K = .01720209895, OBL = 23.4392911 * RAD, CE = Math.cos(OBL), SE = Math.sin(OBL);
const PLANETS = { mercury: 'Mercury', venus: 'Venus', earth: 'Earth', mars: 'Mars', jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune', pluto: 'Pluto' };
const GALILEAN = new Set(['io', 'europa', 'ganymede', 'callisto']);
const ecl = v => [v.x * AU_KM, (CE * v.y + SE * v.z) * AU_KM, (CE * v.z - SE * v.y) * AU_KM];

function kepler(M, e) {
  if (e >= 1) { let H = Math.asinh(M / e); for (let i = 0; i < 40; i++) { const d = (e * Math.sinh(H) - H - M) / (e * Math.cosh(H) - 1); H -= d; if (Math.abs(d) < 1e-11) break; } return H; }
  M -= Math.round(M / (2 * Math.PI)) * 2 * Math.PI; let E = e < .8 ? M : Math.PI * Math.sign(M || 1);
  for (let i = 0; i < 60; i++) { const d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); E -= d; if (Math.abs(d) < 1e-11) break; } return E;
}
// Angles in radians, a in any unit; the answer is in the same unit.
export function place(a, e, i, node, peri, M) {
  const E = kepler(M, e), x = e < 1 ? a * (Math.cos(E) - e) : a * (Math.cosh(E) - e), y = e < 1 ? a * Math.sqrt(1 - e * e) * Math.sin(E) : -a * Math.sqrt(e * e - 1) * Math.sinh(E);
  const cw = Math.cos(peri), sw = Math.sin(peri), co = Math.cos(node), so = Math.sin(node), ci = Math.cos(i), X = x * cw - y * sw, Y = x * sw + y * cw;
  return [X * co - Y * ci * so, X * so + Y * ci * co, Y * Math.sin(i)];
}
const row = (r, t, k = K) => { const a = r[2] / (1 - r[1]); return place(a, r[1], r[3] * RAD, r[4] * RAD, r[5] * RAD, k / Math.abs(a) ** 1.5 * (t - r[6])); };
// Each row holds the orbit on one day. Between two rows, the two answers are blended.
export function follow(table, t, k = K) {
  let lo = 0, hi = table.length - 1;
  if (t <= table[0][0]) return row(table[0], t, k); if (t >= table[hi][0]) return row(table[hi], t, k);
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (table[m][0] > t) hi = m; else lo = m; }
  const f = (t - table[lo][0]) / (table[hi][0] - table[lo][0]), p = row(table[lo], t, k), q = row(table[hi], t, k);
  return p.map((x, i) => x * (1 - f) + q[i] * f);
}
function fitted(p, t) {
  const [a, e, w0, dw, i, o0, dn, L0, n, n2, px, py, s, ls, lc, lr] = p, pz = s * Math.sqrt(1 - px * px - py * py), h = Math.hypot(px, py), X = [-py / h, px / h, 0], Y = [-pz * X[1], pz * X[0], px * X[1] - py * X[0]];
  const w = w0 + dw * t, o = o0 + dn * t, L = L0 + n * t + n2 * 1e-10 * t * t + (lr ? ls * Math.sin(lr * t) + lc * Math.cos(lr * t) : 0), q = place(a, e, i, o, w - o, L - w);
  return [q[0] * X[0] + q[1] * Y[0] + q[2] * px, q[0] * X[1] + q[1] * Y[1] + q[2] * py, q[1] * Y[2] + q[2] * pz];
}
export const FITTED = MOONS;

export function ephemeris(Astronomy) {
  return {
    // time is an Astronomy time; its tt counts days from 2000-01-01 12:00
    at(id, time) {
      if (PLANETS[id]) return ecl(Astronomy.HelioVector(PLANETS[id], time));
      if (id === 'moon') return ecl(Astronomy.GeoMoon(time));
      if (GALILEAN.has(id)) return ecl(Astronomy.JupiterMoons(time)[id]);
      if (MOONS[id]) return fitted(MOONS[id].p, time.tt);
      if (SMALL[id]) return follow(SMALL[id], time.tt).map(x => x * AU_KM);
      return [0, 0, 0];
    },
    period(id) { return PLANETS[id] ? Astronomy.PlanetOrbitalPeriod(PLANETS[id]) : id === 'moon' ? 27.32 : MOONS[id] ? 2 * Math.PI / MOONS[id].p[8] : { io: 1.769, europa: 3.551, ganymede: 7.155, callisto: 16.689 }[id]; },
  };
}
