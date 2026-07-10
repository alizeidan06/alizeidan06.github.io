import React from 'react';

export type ButtonVariant = 'primary' | 'ink' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * sifr primary call-to-action button.
 * @startingPoint section="Core" subtitle="Direct-response CTA buttons" viewport="700x260"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. `primary` = signal-lime block CTA (default). */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Node rendered before the label (e.g. a Lucide icon). */
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  /** Stretch to container width. */
  full?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
