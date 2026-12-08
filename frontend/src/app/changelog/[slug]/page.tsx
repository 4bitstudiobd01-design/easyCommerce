import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Calendar, Check } from 'lucide-react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { MobileAppBottomNav } from '@/components/landing/MobileAppBottomNav';
import {
  CHANGELOG,
  CHANGE_TYPE_STYLE,
  findChangelogEntry,
  formatChangelogDate,
} from '@/components/landing/changelogEntries';

export function generateStaticParams() {
  return CHANGELOG.map((entry) => ({ slug: entry.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const entry = findChangelogEntry(params.slug);
  if (!entry) return { title: 'Update not found | BitCommerce' };
  return { title: `${entry.title} | BitCommerce changelog`, description: entry.summary };
}

export default function ChangelogEntryPage({ params }: { params: { slug: string } }) {
  const entry = findChangelogEntry(params.slug);
  if (!entry) notFound();

  const index = CHANGELOG.findIndex((item) => item.slug === entry.slug);
  const newer = index > 0 ? CHANGELOG[index - 1] : null;
  const older = index < CHANGELOG.length - 1 ? CHANGELOG[index + 1] : null;

  return (
    <div className="flex min-h-screen flex-col bg-white pb-20 font-sans text-slate-900 antialiased md:pb-0">
      <Navbar />

      <main className="flex-1">
        <header className="relative isolate overflow-hidden px-6 pb-12 pt-12 sm:pt-16">
          <div
            className="bg-grid-slate absolute inset-0 -z-10"
            style={{
              maskImage: 'radial-gradient(ellipse 70% 80% at 50% 0%, #000 40%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 50% 0%, #000 40%, transparent 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute left-1/2 top-0 -z-10 h-[360px] w-[760px] -translate-x-1/2 rounded-full bg-blue-400/20 blur-[120px]"
            aria-hidden="true"
          />
          <div className="mx-auto max-w-3xl">
            <Link
              href="/changelog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All updates
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${CHANGE_TYPE_STYLE[entry.type]}`}>
                {entry.type}
              </span>
              <span>{entry.area}</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <time dateTime={entry.date}>{formatChangelogDate(entry.date)}</time>
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl">
              {entry.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">{entry.summary}</p>
          </div>
        </header>

        <section className="px-6 pb-24 lg:pb-32">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-base font-semibold text-slate-900">What changed</h2>
              <ul className="mt-5 space-y-4">
                {entry.points.map((point) => (
                  <li key={point} className="flex gap-3 text-base text-slate-700">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {(newer || older) && (
              <nav aria-label="More updates" className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {older ? (
                  <Link
                    href={`/changelog/${older.slug}`}
                    className="group rounded-2xl border border-slate-200 p-5 transition-all hover:border-blue-200 hover:shadow-md"
                  >
                    <span className="flex items-center gap-1.5 text-sm text-slate-500">
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      Older
                    </span>
                    <span className="mt-2 block text-base font-medium text-slate-900 group-hover:text-blue-700">{older.title}</span>
                  </Link>
                ) : (
                  <span />
                )}
                {newer && (
                  <Link
                    href={`/changelog/${newer.slug}`}
                    className="group rounded-2xl border border-slate-200 p-5 text-right transition-all hover:border-blue-200 hover:shadow-md"
                  >
                    <span className="flex items-center justify-end gap-1.5 text-sm text-slate-500">
                      Newer
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="mt-2 block text-base font-medium text-slate-900 group-hover:text-blue-700">{newer.title}</span>
                  </Link>
                )}
              </nav>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <MobileAppBottomNav />
    </div>
  );
}
