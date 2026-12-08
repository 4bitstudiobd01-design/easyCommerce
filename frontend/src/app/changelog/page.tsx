import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { MobileAppBottomNav } from '@/components/landing/MobileAppBottomNav';
import { PageHero } from '@/components/landing/PageHero';
import { Reveal } from '@/components/landing/Reveal';
import { CHANGELOG, CHANGE_TYPE_STYLE, formatChangelogDate } from '@/components/landing/changelogEntries';

export const metadata: Metadata = {
  title: 'Changelog | BitCommerce',
  description: 'New features, improvements and fixes shipped in BitCommerce.',
};

export default function ChangelogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white pb-20 font-sans text-slate-900 antialiased md:pb-0">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow="Changelog"
          title="What is new in BitCommerce"
          description="New features, improvements and fixes, newest first."
        />

        <section className="px-6 pb-24 lg:pb-32">
          <ol className="relative mx-auto max-w-4xl">
            <span className="absolute bottom-0 left-[7px] top-2 w-px bg-slate-200 md:left-[167px]" aria-hidden="true" />
            {CHANGELOG.map((entry) => (
              <Reveal as="li" key={entry.slug} className="relative pb-10 pl-10 last:pb-0 md:grid md:grid-cols-[160px_1fr] md:gap-10 md:pl-0">
                <span
                  className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-[3px] border-white bg-blue-600 shadow-[0_0_0_1px_rgba(37,99,235,0.3)] md:left-[160px]"
                  aria-hidden="true"
                />
                <time dateTime={entry.date} className="block pt-1 text-sm text-slate-500 md:text-right">
                  {formatChangelogDate(entry.date, 'short')}
                </time>

                <Link
                  href={`/changelog/${entry.slug}`}
                  className="group mt-3 block rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md md:mt-0 md:ml-8 sm:p-8"
                >
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${CHANGE_TYPE_STYLE[entry.type]}`}>
                      {entry.type}
                    </span>
                    <span className="text-slate-500">{entry.area}</span>
                  </div>
                  <h2 className="mt-4 text-xl font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">
                    {entry.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{entry.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700">
                    Read more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>
        </section>
      </main>

      <Footer />
      <MobileAppBottomNav />
    </div>
  );
}
