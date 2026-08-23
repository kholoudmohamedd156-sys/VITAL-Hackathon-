import React from 'react';
import { Link } from 'react-router-dom';
import { heaterAnalytics } from '../../data/heater';
import { STAGES, tint } from '../../utils/status';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export function HeaterSummaryCard() {
  const h = heaterAnalytics;
  const rows = [
  { k: 'Install date', v: h.installed },
  { k: 'Age', v: `${h.ageYears} years of ${h.expectedLifetimeYears}` },
  { k: 'Last maintenance', v: h.lastMaintenance },
  { k: 'Next maintenance', v: h.nextMaintenance },
  { k: 'Estimated remaining', v: h.remainingLifetime }];


  return (
    <Card className="flex h-full flex-col">
      <p className="micro-label">Gas heater information</p>
      <h2 className="mt-1.5 font-serif text-xl font-semibold leading-tight text-navy-ink">
        {h.model}
      </h2>

      <div className="mt-3 flex flex-wrap gap-2">
        {h.badges.map((b) => {
          const s = STAGES[b.stage];
          return (
            <span
              key={b.label}
              className="rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-micro"
              style={{
                borderColor: tint(s.color, 0.45),
                backgroundColor: tint(s.color, 0.12),
                color: s.textColor
              }}>
              
              {b.label}
            </span>);

        })}
      </div>

      <dl className="mt-4">
        {rows.map((r) =>
        <div
          key={r.k}
          className="flex items-baseline justify-between gap-4 border-t border-hairline py-2.5">
          
            <dt className="font-sans text-xs text-muted-warm">{r.k}</dt>
            <dd className="text-right font-sans text-[13px] font-semibold text-navy-ink">
              {r.v}
            </dd>
          </div>
        )}
      </dl>

      <div className="mt-auto pt-4">
        <Link to="/heater">
          <Button variant="outline" size="sm">
            Open heater status
          </Button>
        </Link>
      </div>
    </Card>);

}