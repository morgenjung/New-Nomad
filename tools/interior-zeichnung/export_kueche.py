# Küchenblock in acht Fassungen aus dem Rechenkern: mit/ohne Kühlschrank, mittleres Fach Tür/Schubkästen, mit/ohne Kochfeld.
import sys, json, copy, io, contextlib
sys.path.insert(0, '/tmp/nnk')
with contextlib.redirect_stdout(io.StringIO()):
    exec(open('/tmp/nnk/export.py').read())
from nn_kern import geraete_einbau as GE, geraete_platte as GP, geraete
KUEHL = 'INDEL_WEBASTO/50.826.30.stp'; SPUELE = 'Sanitaer_Spuelen/QC-200-08_Sink 400-340-150_Export_V1.STEP'; KOCH = 'Dometic/PK-M12051-A_ASM.3dm'
KAT = geraete.katalog()
basis = json.load(open('/tmp/nnk/kueche_beispiel.json'))
SCHUB3 = [{"art": "Schubkasten", "hoehe": None, "lgb": "K", "band": "links"} for _ in range(3)]
info = {}
for kuehl in (0, 1):
    for mitte in ('tuer', 'schub'):
        for koch in (0, 1):
            rec = copy.deepcopy(basis)
            rec['spalten'][1] = {"fronten": copy.deepcopy(SCHUB3), "fachboeden": [], "trennwaende": []} if mitte == 'schub' else rec['spalten'][1]
            g = []
            if kuehl: g.append({'key': KUEHL, 'name': 'Kühlschrank', 'einbau': dict(GE.STANDARD)})
            g.append({'key': SPUELE, 'name': 'Spüle', 'einbau': dict(GP.STANDARD)})
            if koch: g.append({'key': KOCH, 'name': 'Kochfeld', 'einbau': dict(GP.STANDARD)})
            rec['geraete'] = g
            key = 'kv-%d-%s-%d' % (kuehl, mitte, koch)
            o = stueck(rec, key, 'Küche', [0, 0, 0], [1.0, 0.0, 0.0])
            # Geräte in der Arbeitsplatte: aus den Ausschnitten Spülenrand, Beckenboden und Glasplatte ergänzen
            ap = next(q for q in o['parts'] if q['typ'] == 'Arbeitsplatte')
            zt = ap['box'][5]
            for h in ap['holes']:
                xs = [p[0] for p in h]; ys = [p[1] for p in h]
                x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys); b, t = x1 - x0, y1 - y0
                if abs(b - 330) < 8 and abs(t - 330) < 8:      # Kochfeld: Glas 350 x 350 x 4 liegt auf
                    o['parts'].append({'achse': 'z', 'w0': zt, 'w1': zt + 4, 'pts': [[x0 - 10, y0 - 10], [x1 + 10, y0 - 10], [x1 + 10, y1 + 10], [x0 - 10, y1 + 10]], 'holes': [],
                                       'name': 'Kochfeld', 'typ': 'Gerät', 'kat': 'geraet', 'box': [x0 - 10, x1 + 10, y0 - 10, y1 + 10, zt, zt + 4]})
                else:                                            # Spüle: Rand 440 x 380, Becken 153 tief
                    o['parts'].append({'achse': 'z', 'w0': zt, 'w1': zt + 1.2, 'pts': [[x0 - 18, y0 - 18], [x1 + 18, y0 - 18], [x1 + 18, y1 + 18], [x0 - 18, y1 + 18]],
                                       'holes': [[[x0 + 2, y0 + 2], [x1 - 2, y0 + 2], [x1 - 2, y1 - 2], [x0 + 2, y1 - 2]]],
                                       'name': 'Spüle Rand', 'typ': 'Gerät', 'kat': 'geraet', 'box': [x0 - 18, x1 + 18, y0 - 18, y1 + 18, zt, zt + 1.2]})
                    o['parts'].append({'achse': 'z', 'w0': zt - 153, 'w1': zt, 'pts': [[x0 - 1, y0 - 1], [x1 + 1, y0 - 1], [x1 + 1, y1 + 1], [x0 - 1, y1 + 1]],
                                       'holes': [[[x0 + 2, y0 + 2], [x1 - 2, y0 + 2], [x1 - 2, y1 - 2], [x0 + 2, y1 - 2]]],
                                       'name': 'Spüle Becken', 'typ': 'Gerät', 'kat': 'geraet', 'box': [x0 - 1, x1 + 1, y0 - 1, y1 + 1, zt - 153, zt]})
                    o['parts'].append({'achse': 'z', 'w0': zt - 154, 'w1': zt - 153, 'pts': [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 'holes': [],
                                       'name': 'Spüle Boden', 'typ': 'Gerät', 'kat': 'geraet', 'box': [x0, x1, y0, y1, zt - 154, zt - 153]})
            out[key] = o
            fr = [q['typ'] for q in o['parts'] if q['kat'] == 'front']
            info[key] = {'b': o['b'], 't': round(rec['tiefe'], 1), 'h': round(zt, 1), 'platten': o['platten'], 'kg': o['kg_platten'], 'beschlaege': o['beschlaege'],
                         'schubkaesten': fr.count('Schubkastenfront'), 'tueren': fr.count('Tür'), 'huelle': o['huelle']}
            print(key, info[key])
json.dump(out, open('/tmp/nnk/out/moebel.json', 'w'), ensure_ascii=False)
json.dump(out, open('/tmp/three/www/moebel.json', 'w'), ensure_ascii=False)
json.dump(info, open('/tmp/nnk/out/kueche.json', 'w'), ensure_ascii=False, indent=1)
