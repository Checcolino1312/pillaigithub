import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { ADI, PARTNERS, SITE } from '@/lib/site';
import styles from './Footer.module.css';

const NAV = [
  ['chi-siamo', 'Chi siamo'],
  ['cosa-facciamo', 'Cosa facciamo'],
  ['selezione', 'ADI Design Index'],
  ['stagione', 'Stagione'],
  ['galleria', 'Galleria'],
  ['partecipa', 'Partecipa'],
];

export function Footer() {
  const social = [
    SITE.instagram && { name: 'instagram', label: `Instagram @${SITE.instagram.handle}`, url: SITE.instagram.url },
    SITE.facebook && { name: 'facebook', label: 'Facebook', url: SITE.facebook },
  ].filter(Boolean);

  return (
    <footer className={`${styles.footer} on-night`}>
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Image src="/img/pill.png" alt="Pillaai" width={2465} height={2124} sizes="220px" className={styles.logo} />
            <p className={`serif ${styles.motto}`}>energia creAttiva</p>
            <a href="#selezione" className={styles.adi}>
              <Image src={ADI.logo.src} alt={ADI.logo.alt} width={ADI.logo.w} height={ADI.logo.h} sizes="140px" />
              <span className="sr-only">: Botteghe Aperte, {ADI.categoria}, {ADI.anno}</span>
            </a>
          </div>

          <div className={styles.cols}>
            <div>
              <h2 className={styles.colHead}>Pillaai ETS</h2>
              <ul className={styles.links}>
                <li>{SITE.city}, Puglia</li>
                <li>
                  <a href={`mailto:${SITE.email}`} className={styles.iconLink}>
                    <Icon name="mail" size={18} />
                    {SITE.email}
                  </a>
                </li>
                {social.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className={styles.iconLink}>
                      <Icon name={s.name} size={18} />
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label="Pagina">
              <h2 className={styles.colHead}>Nella pagina</h2>
              <ul className={styles.links}>
                {NAV.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`}>{label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className={styles.colHead}>Con il sostegno di</h2>
              <ul className={styles.partners}>
                {PARTNERS.map((p) => (
                  <li key={p.name}>
                    <Image src={p.logo} alt={p.name} width={p.width} height={p.height} sizes="160px" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Pillaai ETS</p>
          <p>
            Identità visiva e sito:{' '}
            <a href="https://www.oraspot.it/portfolio/pillaai/" target="_blank" rel="noopener noreferrer" className="link">
              Oraspot creative factory
            </a>
            . Foto: Oraspot e Debora Mele.
          </p>
        </div>
      </div>
    </footer>
  );
}
