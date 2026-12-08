'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useGetAnalyticsOverviewQuery } from '@/features/analytics/api/analyticsApi';
import { Skeleton } from '@/components/ui/Skeleton';
import { DashboardRangeKey, formatBDT, formatCount, getRangeOption, getRangeParams } from './dashboardRange';

interface TopProductsListProps {
  range: DashboardRangeKey;
}

const MAX_ROWS = 3;

export function TopProductsList({ range }: TopProductsListProps) {
  const params = useMemo(() => getRangeParams(range), [range]);
  const { longLabel } = getRangeOption(range);
  const { data, isLoading } = useGetAnalyticsOverviewQuery(params);

  const products = (data?.topSellingProducts ?? []).slice(0, MAX_ROWS);
  const topRevenue = products[0]?.totalRevenue || 1;

  return (
    <section aria-labelledby="top-products-title" className="bg-white border border-slate-200 rounded-xl">
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <h2 id="top-products-title" className="text-sm font-semibold text-slate-900">
          Top products
        </h2>
        <Link
          href="/dashboard/products"
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors focus:outline-none focus-visible:underline"
        >
          Products
          <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
        </Link>
      </div>

      {isLoading ? (
        <div className="px-5 pb-5 space-y-3">
          {[0, 1, 2].map(i => (
            <Skeleton key={i} className="h-8 w-full rounded-lg" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <p className="px-5 pb-5 text-sm text-slate-500">No products sold in the last {longLabel}.</p>
      ) : (
        <ol className="px-5 pb-4 space-y-3">
          {products.map((product, index) => (
            <li key={product.productId}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm text-slate-900 truncate min-w-0" title={product.title}>
                  <span className="text-slate-400 tabular-nums mr-2">{index + 1}</span>
                  {product.title}
                </p>
                <p className="text-sm font-medium text-slate-900 tabular-nums shrink-0">
                  {formatBDT(product.totalRevenue)}
                </p>
              </div>
              <div className="mt-1.5 flex items-center gap-3">
                <div className="flex-1 h-1 rounded-full bg-slate-100 overflow-hidden" aria-hidden="true">
                  <div
                    className="h-full rounded-full bg-blue-600/70"
                    style={{ width: `${Math.max(4, (product.totalRevenue / topRevenue) * 100)}%` }}
                  />
                </div>
                <span className="text-xs text-slate-500 tabular-nums shrink-0">
                  {formatCount(product.totalQuantity)} sold
                </span>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
