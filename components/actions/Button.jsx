import React from 'react';

/**
 * sifr Button — direct-response CTA. The primary variant is the signal-lime
 * block button with the signature hard offset shadow; on hover it lifts into
 * the block, on press it sits down into it.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft = null,
  iconRight = null,
  full = false,
  disabled = false,
  type = 'button',
  onClick,
  style,
  ...rest
}) {
  const sizes = {
    sm: { fontSize: '0.8125rem', padding: '0.5rem 0.9rem', gap: '0.4rem' },
    md: { fontSize: '0.9375rem', padding: '0.75rem 1.4rem', gap: '0.5rem' },
    lg: { fontSize: '1.0625rem', padding: '1rem 1.9rem', gap: '0.6rem' },
  };

  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: sizes[size].gap,
    fontSize: sizes[size].fontSize,
    fontFamily: 'var(--font-sans)',
    fontWeight: 700,
    lineHeight: 1,
    letterSpacing: '0.01em',
    padding: sizes[size].padding,
    width: full ? '100%' : 'auto',
    borderRadius: 'var(--radius-2)',
    border: 'var(--border-w-2) solid var(--ink-900)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out), background var(--dur) var(--ease-out)',
    whiteSpace: 'nowrap',
    textDecoration: 'none',
    boxSizing: 'border-box',
  };

  const variants = {
    primary: {
      background: 'var(--accent)',
      color: 'var(--accent-on)',
      boxShadow: 'var(--shadow-block-sm)',
    },
    ink: {
      background: 'var(--ink-900)',
      color: 'var(--paper)',
      boxShadow: 'var(--shadow-block-sm)',
      borderColor: 'var(--ink-900)',
    },
    outline: {
      background: 'transparent',
      color: 'var(--ink-900)',
      boxShadow: 'none',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--ink-900)',
      border: 'var(--border-w-2) solid transparent',
      boxShadow: 'none',
    },
  };

  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);

  const hasBlock = variant === 'primary' || variant === 'ink';
  const dynamic = {};
  if (!disabled && hasBlock) {
    if (press) {
      dynamic.transform = 'translate(3px,3px)';
      dynamic.boxShadow = '0 0 0 var(--ink-900)';
    } else if (hover) {
      dynamic.transform = 'translate(-1px,-1px)';
      dynamic.boxShadow = '4px 4px 0 var(--ink-900)';
    }
  }
  if (!disabled && hover && variant === 'primary') dynamic.background = 'var(--accent-hover)';
  if (!disabled && hover && variant === 'outline') dynamic.background = 'var(--paper-sunken)';
  if (!disabled && hover && variant === 'ghost') dynamic.background = 'var(--paper-sunken)';

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      style={{ ...base, ...variants[variant], ...dynamic, ...style }}
      {...rest}
    >
      {iconLeft}
      <span>{children}</span>
      {iconRight}
    </button>
  );
}
