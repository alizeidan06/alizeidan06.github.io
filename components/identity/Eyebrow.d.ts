import React from 'react';

export interface EyebrowProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Show the leading sparkle mark. Default true. */
  mark?: boolean;
  /** `ink` on paper (default) or `inverse` on dark sections. */
  tone?: 'ink' | 'inverse';
  children: React.ReactNode;
}

/** Uppercase mono kicker above a headline. */
export function Eyebrow(props: EyebrowProps): JSX.Element;
