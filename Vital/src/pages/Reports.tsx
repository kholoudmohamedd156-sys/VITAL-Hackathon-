import React from 'react';
import { FileDownIcon } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { StatusBadge } from '../components/ui/StatusBadge';
import { showerSessions } from '../data/reports';

const HEADS = [
'Session',
'Date & time',
'Occupant',
'Duration',
'Peak CO',
'Exhaust',
'Peak stage'];


export function Reports() {
  return (
    <>
      <PageHeader
        title="Shower Reports"
        context="Bathroom 1 · last 30 sessions"
        action={
        <Button variant="outline">
            <FileDownIcon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Download report PDF
          </Button>
        } />
      

      <div className="mb-5 grid gap-5 sm:grid-cols-3">
        <Card>
          <p className="micro-label">Sessions logged</p>
          <p className="mt-2 tabular font-serif text-3xl font-bold text-navy-ink">28</p>
          <p className="mt-2 font-sans text-xs text-muted-warm">
            Across 6 days · 2 occupants
          </p>
        </Card>
        <Card>
          <p className="micro-label">Average duration</p>
          <p className="mt-2 tabular font-serif text-3xl font-bold text-navy-ink">
            14 min
          </p>
          <p className="mt-2 font-sans text-xs text-muted-warm">
            Longest session 19 min on Mar 08
          </p>
        </Card>
        <Card>
          <p className="micro-label">Sessions above Stage 1</p>
          <p className="mt-2 tabular font-serif text-3xl font-bold text-status-safeText">
            4
          </p>
          <p className="mt-2 font-sans text-xs text-muted-warm">
            One reached Critical Emergency on Mar 06
          </p>
        </Card>
      </div>

      <Card padded={false}>
        <div className="px-6 pb-4 pt-5">
          <p className="micro-label mb-1.5">Session logs</p>
          <h2 className="font-serif text-lg font-semibold text-navy-ink">
            Every monitored shower
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-y border-hairline bg-cream-alt">
                {HEADS.map((h) =>
                <th
                  key={h}
                  scope="col"
                  className="px-6 py-2.5 text-[10px] font-semibold uppercase tracking-micro text-muted-warm">
                  
                    {h}
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {showerSessions.map((s) =>
              <tr key={s.id} className="border-b border-hairline last:border-b-0">
                  <td className="px-6 py-3.5 font-mono text-xs text-muted-warm">
                    {s.id}
                  </td>
                  <td className="px-6 py-3.5 font-sans text-sm text-navy-ink">
                    <span className="font-semibold">{s.date}</span>
                    <span className="mt-0.5 block text-xs text-muted-warm">
                      {s.time}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 font-sans text-sm text-navy-body">
                    {s.occupant}
                  </td>
                  <td className="tabular px-6 py-3.5 font-sans text-sm text-navy-body">
                    {s.duration}
                  </td>
                  <td className="tabular px-6 py-3.5 font-sans text-sm font-semibold text-navy-ink">
                    {s.peakCo} ppm
                  </td>
                  <td className="px-6 py-3.5 font-sans text-xs text-navy-body">
                    {s.exhaust}
                  </td>
                  <td className="px-6 py-3.5">
                    <StatusBadge stage={s.peakStage} />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </>);

}