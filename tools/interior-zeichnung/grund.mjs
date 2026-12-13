// Möbel senkrecht von oben, passend zur Draufsicht des Fahrzeugs (Bug rechts, Fahrerseite oben).
import { start } from './lib.mjs';
import fs from 'fs';
const R = await start();
const OUT = '/tmp/three/out/';
const X0 = 1290, X1 = 5640, Y = 900, WZ = 1200, SS = 2;
const box = [-X1, -X0, -Y, Y], w = WZ * SS, h = Math.round(w * (2 * Y) / (X1 - X0));
const j = { w, h, box, d: [0, 0, 1], up: [0, -1, 0] };
for (const key of ['technik', 'nasszelle', 'sitzbank', 'technik_bfs', 'haenge']) {
  await R.zeichne({ ...j, lw: 2.2 * SS, stuecke: [{ key }] }, OUT + `g-${key}.png`);
  await R.zeichne({ ...j, stuecke: [{ key, modus: 'maske', kat: 'front' }] }, OUT + `gf-${key}.png`);
  await R.zeichne({ ...j, stuecke: [{ key, modus: 'maske', kat: 'korpus' }] }, OUT + `gk-${key}.png`);
  console.log('ok', key);
}
fs.writeFileSync(OUT + 'grund.json', JSON.stringify({ x0: X0, x1: X1, y: Y, w: WZ, h: h / SS }));
await R.b.close();
