import React from 'react';
import { Link } from 'react-router-dom';
import { emergencyContacts } from '../../data/contacts';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

function initials(name: string): string {
  return name.
  split(' ').
  filter((p) => /[A-Za-z]/.test(p[0] ?? '')).
  slice(0, 2).
  map((p) => p[0]?.toUpperCase()).
  join('');
}

export function ContactsSummaryCard() {
  const primary = emergencyContacts.find((c) => c.priority === 1);
  const rows = [
  { k: 'Total contacts', v: `${emergencyContacts.length} (3 verified)` },
  { k: 'Primary contact', v: primary ? `${primary.name} · ${primary.relation}` : '—' },
  { k: 'Last notification', v: 'Mar 06 · 19:03 (Stage 5)' },
  { k: 'Last response time', v: '11 s to answer' }];


  return (
    <Card className="flex h-full flex-col">
      <p className="micro-label">Emergency contacts</p>
      <h2 className="mt-1.5 font-serif text-xl font-semibold leading-tight text-navy-ink">
        On standby for Bathroom 1
      </h2>

      <ul className="mt-4 flex items-center gap-2" aria-label="Contacts">
        {emergencyContacts.map((c) =>
        <li key={c.id}>
            <span
            title={`${c.name} · priority ${c.priority}`}
            className={`flex h-10 w-10 items-center justify-center rounded-full font-sans text-xs font-semibold ${
            c.priority === 1 ?
            'bg-status-safe text-white' :
            'border border-hairline bg-cream-alt text-navy-body'}`
            }>
            
              {initials(c.name)}
            </span>
          </li>
        )}
      </ul>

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
        <Link to="/contacts">
          <Button variant="outline" size="sm">
            Manage contacts
          </Button>
        </Link>
      </div>
    </Card>);

}