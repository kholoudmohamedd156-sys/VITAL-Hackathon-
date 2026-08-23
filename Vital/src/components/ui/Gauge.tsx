import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { MetricReading } from '../../types';

interface GaugeProps {
  metric: MetricReading;
  /** Color of the numeric readout + needle zone, derived from the live zone. */
  zoneColor: string;
}

const SIZE = 176;
const CX = SIZE / 2;
const CY = SIZE / 2 + 8;
const R = 66;
const START = -220;
const END = 20;
const SWEEP = END - START;

function polar(angleDeg: number, radius: number) {
  const rad = angleDeg * Math.PI / 180;
  return { x: CX + radius * Math.cos(rad), y: CY + radius * Math.sin(rad) };
}

function arcPath(fromDeg: number, toDeg: number, radius: number) {
  const a = polar(fromDeg, radius);
  const b = polar(toDeg, radius);
  const large = Math.abs(toDeg - fromDeg) > 180 ? 1 : 0;
  return `M ${a.x} ${a.y} A ${radius} ${radius} 0 ${large} 1 ${b.x} ${b.y}`;
}

export function Gauge({ metric, zoneColor }: GaugeProps) {
  const reduce = useReducedMotion();
  const span = metric.max - metric.min;
  const ratio = Math.min(
    Math.max((metric.value - metric.min) / span, 0),
    1
  );
  const needleAngle = START + ratio * SWEEP;

  const safeRatio = (metric.safeMax - metric.min) / span;
  const warnRatio = (metric.warnMax - metric.min) / span;

  const zones = metric.invertZones ?
  [
  { from: 0, to: 1 - warnRatio, color: '#C0453A' },
  { from: 1 - warnRatio, to: 1 - safeRatio, color: '#D99A2B' },
  { from: 1 - safeRatio, to: 1, color: '#2F9E63' }] :

  [
  { from: 0, to: safeRatio, color: '#2F9E63' },
  { from: safeRatio, to: warnRatio, color: '#D99A2B' },
  { from: warnRatio, to: 1, color: '#C0453A' }];


  return (
    <div className="flex flex-col items-center">
      <svg
        width={SIZE}
        height={SIZE - 24}
        viewBox={`0 0 ${SIZE} ${SIZE - 24}`}
        role="img"
        aria-label={`${metric.title}: ${metric.value} ${metric.unit}`}>
        
        <path
          d={arcPath(START, END, R)}
          fill="none"
          stroke="#F0E9DD"
          strokeWidth={12}
          strokeLinecap="round" />
        
        {zones.map((z) =>
        <path
          key={z.color}
          d={arcPath(START + z.from * SWEEP, START + z.to * SWEEP, R)}
          fill="none"
          stroke={z.color}
          strokeWidth={12}
          strokeLinecap="butt"
          opacity={0.9} />

        )}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const a = START + t * SWEEP;
          const p1 = polar(a, R - 11);
          const p2 = polar(a, R - 17);
          return (
            <line
              key={t}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="#C9BEAC"
              strokeWidth={1} />);


        })}
        <motion.line
          x1={CX}
          y1={CY}
          x2={polar(needleAngle, R - 20).x}
          y2={polar(needleAngle, R - 20).y}
          stroke="#101820"
          strokeWidth={1.75}
          strokeLinecap="round"
          initial={false}
          animate={{ x2: polar(needleAngle, R - 20).x, y2: polar(needleAngle, R - 20).y }}
          transition={
          reduce ?
          { duration: 0 } :
          { duration: 0.28, ease: [0.23, 1, 0.32, 1] }
          } />
        
        <circle cx={CX} cy={CY} r={4} fill="#101820" />
        <circle cx={CX} cy={CY} r={1.5} fill="#FDFBF7" />
      </svg>

      <div className="-mt-1 flex items-baseline gap-1.5">
        <span
          className="tabular font-serif text-4xl font-bold leading-none"
          style={{ color: zoneColor }}>
          
          {metric.value}
        </span>
        <span className="font-sans text-xs font-semibold text-muted-warm">
          {metric.unit}
        </span>
      </div>
    </div>);

}