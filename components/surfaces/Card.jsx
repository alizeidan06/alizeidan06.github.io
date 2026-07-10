import React from 'react';

/**
 * sifr Card — flat paper surface with structural ink border. The `block`
 * variant carries the signature hard offset shadow; `ink` is the dark callout.
 */
export function Card({ children, variant = 'default', interactive = false, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const variants = {
    default: {
      background: 'var(--surface-card)',
      border: '1.5px solid var(--border-hairline)',
      color: 'var(--text-body)',
      boxShadow: 'var(--shadow-card)',
    },
    block: {
      background: 'var(--surface-card)',
      border: 'var(--border-w-2) solid var(--ink-900)',
      color: 'var(--text-body)',
      boxShadow: 'var(--shadow-block)',
    },
    ink: {
      background: 'var(--surface-ink)',
      border: 'var(--border-w-2) solid var(--ink-900)',
      color: 'var(--text-on-ink-strong)',
      boxShadow: 'none',
    },
    flat: {
      background: 'var(--surface-sunken)',
      border: '1.5px solid transparent',
      color: 'var(--text-body)',
      boxShadow: 'none',
    },
  };
  const dyn = {};
  if (interactive && hover) {
    if (variant === 'block') { dyn.transform = 'translate(-2px,-2px)'; dyn.boxShadow = '7px 7px 0 var(--ink-900)'; }
    else { dyn.transform = 'translateY(-2px)'; dyn.borderColor = 'var(--ink-900)'; }
  }
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        borderRadius: 'var(--radius-3)',
        padding: 'var(--space-6)',
        transition: 'transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out)',
        cursor: interactive ? 'pointer' : 'default',
        boxSizing: 'border-box',
        ...variants[variant], ...dyn, ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
