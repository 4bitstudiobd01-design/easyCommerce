'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { MobileAppBottomNav } from './MobileAppBottomNav';
import { PageHero } from './PageHero';

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalPageProps {
  eyebrow: string;
  title: string;
  description: string;
  lastUpdated: string;
  summary: ReactNode;
  sections: LegalSection[];
}

/** Shared layout for the privacy policy and terms: hero, sticky contents list, numbered sections. */
export function LegalPage({ eyebrow, title, description, lastUpdated, summary, sections }: LegalPageProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '');

  // Highlight the section currently in the upper part of the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-96px 0px -60% 0px' },
    );
    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <div className="flex min-h-screen flex-col bg-white pb-20 font-sans text-slate-900 antialiased md:pb-0">
      <Navbar />

      <main className="flex-1">
        <PageHero eyebrow={eyebrow} title={title} description={description}>
          <p className="mt-6 text-sm text-slate-500">Last updated {lastUpdated}</p>
        </PageHero>

        <div className="px-6 pb-24 lg:pb-32">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-[240px_1fr]">
            <aside className="sticky top-24 hidden lg:block">
              <p className="text-sm font-medium text-slate-900">On this page</p>
              <nav aria-label="Sections" className="mt-4 border-l border-slate-200">
                {sections.map((section, idx) => {
                  const isActive = activeId === section.id;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                        isActive
                          ? 'border-blue-600 font-medium text-blue-700'
                          : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-900'
                      }`}
                    >
                      {idx + 1}. {section.title}
                    </a>
                  );
                })}
              </nav>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800"
              >
                Questions? Contact us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </aside>

            <div className="min-w-0">
              <div className="rounded-3xl border border-blue-100 bg-blue-50/60 p-6 text-base leading-relaxed text-slate-700 sm:p-8">
                {summary}
              </div>

              <div className="mt-12 space-y-12">
                {sections.map((section, idx) => (
                  <section key={section.id} id={section.id} className="scroll-mt-24">
                    <h2 className="flex items-baseline gap-3 text-2xl font-semibold tracking-tight text-slate-900">
                      <span className="font-mono text-base tabular-nums text-slate-400">{String(idx + 1).padStart(2, '0')}</span>
                      {section.title}
                    </h2>
                    <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600 [&_li]:pl-1 [&_strong]:font-medium [&_strong]:text-slate-900 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                      {section.content}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <MobileAppBottomNav />
    </div>
  );
}
