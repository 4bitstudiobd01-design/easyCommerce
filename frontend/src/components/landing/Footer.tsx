import Link from 'next/link';
import { ArrowRight, ShoppingBag } from 'lucide-react';

const LINK_GROUPS = [
  {
    title: 'Product',
    links: [
      { href: '/#features', label: 'Features' },
      { href: '/#pricing', label: 'Pricing' },
      { href: '/#integrations', label: 'Integrations' },
      { href: '/changelog', label: 'Changelog' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { href: '/blog', label: 'Blog' },
      { href: '/#faq', label: 'Help center' },
      { href: '/#how-it-works', label: 'How it works' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About us' },
      { href: '/contact', label: 'Contact us' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy policy' },
      { href: '/terms', label: 'Terms of service' },
      { href: '/terms', label: 'Refund policy' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="w-full">
      <div className="px-6 pb-24">
        <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 px-6 py-16 text-center shadow-[0_40px_80px_-32px_rgba(37,99,235,0.6)] sm:px-12 sm:py-20">
          <div
            className="bg-grid-white absolute inset-0 -z-10"
            style={{
              maskImage: 'radial-gradient(ellipse 60% 70% at 50% 0%, #000 30%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 60% 70% at 50% 0%, #000 30%, transparent 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute -top-24 left-1/2 -z-10 h-64 w-[600px] -translate-x-1/2 rounded-full bg-blue-300/30 blur-3xl"
            aria-hidden="true"
          />
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Open your store today
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-blue-100">
            Start on the free plan and upgrade when your orders grow.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/register"
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-7 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-700 sm:w-auto"
            >
              Create your store
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-white/30 px-7 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-slate-950 px-6 py-16 text-slate-400">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
            <div className="col-span-2">
              <Link href="/" className="inline-flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-base font-semibold text-white">BitCommerce</span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed">
                Online store software for sellers in Bangladesh.
              </p>
            </div>

            {LINK_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-medium text-white">{group.title}</p>
                <ul className="mt-4 space-y-3 text-sm">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-12 border-t border-white/10 pt-8 text-sm text-slate-500">© 2026 BitCommerce</p>
        </div>
      </div>
    </footer>
  );
}
