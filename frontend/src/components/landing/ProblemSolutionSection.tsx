import { Check, X } from 'lucide-react';
import { Reveal } from './Reveal';

const COMPARISON = [
  {
    area: 'Orders',
    before: 'Copied from Messenger into a spreadsheet',
    after: 'One list, with payment and delivery status on every order',
  },
  {
    area: 'Payments',
    before: 'Matching bKash and Nagad statements by hand',
    after: 'bKash, Nagad and card payments confirmed through SSLCommerz',
  },
  {
    area: 'Delivery',
    before: 'Booking each parcel on the courier’s own website',
    after: 'Book Steadfast, Pathao, RedX or CarryBee from the order',
  },
  {
    area: 'Stock',
    before: 'Finding out a product sold out after the order came in',
    after: 'Stock per warehouse, with low-stock warnings',
  },
  {
    area: 'Numbers',
    before: 'Guessing which products make money',
    after: 'Sales and top products for any date range',
  },
];

export function ProblemSolutionSection() {
  return (
    <section id="solutions" className="scroll-mt-16 px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-blue-600">Why BitCommerce</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Stop running your shop across five apps
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Most online sellers juggle Messenger, a spreadsheet, the courier’s website and their payment statements.
            BitCommerce puts that work in one place.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <p className="text-sm font-medium text-slate-500">How it works today</p>
            <ul className="mt-6 space-y-5">
              {COMPARISON.map((row) => (
                <li key={row.area} className="flex gap-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-500">
                    <X className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{row.area}</p>
                    <p className="mt-0.5 text-sm text-slate-500">{row.before}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delay={120}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-blue-600 to-blue-700 p-6 text-white shadow-[0_24px_48px_-24px_rgba(37,99,235,0.7)] sm:p-8"
          >
            <div className="bg-grid-white pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative">
              <p className="text-sm font-medium text-blue-100">With BitCommerce</p>
              <ul className="mt-6 space-y-5">
                {COMPARISON.map((row) => (
                  <li key={row.area} className="flex gap-4">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-blue-600">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-white">{row.area}</p>
                      <p className="mt-0.5 text-sm text-blue-100">{row.after}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
