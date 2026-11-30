// Die drei Nomads. Aus dieser Datei entstehen die Modellseiten, die Übersicht,
// das Menü und der Konfigurator. Texte hier ändern, dann stimmen sie überall.
import type { MediaName } from '../media';

export interface Block { h: string; p: string[]; list?: string[] }
export interface Qa { q: string; a: string }

export interface Nomad {
  slug: string;
  id: 'n7' | 'n6' | 'one';
  kind: 'serie' | 'one';
  name: string;
  meta: string;
  tag: string;
  /** Kurztext für Karten, Menü und Konfigurator */
  text: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  facts: { label: string; value: string }[];
  blocks: Block[];
  faq: Qa[];
}

export const exteriorOptions = ['Dachträger', 'Heckträger', 'Seiten- & Heckleiter', 'Ersatzradhalter', 'Außenbeleuchtung'];

export const nomads: Nomad[] = [
  {
    slug: 'n7',
    id: 'n7',
    kind: 'serie',
    name: 'N°7',
    meta: 'Sprinter 4×4 · 7 m',
    tag: 'Serie',
    text: 'Mehr Länge schafft mehr Möglichkeiten. Der 7-Meter-Sprinter bietet Raum für einen großzügigen Wohnbereich und mehr Stauraum, ohne auf die Fähigkeiten des 4×4 zu verzichten.',
    seoTitle: 'N°7: Expeditionsmobil auf Sprinter 4×4, 7 Meter | New Nomad',
    seoDescription: 'Der N°7 ist unser Serienmodell auf Mercedes Sprinter 4×4 mit 7 Metern: fester Grundriss, viel Stauraum, gebaut für lange Reisen. Aus Braunschweig.',
    h1: 'N°7. Der Lange für die lange Reise.',
    lead: 'Sieben Meter Sprinter mit Allradantrieb. Der N°7 ist für alle gedacht, die nicht zwei Wochen wegfahren, sondern ein paar Monate.',
    facts: [
      { label: 'Basis', value: 'Mercedes Sprinter 4×4' },
      { label: 'Länge', value: '7 Meter' },
      { label: 'Ausbau', value: 'Serie, fester Grundriss' },
      { label: 'Gebaut in', value: 'Braunschweig' },
    ],
    blocks: [
      {
        h: 'Für wen der N°7 gemacht ist',
        p: [
          'Ein Meter mehr klingt nach wenig. Im Alltag unterwegs ist es der Unterschied zwischen „passt schon“ und „hat seinen Platz“. Im N°7 musst du das Bett nicht umbauen, um zu frühstücken, und die nassen Sachen hängen nicht über der Küche.',
          'Er passt zu dir, wenn du lange am Stück unterwegs bist, zu zweit reist oder Ausrüstung dabei hast, die Platz braucht: Räder, Kite, Kameras, Werkzeug.',
          'Ehrlich dazu gehört auch die andere Seite. Sieben Meter merkst du in Altstädten, auf Fähren und bei der Parkplatzsuche. Wenn dir Wendigkeit wichtiger ist als Stauraum, schau dir den N°6 an.',
        ],
      },
      {
        h: 'Was beim N°7 feststeht',
        p: [
          'Der N°7 ist ein Serienmodell. Grundriss und Ausstattung haben wir einmal gründlich durchdacht und bauen sie immer gleich. Das spart dir Entscheidungen und uns Entwicklungszeit, und beides merkst du am Ende im Preis und in der Bauzeit.',
        ],
        list: [
          'Möbel aus Eiche und mattem Fenix, in Leichtbauweise gefertigt',
          'Strom, Wasser und Heizung für längeres Stehen ohne Anschluss',
          'Fest verbaute Außendusche am Heck',
          'Fenster mit integriertem Plissee für Verdunkelung und Insektenschutz',
        ],
      },
      {
        h: 'Was du noch wählen kannst',
        p: [
          'Außen bleibt Spielraum. Je nachdem, was du mitnimmst und wohin du fährst, ergänzen wir den N°7 um Zubehör für draußen.',
        ],
        list: exteriorOptions,
      },
      {
        h: 'Wo wir gerade stehen',
        p: [
          'Der Prototyp entsteht im Moment in unserer Werkstatt in Braunschweig. Deshalb siehst du hier noch Visualisierungen statt Fotos. Technische Daten, Gewichte und den Preis nennen wir dir, sobald sie am fertigen Fahrzeug gemessen sind und nicht nur auf dem Papier stehen.',
          'Wenn du vorher schon mehr wissen willst, schreib uns. Wir zeigen dir gern den Stand in der Werkstatt.',
        ],
      },
    ],
    faq: [
      { q: 'Kann ich am Grundriss des N°7 etwas ändern?', a: 'Nein, der Grundriss steht beim Serienmodell fest. Wenn du eigene Vorstellungen vom Raum hast, ist der N° ONE das richtige Fahrzeug für dich. Den planen wir gemeinsam von Grund auf.' },
      { q: 'Was kostet der N°7?', a: 'Den Preis nennen wir dir auf Anfrage. Wir möchten erst eine Zahl sagen, wenn der Prototyp fertig ist und wir sie halten können.' },
      { q: 'Darf ich den N°7 mit Führerschein Klasse B fahren?', a: 'Das hängt vom zulässigen Gesamtgewicht ab. Bis 3,5 Tonnen reicht Klasse B. Wie viel Zuladung dabei bleibt, klären wir offen mit dir, bevor du dich entscheidest.' },
    ],
  },
  {
    slug: 'n6',
    id: 'n6',
    kind: 'serie',
    name: 'N°6',
    meta: 'Sprinter 4×4 · 6 m',
    tag: 'Serie',
    text: 'Wendiger, kompakter, kompromisslos mobil. Der 6-Meter-Sprinter passt durch enge Straßen und Städte und nimmt auch den spontanen Abstecher abseits der Route mit.',
    seoTitle: 'N°6: Fernreisemobil auf Sprinter 4×4, 6 Meter | New Nomad',
    seoDescription: 'Der N°6 ist unser kompaktes Serienmodell auf Mercedes Sprinter 4×4 mit 6 Metern: wendig, alltagstauglich und trotzdem für lange Reisen gebaut.',
    h1: 'N°6. Der Wendige für jeden Abstecher.',
    lead: 'Sechs Meter Sprinter mit Allradantrieb. Der N°6 kommt dorthin, wo es eng wird, und passt zu Hause noch in den Alltag.',
    facts: [
      { label: 'Basis', value: 'Mercedes Sprinter 4×4' },
      { label: 'Länge', value: '6 Meter' },
      { label: 'Ausbau', value: 'Serie, fester Grundriss' },
      { label: 'Gebaut in', value: 'Braunschweig' },
    ],
    blocks: [
      {
        h: 'Für wen der N°6 gemacht ist',
        p: [
          'Der N°6 ist für Leute, die unterwegs gern spontan abbiegen. Bergdörfer, Küstenstraßen, Schotterpisten, ein Parkplatz in der Stadt: Mit sechs Metern überlegst du seltener, ob das noch passt.',
          'Er eignet sich auch, wenn der Van dein einziges Auto ist oder zwischen den Reisen im Alltag mitläuft.',
          'Der Preis dafür ist weniger Stauraum. Wer viel Ausrüstung mitnimmt oder monatelang zu zweit unterwegs ist, fährt mit dem N°7 entspannter.',
        ],
      },
      {
        h: 'Was beim N°6 feststeht',
        p: [
          'Auch der N°6 ist ein Serienmodell mit festem Grundriss und fester Ausstattung. Auf weniger Länge zählt jeder Zentimeter doppelt, deshalb haben wir hier besonders lange an der Aufteilung gearbeitet.',
        ],
        list: [
          'Möbel aus Eiche und mattem Fenix, in Leichtbauweise gefertigt',
          'Strom, Wasser und Heizung für längeres Stehen ohne Anschluss',
          'Fest verbaute Außendusche am Heck',
          'Fenster mit integriertem Plissee für Verdunkelung und Insektenschutz',
        ],
      },
      {
        h: 'Was du noch wählen kannst',
        p: [
          'Wie beim N°7 kannst du Zubehör für außen dazunehmen. Gerade beim kürzeren Fahrzeug schafft ein Träger am Heck oder auf dem Dach den Platz, der innen fehlt.',
        ],
        list: exteriorOptions,
      },
      {
        h: 'Wo wir gerade stehen',
        p: [
          'Der Prototyp entsteht im Moment in unserer Werkstatt in Braunschweig. Bis er fertig ist, zeigen wir den N°6 als Visualisierung. Technische Daten, Gewichte und den Preis nennen wir dir, sobald sie am fertigen Fahrzeug gemessen sind.',
        ],
      },
    ],
    faq: [
      { q: 'Reichen sechs Meter für eine lange Reise?', a: 'Für viele ja. Entscheidend ist weniger die Dauer als die Menge an Ausrüstung und wie viel Zeit du im Fahrzeug verbringst. Im Ratgeber vergleichen wir beide Längen ausführlich.' },
      { q: 'Was kostet der N°6?', a: 'Den Preis nennen wir dir auf Anfrage. Wir möchten erst eine Zahl sagen, wenn der Prototyp fertig ist und wir sie halten können.' },
      { q: 'Kann ich Details am Ausbau ändern?', a: 'Grundriss und Ausstattung stehen fest. Zubehör für außen kannst du dazu wählen. Wenn du mehr verändern willst, ist der N° ONE die bessere Wahl.' },
    ],
  },
  {
    slug: 'n-one',
    id: 'one',
    kind: 'one',
    name: 'N° ONE',
    meta: 'Individualausbau · Einzelstück',
    tag: 'Einzelstück',
    text: 'ONE steht für eins: ein Fahrzeug, das es so nur einmal gibt. Grundriss, Materialien und Technik planen wir gemeinsam mit dir von Grund auf, auf deiner Wunschbasis.',
    seoTitle: 'N° ONE: Individueller Ausbau als Einzelstück | New Nomad',
    seoDescription: 'Der N° ONE ist ein individueller Ausbau: Grundriss, Materialien und Technik planen wir mit dir von Grund auf. Jedes Fahrzeug gibt es nur einmal.',
    h1: 'N° ONE. Den gibt es nur einmal.',
    lead: 'ONE steht für eins. Ein Fahrzeug, ein Mensch oder ein Paar, eine Art zu reisen. Wir planen und bauen deinen Ausbau von Grund auf.',
    facts: [
      { label: 'Basis', value: 'Dein Fahrzeug oder Wunschfahrzeug' },
      { label: 'Grundriss', value: 'Frei geplant' },
      { label: 'Ausbau', value: 'Einzelstück' },
      { label: 'Gebaut in', value: 'Braunschweig' },
    ],
    blocks: [
      {
        h: 'Wann ein N° ONE die richtige Wahl ist',
        p: [
          'Manche Reisen passen in kein Serienmodell. Du bist besonders groß, reist mit Hund oder Kindern, arbeitest unterwegs, brauchst Platz für ein Motorrad oder willst im Winter nach Norwegen. Dann lohnt es sich, den Raum um dich herum zu planen statt umgekehrt.',
          'Auch wenn du schon ein Fahrzeug hast, ist das ein N° ONE. Wir schauen es uns gemeinsam an und sagen dir offen, ob es zu deinem Vorhaben passt.',
        ],
      },
      {
        h: 'Was du mitentscheidest',
        p: ['Beim N° ONE ist nichts vorgegeben. Wir bringen Erfahrung und Vorschläge mit, die Entscheidungen triffst du.'],
        list: [
          'Basisfahrzeug: Länge, Antrieb, neu oder gebraucht',
          'Grundriss: Bett, Sitzgruppe, Küche, Bad, Stauraum',
          'Materialien: Hölzer, Oberflächen, Stoffe, Farben',
          'Technik: Strom, Wasser, Heizung, Belüftung',
          'Außen: Träger, Leitern, Ersatzrad, Beleuchtung',
        ],
      },
      {
        h: 'Du siehst ihn, bevor wir bauen',
        p: [
          'Bevor wir das erste Brett zuschneiden, steht dein Van als 3D-Modell. Du gehst den Grundriss durch, wir verschieben, was nicht passt, und du suchst Materialien an echten Mustern aus.',
          'Das kostet am Anfang etwas Zeit. Dafür gibt es beim Bau keine Überraschungen, und Änderungen kosten in dieser Phase nur ein paar Klicks statt neuer Möbel.',
        ],
      },
      {
        h: 'Was ein Einzelstück bedeutet',
        p: [
          'Ein N° ONE braucht mehr Planung und mehr Bauzeit als ein Serienmodell, und er kostet entsprechend mehr. Dafür bekommst du ein Fahrzeug, in dem jede Schublade dort sitzt, wo du sie brauchst.',
          'Den Kostenrahmen nennen wir dir nach dem ersten Gespräch. Wir bauen erst, wenn du ihn kennst und damit einverstanden bist.',
        ],
      },
    ],
    faq: [
      { q: 'Kann ich mein eigenes Fahrzeug mitbringen?', a: 'Ja. Wir besichtigen es vor dem Vertrag gemeinsam und halten den Zustand fest. Wenn wir dabei etwas finden, das den Ausbau schwieriger macht, sagen wir es dir vorher.' },
      { q: 'Welche Fahrzeuge kommen für einen N° ONE infrage?', a: 'Unsere Serienmodelle bauen wir auf Mercedes Sprinter 4×4. Beim N° ONE sind wir offener. Sag uns, was du im Kopf hast, dann schauen wir, ob es zu deiner Reise passt.' },
      { q: 'Wie lange dauert ein Individualausbau?', a: 'Das hängt vom Umfang ab und davon, wie schnell Material und Fahrzeug da sind. Einen realistischen Termin nennen wir dir mit dem Angebot, nicht vorher.' },
    ],
  },
];

export const nomadPath = (n: Nomad) => `/nomads/${n.slug}/`;
export const nomadImg = (n: Nomad, view: 'aussen' | 'grundriss') => `${n.id}-${view}` as MediaName;
