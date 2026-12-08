// Only integrations that ship in the backend are listed here:
// payment/services (SSLCommerz) and logistics/adapters (steadfast, pathao, redx, carrybee).
// Paperfly is sandbox-only and is left out until it is live.
import { CreditCard, Truck } from 'lucide-react';
import { Reveal } from './Reveal';

const GROUPS = [
  {
    title: 'Payments',
    icon: CreditCard,
    note: 'Through SSLCommerz, with the money settled to your own merchant account',
    items: ['bKash', 'Nagad', 'Visa', 'Mastercard', 'Cash on delivery'],
  },
  {
    title: 'Couriers',
    icon: Truck,
    note: 'Book a parcel from the order page with your own courier account',
    items: ['Steadfast', 'Pathao', 'RedX', 'CarryBee'],
  },
];

export function IntegrationsSection() {
  return (
    <section id="integrations" className="scroll-mt-16 bg-slate-50 px-6 py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="text-sm font-medium text-blue-600">Integrations</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Works with the services you already use
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Add your gateway and courier credentials once in settings. No developer and no extra plugins.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
          {GROUPS.map((group, idx) => {
            const Icon = group.icon;
            return (
            <Reveal
              key={group.title}
              delay={idx * 120}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{group.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{group.note}</p>
              <ul className="mt-6 grid grid-cols-2 gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
