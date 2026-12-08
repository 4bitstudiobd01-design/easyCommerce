/**
 * Integration ticker and capability facts for the landing page.
 *
 * Every name and figure here is counted from code in this repo — see the note
 * on each item. Keep it that way: this strip replaced hardcoded growth metrics
 * that nothing could back. If a claim stops being true, change it here.
 */

// payment/services (SSLCommerz: bKash, Nagad, cards) and
// logistics/adapters (steadfast, pathao, redx, carrybee; paperfly is sandbox-only, not listed)
const INTEGRATIONS = ['SSLCommerz', 'bKash', 'Nagad', 'Visa', 'Mastercard', 'Steadfast', 'Pathao', 'RedX', 'CarryBee'];

const CAPABILITIES = [
  // payment/services: initiate- and validate-sslcommerz-payment
  { id: 'payments', value: '3 ways to pay', label: 'bKash, Nagad and cards' },
  // logistics/adapters: steadfast, pathao, redx, carrybee
  { id: 'couriers', value: '4 couriers', label: 'Booked from the order page' },
  // storefront/themes: Default, LuxuryFashion, MinimalDark, OrganicGrocery, TechHub
  { id: 'themes', value: '5 themes', label: 'Ready-made storefront designs' },
  // sms/drivers: bulksmsbd, greenweb, smtp-email, webpush
  { id: 'notifications', value: '4 channels', label: 'SMS, email and push updates' },
];

export function MetricsStrip() {
  return (
    <section aria-label="Integrations and what is included" className="px-6 pb-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-sm text-slate-500">Works with the payment and courier services you already use</p>

        <div
          className="relative mt-6 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)',
          }}
        >
          <ul className="animate-marquee gap-12 py-2" aria-label="Supported services">
            {[...INTEGRATIONS, ...INTEGRATIONS].map((name, idx) => (
              <li
                key={`${name}-${idx}`}
                aria-hidden={idx >= INTEGRATIONS.length}
                className="shrink-0 text-xl font-semibold tracking-tight text-slate-400"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CAPABILITIES.map((item) => (
            <div key={item.id} className="flex flex-col-reverse rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <dt className="mt-1 text-sm text-slate-500">{item.label}</dt>
              <dd className="text-2xl font-semibold tracking-tight text-slate-900">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
