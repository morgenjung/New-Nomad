// Leistungen. Jede bekommt eine eigene Seite unter /leistungen/<slug>/.
import type { Block, Qa } from './nomads';

export interface Leistung {
  slug: string;
  name: string;
  /** Kurztext für Karten und Menü */
  text: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  includes: string[];
  blocks: Block[];
  faq: Qa[];
}

export const leistungen: Leistung[] = [
  {
    slug: 'planung-3d',
    name: 'Planung & 3D',
    text: 'Raumkonzept, Ausbauplanung und 3D-Visualisierung. Du siehst deinen Van, bevor wir anfangen zu bauen.',
    seoTitle: 'Van-Ausbau planen: Raumkonzept & 3D | New Nomad',
    seoDescription: 'Wir planen deinen Van-Ausbau als 3D-Modell: Raumkonzept, Grundriss, Materialien und Technik. Du siehst dein Fahrzeug, bevor wir das erste Brett zuschneiden.',
    h1: 'Erst planen, dann sägen.',
    lead: 'Ein guter Ausbau entscheidet sich am Bildschirm und am Mustertisch. Deshalb steht dein Van bei uns als 3D-Modell, bevor wir die Werkstatt aufschließen.',
    includes: ['Innenraumgestaltung', 'Raumkonzept', 'Ausbauplanung', '3D-Planung & Visualisierung', 'Technische Entwicklung'],
    blocks: [
      {
        h: 'Am Anfang steht deine Art zu reisen',
        p: [
          'Bevor wir zeichnen, wollen wir wissen, wie deine Tage unterwegs aussehen. Kochst du viel? Arbeitest du im Fahrzeug? Bleibst du lange an einem Ort oder fährst du jeden Tag weiter? Schläfst du gern lange oder bist du bei Sonnenaufgang draußen?',
          'Aus den Antworten entsteht ein Raumkonzept. Es legt fest, was im Fahrzeug Platz bekommt und was bewusst draußen bleibt.',
        ],
      },
      {
        h: 'Dein Grundriss in 3D',
        p: [
          'Aus dem Raumkonzept bauen wir ein 3D-Modell deines Fahrzeugs. Du siehst Laufwege, Sitzhöhen und Stauraum und merkst schnell, wo es klemmt. Verschieben kostet in dieser Phase nichts.',
          'Parallel dazu planen wir die Technik mit: wo Batterien, Tanks und Leitungen sitzen, damit später alles erreichbar bleibt und das Gewicht gut verteilt ist.',
        ],
      },
      {
        h: 'Materialien zum Anfassen',
        p: [
          'Farben und Oberflächen sehen am Bildschirm anders aus als in der Hand. Deshalb suchst du Hölzer, Oberflächen und Stoffe an echten Mustern aus. Wir sagen dir dazu ehrlich, was sich auf Reisen bewährt und was nach einem Sommer anders aussieht.',
        ],
      },
    ],
    faq: [
      { q: 'Bekomme ich die Planung auch ohne Ausbau?', a: 'Die Planung ist Teil unserer Ausbauten. Wenn du nur eine Planung suchst, sprich uns an, dann schauen wir, ob das für beide Seiten passt.' },
      { q: 'Wie viele Änderungen sind in der Planung möglich?', a: 'So viele, wie es braucht, bis der Grundriss stimmt. Lieber eine Runde mehr am Modell als ein Kompromiss im fertigen Fahrzeug.' },
    ],
  },
  {
    slug: 'innenausbau',
    name: 'Innenausbau',
    text: 'Möbel, Wände, Boden und Decke. Passgenau gefertigt, leicht gebaut und gemacht für Straßen, die keine sind.',
    seoTitle: 'Individueller Innenausbau für Vans | New Nomad Braunschweig',
    seoDescription: 'Individueller Innenausbau aus Braunschweig: Möbel in Leichtbauweise, Dämmung, Boden und Verkleidung. Präzise gefertigt für Fernreise- und Expeditionsmobile.',
    h1: 'Möbel, die mitfahren.',
    lead: 'Im Van gibt es keinen rechten Winkel und keine ruhige Minute. Ein Innenausbau muss passen, halten und dabei leicht bleiben.',
    includes: ['Individueller Möbelbau', 'Dämmung und Verkleidung', 'Boden und Decke', 'Bett, Sitzgruppe und Küche', 'Stauraum und Heckgarage'],
    blocks: [
      {
        h: 'Leicht bauen, ohne dass es klappert',
        p: [
          'Jedes Kilo im Möbel fehlt später bei der Zuladung. Wir bauen deshalb in Leichtbauweise und sparen Gewicht dort, wo es keiner sieht. Fronten und Flächen, die du täglich anfasst, bleiben massiv im Gefühl.',
          'Auf Pisten arbeitet ein Fahrzeug ständig. Verbindungen, Beschläge und Verschlüsse wählen wir so, dass nach tausend Kilometern Wellblech nichts aufgeht und nichts klappert.',
        ],
      },
      {
        h: 'Materialien, die altern dürfen',
        p: [
          'Wir kombinieren Eiche mit mattem Fenix. Das Holz bringt Wärme, die Oberfläche verzeiht den Alltag: Fingerabdrücke, Sand, einen umgekippten Kaffee.',
          'Holz ist ein Naturmaterial. Maserung und Farbe fallen bei jedem Stück etwas anders aus und verändern sich mit Licht und Zeit. Wir finden, genau das macht den Raum lebendig.',
        ],
      },
      {
        h: 'Was unter der Oberfläche liegt',
        p: [
          'Bevor ein Möbel ins Fahrzeug kommt, wird gedämmt, verkleidet und verkabelt. Diese Arbeit sieht später niemand, aber du spürst sie in jeder kalten Nacht und an jedem heißen Mittag.',
        ],
      },
    ],
    faq: [
      { q: 'Baut ihr auch einzelne Möbel in einen vorhandenen Ausbau?', a: 'Unser Schwerpunkt sind komplette Ausbauten. Frag uns trotzdem, bei kleineren Arbeiten entscheiden wir im Einzelfall.' },
      { q: 'Kann ich eigenes Material mitbringen?', a: 'Grundsätzlich ja. Wir schauen es uns vorher an und sagen dir, wenn wir Bedenken haben, ob es für den Einsatz im Fahrzeug taugt.' },
    ],
  },
  {
    slug: 'elektrik-licht',
    name: 'Elektrik & Licht',
    text: 'Batterien, Solar, Ladetechnik und Licht. Ausgelegt auf deinen Verbrauch, damit du länger stehen bleiben kannst.',
    seoTitle: 'Elektrik im Van: Solar, Batterie & Licht | New Nomad',
    seoDescription: 'Bordelektrik für Fernreisemobile aus Braunschweig: Batterien, Solar, Ladetechnik und Lichtplanung. Ausgelegt auf deinen Verbrauch und sauber dokumentiert.',
    h1: 'Strom für die Tage ohne Steckdose.',
    lead: 'Autark sein heißt nicht, möglichst viel Technik einzubauen. Es heißt, genau so viel Strom zu haben, wie du wirklich brauchst.',
    includes: ['Bordbatterie und Ladetechnik', 'Solaranlage', 'Landstrom und Wechselrichter', 'Lichtplanung', 'Schalter, Steckdosen und Anzeigen'],
    blocks: [
      {
        h: 'Zuerst rechnen wir deinen Verbrauch aus',
        p: [
          'Kühlschrank, Heizung, Licht, Laptop, vielleicht ein Induktionsfeld: Wir gehen deine Geräte durch und rechnen aus, was sie an einem normalen Tag brauchen. Daraus ergibt sich, wie groß Batterie und Solaranlage sein müssen.',
          'So zahlst du nicht für Kapazität, die du nie nutzt, und stehst trotzdem nicht am dritten Regentag ohne Strom da.',
        ],
      },
      {
        h: 'Drei Wege, die Batterie zu laden',
        p: [
          'Unterwegs lädt die Batterie über die Sonne, während der Fahrt über den Motor und am Stellplatz über Landstrom. Wie wir die drei gewichten, hängt davon ab, wie du reist. Wer viel fährt, braucht weniger Solarfläche als jemand, der zwei Wochen am selben Strand steht.',
        ],
      },
      {
        h: 'Licht macht den Raum',
        p: [
          'Ein einzelnes helles Deckenlicht macht jeden Van ungemütlich. Wir planen Licht in Ebenen: zum Kochen, zum Lesen und für den Abend, einzeln schaltbar und dimmbar.',
        ],
      },
      {
        h: 'Sauber verlegt und dokumentiert',
        p: [
          'Leitungen sind abgesichert, beschriftet und so verlegt, dass man später wieder herankommt. Du bekommst einen Plan der Anlage. Wenn irgendwo in Marokko eine Sicherung fliegt, findest du sie.',
        ],
      },
    ],
    faq: [
      { q: 'Wie viel Solar brauche ich?', a: 'Das hängt von deinem Verbrauch, deinen Reisezielen und der Jahreszeit ab. Eine ehrliche Antwort gibt es erst nach der Verbrauchsrechnung. Im Ratgeber erklären wir, wie die funktioniert.' },
      { q: 'Kann ich im Van mit Strom kochen?', a: 'Ja, das geht. Es braucht aber deutlich mehr Batterie und Ladeleistung. Wir rechnen dir beide Varianten durch, dann kannst du entscheiden.' },
    ],
  },
  {
    slug: 'heizung-wasser',
    name: 'Heizung & Wasser',
    text: 'Heizung, Frisch- und Abwasser, Warmwasser und Dusche. Geplant für Frost genauso wie für vierzig Grad.',
    seoTitle: 'Heizung & Wasser im Van: Tanks & Dusche | New Nomad',
    seoDescription: 'Heizungs- und Sanitärsysteme für Fernreisemobile: Standheizung, Frisch- und Abwassertanks, Warmwasser und Außendusche. Geplant und eingebaut in Braunschweig.',
    h1: 'Warm bleiben. Wasser haben.',
    lead: 'Zwei Dinge entscheiden, wie lange du es an einem Ort aushältst: ob es innen warm ist und wann der Wassertank leer ist.',
    includes: ['Standheizung', 'Frisch- und Abwassertanks', 'Warmwasser', 'Innen- und Außendusche', 'Wasserfilter und Armaturen'],
    blocks: [
      {
        h: 'Heizen, wenn es draußen ernst wird',
        p: [
          'Welche Heizung zu dir passt, hängt davon ab, wohin du fährst und womit du sie betreiben willst. Wer im Winter in die Berge oder in den Norden reist, braucht mehr Leistung und frostsicher verlegte Leitungen. Für Frühling bis Herbst reicht oft weniger.',
          'Wir achten darauf, dass die Wärme dort ankommt, wo du sie brauchst, und dass auch Tanks und Leitungen im Warmen liegen.',
        ],
      },
      {
        h: 'Wie viel Wasser du wirklich brauchst',
        p: [
          'Wasser ist schwer. Hundert Liter wiegen hundert Kilo. Die Tankgröße ist deshalb immer ein Abwägen zwischen Reichweite und Zuladung. Wir schätzen mit dir ab, wie viel du am Tag verbrauchst und wie oft du nachfüllen kannst.',
          'Tanks, Pumpe und Filter sitzen so, dass du sie reinigen und im Winter entleeren kannst.',
        ],
      },
      {
        h: 'Die Dusche draußen',
        p: [
          'Unsere Außendusche sitzt fest am Fahrzeug und ist sofort griffbereit. Sand, Schlamm und Hundepfoten bleiben damit draußen. Für viele ersetzt sie die Dusche im Innenraum und spart damit Platz und Gewicht.',
        ],
      },
    ],
    faq: [
      { q: 'Brauche ich ein Bad im Van?', a: 'Nicht unbedingt. Ein festes Bad kostet viel Platz. Viele kommen mit Außendusche und einer kompakten Toilettenlösung gut zurecht. Wir gehen beide Wege mit dir durch.' },
      { q: 'Ist der Ausbau wintertauglich?', a: 'Wenn du im Winter reisen willst, planen wir Dämmung, Heizung und Wasseranlage darauf ein. Sag es uns am Anfang, nachträglich wird es aufwendig.' },
    ],
  },
  {
    slug: 'fenster-belueftung',
    name: 'Fenster & Belüftung',
    text: 'Fenster, Dachluken, Belüftung und Klimatisierung. Für Licht, frische Luft und einen kühlen Kopf.',
    seoTitle: 'Fenster, Dachluken & Belüftung im Van | New Nomad',
    seoDescription: 'Einbau von Fenstern und Dachluken, Belüftung und Klimatisierung für Vans und Expeditionsmobile. Sauber abgedichtet, mit integriertem Plissee. Aus Braunschweig.',
    h1: 'Licht rein, Feuchtigkeit raus.',
    lead: 'Jedes Fenster ist ein Loch in der Karosserie. Wir setzen es dort, wo es dir etwas bringt, und dichten es so ab, dass du nie wieder daran denken musst.',
    includes: ['Fenster und Dachluken', 'Verdunkelung und Insektenschutz', 'Belüftung', 'Klimatisierung'],
    blocks: [
      {
        h: 'Wo ein Fenster hingehört',
        p: [
          'Ein Fenster am Bett ist schön am Morgen und kalt in der Nacht. Eins an der Küche hilft beim Lüften. Wir planen Fenster und Luken zusammen mit dem Grundriss, damit Ausblick, Privatsphäre und Dämmung zusammenpassen.',
          'Verdunkelung und Insektenschutz sitzen als Plissee im Rahmen und verschwinden, wenn du sie nicht brauchst.',
        ],
      },
      {
        h: 'Lüften gegen Kondenswasser',
        p: [
          'Zwei Menschen atmen und kochen in einer Nacht erstaunlich viel Wasser in die Luft. Ohne Luftaustausch schlägt es sich an kalten Stellen nieder. Eine gute Belüftung holt die Feuchtigkeit aus dem Fahrzeug, auch bei Regen und auch dann, wenn du nicht da bist.',
        ],
      },
      {
        h: 'Kühlen im Stand',
        p: [
          'Wer im Sommer in den Süden fährt oder mit Hund reist, denkt über eine Klimaanlage nach. Sie braucht viel Strom, deshalb planen wir sie immer zusammen mit der Elektrik. Oft bringen Schatten, Dachluke und ein guter Lüfter schon mehr, als man denkt.',
        ],
      },
    ],
    faq: [
      { q: 'Baut ihr Fenster auch einzeln ein?', a: 'Fenster und Luken planen wir am liebsten zusammen mit dem Ausbau, weil sie den Grundriss mitbestimmen. Einzelne Einbauten fragst du am besten direkt an.' },
      { q: 'Sieht man den Einbau von außen?', a: 'Ein Ausbau ist ein Eingriff in die Karosserie. Wir arbeiten nach den anerkannten Regeln der Technik. Worauf du dabei achten solltest, besprechen wir vorher mit dir.' },
    ],
  },
  {
    slug: 'exterior',
    name: 'Exterior',
    text: 'Dach- und Heckträger, Leitern, Ersatzradhalter und Beleuchtung für draußen.',
    seoTitle: 'Exterior: Dachträger, Heckträger & Leiter | New Nomad',
    seoDescription: 'Zubehör für außen am Expeditionsmobil: Dachträger, Heckträger, Seiten- und Heckleitern, Ersatzradhalter und Außenbeleuchtung. Montiert in Braunschweig.',
    h1: 'Was draußen dranhängt.',
    lead: 'Träger, Leitern und Licht machen aus einem Van ein Reisefahrzeug. Sie schaffen Platz für alles, was innen nichts verloren hat.',
    includes: ['Dachträger', 'Heckträger', 'Seiten- & Heckleiter', 'Ersatzradhalter', 'Außenbeleuchtung'],
    blocks: [
      {
        h: 'Platz schaffen, wo keiner ist',
        p: [
          'Sandbleche, Kisten, Fahrräder, ein zweites Ersatzrad: Vieles davon willst du nicht im Wohnraum haben. Auf dem Dach und am Heck ist Platz dafür. Wir planen Träger so, dass du an alles herankommst, ohne das halbe Fahrzeug auszuräumen.',
        ],
      },
      {
        h: 'Gewicht und Höhe im Blick',
        p: [
          'Alles, was außen hängt, wiegt etwas und verändert, wie das Fahrzeug fährt. Gewicht auf dem Dach hebt den Schwerpunkt, Gewicht am Heck entlastet die Vorderachse. Wir rechnen das mit dir durch, bevor wir montieren.',
          'Auch die Höhe zählt. Jeder Zentimeter auf dem Dach entscheidet irgendwann darüber, ob du unter einer Brücke oder in ein Parkhaus kommst.',
        ],
      },
      {
        h: 'Licht für die Ankunft im Dunkeln',
        p: [
          'Zusätzliche Beleuchtung hilft beim Rangieren, beim Aufbauen am Stellplatz und auf Strecken ohne Straßenlaternen. Was davon im Straßenverkehr erlaubt ist und was eingetragen werden muss, klären wir vor dem Einbau.',
        ],
      },
    ],
    faq: [
      { q: 'Kann ich Exterior-Zubehör auch an einem Serienmodell wählen?', a: 'Ja. Beim N°6 und N°7 stehen Grundriss und Ausbau fest, das Zubehör für außen kannst du dazu wählen.' },
      { q: 'Montiert ihr Zubehör auch an Fahrzeuge, die ihr nicht ausgebaut habt?', a: 'Frag uns einfach an. Wenn das Teil zum Fahrzeug passt und wir es sauber befestigen können, machen wir das.' },
    ],
  },
];

export const leistungPath = (l: Leistung) => `/leistungen/${l.slug}/`;
