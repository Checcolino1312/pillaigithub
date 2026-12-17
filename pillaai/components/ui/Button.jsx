import styles from './Button.module.css';

/**
 * Pulsante Pillaai: rettangolo pieno, angoli quasi vivi, etichetta in sans.
 * variant: 'rosso' (azione principale) | 'notte' | 'chiaro' (su foto o su notte)
 * Con `href` diventa un link.
 */
export function Button({ children, variant = 'rosso', href, className = '', ...rest }) {
  const cls = `${styles.btn} ${styles[variant]} ${className}`.trim();
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
