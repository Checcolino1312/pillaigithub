import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { getInstagramPosts } from '@/lib/instagram';
import { SITE } from '@/lib/site';
import styles from './Instagram.module.css';

// Ultimi post dal profilo Instagram (Behold.so, vedi lib/instagram.js).
// Le copertine arrivano già ridimensionate da Behold: niente doppia ottimizzazione (unoptimized).
// Senza feed configurato mostra solo il link al profilo; senza profilo, nulla.
export async function Instagram() {
  const posts = await getInstagramPosts();
  const ig = SITE.instagram;
  if (!posts.length && !ig) return null;

  const profilo = ig && (
    <a href={ig.url} target="_blank" rel="noopener noreferrer" className={`link ${styles.profile}`}>
      <Icon name="instagram" size={20} />@{ig.handle}
    </a>
  );

  if (!posts.length) {
    return (
      <section id="instagram" className={`${styles.section} ${styles.compact}`} aria-label="Instagram">
        <div className={`wrap ${styles.band}`}>
          <p className={`serif ${styles.bandText}`}>Le serate, le botteghe e le prossime date, giorno per giorno.</p>
          {profilo}
        </div>
      </section>
    );
  }

  return (
    <section id="instagram" className={styles.section} aria-labelledby="instagram-titolo">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="instagram-titolo" className={`serif ${styles.title}`}>
            Dal nostro Instagram
          </h2>
          {profilo}
        </div>

        <ul className={styles.grid}>
          {posts.map((p) => (
            <li key={p.id}>
              <a href={p.permalink} target="_blank" rel="noopener noreferrer" className={styles.post}>
                <span className={styles.cover}>
                  <Image
                    src={p.image.src}
                    alt={p.caption || 'Post Instagram di Pillaai'}
                    width={p.image.width}
                    height={p.image.height}
                    sizes="(max-width: 700px) 78vw, 33vw"
                    unoptimized
                  />
                  {p.isVideo && (
                    <span className={styles.reel}>
                      <Icon name="play" size={18} />
                      <span className="sr-only">Reel</span>
                    </span>
                  )}
                </span>
                {p.caption && <span className={styles.caption}>{p.caption}</span>}
                <span className="sr-only">(apre Instagram in una nuova scheda)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
