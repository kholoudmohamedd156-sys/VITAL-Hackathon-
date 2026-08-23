import React from 'react';
import type { AlertEvent } from '../../types';
import { STAGES } from '../../utils/status';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { ResolvedBadge, StatusBadge } from '../ui/StatusBadge';

interface AlertLedgerProps {
  title: string;
  microLabel: string;
  events: AlertEvent[];
  action?: React.ReactNode;
}

export function AlertLedger({
  title,
  microLabel,
  events,
  action
}: AlertLedgerProps) {
  return (
    <Card padded={false}>
      <div className="flex items-center justify-between gap-4 px-6 pb-4 pt-5">
        <div>
          <p className="micro-label mb-1.5">{microLabel}</p>
          <h2 className="font-serif text-lg font-semibold text-navy-ink">
            {title}
          </h2>
        </div>
        {action}
      </div>

      <ul className="border-t border-hairline">
        {events.map((event) => {
          const s = STAGES[event.stage];
          const isResolved = event.state === 'resolved';
          return (
            <li
              key={event.id}
              className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline px-6 py-4 last:border-b-0"
              style={{ borderLeft: `3px solid ${s.color}` }}>
              
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-sans text-sm font-semibold text-navy-ink">
                    {event.headline}
                  </h3>
                  <span className="font-mono text-[11px] text-muted-warm">
                    {event.id} · {event.timestamp}
                  </span>
                  <StatusBadge stage={event.stage} />
                </div>
                <p className="mt-1.5 max-w-2xl font-sans text-xs leading-relaxed text-navy-body">
                  {event.detail}
                </p>
                <p className="mt-1.5 font-sans text-[11px] text-muted-warm">
                  {event.location}
                </p>
              </div>
              <div className="shrink-0">
                {isResolved ?
                <ResolvedBadge /> :

                <Button
                  variant="outline"
                  size="sm"
                  accent={event.state === 'open' ? s.color : undefined}>
                  
                    {event.state === 'open' ? 'Acknowledge' : 'Resolve'}
                  </Button>
                }
              </div>
            </li>);

        })}
      </ul>
    </Card>);

}