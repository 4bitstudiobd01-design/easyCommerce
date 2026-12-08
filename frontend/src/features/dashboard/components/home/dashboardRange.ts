import type { DateRangeParams } from '@/features/analytics/api/analyticsApi';

export type DashboardRangeKey = '7d' | '30d' | '90d' | '12m';

export interface DashboardRangeOption {
  key: DashboardRangeKey;
  label: string;
  /** Used in comparison copy, e.g. "vs previous 30 days". */
  longLabel: string;
  days: number;
}

export const DASHBOARD_RANGES: DashboardRangeOption[] = [
  { key: '7d', label: '7D', longLabel: '7 days', days: 7 },
  { key: '30d', label: '30D', longLabel: '30 days', days: 30 },
  { key: '90d', label: '90D', longLabel: '90 days', days: 90 },
  { key: '12m', label: '12M', longLabel: '12 months', days: 365 },
];

export const DEFAULT_DASHBOARD_RANGE: DashboardRangeKey = '30d';

export type TrendBucket = 'day' | 'week' | 'month';

/** Daily points get noisy past a quarter, so longer ranges are summed. */
export const getTrendBucket = (key: DashboardRangeKey): TrendBucket =>
  key === '12m' ? 'month' : key === '90d' ? 'week' : 'day';

export interface TrendInputPoint {
  date: string;
  revenue: number;
  ordersCount: number;
}

export interface TrendBucketPoint {
  start: Date;
  revenue: number;
  orders: number;
}

export const bucketTrend = (points: TrendInputPoint[], bucket: TrendBucket): TrendBucketPoint[] => {
  const result: TrendBucketPoint[] = [];
  points.forEach((point, index) => {
    const date = new Date(point.date);
    const last = result[result.length - 1];
    const startsNewBucket =
      !last ||
      (bucket === 'day') ||
      (bucket === 'week' && index % 7 === 0) ||
      (bucket === 'month' &&
        (date.getMonth() !== last.start.getMonth() || date.getFullYear() !== last.start.getFullYear()));
    if (startsNewBucket) {
      result.push({ start: date, revenue: Number(point.revenue) || 0, orders: Number(point.ordersCount) || 0 });
    } else {
      last.revenue += Number(point.revenue) || 0;
      last.orders += Number(point.ordersCount) || 0;
    }
  });
  return result;
};

export const formatBucketLabel = (date: Date, bucket: TrendBucket): string =>
  bucket === 'month'
    ? date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })
    : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export const getRangeOption = (key: DashboardRangeKey): DashboardRangeOption =>
  DASHBOARD_RANGES.find(r => r.key === key) ?? DASHBOARD_RANGES[1];

export const isDashboardRangeKey = (value: unknown): value is DashboardRangeKey =>
  typeof value === 'string' && DASHBOARD_RANGES.some(r => r.key === value);

/**
 * Whole local days ending today. Rounded to day boundaries so the
 * RTK Query cache key stays stable for the whole day.
 */
export const getRangeParams = (key: DashboardRangeKey): DateRangeParams => {
  const { days } = getRangeOption(key);
  const to = new Date();
  to.setHours(23, 59, 59, 999);
  const from = new Date();
  from.setHours(0, 0, 0, 0);
  from.setDate(from.getDate() - (days - 1));
  return { dateFrom: from.toISOString(), dateTo: to.toISOString(), compare: 'previous' };
};

const bdtFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

export const formatBDT = (value: number): string => `৳${bdtFormatter.format(Math.round(value))}`;

export const formatCount = (value: number): string => bdtFormatter.format(value);

export const formatCompactBDT = (value: number): string => {
  if (value >= 10_000_000) return `৳${(value / 10_000_000).toFixed(1).replace(/\.0$/, '')}Cr`;
  if (value >= 100_000) return `৳${(value / 100_000).toFixed(1).replace(/\.0$/, '')}L`;
  if (value >= 1_000) return `৳${(value / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return `৳${Math.round(value)}`;
};

export interface PeriodChange {
  /** Rounded percentage, or null when there is nothing to compare against. */
  percent: number | null;
  direction: 'up' | 'down' | 'flat';
}

export const getPeriodChange = (current: number, previous: number): PeriodChange => {
  if (previous <= 0) {
    return { percent: null, direction: current > 0 ? 'up' : 'flat' };
  }
  const percent = Math.round(((current - previous) / previous) * 1000) / 10;
  return { percent, direction: percent > 0 ? 'up' : percent < 0 ? 'down' : 'flat' };
};
