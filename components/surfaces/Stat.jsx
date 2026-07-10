import React from 'react';

/**
 * sifr Stat — the oversized proof number in Anton display type. The brand's
 * core "proof" unit. Value is huge; label is small mono underneath.
 */
export function Stat({ value, label, sub, accent = false, tone = 'ink', align = 'left', style, ...rest }) {
  const inverse = tone === 'inverse';
  const valueColor = accent ? (inverse ? 'var(--accent)' : 'var(--ink-900)') : (inverse ? 'var(--paper)' : 'var(--ink-900)');
  const labelColor = inverse ? 'var(--text-on-ink-muted)' : 'var(--ink-600)';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', textAlign: align, alignItems: align === 'center' ? 'center' : 'flex-start', ...style }} {...rest}>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(2.75rem, 6vw, 4.5rem)',
        lineHeight: 0.9,
        letterSpacing: '0.01em',
        color: valueColor,
        textTransform: 'uppercase',
      }}>
        {value}
      </div>
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--fs-eyebrow)',
        fontWeight: 700,
        letterSpacing: '0.10em',
        textTransform: 'uppercase',
        color: labelColor,
        maxWidth: '22ch',
      }}>
        {label}
      </div>
      {sub && (
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', lineHeight: 1.5,
          color: inverse ? 'var(--text-on-ink-muted)' : 'var(--ink-600)', maxWidth: '26ch',
        }}>
          {sub}
        </div>
      )}
    </div>
  );
}
