import React from 'react';
import { ShieldIcon } from 'lucide-react';

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  wide?: boolean;
}

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  wide = false
}: AuthShellProps) {
  return (
    <div className="flex min-h-full w-full items-center justify-center bg-cream px-6 py-12">
      <div className={`w-full ${wide ? 'max-w-2xl' : 'max-w-md'}`}>
        <div className="mb-7 flex items-center justify-center gap-3">
          <ShieldIcon
            className="h-6 w-6 text-[#8B9A63]"
            strokeWidth={1.5}
            aria-hidden="true" />
          
          <div>
            <p className="font-serif text-xl font-semibold leading-none text-navy-ink">
              Vital
            </p>
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-micro text-muted-warm">
              AI Safety System
            </p>
          </div>
        </div>

        <div className="rounded-card border border-hairline bg-cream-card p-8">
          <h1 className="font-serif text-2xl font-semibold text-navy-ink">
            {title}
          </h1>
          <p className="mt-1.5 font-sans text-sm text-muted-warm">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>

        {footer ?
        <div className="mt-5 text-center font-sans text-sm text-muted-warm">
            {footer}
          </div> :
        null}
      </div>
    </div>);

}