// Kleine Helfer für strukturierte Daten (schema.org), die Google auswertet.
import { business } from './site';
import type { Qa } from './data/nomads';

export const abs = (path: string) => new URL(path, business.url).href;

export const faqSchema = (faq: Qa[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const serviceSchema = (name: string, description: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: abs(path),
  provider: { '@id': `${business.url}/#business` },
  areaServed: business.areaServed.map((n) => ({ '@type': 'City', name: n })),
});

export const productSchema = (name: string, description: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: `New Nomad ${name}`,
  description,
  url: abs(path),
  brand: { '@type': 'Brand', name: business.name },
  category: 'Expeditionsmobil',
});

export const articleSchema = (headline: string, description: string, path: string, date: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline,
  description,
  datePublished: date,
  dateModified: date,
  inLanguage: 'de',
  mainEntityOfPage: abs(path),
  author: { '@type': 'Person', name: business.owner },
  publisher: { '@id': `${business.url}/#business` },
});
