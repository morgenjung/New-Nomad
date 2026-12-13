// Küchenblock-Fassungen: Ansicht von vorn links oben (zeigt Front, Kühlschrank-Seite und Arbeitsplatte) und reine Vorderansicht.
import { start, rahmen, ecken } from './lib.mjs';
import fs from 'fs';
const R = await start(); const OUT = '/tmp/three/out/';
const nur = process.argv[2];
const D = [-0.78, -1, 0.5], DV = [0, -1, 0];
const X = [0, 1600], Y = [-37, 550], Z = [0, 941], SS = 2, BX = 1400;
const b = rahmen(D, ecken(X, Y, Z), 16), bv = rahmen(DV, ecken(X, Y, Z), 16);
const j = (box, d, px) => { const s = (px * SS) / (box[1] - box[0]); return { w: px * SS, h: Math.round((box[3] - box[2]) * s), box, d }; };
const J = j(b, D, BX), JV = j(bv, DV, BX);
const keys = [];
for (const k of [0, 1]) for (const m of ['tuer', 'schub']) for (const c of [0, 1]) keys.push(`kv-${k}-${m}-${c}`);
for (const key of nur ? [nur] : keys) {
  await R.zeichne({ ...J, lw: 2.0 * SS, stuecke: [{ key, frei: true }] }, OUT + `${key}.png`);
  await R.zeichne({ ...J, stuecke: [{ key, frei: true, modus: 'maske', kat: 'front' }] }, OUT + `${key}-f.png`);
  await R.zeichne({ ...J, stuecke: [{ key, frei: true, modus: 'maske', kat: 'korpus' }] }, OUT + `${key}-k.png`);
  if (false) {
    await R.zeichne({ ...JV, lw: 2.0 * SS, stuecke: [{ key, frei: true }] }, OUT + `${key}-v.png`);
    await R.zeichne({ ...JV, stuecke: [{ key, frei: true, modus: 'maske', kat: 'front' }] }, OUT + `${key}-vf.png`);
  }
  console.log('ok', key);
}
fs.writeFileSync(OUT + 'kueche-bild.json', JSON.stringify({ w: BX, h: Math.round(J.h / SS), vw: BX, vh: Math.round(JV.h / SS) }));
await R.b.close();
