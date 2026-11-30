// Alle Bild-Plätze der Seite an einer Stelle.
//
// So tauschst du ein Bild aus:
//   1. Datei nach src/assets/media/ legen, benannt wie der Platz, z. B. `stack-raum.jpg`
//      (jpg, png, webp oder avif). Mehr ist nicht nötig, die Seite verkleinert und optimiert selbst.
//   2. `art` hier anpassen: 'visualisierung' zeigt die kleine Marke „Visualisierung“ am Bild,
//      'foto' zeigt keine Marke. Wird ein Rendering später durch ein echtes Foto ersetzt:
//      Datei überschreiben und `art` auf 'foto' stellen.
//   3. `alt` beschreibt das Bild für Google und Screenreader. Bitte konkret halten.
//
// Solange keine Datei da ist, zeigt die Seite einen neutralen Platzhalter mit dem Text aus `offen`.

export type MediaArt = 'foto' | 'visualisierung' | 'grundriss';

export interface MediaSlot {
  art: MediaArt;
  alt: string;
  offen: string;
}

export const media = {
  // Karten-Stapel
  'stack-raum': { art: 'visualisierung', alt: 'Innenraum eines New Nomad mit Blick von der Sitzgruppe zum Bett', offen: 'Visualisierung folgt: Innenraum' },
  'stack-handwerk': { art: 'foto', alt: 'Möbelbau in der New Nomad Werkstatt in Braunschweig', offen: 'Foto folgt: Werkstatt Braunschweig' },
  'stack-material': { art: 'visualisierung', alt: 'Materialien im New Nomad: Eiche, Fenix und Stoffe', offen: 'Visualisierung folgt: Materialien' },

  // Modelle
  'n7-aussen': { art: 'visualisierung', alt: 'New Nomad N°7, Sprinter 4×4 mit 7 Metern, Außenansicht', offen: 'Visualisierung folgt: N°7 außen' },
  'n6-aussen': { art: 'visualisierung', alt: 'New Nomad N°6, Sprinter 4×4 mit 6 Metern, Außenansicht', offen: 'Visualisierung folgt: N°6 außen' },
  'one-aussen': { art: 'visualisierung', alt: 'New Nomad N° ONE, individuell ausgebautes Expeditionsmobil', offen: 'Visualisierung folgt: N° ONE' },
  'n7-grundriss': { art: 'grundriss', alt: 'Grundriss des New Nomad N°7', offen: 'Grundriss folgt: N°7' },
  'n6-grundriss': { art: 'grundriss', alt: 'Grundriss des New Nomad N°6', offen: 'Grundriss folgt: N°6' },
  'one-grundriss': { art: 'grundriss', alt: 'Beispiel-Grundriss eines New Nomad N° ONE', offen: 'Beispiel-Grundriss folgt: N° ONE' },

  // Rundgang auf den Modellseiten: ein großes Bild, auf dem die Plus-Punkte sitzen
  'n7-rundgang': { art: 'visualisierung', alt: 'Blick in den Innenraum des New Nomad N°7 von der Schiebetür aus', offen: 'Visualisierung folgt: Innenraum N°7 im Überblick' },
  'n6-rundgang': { art: 'visualisierung', alt: 'Blick in den Innenraum des New Nomad N°6 von der Schiebetür aus', offen: 'Visualisierung folgt: Innenraum N°6 im Überblick' },

  // Details
  'detail-eiche-fenix': { art: 'visualisierung', alt: 'Küche im New Nomad mit Eiche und Fenix-Oberflächen', offen: 'Visualisierung folgt: Küche Eiche × Fenix' },
  'detail-autarkie': { art: 'visualisierung', alt: 'Technikbereich im New Nomad für Strom, Wasser und Heizung', offen: 'Visualisierung folgt: Technik' },
  'detail-aussendusche': { art: 'visualisierung', alt: 'Integrierte Außendusche am Heck des New Nomad', offen: 'Visualisierung folgt: Außendusche' },
  'detail-leichtbau': { art: 'visualisierung', alt: 'Leichtbau-Möbel im New Nomad', offen: 'Visualisierung folgt: Möbelbau' },
  'detail-plissee': { art: 'visualisierung', alt: 'Fenster im New Nomad mit integriertem Plissee', offen: 'Visualisierung folgt: Fenster mit Plissee' },

  // Prototyp in Arbeit
  'prototyp-1': { art: 'foto', alt: 'Der New Nomad Prototyp im Bau in der Werkstatt in Braunschweig', offen: 'Werkstattfoto folgt' },
  'prototyp-2': { art: 'foto', alt: 'Detailaufnahme vom Ausbau des New Nomad Prototyps', offen: 'Werkstattfoto folgt' },
  'prototyp-3': { art: 'foto', alt: 'Arbeit am Innenausbau des New Nomad Prototyps', offen: 'Werkstattfoto folgt' },

  // Über uns und Werkstatt
  'levent': { art: 'foto', alt: 'Levent Demir, Gründer von New Nomad, in der Werkstatt', offen: 'Foto folgt: Levent in der Werkstatt' },
  'werkstatt': { art: 'foto', alt: 'Die Werkstatt von New Nomad in Braunschweig', offen: 'Foto folgt: Werkstatt' },
} satisfies Record<string, MediaSlot>;

export type MediaName = keyof typeof media;
