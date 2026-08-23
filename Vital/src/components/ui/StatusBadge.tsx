import React from 'react';
import type { StageKey } from '../../types';
import { STAGES, tint } from '../../utils/status';

interface StatusBadgeProps {
  stage: StageKey;
  size?: 'sm' | 'md';
  showLevel?: boolean;
}

export function StatusBadge({
  stage,
  size = 'sm',
  showLevel = false
}: StatusBadgeProps) {
  const s = STAGES[stage];
  const urgent = s.urgent;

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border font-sans font-semibold uppercase tracking-micro ${
      size === 'sm' ? 'px-2.5 py-1 text-[10px]' : 'px-3 py-1.5 text-[11px]'}`
      }
      style={{
        borderColor: urgent ? s.color : tint(s.color, 0.45),
        backgroundColor: tint(s.color, urgent ? 0.18 : 0.12),
        color: urgent ? s.color : s.textColor
      }}>
      
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
        stage === 'death' ? 'animate-vital-pulse' : ''}`
        }
        style={{ backgroundColor: s.color }} />
      
      {showLevel ? `${s.level} · ` : ''}
      {s.label}
    </span>);

}

export function ResolvedBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-hairline bg-cream-deep px-2.5 py-1 text-[10px] font-semibold uppercase tracking-micro text-muted-warm">
      Resolved
    </span>);

}