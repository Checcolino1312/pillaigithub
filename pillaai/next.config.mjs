/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Vecchi indirizzi del sito statico: rimandano alla home (301) per non perdere link e posizionamento.
  async redirects() {
    return ['/index.html', '/index-en.html', '/index.php'].map((source) => ({
      source,
      destination: '/',
      permanent: true,
    }));
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    // Copertine Instagram servite da Behold.so (vedi lib/instagram.js)
    remotePatterns: [
      { protocol: 'https', hostname: 'behold.pictures' },
      { protocol: 'https', hostname: 'cdn2.behold.pictures' },
    ],
  },
};

export default nextConfig;
