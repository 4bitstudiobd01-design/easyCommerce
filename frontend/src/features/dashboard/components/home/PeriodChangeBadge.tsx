import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { getPeriodChange } from './dashboardRange';

interface PeriodChangeBadgeProps {
  current: number;
  previous: number;
  comparisonLabel: string;
}

/** Real period-over-period change. Never invents a number when there is no baseline. */
export function PeriodChangeBadge({ current, previous, comparisonLabel }: PeriodChangeBadgeProps) {
  const { percent, direction } = getPeriodChange(current, previous);

  if (percent === null) {
    return (
      <p className="text-xs text-slate-500">
        {current > 0 ? `No data in the prior ${comparisonLabel} to compare` : `None in the last ${comparisonLabel}`}
      </p>
    );
  }

  const tone =
    direction === 'up' ? 'text-emerald-700' : direction === 'down' ? 'text-rose-700' : 'text-slate-600';
  const Icon = direction === 'down' ? ArrowDownRight : ArrowUpRight;

  return (
    <p className="text-xs text-slate-500 flex items-center gap-1">
      <span className={`inline-flex items-center gap-0.5 font-semibold tabular-nums ${tone}`}>
        {direction !== 'flat' && <Icon aria-hidden="true" className="w-3.5 h-3.5" strokeWidth={2.5} />}
        {direction === 'up' ? '+' : ''}
        {percent}%
      </span>
      <span>vs previous {comparisonLabel}</span>
    </p>
  );
}
