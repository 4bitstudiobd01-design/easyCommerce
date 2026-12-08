'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  BarChart3,
  Boxes,
  ChevronDown,
  CreditCard,
  FileText,
  HelpCircle,
  Layers,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  MessageSquare,
  Palette,
  Receipt,
  Rocket,
  ShoppingBag,
  Shirt,
  Smartphone,
  Sprout,
  Store,
  Truck,
  History,
  X,
} from 'lucide-react';
import type { RootState } from '@/store';
import { logout } from '@/features/auth/slices/authSlice';
import { UserProfileMenu } from '@/features/auth/components/UserProfileMenu';

interface MenuItem {
  title: string;
  desc: string;
  icon: LucideIcon;
  href: string;
}

type DropdownMenu = 'features' | 'solutions' | 'resources';

// Every item points at something that exists today: a section of the landing
// page, a real page, or a storefront theme that ships in storefront/themes.
const FEATURES: MenuItem[] = [
  { title: 'Orders', desc: 'Every order with payment and delivery status', icon: ShoppingBag, href: '/#features' },
  { title: 'Products and variants', desc: 'Sizes, colours, categories and SEO', icon: Layers, href: '/#features' },
  { title: 'Inventory', desc: 'Stock per warehouse, reserved on order', icon: Boxes, href: '/#features' },
  { title: 'Payments', desc: 'bKash, Nagad and cards through SSLCommerz', icon: CreditCard, href: '/#integrations' },
  { title: 'Courier booking', desc: 'Steadfast, Pathao, RedX and CarryBee', icon: Truck, href: '/#integrations' },
  { title: 'Marketing', desc: 'Coupons, pixels and abandoned carts', icon: Megaphone, href: '/#features' },
  { title: 'Storefront themes', desc: 'Five ready-made designs, no code', icon: Palette, href: '/#features' },
  { title: 'Reports', desc: 'Revenue and top products for any period', icon: BarChart3, href: '/#dashboard' },
  { title: 'Purchases and accounts', desc: 'Suppliers, purchase orders, ledger', icon: Receipt, href: '/#features' },
];

const SOLUTIONS: MenuItem[] = [
  { title: 'New online sellers', desc: 'Start on the free plan with one store', icon: Rocket, href: '/#pricing' },
  { title: 'Growing shops', desc: 'More stores and staff as orders grow', icon: Store, href: '/#pricing' },
  { title: 'Fashion and clothing', desc: 'Luxury Fashion storefront theme', icon: Shirt, href: '/#features' },
  { title: 'Grocery and organic', desc: 'Organic Grocery storefront theme', icon: Sprout, href: '/#features' },
  { title: 'Electronics and gadgets', desc: 'Tech Hub storefront theme', icon: Smartphone, href: '/#features' },
];

const RESOURCES: MenuItem[] = [
  { title: 'Blog', desc: 'Guides and selling tips', icon: FileText, href: '/blog' },
  { title: 'Changelog', desc: 'What changed in the product', icon: History, href: '/changelog' },
  { title: 'Help and FAQ', desc: 'Answers to common questions', icon: HelpCircle, href: '/#faq' },
  { title: 'Contact us', desc: 'Talk to the BitCommerce team', icon: MessageSquare, href: '/contact' },
];

const MENUS: { id: DropdownMenu; label: string; items: MenuItem[] }[] = [
  { id: 'features', label: 'Features', items: FEATURES },
  { id: 'solutions', label: 'Solutions', items: SOLUTIONS },
  { id: 'resources', label: 'Resources', items: RESOURCES },
];

function MenuLink({ item, onSelect }: { item: MenuItem; onSelect: () => void }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      onClick={onSelect}
      className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-none"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors group-hover:border-blue-200 group-hover:text-blue-600">
        <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-slate-900">{item.title}</span>
        <span className="mt-0.5 block text-xs leading-snug text-slate-500">{item.desc}</span>
      </span>
    </Link>
  );
}

