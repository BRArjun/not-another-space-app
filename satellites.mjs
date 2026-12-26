// Once a day: six small requests to CelesTrak, one for each satellite on the map. It stops at the first answer that isn't a 200,
// as CelesTrak's usage policy asks, and keeps the list it already has.
import { readFile, writeFile } from 'node:fs/promises';
export const IDS = { iss: 25544, hubble: 20580, chandra: 25867, landsat9: 49260, goes19: 60133, sdo: 36395 };
export function parse(csv, id) {
  const [h, r] = csv.trim().split(/\r?\n/).map(l => l.split(',')); if (!r || h.length !== r.length) return null;
  const o = Object.fromEntries(h.map((k, i) => [k.trim(), r[i].trim()])); if (+o.NORAD_CAT_ID !== id || !o.EPOCH || !(+o.MEAN_MOTION > 0)) return null;
  for (const k in o) if (!['OBJECT_NAME', 'OBJECT_ID', 'EPOCH', 'CLASSIFICATION_TYPE'].includes(k)) o[k] = +o[k]; return o;
}
export async function collect(get = fetch) {
  const gp = {};
  for (const [name, id] of Object.entries(IDS)) {
    const r = await get(`https://celestrak.org/NORAD/elements/gp.php?CATNR=${id}&FORMAT=csv`); if (r.status !== 200) throw Error(`CelesTrak answered ${r.status}`);
    const g = parse(await r.text(), id); if (!g) throw Error(`No usable orbit for ${name}`); gp[name] = g;
  }
  return { made: new Date().toISOString(), source: 'CelesTrak', gp };
}
if (process.argv[2]) {
  const file = process.argv[2], old = await readFile(file, 'utf8').then(JSON.parse).catch(() => null);
  if (old && Date.now() - Date.parse(old.made) < 20 * 36e5) console.log('The list is less than a day old');
  else { const list = await collect(); await writeFile(file, JSON.stringify(list) + '\n'); console.log('Updated', list.made); }
}
