'use client';
import React from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function ContactCTA() {
  const [sent, setSent] = React.useState(false);

  return (
    <section id="contatti" style={{ position: 'relative', background: 'var(--cream)', padding: 'var(--section-y) 0', overflow: 'hidden' }}>
      <div className="pa-drift" aria-hidden style={{
        position: 'absolute', bottom: -120, left: -120, width: 420, height: 420, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,79,192,0.10), transparent 70%)', pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative', maxWidth: 980, margin: '0 auto', padding: '0 var(--container-pad)' }}>
        <div className="pa-contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
          <Reveal>
            <SectionHeading eyebrow="Partecipa"
              title="Sei un artigiano? Hai un locale sfitto nel centro storico?" titleTone="ink" />
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--text-body)', margin: '20px 0 0' }}>
              PILLAAI ti invita a <strong>Botteghe Aperte — Oria Pop Up Shops</strong>, il progetto
              di rigenerazione urbana e creatività diffusa per l&apos;estate 2026. Hai un talento da
              mostrare o uno spazio da offrire? Unisciti a questa rivoluzione gentile.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--text-muted)', margin: '20px 0 0' }}>
              <i className="bi bi-envelope" style={{ marginRight: 8, color: 'var(--red)' }} />info@pillaai.it
            </p>
          </Reveal>

          <Reveal delay={100} style={{
            background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 32,
            boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-subtle)',
          }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '32px 8px' }}>
                <div style={{ fontSize: 40, color: 'var(--red)', marginBottom: 12 }}><i className="bi bi-check-circle" /></div>
                <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-heading)', margin: '0 0 8px' }}>Grazie!</h3>
                <p style={{ fontFamily: 'var(--font-body)', color: 'var(--text-body)', margin: 0 }}>Ti risponderemo prestissimo.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <Input label="Nome" placeholder="Il tuo nome" required />
                <Input label="Email" type="email" placeholder="nome@email.it" required />
                <Input label="Raccontaci la tua idea" multiline rows={3}
                  placeholder="Un talento da mostrare, uno spazio da offrire…" />
                <Button variant="primary" size="lg" type="submit" style={{ marginTop: 4 }}>Scrivici ora</Button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
