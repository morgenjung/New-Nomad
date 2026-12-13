import { createRequire } from 'module'; const req = createRequire('/tmp/shots/'); const { chromium } = req('playwright');
import fs from 'fs';
const n = (a) => { const l = Math.hypot(...a); return a.map((x) => x / l); };
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
export function kamera(D) { const f = n(D).map((x) => -x); const R = n(cross(f, [0, 0, 1])); const U = cross(R, f);
  return (p) => [p[0]*R[0]+p[1]*R[1]+p[2]*R[2], -(p[0]*U[0]+p[1]*U[1]+p[2]*U[2])]; }
export function rahmen(D, pts, pad = 40) { const pr = kamera(D); let us = [], vs = []; for (const p of pts) { const [u, v] = pr(p); us.push(u); vs.push(v); }
  return [Math.min(...us) - pad, Math.max(...us) + pad, Math.min(...vs) - pad, Math.max(...vs) + pad]; }
export const ecken = (X, Y, Z) => { const o = []; for (const x of X) for (const y of Y) for (const z of Z) o.push([x, y, z]); return o; };
export async function start() {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 800, height: 600 } });
  p.on('console', (m) => { if (m.type() === 'error') console.log('ERR', m.text()); }); p.on('pageerror', (e) => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:4500/render.html'); await p.waitForFunction('window.done===true', { timeout: 120000 });
  const teile = await p.evaluate('window.bereit');
  return { b, p, teile, zeichne: async (job, datei) => { const url = await p.evaluate((j) => window.zeichne(j), job); fs.writeFileSync(datei, Buffer.from(url.split(',')[1], 'base64')); } };
}
