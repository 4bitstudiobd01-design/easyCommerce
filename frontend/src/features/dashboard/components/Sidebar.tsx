'use client';

import { createPortal } from 'react-dom';
import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { LucideIcon } from 'lucide-react';
import { StoreSwitcherDropdown } from '@/features/tenant/components/StoreSwitcherDropdown';
import { useGetMerchantOrderKpisQuery } from '@/features/order/api/orderApi';
import { useGetRequisitionStatsQuery } from '@/features/finance/api/financeApi';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  FolderTree,
  Users,
  UserCheck,
  UserCog,
  Truck,
  Settings,
  Store as StoreIcon,
  Layers,
  Megaphone,
  BarChart2,
  MonitorSmartphone,
  ShoppingBag,
  Target,
  Activity,
  BarChart3,
  MessageSquare,
  MessageSquareText,
  KeyRound,
  PanelLeftClose,
  PanelLeftOpen,
  Receipt,
  ChevronDown,
  Landmark,
  BookOpen,
  Star,
  Ticket,
  CreditCard,
  Contact,
  PieChart,
  ArrowLeftRight,
  LineChart,
  NotebookPen,
  Wallet,
  LibraryBig,
  ScrollText,
  Scale,
  FileSpreadsheet,
  Calculator,
  X,
} from 'lucide-react';

interface SidebarProps {
  isMobileOpen?: boolean;
  isDesktopCollapsed?: boolean;
  onClose?: () => void;
  onToggleCollapse?: () => void;
}

type BadgeKey = 'pendingOrders' | 'pendingRequisitions';

interface NavItemConfig {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Route prefix that marks this item active. Defaults to `href`. */
  match?: string;
  /** Match `/dashboard` style roots exactly instead of by prefix. */
  exact?: boolean;
  badge?: BadgeKey;
}

interface NavGroupConfig {
  key: string;
  title: string;
  items: NavItemConfig[];
  /** Groups without a key-toggle render as a static section label. */
  collapsible?: boolean;
}

const NAV_GROUPS: NavGroupConfig[] = [
  {
    key: 'overview',
    title: 'Overview',
    items: [{ label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, exact: true }],
  },
  {
    key: 'sales',
    title: 'Sales',
    collapsible: true,
    items: [
      { label: 'Orders', href: '/dashboard/orders', icon: ShoppingCart, badge: 'pendingOrders' },
      { label: 'Products', href: '/dashboard/products', icon: Package },
      { label: 'Categories', href: '/dashboard/categories', icon: FolderTree },
      { label: 'Customers', href: '/dashboard/customers', icon: Users },
      { label: 'Reviews', href: '/dashboard/reviews', icon: Star },
      { label: 'Coupons', href: '/dashboard/coupons', icon: Ticket },
      { label: 'Payments', href: '/dashboard/payments', icon: CreditCard },
      { label: 'Abandoned Carts', href: '/dashboard/abandoned-carts', icon: ShoppingBag },
    ],
  },
  {
    key: 'operations',
    title: 'Operations',
    collapsible: true,
    items: [
      { label: 'Inventory', href: '/dashboard/inventory', icon: Layers },
      { label: 'Stock Transfers', href: '/dashboard/warehouse-transfers', icon: ArrowLeftRight },
      { label: 'Purchase', href: '/dashboard/purchase', icon: Receipt },
      { label: 'Courier', href: '/dashboard/logistics', icon: Truck },
    ],
  },
  {
    key: 'crm',
    title: 'CRM & Growth',
    collapsible: true,
    items: [
      { label: 'Customers 360', href: '/dashboard/crm/customers', icon: Contact },
      { label: 'Leads Pipeline', href: '/dashboard/crm/leads', icon: Target },
      { label: 'Omnichannel Chat', href: '/dashboard/crm/chat', icon: MessageSquare },
      { label: 'Channel Credentials', href: '/dashboard/crm/channels', icon: KeyRound },
      { label: 'Customer Segments', href: '/dashboard/crm/segments', icon: PieChart },
      { label: 'Activity Hub', href: '/dashboard/crm/activities', icon: Activity },
      { label: 'CRM Analytics', href: '/dashboard/crm/analytics', icon: BarChart3 },
    ],
  },
  {
    key: 'marketing',
    title: 'Marketing',
    collapsible: true,
    items: [
      { label: 'Marketing Pixels', href: '/dashboard/marketing', icon: Megaphone },
      { label: 'SMS Marketing', href: '/dashboard/sms', icon: MessageSquareText },
      { label: 'Store Analytics', href: '/dashboard/analytics', icon: BarChart2 },
    ],
  },
  {
    key: 'finance',
    title: 'Finance',
    collapsible: true,
    items: [
      {
        label: 'Finance',
        href: '/dashboard/finance/overview',
        match: '/dashboard/finance',
        icon: Landmark,
        badge: 'pendingRequisitions',
      },
      { label: 'Accounts', href: '/dashboard/accounts/overview', match: '/dashboard/accounts', icon: BookOpen },
      { label: 'Net Profit', href: '/dashboard/net-profit', icon: LineChart },
    ],
  },
  {
    key: 'accounting',
    title: 'Accounting',
    collapsible: true,
    items: [
      { label: 'Journal Entries', href: '/dashboard/accounting/transactions/journal-entries', icon: NotebookPen },
      { label: 'Expenses', href: '/dashboard/accounting/transactions/expenses', icon: Wallet },
      { label: 'Chart of Accounts', href: '/dashboard/accounting/accounts/chart-of-accounts', icon: LibraryBig },
      { label: 'Ledger', href: '/dashboard/accounting/accounts/ledger', icon: ScrollText },
      { label: 'Profit & Loss', href: '/dashboard/accounting/reports/profit-loss', icon: FileSpreadsheet },
      { label: 'Balance Sheet', href: '/dashboard/accounting/reports/balance-sheet', icon: Scale },
      {
        label: 'Accounting Settings',
        href: '/dashboard/accounting/settings/general',
        match: '/dashboard/accounting/settings',
        icon: Calculator,
      },
    ],
  },
  {
    key: 'team',
    title: 'Team',
    collapsible: true,
    items: [
      { label: 'Human Resources', href: '/dashboard/hr/dashboard', match: '/dashboard/hr', icon: UserCheck },
      { label: 'Staff & Roles', href: '/dashboard/staff', icon: UserCog },
    ],
  },
  {
    key: 'configuration',
    title: 'Configuration',
    items: [
      { label: 'Storefront Themes', href: '/dashboard/themes', icon: MonitorSmartphone },
      { label: 'Store Settings', href: '/dashboard/settings', icon: Settings },
    ],
  },
];

