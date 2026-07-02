'use client';
import React from 'react';
import { Button } from '@/components/ui/Button';

const NAV = [
  { id: 'about', label: 'Chi siamo' },
  { id: 'eventi', label: 'Eventi 2026' },
  { id: 'galleria', label: 'Galleria' },
  { id: 'contatti', label: 'Contatti' },
];

export function Header({ scrolled, onNav }) {
  const [open, setOpen] = React.useState(false);
  const solid = scrolled || open;

  const go = (id) => { setOpen(false); onNav(id); };

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      background: solid ? 'rgba(255,255,255,0.85)' : 'transparent',
      backdropFilter: solid ? 'saturate(160%) blur(14px)' : 'none',
      WebkitBackdropFilter: solid ? 'saturate(160%) blur(14px)' : 'none',
      borderBottom: solid ? '1px solid var(--border-subtle)' : '1px solid transparent',
      boxShadow: solid ? '0 6px 24px rgba(19,18,0,0.06)' : 'none',
      transition: 'background var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
    }}>
      <div style={{
        maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-pad)',
        height: 76, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 16,
      }}>
        {/* Logo: white lockup over the hero, colored brand lockup once solid */}
        <a href="#top" onClick={(e) => { e.preventDefault(); go('top'); }}
          style={{ display: 'flex', alignItems: 'center' }} aria-label="PILLAAI — home">
          <img src={solid ? '/img/logo_sticky.png' : '/img/pill.png'}
            alt="PILLAAI — energia creAttiva"
            style={{ height: solid ? 38 : 46, width: 'auto' }} />
        </a>

        {/* desktop nav */}
        <nav className="pa-desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
          {NAV.map(n => (
            <a key={n.id} href={'#' + n.id}
              onClick={(e) => { e.preventDefault(); go(n.id); }}
              className="pa-navlink"
              style={{
                fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15,
                color: solid ? 'var(--ink)' : '#fff', textDecoration: 'none',
                position: 'relative', paddingBottom: 3,
                textShadow: solid ? 'none' : '0 1px 12px rgba(0,0,0,0.35)',
                transition: 'color var(--dur-base) var(--ease-out)',
              }}>{n.label}</a>
          ))}
          <Button variant="primary" size="sm" as="a" href="#contatti"
            onClick={(e) => { e.preventDefault(); go('contatti'); }}>Partecipa</Button>
        </nav>

        {/* mobile hamburger */}
        <button className="pa-burger" aria-label="Menu" onClick={() => setOpen(o => !o)}
          style={{
            display: 'none', flexDirection: 'column', gap: 5, width: 40, height: 40,
            background: 'none', border: 'none', cursor: 'pointer', padding: 8,
          }}>
          {[0,1,2].map(i => (
            <span key={i} style={{
              height: 2.5, borderRadius: 2, background: solid ? 'var(--ink)' : '#fff',
              transition: 'transform var(--dur-fast), opacity var(--dur-fast)',
              transform: open && i===0 ? 'translateY(7.5px) rotate(45deg)' : open && i===2 ? 'translateY(-7.5px) rotate(-45deg)' : 'none',
              opacity: open && i===1 ? 0 : 1,
            }} />
          ))}
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <nav className="pa-mobile-nav" style={{
          background: 'var(--white)', borderTop: '1px solid var(--border-subtle)',
          padding: '12px var(--container-pad) 24px', display: 'flex', flexDirection: 'column', gap: 4,
        }}>
          {NAV.map(n => (
            <a key={n.id} href={'#' + n.id} onClick={(e) => { e.preventDefault(); go(n.id); }}
              style={{
                fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18,
                color: 'var(--ink)', textDecoration: 'none', padding: '12px 4px',
                borderBottom: '1px solid var(--gray-100)',
              }}>{n.label}</a>
          ))}
          <Button variant="primary" size="md" as="a" href="#contatti" style={{ marginTop: 12 }}
            onClick={(e) => { e.preventDefault(); go('contatti'); }}>Partecipa</Button>
        </nav>
      )}
    </header>
  );
}
