import './globals.css';

export const metadata = {
  metadataBase: new URL('https://pillaai.it'),
  title: 'PILLAAI — Energia creAttiva',
  description:
    'PILLAAI è un progetto culturale e di rigenerazione urbana per il centro storico di Oria. Ridiamo voce, luce ed energia ai luoghi e alle persone che custodiscono la bellezza nascosta del nostro territorio.',
  icons: {
    icon: '/img/favicon-32x32.png',
    apple: '/img/apple-touch-icon.png',
  },
  openGraph: {
    title: 'PILLAAI — Energia creAttiva',
    description:
      'Una rete di persone e idee per far rinascere la bellezza nascosta di Oria.',
    type: 'website',
    locale: 'it_IT',
    images: ['/img/home_1.jpg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
