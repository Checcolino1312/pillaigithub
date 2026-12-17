'use client';
import { useEffect, useState } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { EVENTI, FORMATI, dividiEventi, formatData } from '@/lib/eventi';
import { SITE } from '@/lib/site';
import styles from './Stagione.module.css';

function Programma({ eventi, prossimi = false }) {
  return (
    <ol className={`${styles.programma} ${prossimi ? styles.prossimi : ''}`}>
      {eventi.map((e) => {
        const d = formatData(e.data);
        return (
          <li key={e.id} className={styles.riga}>
            <p className={styles.data}>
              <span className={`serif ${styles.giorno}`}>{d.giorno}</span>
              <span className={styles.mese}>
                {d.mese} <span className={styles.settimana}>{d.settimana}</span>
              </span>
            </p>
            <div className={styles.evento}>
              <h4 className={`serif ${styles.titolo}`}>{e.titolo}</h4>
              <p className={styles.sottotitolo}>{e.sottotitolo}</p>
            </div>
            <dl className={styles.info}>
              <div>
                <dt className="sr-only">Luogo</dt>
                <dd>
                  <Icon name="pin" size={16} /> {e.luogo}
                </dd>
              </div>
              <div>
                <dt className="sr-only">Ora</dt>
                <dd>
                  <Icon name="clock" size={16} /> ore {e.ora}
                </dd>
              </div>
              <div>
                <dt className="sr-only">Formato</dt>
                <dd className={styles.formato}>{FORMATI[e.formato]}</dd>
              </div>
            </dl>
          </li>
        );
      })}
    </ol>
  );
}

export function Stagione() {
  // "oggi" si calcola nel browser: la pagina è statica e la data cambia.
  const [diviso, setDiviso] = useState(null);
  useEffect(() => setDiviso(dividiEventi(new Date())), []);

  const prossimi = diviso?.prossimi ?? [];
  const passati = diviso ? [...diviso.passati].filter((e) => e.data.startsWith('2026')) : EVENTI.filter((e) => e.data.startsWith('2026'));
  const ig = SITE.instagram;

  return (
    <section id="stagione" className={styles.section} aria-labelledby="stagione-titolo">
      <div className="wrap">
        <Reveal className={styles.head}>
          <h2 id="stagione-titolo" className={`serif ${styles.title}`}>
            La stagione
          </h2>
        </Reveal>

        {/* Prossimi appuntamenti, oppure la stagione che si sta preparando */}
        <div className={styles.next} aria-live="polite">
          {diviso && prossimi.length > 0 && (
            <Reveal>
              <h3 className={styles.subTitle}>Prossimi appuntamenti</h3>
              <Programma eventi={prossimi} prossimi />
            </Reveal>
          )}

          {diviso && prossimi.length === 0 && (
            <Reveal className={styles.prep}>
              <p className={`serif ${styles.prepAnno}`} aria-hidden>
                2027
              </p>
              <div>
                <h3 className={`serif ${styles.prepTitle}`}>La stagione 2027 è in preparazione.</h3>
                <p className={styles.prepText}>
                  Stiamo mettendo insieme il calendario della prossima estate. Se hai un locale da riaprire, un&apos;idea
                  per una serata o qualcosa da portare in strada, è il momento giusto per dircelo.
                </p>
                <div className={styles.prepActions}>
                  <Button href="#partecipa" variant="chiaro">
                    Proponi un&apos;idea <Icon name="arrow" size={18} />
                  </Button>
                  {ig && (
                    <a href={ig.url} className="link" target="_blank" rel="noopener noreferrer">
                      Le date usciranno prima su Instagram
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          )}
        </div>

        {/* Archivio 2026 */}
        <Reveal className={styles.archivio}>
          <h3 className={styles.subTitle}>
            Stagione 2026, com&apos;è andata <span className={styles.count}>{passati.length} appuntamenti</span>
          </h3>
          <Programma eventi={passati} />
        </Reveal>
      </div>
    </section>
  );
}
