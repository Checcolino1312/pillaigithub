import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';

export function About() {
  return (
    <section id="about" style={{ position: 'relative', background: 'var(--white)', padding: 'var(--section-y) 0 var(--section-y-sm)', overflow: 'hidden' }}>
      {/* soft brand accent blob */}
      <div className="pa-drift" aria-hidden style={{
        position: 'absolute', top: -80, right: -120, width: 420, height: 420, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(251,51,61,0.10), transparent 70%)', pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative', maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-pad)' }}>
        <div className="pa-about-grid" style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center',
        }}>
          {/* media */}
          <Reveal style={{ position: 'relative' }}>
            <img src="/img/home_2.jpg" alt="Oria"
              style={{ width: '100%', borderRadius: 'var(--radius-lg)', display: 'block', boxShadow: 'var(--shadow-md)' }} />
            <img src="/img/home_1.jpg" alt=""
              className="pa-about-inset"
              style={{
                position: 'absolute', right: -28, bottom: -36, width: '52%',
                borderRadius: 'var(--radius-md)', border: '6px solid var(--white)',
                boxShadow: 'var(--shadow-lg)',
              }} />
          </Reveal>
          {/* copy */}
          <Reveal delay={100}>
            <SectionHeading eyebrow="Chi siamo"
              title="Energia creAttiva per far rinascere la bellezza" />
            <p style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '1.2rem', lineHeight: 1.5, color: 'var(--ink)', margin: '20px 0 14px' }}>
              Una rete di persone e idee che si muove per dare nuova luce a luoghi, storie e sogni.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.7, color: 'var(--text-body)', margin: '0 0 14px' }}>
              PILLAAI è un progetto nato da un&apos;intuizione semplice ma potente. Siamo una rete di
              professionisti, artisti, artigiani e sognatori che credono in un futuro fatto di
              collaborazione, creatività e rinascita condivisa.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.7, color: 'var(--text-body)', margin: 0 }}>
              Vogliamo rigenerare spazi dimenticati, dare nuova vita alle botteghe storiche e
              sostenere chi ha il coraggio di creare.
            </p>
          </Reveal>
        </div>

        {/* partners */}
        <Reveal delay={60} style={{ marginTop: 96 }}>
          <p style={{
            textAlign: 'center', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13,
            letterSpacing: 'var(--tracking-eyebrow)', textTransform: 'uppercase', color: 'var(--text-muted)',
            marginBottom: 28,
          }}>I nostri partner</p>
          <div className="pa-partner-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: 720, margin: '0 auto' }}>
            <Card surface="cream" hover style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 12 }}>
              <img src="/img/erainvest.png" alt="Erainvest" style={{ maxHeight: 60, width: 'auto', maxWidth: '80%' }} />
              <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted)' }}>Partner ufficiale di PILLAAI.</p>
            </Card>
            <Card surface="cream" hover style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 12 }}>
              <img src="/img/canana.png" alt="Canana" style={{ maxHeight: 60, width: 'auto', maxWidth: '80%' }} />
              <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted)' }}>Partner ufficiale di PILLAAI.</p>
            </Card>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
