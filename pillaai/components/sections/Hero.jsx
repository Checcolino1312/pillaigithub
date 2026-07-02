'use client';
import React from 'react';
import { Button } from '@/components/ui/Button';

export function Hero({ onNav }) {
  return (
    <section id="top" style={{
      position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', overflow: 'hidden',
    }}>
      {/* photo */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(/img/home_1.jpg)', backgroundSize: 'cover', backgroundPosition: 'center',
        transform: 'scale(1.04)',
      }} />
      {/* dark scrim for legibility */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(19,18,0,0.55)' }} />

      <div style={{
        position: 'relative', textAlign: 'center', color: '#fff',
        padding: '90px var(--container-pad) 40px', maxWidth: 880,
      }}>
        <img src="/img/pill.png" alt="PILLAAI"
          className="pa-hero-logo"
          style={{ width: 'min(72vw, 440px)', height: 'auto', marginBottom: 18 }} />

        <p style={{
          fontFamily: 'var(--font-script)', fontWeight: 700, color: 'var(--cream)',
          fontSize: 'clamp(1.8rem, 1.2rem + 3vw, 2.8rem)', lineHeight: 1, margin: '0 0 22px',
        }}>energia creAttiva</p>

        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 'clamp(1.05rem, 0.9rem + 0.9vw, 1.35rem)',
          lineHeight: 1.55, color: 'rgba(255,255,255,0.92)', maxWidth: 620, margin: '0 auto 32px',
        }}>
          Ridiamo voce, luce ed energia ai luoghi e alle persone che custodiscono
          la bellezza nascosta del nostro territorio.
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button variant="primary" size="lg" as="a" href="#eventi"
            onClick={(e) => { e.preventDefault(); onNav('eventi'); }}>Gli eventi 2026</Button>
          <Button variant="outline" size="lg" as="a" href="#about"
            onClick={(e) => { e.preventDefault(); onNav('about'); }}
            style={{ color: '#fff', borderColor: '#fff' }}>Scopri chi siamo</Button>
        </div>
      </div>

      <button onClick={() => onNav('about')} aria-label="Scorri" style={{
        position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)',
        background: 'none', border: 'none', cursor: 'pointer',
        color: 'rgba(255,255,255,0.8)', fontSize: 22,
      }}>
        <i className="bi bi-chevron-down pa-bounce" />
      </button>
    </section>
  );
}
