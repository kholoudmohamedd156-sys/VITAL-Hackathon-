import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface RingGaugeProps {
  value: number;
  max?: number;
  color: string;
  suffix?: string;
  size?: number;
}

export function RingGauge({
  value,
  max = 100,
  color,
  suffix,
  size = 132
}: RingGaugeProps) {
  const reduce = useReducedMotion();
  const stroke = 9;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(Math.max(value / max, 0), 1);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} role="img" aria-label={`${value} of ${max}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#F0E9DD"
          strokeWidth={stroke} />
        
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          initial={reduce ? false : { strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - pct) }}
          transition={reduce ? { duration: 0 } : { duration: 0.3, ease: [0.23, 1, 0.32, 1] }} />
        
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="tabular font-serif text-[30px] font-bold leading-none"
          style={{ color }}>
          
          {value}
        </span>
        {suffix ?
        <span className="mt-1 text-[9px] font-semibold uppercase tracking-micro text-muted-warm">
            {suffix}
          </span> :
        null}
      </div>
    </div>);

}