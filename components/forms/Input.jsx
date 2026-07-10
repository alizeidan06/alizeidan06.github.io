import React from 'react';

/**
 * sifr Input — text field with mono label, hairline border, lime focus ring.
 * Pairs with the Button for lead-capture forms.
 */
export function Input({
  label, hint, error, type = 'text', tone = 'ink', id, style, ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const inverse = tone === 'inverse';
  const fieldId = id || (label ? `in-${String(label).toLowerCase().replace(/\s+/g, '-')}` : undefined);
  const borderColor = error
    ? 'var(--negative)'
    : focus ? (inverse ? 'var(--signal-500)' : 'var(--ink-900)') : (inverse ? 'var(--border-on-ink)' : 'var(--border-hairline)');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', width: '100%', ...style }}>
      {label && (
        <label htmlFor={fieldId} style={{
          fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-eyebrow)', fontWeight: 700,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          color: inverse ? 'var(--text-on-ink-muted)' : 'var(--ink-600)',
        }}>{label}</label>
      )}
      <input
        id={fieldId}
        type={type}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          fontFamily: 'var(--font-sans)', fontSize: '1rem', fontWeight: 500,
          color: inverse ? 'var(--paper)' : 'var(--ink-900)',
          background: inverse ? 'var(--surface-ink-raised)' : 'var(--paper-raised)',
          padding: '0.8rem 1rem',
          border: `1.5px solid ${borderColor}`,
          borderRadius: 'var(--radius-2)',
          outline: 'none',
          boxShadow: focus ? '0 0 0 3px rgba(200,245,66,0.45)' : 'none',
          transition: 'border-color var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out)',
          boxSizing: 'border-box', width: '100%',
        }}
        {...rest}
      />
      {(hint || error) && (
        <span style={{
          fontFamily: 'var(--font-sans)', fontSize: '0.8125rem',
          color: error ? 'var(--negative)' : (inverse ? 'var(--text-on-ink-muted)' : 'var(--ink-600)'),
        }}>{error || hint}</span>
      )}
    </div>
  );
}
