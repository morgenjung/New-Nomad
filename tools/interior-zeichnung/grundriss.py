"""Grundriss für /entwurf/interior/: Lage der Möbel von oben, passend zu Levents Draufsicht des Sprinters.

Aufruf: python3 grundriss.py <moebel.json> <boden.json> <ziel.json>
moebel.json und boden.json kommen aus export.py. Fahrzeugkoordinaten in mm: X nach hinten (0 = Vorderachse),
Y zur Beifahrerseite, Z nach oben. Die Draufsicht (src/assets/entwurf/sprinter-draufsicht-1zu30.svg) ist in
Punkt angelegt, eine Einheit sind 105,83 mm; Bug bei x = 74,9, Fahrzeugmitte bei y = 14,3, Überhang vorn 1004 mm.
"""
import json
import sys

MM = 105.8333
BUG, MITTE, UEBERHANG = 74.9, 14.3, 1004.0
REIHE = ['sitzbank', 'nasszelle', 'technik', 'haenge', 'technik_bfs']


def sx(x):
    return round(BUG - (x + UEBERHANG) / MM, 3)


def sy(y):
    return round(MITTE + y / MM, 3)


def main(moebel, boden, ziel):
    m = json.load(open(moebel))
    b = json.load(open(boden))
    stuecke = []
    for nr, key in enumerate(REIHE, 1):
        v = m[key]
        u, xa, h = v['ursprung'], v['x_achse'], v['huelle']
        ya = [-xa[1], xa[0]]
        ecken = [(u[0] + x * xa[0] + y * ya[0], u[1] + x * xa[1] + y * ya[1])
                 for x, y in ((h[0], h[2]), (h[1], h[2]), (h[1], h[3]), (h[0], h[3]))]
        xs = [sx(e[0]) for e in ecken]
        ys = [sy(e[1]) for e in ecken]
        stuecke.append({
            'key': key, 'nr': nr, 'titel': v['titel'],
            'b': round(v['b']), 't': round(v['t']), 'h': round(v['h']),
            'x': min(xs), 'y': min(ys), 'w': round(max(xs) - min(xs), 3), 'hh': round(max(ys) - min(ys), 3),
            'oben': u[2] + h[4] > 1000,
        })
    um = b['umriss']
    pts, letzter = [], None
    for x, y in um:
        p = (sx(x), sy(y))
        if letzter is None or abs(p[0] - letzter[0]) + abs(p[1] - letzter[1]) > 0.25:
            pts.append(p)
            letzter = p
    bo = b['boden']
    json.dump({
        'mm': MM,
        'boden': ' '.join(f'{x},{y}' for x, y in pts),
        'laderaum': {'x0': sx(bo['x1']), 'x1': sx(bo['x0']), 'y0': sy(bo['y0']), 'y1': sy(bo['y1']),
                     'laenge': round(bo['x1'] - bo['x0']), 'breite': round(bo['y1'] - bo['y0'])},
        'stuecke': stuecke,
    }, open(ziel, 'w'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main(*sys.argv[1:4])
