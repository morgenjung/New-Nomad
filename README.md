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

## Hosting bei All-Inkl

Die Seite besteht nach dem Build nur aus Dateien in `dist/` und läuft auf jedem All-Inkl-Tarif.

- `public/.htaccess` regelt HTTPS, die Weiterleitung von `www`, alte WordPress-Adressen, Sicherheits-Header und Caching.
- `.github/workflows/deploy.yml` baut die Seite bei jeder Änderung. Auf `main` lädt sie das Ergebnis per FTPS hoch,
  sobald diese Repository-Secrets gesetzt sind: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.
- Der FTP-Benutzer sollte in All-Inkl nur auf den Ordner der Vorschau-Subdomain zeigen. Dann landet nichts
  im Ordner der bestehenden WordPress-Seite.
- Subdomains, die mit `neu.`, `vorschau.`, `preview.` oder `staging.` beginnen, bekommen automatisch `noindex`.

## Offen

- Renderings, Werkstattfotos und das Hero-Video liefern (Plätze siehe `src/media.ts`)
- Unterseiten: Nomads, Leistungen, Werkstatt, Über uns, Kontakt (mit Formular), Impressum, Datenschutz, AGB
- Vorschau-Subdomain und FTP-Zugang bei All-Inkl, später Domain-Umstellung

## Seiten und Texte

Die Seite besteht aus vielen einzelnen Unterseiten. Die Texte der Modelle, Leistungen und Ratgeber-Artikel
stehen jeweils in einer Datei, aus der die Seiten automatisch entstehen:

| Was | Datei | Adresse |
| --- | --- | --- |
| Nomads N°6, N°7, N° ONE | `src/data/nomads.ts` | `/nomads/…` |
| Leistungen | `src/data/leistungen.ts` | `/leistungen/…` |
| Ratgeber-Artikel | `src/data/ratgeber.ts` | `/ratgeber/…` |
| Menü | `src/nav.ts` | |
| Firmendaten | `src/site.ts` | |

Ein neuer Ratgeber-Artikel ist ein weiterer Eintrag in `src/data/ratgeber.ts`. Er erscheint dann von selbst
in der Übersicht, in der Sitemap und mit eigenen strukturierten Daten.

Alle übrigen Seiten liegen als einzelne Dateien in `src/pages/`.

### Kontaktformular

Das Formular auf `/kontakt/` schickt an `public/kontakt/senden.php`. Das Skript prüft die Eingaben und
verschickt sie per E-Mail an die Adresse oben in der Datei. Es speichert nichts. Es läuft nur auf dem
Webspace bei All-Inkl, nicht in der lokalen Vorschau.

### Vor dem Start auf newnomad.de noch offen

- AGB von der alten Seite übernehmen (Seite `/agb/` fehlt noch)
- Datenschutzerklärung und Impressum rechtlich prüfen lassen
- Kontaktformular auf der Vorschau einmal testen (kommt die E-Mail an?)
- Platzhalter durch Renderings und Fotos ersetzen

## Effekte und Bausteine

- **Rundgang** (`src/components/Rundgang.astro`, Inhalte in `src/data/rundgang.ts`): Bild mit Plus-Punkten und Karte zum Durchblättern, auf den Seiten von N°6 und N°7.
- **Rechtstexte** (`src/components/TocLayout.astro`): Inhaltsverzeichnis „Auf dieser Seite“, entsteht automatisch aus den Überschriften. Genutzt für Impressum, Datenschutz und AGB.
- **Zahlen** (`src/components/Zahlen.astro`, Attribut `data-odo`): Ziffern rollen beim ersten Sichtbarwerden hoch. Bitte nur Zahlen eintragen, die stimmen.
- **Route** (`data-route`, Ablauf-Seite): gestrichelte Linie, die beim Scrollen sichtbar wird.
- **Footer**: gleitet beim Scrollen herein und hellt sich auf.
- **404-Seite**: kleines Spiel mit Reifen und Schleuder. Die Links zurück bleiben immer bedienbar.

Alle Effekte laufen ohne fremde Skripte und sind abgeschaltet, wenn im System „Bewegung reduzieren“ eingestellt ist.
- **Überschriften**: erscheinen Wort für Wort aus einer Maske. Der volle Text bleibt für Screenreader als `aria-label` erhalten.
- **Bilder**: werden beim ersten Sichtbarwerden von oben nach unten enthüllt.
- **Zeiger-Marke**: über Modell- und Themenkarten erscheint am Mauszeiger „Ansehen“ (nur mit Maus).
- **Seitenwechsel**: weicher Übergang zwischen den Seiten in Browsern, die das unterstützen.
