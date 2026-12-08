'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useGetMerchantOrdersQuery, Order } from '@/features/order/api/orderApi';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatBDT } from './dashboardRange';

const RECENT_ORDER_PARAMS = { limit: 6, sortBy: 'createdAt', sortOrder: 'DESC' } as const;

type Tone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

const TONE_DOT: Record<Tone, string> = {
  neutral: 'bg-slate-400',
  info: 'bg-blue-500',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
};

const ORDER_STATUS: Record<string, { label: string; tone: Tone }> = {
  PENDING: { label: 'Pending', tone: 'warning' },
  ON_HOLD: { label: 'On hold', tone: 'warning' },
  CONFIRMED: { label: 'Confirmed', tone: 'info' },
  PROCESSING: { label: 'Processing', tone: 'info' },
  READY_TO_SHIP: { label: 'Ready to ship', tone: 'info' },
  SHIPPED: { label: 'Shipped', tone: 'info' },
  DELIVERED: { label: 'Delivered', tone: 'success' },
  COMPLETED: { label: 'Completed', tone: 'success' },
  CANCELLED: { label: 'Cancelled', tone: 'danger' },
  RETURNED: { label: 'Returned', tone: 'danger' },
  PAYMENT_FAILED: { label: 'Payment failed', tone: 'danger' },
};

const PAYMENT_STATUS: Record<Order['paymentStatus'], { label: string; tone: Tone }> = {
  PAID: { label: 'Paid', tone: 'success' },
  COD_COLLECTED: { label: 'COD collected', tone: 'success' },
  COD_PENDING: { label: 'COD due', tone: 'warning' },
  UNPAID: { label: 'Unpaid', tone: 'warning' },
  PARTIALLY_PAID: { label: 'Part paid', tone: 'warning' },
  PARTIALLY_REFUNDED: { label: 'Part refunded', tone: 'neutral' },
  REFUNDED: { label: 'Refunded', tone: 'neutral' },
  FAILED: { label: 'Failed', tone: 'danger' },
};

const humanize = (value: string) => value.charAt(0) + value.slice(1).toLowerCase().replace(/_/g, ' ');

function StatusText({ label, tone }: { label: string; tone: Tone }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-700 whitespace-nowrap">
      <span aria-hidden="true" className={`w-1.5 h-1.5 rounded-full ${TONE_DOT[tone]}`} />
      {label}
    </span>
  );
}

const formatOrderDate = (iso: string): string => {
  const date = new Date(iso);
  const sameYear = date.getFullYear() === new Date().getFullYear();
  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    ...(sameYear ? {} : { year: 'numeric' }),
  });
};

export function RecentOrdersTable() {
  const { data: response, isLoading, isError } = useGetMerchantOrdersQuery(RECENT_ORDER_PARAMS);
  const orders: Order[] = Array.isArray(response?.data) ? response.data : [];

  return (
    <section aria-labelledby="recent-orders-title" className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <h2 id="recent-orders-title" className="text-sm font-semibold text-slate-900">
          Recent orders
        </h2>
        <Link
          href="/dashboard/orders"
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors focus:outline-none focus-visible:underline"
        >
          All orders
          <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
        </Link>
      </div>

      {isLoading ? (
        <div className="px-5 pb-5 space-y-3">
          {[0, 1, 2, 3, 4].map(i => (
            <Skeleton key={i} className="h-9 w-full rounded-lg" />
          ))}
        </div>
      ) : isError ? (
        <p className="px-5 pb-5 text-sm text-slate-600">Orders could not be loaded.</p>
      ) : orders.length === 0 ? (
        <div className="px-5 pb-6">
          <p className="text-sm text-slate-900 font-medium">No orders yet</p>
          <p className="text-sm text-slate-500 mt-0.5">New storefront and manual orders will show up here.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-slate-100 bg-slate-50/60 text-left text-xs font-medium text-slate-500">
                <th scope="col" className="px-5 py-2 font-medium">Order</th>
                <th scope="col" className="px-3 py-2 font-medium">Customer</th>
                <th scope="col" className="hidden sm:table-cell px-3 py-2 font-medium">Payment</th>
                <th scope="col" className="px-3 py-2 font-medium">Status</th>
                <th scope="col" className="px-5 py-2 font-medium text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map(order => {
                const status = ORDER_STATUS[order.orderStatus] ?? { label: humanize(order.orderStatus), tone: 'neutral' as Tone };
                const payment = PAYMENT_STATUS[order.paymentStatus] ?? { label: humanize(order.paymentStatus), tone: 'neutral' as Tone };
                return (
                  <tr key={order.id} className="group hover:bg-slate-50 transition-colors duration-150">
                    <td className="px-5 py-2.5 whitespace-nowrap">
                      <Link
                        href={`/dashboard/orders/${order.id}`}
                        className="font-medium text-slate-900 hover:text-blue-700 focus:outline-none focus-visible:underline"
                      >
                        {order.orderNumber}
                      </Link>
                      <p className="text-xs text-slate-500">{formatOrderDate(order.createdAt)}</p>
                    </td>
                    <td className="px-3 py-2.5 max-w-[180px]">
                      <p className="text-slate-700 truncate" title={order.customerName}>
                        {order.customerName || 'Guest'}
                      </p>
                    </td>
                    <td className="hidden sm:table-cell px-3 py-2.5">
                      <StatusText {...payment} />
                    </td>
                    <td className="px-3 py-2.5">
                      <StatusText {...status} />
                    </td>
                    <td className="px-5 py-2.5 text-right font-medium text-slate-900 tabular-nums whitespace-nowrap">
                      {formatBDT(Number(order.grandTotal))}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
