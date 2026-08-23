import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { StageKey } from '../../types';
import { STAGES } from '../../utils/status';

interface StatusDialProps {
  stage: StageKey;
  size?: number;
}

/** Circular stage dial: ring fills to the stage's position on the 6-step scale. */
export function StatusDial({ stage, size = 132 }: StatusDialProps) {
  const reduce = useReducedMotion();
  const s = STAGES[stage];
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = s.level / 6;

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        role="img"
        aria-label={`Stage ${s.level} of 6: ${s.label}`}>
        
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
          stroke={s.color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          initial={false}
          animate={{ strokeDashoffset: c * (1 - pct) }}
          transition={
          reduce ? { duration: 0 } : { duration: 0.3, ease: [0.23, 1, 0.32, 1] }
          } />
        
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="tabular font-serif text-[42px] font-bold leading-none"
          style={{ color: s.color }}>
          
          {s.level}
        </span>
        <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-micro text-muted-warm">
          Stage of 6
        </span>
      </div>
    </div>);

}