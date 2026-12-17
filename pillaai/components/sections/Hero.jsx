import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { PHOTOS } from '@/lib/site';
import styles from './Hero.module.css';

export function Hero() {
  const p = PHOTOS.hero;
  return (
    <section id="top" className={`${styles.hero} on-night`} aria-labelledby="hero-titolo">
      <div className={styles.media}>
        <Image src={p.src} alt={p.alt} fill priority sizes="100vw" quality={80} className={styles.photo} />
      </div>
      <div className={styles.scrim} aria-hidden />

      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.lemma}>
            <span className={`serif ${styles.word}`}>Pillaai!</span>
            <span className={styles.gram}>esclamazione, dialetto oritano</span>
          </p>
          <p className={styles.def}>Si dice davanti a qualcosa che non ti aspettavi: stupore, incredulità.</p>

          <h1 id="hero-titolo" className={`serif ${styles.title}`}>
            È quello che vogliamo sentir dire in ogni vicolo di Oria.
          </h1>

          <div className={styles.actions}>
            <Button href="#partecipa" variant="rosso">
              Partecipa alla stagione 2027 <Icon name="arrow" size={18} />
            </Button>
            <a href="#stagione" className={`link ${styles.secondary}`}>
              Com&apos;è andato il 2026
            </a>
          </div>
        </div>

        <p className={styles.caption}>Via Roma, Botteghe Aperte 2026</p>
      </div>
    </section>
  );
}
