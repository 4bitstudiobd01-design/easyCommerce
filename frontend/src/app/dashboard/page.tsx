'use client';

import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useGetMyStoreQuery } from '@/features/tenant/api/tenantApi';
import { useRouter } from 'next/navigation';

// New Dashboard Components
import { DashboardHeaderTitle } from '@/features/dashboard/components/home/DashboardHeaderTitle';
import { KpiSection } from '@/features/dashboard/components/home/KpiSection';
import { NeedsAttention } from '@/features/dashboard/components/home/NeedsAttention';
import { RecentOrdersTable } from '@/features/dashboard/components/home/RecentOrdersTable';
import { LowStockList } from '@/features/dashboard/components/home/LowStockList';
import { TopProductsList } from '@/features/dashboard/components/home/TopProductsList';
import { SalesOverviewChart } from '@/features/dashboard/components/home/SalesOverviewChart';
import {
  DEFAULT_DASHBOARD_RANGE,
  DashboardRangeKey,
  isDashboardRangeKey,
} from '@/features/dashboard/components/home/dashboardRange';

const RANGE_STORAGE_KEY = 'bitcommerce_dashboard_range';

export default function DashboardOverviewPage() {
  const router = useRouter();
  const { data: store, refetch: refetchStore } = useGetMyStoreQuery();

  // One reporting period drives every figure on the page.
  const [range, setRange] = useState<DashboardRangeKey>(DEFAULT_DASHBOARD_RANGE);

  useEffect(() => {
    const saved = localStorage.getItem(RANGE_STORAGE_KEY);
    if (isDashboardRangeKey(saved)) setRange(saved);
  }, []);

  const handleRangeChange = (next: DashboardRangeKey) => {
    setRange(next);
    localStorage.setItem(RANGE_STORAGE_KEY, next);
  };

  // Handle theme payment redirects
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const themePayment = params.get('theme_payment');
      if (themePayment === 'success') {
        if (store) {
          try {
            refetchStore();
          } catch (e) {}
        }
        toast.success('Payment received via SSLCommerz. Your premium theme is unlocked and active.');
        window.history.replaceState({}, document.title, window.location.pathname);
        router.push('/dashboard/themes');
      } else if (themePayment === 'failed' || themePayment === 'cancelled') {
        toast.error(`Payment ${themePayment}. Theme unlock was not completed.`);
        window.history.replaceState({}, document.title, window.location.pathname);
        router.push('/dashboard/themes');
      }
    }
  }, [store, router, refetchStore]);

  return (
    <div className="space-y-5 pb-8">
      <DashboardHeaderTitle range={range} onRangeChange={handleRangeChange} />

      <KpiSection range={range} />

      {/* Revenue trend beside the things that need action today */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <SalesOverviewChart range={range} />
        </div>
        <div className="flex flex-col gap-5">
          <NeedsAttention />
          <TopProductsList range={range} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <div className="lg:col-span-2">
          <RecentOrdersTable />
        </div>
        <LowStockList />
      </div>
    </div>
  );
}
