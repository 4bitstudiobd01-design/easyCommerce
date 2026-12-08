'use client';

import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, Line, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { Reveal } from './Reveal';

// Illustrative weekly revenue for the preview (BDT thousands): this month vs the month before.
const REVENUE_WEEKS = [
  { week: 'Week 1', current: 48, previous: 41 },
  { week: 'Week 2', current: 56, previous: 47 },
  { week: 'Week 3', current: 52, previous: 50 },
  { week: 'Week 4', current: 71, previous: 54 },
];

const TOP_PRODUCTS = [
  { name: 'Cotton panjabi', revenue: 68400, share: 100 },
  { name: 'Denim jacket', revenue: 51450, share: 75 },
  { name: 'Leather sandal', revenue: 38200, share: 56 },
  { name: 'Casual t-shirt', revenue: 27500, share: 40 },
];

const POINTS = [
  'Compare any date range with the period before it',
  'See which products bring in the most revenue',
  'Get warned before a product runs out of stock',
];

function formatTaka(value: number): string {
  return `৳${value.toLocaleString('en-IN')}`;
}

function ReportsPreview() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_32px_64px_-32px_rgba(15,23,42,0.25)] sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Revenue this month</p>
          <p className="mt-1 text-3xl font-semibold tabular-nums tracking-tight text-slate-900">৳2,27,000</p>
        </div>
        <p className="text-sm text-emerald-700">
          <span className="tabular-nums">+18%</span> <span className="text-slate-500">vs last month</span>
        </p>
      </div>

      <div className="mt-6 h-48 w-full" role="img" aria-label="Weekly revenue this month compared with last month">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={REVENUE_WEEKS} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="reportsArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity={0.18} />
                <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="week"
              tick={{ fontSize: 11, fill: '#94a3b8', fontFamily: 'ui-monospace, monospace' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#94a3b8', fontFamily: 'ui-monospace, monospace' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => `${v}k`}
            />
            <Line type="monotone" dataKey="previous" stroke="#cbd5e1" strokeWidth={2} dot={false} isAnimationActive={false} />
            <Area
              type="monotone"
              dataKey="current"
              stroke="#2563eb"
              strokeWidth={2.5}
              fill="url(#reportsArea)"
              dot={{ r: 3, fill: '#2563eb', strokeWidth: 0 }}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center gap-5 text-xs text-slate-500">
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-4 rounded-full bg-blue-600" aria-hidden="true" />
          This month
        </span>
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-4 rounded-full bg-slate-300" aria-hidden="true" />
          Last month
        </span>
      </div>

      <div className="mt-8 border-t border-slate-100 pt-6">
        <p className="text-sm font-medium text-slate-900">Top products</p>
        <ul className="mt-4 space-y-4">
          {TOP_PRODUCTS.map((product) => (
            <li key={product.name}>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="text-slate-700">{product.name}</span>
                <span className="font-medium tabular-nums text-slate-900">{formatTaka(product.revenue)}</span>
              </div>
              <div className="mt-2 h-1 rounded-full bg-slate-100">
                <div className="h-1 rounded-full bg-slate-400" style={{ width: `${product.share}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function DashboardShowcaseSection() {
  return (
    <section id="dashboard" className="relative isolate scroll-mt-16 overflow-hidden px-6 py-24 lg:py-32">
      <div
        className="absolute -left-40 top-1/3 -z-10 h-[420px] w-[520px] rounded-full bg-blue-400/15 blur-[120px]"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <ReportsPreview />
        </Reveal>

        <Reveal delay={120} className="lg:col-span-5 lg:pl-4">
          <p className="text-sm font-medium text-blue-600">Reports</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Know what is selling</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Your dashboard shows revenue, orders and stock for any period, next to the period before it, so a good week
            and a slow one are easy to tell apart.
          </p>

          <ul className="mt-8 space-y-4">
            {POINTS.map((point) => (
              <li key={point} className="flex gap-3 text-base text-slate-700">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-800"
          >
            Create your store
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
