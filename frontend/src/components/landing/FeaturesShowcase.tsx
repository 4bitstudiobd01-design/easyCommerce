import type { LucideIcon } from 'lucide-react';
import { Boxes, CheckCircle2, CreditCard, Layers, Megaphone, Palette, Receipt, ShoppingBag, Truck } from 'lucide-react';
import { Reveal } from './Reveal';

interface Feature {
  title: string;
  desc: string;
  icon: LucideIcon;
}

const FEATURES: Feature[] = [
  {
    title: 'Products and variants',
    desc: 'Sizes, colours, categories and SEO fields for every product.',
    icon: Layers,
  },
  {
    title: 'Stock across warehouses',
    desc: 'Stock is counted per warehouse and reserved when an order comes in.',
    icon: Boxes,
  },
  {
    title: 'Storefront themes',
    desc: 'Pick one of five themes and publish your shop without writing code.',
    icon: Palette,
  },
  {
    title: 'Customers and marketing',
    desc: 'Purchase history, coupons, tracking pixels and abandoned cart recovery.',
    icon: Megaphone,
  },
  {
    title: 'Purchases and accounts',
    desc: 'Suppliers, purchase orders and a double-entry ledger kept in step with sales.',
    icon: Receipt,
  },
];

const ORDER_TIMELINE = [
  { time: '10:42', title: 'Order placed', detail: '2 items · ৳2,450', icon: ShoppingBag },
  { time: '10:43', title: 'Paid with bKash', detail: 'Payment confirmed through SSLCommerz', icon: CreditCard },
  { time: '11:15', title: 'Booked with Steadfast', detail: 'Tracking code added to the order', icon: Truck },
  { time: 'Next day', title: 'Delivered', detail: 'COD and delivery status on the order', icon: CheckCircle2 },
];

const CARD =
  'group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.05]';

function CardGlow() {
  return (
    <div
      className="pointer-events-none absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-blue-500/0 blur-3xl transition-colors duration-500 group-hover:bg-blue-500/20"
      aria-hidden="true"
    />
  );
}

function OrderJourney() {
  return (
    <Reveal className={`${CARD} flex h-full flex-col p-6 sm:col-span-2 sm:p-8 lg:row-span-2`}>
      <CardGlow />
      <div className="relative">
        <h3 className="text-xl font-semibold text-white">From order to doorstep</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
          Every step of an order lives on the order itself, so you and your staff never have to ask where a parcel is.
        </p>
      </div>

      <div className="relative mt-8 flex-1 rounded-2xl border border-white/10 bg-slate-900/80 p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-sm font-medium text-white">
            <span className="font-mono text-xs text-slate-500">#1046</span> Farzana Akter
          </p>
          <p className="text-xs text-slate-500">Zindabazar, Sylhet</p>
        </div>

        <ol className="mt-6">
          {ORDER_TIMELINE.map((step, idx) => {
            const isLast = idx === ORDER_TIMELINE.length - 1;
            const Icon = step.icon;
            return (
              <Reveal as="li" key={step.title} delay={200 + idx * 180} className="relative flex gap-4 pb-6 last:pb-0">
                {!isLast && <span className="absolute left-4 top-9 h-[calc(100%-2.25rem)] w-px bg-white/10" aria-hidden="true" />}
                <span
                  className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    isLast
                      ? 'bg-blue-600 text-white shadow-[0_0_24px_rgba(37,99,235,0.6)]'
                      : 'bg-white/5 text-slate-300 ring-1 ring-white/10'
                  }`}
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pt-1">
                  <div>
                    <p className="text-sm font-medium text-white">{step.title}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{step.detail}</p>
                  </div>
                  <p className="font-mono text-xs tabular-nums text-slate-500">{step.time}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </Reveal>
  );
}

export function FeaturesShowcase() {
  return (
    <section id="features" className="relative isolate scroll-mt-16 overflow-hidden bg-slate-950 px-6 py-24 lg:py-32">
      <div
        className="bg-grid-white absolute inset-0 -z-10"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 50% at 50% 0%, #000 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 50% at 50% 0%, #000 30%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute left-1/2 top-0 -z-10 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/25 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-blue-400">Features</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Everything a growing shop needs
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-400">
            Orders, stock, delivery, storefront and accounts share the same data, so nothing has to be typed twice.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <OrderJourney />
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Reveal key={feat.title} delay={(idx % 3) * 100} className={`${CARD} p-6 sm:p-7`}>
                <CardGlow />
                <div className="relative">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-b from-white/10 to-white/[0.02] text-blue-300 ring-1 ring-white/10">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-white">{feat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{feat.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
