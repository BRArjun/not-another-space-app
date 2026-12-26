// Six well-known spacecraft away from Earth. Each one shows only where it matters.
const WHERE = { voyager1: ['map', 'kuiper'], voyager2: ['map', 'kuiper'], newhorizons: ['map', 'kuiper'], parker: ['inner'], juno: ['jupiter'], jwst: ['earth'] };
import { follow } from './positions.js';
import { CRAFT } from './data/craft.js';

const KJ = Math.sqrt(126686531.9 * 86400 ** 2 / 149597870.7 ** 3);   // Jupiter's pull, for Juno
export const CRAFTS = [
  ['voyager1', 'Voyager 1', 1977, 'It flew past Jupiter and Saturn and is now the farthest thing people have ever made.'],
  ['voyager2', 'Voyager 2', 1977, 'The only spacecraft that has visited Uranus and Neptune.'],
  ['newhorizons', 'New Horizons', 2006, 'It took the close photos of Pluto, Charon and Arrokoth.'],
  ['parker', 'Parker Solar Probe', 2018, 'It dives closer to the Sun than anything before it.'],
  ['juno', 'Juno', 2011, 'It circles Jupiter and took many of the photos here.'],
  ['jwst', 'Webb telescope', 2021, 'The space telescope behind the Webb photos. It stays about 1.5 million km from Earth.'],
].map(([id, name, year, line]) => {
  const t = CRAFT[id], jw = id === 'jwst';
  return {
    key: 's:' + id, id, tag: true, where: WHERE[id], name, year, line, near: jw ? 'earth' : id === 'juno' ? 'jupiter' : null, from: t[0][0], to: t[t.length - 1][0], far: /voyager|pioneer|newhor/.test(id),
    // km from the Sun, or from the planet it stays with
    at(tt) {
      if (tt < t[0][0] || tt > t[t.length - 1][0]) return null;
      if (!jw) return follow(t, tt, id === 'juno' ? KJ : undefined).map(x => x * 149597870.7);
      const k = Math.min(t.length - 2, Math.max(0, Math.floor((tt - t[0][0]) / (t[1][0] - t[0][0])))), f = (tt - t[k][0]) / (t[k + 1][0] - t[k][0]); return [1, 2, 3].map(j => t[k][j] * (1 - f) + t[k + 1][j] * f);
    },
  };
});
