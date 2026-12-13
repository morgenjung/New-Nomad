"""Bilder der Küchen-Fassungen (aus kueche.mjs) verkleinern und als WebP ablegen, Eckdaten nach src/data/interior-kueche.json.

Aufruf: python3 kueche_post.py <ordner mit kv-*.png und kueche-bild.json> <kueche.json aus export_kueche.py> <public/entwurf/interior> <src/data/interior-kueche.json>
"""
import json
import sys
from PIL import Image

quelle, info, ziel, datei = sys.argv[1:5]
b = json.load(open(quelle + '/kueche-bild.json'))
daten = json.load(open(info))
W, H = b['w'], b['h']


def maske(im):
    m = Image.new('RGBA', im.size, (0, 0, 0, 0))
    m.putalpha(im.split()[3])
    return m


for key in daten:
    m = Image.open(f'{quelle}/{key}.png').convert('RGBA').resize((W, H), Image.LANCZOS)
    m.save(f'{ziel}/{key}.webp', 'WEBP', quality=84, alpha_quality=90, method=6)
    for pre in ('f', 'k'):
        t = Image.open(f'{quelle}/{key}-{pre}.png').convert('RGBA').resize((W, H), Image.LANCZOS)
        maske(t).save(f'{ziel}/{key}-{pre}.webp', 'WEBP', lossless=True, method=6)
    daten[key].pop('huelle', None)
json.dump({'w': W, 'h': H, 'fassungen': daten}, open(datei, 'w'), ensure_ascii=False, indent=1)
