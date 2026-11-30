// Aufbau des Menüs. Header, Handy-Menü und Fußzeile lesen alle aus dieser Datei.
import { nomads, nomadPath } from './data/nomads';
import { leistungen, leistungPath } from './data/leistungen';

export const nomadLinks = nomads.map((n) => ({ href: nomadPath(n), label: n.name, meta: n.meta, tag: n.tag, id: n.id }));
export const leistungLinks = leistungen.map((l) => ({ href: leistungPath(l), label: l.name, text: l.text }));

export const mainNav = [
  { key: 'nomads', href: '/nomads/', label: 'Nomads', panel: true },
  { key: 'leistungen', href: '/leistungen/', label: 'Leistungen', panel: true },
  { key: 'werkstatt', href: '/werkstatt/', label: 'Werkstatt', panel: false },
  { key: 'ratgeber', href: '/ratgeber/', label: 'Ratgeber', panel: false },
  { key: 'ueber-uns', href: '/ueber-uns/', label: 'Über uns', panel: false },
] as const;

export const nomadsExtra = [
  { href: '/nomads/', label: 'Alle Nomads vergleichen' },
  { href: '/nomads/#konfigurator', label: 'Nomad zusammenstellen' },
  { href: '/projekte/', label: 'Prototyp im Bau' },
];
export const leistungenExtra = [
  { href: '/leistungen/', label: 'Alle Leistungen' },
  { href: '/ablauf/', label: 'So läuft ein Ausbau ab' },
  { href: '/van-ausbau-braunschweig/', label: 'Van-Ausbau in Braunschweig' },
];
