import React from 'react';

interface CardProps {
  children: React.ReactNode;
  /** Solid 3px top border color — reserved for cards that signal system state. */
  topBorderColor?: string;
  className?: string;
  as?: 'div' | 'section' | 'article';
  padded?: boolean;
}

export function Card({
  children,
  topBorderColor,
  className = '',
  as = 'div',
  padded = true
}: CardProps) {
  const Tag = as;
  return (
    <Tag
      className={`rounded-card border border-hairline bg-cream-card ${
      padded ? 'p-6' : ''} ${
      className}`}
      style={
      topBorderColor ?
      {
        borderTop: `3px solid ${topBorderColor}`,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10
      } :
      undefined
      }>
      
      {children}
    </Tag>);

}

interface CardHeaderProps {
  title: string;
  microLabel?: string;
  action?: React.ReactNode;
  align?: 'left' | 'center';
}

export function CardHeader({
  title,
  microLabel,
  action,
  align = 'left'
}: CardHeaderProps) {
  return (
    <div
      className={`mb-4 flex items-start gap-4 ${
      align === 'center' ? 'flex-col items-center text-center' : 'justify-between'}`
      }>
      
      <div className={align === 'center' ? 'flex flex-col items-center' : ''}>
        {microLabel ?
        <p className="micro-label mb-1.5">{microLabel}</p> :
        null}
        <h2 className="font-serif text-lg font-semibold text-navy-ink">{title}</h2>
      </div>
      {action}
    </div>);

}