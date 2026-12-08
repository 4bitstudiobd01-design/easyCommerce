import { Reveal } from './Reveal';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';

interface Plan {
  id: string;
  code: string;
  name: string;
  description: string;
  features: string[];
  displayOrder: number;
  monthlyPriceBdt: string;
  maxStores: number | null;
  maxStaffPerStore: number | null;
}

// Mirrors the derivation in features/billing/api/billingApi.ts: NEXT_PUBLIC_API_URL
// points at a module path, so strip the trailing segment to reach the API root.
const API_ROOT = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api/v1/admin').replace(
  /\/(admin|stores|auth)$/,
  '',
);

async function fetchPlans(): Promise<Plan[] | null> {
  try {
    const res = await fetch(`${API_ROOT}/billing/plans`, {
      // Plans change rarely; this renders on every landing page view.
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;

    const payload = (await res.json()) as { data?: Plan[] };
    return payload.data ?? null;
  } catch {
    return null;
  }
}

function formatPrice(monthlyPriceBdt: string): string {
  return `৳${Number(monthlyPriceBdt).toLocaleString('en-IN')}`;
}

/** Turns the plan's real limits into the first two bullet points. */
function limitBullets(plan: Plan): string[] {
  return [
    plan.maxStores === null ? 'Unlimited stores' : `${plan.maxStores} store${plan.maxStores > 1 ? 's' : ''}`,
    plan.maxStaffPerStore === null
      ? 'Unlimited staff per store'
      : `Up to ${plan.maxStaffPerStore} staff per store`,
  ];
}

export async function Pricing() {
  const plans = await fetchPlans();

  // Prices are a commercial promise — showing a stale or invented figure is
  // worse than showing none, so the section is omitted if the API is down.
  if (!plans?.length) return null;

  // The middle tier is highlighted; with three plans that is the Growth tier.
  const popularIndex = plans.length === 3 ? 1 : -1;

  return (
    <section id="pricing" className="scroll-mt-16 bg-slate-50 px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-blue-600">Pricing</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Start free, upgrade when you grow
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Prices in taka. Every plan includes checkout, courier booking and inventory.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {plans.map((plan, index) => {
            const isPopular = index === popularIndex;
            const isFree = Number(plan.monthlyPriceBdt) <= 0;

            return (
              <Reveal
                key={plan.id}
                delay={index * 100}
                className={`relative flex flex-col rounded-3xl bg-white p-6 sm:p-8 ${
                  isPopular
                    ? 'shadow-[0_32px_64px_-24px_rgba(37,99,235,0.45)] ring-2 ring-blue-600'
                    : 'border border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
                  {isPopular && (
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{plan.description}</p>

                <p className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tabular-nums tracking-tight text-slate-900">
                    {formatPrice(plan.monthlyPriceBdt)}
                  </span>
                  <span className="text-sm text-slate-500">{isFree ? 'forever' : 'per month'}</span>
                </p>

                <Link
                  // Every plan starts with signup: this section is seen by
                  // logged-out visitors, so linking to billing settings would
                  // bounce them through the auth redirect instead.
                  href="/register"
                  className={`mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                    isPopular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'border border-slate-200 bg-white text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {isFree ? 'Start for free' : `Choose ${plan.name}`}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <ul className="mt-8 space-y-3 border-t border-slate-100 pt-6">
                  {[...limitBullets(plan), ...plan.features].map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" strokeWidth={2.25} aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-slate-500">
          Already have a store?{' '}
          <Link href="/dashboard/settings/billing" className="font-medium text-blue-700 hover:underline">
            Manage your plan from the dashboard
          </Link>
        </p>
      </div>
    </section>
  );
}
