'use client';
import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

const PHOTOS = [
  '/img/gallery/1.jpg',
  '/img/gallery/3.jpg',
  '/img/gallery/4.jpg',
  '/img/gallery/5.jpg',
  '/img/eventi/evento1.jpg',
];

export function Gallery() {
  const [active, setActive] = React.useState(null); // index or null

  const close = () => setActive(null);
  const prev = (e) => { e.stopPropagation(); setActive(a => (a + PHOTOS.length - 1) % PHOTOS.length); };
  const next = (e) => { e.stopPropagation(); setActive(a => (a + 1) % PHOTOS.length); };

  return (
    <section id="galleria" style={{ background: 'var(--ink)', padding: 'var(--section-y) 0' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-pad)' }}>
        <Reveal>
          <SectionHeading align="center" eyebrow="Eventi passati" title="Galleria fotografica"
            titleTone="white" eyebrowTone="orange"
            lead="Un percorso emozionale tra le vie di Oria, guidato dalle note e dal silenzio." />
        </Reveal>
        <Reveal delay={80} className="pa-gallery-grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gridAutoRows: '150px', gap: 14, marginTop: 44,
        }}>
          {PHOTOS.map((src, i) => (
            <button key={src} onClick={() => setActive(i)}
              className="pa-gallery-cell"
              style={{
                border: 'none', padding: 0, cursor: 'pointer', borderRadius: 'var(--radius-md)',
                overflow: 'hidden', backgroundImage: `url(${src})`, backgroundSize: 'cover',
                backgroundPosition: 'center',
                gridColumn: i === 0 ? 'span 3' : i === 1 ? 'span 3' : 'span 2',
                gridRow: i === 0 ? 'span 2' : 'span 1',
              }} />
          ))}
        </Reveal>
      </div>

      {active !== null && (
        <div onClick={close} style={{
          position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(10,10,4,0.92)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
        }}>
          <button onClick={close} aria-label="Chiudi" style={{
            position: 'absolute', top: 22, right: 26, background: 'none', border: 'none',
            color: '#fff', fontSize: 30, cursor: 'pointer', lineHeight: 1,
          }}><i className="bi bi-x-lg" /></button>
          <button onClick={prev} aria-label="Precedente" style={navBtn('left')}><i className="bi bi-chevron-left" /></button>
          <img src={PHOTOS[active]} alt="" style={{
            maxWidth: '90vw', maxHeight: '84vh', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)',
          }} />
          <button onClick={next} aria-label="Successivo" style={navBtn('right')}><i className="bi bi-chevron-right" /></button>
        </div>
      )}
    </section>
  );
}

function navBtn(side) {
  return {
    position: 'absolute', [side]: 18, top: '50%', transform: 'translateY(-50%)',
    width: 52, height: 52, borderRadius: '50%', border: 'none',
    background: 'rgba(255,255,255,0.14)', color: '#fff', fontSize: 22, cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  };
}
