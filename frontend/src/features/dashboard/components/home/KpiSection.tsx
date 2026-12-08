'use client';

import React, { useMemo } from 'react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import {
  useGetAnalyticsKpiSummaryQuery,
  useGetAnalyticsOverviewQuery,
} from '@/features/analytics/api/analyticsApi';
import { Skeleton } from '@/components/ui/Skeleton';
import { PeriodChangeBadge } from './PeriodChangeBadge';
import {
  DashboardRangeKey,
  bucketTrend,
  getTrendBucket,
  formatBDT,
  formatCount,
  getRangeOption,
  getRangeParams,
} from './dashboardRange';

interface KpiSectionProps {
  range: DashboardRangeKey;
}

interface SparkPoint {
  value: number;
}

function Sparkline({ data, label }: { data: SparkPoint[]; label: string }) {
  // Only draw a trend when there is one; a flat zero line says nothing.
  if (data.length < 2 || data.every(d => d.value === 0)) return null;
  return (
    <div className="h-9 w-24 shrink-0" role="img" aria-label={`${label} trend for the selected period`}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 2, right: 0, bottom: 2, left: 0 }}>
          <Area
            type="monotone"
            dataKey="value"
            stroke="#2563eb"
            strokeWidth={1.5}
            fill="#2563eb"
            fillOpacity={0.08}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

interface KpiCellProps {
  label: string;
  value: string;
  footer: React.ReactNode;
  spark?: SparkPoint[];
}

function KpiCell({ label, value, footer, spark }: KpiCellProps) {
  return (
    <div className="p-5 flex flex-col gap-3 min-w-0">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <div className="flex items-end justify-between gap-3">
        <p className="text-[26px] leading-none font-semibold text-slate-900 tracking-tight tabular-nums truncate">
          {value}
        </p>
        {spark && <Sparkline data={spark} label={label} />}
      </div>
      <div className="min-h-[18px]">{footer}</div>
    </div>
  );
}

// 1px gaps over a slate background draw the dividers at every breakpoint.
const KPI_GRID =
  'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden [&>*]:bg-white';

export function KpiSection({ range }: KpiSectionProps) {
  const params = useMemo(() => getRangeParams(range), [range]);
  const { longLabel } = getRangeOption(range);

  const { data: overview, isLoading: isOverviewLoading, isError: isOverviewError } =
    useGetAnalyticsOverviewQuery(params);
  const { data: kpis, isLoading: isKpiLoading } = useGetAnalyticsKpiSummaryQuery(params);

  const spark = useMemo(() => {
    const trend = bucketTrend(overview?.dailyRevenueTrend ?? [], getTrendBucket(range));
    return {
      revenue: trend.map(d => ({ value: d.revenue })),
      orders: trend.map(d => ({ value: d.orders })),
    };
  }, [overview, range]);

  if (isOverviewLoading || isKpiLoading) {
    return (
      <div className={KPI_GRID}>
        {[0, 1, 2, 3].map(i => (
          <div key={i} className="p-5 space-y-3">
            <Skeleton className="h-4 w-24 rounded-md" />
            <Skeleton className="h-7 w-32 rounded-md" />
            <Skeleton className="h-3.5 w-40 rounded-md" />
          </div>
        ))}
      </div>
    );
  }

  if (isOverviewError || !overview) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-5 text-sm text-slate-600">
        Sales figures could not be loaded. Refresh the page to try again.
      </div>
    );
  }

  const previous = overview.previousTotals;

  return (
    <section aria-label={`Key figures, last ${longLabel}`} className={KPI_GRID}>
      <KpiCell
        label="Revenue"
        value={formatBDT(overview.totalSales)}
        spark={spark.revenue}
        footer={
          <PeriodChangeBadge
            current={overview.totalSales}
            previous={previous?.totalSales ?? 0}
            comparisonLabel={longLabel}
          />
        }
      />
      <KpiCell
        label="Orders"
        value={formatCount(overview.totalOrders)}
        spark={spark.orders}
        footer={
          <PeriodChangeBadge
            current={overview.totalOrders}
            previous={previous?.totalOrders ?? 0}
            comparisonLabel={longLabel}
          />
        }
      />
      <KpiCell
        label="Average order value"
        value={overview.totalOrders > 0 ? formatBDT(overview.averageOrderValue) : '—'}
        footer={
          overview.totalOrders > 0 ? (
            <PeriodChangeBadge
              current={overview.averageOrderValue}
              previous={previous?.averageOrderValue ?? 0}
              comparisonLabel={longLabel}
            />
          ) : (
            <p className="text-xs text-slate-500">Needs at least one order</p>
          )
        }
      />
      <KpiCell
        label="Customers"
        value={formatCount(kpis?.totalCustomers ?? 0)}
        footer={
          <p className="text-xs text-slate-500">
            {kpis?.conversionRate !== null && kpis?.conversionRate !== undefined
              ? `${kpis.conversionRate}% store conversion`
              : 'All-time total'}
          </p>
        }
      />
    </section>
  );
}
