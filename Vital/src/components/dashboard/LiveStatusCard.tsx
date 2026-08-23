import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ClockIcon, ListChecksIcon, TimerIcon, ZapIcon } from 'lucide-react';
import type { StageKey } from '../../types';
import { STAGES, STAGE_ORDER } from '../../utils/status';
import { Card } from '../ui/Card';
import { StatusBadge } from '../ui/StatusBadge';
import { StatusDial } from './StatusDial';

interface LiveStatusCardProps {
  stage: StageKey;
  trigger: string;
  action: string;
  lastReading: string;
  responseTime: string;
}

export function LiveStatusCard({
  stage,
  trigger,
  action,
  lastReading,
  responseTime
}: LiveStatusCardProps) {
  const reduce = useReducedMotion();
  const s = STAGES[stage];

  const meta = [
  { icon: ZapIcon, label: 'Primary trigger', value: trigger },
  { icon: ListChecksIcon, label: 'Recommended action', value: action },
  { icon: ClockIcon, label: 'Last reading', value: lastReading },
  { icon: TimerIcon, label: 'Response time', value: responseTime }];


  return (
    <Card topBorderColor={s.color}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <p className="micro-label">Live status · Bathroom 1</p>
        <StatusBadge stage={stage} size="md" showLevel />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-8 lg:flex-nowrap">
        <StatusDial stage={stage} />

        <div className="min-w-[260px] flex-1">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`h-3 w-3 rounded-full ${
              s.urgent ? 'animate-vital-pulse' : ''}`
              }
              style={{ backgroundColor: s.color }} />
            
            <h2
              className="font-serif text-[32px] font-semibold leading-none"
              style={{ color: s.textColor }}>
              
              {s.label}
            </h2>
          </div>
          <p className="mt-3 max-w-lg font-sans text-sm leading-relaxed text-navy-body">
            {s.summary}
          </p>
        </div>

        <div className="w-full max-w-[280px] shrink-0 border-l-0 lg:border-l lg:border-hairline lg:pl-8">
          <p className="micro-label mb-3">Severity scale</p>
          <ol className="space-y-1">
            {STAGE_ORDER.map((key) => {
              const st = STAGES[key];
              const isActive = key === stage;
              return (
                <li key={key}>
                  {isActive ?
                  <motion.div
                    className="flex items-center justify-between gap-3 rounded-md px-2.5 py-1.5"
                    style={{ backgroundColor: st.color }}
                    initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}>
                    
                      <span className="font-sans text-xs font-semibold text-white">
                        {st.level}. {st.label}
                      </span>
                      <span className="text-[9px] font-semibold uppercase tracking-micro text-white/85">
                        Now
                      </span>
                    </motion.div> :

                  <div className="flex items-center gap-3 px-2.5 py-1.5">
                      <span className="font-sans text-xs font-medium text-muted-warm/75">
                        {st.level}. {st.label}
                      </span>
                    </div>
                  }
                </li>);

            })}
          </ol>
        </div>
      </div>

      <dl className="mt-6 grid gap-5 border-t border-hairline pt-4 sm:grid-cols-2 xl:grid-cols-4">
        {meta.map((m) =>
        <div key={m.label} className="flex items-start gap-2.5">
            <m.icon
            className="mt-0.5 h-4 w-4 shrink-0"
            strokeWidth={1.5}
            style={{
              color: m.label === 'Primary trigger' ? s.color : '#243654'
            }}
            aria-hidden="true" />
          
            <div className="min-w-0">
              <dt className="micro-label">{m.label}</dt>
              <dd className="mt-1 font-sans text-[13px] font-medium leading-snug text-navy-ink">
                {m.value}
              </dd>
            </div>
          </div>
        )}
      </dl>
    </Card>);

}