'use client';
import React from 'react';

/**
 * EventCard — the brand's photo-led event tile: a rounded image with a
 * dark protection scrim and overlaid date / title / subtitle, lifting on hover.
 */
export function EventCard({ image, date, title, subtitle, logo, logoAlt, height = 360, onClick, style = {}, ...rest }) {
  const [over, setOver] = React.useState(false);
  return (
    <a
      onClick={onClick}
      style={{
        display: 'block', position: 'relative', height, borderRadius: 'var(--radius-lg)',
        overflow: 'hidden', textDecoration: 'none', cursor: onClick ? 'pointer' : 'default',
        boxShadow: over ? 'var(--shadow-lg)' : 'var(--shadow-md)', ...style,
      }}
      onMouseEnter={() => setOver(true)} onMouseLeave={() => setOver(false)} {...rest}
    >
      <div style={{
        position: 'absolute', inset: 0, backgroundImage: `url(${image})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        transform: over ? 'scale(1.06)' : 'scale(1)',
        transition: 'transform var(--dur-slow) var(--ease-out)',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'var(--photo-scrim)' }} />
      {logo && (
        <div style={{
          position: 'absolute', top: 16, left: 16, background: 'rgba(255,255,255,0.94)',
          borderRadius: 'var(--radius-sm)', padding: '8px 12px', boxShadow: 'var(--shadow-sm)',
          backdropFilter: 'blur(2px)', display: 'flex', alignItems: 'center',
        }}>
          <img src={logo} alt={logoAlt || ''} style={{ height: 30, width: 'auto', display: 'block' }} />
        </div>
      )}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '22px 24px', color: 'var(--cream)' }}>
        {date && (
          <div style={{
            fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '12px',
            letterSpacing: 'var(--tracking-eyebrow)', textTransform: 'uppercase',
            color: '#fff', opacity: 0.9, marginBottom: '6px',
          }}>{date}</div>
        )}
        <h3 style={{
          fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.5rem',
          lineHeight: 1.1, margin: 0, color: '#fff',
        }}>{title}</h3>
        {subtitle && (
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '0.95rem', margin: '6px 0 0',
            color: 'rgba(255,255,255,0.88)',
          }}>{subtitle}</p>
        )}
      </div>
    </a>
  );
}
