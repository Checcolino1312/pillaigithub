import Image from 'next/image';
import { Reveal } from '@/components/ui/Reveal';
import { ADI } from '@/lib/site';
import styles from './Selezione.module.css';

export function Selezione() {
  return (
    <section id="selezione" className={`${styles.section} on-night`} aria-labelledby="selezione-titolo">
      <div className={`wrap ${styles.grid}`}>
        <Reveal className={styles.plateWrap}>
          <a href={ADI.url} target="_blank" rel="noopener noreferrer" className={styles.plate}>
            <Image src={ADI.logo.src} alt={ADI.logo.alt} width={ADI.logo.w} height={ADI.logo.h} sizes="(max-width: 900px) 70vw, 320px" />
            <span className="sr-only">(sito ADI, si apre in una nuova scheda)</span>
          </a>
        </Reveal>

        <div className={styles.copy}>
          <Reveal>
            <p className={styles.label}>ADI Design Index {ADI.anno}</p>
            <h2 id="selezione-titolo" className={`serif ${styles.title}`}>
              Botteghe Aperte è nell&apos;ADI Design Index {ADI.anno}.
            </h2>
            <p className={styles.lead}>
              La selezione annuale del design italiano ha scelto il nostro progetto nella categoria{' '}
              <em>{ADI.categoria}</em>.
            </p>
          </Reveal>

          <Reveal delay={90}>
            <p className={styles.text}>
              L&apos;ADI Design Index è curato dall&apos;Associazione per il Disegno Industriale, la stessa che assegna il
              Compasso d&apos;Oro: è la preselezione da cui escono i candidati al premio. Per noi vuol dire che riaprire le
              vetrine sfitte di Via Roma è stato riconosciuto come un progetto di design a tutti gli effetti.
            </p>
            <p className={styles.text}>
              È un risultato che appartiene a tutta la rete: agli artigiani e ai creativi che hanno aperto le botteghe, a
              chi ha prestato i locali, a chi è venuto a vederle.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <dl className={styles.facts}>
              <div>
                <dt>Progetto</dt>
                <dd>{ADI.progetto}</dd>
              </div>
              <div>
                <dt>Categoria</dt>
                <dd>{ADI.categoria}</dd>
              </div>
              <div>
                <dt>Selezione</dt>
                <dd>ADI Design Index {ADI.anno}</dd>
              </div>
              <div>
                <dt>Di</dt>
                <dd>
                  Pillaai ETS,{' '}
                  <a
                    href="https://www.oraspot.it/portfolio/pillaai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    Oraspot Creative Factory
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
