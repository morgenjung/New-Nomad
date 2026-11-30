// Rundgang auf den Modellseiten: Plus-Punkte auf einem großen Bild.
//
// x und y sind die Position des Punktes in Prozent (0 = links bzw. oben, 100 = rechts bzw. unten).
// Sobald das echte Bild da ist, hier die Zahlen anpassen, bis jeder Punkt auf dem richtigen Detail sitzt.
import type { MediaName } from '../media';

export interface Spot {
  id: string;
  /** Kurzer Name, wird Screenreadern vorgelesen und steht am Punkt */
  label: string;
  x: number;
  y: number;
  img: MediaName;
  title: string;
  text: string[];
  link?: { href: string; label: string };
}

export const spots: Spot[] = [
  {
    id: 'kueche',
    label: 'Küche',
    x: 30, y: 58,
    img: 'detail-eiche-fenix',
    title: 'Eiche trifft Fenix',
    text: [
      'Die Küche ist das Möbel, das du am häufigsten anfasst. Deshalb liegt hier Eiche neben mattem Fenix: warm in der Hand und unempfindlich gegen Fingerabdrücke, Sand und den umgekippten Kaffee.',
      'Schubladen und Klappen sind so verriegelt, dass auch nach einer langen Piste alles dort ist, wo du es hingelegt hast.',
    ],
    link: { href: '/leistungen/innenausbau/', label: 'Mehr zum Innenausbau' },
  },
  {
    id: 'moebel',
    label: 'Möbelbau',
    x: 54, y: 34,
    img: 'detail-leichtbau',
    title: 'Leicht gebaut, fest verbunden',
    text: [
      'Jedes Kilo im Möbel fehlt dir später bei der Zuladung. Wir sparen Gewicht dort, wo es niemand sieht, und lassen Flächen massiv wirken, die du jeden Tag berührst.',
      'So bleibt mehr Spielraum für Wasser, Ausrüstung und alles, was du wirklich mitnehmen willst.',
    ],
    link: { href: '/ratgeber/gewicht-zuladung-3-5-tonnen/', label: 'Warum Gewicht so wichtig ist' },
  },
  {
    id: 'fenster',
    label: 'Fenster',
    x: 72, y: 40,
    img: 'detail-plissee',
    title: 'Plissee, das verschwindet',
    text: [
      'Verdunkelung und Insektenschutz sitzen im Fensterrahmen. Du ziehst sie mit einem Griff zu und siehst nichts davon, wenn du sie nicht brauchst.',
      'Kein Saugnapf, keine Matte, die du abends suchst und morgens verstauen musst.',
    ],
    link: { href: '/leistungen/fenster-belueftung/', label: 'Mehr zu Fenstern und Belüftung' },
  },
  {
    id: 'technik',
    label: 'Technik',
    x: 44, y: 76,
    img: 'detail-autarkie',
    title: 'Tage ohne Steckdose',
    text: [
      'Strom, Wasser und Heizung sind aufeinander abgestimmt, damit du länger dort stehen bleiben kannst, wo es dir gefällt.',
      'Die Technik sitzt gebündelt an einem Ort, ist beschriftet und bleibt erreichbar. Wenn unterwegs eine Sicherung fliegt, findest du sie.',
    ],
    link: { href: '/leistungen/elektrik-licht/', label: 'Mehr zu Elektrik und Licht' },
  },
  {
    id: 'aussendusche',
    label: 'Außendusche',
    x: 88, y: 66,
    img: 'detail-aussendusche',
    title: 'Die Dusche wohnt draußen',
    text: [
      'Am Heck sitzt eine fest verbaute Außendusche. Sand, Schlamm und Hundepfoten bleiben damit vor der Tür.',
      'Sie ist sofort griffbereit und ersetzt für viele das Bad im Innenraum. Das spart Platz und Gewicht.',
    ],
    link: { href: '/leistungen/heizung-wasser/', label: 'Mehr zu Heizung und Wasser' },
  },
];
