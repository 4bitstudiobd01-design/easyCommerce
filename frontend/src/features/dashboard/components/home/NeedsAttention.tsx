'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, CheckCircle2 } from 'lucide-react';
import { useGetMerchantOrderKpisQuery } from '@/features/order/api/orderApi';
import { useGetInventoryStocksQuery } from '@/features/inventory/api/inventoryApi';
import { useGetCouriersDashboardQuery } from '@/features/logistics/api/logisticsApi';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCount } from './dashboardRange';
import { collectStockSignals } from './stockSignals';

type Urgency = 'high' | 'medium';

interface AttentionItem {
  id: string;
  title: string;
  detail: string;
  href: string;
  urgency: Urgency;
}

const URGENCY_DOT: Record<Urgency, string> = {
  high: 'bg-rose-500',
  medium: 'bg-amber-500',
};

export function NeedsAttention() {
  const { data: orderKpis, isLoading: isOrdersLoading } = useGetMerchantOrderKpisQuery();
  const { data: stocks = [], isLoading: isStocksLoading } = useGetInventoryStocksQuery();
  const { data: couriers, isLoading: isCouriersLoading } = useGetCouriersDashboardQuery();

  const isLoading = isOrdersLoading || isStocksLoading || isCouriersLoading;

  const pendingOrders = orderKpis?.pendingConfirmation ?? orderKpis?.statusCounts?.PENDING ?? 0;
  const readyToShip = orderKpis?.readyToShip ?? 0;
  const stockSignals = collectStockSignals(stocks);
  const outOfStock = stockSignals.filter(s => s.isOut).length;
  const lowStock = stockSignals.length - outOfStock;
  const connectedCouriers = couriers?.summary?.connected?.count ?? 0;

  const items: AttentionItem[] = [];
  if (pendingOrders > 0) {
    items.push({
      id: 'pending',
      title: `${formatCount(pendingOrders)} ${pendingOrders === 1 ? 'order' : 'orders'} to confirm`,
      detail: 'Customers are waiting for confirmation',
      href: '/dashboard/orders?status=PENDING',
      urgency: 'high',
    });
  }
  if (readyToShip > 0) {
    items.push({
      id: 'ship',
      title: `${formatCount(readyToShip)} ready to ship`,
      detail: 'Book a courier pickup',
      href: '/dashboard/orders',
      urgency: 'medium',
    });
  }
  if (outOfStock > 0) {
    items.push({
      id: 'out',
      title: `${formatCount(outOfStock)} ${outOfStock === 1 ? 'product' : 'products'} out of stock`,
      detail: 'Not purchasable on your storefront',
      href: '/dashboard/inventory',
      urgency: 'high',
    });
  }
  if (lowStock > 0) {
    items.push({
      id: 'low',
      title: `${formatCount(lowStock)} running low`,
      detail: 'At or below the reorder point',
      href: '/dashboard/inventory',
      urgency: 'medium',
    });
  }
  if (couriers && connectedCouriers === 0) {
    items.push({
      id: 'courier',
      title: 'No courier connected',
      detail: 'Connect Steadfast, Pathao, RedX or others',
      href: '/dashboard/logistics',
      urgency: 'medium',
    });
  }

  return (
    <section aria-labelledby="attention-title" className="bg-white border border-slate-200 rounded-xl">
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <h2 id="attention-title" className="text-sm font-semibold text-slate-900">
          Needs attention
        </h2>
        {!isLoading && items.length > 0 && (
          <span className="text-xs font-medium text-slate-500 tabular-nums">{items.length} open</span>
        )}
      </div>

      {isLoading ? (
        <div className="px-5 pb-5 space-y-3">
          {[0, 1, 2].map(i => (
            <Skeleton key={i} className="h-10 w-full rounded-lg" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="flex items-center gap-3 px-5 pb-5">
          <CheckCircle2 aria-hidden="true" className="w-5 h-5 text-emerald-600 shrink-0" />
          <p className="text-sm text-slate-600">You&apos;re all caught up. Nothing needs action right now.</p>
        </div>
      ) : (
        <ul className="pb-2">
          {items.map(item => (
            <li key={item.id}>
              <Link
                href={item.href}
                className="group flex items-center gap-3 px-5 py-2.5 transition-colors duration-150 hover:bg-slate-50 focus:outline-none focus-visible:bg-slate-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
              >
                <span aria-hidden="true" className={`w-2 h-2 rounded-full shrink-0 ${URGENCY_DOT[item.urgency]}`} />
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-medium text-slate-900 truncate">{item.title}</span>
                  <span className="block text-xs text-slate-500 truncate">{item.detail}</span>
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="w-4 h-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-slate-600 motion-reduce:transition-none"
                />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
