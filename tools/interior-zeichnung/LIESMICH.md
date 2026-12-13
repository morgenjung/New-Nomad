# Zeichnungen für /entwurf/interior/

Die Linienzeichnungen auf der Interior-Seite sind nicht von Hand gemalt. Sie werden aus zwei Quellen gerechnet,
die beide nicht in diesem Repository liegen (Levents MacBook, Ordner „New Nomad“):

- Karosserie: `30_Produktentwicklung/32_Fahrzeugbasis_Sprinter/Referenzmodell_Mercedes/sprinter_l3h2_leicht.glb`
  (leichtes Netz aus den Herstellerdaten des Sprinter L3H2). Nutzungsbedingungen der Herstellerdaten vor einer
  öffentlichen Verwendung prüfen.
- Möbel: Rechenkern `nn_kern/` und `daten/` aus `70_Bibliothek/70_System/NN_Rhino` sowie die Projektdatei
  `32_Fahrzeugbasis_Sprinter/Bohrloecher_Sprinter_L3-H2.nnprojekt.json` (Einbaulagen).

## Ablauf (so wie am 12.12.2026 gelaufen, Pfade unter /tmp)

1. `export.py` baut die Möbel mit `nn_kern.moebel.aufbauen` und schreibt jede Platte als Prisma nach `moebel.json`
   (Profil, Zug-Achse, Lage im Fahrzeug, Maße, Plattenzahl, Gewicht). Dazu `boden.json` (Bodenumriss) und `dekore.json`.
2. `render.html` (three.js, im Browser ohne Bildschirm) zeichnet daraus verdeckte Kanten: weiße Flächen, dunkle Linien.
   `lib.mjs` startet den Browser (Playwright) und liefert die gemeinsame Kamera.
   Die Karosserie wird bewusst ruhig gezeichnet (Levent, 13.12.2026: zu viele Linien): Seitenwand, Hecktüren,
   Radkästen und Boden bekommen je eine Kennfarbe, `van.py` schließt Löcher, glättet die Flächen und zeichnet nur
   die Grenzen zwischen ihnen. Die Bodengruppe des Herstellermodells wird nicht gezeigt, der Boden ist die Bodenplatte
   aus `daten/fahrzeugkarte.json`.
3. `make.mjs <Rahmen> gross|klein` rechnet Fahrzeug, jedes Möbel in Einbaulage (mit Masken für Front und Korpus)
   und jedes Möbel einzeln. `explo.mjs` rechnet die Explosionszeichnung.
4. `post.py` verkleinert, schneidet zu, schreibt WebP nach `public/entwurf/interior/` und die Lagen nach
   `src/data/interior-raum.json`.

Kamera Fahrzeug: Blick von vorn rechts oben, Richtung (-0.72, 1, 0.68) in Fahrzeugkoordinaten (X nach hinten,
Y Beifahrerseite, Z oben). Reihenfolge der Ebenen von hinten nach vorn: technik, haenge / haenge_regal, nasszelle,
sitzbank, technik_bfs.

Die Farbwerte der Dekore sind die RAL-Näherungen aus `nn_kern/farben.py`, keine gemessenen Muster.

## Grundriss von oben

Die Draufsicht des Fahrzeugs ist Levents eigene Zeichnung (`src/assets/entwurf/sprinter-draufsicht-1zu30.svg`, 13.12.2026).
`grundriss.py` rechnet die Lage der Möbel und den Bodenumriss in die Einheiten dieser Zeichnung um und schreibt
`src/data/interior-grundriss.json`. Gezeichnet wird in `src/components/Grundriss.astro`.
Die Möbel im Grundriss sind senkrecht von oben gerechnet: `grund.mjs` (Kamera von oben, Bug rechts) schreibt je Möbel
Linien und zwei Masken, `grund_post.py` schneidet zu, legt `g-*.webp`, `gf-*.webp`, `gk-*.webp` ab und ergänzt die Lagen.

## Küche zum Verändern

`export_kueche.py` baut den Küchenblock (Vorlage `kueche_beispiel.json`) in acht Fassungen: mit oder ohne Kühlschublade
in der Stirnseite, mittleres Fach als Tür oder Schubkästen, mit oder ohne Kochfeld. Spülenrand, Becken und Glasplatte
werden aus den Ausschnitten der Arbeitsplatte ergänzt. `kueche.mjs` zeichnet jede Fassung von vorn links oben,
`kueche_post.py` legt `kv-*.webp` ab und schreibt `src/data/interior-kueche.json`. Gezeigt in `src/components/Kueche.astro`.
