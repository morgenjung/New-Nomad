# Baut die Möbel mit dem Rechenkern (nn_kern) und schreibt ihre Platten als Prismen für die Zeichnung.
import sys, json, copy
sys.path.insert(0, '/tmp/nnk')
from nn_kern import moebel, bibliothek, teile as T

FRONT = {'Front', 'Klappe', 'Tür', 'Schubkastenfront', 'Blende'}
TOP = {'Arbeitsplatte'}
DATEN = json.load(open('/tmp/nnk/daten/nn_daten.json'))
def mats(d, out):
    if isinstance(d, dict):
        if 'id' in d and 'dekor' in d: out[d['id']] = d
        for v in d.values(): mats(v, out)
    elif isinstance(d, list):
        for v in d: mats(v, out)
    return out
MAT = mats(DATEN, {})

def prisma(p):
    box = p['box']
    pr = p.get('profil')
    if pr:
        a = pr.get('achse', 'x')
        pts = [[round(u, 2), round(v, 2)] for u, v in T.vieleck(pr['pts'], 7.5)]
        holes = [[[round(u, 2), round(v, 2)] for u, v in T.vieleck(l, 7.5)] for l in pr.get('loecher') or []]
        i = {'x': 0, 'y': 1, 'z': 2}[a]
        return {'achse': a, 'w0': round(box[2*i], 2), 'w1': round(box[2*i+1], 2), 'pts': pts, 'holes': holes}
    x0, x1, y0, y1, z0, z1 = box
    d = [x1-x0, y1-y0, z1-z0]; i = d.index(min(d)); a = 'xyz'[i]
    if a == 'x': pts = [[y0, z0], [y1, z0], [y1, z1], [y0, z1]]
    elif a == 'y': pts = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]
    else: pts = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    return {'achse': a, 'w0': round(box[2*i], 2), 'w1': round(box[2*i+1], 2), 'pts': [[round(u, 2), round(v, 2)] for u, v in pts], 'holes': []}

def stueck(rec, key, titel, ursprung=None, x_achse=None):
    erg = moebel.aufbauen(rec); b = erg['bericht']
    parts = []
    for p in erg['teile']:
        if p.get('art') != 'platte' or not p.get('box'): continue
        q = prisma(p)
        typ = p.get('typ') or ''
        q.update({'name': p['name'], 'typ': typ, 'kat': 'front' if typ in FRONT else 'top' if typ in TOP else 'korpus',
                  'box': [round(v, 1) for v in p['box']]})
        parts.append(q)
    xs = [q['box'] for q in parts]
    hu = [min(v[0] for v in xs), max(v[1] for v in xs), min(v[2] for v in xs), max(v[3] for v in xs), min(v[4] for v in xs), max(v[5] for v in xs)]
    mk, mf = MAT.get(rec.get('mat_korpus')), MAT.get(rec.get('mat_front'))
    platten = [p for p in erg['teile'] if p.get('art') == 'platte']
    kg = sum(float(p['attr'].get('nn_kg') or 0) for p in platten)
    return {'key': key, 'titel': titel, 'id': rec.get('id'), 'b': rec.get('breite'), 't': rec.get('tiefe'), 'h': rec.get('hoehe'),
            'huelle': [round(v, 1) for v in hu], 'platten': len(platten), 'beschlaege': sum(1 for p in erg['teile'] if p.get('art') != 'platte'),
            'kg_platten': round(kg, 2), 'kg': b.get('kg') if isinstance(b, dict) else None,
            'mat_korpus': (mk or {}).get('dekor'), 'mat_korpus_typ': (mk or {}).get('typ'), 'st_korpus': (mk or {}).get('staerke'),
            'mat_front': (mf or {}).get('dekor'), 'st_front': (mf or {}).get('staerke'),
            'ursprung': ursprung if ursprung is not None else rec.get('ursprung'), 'x_achse': x_achse if x_achse is not None else rec.get('x_achse'),
            'hinweise': (b.get('hinweise') or [])[:4] if isinstance(b, dict) else [], 'parts': parts}

proj = json.load(open('/tmp/nnk/projekt.json'))
P = {r['id']: r for r in proj['moebel']}
def lib(datei, mid):
    return bibliothek.datensatz(json.load(open('/tmp/nnk/daten/bibliothek/' + datei)), mid)

out = {}
# aus dem Projekt, in echter Einbaulage
out['sitzbank'] = stueck(P['M03'], 'sitzbank', 'Sitzbank')
out['nasszelle'] = stueck(P['M02'], 'nasszelle', 'Nasszelle')
out['technik'] = stueck(P['M01'], 'technik', 'Technikschrank Fahrerseite')
out['haenge'] = stueck(P['M05'], 'haenge', 'Hängeschrank mit Klappen')
out['technik_bfs'] = stueck(P['M07'], 'technik_bfs', 'Technikschrank Beifahrerseite')
# Varianten: gleiche Baugruppen aus Projekt bzw. Bibliothek, Lage an die Projektmöbel angelehnt (Annahme)
m1, m5 = P['M01'], P['M05']
r = P['M04']   # Hängeregal offen, im Projekt neben dem Fahrzeug abgelegt
rueck5 = m5['ursprung'][1] - m5['tiefe']
out['haenge_regal'] = stueck(r, 'haenge_regal', 'Hängeregal offen', [m5['ursprung'][0], rueck5 + r['tiefe'], m5['ursprung'][2]], [-1.0, 0.0, 0.0])
k = lib('kuechenblock_standard.json', 'K01')
out['kueche'] = stueck(k, 'kueche', 'Küchenblock', [0, 0, 0], [1.0, 0.0, 0.0])
for key in out:
    o = out[key]; print(key, o['id'], o['b'], o['t'], o['h'], 'Platten', o['platten'], 'Beschl', o['beschlaege'], 'kg', o['kg'], o['kg_platten'], o['mat_korpus'], o['mat_front'], o['ursprung'], o['x_achse'], 'huelle', o['huelle'])
    print('   ', sorted(set(q['typ'] + ':' + q['kat'] for q in o['parts'])))
json.dump(out, open('/tmp/nnk/out/moebel.json', 'w'), ensure_ascii=False)
# Boden und Wand für Zonen und Bodenplatte
fk = json.load(open('/tmp/nnk/daten/fahrzeugkarte.json'))
print(list(fk.keys()))
