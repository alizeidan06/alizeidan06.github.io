import React from 'react';

/**
 * Oversized proof statistic in Anton display type.
 * @startingPoint section="Core" subtitle="Big direct-response proof numbers" viewport="700x320"
 */
export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The big number/value, e.g. "−38%" or "3.4x". */
  value: React.ReactNode;
  /** Small uppercase mono caption under the value. */
  label: React.ReactNode;
  /** Optional sentence of context below the label. */
  sub?: React.ReactNode;
  /** Render the value in signal lime. */
  accent?: boolean;
  /** `ink` on paper (default) or `inverse` on dark sections. */
  tone?: 'ink' | 'inverse';
  align?: 'left' | 'center';
}

export function Stat(props: StatProps): JSX.Element;
