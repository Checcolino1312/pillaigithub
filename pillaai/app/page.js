import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import { Manifesto } from '@/components/sections/Manifesto';
import { Formats } from '@/components/sections/Formats';
import { Selezione } from '@/components/sections/Selezione';
import { Stagione } from '@/components/sections/Stagione';
import { Gallery } from '@/components/sections/Gallery';
import { Instagram } from '@/components/sections/Instagram';
import { Partecipa } from '@/components/sections/Partecipa';
import { Footer } from '@/components/sections/Footer';

// Il feed Instagram si aggiorna al massimo una volta l'ora.
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenuto">
        <Hero />
        <Manifesto />
        <Formats />
        <Selezione />
        <Stagione />
        <Gallery />
        <Instagram />
        <Partecipa />
      </main>
      <Footer />
    </>
  );
}
