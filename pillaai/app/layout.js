import { Fraunces, Instrument_Sans } from 'next/font/google';
import { SITE } from '@/lib/site';
import { SEO, jsonLd } from '@/lib/seo';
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

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: SEO.title,
  description: SEO.description,
  applicationName: SITE.name,
  keywords: SEO.keywords,
  authors: [{ name: SITE.legalName, url: SITE.url }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  category: 'cultura',
  alternates: { canonical: '/' },
  formatDetection: { telephone: false, address: false, email: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/img/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/img/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: { url: '/img/apple-touch-icon-pieno.png', sizes: '180x180', type: 'image/png' },
  },
  openGraph: {
    type: 'website',
    url: '/',
    locale: 'it_IT',
    siteName: SITE.name,
    title: SEO.shareTitle,
    description: SEO.shareDescription,
    images: [{ ...SEO.image, type: 'image/jpeg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO.shareTitle,
    description: SEO.shareDescription,
    images: [{ url: SEO.image.url, alt: SEO.image.alt }],
  },
};

export const viewport = {
  themeColor: '#142c55',
  colorScheme: 'light',
};

export default function RootLayout({ children }) {
  return (
    <html lang="it" className={`${fraunces.variable} ${instrument.variable}`}>
      <body>
        <a className="skip-link" href="#contenuto">Vai al contenuto</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
