/**
 * Product changelog shown on /changelog and /changelog/[slug].
 *
 * Each entry is taken from a real change in the repository's git history (the
 * date is the commit date). Add new entries at the top when a change ships;
 * never add an entry for something that has not been released.
 */

export type ChangeType = 'New' | 'Improved' | 'Fixed';

export interface ChangelogEntry {
  slug: string;
  date: string; // ISO date, yyyy-mm-dd
  type: ChangeType;
  area: string;
  title: string;
  summary: string;
  points: string[];
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    slug: 'purchase-order-and-finance-fixes',
    date: '2026-11-24',
    type: 'Fixed',
    area: 'Purchases and finance',
    title: 'Purchase order and finance fixes',
    summary: 'Purchase order status now updates correctly, and finance records stay in step with the latest schema.',
    points: [
      'Purchase order status reflects what has been received and paid',
      'Finance tables brought in line with the accounting module',
      'Payment gateway settings cleaned up',
    ],
  },
  {
    slug: 'hr-recruitment-and-attendance',
    date: '2026-09-20',
    type: 'New',
    area: 'HR',
    title: 'Recruitment and attendance deductions',
    summary: 'Track job openings and candidates, and apply a deduction policy based on attendance.',
    points: [
      'Recruitment pipeline for openings and candidates',
      'Attendance-based deduction policy for payroll',
      'HR dashboard with the key numbers in one place',
    ],
  },
  {
    slug: 'pathao-and-redx-courier-booking',
    date: '2026-09-15',
    type: 'New',
    area: 'Couriers',
    title: 'Pathao and RedX courier booking',
    summary: 'Book Pathao and RedX parcels straight from the order page, with your own courier accounts.',
    points: [
      'Connect Pathao and RedX credentials in settings',
      'Create a parcel from any order',
      'Tracking details saved on the order',
    ],
  },
  {
    slug: 'carrybee-courier-booking',
    date: '2026-09-10',
    type: 'New',
    area: 'Couriers',
    title: 'CarryBee courier booking',
    summary: 'CarryBee joins the couriers you can book from the order page, and the order confirmation summary is easier to read.',
    points: ['Connect your CarryBee account in settings', 'Clearer order confirmed summary layout'],
  },
  {
    slug: 'accounts-and-finance',
    date: '2026-09-10',
    type: 'New',
    area: 'Accounts',
    title: 'Accounts and finance',
    summary: 'A double-entry ledger that records sales, purchases and payments as they happen.',
    points: [
      'Journal entries posted automatically from sales and purchases',
      'Chart of accounts and finance reports',
    ],
  },
  {
    slug: 'server-side-marketing-pixels',
    date: '2026-09-09',
    type: 'New',
    area: 'Marketing',
    title: 'Marketing pixels with server-side events',
    summary: 'Run more than one pixel per store and send conversion events from the server, plus track what you spend on ads.',
    points: [
      'Multiple pixel instances per store',
      'Server-side conversion events, with retries if a send fails',
      'Ad spend tracking for your campaigns',
    ],
  },
  {
    slug: 'storefront-refresh-and-push-notifications',
    date: '2026-09-07',
    type: 'Improved',
    area: 'Storefront',
    title: 'Storefront refresh and push notifications',
    summary: 'A cleaner storefront, a fuller analytics dashboard and browser push notifications.',
    points: ['Updated storefront components', 'More detail on the analytics dashboard', 'Web push notifications'],
  },
  {
    slug: 'multi-step-checkout',
    date: '2026-09-06',
    type: 'New',
    area: 'Checkout',
    title: 'Multi-step checkout',
    summary: 'Checkout is split into clear steps and remembers what the customer has already entered.',
    points: ['Step-by-step checkout', 'Progress kept if the customer leaves and comes back'],
  },
  {
    slug: 'branches-and-multi-outlet-stock',
    date: '2026-09-05',
    type: 'New',
    area: 'Inventory',
    title: 'Branches and multi-outlet stock',
    summary: 'Run more than one outlet: each branch has its own stock, staff and profit and loss.',
    points: [
      'Branches with their own stock ledger, linked to a dedicated or shared warehouse',
      'Stock transfers with full history, including who made each one',
      'Staff access scoped to a branch',
      'Branch-level profit and loss in accounting',
    ],
  },
  {
    slug: 'purchases-linked-to-purchase-orders',
    date: '2026-09-05',
    type: 'Improved',
    area: 'Purchases',
    title: 'Purchases linked to purchase orders',
    summary: 'Record a purchase against its purchase order and the line items fill in for you.',
    points: ['Line items auto-filled from the selected purchase order', 'Purchases linked to the order they paid for'],
  },
  {
    slug: 'product-variant-matrix',
    date: '2026-09-04',
    type: 'Improved',
    area: 'Products',
    title: 'Product variant matrix',
    summary: 'Create every size and colour combination from one grid, and remove variants in bulk.',
    points: ['Variant matrix on the product page', 'Bulk variant delete'],
  },
  {
    slug: 'category-reordering',
    date: '2026-09-03',
    type: 'Improved',
    area: 'Products',
    title: 'Drag-and-drop category order',
    summary: 'Reorder categories by dragging them, and get a warning when a product has no cost price.',
    points: ['Drag-and-drop category ordering', 'Missing cost price warning in net profit reports'],
  },
];

export function findChangelogEntry(slug: string): ChangelogEntry | undefined {
  return CHANGELOG.find((entry) => entry.slug === slug);
}

export function formatChangelogDate(date: string, month: 'short' | 'long' = 'long'): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { month, day: 'numeric', year: 'numeric' });
}

export const CHANGE_TYPE_STYLE: Record<ChangeType, string> = {
  New: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  Improved: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Fixed: 'bg-amber-50 text-amber-800 ring-amber-600/20',
};
