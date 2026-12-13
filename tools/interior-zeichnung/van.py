# Karosserie als einfache Außenlinien: aus dem Kennfarben-Bild (jede Fläche eine Farbe) werden Flächen geglättet,
# Löcher geschlossen und nur die Grenzen zwischen den Flächen als Linie gezeichnet.
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

WAND, TUER_L, TUER_R, RAD, BODEN, BODEN_SEITE = 1, 2, 3, 4, 5, 6

def klassen(pfad):
    a = np.asarray(Image.open(pfad).convert('RGBA')).astype(np.int16)
    r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    k = np.zeros(a.shape[:2], np.uint8); da = al > 128
    grau = da & (np.abs(r - g) < 30) & (np.abs(g - b) < 30)
    k[grau & (r > 225)] = BODEN; k[grau & (r <= 225)] = BODEN_SEITE
    k[da & ~grau & (r > 128) & (g < 128) & (b < 128)] = WAND
    k[da & ~grau & (g > 128) & (r < 128) & (b < 128)] = TUER_L
    k[da & ~grau & (b > 128) & (r < 128) & (g < 128)] = TUER_R
    k[da & ~grau & (r > 128) & (b > 128) & (g < 128)] = RAD
    return k

def glatt(maske, n):
    # schließen, dann öffnen: kleine Lücken zu, kleine Nasen weg
    im = Image.fromarray((maske * 255).astype(np.uint8))
    im = im.filter(ImageFilter.MaxFilter(n)).filter(ImageFilter.MinFilter(n)).filter(ImageFilter.MinFilter(n)).filter(ImageFilter.MaxFilter(n))
    return np.asarray(im) > 127

def loecher_zu(k, wert=WAND):
    frei = Image.fromarray(((k == 0) * 255).astype(np.uint8)).copy()
    for p in [(0, 0), (frei.width - 1, 0), (0, frei.height - 1), (frei.width - 1, frei.height - 1)]:
        if frei.getpixel(p) == 255: ImageDraw.floodfill(frei, p, 128)
    k = k.copy(); k[np.asarray(frei) == 255] = wert; return k

def van_bild(pfad, breite, linie=2.9, farbe=(112, 112, 107), nase=17):
    k = klassen(pfad)
    k = loecher_zu(k)
    neu = np.zeros_like(k)
    for kl in (WAND, TUER_L, TUER_R): neu[glatt(k == kl, nase)] = kl
    neu[k == BODEN_SEITE] = BODEN_SEITE; neu[k == BODEN] = BODEN
    neu[glatt(k == RAD, 9)] = RAD
    k = loecher_zu(neu)
    # Grenzen zwischen den Flächen
    e = np.zeros(k.shape, bool)
    e[:, 1:] |= k[:, 1:] != k[:, :-1]; e[1:, :] |= k[1:, :] != k[:-1, :]
    n = max(1, int(round(linie)));  n += 1 - n % 2
    m = Image.fromarray((e * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(n)).filter(ImageFilter.GaussianBlur(0.7))
    # Flächen: weiß, Bodenkante etwas dunkler
    rgb = np.full(k.shape + (3,), 255, np.uint8); rgb[k == BODEN_SEITE] = (228, 228, 224)
    bild = Image.fromarray(np.dstack([rgb, ((k > 0) * 255).astype(np.uint8)]), 'RGBA')
    strich = Image.new('RGBA', bild.size, farbe + (255,)); strich.putalpha(m)
    bild = Image.alpha_composite(bild, strich)
    return bild.resize((breite, round(bild.height * breite / bild.width)), Image.LANCZOS)

if __name__ == '__main__':
    import sys
    b = van_bild(sys.argv[1], int(sys.argv[2])); bg = Image.new('RGBA', b.size, (246, 244, 238, 255)); bg.alpha_composite(b); bg.convert('RGB').save(sys.argv[3], quality=88); print(b.size)
