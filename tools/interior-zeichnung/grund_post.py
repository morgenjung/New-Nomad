"""Bilder der Möbel von oben (aus grund.mjs) zuschneiden und als WebP ablegen; Lagen in interior-grundriss.json ergänzen.

Aufruf: python3 grund_post.py <ordner mit g-*.png und grund.json> <public/entwurf/interior> <src/data/interior-grundriss.json>
"""
import json
import sys
from PIL import Image

quelle, ziel, datei = sys.argv[1:4]
g = json.load(open(quelle + '/grund.json'))
plan = json.load(open(datei))
W, H = g['w'], round(g['h'])
MM, BUG, MITTE, UEBERHANG = plan['mm'], 74.9, 14.3, 1004.0
# Bildrahmen in den Einheiten der Draufsicht
plan['bild'] = {'x': round(BUG - (g['x1'] + UEBERHANG) / MM, 3), 'y': round(MITTE - g['y'] / MM, 3),
                'w': round((g['x1'] - g['x0']) / MM, 3), 'h': round(2 * g['y'] / MM, 3)}


def maske(im):
    m = Image.new('RGBA', im.size, (0, 0, 0, 0))
    m.putalpha(im.split()[3])
    return m


for s in plan['stuecke']:
    if s['oben']:
        continue
    key = s['key']
    m = Image.open(f'{quelle}/g-{key}.png').convert('RGBA').resize((W, H), Image.LANCZOS)
    bb = m.split()[3].getbbox()
    bb = (max(0, bb[0] - 2), max(0, bb[1] - 2), min(W, bb[2] + 2), min(H, bb[3] + 2))
    m.crop(bb).save(f'{ziel}/g-{key}.webp', 'WEBP', quality=84, alpha_quality=90, method=6)
    for pre in ('gf', 'gk'):
        t = Image.open(f'{quelle}/{pre}-{key}.png').convert('RGBA').resize((W, H), Image.LANCZOS)
        maske(t.crop(bb)).save(f'{ziel}/{pre}-{key}.webp', 'WEBP', lossless=True, method=6)
    s['bild'] = {'l': round(100 * bb[0] / W, 3), 'o': round(100 * bb[1] / H, 3), 'w': round(100 * (bb[2] - bb[0]) / W, 3),
                 'h': round(100 * (bb[3] - bb[1]) / H, 3), 'px': [bb[2] - bb[0], bb[3] - bb[1]]}
json.dump(plan, open(datei, 'w'), ensure_ascii=False, indent=1)
