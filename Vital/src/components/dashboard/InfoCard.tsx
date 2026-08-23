import React from 'react';
import {
  ActivityIcon,
  ClockIcon,
  DropletsIcon,
  FanIcon,
  FlameIcon,
  RulerIcon,
  ThermometerSunIcon,
  UserRoundIcon,
  WrenchIcon } from
'lucide-react';
import type { EnvironmentCard } from '../../data/dashboard';
import { STAGES, tint } from '../../utils/status';
import { Card } from '../ui/Card';

const ICONS = {
  occupancy: UserRoundIcon,
  dimensions: RulerIcon,
  heaterAge: FlameIcon,
  maintenance: WrenchIcon,
  ventilation: FanIcon,
  airflow: ThermometerSunIcon,
  humidity: DropletsIcon,
  response: ClockIcon,
  relay: ActivityIcon
} as const;

interface InfoCardProps {
  card: EnvironmentCard;
}

export function InfoCard({ card }: InfoCardProps) {
  const Icon = ICONS[card.icon];
  const stage = card.tagStage === 'neutral' ? null : STAGES[card.tagStage];
  const color = stage ? stage.color : '#243654';
  const textColor = stage ? stage.textColor : '#2B3542';
  const live = stage !== null && stage.key !== 'safe';

  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <Icon
          className="h-[18px] w-[18px] shrink-0"
          strokeWidth={1.5}
          style={{ color: live ? color : '#243654' }}
          aria-hidden="true" />
        
        <span
          className="shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-micro"
          style={{
            borderColor: tint(color, 0.4),
            backgroundColor: tint(color, 0.1),
            color: textColor
          }}>
          
          {card.tag}
        </span>
      </div>
      <p className="micro-label mt-3">{card.microLabel}</p>
      <p className="mt-1.5 font-serif text-lg font-semibold leading-tight text-navy-ink">
        {card.headline}
      </p>
      <p className="mt-auto pt-2 font-sans text-xs leading-relaxed text-muted-warm">
        {card.detail}
      </p>
    </Card>);

}