import React from 'react';

/**
 * Badge — small solid colour chip for status / category labels.
 * Tone selects a brand colour; subtle softens it to a tint.
 */
export function Badge({ children, tone = 'red', subtle = false, style = {}, ...rest }) {
  const tones = {
    red:    { solid: 'var(--red)',    tint: 'var(--red-100)',  tintFg: 'var(--red-700)' },
    blue:   { solid: 'var(--blue)',   tint: 'var(--blue-100)', tintFg: 'var(--blue-700)' },
    plum:   { solid: 'var(--plum)',   tint: '#f3dce8',         tintFg: 'var(--plum)' },
    orange: { solid: 'var(--orange)', tint: '#fde3d0',         tintFg: '#b3551a' },
    ink:    { solid: 'var(--ink)',    tint: 'var(--gray-200)', tintFg: 'var(--ink)' },
  }[tone] || {};

  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4em',
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    fontSize: '12px',
    letterSpacing: '0.04em',
    lineHeight: 1,
    padding: '5px 11px',
    borderRadius: 'var(--radius-pill)',
    background: subtle ? tones.tint : tones.solid,
    color: subtle ? tones.tintFg : '#fff',
    ...style,
  };
  return <span style={base} {...rest}>{children}</span>;
}
