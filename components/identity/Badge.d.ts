import React from 'react';

export type BadgeVariant = 'signal' | 'solid' | 'outline' | 'positive' | 'negative';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  children: React.ReactNode;
}

/** Compact uppercase status/label pill. */
export function Badge(props: BadgeProps): JSX.Element;
