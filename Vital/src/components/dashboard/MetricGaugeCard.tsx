import React from 'react';
import type { MetricReading } from '../../types';
import { Card } from '../ui/Card';
import { Gauge } from '../ui/Gauge';

interface MetricGaugeCardProps {
  metric: MetricReading;
}

function zoneColor(metric: MetricReading): string {
  const { value, safeMax, warnMax, invertZones } = metric;
  if (invertZones) {
    if (value >= safeMax) return '#1F7A4D';
    if (value >= warnMax) return '#96660F';
    return '#C0453A';
  }
  if (value <= safeMax) return '#1F7A4D';
  if (value <= warnMax) return '#96660F';
  return '#C0453A';
}

export function MetricGaugeCard({ metric }: MetricGaugeCardProps) {
  const color = zoneColor(metric);

  return (
    <Card className="flex flex-col items-center text-center">
      <h3 className="font-serif text-base font-semibold text-navy-ink">
        {metric.title}
      </h3>
      <p className="micro-label mt-1.5">{metric.sensorModel}</p>
      <div className="mt-3">
        <Gauge metric={metric} zoneColor={color} />
      </div>
      <p className="mt-3 border-t border-hairline pt-3 font-sans text-[11px] leading-relaxed text-muted-warm">
        {metric.safeCaption}
      </p>
    </Card>);

}