import React from 'react';

/**
 * sifr Badge — compact status/label pill. `signal` is the lime emphasis badge;
 * `solid` is ink; `outline` is hairline; semantic tones for UI states.
 */
export function Badge({ children, variant = 'outline', size = 'md', style, ...rest }) {
  const sizes = {
    sm: { fontSize: '0.6875rem', padding: '0.15rem 0.5rem' },
    md: { fontSize: '0.6875rem', padding: '0.25rem 0.6rem' },
  };
  const variants = {
    signal:  { background: 'var(--accent)', color: 'var(--accent-on)', border: '1.5px solid var(--ink-900)' },
    solid:   { background: 'var(--ink-900)', color: 'var(--paper)', border: '1.5px solid var(--ink-900)' },
    outline: { background: 'transparent', color: 'var(--ink-800)', border: '1.5px solid var(--ink-200)' },
    positive:{ background: 'rgba(47,191,113,0.14)', color: '#1B7D4A', border: '1.5px solid rgba(47,191,113,0.4)' },
    negative:{ background: 'rgba(229,72,77,0.12)', color: '#B4282C', border: '1.5px solid rgba(229,72,77,0.4)' },
  };
  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.35em',
        fontFamily: 'var(--font-mono)', fontWeight: 700,
        fontSize: sizes[size].fontSize, letterSpacing: '0.08em',
        textTransform: 'uppercase', lineHeight: 1.4,
        padding: sizes[size].padding, borderRadius: 'var(--radius-pill)',
        whiteSpace: 'nowrap',
        ...variants[variant], ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
