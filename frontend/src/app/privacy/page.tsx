import Link from 'next/link';
import type { Metadata } from 'next';
import { LegalPage } from '@/components/landing/LegalPage';
import type { LegalSection } from '@/components/landing/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy policy | BitCommerce',
  description: 'How BitCommerce collects, uses and protects merchant and customer data.',
};

const SECTIONS: LegalSection[] = [
  {
    id: 'collection',
    title: 'Information we collect',
    content: (
      <>
        <p>We collect the information needed to run your store on BitCommerce:</p>
        <ul>
          <li>
            <strong>Merchant account:</strong> full name, email address, mobile number, store name and category, and
            your password, which is stored only as a bcrypt hash.
          </li>
          <li>
            <strong>Orders and customers:</strong> when customers order from your store, their name, phone number,
            delivery address, order items, payment reference and delivery notes.
          </li>
          <li>
            <strong>Integration credentials:</strong> the payment gateway (SSLCommerz) and courier credentials you add in
            settings so that payments and parcel booking work.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'usage',
    title: 'How we use your information',
    content: (
      <ul>
        <li>
          <strong>Running your store:</strong> the dashboard, products, stock and orders.
        </li>
        <li>
          <strong>Processing orders:</strong> invoices, courier bookings and order history.
        </li>
        <li>
          <strong>Keeping accounts safe:</strong> signing you in and keeping each store’s data separate.
        </li>
        <li>
          <strong>Messages about your store:</strong> order updates by SMS or email, plan renewals and service notices.
        </li>
      </ul>
    ),
  },
  {
    id: 'isolation',
    title: 'Keeping each store separate',
    content: (
      <p>
        Every record on BitCommerce belongs to one store, and every query is filtered by that store. Other merchants
        cannot see or reach your customers, orders, sales or stock.
      </p>
    ),
  },
  {
    id: 'sharing',
    title: 'Third-party services',
    content: (
      <>
        <p>We send data to other services only when your store needs it to work:</p>
        <ul>
          <li>
            <strong>Payments:</strong> order amounts and references go to SSLCommerz to take bKash, Nagad and card
            payments.
          </li>
          <li>
            <strong>Couriers:</strong> the delivery address, phone number and cash to collect go to the courier you book
            (Steadfast, Pathao, RedX or CarryBee).
          </li>
          <li>
            <strong>Notifications:</strong> order messages are sent through SMS and email providers.
          </li>
        </ul>
        <p>We do not sell your data or your customers’ data.</p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Security',
    content: (
      <ul>
        <li>Passwords are hashed with bcrypt and never stored in plain text</li>
        <li>Sign-in uses short-lived access tokens with refresh tokens</li>
        <li>Data is sent over HTTPS</li>
        <li>Access inside a store is limited by staff roles and permissions</li>
      </ul>
    ),
  },
  {
    id: 'retention',
    title: 'Keeping and deleting data',
    content: (
      <p>
        We keep your account and store data while your store is active. If you delete your store from store settings,
        its data is removed.
      </p>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and tracking',
    content: (
      <p>
        The BitCommerce dashboard uses only what it needs to keep you signed in and remember your settings. Merchants can
        add their own marketing pixels to their storefront; those pixels are set up and controlled by the merchant.
      </p>
    ),
  },
  {
    id: 'rights',
    title: 'Your rights',
    content: (
      <p>
        You can ask to see, correct or delete your personal data at any time. Merchants can view and manage their
        customer and order records from the dashboard.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    content: (
      <p>
        We may update this policy as the product changes. When we make a significant change we will tell you in the
        dashboard or by email.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    content: (
      <p>
        For privacy questions or data requests, send us a message through the{' '}
        <Link href="/contact" className="font-medium text-blue-700 hover:underline">
          contact page
        </Link>
        .
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy policy"
      description="How BitCommerce collects, uses and protects your store’s data and your customers’ data."
      lastUpdated="December 9, 2026"
      summary={
        <p>
          <strong className="font-medium text-slate-900">In short:</strong> we use your data to run your store, we keep
          each store’s data separate from every other store, and we do not sell your data or your customers’ data.
        </p>
      }
      sections={SECTIONS}
    />
  );
}
