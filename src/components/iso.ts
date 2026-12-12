// Isometrische Umrisszeichnung für Möbel im Laderaum (Maße in mm).
// x = Länge (0 = Fahrerhaus, L = Hecktüren), y = Breite, z = Höhe.
export const VAN = { L: 4300, W: 1780, H: 1900 }; // Laderaum Sprinter L3H2, gerundet

const C = Math.cos(Math.PI / 6);
export const P = (x: number, y: number, z: number) => [(x - y) * C, (x + y) * 0.5 - z] as const;
const pts = (a: (readonly [number, number])[]) => a.map(([u, v]) => `${u.toFixed(1)},${v.toFixed(1)}`).join(' ');

export interface Box {
  x: number; y: number; z?: number; w: number; d: number; h: number;
  /** front = Möbelfront (färbbar), top = Arbeitsplatte (färbbar), soft = Polster, plain = neutral */
  kind?: 'front' | 'cab' | 'top' | 'soft' | 'plain';
  opt?: string; // gehört zu dieser Option (wird per Auswahl ein-/ausgeblendet)
}

export interface Face { cls: string; points: string; opt?: string; dashed?: boolean }

/** Flächen eines Quaders: Deckel, Seite zum Heck (+x), Seite zum Betrachter (+y). */
export function boxFaces(b: Box, dashed = false): Face[] {
  const z = b.z ?? 0, x2 = b.x + b.w, y2 = b.y + b.d, z2 = z + b.h;
  const k = b.kind ?? 'front';
  const top = k === 'top' || k === 'front' ? 'f-top' : k === 'cab' ? 'f-front f-lid' : k === 'soft' ? 'f-soft' : 'f-plain';
  const side = k === 'soft' ? 'f-soft-s' : k === 'plain' ? 'f-plain-s' : 'f-front';
  return [
    { cls: top, points: pts([P(b.x, b.y, z2), P(x2, b.y, z2), P(x2, y2, z2), P(b.x, y2, z2)]) },
    { cls: `${side} f-x`, points: pts([P(x2, b.y, z), P(x2, y2, z), P(x2, y2, z2), P(x2, b.y, z2)]) },
    { cls: `${side} f-y`, points: pts([P(b.x, y2, z), P(x2, y2, z), P(x2, y2, z2), P(b.x, y2, z2)]) },
  ].map((f) => ({ ...f, opt: b.opt, dashed }));
}

/** Zeichenreihenfolge: hinten zuerst. */
export const sortBoxes = (list: Box[]) =>
  [...list].sort((a, b) => (a.x + a.y + (a.z ?? 0) * 0.2) - (b.x + b.y + (b.z ?? 0) * 0.2));

/** Laderaum als Linien: hintere Kanten durchgezogen, vordere gestrichelt. */
export function shell() {
  const { L, W, H } = VAN;
  const line = (a: readonly [number, number], b: readonly [number, number]) => `M${a[0].toFixed(1)},${a[1].toFixed(1)}L${b[0].toFixed(1)},${b[1].toFixed(1)}`;
  const back = [
    line(P(0, 0, 0), P(L, 0, 0)), line(P(0, 0, 0), P(0, W, 0)),
    line(P(0, 0, 0), P(0, 0, H)), line(P(L, 0, 0), P(L, 0, H)), line(P(0, W, 0), P(0, W, H)),
    line(P(0, 0, H), P(L, 0, H)), line(P(0, 0, H), P(0, W, H)),
  ].join('');
  const front = [
    line(P(L, 0, 0), P(L, W, 0)), line(P(0, W, 0), P(L, W, 0)), line(P(L, W, 0), P(L, W, H)),
    line(P(L, 0, H), P(L, W, H)), line(P(0, W, H), P(L, W, H)),
  ].join('');
  const floor = pts([P(0, 0, 0), P(L, 0, 0), P(L, W, 0), P(0, W, 0)]);
  return { back, front, floor };
}

