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

## Offen

- Echte Fotos und das Hero-Video statt der grauen Platzhalter (`.ph`)
- Unterseiten: Nomads, Leistungen, Werkstatt, Über uns, Kontakt (mit Formular), Impressum, Datenschutz, AGB
- Hosting (Cloudflare Pages oder Netlify) und Domain-Umstellung
