import { SITE } from '@/lib/site';
import { SEO } from '@/lib/seo';

export default function manifest() {
  return {
    name: `${SITE.legalName} · energia creAttiva`,
    short_name: SITE.name,
    description: SEO.description,
    lang: 'it',
    start_url: '/',
    display: 'standalone',
    background_color: '#f4ede1',
    theme_color: '#142c55',
    icons: [
      { src: '/img/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/img/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
      { src: '/img/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
