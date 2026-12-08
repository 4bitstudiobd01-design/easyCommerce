import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Boxes,
  CheckCircle2,
  CreditCard,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Truck,
  Users,
} from 'lucide-react';

type CourierState = 'Delivered' | 'In transit' | 'Booked' | 'Not booked';

interface PreviewOrder {
  id: string;
  customer: string;
  area: string;
  amount: string;
  paymentLabel: string;
  paid: boolean;
  courier: string;
  courierState: CourierState;
}

// Illustrative rows for the product preview. Courier and payment names are the
// integrations the platform actually ships (SSLCommerz, Steadfast, Pathao, RedX, CarryBee).
const PREVIEW_ORDERS: PreviewOrder[] = [
  { id: '#1048', customer: 'Nusrat Jahan', area: 'Mirpur, Dhaka', amount: '৳1,850', paymentLabel: 'bKash', paid: true, courier: 'Steadfast', courierState: 'In transit' },
  { id: '#1047', customer: 'Tanvir Ahmed', area: 'Agrabad, Chattogram', amount: '৳3,200', paymentLabel: 'COD', paid: false, courier: 'Pathao', courierState: 'Booked' },
  { id: '#1046', customer: 'Farzana Akter', area: 'Zindabazar, Sylhet', amount: '৳2,450', paymentLabel: 'Nagad', paid: true, courier: 'RedX', courierState: 'Delivered' },
  { id: '#1045', customer: 'Rakib Hasan', area: 'Uttara, Dhaka', amount: '৳1,250', paymentLabel: 'COD', paid: false, courier: '—', courierState: 'Not booked' },
  { id: '#1044', customer: 'Sadia Islam', area: 'Shaheb Bazar, Rajshahi', amount: '৳4,100', paymentLabel: 'Card', paid: true, courier: 'CarryBee', courierState: 'Delivered' },
];

const COURIER_BADGE: Record<CourierState, string> = {
  Delivered: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  'In transit': 'bg-blue-50 text-blue-700 ring-blue-600/20',
  Booked: 'bg-slate-100 text-slate-700 ring-slate-500/20',
  'Not booked': 'bg-amber-50 text-amber-800 ring-amber-600/20',
};

const SIDEBAR = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Orders', icon: ShoppingBag, active: true },
  { label: 'Products', icon: Package },
  { label: 'Inventory', icon: Boxes },
  { label: 'Customers', icon: Users },
  { label: 'Couriers', icon: Truck },
  { label: 'Payments', icon: CreditCard },
  { label: 'Reports', icon: BarChart3 },
];

