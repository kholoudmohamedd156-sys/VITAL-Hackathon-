import React from 'react';
import { CheckIcon, SparklesIcon } from 'lucide-react';
import type { StageKey } from '../../types';
import { STAGES, tint } from '../../utils/status';
import { Card } from '../ui/Card';

interface AiAssessmentCardProps {
  stage: StageKey;
  narrative: string;
  recommendation: string;
  crossReferenced: string[];
}

export function AiAssessmentCard({
  stage,
  narrative,
  recommendation,
  crossReferenced
}: AiAssessmentCardProps) {
  const s = STAGES[stage];

  return (
    <Card className="flex h-full flex-col">
      <div className="mb-4 flex items-center gap-2.5">
        <SparklesIcon
          className="h-4 w-4 text-navy-700"
          strokeWidth={1.5}
          aria-hidden="true" />
        
        <p className="micro-label">AI assessment</p>
      </div>

      <blockquote className="border-l-2 border-hairline pl-4 font-serif text-[15px] leading-relaxed text-navy-body">
        {narrative}
      </blockquote>

      <div
        className="mt-5 rounded-lg border p-4"
        style={{
          borderColor: tint(s.color, 0.4),
          backgroundColor: tint(s.color, 0.09)
        }}>
        
        <p
          className="text-[9px] font-semibold uppercase tracking-micro"
          style={{ color: s.textColor }}>
          
          Recommended action
        </p>
        <p className="mt-2 font-sans text-[13px] leading-relaxed text-navy-body">
          {recommendation}
        </p>
      </div>

      <div className="mt-5 border-t border-hairline pt-4">
        <p className="micro-label mb-2.5">Cross-referenced</p>
        <ul className="space-y-1.5">
          {crossReferenced.map((item) =>
          <li key={item} className="flex items-start gap-2">
              <CheckIcon
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-status-safe"
              strokeWidth={2}
              aria-hidden="true" />
            
              <span className="font-sans text-xs leading-relaxed text-muted-warm">
                {item}
              </span>
            </li>
          )}
        </ul>
      </div>
    </Card>);

}