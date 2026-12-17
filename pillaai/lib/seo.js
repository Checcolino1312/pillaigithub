// SEO e AI-SEO: testi di presentazione e dati strutturati (schema.org) in un posto solo.
// Tutto viene dai dati del sito (lib/site.js, lib/eventi.js): aggiornando quelli,
// si aggiornano anche Google, le anteprime dei link e i testi per le AI.

import { ADI, PARTNERS, SITE } from './site';
import { EVENTI, FORMATI } from './eventi';

export const SEO = {
  title: 'Pillaai · energia creAttiva nel centro storico di Oria',
  // circa 155 caratteri: è il testo che Google e le anteprime mostrano sotto il titolo
  description:
    'Pillaai ETS riaccende il centro storico di Oria: Botteghe Aperte in Via Roma, concerti nel Quartiere Ebraico e nelle corti, feste nei vicoli.',
  shareTitle: 'Pillaai · energia creAttiva a Oria',
  shareDescription:
    'Botteghe Aperte in Via Roma, musica nei luoghi nascosti, feste nei vicoli. Un’associazione che riporta gente nel centro storico di Oria.',
  image: {
    url: '/img/og-pillaai.jpg',
    width: 1200,
    height: 630,
    alt: 'Logo Pillaai sopra Via Roma a Oria, di sera, piena di gente durante Botteghe Aperte',
  },
  keywords: [
    'Pillaai',
    'Pillaai ETS',
    'Oria',
    'centro storico di Oria',
    'Botteghe Aperte',
    'Oria Pop Up Shops',
    "Tutta un'altra musica",
    'Ahperò',
    'rigenerazione urbana',
    'eventi Oria',
    'Via Roma Oria',
    'Quartiere Ebraico Oria',
    'ADI Design Index 2026',
  ],
};

const ORG_ID = `${SITE.url}/#organizzazione`;
const SITE_ID = `${SITE.url}/#sito`;
const PAGE_ID = `${SITE.url}/#pagina`;

const ORIA = {
  '@type': 'PostalAddress',
  addressLocality: 'Oria',
  addressRegion: 'BR',
  postalCode: '72024',
  addressCountry: 'IT',
};

/** Ultima domenica del mese (mese 0-11), per l'ora legale europea. */
function ultimaDomenica(anno, mese) {
  const d = new Date(Date.UTC(anno, mese + 1, 0));
  d.setUTCDate(d.getUTCDate() - d.getUTCDay());
  return d;
}

/** Fuso italiano per una data AAAA-MM-GG: +02:00 con l'ora legale, +01:00 altrimenti. */
function fusoItalia(iso) {
  const [y, m, g] = iso.split('-').map(Number);
  const giorno = new Date(Date.UTC(y, m - 1, g));
  const legale = giorno >= ultimaDomenica(y, 2) && giorno < ultimaDomenica(y, 9);
  return legale ? '+02:00' : '+01:00';
}

function evento(e) {
  return {
    '@type': 'Event',
    '@id': `${SITE.url}/#evento-${e.id}`,
    name: e.titolo,
    description: e.sottotitolo,
    startDate: `${e.data}T${e.ora || '00:00'}:00${fusoItalia(e.data)}`,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: `${e.luogo}, Oria`, address: ORIA },
    organizer: { '@id': ORG_ID },
    about: FORMATI[e.formato],
    image: `${SITE.url}${SEO.image.url}`,
    inLanguage: 'it',
  };
}

export function jsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NGO',
        '@id': ORG_ID,
        name: SITE.legalName,
        alternateName: SITE.name,
        description:
          'Associazione del terzo settore che rigenera il centro storico di Oria con botteghe temporanee nei locali sfitti, concerti nei luoghi nascosti e feste di strada.',
        url: SITE.url,
        email: SITE.email,
        logo: { '@type': 'ImageObject', url: `${SITE.url}/img/android-chrome-512x512.png`, width: 512, height: 512 },
        image: `${SITE.url}${SEO.image.url}`,
        slogan: 'energia creAttiva',
        address: ORIA,
        areaServed: { '@type': 'City', name: 'Oria', containedInPlace: { '@type': 'AdministrativeArea', name: 'Provincia di Brindisi' } },
        knowsAbout: ['rigenerazione urbana', 'centro storico di Oria', 'botteghe temporanee', 'musica dal vivo', 'feste di strada'],
        sameAs: [SITE.instagram?.url, SITE.facebook].filter(Boolean),
        award: `ADI Design Index ${ADI.anno}, categoria ${ADI.categoria} (${ADI.progetto})`,
        sponsor: PARTNERS.map((p) => ({ '@type': 'Organization', name: p.name })),
      },
      {
        '@type': 'WebSite',
        '@id': SITE_ID,
        url: SITE.url,
        name: SITE.name,
        inLanguage: 'it',
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'WebPage',
        '@id': PAGE_ID,
        url: SITE.url,
        name: SEO.title,
        description: SEO.description,
        inLanguage: 'it',
        isPartOf: { '@id': SITE_ID },
        about: { '@id': ORG_ID },
        primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE.url}${SEO.image.url}`, width: 1200, height: 630 },
      },
      ...EVENTI.map(evento),
    ],
  };
}
