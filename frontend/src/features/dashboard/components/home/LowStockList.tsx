'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useGetInventoryStocksQuery } from '@/features/inventory/api/inventoryApi';
import { Skeleton } from '@/components/ui/Skeleton';
import { collectStockSignals } from './stockSignals';
import { formatCount } from './dashboardRange';

const MAX_ROWS = 5;

export function LowStockList() {
  const { data: stocks = [], isLoading } = useGetInventoryStocksQuery();
  const signals = collectStockSignals(stocks);
  const rows = signals.slice(0, MAX_ROWS);

  return (
    <section aria-labelledby="low-stock-title" className="bg-white border border-slate-200 rounded-xl">
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <h2 id="low-stock-title" className="text-sm font-semibold text-slate-900">
          Low stock
        </h2>
        <Link
          href="/dashboard/inventory"
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors focus:outline-none focus-visible:underline"
        >
          Inventory
          <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
        </Link>
      </div>

      {isLoading ? (
        <div className="px-5 pb-5 space-y-3">
          {[0, 1, 2, 3].map(i => (
            <Skeleton key={i} className="h-8 w-full rounded-lg" />
          ))}
        </div>
      ) : rows.length === 0 ? (
        <p className="px-5 pb-5 text-sm text-slate-500">Every product is above its reorder point.</p>
      ) : (
        <>
          <ul className="divide-y divide-slate-100">
            {rows.map(item => (
              <li key={item.key} className="flex items-center justify-between gap-3 px-5 py-2.5">
                <div className="min-w-0">
                  <p className="text-sm text-slate-900 truncate" title={item.title}>
                    {item.title}
                  </p>
                  {item.sku && <p className="text-xs text-slate-500 truncate">SKU {item.sku}</p>}
                </div>
                {item.isOut ? (
                  <span className="shrink-0 text-xs font-semibold text-rose-700">Out of stock</span>
                ) : (
                  <span className="shrink-0 text-xs font-semibold text-amber-700 tabular-nums">
                    {formatCount(item.available)} left
                  </span>
                )}
              </li>
            ))}
          </ul>
          {signals.length > MAX_ROWS && (
            <p className="px-5 py-3 text-xs text-slate-500 border-t border-slate-100">
              +{signals.length - MAX_ROWS} more below reorder point
            </p>
          )}
        </>
      )}
    </section>
  );
}
