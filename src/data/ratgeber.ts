// Ratgeber-Artikel. Jeder bekommt eine eigene Seite unter /ratgeber/<slug>/.
// Neuer Artikel: einfach einen weiteren Eintrag anlegen.
import type { Block } from './nomads';

export interface Artikel {
  slug: string;
  title: string;
  /** Kurztext für die Übersicht und die Google-Beschreibung */
  teaser: string;
  thema: string;
  datum: string; // JJJJ-MM-TT
  lesezeit: string;
  lead: string;
  blocks: Block[];
  /** Interne Links am Ende des Artikels */
  weiter: { href: string; label: string }[];
}

export const artikel: Artikel[] = [
  {
    slug: 'sprinter-4x4-6-oder-7-meter',
    title: 'Sprinter 4×4: 6 oder 7 Meter?',
    teaser: 'Ein Meter Unterschied verändert, wie du reist. Woran du merkst, welche Länge zu dir passt.',
    thema: 'Basisfahrzeug',
    datum: '2026-11-30',
    lesezeit: '5 Min.',
    lead: 'Die Frage nach der Länge stellen uns fast alle zuerst. Eine richtige Antwort für jeden gibt es nicht, aber ein paar ehrliche Fragen an dich selbst führen schnell zur passenden.',
    blocks: [
      {
        h: 'Was ein Meter im Innenraum bedeutet',
        p: [
          'Im Sechs-Meter-Fahrzeug teilen sich Bett, Küche und Sitzplatz den Raum sehr eng. Das funktioniert gut, verlangt aber Disziplin: Jedes Teil hat genau einen Platz. Im Sieben-Meter-Fahrzeug entsteht dazwischen Luft. Du kannst sitzen, während jemand anderes kocht, und die Heckgarage schluckt auch sperrige Ausrüstung.',
          'Für eine Person oder für kürzere Reisen ist das selten entscheidend. Zu zweit über mehrere Monate merkst du den Unterschied jeden Tag.',
        ],
      },
      {
        h: 'Was ein Meter auf der Straße bedeutet',
        p: [
          'Draußen dreht sich das Bild um. Sechs Meter passen auf viele normale Parkplätze, in enge Ortsdurchfahrten und auf schmale Bergstraßen. Mit sieben Metern planst du öfter vor: Wo parke ich, komme ich dort wieder heraus, wie eng wird die Kehre?',
          'Auch beim Geld macht die Länge etwas aus. Fähren und manche Stellplätze rechnen nach Fahrzeuglänge ab.',
        ],
      },
      {
        h: 'Im Gelände zählt der Überhang',
        p: [
          'Ein längeres Fahrzeug hat meist mehr Überhang hinter der Hinterachse. Bei steilen Auf- und Abfahrten setzt das Heck früher auf. Wer wirklich abseits befestigter Wege unterwegs sein will, ist mit dem kürzeren Fahrzeug beweglicher. Für Schotterpisten und Feldwege spielt der Unterschied kaum eine Rolle.',
        ],
      },
      {
        h: 'Vier Fragen, die dir die Entscheidung abnehmen',
        p: ['Wenn du bei den meisten Fragen zur zweiten Antwort neigst, spricht viel für sieben Meter.'],
        list: [
          'Reist du meist ein paar Wochen oder eher mehrere Monate?',
          'Bist du allein unterwegs oder zu zweit?',
          'Ist der Van dein Alltagsauto oder steht er zwischen den Reisen?',
          'Passt deine Ausrüstung in zwei Taschen oder brauchst du Platz für Räder, Boards oder Werkzeug?',
        ],
      },
      {
        h: 'Unser Rat',
        p: [
          'Stell dich einmal in beide Längen. Was auf dem Papier nach wenig aussieht, fühlt sich im Fahrzeug sofort eindeutig an. In unserer Werkstatt in Braunschweig kannst du dir den Stand des Prototyps ansehen und mit uns durchgehen, was zu deiner Reise passt.',
        ],
      },
    ],
    weiter: [
      { href: '/nomads/n6/', label: 'N°6: der Wendige mit 6 Metern' },
      { href: '/nomads/n7/', label: 'N°7: der Lange mit 7 Metern' },
      { href: '/ratgeber/gewicht-zuladung-3-5-tonnen/', label: 'Gewicht und Zuladung: die 3,5-Tonnen-Frage' },
    ],
  },
  {
    slug: 'autark-reisen-strom-wasser-heizung',
    title: 'Autark reisen: Strom, Wasser und Heizung richtig planen',
    teaser: 'Wie lange du ohne Stellplatz auskommst, entscheidet sich bei der Planung. So rechnest du deinen Bedarf aus.',
    thema: 'Technik',
    datum: '2026-11-30',
    lesezeit: '6 Min.',
    lead: 'Autarkie ist kein Ausstattungsmerkmal, das man einfach bestellt. Sie ergibt sich aus drei Zahlen: wie viel Strom du verbrauchst, wie viel Wasser du brauchst und wie kalt es wird.',
    blocks: [
      {
        h: 'Strom: erst der Verbrauch, dann die Batterie',
        p: [
          'Der häufigste Fehler ist, mit der Batteriegröße anzufangen. Sinnvoller ist der umgekehrte Weg. Schreib auf, welche Geräte du nutzt und wie lange sie am Tag laufen. Kühlschrank und Heizungsgebläse laufen ständig, Laptop und Licht ein paar Stunden, eine Kaffeemaschine nur Minuten, dafür mit viel Leistung.',
          'Aus der Summe ergibt sich dein Tagesbedarf. Die Batterie sollte ihn für zwei bis drei Tage ohne Nachladen decken können. Dann überstehst du auch eine Schlechtwetterphase.',
        ],
      },
      {
        h: 'Laden: Sonne, Motor, Steckdose',
        p: [
          'Solar liefert im Sommer im Süden reichlich und im November in Norwegen fast nichts. Der Motor lädt zuverlässig, aber nur, wenn du fährst. Landstrom gibt es nur am Stellplatz.',
          'Eine gute Anlage verlässt sich deshalb nie auf eine Quelle allein. Wie die drei gewichtet werden, hängt von deiner Art zu reisen ab.',
        ],
      },
      {
        h: 'Wasser: das schwerste Gepäck',
        p: [
          'Ein Liter Wasser wiegt ein Kilo. Ein großer Tank verlängert die Zeit zwischen zwei Füllungen, kostet aber Zuladung und Platz. Miss ein paar Tage lang, wie viel Wasser du zum Kochen, Spülen und Waschen wirklich brauchst. Die meisten sind überrascht, wie wenig es mit etwas Übung ist.',
          'Denk auch ans Abwasser. Der Abwassertank bestimmt genauso wie der Frischwassertank, wann du weiterfahren musst.',
        ],
      },
      {
        h: 'Heizung: eine Frage des Reiseziels',
        p: [
          'Für Reisen von Frühling bis Herbst reicht eine kleinere Heizung und eine normale Dämmung. Wer im Winter in die Berge oder in den Norden will, braucht mehr Leistung, eine durchgehende Dämmung und Wasserleitungen, die im Warmen liegen.',
          'Wintertauglichkeit lässt sich nachträglich nur mit viel Aufwand herstellen. Entscheide das deshalb vor dem Ausbau.',
        ],
      },
      {
        h: 'Weniger ist oft mehr',
        p: [
          'Jedes zusätzliche Gerät braucht Strom, Platz und Gewicht und kann unterwegs kaputtgehen. Die autarksten Fahrzeuge sind selten die mit der meisten Technik, sondern die, bei denen Verbrauch und Versorgung gut zusammenpassen.',
        ],
      },
    ],
    weiter: [
      { href: '/leistungen/elektrik-licht/', label: 'Elektrik & Licht bei New Nomad' },
      { href: '/leistungen/heizung-wasser/', label: 'Heizung & Wasser bei New Nomad' },
      { href: '/ratgeber/gewicht-zuladung-3-5-tonnen/', label: 'Gewicht und Zuladung: die 3,5-Tonnen-Frage' },
    ],
  },
  {
    slug: 'gewicht-zuladung-3-5-tonnen',
    title: 'Gewicht und Zuladung: die 3,5-Tonnen-Frage',
    teaser: 'Warum das Gewicht beim Ausbau so wichtig ist und was sich ändert, wenn dein Fahrzeug mehr als 3,5 Tonnen wiegen darf.',
    thema: 'Planung',
    datum: '2026-11-30',
    lesezeit: '5 Min.',
    lead: 'Über Grundrisse und Materialien redet man gern. Über Gewicht meist erst, wenn es zu spät ist. Dabei entscheidet es darüber, was du mitnehmen und womit du fahren darfst.',
    blocks: [
      {
        h: 'Was Zuladung eigentlich ist',
        p: [
          'Jedes Fahrzeug hat ein zulässiges Gesamtgewicht. Davon geht alles ab, was fest verbaut ist: das Fahrzeug selbst, der Ausbau, die Technik, die Träger. Was übrig bleibt, ist die Zuladung. Sie muss für Menschen, Wasser, Diesel, Lebensmittel, Kleidung und Ausrüstung reichen.',
          'Ein Ausbau erhöht das Leergewicht immer. Deshalb lohnt es sich, bei Möbeln und Technik früh auf jedes Kilo zu achten.',
        ],
      },
      {
        h: 'Warum 3,5 Tonnen eine Grenze sind',
        p: [
          'Mit dem normalen Führerschein der Klasse B darfst du Fahrzeuge bis 3,5 Tonnen zulässigem Gesamtgewicht fahren. Darüber brauchst du in der Regel eine weitere Führerscheinklasse.',
          'Oberhalb von 3,5 Tonnen gelten außerdem andere Regeln, zum Beispiel bei Geschwindigkeit und Maut. Sie unterscheiden sich von Land zu Land und ändern sich immer wieder. Informiere dich deshalb vor der Entscheidung über den aktuellen Stand für dich und deine Reiseländer.',
        ],
      },
      {
        h: 'Auflasten: mehr dürfen, mehr beachten',
        p: [
          'Manche Fahrzeuge lassen sich auflasten, also für ein höheres Gesamtgewicht zulassen. Das schafft Zuladung, bringt aber die Folgen der höheren Gewichtsklasse mit sich. Ob es für dich sinnvoll ist, hängt vom Führerschein, von deinen Zielen und vom Ausbau ab.',
        ],
      },
      {
        h: 'Wo beim Ausbau das Gewicht steckt',
        p: ['Die größten Posten sind fast immer dieselben:'],
        list: [
          'Wasser: Jeder Liter im Tank wiegt ein Kilo',
          'Batterien und Technik',
          'Möbel, vor allem bei massiven Platten',
          'Träger, Ersatzrad und alles, was außen hängt',
        ],
      },
      {
        h: 'Wie wir damit umgehen',
        p: [
          'Wir bauen Möbel in Leichtbauweise und planen das Gewicht von Anfang an mit. Vor dem Ausbau sagen wir dir, mit welchem Leergewicht du rechnen kannst und wie viel Zuladung bleibt. So weißt du vor der Entscheidung, woran du bist, und erlebst an der Waage keine Überraschung.',
          'Dieser Artikel ist eine Orientierung und ersetzt keine rechtliche Auskunft. Verbindlich sind die Angaben in deinen Fahrzeugpapieren und die Auskunft deiner Prüfstelle.',
        ],
      },
    ],
    weiter: [
      { href: '/leistungen/innenausbau/', label: 'Innenausbau in Leichtbauweise' },
      { href: '/leistungen/exterior/', label: 'Exterior: Träger, Leitern und Licht' },
      { href: '/ratgeber/sprinter-4x4-6-oder-7-meter/', label: 'Sprinter 4×4: 6 oder 7 Meter?' },
    ],
  },
  {
    slug: 'van-ausbauen-lassen-oder-selbst-ausbauen',
    title: 'Van ausbauen lassen oder selbst ausbauen?',
    teaser: 'Beides hat gute Gründe. Eine ehrliche Gegenüberstellung von jemandem, der beides anbietet.',
    thema: 'Entscheidung',
    datum: '2026-11-30',
    lesezeit: '5 Min.',
    lead: 'Wir bauen Vans für andere und vermieten gleichzeitig Plätze an Leute, die selbst schrauben. Wir haben also keinen Grund, dir eine der beiden Varianten auszureden.',
    blocks: [
      {
        h: 'Was für den Selbstausbau spricht',
        p: [
          'Du kennst danach jede Schraube. Wenn unterwegs etwas ausfällt, weißt du, wo du suchen musst. Du sparst die Arbeitszeit eines Betriebs und kannst das Projekt über Monate strecken, wie es zu deinem Budget passt.',
          'Und es macht vielen einfach Freude. Ein Fahrzeug, in dem du jede Fuge selbst gesetzt hast, fühlt sich anders an.',
        ],
      },
      {
        h: 'Was den Selbstausbau schwer macht',
        p: [
          'Die meisten unterschätzen die Zeit. Ein kompletter Ausbau neben dem Beruf dauert oft viele Monate. Du brauchst Werkzeug, einen trockenen Platz und Geduld mit Dingen, die beim ersten Mal nicht passen.',
          'Bei Elektrik, Gas und allem, was mit der Karosserie zu tun hat, werden Fehler teuer oder gefährlich. Hier lohnt es sich, Hilfe zu holen, auch wenn du den Rest allein machst.',
        ],
      },
      {
        h: 'Was für den Ausbau vom Betrieb spricht',
        p: [
          'Du bekommst ein Fahrzeug, das geplant, sauber dokumentiert und in absehbarer Zeit fertig ist. Du hast einen Ansprechpartner, wenn etwas nicht stimmt, und gesetzliche Mängelrechte. Und du verbringst deine freien Wochenenden auf Reisen statt in der Halle.',
          'Der Nachteil liegt auf der Hand: Es kostet mehr Geld.',
        ],
      },
      {
        h: 'Der Weg dazwischen',
        p: [
          'Es muss nicht entweder oder sein. Manche lassen die Planung und die Technik machen und bauen die Möbel selbst. Andere bauen alles selbst, mieten sich dafür aber einen Platz mit Dach, Strom und jemandem in der Nähe, den man fragen kann.',
          'Genau dafür gibt es unsere Werkstatt-Miete in Braunschweig: tageweise, bei jedem Wetter, auf Wunsch mit einer Stunde Unterstützung.',
        ],
      },
    ],
    weiter: [
      { href: '/werkstatt/', label: 'Werkstatt mieten in Braunschweig' },
      { href: '/nomads/n-one/', label: 'N° ONE: der individuelle Ausbau' },
      { href: '/ablauf/', label: 'So läuft ein Ausbau bei uns ab' },
    ],
  },
  {
    slug: 'was-kostet-ein-expeditionsmobil-ausbau',
    title: 'Was kostet der Ausbau eines Expeditionsmobils?',
    teaser: 'Eine feste Zahl wäre unseriös. Aber du kannst verstehen, woraus sich der Preis zusammensetzt und wie bezahlt wird.',
    thema: 'Kosten',
    datum: '2026-11-30',
    lesezeit: '4 Min.',
    lead: 'Wer dir ohne Gespräch einen Preis für einen Ausbau nennt, rät. Der Preis hängt an wenigen großen Entscheidungen. Wenn du die kennst, kannst du dein Budget selbst gut steuern.',
    blocks: [
      {
        h: 'Die fünf Dinge, die den Preis bestimmen',
        p: ['Fast jeder Ausbau lässt sich auf diese Punkte herunterbrechen:'],
        list: [
          'Das Basisfahrzeug: neu oder gebraucht, Länge, Allrad',
          'Der Grundriss: Serie oder individuell geplant',
          'Die Technik: Größe der Stromanlage, Heizung, Wasser',
          'Die Materialien: Hölzer, Oberflächen, Stoffe',
          'Das Zubehör außen: Träger, Leitern, Beleuchtung',
        ],
      },
      {
        h: 'Warum ein Serienmodell günstiger ist',
        p: [
          'Bei einem Serienmodell ist die Entwicklung schon gemacht. Grundriss, Möbel und Technik stehen fest, Zuschnitte und Abläufe sind eingespielt. Bei einem Einzelstück planen und konstruieren wir alles neu. Diese Stunden stecken im Preis.',
          'Wenn dir der Grundriss eines Serienmodells passt, bekommst du deshalb mehr Fahrzeug für dein Geld.',
        ],
      },
      {
        h: 'Wo du sparen kannst und wo besser nicht',
        p: [
          'Sparen lässt sich bei allem, was du später nachrüsten kannst: Träger, zusätzliche Solarfläche, Zubehör. Auch eine kleinere Stromanlage ist kein Problem, wenn sie zu deinem Verbrauch passt.',
          'Nicht sparen solltest du bei dem, was hinter den Möbeln liegt: Dämmung, Leitungen, Abdichtung. Daran kommst du später nur heran, wenn du den Ausbau wieder herausnimmst.',
        ],
      },
      {
        h: 'Wie bei uns bezahlt wird',
        p: [
          'Du zahlst nicht alles auf einmal. Bei Aufträgen über 5.000 Euro gilt ein Zahlungsplan in drei Schritten: die Hälfte als Anzahlung bei Auftragserteilung, ein Viertel nach der Rohinstallation und ein Viertel bei Fertigstellung.',
          'Vor dem Auftrag bekommst du ein schriftliches Angebot. Wünschst du dir später Änderungen, nennen wir dir die Mehrkosten, bevor wir sie umsetzen.',
        ],
      },
      {
        h: 'So kommst du zu deiner Zahl',
        p: [
          'Erzähl uns, wohin du willst, mit wem und wie lange. Nach einem Gespräch können wir dir einen Kostenrahmen nennen, mit dem du planen kannst. Das Gespräch kostet nichts und verpflichtet dich zu nichts.',
        ],
      },
    ],
    weiter: [
      { href: '/nomads/', label: 'Alle Nomads im Vergleich' },
      { href: '/ablauf/', label: 'So läuft ein Ausbau bei uns ab' },
      { href: '/kontakt/', label: 'Kostenrahmen anfragen' },
    ],
  },
];

export const artikelPath = (a: Artikel) => `/ratgeber/${a.slug}/`;
export const datumLang = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
