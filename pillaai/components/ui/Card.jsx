'use client';
import React from 'react';

/**
 * Card — generic surface container. Default white with soft shadow;
 * `cream` and `ink` give alternate brand surfaces. `hover` adds lift.
 */
export function Card({ children, surface = 'white', hover = false, padded = true, style = {}, ...rest }) {
  const [over, setOver] = React.useState(false);
  const surfaces = {
    white: { bg: 'var(--surface-card)', fg: 'var(--text-body)' },
    cream: { bg: 'var(--surface-cream)', fg: 'var(--text-body)' },
    ink:   { bg: 'var(--surface-ink)',  fg: 'var(--text-on-dark)' },
  }[surface] || {};

  const base = {
    background: surfaces.bg,
    color: surfaces.fg,
    borderRadius: 'var(--radius-md)',
    boxShadow: over && hover ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
    border: surface === 'white' ? '1px solid var(--border-subtle)' : 'none',
    padding: padded ? 'var(--space-6)' : 0,
    transform: over && hover ? 'translateY(-3px)' : 'none',
    transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
    overflow: 'hidden',
    ...style,
  };
  return (
    <div style={base}
      onMouseEnter={() => setOver(true)} onMouseLeave={() => setOver(false)} {...rest}>
      {children}
    </div>
  );
}
