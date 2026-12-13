import { start, rahmen, ecken, kamera } from './lib.mjs';
import fs from 'fs';
const moebel = JSON.parse(fs.readFileSync('/tmp/three/www/moebel.json', 'utf8'));
const R = await start(); const OUT = '/tmp/three/out/';
const key = process.argv[2] || 'technik'; const F = JSON.parse(process.argv[3] || '[0.3,1.2,0.9]'); const DE = JSON.parse(process.argv[4] || '[0.9,-1,0.62]');
const KLEIN = process.argv[5] === 'klein'; const BX = KLEIN ? 800 : 1500, E = KLEIN ? '-s' : '';
const SS = 2; const st = moebel[key], hu = st.huelle;
const mitte = [(hu[0] + hu[1]) / 2, (hu[2] + hu[3]) / 2, (hu[4] + hu[5]) / 2];
// Hülle der auseinandergezogenen Teile
const pts = []; const anker = [];
for (const q of st.parts) { const b = q.box; const c = [(b[0] + b[1]) / 2, (b[2] + b[3]) / 2, (b[4] + b[5]) / 2]; const o = c.map((v, i) => (v - mitte[i]) * F[i]);
  for (const p of ecken([b[0], b[1]], [b[2], b[3]], [b[4], b[5]])) pts.push(p.map((v, i) => v + o[i]));
  anker.push({ name: q.name, typ: q.typ, kat: q.kat, p: c.map((v, i) => v + o[i]), box: b }); }
const box = rahmen(DE, pts, 20);
const s = (BX * SS) / (box[1] - box[0]); const w = BX * SS, h = Math.round((box[3] - box[2]) * s);
const j = { w, h, box, d: DE };
await R.zeichne({ ...j, lw: (KLEIN ? 1.9 : 2.0) * SS, stuecke: [{ key, frei: true, explo: F }] }, OUT + `x-${key}${E}.png`);
if (KLEIN) { await R.b.close(); process.exit(0); }
await R.zeichne({ ...j, stuecke: [{ key, frei: true, explo: F, modus: 'maske', kat: 'front' }] }, OUT + `xf-${key}.png`);
await R.zeichne({ ...j, stuecke: [{ key, frei: true, explo: F, modus: 'maske', kat: 'korpus' }] }, OUT + `xk-${key}.png`);
const pr = kamera(DE);
const teile = anker.map((a) => { const [u, v] = pr(a.p); return { name: a.name, typ: a.typ, kat: a.kat, x: +(100 * (u - box[0]) / (box[1] - box[0])).toFixed(2), y: +(100 * (v - box[2]) / (box[3] - box[2])).toFixed(2),
  mass: [a.box[1] - a.box[0], a.box[3] - a.box[2], a.box[5] - a.box[4]].map((v) => Math.round(v)).sort((p, q) => q - p) }; });
fs.writeFileSync(OUT + `x-${key}.json`, JSON.stringify({ w: BX, h: Math.round(h / SS), teile }));
console.log(w, h); await R.b.close();
