import React, { useState } from 'react';
import { DownloadIcon } from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis } from
'recharts';
import { PageHeader } from '../components/layout/PageHeader';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Field, inputClass } from '../components/ui/Field';
import { channelSummaries, trend24h } from '../data/dashboard';

const RANGES = ['Last 24 hours', 'Last 7 days', 'Last 30 days'];

const CHANNELS = [
{ id: 'co', label: 'Carbon Monoxide', color: '#C0453A', scale: 1, axisLabel: 'ppm' },
{ id: 'lpg', label: 'LPG', color: '#E07A2C', scale: 0.1, axisLabel: 'ppm ÷ 10' },
{ id: 'o2', label: 'Oxygen', color: '#2F9E63', scale: 1, axisLabel: '%' },
{ id: 'temp', label: 'Temperature', color: '#D99A2B', scale: 1, axisLabel: '°C' },
{ id: 'humidity', label: 'Humidity', color: '#243654', scale: 1, axisLabel: '%' },
{ id: 'occupancy', label: 'Occupancy', color: '#9E2A2A', scale: 1, axisLabel: 'sessions' },
{ id: 'heater', label: 'Heater Status', color: '#D14E2E', scale: 1, axisLabel: 'min' }] as
const;

const PLOTTABLE = ['co', 'lpg', 'o2', 'temp', 'humidity'];

export function SensorHistory() {
  const [range, setRange] = useState(RANGES[0]);
  const [active, setActive] = useState<string[]>(['co', 'lpg', 'o2', 'temp', 'humidity']);

  const chartData = trend24h.map((p) => ({ ...p, lpg: Math.round(p.lpg / 10) }));
  const plotted = CHANNELS.filter(
    (c) => active.includes(c.id) && PLOTTABLE.includes(c.id)
  );
  const summaries = channelSummaries.filter((s) => active.includes(s.id));

  function toggle(id: string) {
    setActive((prev) =>
    prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <>
      <PageHeader
        title="Sensor History"
        context="Every channel recorded by the Bathroom 1 hub, sampled every 30 seconds."
        action={
        <Button variant="outline">
            <DownloadIcon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Export CSV
          </Button>
        } />
      

      <Card className="mb-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="micro-label mb-2.5">Range</p>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Quick range select">
              
              {RANGES.map((r) =>
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                aria-pressed={range === r}
                className={`rounded-full border px-3.5 py-1.5 font-sans text-xs font-semibold transition-[background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                range === r ?
                'border-navy-900 bg-navy-900 text-white' :
                'border-hairline bg-cream-alt text-muted-warm hover:border-navy-900/40 hover:text-navy-ink'}`
                }>
                
                  {r}
                </button>
              )}
            </div>
          </div>

          <div className="flex items-end gap-3">
            <Field label="From" htmlFor="sh-from">
              <input
                id="sh-from"
                type="date"
                className={`${inputClass} w-[150px]`}
                defaultValue="2026-03-09" />
              
            </Field>
            <Field label="To" htmlFor="sh-to">
              <input
                id="sh-to"
                type="date"
                className={`${inputClass} w-[150px]`}
                defaultValue="2026-03-10" />
              
            </Field>
          </div>
        </div>

        <div className="mt-6 border-t border-hairline pt-5">
          <p className="micro-label mb-2.5">Metrics</p>
          <div className="flex flex-wrap gap-2">
            {CHANNELS.map((c) => {
              const on = active.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => toggle(c.id)}
                  aria-pressed={on}
                  className="flex items-center gap-2 rounded-full border px-3 py-1.5 font-sans text-xs font-semibold transition-[background-color,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]"
                  style={{
                    borderColor: on ? c.color : '#E4DACB',
                    backgroundColor: on ? `${c.color}1A` : '#FDFBF7',
                    color: on ? c.color : '#9A8F7E'
                  }}>
                  
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: on ? c.color : 'transparent',
                      boxShadow: on ? 'none' : `inset 0 0 0 1px ${c.color}80`
                    }} />
                  
                  {c.label}
                </button>);

            })}
          </div>
        </div>
      </Card>

      <Card className="mb-5" padded={false}>
        <div className="flex flex-wrap items-baseline justify-between gap-4 px-6 pb-4 pt-5">
          <div>
            <p className="micro-label mb-1.5">Channel trends</p>
            <h2 className="font-serif text-lg font-semibold text-navy-ink">
              {range.replace('Last ', 'Across the last ')}
            </h2>
          </div>
          <p className="font-sans text-[11px] text-muted-warm">
            2,880 sample points
          </p>
        </div>

        <div className="border-t border-hairline px-4 pb-4 pt-5">
          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{ top: 4, right: 16, bottom: 0, left: -8 }}>
                
                <CartesianGrid stroke="#EDE5D8" vertical={false} />
                <XAxis
                  dataKey="t"
                  tick={{ fill: '#9A8F7E', fontSize: 11 }}
                  stroke="#E4DACB" />
                
                <YAxis tick={{ fill: '#9A8F7E', fontSize: 11 }} stroke="#E4DACB" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E4DACB',
                    borderRadius: 10,
                    fontSize: 12,
                    fontFamily: 'Inter, sans-serif'
                  }}
                  labelStyle={{ color: '#101820', fontWeight: 600 }} />
                
                {plotted.map((c) =>
                <Line
                  key={c.id}
                  type="monotone"
                  dataKey={c.id}
                  name={`${c.label} (${c.axisLabel})`}
                  stroke={c.color}
                  strokeWidth={1.75}
                  dot={false}
                  activeDot={{ r: 3.5 }} />

                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-2 pt-3">
            {plotted.map((c) =>
            <span
              key={c.id}
              className="flex items-center gap-2 font-sans text-[11px] text-navy-body">
              
                <span
                aria-hidden="true"
                className="h-[3px] w-4 rounded-full"
                style={{ backgroundColor: c.color }} />
              
                {c.label} · {c.axisLabel}
              </span>
            )}
            {plotted.length === 0 ?
            <span className="font-sans text-[11px] text-muted-warm">
                Select a metric above to plot it.
              </span> :
            null}
          </div>
        </div>
      </Card>

      <section aria-label="Metric summaries">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {summaries.map((s) => {
            const channel = CHANNELS.find((c) => c.id === s.id);
            return (
              <Card key={s.id}>
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: channel?.color }} />
                  
                  <p className="micro-label">{s.label}</p>
                </div>
                <p className="mt-2.5 flex items-baseline gap-1.5">
                  <span className="tabular font-serif text-3xl font-bold text-navy-ink">
                    {s.average}
                  </span>
                  <span className="font-sans text-xs font-semibold text-muted-warm">
                    {s.unit} average
                  </span>
                </p>
                <dl className="mt-3 border-t border-hairline pt-3">
                  <div className="flex items-baseline justify-between gap-3 py-1">
                    <dt className="font-sans text-xs text-muted-warm">Peak</dt>
                    <dd className="font-sans text-xs font-semibold text-navy-ink">
                      {s.peak}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 py-1">
                    <dt className="font-sans text-xs text-muted-warm">Low</dt>
                    <dd className="font-sans text-xs font-semibold text-navy-ink">
                      {s.low}
                    </dd>
                  </div>
                </dl>
              </Card>);

          })}
        </div>
      </section>
    </>);

}