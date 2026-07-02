'use client';
import React from 'react';

/**
 * Tag — outlined filter / keyword chip with optional active state.
 */
export function Tag({ children, active = false, onClick, style = {}, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const interactive = !!onClick;
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4em',
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    fontSize: '13px',
    lineHeight: 1,
    padding: '7px 15px',
    borderRadius: 'var(--radius-pill)',
    border: `1.5px solid ${active ? 'var(--blue)' : 'var(--border-subtle)'}`,
    background: active ? 'var(--blue)' : (hover && interactive ? 'var(--gray-100)' : 'transparent'),
    color: active ? '#fff' : 'var(--text-body)',
    cursor: interactive ? 'pointer' : 'default',
    transition: 'all var(--dur-fast) var(--ease-out)',
    ...style,
  };
  return (
    <span
      style={base}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
    >
      {children}
    </span>
  );
}
