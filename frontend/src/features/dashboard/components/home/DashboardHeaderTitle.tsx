'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Plus } from 'lucide-react';
import { DASHBOARD_RANGES, DashboardRangeKey } from './dashboardRange';

const getGreeting = (hour: number): string => {
  if (hour < 5) return 'Good evening';
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

interface DashboardHeaderTitleProps {
  range: DashboardRangeKey;
  onRangeChange: (range: DashboardRangeKey) => void;
}

export function DashboardHeaderTitle({ range, onRangeChange }: DashboardHeaderTitleProps) {
  const { user } = useSelector((state: RootState) => state.auth);
  const firstName = user?.fullName?.split(' ')[0] || 'there';

  // Resolved on the client so the greeting follows the merchant's own clock.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
  }, []);

  const todayLabel = now?.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="min-w-0">
        <p className="text-sm text-slate-500 h-5">{todayLabel}</p>
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
          {now ? getGreeting(now.getHours()) : 'Welcome'}, {firstName}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <div
          role="radiogroup"
          aria-label="Reporting period"
          className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5"
        >
          {DASHBOARD_RANGES.map(option => {
            const selected = option.key === range;
            return (
              <button
                key={option.key}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={`Last ${option.longLabel}`}
                onClick={() => onRangeChange(option.key)}
                className={`h-8 min-w-[44px] px-2.5 rounded-md text-xs font-semibold tabular-nums transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  selected ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <Link
          href="/dashboard/products/create"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          <Plus aria-hidden="true" className="w-4 h-4" />
          <span>Add product</span>
        </Link>
      </div>
    </div>
  );
}