/** viewBox mit Rand passend zum Laderaum */
export function viewBox(pad = 120) {
  const { L, W, H } = VAN;
  const xs = [P(0, W, 0)[0], P(L, 0, 0)[0]];
  const ys = [P(0, 0, H)[1], P(L, W, 0)[1]];
  return `${(xs[0] - pad).toFixed(0)} ${(ys[0] - pad).toFixed(0)} ${(xs[1] - xs[0] + pad * 2).toFixed(0)} ${(ys[1] - ys[0] + pad * 2).toFixed(0)}`;
}

/** Flache Zone auf dem Boden (für den Schritt „Zonen“) */
export const zone = (x: number, y: number, w: number, d: number) =>
  pts([P(x, y, 0), P(x + w, y, 0), P(x + w, y + d, 0), P(x, y + d, 0)]);
export const label = (x: number, y: number) => P(x, y, 0);

// ---------- Möbel-Bausteine (eine mögliche Aufteilung, Maße gerundet) ----------
export const gruppen = [
  {
    id: 'schlafen', name: 'Schlafen',
    optionen: [
      { id: 'querbett', name: 'Querbett über Heckgarage', boxes: [
        { x: 3300, y: 0, w: 1000, d: 1780, h: 950, kind: 'cab' },
        { x: 3320, y: 20, z: 950, w: 960, d: 1740, h: 150, kind: 'soft' },
      ] },
      { id: 'hubbett', name: 'Hubbett über der Sitzgruppe', boxes: [
        { x: 150, y: 0, z: 1380, w: 1900, d: 1780, h: 90, kind: 'plain' },
        { x: 170, y: 20, z: 1470, w: 1860, d: 1740, h: 120, kind: 'soft' },
        { x: 3500, y: 0, w: 800, d: 1780, h: 700, kind: 'cab' },
      ] },
    ],
  },
  {
    id: 'kochen', name: 'Kochen',
    optionen: [
      { id: 'zeile', name: 'Küchenzeile', boxes: [
        { x: 1100, y: 1180, w: 1300, d: 600, h: 900, kind: 'front' },
        { x: 1100, y: 1430, z: 1480, w: 1300, d: 350, h: 380, kind: 'cab' },
      ] },
      { id: 'lkueche', name: 'L-Küche', boxes: [
        { x: 1100, y: 1180, w: 1300, d: 600, h: 900, kind: 'front' },
        { x: 1100, y: 700, w: 550, d: 480, h: 900, kind: 'front' },
        { x: 1100, y: 1430, z: 1480, w: 1300, d: 350, h: 380, kind: 'cab' },
      ] },
    ],
  },
  {
    id: 'sitzen', name: 'Sitzen',
    optionen: [
      { id: 'dinette', name: 'Halbdinette mit Tisch', boxes: [
        { x: 150, y: 0, w: 600, d: 1000, h: 450, kind: 'soft' },
        { x: 820, y: 150, z: 700, w: 600, d: 700, h: 30, kind: 'top' },
      ] },
      { id: 'bank', name: 'Sitzbank längs', boxes: [
        { x: 150, y: 0, w: 1500, d: 520, h: 450, kind: 'soft' },
      ] },
    ],
  },
  {
    id: 'bad', name: 'Bad',
    optionen: [
      { id: 'nasszelle', name: 'Nasszelle', boxes: [
        { x: 2450, y: 0, w: 800, d: 850, h: 1900, kind: 'cab' },
      ] },
      { id: 'schrank', name: 'Toilette im Schrank', boxes: [
        { x: 2450, y: 0, w: 650, d: 600, h: 1900, kind: 'cab' },
      ] },
      { id: 'aussen', name: 'Nur Außendusche', boxes: [] },
    ],
  },
] as const;

export const allBoxes = (): Box[] =>
  gruppen.flatMap((g) => g.optionen.flatMap((o) => (o.boxes as readonly Box[]).map((b) => ({ ...b, opt: `${g.id}:${o.id}` }))));
