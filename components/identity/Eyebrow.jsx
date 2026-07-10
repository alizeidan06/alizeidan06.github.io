import React from 'react';

/**
 * sifr Eyebrow — the small uppercase mono kicker that sits above headlines.
 * Optionally prefixed with the sparkle mark.
 */
export function Eyebrow({ children, mark = true, tone = 'ink', style, ...rest }) {
  const color = tone === 'inverse' ? 'var(--text-on-ink-muted)' : 'var(--ink-600)';
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.55em',
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--fs-eyebrow)',
        fontWeight: 700,
        letterSpacing: 'var(--ls-eyebrow)',
        textTransform: 'uppercase',
        color,
        ...style,
      }}
      {...rest}
    >
      {mark && (
        <span aria-hidden="true" style={{
          width: '0.7em', height: '0.7em', flex: 'none',
          background: tone === 'inverse' ? 'var(--accent)' : 'var(--ink-900)',
          clipPath: 'polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)',
        }} />
      )}
      {children}
    </span>
  );
}
