// A few well-known satellites round Earth. SGP4 is the standard way to turn CelesTrak's public list into positions.
import { sgp4, json2satrec } from './lib/sgp4.js';
import { SATS, MADE } from './data/sats.js';

const DAY = 864e5; export let made = Date.parse(MADE);
export const satsFit = ms => Math.abs(ms - made) < 14 * DAY;      // their paths keep changing, so old lists go wrong
export const SATELLITES = SATS.map(s => {
  let rec, t0; const set = gp => { rec = json2satrec(gp); t0 = Date.parse(gp.EPOCH + 'Z'); }; set(s.gp);
  return { set, key: 'e:' + s.id, id: s.id, name: s.name, tag: !!s.tag, year: s.year, line: s.line, lap: 864e5 / s.gp.MEAN_MOTION,
    // km from Earth's centre, along the sky directions of the date
    at(ms) { const q = sgp4(rec, (ms - t0) / 6e4); return q && Number.isFinite(q.position?.x) ? q.position : null; } };
});
// The public site keeps a fresher list beside the page. Anything odd in it is ignored.
export function refresh(list) {
  const t = Date.parse(list?.made); if (!(t > made)) return false;
  for (const s of SATELLITES) { const g = list.gp?.[s.id]; if (g && Date.parse(g.EPOCH + 'Z') > 0 && g.MEAN_MOTION > 0) s.set(g); }
  made = t; return true;
}
