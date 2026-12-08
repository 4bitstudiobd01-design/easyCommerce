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
    <div className="flex min-h-screen flex-col bg-white px-6 py-6 text-slate-900 sm:px-10 lg:py-8">
      <header className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
            <ShoppingBag aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="text-[17px] font-semibold tracking-tight text-slate-900">BitCommerce</span>
        </Link>
        <div className="flex items-center gap-4">
          {topBarExtra}
          <p className="text-sm text-slate-600">{switchPrompt}</p>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center py-12">
        <div className={`w-full ${formWidth === 'wide' ? 'max-w-[560px]' : 'max-w-[380px]'}`}>{children}</div>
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
