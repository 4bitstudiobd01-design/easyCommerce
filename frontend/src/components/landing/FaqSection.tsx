'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { Reveal } from './Reveal';

const FAQS = [
  {
    q: 'How fast can I launch my store?',
    a: 'Register with your email and choose a store name. Your storefront goes live straight away at its own bitcommerce.app address, and you can add products from the dashboard.',
  },
  {
    q: 'Do I need a developer to set up bKash, Nagad or a courier?',
    a: 'No. Checkout runs through SSLCommerz with bKash, Nagad and cards built in, and Steadfast, Pathao, RedX and CarryBee booking is available from the order page. You only enter your own gateway and courier credentials in settings.',
  },
  {
    q: 'Can I use my own domain, like myshop.com?',
    a: 'Not yet. Custom domains are on the roadmap. Every store gets a free bitcommerce.app address today.',
  },
  {
    q: 'How does inventory work?',
    a: 'Products and stock are kept separate. A product holds the title, price and SEO details, while stock is counted per warehouse and reserved when an order comes in.',
  },
  {
    q: 'Can other merchants see my store data?',
    a: 'No. Every record is tied to your store and every query is filtered by it, so other merchants cannot see or reach your data.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-16 px-6 py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="text-sm font-medium text-blue-600">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Questions, answered</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Something else on your mind?{' '}
            <Link href="/contact" className="font-medium text-blue-700 hover:underline">
              Contact us
            </Link>
          </p>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-8">
          <ul className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              return (
                <li
                  key={faq.q}
                  className={`rounded-2xl border px-5 transition-colors sm:px-6 ${
                    isOpen ? 'border-slate-200 bg-white shadow-sm' : 'border-slate-200/70 bg-slate-50/60'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-slate-900 transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      {faq.q}
                      <ChevronDown
                        className={`h-[18px] w-[18px] shrink-0 text-slate-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div id={panelId} hidden={!isOpen} className="pb-5 pr-10 text-sm leading-relaxed text-slate-600">
                    {faq.a}
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
