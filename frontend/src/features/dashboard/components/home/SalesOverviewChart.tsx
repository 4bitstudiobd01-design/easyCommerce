'use client';

import React, { useMemo } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useGetAnalyticsOverviewQuery } from '@/features/analytics/api/analyticsApi';
import { Skeleton } from '@/components/ui/Skeleton';
import {
  DashboardRangeKey,
  bucketTrend,
  formatBDT,
  formatBucketLabel,
  formatCompactBDT,
  getRangeOption,
  getRangeParams,
  getTrendBucket,
} from './dashboardRange';

interface SalesOverviewChartProps {
  range: DashboardRangeKey;
}

interface ChartPoint {
  label: string;
  current: number;
  previous: number;
}

interface ChartTooltipProps {
  active?: boolean;
  label?: string | number;
  payload?: Array<{ dataKey?: string | number; value?: number }>;
}

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  const current = payload.find(p => p.dataKey === 'current')?.value ?? 0;
  const previous = payload.find(p => p.dataKey === 'previous')?.value ?? 0;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm text-xs">
      <p className="font-medium text-slate-500 mb-1">{label}</p>
      <p className="flex items-center justify-between gap-4 text-slate-900">
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="w-3 h-0.5 bg-blue-600 rounded" />
          This period
        </span>
        <span className="font-semibold tabular-nums">{formatBDT(current)}</span>
      </p>
      <p className="flex items-center justify-between gap-4 text-slate-500 mt-0.5">
        <span className="flex items-center gap-1.5">
          <span aria-hidden="true" className="w-3 border-t border-dashed border-slate-400" />
          Previous
        </span>
        <span className="tabular-nums">{formatBDT(previous)}</span>
      </p>
    </div>
  );
}

export function SalesOverviewChart({ range }: SalesOverviewChartProps) {
  const params = useMemo(() => getRangeParams(range), [range]);
  const { longLabel } = getRangeOption(range);
  const bucket = getTrendBucket(range);
  const { data, isLoading, isError } = useGetAnalyticsOverviewQuery(params);

  const chartData = useMemo<ChartPoint[]>(() => {
    const current = bucketTrend(data?.dailyRevenueTrend ?? [], bucket);
    const previous = bucketTrend(data?.previousDailyRevenueTrend ?? [], bucket);
    return current.map((point, i) => ({
      label: formatBucketLabel(point.start, bucket),
      current: point.revenue,
      previous: previous[i]?.revenue ?? 0,
    }));
  }, [data, bucket]);

  const hasSales = chartData.some(p => p.current > 0 || p.previous > 0);

  return (
    <section
      aria-labelledby="sales-overview-title"
      className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col h-full min-h-[360px]"
    >
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div>
          <h2 id="sales-overview-title" className="text-sm font-semibold text-slate-900">
            Revenue trend
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {bucket === 'month' ? 'Monthly' : bucket === 'week' ? 'Weekly' : 'Daily'} revenue, last {longLabel}
          </p>
        </div>

        {hasSales && (
          <div className="flex items-center gap-4 text-xs text-slate-600" aria-hidden="true">
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-blue-600 rounded" />
              Last {longLabel}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-4 border-t-2 border-dashed border-slate-300" />
              Previous {longLabel}
            </span>
          </div>
        )}
      </div>

      <div className="flex-1 mt-5 min-h-[240px]">
        {isLoading ? (
          <Skeleton className="h-full w-full rounded-lg" />
        ) : isError ? (
          <div className="h-full flex items-center justify-center text-sm text-slate-600">
            Revenue chart could not be loaded.
          </div>
        ) : !hasSales ? (
          <div className="h-full flex flex-col items-center justify-center text-center rounded-lg border border-dashed border-slate-200 px-6">
            <p className="text-sm font-medium text-slate-900">No sales in the last {longLabel}</p>
            <p className="text-sm text-slate-500 mt-1 max-w-xs">
              Pick a longer period above, or share your store link to bring in the first orders.
            </p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} stroke="#f1f5f9" />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 11 }}
                minTickGap={28}
                dy={8}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 11 }}
                tickFormatter={(v: number) => (v === 0 ? '0' : formatCompactBDT(v))}
                width={56}
              />
              <Tooltip content={<ChartTooltip />} cursor={{ stroke: '#cbd5e1', strokeWidth: 1 }} />
              <Line
                type="monotone"
                dataKey="previous"
                name="Previous period"
                stroke="#cbd5e1"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
                activeDot={false}
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="current"
                name="This period"
                stroke="#2563eb"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 2, fill: '#ffffff', stroke: '#2563eb' }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
