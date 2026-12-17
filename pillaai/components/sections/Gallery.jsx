'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';
import { GALLERY } from '@/lib/site';
import styles from './Gallery.module.css';

// Ampiezza di ogni foto su 12 colonne: righe da 12, ritmo irregolare.
const SPAN = [7, 5, 4, 4, 4, 5, 7, 6, 6, 4, 4, 4, 7, 5];

export function Gallery() {
  const dialogRef = useRef(null);
  const [active, setActive] = useState(null);
  const n = GALLERY.length;

  const open = (i) => {
    setActive(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const go = useCallback((step) => setActive((a) => (a === null ? a : (a + step + n) % n)), [n]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onClose = () => {
      setActive(null);
      document.body.style.overflow = '';
    };
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    dlg.addEventListener('close', onClose);
    dlg.addEventListener('keydown', onKey);
    return () => {
      dlg.removeEventListener('close', onClose);
      dlg.removeEventListener('keydown', onKey);
    };
  }, [go]);

  useEffect(() => {
    if (active !== null) document.body.style.overflow = 'hidden';
  }, [active]);

  const photo = active !== null ? GALLERY[active] : null;

  return (
    <section id="galleria" className={`${styles.section} on-night`} aria-labelledby="galleria-titolo">
      <div className="wrap">
        <Reveal className={styles.head}>
          <h2 id="galleria-titolo" className={`serif ${styles.title}`}>
            L&apos;estate 2026, da vicino.
          </h2>
          <p className={styles.intro}>
            Botteghe, concerti e feste nei vicoli. Apri una foto per vederla a schermo intero.
          </p>
        </Reveal>

        <ul className={styles.grid}>
          {GALLERY.map((g, i) => (
            <li key={g.src} style={{ '--span': SPAN[i % SPAN.length] }}>
              <button type="button" className={styles.cell} onClick={() => open(i)}>
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes={`(max-width: 700px) 100vw, ${Math.round((SPAN[i % SPAN.length] / 12) * 100)}vw`}
                  className={styles.img}
                />
                <span className="sr-only">Apri la foto ingrandita</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-label="Foto ingrandita"
        onClick={(e) => e.target === dialogRef.current && close()}
      >
        {photo && (
          <figure className={styles.figure}>
            <div className={styles.frame}>
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.w}
                height={photo.h}
                sizes="92vw"
                loading="eager"
                style={{ '--ratio': photo.w / photo.h }}
                className={styles.big}
              />
            </div>
            <figcaption className={styles.caption}>
              <span>{photo.alt}</span>
              <span className={styles.meta}>
                {photo.credit ? `Foto di ${photo.credit} · ` : ''}
                {active + 1} di {n}
              </span>
            </figcaption>
          </figure>
        )}
        <button type="button" className={`${styles.ctrl} ${styles.close}`} onClick={close} autoFocus>
          <Icon name="close" size={24} />
          <span className="sr-only">Chiudi</span>
        </button>
        <button type="button" className={`${styles.ctrl} ${styles.prev}`} onClick={() => go(-1)}>
          <Icon name="prev" size={26} />
          <span className="sr-only">Foto precedente</span>
        </button>
        <button type="button" className={`${styles.ctrl} ${styles.next}`} onClick={() => go(1)}>
          <Icon name="next" size={26} />
          <span className="sr-only">Foto successiva</span>
        </button>
      </dialog>
    </section>
  );
}
