import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Uppercase mono label above the field. */
  label?: string;
  /** Helper text below the field. */
  hint?: string;
  /** Error message (overrides hint, turns field red). */
  error?: string;
  /** `ink` on paper (default) or `inverse` on dark sections. */
  tone?: 'ink' | 'inverse';
}

/** Text input with mono label and lime focus ring. */
export function Input(props: InputProps): JSX.Element;
