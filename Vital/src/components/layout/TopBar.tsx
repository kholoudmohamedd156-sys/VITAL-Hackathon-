import React, { useState } from 'react';
import { ChevronDownIcon, RadioIcon, RefreshCwIcon } from 'lucide-react';

const FEEDS = [
'Bathroom 1 · live sensor feed',
'Bathroom 2 · live sensor feed',
'Hub diagnostics feed'];


export function TopBar() {
  const [feed, setFeed] = useState(FEEDS[0]);
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
      <nav aria-label="Breadcrumb" className="min-w-0">
        <ol className="flex flex-wrap items-center gap-2 font-sans text-xs">
          <li className="text-muted-warm">Sunrise Residency, Flat 402</li>
          <li aria-hidden="true" className="text-hairline">
            /
          </li>
          <li className="font-semibold text-navy-ink">Bathroom 1</li>
        </ol>
        <p className="mt-1 flex items-center gap-1.5 font-sans text-[11px] text-muted-warm">
          <RefreshCwIcon className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
          Synced today at 07:19:42 · 12 s ago
        </p>
      </nav>

      <div className="flex items-center gap-3">
        <div className="relative">
          <button
            type="button"
            aria-expanded={open}
            aria-haspopup="listbox"
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 items-center gap-2 rounded-full border border-hairline bg-cream-card px-3.5 font-sans text-xs font-semibold text-navy-ink transition-colors duration-150 hover:border-navy-900/40">
            
            <RadioIcon
              className="h-4 w-4 text-status-safe"
              strokeWidth={1.5}
              aria-hidden="true" />
            
            {feed}
            <ChevronDownIcon className="h-3.5 w-3.5 text-muted-warm" strokeWidth={1.5} />
          </button>
          {open ?
          <ul
            role="listbox"
            className="absolute right-0 z-20 mt-2 w-64 overflow-hidden rounded-card border border-hairline bg-cream-card py-1">
            
              {FEEDS.map((f) =>
            <li key={f}>
                  <button
                type="button"
                role="option"
                aria-selected={f === feed}
                onClick={() => {
                  setFeed(f);
                  setOpen(false);
                }}
                className={`w-full px-4 py-2 text-left font-sans text-xs transition-colors duration-150 hover:bg-cream-deep ${
                f === feed ? 'font-semibold text-navy-ink' : 'text-navy-body'}`
                }>
                
                    {f}
                  </button>
                </li>
            )}
            </ul> :
          null}
        </div>

        <div className="flex items-center gap-2.5">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-900 font-sans text-xs font-semibold text-white"
            aria-hidden="true">
            
            AR
          </span>
          <div className="hidden sm:block">
            <p className="font-sans text-xs font-semibold leading-none text-navy-ink">
              Ananya Rao
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-micro text-muted-warm">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </div>);

}