import React from 'react';

type Variant = 'primary' | 'navy' | 'outline' | 'ghost' | 'quiet';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: 'sm' | 'md';
  /** Overrides the outline/text color, e.g. to match a live status color. */
  accent?: string;
  children: React.ReactNode;
}

const base =
'inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-status-safe/50 focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:opacity-50';

const sizes: Record<'sm' | 'md', string> = {
  sm: 'h-8 px-3.5 text-xs',
  md: 'h-10 px-5 text-sm'
};

const variants: Record<Variant, string> = {
  primary:
  'bg-status-safe text-white hover:bg-status-safeText active:scale-[0.98]',
  navy: 'bg-navy-900 text-white hover:bg-navy-800 active:scale-[0.98]',
  outline:
  'border border-navy-900/25 text-navy-ink hover:border-navy-900/60 hover:bg-navy-900/[0.04]',
  ghost:
  'border border-dashed border-navy-900/25 text-navy-body hover:border-status-safe hover:text-status-safeText',
  quiet: 'text-muted-warm hover:text-navy-body'
};

export function Button({
  variant = 'primary',
  size = 'md',
  accent,
  children,
  className = '',
  ...rest
}: ButtonProps) {
  const accentStyle =
  accent && variant === 'outline' ?
  { borderColor: `${accent}80`, color: accent } :
  undefined;

  return (
    <button
      {...rest}
      style={{ ...accentStyle, ...rest.style }}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}>
      
      {children}
    </button>);

}