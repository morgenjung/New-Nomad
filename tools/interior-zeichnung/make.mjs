import { start, rahmen, ecken, kamera } from './lib.mjs';
import fs from 'fs';
const moebel = JSON.parse(fs.readFileSync('/tmp/three/www/moebel.json', 'utf8'));
const R = await start();
const OUT = '/tmp/three/out/';
const D = [-0.72, 1, 0.68];
const VAN = ['Seitenwand_links_Fahrerseite_001', 'Seitenwand_links_Fahrerseite_002', 'Hecktuer_links', 'Hecktuer_rechts', 'Radkastenverkleidung'];
// Kennfarben: aus diesen Flächen macht post.py die einfachen Außenlinien der Karosserie
const IDS = { Seitenwand_links_Fahrerseite_001: '#ff0000', Seitenwand_links_Fahrerseite_002: '#ff0000', Hecktuer_links: '#00ff00', Hecktuer_rechts: '#0000ff', Radkastenverkleidung: '#ff00ff' };
const SATZ = process.argv[3] || 'gross';
const SS = 2, WZ = SATZ === 'klein' ? 1000 : 1800;   // Zielbreite der Fahrzeugansicht, gerechnet wird doppelt so groß
const E = SATZ === 'klein' ? '-s' : '';
const LW_M = 2.2 * SS, LW_V = (SATZ === 'klein' ? 1.2 : 1.25) * SS, VFARBE = SATZ === 'klein' ? '#8f8f8a' : '#a3a39e';
const EINZEL_PX = 520, LW_E = 2.0 * SS;
const van = (extra = {}) => ({ teile: VAN, clipx: 1290, clipz: -13, ...extra });

// 1. Ausschnitt: erst grob, dann auf den sichtbaren Bereich zuschneiden (macht Python: bbox), hier fester Rahmen aus den Ecken
let box = JSON.parse(process.argv[2] || 'null');
if (!box) {
  box = rahmen(D, ecken([1290, 5840], [-1010, 900], [-330, 1990]), 20);
  const sc = 0.2, w = Math.round((box[1] - box[0]) * sc), h = Math.round((box[3] - box[2]) * sc);
  await R.zeichne({ w, h, box, d: D, van: van({ ids: IDS }), bodenplatte: { id: true }, stuecke: ['technik', 'haenge', 'haenge_regal', 'nasszelle', 'sitzbank', 'technik_bfs'].map((key) => ({ key })) }, OUT + 'probe.png');
  fs.writeFileSync(OUT + 'probe.json', JSON.stringify({ box, sc, w, h })); console.log('probe', w, h); await R.b.close(); process.exit(0);
}
const sc = (WZ * SS) / (box[1] - box[0]); const w = WZ * SS, h = Math.round((box[3] - box[2]) * sc);
console.log('Fahrzeug', w, h, 'px/mm', sc / SS);
await R.zeichne({ w, h, box, d: D, ohneAA: true, van: van({ ids: IDS }), bodenplatte: { id: true } }, OUT + `van-id${E}.png`);
const KEYS = ['technik', 'haenge', 'haenge_regal', 'nasszelle', 'sitzbank', 'technik_bfs'];
// Verdecken können nur Radkästen und Boden: Wand und Hecktüren liegen hinter allen Möbeln
const verdeckt = { van: van({ verdeckt: true, teile: ['Radkastenverkleidung'] }), bodenplatte: { verdeckt: true } };
for (const key of KEYS) {
  await R.zeichne({ w, h, box, d: D, ...verdeckt, lw: LW_M, stuecke: [{ key }] }, OUT + `m-${key}${E}.png`);
  if (SATZ === 'klein') continue;
  await R.zeichne({ w, h, box, d: D, ...verdeckt, stuecke: [{ key, modus: 'maske', kat: 'front' }] }, OUT + `f-${key}.png`);
  await R.zeichne({ w, h, box, d: D, ...verdeckt, stuecke: [{ key, modus: 'maske', kat: 'korpus' }] }, OUT + `k-${key}.png`);
  console.log('ok', key);
}
// Standflächen und Beschriftungspunkte in Bildanteilen
const pr = kamera(D); const pct = (p) => { const [u, v] = pr(p); return [+(100 * (u - box[0]) / (box[1] - box[0])).toFixed(2), +(100 * (v - box[2]) / (box[3] - box[2])).toFixed(2)]; };
const welt = (st, p) => { const x = st.x_achse, y = [-x[1], x[0], 0]; return [st.ursprung[0] + p[0] * x[0] + p[1] * y[0], st.ursprung[1] + p[0] * x[1] + p[1] * y[1], st.ursprung[2] + p[2]]; };
const geo = { rahmen: { w: WZ, h: Math.round(h / SS) }, stuecke: {} };
for (const key of KEYS) { const st = moebel[key], hu = st.huelle;
  geo.stuecke[key] = { fuss: [[hu[0], hu[2]], [hu[1], hu[2]], [hu[1], hu[3]], [hu[0], hu[3]]].map(([a, b]) => pct(welt(st, [a, b, 0]))),
    oben: pct(welt(st, [(hu[0] + hu[1]) / 2, (hu[2] + hu[3]) / 2, hu[5]])), mitte: pct(welt(st, [(hu[0] + hu[1]) / 2, hu[2], (hu[4] + hu[5]) / 2])) }; }
if (SATZ === 'klein') { await R.b.close(); process.exit(0); }
fs.writeFileSync(OUT + 'geo.json', JSON.stringify(geo));

// 2. Möbel einzeln, von vorn rechts oben
const DE = [0.9, -1, 0.62];
const EINZEL = ['sitzbank', 'nasszelle', 'technik', 'haenge', 'haenge_regal', 'technik_bfs', 'kueche'];
const einzel = {};
for (const key of EINZEL) { const st = moebel[key], hu = st.huelle;
  const b = rahmen(DE, ecken([hu[0], hu[1]], [hu[2], hu[3]], [hu[4], hu[5]]), 14);
  const s = (EINZEL_PX * SS) / Math.max(b[1] - b[0], b[3] - b[2]); const ew = Math.round((b[1] - b[0]) * s), eh = Math.round((b[3] - b[2]) * s);
  const j = { w: ew, h: eh, box: b, d: DE };
  await R.zeichne({ ...j, lw: LW_E, stuecke: [{ key, frei: true }] }, OUT + `e-${key}.png`);
  await R.zeichne({ ...j, stuecke: [{ key, frei: true, modus: 'maske', kat: 'front' }] }, OUT + `ef-${key}.png`);
  await R.zeichne({ ...j, stuecke: [{ key, frei: true, modus: 'maske', kat: 'korpus' }] }, OUT + `ek-${key}.png`);
  einzel[key] = { w: Math.round(ew / SS), h: Math.round(eh / SS) }; console.log('einzeln', key, ew, eh);
}
fs.writeFileSync(OUT + 'einzel.json', JSON.stringify(einzel));
await R.b.close();
