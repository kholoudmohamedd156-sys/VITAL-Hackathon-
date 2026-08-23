import React from 'react';
import { AlertLedger } from '../components/dashboard/AlertLedger';
import { PageHeader } from '../components/layout/PageHeader';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { hardwareNodes, integrityLogs, sensorArray } from '../data/system';
import { HARDWARE_STATUS, tint } from '../utils/status';

export function SystemHealth() {
  const offline = hardwareNodes.filter((n) => n.status !== 'online').length;

  return (
    <>
      <PageHeader
        title="System Health"
        context="Vital Hub · 4 sensor heads · gateway ap-south-1"
        action={<Button variant="outline">Run diagnostics</Button>} />
      

      <Card className="mb-5" topBorderColor={offline ? '#D99A2B' : '#2F9E63'}>
        <p className="micro-label mb-2">Hardware summary</p>
        <p className="max-w-2xl font-sans text-sm text-navy-body">
          {offline > 0 ?
          `${offline} of ${hardwareNodes.length} components need attention. Monitoring continues, but local siren alerts are currently unavailable.` :
          'All components reporting nominal. Monitoring is fully operational.'}
        </p>
      </Card>

      <section aria-label="Hardware status" className="mb-5">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {hardwareNodes.map((n) => {
            const st = HARDWARE_STATUS[n.status];
            return (
              <Card key={n.id}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-serif text-base font-semibold text-navy-ink">
                      {n.name}
                    </h3>
                    <p className="mt-1 font-sans text-xs text-muted-warm">
                      {n.detail}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: st.color }} />
                  
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3">
                  <span
                    className="text-[10px] font-semibold uppercase tracking-micro"
                    style={{ color: st.color }}>
                    
                    {st.label}
                  </span>
                  <span className="tabular font-sans text-xs font-medium text-navy-body">
                    {n.metric}
                  </span>
                </div>
              </Card>);

          })}
        </div>
      </section>

      <Card className="mb-5" padded={false}>
        <div className="px-6 pb-4 pt-5">
          <p className="micro-label mb-1.5">Sensor array</p>
          <h2 className="font-serif text-lg font-semibold text-navy-ink">
            Calibration & drift
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-y border-hairline bg-cream-alt">
                {['Channel', 'Model', 'Firmware', 'Last calibrated', 'Drift', 'Status'].map(
                  (h) =>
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
              {sensorArray.map((row) => {
                const st = HARDWARE_STATUS[row.status];
                return (
                  <tr key={row.id} className="border-b border-hairline last:border-b-0">
                    <td className="px-6 py-3.5 font-sans text-sm font-semibold text-navy-ink">
                      {row.channel}
                    </td>
                    <td className="px-6 py-3.5 font-mono text-xs text-navy-body">
                      {row.model}
                    </td>
                    <td className="px-6 py-3.5 font-mono text-xs text-navy-body">
                      {row.firmware}
                    </td>
                    <td className="px-6 py-3.5 font-sans text-xs text-navy-body">
                      {row.lastCalibrated}
                    </td>
                    <td className="tabular px-6 py-3.5 font-sans text-xs font-semibold text-navy-body">
                      {row.drift}
                    </td>
                    <td className="px-6 py-3.5">
                      <span
                        className="inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-micro"
                        style={{
                          borderColor: tint(st.color, 0.45),
                          backgroundColor: tint(st.color, 0.12),
                          color: st.color
                        }}>
                        
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: st.color }} />
                        
                        {st.label}
                      </span>
                    </td>
                  </tr>);

              })}
            </tbody>
          </table>
        </div>
      </Card>

      <AlertLedger
        microLabel="Diagnostics"
        title="Integrity Logs"
        events={integrityLogs} />
      
    </>);

}