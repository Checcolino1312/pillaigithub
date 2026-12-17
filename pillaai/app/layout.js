import { Fraunces, Instrument_Sans } from 'next/font/google';
import { ADI, SITE } from '@/lib/site';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  axes: ['SOFT', 'WONK', 'opsz'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
});

const instrument = Instrument_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-instrument',
  display: 'swap',
});

const description =
  'Pillaai ETS riporta gente, musica e botteghe nel centro storico di Oria: Botteghe Aperte in Via Roma, concerti nel Quartiere Ebraico e nelle corti, feste nei vicoli.';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: 'Pillaai · energia creAttiva nel centro storico di Oria',
  description,
  icons: {
    icon: [
      { url: '/img/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/img/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/img/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Pillaai · energia creAttiva',
    description,
    type: 'website',
    locale: 'it_IT',
    siteName: 'Pillaai',
    images: [{ url: '/img/stagione-2026/galleria-04.jpg', width: 2000, height: 1334, alt: 'Via Roma di sera durante Botteghe Aperte 2026' }],
  },
};

export const viewport = {
  themeColor: '#142c55',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.legalName,
  alternateName: SITE.name,
  url: SITE.url,
  email: SITE.email,
  logo: `${SITE.url}/img/android-chrome-512x512.png`,
  address: { '@type': 'PostalAddress', addressLocality: 'Oria', addressRegion: 'BR', addressCountry: 'IT' },
  sameAs: [SITE.instagram?.url, SITE.facebook].filter(Boolean),
  award: `ADI Design Index ${ADI.anno}, categoria ${ADI.categoria} (${ADI.progetto})`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="it" className={`${fraunces.variable} ${instrument.variable}`}>
      <body>
        <a className="skip-link" href="#contenuto">Vai al contenuto</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
