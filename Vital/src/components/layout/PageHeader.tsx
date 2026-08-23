import React from 'react';

interface PageHeaderProps {
  title: string;
  context: string;
  action?: React.ReactNode;
}

export function PageHeader({ title, context, action }: PageHeaderProps) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-serif text-[32px] font-semibold leading-tight text-navy-ink">
          {title}
        </h1>
        <p className="mt-1.5 font-sans text-sm text-muted-warm">{context}</p>
      </div>
      {action}
    </header>);

}