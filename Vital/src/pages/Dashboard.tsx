import React, { useState } from 'react';
import { AiAssessmentCard } from '../components/dashboard/AiAssessmentCard';
import { AlertLedger } from '../components/dashboard/AlertLedger';
import { ContactsSummaryCard } from '../components/dashboard/ContactsSummaryCard';
import { HeaterSummaryCard } from '../components/dashboard/HeaterSummaryCard';
import { InfoCard } from '../components/dashboard/InfoCard';
import { LiveStatusCard } from '../components/dashboard/LiveStatusCard';
import { MetricGaugeCard } from '../components/dashboard/MetricGaugeCard';
import { PageHeader } from '../components/layout/PageHeader';
import { Button } from '../components/ui/Button';
import {
  aiAssessment,
  environmentCards,
  metrics,
  recentAlerts } from
'../data/dashboard';
import type { StageKey } from '../types';
import { STAGES, STAGE_ORDER } from '../utils/status';

export function Dashboard() {
  const [stage, setStage] = useState<StageKey>('mid');

  return (
    <>
      <PageHeader
        title="Bathroom Safety Overview"
        context="Live gas, oxygen, and climate monitoring for the occupant in Bathroom 1."
        action={
        <label className="flex items-center gap-2.5">
            <span className="micro-label">Stage preview</span>
            <select
            className="h-9 rounded-full border border-navy-900/25 bg-cream-alt px-3 pr-7 font-sans text-xs font-semibold text-navy-ink outline-none focus:border-status-safe"
            value={stage}
            onChange={(e) => setStage(e.target.value as StageKey)}>
            
              {STAGE_ORDER.map((k) =>
            <option key={k} value={k}>
                  {STAGES[k].level}. {STAGES[k].label}
                </option>
            )}
            </select>
          </label>
        } />
      

      <LiveStatusCard
        stage={stage}
        trigger="Carbon monoxide 44 ppm, 6 min sustained"
        action="Open window fully, keep exhaust running"
        lastReading="Today · 07:19 (12 s ago)"
        responseTime="11 s average to primary contact" />
      

      <section className="mt-8" aria-labelledby="instruments-heading">
        <h2
          id="instruments-heading"
          className="mb-4 font-serif text-xl font-semibold text-navy-ink">
          
          Live Sensor Instruments
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((m) =>
          <MetricGaugeCard key={m.id} metric={m} />
          )}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="environment-heading">
        <h2
          id="environment-heading"
          className="mb-4 font-serif text-xl font-semibold text-navy-ink">
          
          Environment &amp; Equipment
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {environmentCards.map((card) =>
          <InfoCard key={card.id} card={card} />
          )}
        </div>
      </section>

      <section className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.15fr] lg:items-stretch">
        <AiAssessmentCard
          stage={stage}
          narrative={aiAssessment.narrative}
          recommendation={aiAssessment.recommendation}
          crossReferenced={aiAssessment.crossReferenced} />
        
        <AlertLedger
          microLabel="Event ledger"
          title="Recent Alerts"
          events={recentAlerts}
          action={
          <Button variant="outline" size="sm">
              View all events
            </Button>
          } />
        
      </section>

      <section className="mt-5 grid gap-5 lg:grid-cols-2 lg:items-stretch">
        <HeaterSummaryCard />
        <ContactsSummaryCard />
      </section>
    </>);

}