import type { LucideIcon } from 'lucide-react';
import { Boxes, MapPin, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { MobileAppBottomNav } from '@/components/landing/MobileAppBottomNav';
import { PageHero } from '@/components/landing/PageHero';
import { Reveal } from '@/components/landing/Reveal';

export const metadata = {
  title: 'About us | BitCommerce',
  description: 'BitCommerce is online store software for sellers in Bangladesh.',
};

const PRINCIPLES: { title: string; desc: string; icon: LucideIcon }[] = [
  {
    title: 'Built for how Bangladesh sells',
    desc: 'bKash, Nagad and card checkout through SSLCommerz, cash on delivery, and booking with Steadfast, Pathao, RedX and CarryBee are part of the product, not add-ons.',
    icon: MapPin,
  },
  {
    title: 'Your store, your data',
    desc: 'Every record belongs to one store and every query is filtered by it, so other merchants cannot see or reach your customers, orders or sales.',
    icon: ShieldCheck,
  },
  {
    title: 'One system for the whole shop',
    desc: 'Orders, stock, delivery, purchases and accounts share the same data, so a sale updates stock and the ledger without anyone typing it twice.',
    icon: Boxes,
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white pb-20 font-sans text-slate-900 antialiased md:pb-0">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow="About us"
          title="Online selling, made simpler for Bangladesh"
          description="BitCommerce started from a simple problem: online sellers here run their shop across Messenger, spreadsheets, courier websites and payment statements. We are building one place to do all of it."
        />

        <section className="px-6 pb-24 lg:pb-32">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-3">
            {PRINCIPLES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={idx * 100}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-lg font-semibold text-slate-900">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
      <MobileAppBottomNav />
    </div>
  );
}
