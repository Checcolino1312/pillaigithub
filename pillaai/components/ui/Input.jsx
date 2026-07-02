'use client';
import React from 'react';

/**
 * Input — labelled text field with brand focus ring.
 * Supports textarea via multiline.
 */
export function Input({
  label,
  id,
  multiline = false,
  rows = 4,
  hint,
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fieldId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  const field = {
    width: '100%',
    fontFamily: 'var(--font-body)',
    fontSize: '15px',
    color: 'var(--ink)',
    background: 'var(--white)',
    border: `1.5px solid ${focus ? 'var(--blue)' : 'var(--border-subtle)'}`,
    borderRadius: 'var(--radius-sm)',
    padding: '12px 14px',
    outline: 'none',
    boxShadow: focus ? 'var(--shadow-focus)' : 'none',
    transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
    boxSizing: 'border-box',
    resize: multiline ? 'vertical' : undefined,
    ...style,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {label && (
        <label htmlFor={fieldId} style={{
          fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '13px', color: 'var(--ink)',
        }}>{label}</label>
      )}
      {multiline
        ? <textarea id={fieldId} rows={rows} style={field}
            onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} {...rest} />
        : <input id={fieldId} style={field}
            onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} {...rest} />}
      {hint && <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{hint}</span>}
    </div>
  );
}