function FeaturesPanel({ onSelect }: { onSelect: () => void }) {
  return (
    <div className="grid w-[760px] grid-cols-[1fr_240px] gap-2 p-2">
      <div className="grid grid-cols-2 gap-1 p-2">
        {FEATURES.map((item) => (
          <MenuLink key={item.title} item={item} onSelect={onSelect} />
        ))}
      </div>
      <Link
        href="/#features"
        onClick={onSelect}
        className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-slate-950 p-5 text-white"
      >
        <div className="bg-grid-white pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-600/40 blur-3xl" aria-hidden="true" />
        <div className="relative">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15">
            <LayoutDashboard className="h-[18px] w-[18px] text-blue-300" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <p className="mt-4 text-base font-semibold">From order to doorstep</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">
            Payment, courier booking and delivery, all on the order page.
          </p>
        </div>
        <ol className="relative mt-6 space-y-3 rounded-lg border border-white/10 bg-white/[0.04] p-3">
          {['Paid with bKash', 'Booked with Steadfast', 'Delivered'].map((step, idx, all) => (
            <li key={step} className="flex items-center gap-2.5 text-xs text-slate-300">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  idx === all.length - 1 ? 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]' : 'bg-slate-500'
                }`}
                aria-hidden="true"
              />
              {step}
            </li>
          ))}
        </ol>
        <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-blue-300">
          See all features
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
}

function ListPanel({ items, onSelect }: { items: MenuItem[]; onSelect: () => void }) {
  return (
    <div className="w-[340px] p-2">
      {items.map((item) => (
        <MenuLink key={item.title} item={item} onSelect={onSelect} />
      ))}
    </div>
  );
}

export function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<DropdownMenu | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<DropdownMenu | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Turn the bar from transparent to frosted once the page scrolls
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile drawer on desktop resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Clear any pending hover-close timer on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Close menus on Escape so keyboard users are not trapped
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setActiveDropdown(null);
      setIsMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Lock background scroll while the mobile drawer is open
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  const openMenu = (menu: DropdownMenu) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveDropdown(menu);
  };

  const scheduleClose = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 200);
  };

  const closeAll = () => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully.');
    closeAll();
  };

  const isSolid = isScrolled || isMobileMenuOpen || activeDropdown !== null;

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        isSolid
          ? 'border-slate-200/70 bg-white/80 shadow-[0_1px_0_rgba(15,23,42,0.02),0_8px_24px_-16px_rgba(15,23,42,0.15)] backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" onClick={closeAll}>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-b from-blue-500 to-blue-700 text-white shadow-[0_4px_12px_-4px_rgba(37,99,235,0.6)] ring-1 ring-inset ring-white/20">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-base font-semibold tracking-tight text-slate-900">BitCommerce</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {MENUS.map((menu) => {
            const isOpen = activeDropdown === menu.id;
            return (
              <div
                key={menu.id}
                className="relative"
                onMouseEnter={() => openMenu(menu.id)}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  onClick={() => setActiveDropdown(isOpen ? null : menu.id)}
                  aria-expanded={isOpen}
                  aria-controls={`nav-panel-${menu.id}`}
                  className={`flex h-9 items-center gap-1 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isOpen ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900'
                  }`}
                >
                  {menu.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`nav-panel-${menu.id}`}
                    className={`absolute top-full pt-3 ${menu.id === 'features' ? '-left-40' : '-left-4'}`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_24px_48px_-16px_rgba(15,23,42,0.25)] ring-1 ring-slate-900/5">
                      {menu.id === 'features' ? (
                        <FeaturesPanel onSelect={closeAll} />
                      ) : (
                        <ListPanel items={menu.items} onSelect={closeAll} />
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <Link
            href="/#pricing"
            className="flex h-9 items-center rounded-lg px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100/70 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Pricing
          </Link>
          <Link
            href="/contact"
            className="flex h-9 items-center rounded-lg px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100/70 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {mounted && isAuthenticated && user ? (
            <>
              <Link
                href="/dashboard"
                className="flex h-9 items-center rounded-lg px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100/70 hover:text-slate-900"
              >
                Dashboard
              </Link>
              <UserProfileMenu />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="flex h-9 items-center rounded-lg px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100/70 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="group inline-flex h-9 items-center gap-1.5 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Start free
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200/70 bg-white px-6 pb-28 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile" className="divide-y divide-slate-100">
            {MENUS.map((menu) => {
              const isExpanded = mobileExpandedSection === menu.id;
              return (
                <div key={menu.id}>
                  <button
                    type="button"
                    onClick={() => setMobileExpandedSection(isExpanded ? null : menu.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-center justify-between py-4 text-base font-medium text-slate-900"
                  >
                    {menu.label}
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isExpanded && (
                    <div className="-mx-3 pb-3">
                      {menu.items.map((item) => (
                        <MenuLink key={item.title} item={item} onSelect={closeAll} />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Link href="/#pricing" onClick={closeAll} className="block py-4 text-base font-medium text-slate-900">
              Pricing
            </Link>
            <Link href="/contact" onClick={closeAll} className="block py-4 text-base font-medium text-slate-900">
              Contact
            </Link>
          </nav>

          <div className="mt-6 grid gap-3">
            {mounted && isAuthenticated && user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={closeAll}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-medium text-white"
                >
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  Open dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Log out ({user.fullName || user.email})
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/register"
                  onClick={closeAll}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-medium text-white"
                >
                  Start free
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/login"
                  onClick={closeAll}
                  className="flex h-12 items-center justify-center rounded-xl border border-slate-200 text-sm font-medium text-slate-700"
                >
                  Log in
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
