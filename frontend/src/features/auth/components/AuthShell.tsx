import React from 'react';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

interface AuthShellProps {
  /** The "have an account / need an account" link at the top right. */
  switchPrompt: React.ReactNode;
  /** Extra controls for the top bar, such as the dev-only merchant switcher. */
  topBarExtra?: React.ReactNode;
  /** Width of the form column: narrow for sign in, wide for the two-column signup form. */
  formWidth?: 'narrow' | 'wide';
  children: React.ReactNode;
}

/** Shared frame for the auth pages: brand bar, the form centred on the page, legal links. */
export function AuthShell({ switchPrompt, topBarExtra, formWidth = 'narrow', children }: AuthShellProps) {
  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-hidden bg-slate-50 px-6 py-6 text-slate-900 sm:px-10 lg:py-8">
      <div
        className="bg-grid-slate absolute inset-0 -z-10"
        style={{
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, #000 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, #000 40%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute left-1/2 top-0 -z-10 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-blue-400/20 blur-[120px]"
        aria-hidden="true"
      />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-b from-blue-500 to-blue-700 text-white shadow-[0_4px_12px_-4px_rgba(37,99,235,0.6)] ring-1 ring-inset ring-white/20">
            <ShoppingBag aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="text-base font-semibold tracking-tight text-slate-900">BitCommerce</span>
        </Link>
        <div className="flex items-center gap-4">
          {topBarExtra}
          <p className="hidden text-sm text-slate-600 sm:block">{switchPrompt}</p>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center py-12">
        <div className={`w-full ${formWidth === 'wide' ? 'max-w-[640px]' : 'max-w-[440px]'}`}>
          <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_32px_64px_-32px_rgba(15,23,42,0.25)] ring-1 ring-slate-900/5 backdrop-blur-xl sm:p-10">
            {children}
          </div>
          <p className="mt-6 text-center text-sm text-slate-600 sm:hidden">{switchPrompt}</p>
        </div>
      </main>

      <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
        <Link href="/privacy" className="transition-colors hover:text-slate-900">
          Privacy
        </Link>
        <Link href="/terms" className="transition-colors hover:text-slate-900">
          Terms
        </Link>
        <Link href="/contact" className="transition-colors hover:text-slate-900">
          Help
        </Link>
        <span>© 2026 BitCommerce</span>
      </nav>
    </div>
  );
}
