import React from 'react';

/**
 * SectionHeading — the brand's signature block: a small coloured eyebrow
 * (overline) above a slab-serif title, optionally followed by a lead line.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  eyebrowTone = 'red',
  titleTone = 'plum',
  style = {},
  ...rest
}) {
  const tones = {
    red: 'var(--red)', blue: 'var(--blue)', orange: 'var(--orange)', ink: 'var(--ink)',
  };
  const titleColor = { plum: 'var(--text-heading)', ink: 'var(--ink)', white: 'var(--cream)' }[titleTone] || titleTone;

  return (
    <div style={{ textAlign: align, ...style }} {...rest}>
      {eyebrow && (
        <div style={{
          fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '13px',
          letterSpacing: 'var(--tracking-eyebrow)', textTransform: 'uppercase',
          color: tones[eyebrowTone] || eyebrowTone, marginBottom: '12px',
        }}>{eyebrow}</div>
      )}
      {title && (
        <h2 style={{
          fontFamily: 'var(--font-display)', fontWeight: 700,
          fontSize: 'clamp(1.9rem, 1.2rem + 2.4vw, 2.6rem)', lineHeight: 1.1,
          letterSpacing: '-0.01em', color: titleColor, margin: 0,
        }}>{title}</h2>
      )}
      {lead && (
        <p style={{
          fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '1.2rem',
          lineHeight: 1.5, color: 'var(--text-body)',
          margin: '16px auto 0', maxWidth: align === 'center' ? '60ch' : 'none',
        }}>{lead}</p>
      )}
    </div>
  );
}
