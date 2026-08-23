import React, { useMemo, useState } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Field, inputClass, selectClass } from '../components/ui/Field';
import { STAGES } from '../utils/status';

export function BathroomSettings() {
  const [length, setLength] = useState(2.4);
  const [width, setWidth] = useState(1.8);
  const [height, setHeight] = useState(2.7);
  const [exhaust, setExhaust] = useState(100);
  const [window, setWindow] = useState('partial');

  const model = useMemo(() => {
    const volume = length * width * height;
    const windowFactor =
    window === 'open' ? 1.6 : window === 'partial' ? 1.15 : 0.85;
    const ach = exhaust * windowFactor / volume;
    const minutesToDanger = Math.max(2, Math.round(38 / Math.max(ach, 0.4)));
    const stage =
    ach >= 8 ? 'safe' : ach >= 5 ? 'mid' : ach >= 3 ? 'breathing' : 'fainting';
    return {
      volume: volume.toFixed(1),
      ach: ach.toFixed(1),
      minutesToDanger,
      stage: stage as keyof typeof STAGES
    };
  }, [length, width, height, exhaust, window]);

  const s = STAGES[model.stage];

  return (
    <>
      <PageHeader
        title="Bathroom Settings"
        context="Bathroom 1 · Sunrise Residency, Flat 402"
        action={<Button>Save & recalibrate</Button>} />
      

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr] lg:items-start">
        <div className="space-y-5">
          <Card>
            <CardHeader title="Room dimensions" microLabel="Exposure inputs" />
            <div className="grid gap-5 sm:grid-cols-3">
              <Field label="Length (m)" htmlFor="bs-len">
                <input
                  id="bs-len"
                  type="number"
                  step="0.1"
                  className={inputClass}
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value) || 0)} />
                
              </Field>
              <Field label="Width (m)" htmlFor="bs-wid">
                <input
                  id="bs-wid"
                  type="number"
                  step="0.1"
                  className={inputClass}
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value) || 0)} />
                
              </Field>
              <Field label="Ceiling height (m)" htmlFor="bs-hgt">
                <input
                  id="bs-hgt"
                  type="number"
                  step="0.1"
                  className={inputClass}
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value) || 0)} />
                
              </Field>
            </div>
          </Card>

          <Card>
            <CardHeader title="Ventilation" microLabel="Airflow" />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Fan diameter"
                htmlFor="bs-exh"
                hint="Size of the exhaust fan opening.">
                
                <select
                  id="bs-exh"
                  className={selectClass}
                  value={exhaust}
                  onChange={(e) => setExhaust(Number(e.target.value))}>
                  
                  <option value={60}>10–15 cm</option>
                  <option value={100}>20–25 cm</option>
                  <option value={140}>30 cm or more</option>
                </select>
              </Field>
              <Field label="Window state during showers" htmlFor="bs-win">
                <select
                  id="bs-win"
                  className={selectClass}
                  value={window}
                  onChange={(e) => setWindow(e.target.value)}>
                  
                  <option value="open">Fully open</option>
                  <option value="partial">Partially open</option>
                  <option value="closed">Closed</option>
                </select>
              </Field>
            </div>
          </Card>

        </div>

        <Card topBorderColor={s.color}>
          <p className="micro-label mb-3">Derived exposure model</p>
          <h2
            className="font-serif text-2xl font-semibold leading-tight"
            style={{ color: s.textColor }}>
            
            {model.ach} air changes / hour
          </h2>
          <p className="mt-2 font-sans text-sm leading-relaxed text-navy-body">
            With these dimensions and ventilation, a heater leak reaches the{' '}
            <strong className="font-semibold">{s.label}</strong> threshold in about{' '}
            {model.minutesToDanger} minutes.
          </p>

          <dl className="mt-5 space-y-0">
            {[
            { k: 'Room volume', v: `${model.volume} m³` },
            { k: 'Effective exhaust', v: `${exhaust} m³/h` },
            { k: 'Window factor', v: window === 'open' ? '1.60×' : window === 'partial' ? '1.15×' : '0.85×' },
            { k: 'Time to threshold', v: `~${model.minutesToDanger} min` }].
            map((row) =>
            <div
              key={row.k}
              className="flex items-baseline justify-between border-t border-hairline py-3">
              
                <dt className="font-sans text-xs text-muted-warm">{row.k}</dt>
                <dd className="tabular font-sans text-[13px] font-semibold text-navy-ink">
                  {row.v}
                </dd>
              </div>
            )}
          </dl>

          <p className="mt-4 border-t border-hairline pt-4 font-sans text-xs leading-relaxed text-muted-warm">
            The model feeds the severity scale directly — tighter rooms escalate sooner
            at the same sensor reading.
          </p>
        </Card>
      </div>
    </>);

}