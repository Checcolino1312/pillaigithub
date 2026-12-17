'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import styles from './Header.module.css';

const NAV = [
  { id: 'chi-siamo', label: 'Chi siamo' },
  { id: 'cosa-facciamo', label: 'Cosa facciamo' },
  { id: 'stagione', label: 'Stagione' },
  { id: 'galleria', label: 'Galleria' },
];

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`${styles.header} ${solid || open ? styles.solid : ''} on-night`}>
      <div className={`wrap ${styles.bar}`}>
        <a href="#top" className={styles.logo} onClick={close} aria-label="Pillaai, torna all'inizio">
          <Image src="/img/logo.png" alt="" width={4500} height={1104} priority sizes="160px" />
        </a>

        <nav className={styles.nav} aria-label="Principale">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={styles.navLink}>
              {n.label}
            </a>
          ))}
          <a href="#partecipa" className={styles.cta}>
            Partecipa
          </a>
        </nav>

        <button
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? 'Chiudi il menu' : 'Apri il menu'}</span>
          <Icon name={open ? 'close' : 'menu'} size={26} />
        </button>
      </div>

      <nav
        id="menu-mobile"
        className={`${styles.panel} ${open ? styles.panelOpen : ''}`}
        aria-label="Menu"
        inert={open ? undefined : ''}
        aria-hidden={!open}
      >
        <ul className="wrap">
          {NAV.map((n, i) => (
            <li key={n.id} style={{ '--i': i }}>
              <a href={`#${n.id}`} onClick={close} className="serif">
                {n.label}
              </a>
            </li>
          ))}
          <li style={{ '--i': NAV.length }}>
            <a href="#partecipa" onClick={close} className={`serif ${styles.panelCta}`}>
              Partecipa <Icon name="arrow" size={26} />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