const OPEN_GROUPS_STORAGE_KEY = 'bitcommerce_sidebar_open_groups';

const isItemActive = (pathname: string, item: NavItemConfig): boolean => {
  const target = item.match ?? item.href;
  if (item.exact) return pathname === target;
  return pathname === target || pathname.startsWith(`${target}/`);
};

const groupHasActiveItem = (pathname: string, group: NavGroupConfig): boolean =>
  group.items.some(item => isItemActive(pathname, item));

const buildDefaultOpenGroups = (pathname: string): Record<string, boolean> => {
  const state: Record<string, boolean> = {};
  NAV_GROUPS.forEach(group => {
    if (group.collapsible) {
      state[group.key] = group.key === 'sales' || groupHasActiveItem(pathname, group);
    }
  });
  return state;
};

interface TooltipState {
  show: boolean;
  label: string;
  badge?: string;
  top: number;
}

export const Sidebar = ({
  isMobileOpen = false,
  isDesktopCollapsed = false,
  onClose,
  onToggleCollapse,
}: SidebarProps) => {
  const pathname = usePathname();
  // The mobile drawer always shows full labels, even if desktop is collapsed.
  const collapsed = isDesktopCollapsed && !isMobileOpen;

  const { data: orderKpis } = useGetMerchantOrderKpisQuery();
  const pendingOrdersCount = orderKpis?.pendingConfirmation ?? orderKpis?.statusCounts?.PENDING ?? 0;

  const { data: reqStats } = useGetRequisitionStatsQuery(undefined, {
    pollingInterval: 30000,
  });
  const pendingRequisitionsCount = reqStats?.pendingCount ?? 0;

  const badgeCounts: Record<BadgeKey, number> = {
    pendingOrders: pendingOrdersCount,
    pendingRequisitions: pendingRequisitionsCount,
  };

  const [mounted, setMounted] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    buildDefaultOpenGroups(pathname),
  );

  // Restore the merchant's last open/closed group layout.
  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(OPEN_GROUPS_STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          setOpenGroups(prev => ({ ...prev, ...(parsed as Record<string, boolean>) }));
        }
      }
    } catch {
      localStorage.removeItem(OPEN_GROUPS_STORAGE_KEY);
    }
  }, []);

  // Always reveal the group that holds the current page.
  useEffect(() => {
    const activeGroup = NAV_GROUPS.find(group => group.collapsible && groupHasActiveItem(pathname, group));
    if (activeGroup) {
      setOpenGroups(prev => (prev[activeGroup.key] ? prev : { ...prev, [activeGroup.key]: true }));
    }
  }, [pathname]);

  // Escape closes the mobile drawer.
  useEffect(() => {
    if (!isMobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileOpen, onClose]);

  const toggleGroup = (groupKey: string) => {
    setOpenGroups(prev => {
      const next = { ...prev, [groupKey]: !prev[groupKey] };
      localStorage.setItem(OPEN_GROUPS_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const [tooltip, setTooltip] = useState<TooltipState>({ show: false, label: '', top: 0 });

  const showTooltip = useCallback(
    (e: React.MouseEvent | React.FocusEvent, label: string, badge?: string) => {
      if (!collapsed) return;
      const rect = e.currentTarget.getBoundingClientRect();
      setTooltip({ show: true, label, badge, top: rect.top + rect.height / 2 });
    },
    [collapsed],
  );

  const hideTooltip = useCallback(() => {
    setTooltip(prev => (prev.show ? { ...prev, show: false } : prev));
  }, []);

  const renderItem = (item: NavItemConfig) => {
    const active = isItemActive(pathname, item);
    const count = item.badge ? badgeCounts[item.badge] : 0;
    const badgeText = count > 0 ? String(count) : undefined;
    const Icon = item.icon;

    return (
      <li key={item.href}>
        <Link
          href={item.href}
          aria-current={active ? 'page' : undefined}
          aria-label={collapsed ? (badgeText ? `${item.label} (${badgeText})` : item.label) : undefined}
          onMouseEnter={e => showTooltip(e, item.label, badgeText)}
          onFocus={e => showTooltip(e, item.label, badgeText)}
          onMouseLeave={hideTooltip}
          onBlur={hideTooltip}
          className={`group relative flex items-center rounded-lg text-sm transition-colors duration-150 cursor-pointer
            focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]
            ${collapsed ? 'h-10 w-10 mx-auto justify-center' : 'h-9 w-full gap-3 pl-3 pr-2'}
            ${
              active
                ? 'bg-blue-600/15 text-white font-semibold'
                : 'text-slate-400 font-medium hover:bg-white/5 hover:text-slate-100'
            }`}
        >
          {active && (
            <span
              aria-hidden="true"
              className={`absolute bg-blue-500 rounded-full ${
                collapsed ? 'left-0 top-2 bottom-2 w-[3px] -translate-x-[6px]' : 'left-0 top-1.5 bottom-1.5 w-[3px]'
              }`}
            />
          )}
          <span className="relative shrink-0">
            <Icon
              aria-hidden="true"
              className={`w-[18px] h-[18px] transition-colors ${
                active ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'
              }`}
              strokeWidth={active ? 2.25 : 1.9}
            />
            {collapsed && badgeText && (
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-[#0F172A]"
              />
            )}
          </span>
          {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
          {!collapsed && badgeText && (
            <span
              className={`min-w-[20px] h-5 px-1.5 inline-flex items-center justify-center rounded-full text-[11px] font-bold tabular-nums leading-none ${
                item.badge === 'pendingRequisitions' ? 'bg-rose-500 text-white' : 'bg-blue-600 text-white'
              }`}
            >
              {badgeText}
            </span>
          )}
        </Link>
      </li>
    );
  };

  const renderGroup = (group: NavGroupConfig, index: number) => {
    const listId = `sidebar-group-${group.key}`;
    const items = <ul className="space-y-0.5">{group.items.map(renderItem)}</ul>;

    if (collapsed) {
      return (
        <div key={group.key}>
          {index > 0 && <div aria-hidden="true" className="h-px bg-slate-800 my-2 mx-2" />}
          {items}
        </div>
      );
    }

    if (!group.collapsible) {
      return (
        <div key={group.key} className={index > 0 ? 'pt-4' : 'pt-3'}>
          <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {group.title}
          </p>
          {items}
        </div>
      );
    }

    const isOpen = openGroups[group.key] ?? false;
    const hasActive = groupHasActiveItem(pathname, group);
    const groupBadge = group.items.reduce((sum, item) => sum + (item.badge ? badgeCounts[item.badge] : 0), 0);

    return (
      <div key={group.key} className="pt-3">
        <button
          type="button"
          onClick={() => toggleGroup(group.key)}
          aria-expanded={isOpen}
          aria-controls={listId}
          className="w-full h-8 flex items-center justify-between px-3 rounded-md text-[11px] font-semibold uppercase tracking-wider text-slate-400 hover:text-slate-100 hover:bg-white/5 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <span className="flex items-center gap-2">
            {group.title}
            {!isOpen && hasActive && (
              <>
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span className="sr-only">(contains current page)</span>
              </>
            )}
            {!isOpen && groupBadge > 0 && (
              <span className="min-w-[18px] h-[18px] px-1 inline-flex items-center justify-center rounded-full text-[10px] font-bold tabular-nums bg-rose-500 text-white normal-case tracking-normal">
                {groupBadge}
              </span>
            )}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`w-4 h-4 text-slate-500 transition-transform duration-200 motion-reduce:transition-none ${
              isOpen ? 'rotate-0' : '-rotate-90'
            }`}
          />
        </button>
        <div
          id={listId}
          className={`grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-out motion-reduce:transition-none ${
            isOpen ? 'grid-rows-[1fr] opacity-100 mt-1 visible' : 'grid-rows-[0fr] opacity-0 invisible'
          }`}
        >
          <div className="overflow-hidden">{items}</div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        aria-label="Merchant navigation"
        className={`fixed md:sticky top-0 left-0 z-50 h-screen bg-[#0F172A] text-slate-300 flex flex-col shrink-0 border-r border-slate-800/60
          transition-[transform,width] duration-300 ease-in-out motion-reduce:transition-none
          ${isMobileOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0'}
          ${isDesktopCollapsed ? 'md:w-[72px]' : 'md:w-64'}
        `}
      >
        {/* Brand Header */}
        <div
          className={`h-16 shrink-0 flex items-center border-b border-slate-800/60 ${
            collapsed ? 'justify-center' : 'justify-between px-4'
          }`}
        >
          <Link
            href="/dashboard"
            aria-label="BitCommerce dashboard home"
            className="flex items-center gap-2.5 min-w-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <span className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shrink-0">
              <StoreIcon aria-hidden="true" className="w-4 h-4" />
            </span>
            {!collapsed && (
              <span className="min-w-0">
                <span className="font-bold text-sm text-white tracking-tight block leading-tight truncate">
                  BitCommerce
                </span>
                <span className="text-[11px] text-slate-400 font-medium block leading-tight">Merchant Admin</span>
              </span>
            )}
          </Link>

          {isMobileOpen && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation"
              className="md:hidden w-9 h-9 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <X aria-hidden="true" className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Main"
          className={`flex-1 overflow-y-auto overflow-x-hidden pb-4 ${collapsed ? 'px-2 pt-3' : 'px-3'}
            [scrollbar-width:thin] [scrollbar-color:theme(colors.slate.700)_transparent]`}
        >
          {NAV_GROUPS.map(renderGroup)}
        </nav>

        {/* Store Switcher */}
        {!collapsed && (
          <div className="px-3 pt-3 pb-2 border-t border-slate-800/60">
            <StoreSwitcherDropdown />
          </div>
        )}

        {/* Collapse / Expand (desktop only) */}
        {onToggleCollapse && (
          <div className="p-2 border-t border-slate-800/60 hidden md:block">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={isDesktopCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!isDesktopCollapsed}
              className={`w-full h-9 flex items-center text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                isDesktopCollapsed ? 'justify-center' : 'justify-between px-3'
              }`}
            >
              {!isDesktopCollapsed && <span>Collapse sidebar</span>}
              {isDesktopCollapsed ? (
                <PanelLeftOpen aria-hidden="true" className="w-[18px] h-[18px]" />
              ) : (
                <PanelLeftClose aria-hidden="true" className="w-[18px] h-[18px]" />
              )}
            </button>
          </div>
        )}
      </aside>

      {/* Collapsed-mode tooltip (portal so it escapes the sidebar's overflow) */}
      {mounted &&
        collapsed &&
        tooltip.show &&
        createPortal(
          <div
            role="tooltip"
            className="fixed left-[84px] z-[9999] px-2.5 py-1.5 bg-slate-800 text-white text-xs font-medium rounded-md shadow-lg whitespace-nowrap flex items-center gap-1.5 pointer-events-none
              before:content-[''] before:absolute before:right-full before:top-1/2 before:-translate-y-1/2 before:border-[4px] before:border-transparent before:border-r-slate-800"
            style={{ top: tooltip.top, transform: 'translateY(-50%)' }}
          >
            {tooltip.label}
            {tooltip.badge && (
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white leading-none">
                {tooltip.badge}
              </span>
            )}
          </div>,
          document.body,
        )}
    </>
  );
};