function ProductPreview() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_40px_80px_-32px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/5">
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="mx-auto truncate rounded-md bg-white px-3 py-1 font-mono text-xs text-slate-400 ring-1 ring-slate-200">
          urbanstyle.bitcommerce.app/dashboard/orders
        </span>
      </div>

      <div className="flex">
        <aside className="hidden w-48 shrink-0 border-r border-slate-100 bg-slate-50/60 p-3 md:block">
          <div className="flex items-center gap-2 px-2 pb-4 pt-1">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-600 text-white">
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold text-slate-900">Urban Style</span>
          </div>
          <ul className="space-y-0.5">
            {SIDEBAR.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className={`flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm ${
                    item.active ? 'bg-white font-medium text-slate-900 shadow-sm ring-1 ring-slate-200' : 'text-slate-500'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${item.active ? 'text-blue-600' : ''}`} strokeWidth={1.75} aria-hidden="true" />
                  {item.label}
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="min-w-0 flex-1 p-5 text-left sm:p-6">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-base font-semibold text-slate-900">Orders</p>
            <p className="text-xs text-slate-500">Today</p>
          </div>

          <dl className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: 'New orders', value: '38' },
              { label: 'To book', value: '6' },
              { label: 'COD to collect', value: '৳24,600' },
            ].map((kpi) => (
              <div key={kpi.label} className="rounded-xl border border-slate-200 p-3 sm:p-4">
                <dt className="text-xs text-slate-500">{kpi.label}</dt>
                <dd className="mt-1 text-lg font-semibold tabular-nums text-slate-900 sm:text-xl">{kpi.value}</dd>
              </div>
            ))}
          </dl>

          <table className="mt-5 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-500">
                <th scope="col" className="pb-2 font-medium">Order</th>
                <th scope="col" className="hidden pb-2 font-medium sm:table-cell">Payment</th>
                <th scope="col" className="pb-2 font-medium">Courier</th>
                <th scope="col" className="pb-2 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody>
              {PREVIEW_ORDERS.map((order) => (
                <tr key={order.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-3 pr-3">
                    <p className="font-medium text-slate-900">
                      <span className="font-mono text-xs text-slate-400">{order.id}</span> {order.customer}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{order.area}</p>
                  </td>
                  <td className="hidden py-3 pr-3 sm:table-cell">
                    <span className="text-slate-700">{order.paymentLabel}</span>
                    <span className="ml-1.5 text-xs text-slate-400">{order.paid ? 'Paid' : 'On delivery'}</span>
                  </td>
                  <td className="py-3 pr-3">
                    <p className="text-slate-700">{order.courier}</p>
                    <span
                      className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${COURIER_BADGE[order.courierState]}`}
                    >
                      {order.courierState}
                    </span>
                  </td>
                  <td className="py-3 text-right font-medium tabular-nums text-slate-900">{order.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function FloatingNotice({
  title,
  detail,
  icon: Icon,
  tone,
  className,
}: {
  title: string;
  detail: string;
  icon: typeof CheckCircle2;
  tone: string;
  className: string;
}) {
  return (
    <div
      className={`absolute z-10 hidden w-72 items-start gap-3 rounded-xl border border-white/60 bg-white/80 p-4 text-left shadow-[0_20px_40px_-16px_rgba(15,23,42,0.3)] ring-1 ring-slate-900/5 backdrop-blur-md lg:flex ${className}`}
      aria-hidden="true"
    >
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${tone}`}>
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <p className="text-sm font-medium text-slate-900">{title}</p>
        <p className="mt-0.5 text-xs text-slate-500">{detail}</p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-6 pb-20 pt-16 sm:pt-20 lg:pb-28">
      <div
        className="bg-grid-slate absolute inset-0 -z-10"
        style={{ maskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, #000 40%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, #000 40%, transparent 100%)' }}
        aria-hidden="true"
      />
      <div
        className="absolute left-1/2 top-0 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-blue-400/20 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-4xl text-center">
        <Link
          href="/#integrations"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 py-1 pl-1 pr-3 text-sm text-slate-600 shadow-sm backdrop-blur transition-colors hover:border-slate-300"
        >
          <span className="rounded-full bg-blue-600 px-2 py-0.5 text-xs font-medium text-white">Couriers</span>
          <span className="hidden sm:inline">Book Steadfast, Pathao, RedX and CarryBee</span>
          <span className="sm:hidden">Book 4 couriers from one page</span>
          <ArrowRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
        </Link>

        <h1 className="mt-8 text-4xl font-semibold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
          Sell online, from order <br className="hidden sm:block" />
          to <span className="text-blue-600">doorstep</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
          Take bKash, Nagad and card payments, book couriers from the order page, and keep stock right across warehouses.
          One dashboard for your whole online shop in Bangladesh.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/register"
            className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgba(37,99,235,0.6)] transition-all hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-auto"
          >
            Create your store
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <Link
            href="/#pricing"
            className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-7 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-auto"
          >
            See pricing
          </Link>
        </div>
        <p className="mt-5 text-sm text-slate-500">Free plan available. No developer needed.</p>
      </div>

      <div className="relative mx-auto mt-16 max-w-5xl lg:mt-20">
        <FloatingNotice
          title="bKash payment confirmed"
          detail="#1048 · ৳1,850 via SSLCommerz"
          icon={CheckCircle2}
          tone="bg-emerald-50 text-emerald-600"
          className="animate-float -left-16 top-24"
        />
        <FloatingNotice
          title="Parcel booked with Steadfast"
          detail="#1047 · tracking code added"
          icon={Truck}
          tone="bg-blue-50 text-blue-600"
          className="animate-float-delayed -right-16 bottom-20"
        />
        <div className="[perspective:2000px]">
          <div className="transition-transform duration-700 lg:[transform:rotateX(8deg)] lg:hover:[transform:rotateX(0deg)]">
            <ProductPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
