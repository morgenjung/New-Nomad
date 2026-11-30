# New Nomad – Webseite

Neue Webseite für newnomad.de, gebaut mit [Astro](https://astro.build) als statische Seite.

## Lokal starten

```bash
npm install
npm run dev      # Entwicklungsserver auf http://localhost:4321
npm run build    # statische Seite nach dist/
npm run preview  # gebaute Seite ansehen
```

## Aufbau

- `src/pages/index.astro` – Startseite (Hero, Karten-Stapel, Laufband, Modelle, Details, Leistungen, Ablauf, Region, FAQ, Anfrage)
- `src/layouts/Base.astro` – HTML-Grundgerüst, Meta-Tags, Schema.org (LocalBusiness + FAQ)
- `src/components/` – Header, Footer, Icons
- `src/scripts/motion.ts` – Scroll-Effekte mit GSAP ScrollTrigger und Lenis (abgeschaltet bei „Bewegung reduzieren“)
- `src/styles/global.css` – Farben, Schriften, Grundstile
- `src/site.ts` – Firmendaten (Name, Adresse, Telefon) zentral für alle Seiten
- `astro.config.mjs` – Weiterleitungen alter WordPress-Testseiten, Sitemap

## Bilder austauschen

Alle Bild-Plätze stehen in `src/media.ts`. Ein Bild erscheint, sobald eine Datei mit dem Namen des Platzes
in `src/assets/media/` liegt, zum Beispiel `stack-raum.jpg` oder `n7-aussen.png`. Die Seite erzeugt daraus
selbst verkleinerte WebP-Varianten.

- `art: 'visualisierung'` zeigt die Marke „Visualisierung“ am Bild (für Renderings).
- `art: 'foto'` zeigt keine Marke. Wird ein Rendering durch ein echtes Foto ersetzt: Datei überschreiben und `art` umstellen.
- `alt` beschreibt das Bild für Google und Screenreader.

Solange eine Datei fehlt, zeigt die Seite einen neutralen Platzhalter.

## Offen

- Renderings, Werkstattfotos und das Hero-Video liefern (Plätze siehe `src/media.ts`)
- Unterseiten: Nomads, Leistungen, Werkstatt, Über uns, Kontakt (mit Formular), Impressum, Datenschutz, AGB
- Hosting (Cloudflare Pages oder Netlify) und Domain-Umstellung
