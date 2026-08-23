import React from 'react';
import { ArrowRightIcon, CalendarClockIcon, SparklesIcon } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { RingGauge } from '../components/ui/RingGauge';
import {
  heaterAnalytics,
  heaterScores,
  maintenanceTimeline,
  replacementRecommendation } from
'../data/heater';
import { STAGES, tint } from '../utils/status';

export function GasHeater() {
  const h = heaterAnalytics;
  const lifePct = Math.round(h.lifetimeHours / h.ratedHours * 100);

  const details = [
  { k: 'Install date', v: h.installed },
  { k: 'Age', v: `${h.ageYears} years` },
  { k: 'Expected lifetime', v: `${h.expectedLifetimeYears} years` },
  { k: 'Last maintenance', v: h.lastMaintenance },
  { k: 'Next recommended', v: h.nextMaintenance },
  { k: 'Estimated remaining', v: h.remainingLifetime }];


  return (
    <>
      <PageHeader
        title="Gas Heater"
        context="Condition, service history, and replacement outlook for the Bathroom 1 appliance."
        action={
        <Button variant="navy">
            <CalendarClockIcon
            className="h-4 w-4"
            strokeWidth={1.5}
            aria-hidden="true" />
          
            Book service
          </Button>
        } />
      

      <Card className="mb-5">
        <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
          <div>
            <div className="overflow-hidden rounded-lg border border-hairline bg-cream-alt">
              <img
                src={h.photo}
                alt={h.model}
                className="h-[220px] w-full object-cover" />
              
            </div>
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
          </div>

          <div>
            <p className="micro-label">{h.fuelType}</p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold leading-tight text-navy-ink">
              {h.model}
            </h2>

            <div className="mt-6">
              <div className="mb-2 flex items-baseline justify-between">
                <span className="micro-label">Lifetime consumed</span>
                <span className="tabular font-sans text-xs font-semibold text-navy-ink">
                  {h.lifetimeHours.toLocaleString()} / {h.ratedHours.toLocaleString()} h
                  · {lifePct}%
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-cream-deep">
                <div
                  className="h-full rounded-full bg-status-safe"
                  style={{ width: `${lifePct}%` }} />
                
              </div>
            </div>

            <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">
              {details.map((d) =>
              <div
                key={d.k}
                className="flex items-baseline justify-between gap-4 border-t border-hairline py-2.5">
                
                  <dt className="font-sans text-xs text-muted-warm">{d.k}</dt>
                  <dd className="text-right font-sans text-[13px] font-semibold text-navy-ink">
                    {d.v}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </Card>

      <section className="mb-5 grid gap-5 sm:grid-cols-3" aria-label="Appliance scores">
        {heaterScores.map((s) =>
        <Card key={s.id} className="flex flex-col items-center text-center">
            <p className="micro-label mb-4">{s.label}</p>
            <RingGauge value={s.value} color={s.color} suffix="of 100" />
            <p className="mt-4 border-t border-hairline pt-3 font-sans text-xs leading-relaxed text-muted-warm">
              {s.explanation}
            </p>
          </Card>
        )}
      </section>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr] lg:items-start">
        <Card>
          <p className="micro-label mb-1.5">Service history</p>
          <h2 className="mb-5 font-serif text-lg font-semibold text-navy-ink">
            Maintenance Timeline
          </h2>
          <ol className="relative pl-6">
            <span
              aria-hidden="true"
              className="absolute left-[5px] top-1.5 h-[calc(100%-14px)] w-px bg-navy-700/35" />
            
            {maintenanceTimeline.map((m) => {
              const color = m.stage === 'neutral' ? '#8A93A3' : STAGES[m.stage].color;
              return (
                <li key={m.id} className="relative pb-6 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 top-1 h-[11px] w-[11px] rounded-full border-2 border-cream-card"
                    style={{
                      backgroundColor: m.done ? color : '#FDFBF7',
                      boxShadow: `0 0 0 1.5px ${color}`
                    }} />
                  
                  <p className="micro-label">{m.date}</p>
                  <h3 className="mt-1 font-sans text-sm font-semibold text-navy-ink">
                    {m.title}
                  </h3>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-muted-warm">
                    {m.detail}
                  </p>
                  <p className="mt-1.5 font-sans text-[11px] text-navy-body">
                    Technician · {m.technician}
                  </p>
                  {!m.done ?
                  <Button variant="outline" size="sm" className="mt-2.5">
                      Schedule now
                    </Button> :
                  null}
                </li>);

            })}
          </ol>
        </Card>

        <div className="space-y-5">
          <Card>
            <p className="micro-label mb-1.5">Next maintenance</p>
            <h2 className="font-serif text-lg font-semibold text-navy-ink">
              Injector inspection
            </h2>
            <div
              className="mt-4 rounded-lg border p-4"
              style={{
                borderColor: tint(STAGES.mid.color, 0.45),
                backgroundColor: tint(STAGES.mid.color, 0.1)
              }}>
              
              <p
                className="text-[9px] font-semibold uppercase tracking-micro"
                style={{ color: STAGES.mid.textColor }}>
                
                Due {h.nextMaintenance} · in 33 days
              </p>
              <p className="mt-2 font-sans text-[13px] leading-relaxed text-navy-body">
                The injector plate was last cleaned in January and two CO events have
                occurred since. Booking before mid-April keeps the auto-shutoff
                certification valid and restores full flue draft margin.
              </p>
            </div>
            <Button variant="navy" size="sm" className="mt-4">
              Book this service
            </Button>
          </Card>

          <Card>
            <div className="mb-3 flex items-center gap-2.5">
              <SparklesIcon
                className="h-4 w-4 text-navy-700"
                strokeWidth={1.5}
                aria-hidden="true" />
              
              <p className="micro-label">AI replacement recommendation</p>
            </div>
            <p className="font-serif text-[15px] leading-relaxed text-navy-body">
              {replacementRecommendation.narrative}
            </p>
            <Button variant="outline" size="sm" className="mt-4">
              {replacementRecommendation.cta}
              <ArrowRightIcon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Button>
          </Card>
        </div>
      </div>
    </>);

}