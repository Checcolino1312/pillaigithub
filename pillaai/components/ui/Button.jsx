'use client';
import React from 'react';

/**
 * PILLAAI Button — pill-shaped, slab-serif label, solid brand colour.
 * Variants map to the brand primaries (red / blue) plus outline & ghost.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  as = 'button',
  disabled = false,
  iconStart = null,
  iconEnd = null,
  style = {},
  ...rest
}) {
  const palette = {
    primary:   { bg: 'var(--red)',  fg: '#fff', bd: 'transparent', hbg: 'var(--red-700)' },
    secondary: { bg: 'var(--blue)', fg: '#fff', bd: 'transparent', hbg: 'var(--blue-700)' },
    outline:   { bg: 'transparent', fg: 'var(--ink)', bd: 'var(--ink)', hbg: 'var(--ink)', hfg: 'var(--cream)' },
    ghost:     { bg: 'transparent', fg: 'var(--blue)', bd: 'transparent', hbg: 'var(--blue-100)' },
  }[variant] || {};

  const sizing = {
    sm: { pad: '8px 18px', fs: '13px' },
    md: { pad: '13px 28px', fs: '15px' },
    lg: { pad: '17px 38px', fs: '17px' },
  }[size] || {};

  const [hover, setHover] = React.useState(false);
  const Tag = as;

  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.55em',
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    fontSize: sizing.fs,
    letterSpacing: '0.01em',
    lineHeight: 1,
    padding: sizing.pad,
    borderRadius: 'var(--radius-pill)',
    border: `2px solid ${palette.bd}`,
    background: hover && !disabled ? (palette.hbg || palette.bg) : palette.bg,
    color: hover && palette.hfg && !disabled ? palette.hfg : palette.fg,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    textDecoration: 'none',
    transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)',
    transform: hover && !disabled ? 'translateY(-1px)' : 'none',
    ...style,
  };

  return (
    <Tag
      style={base}
      disabled={as === 'button' ? disabled : undefined}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
    >
      {iconStart}
      {children}
      {iconEnd}
    </Tag>
  );
}
