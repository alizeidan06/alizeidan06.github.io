import React from 'react';

export type CardVariant = 'default' | 'block' | 'ink' | 'flat';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `default` (hairline + soft shadow), `block` (ink border + offset block), `ink` (dark callout), `flat` (sunken). */
  variant?: CardVariant;
  /** Adds hover lift; use for clickable cards. */
  interactive?: boolean;
  children: React.ReactNode;
}

/** Flat structural content surface. */
export function Card(props: CardProps): JSX.Element;
