import Link from 'next/link';
import type { Metadata } from 'next';
import { LegalPage } from '@/components/landing/LegalPage';
import type { LegalSection } from '@/components/landing/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of service | BitCommerce',
  description: 'The terms that apply when you create and run a store on BitCommerce.',
};

const SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    title: 'Accepting these terms',
    content: (
      <>
        <p>
          These terms apply to your use of BitCommerce, including the merchant dashboard and the storefronts it runs
          (together, the platform).
        </p>
        <p>
          By creating an account or using the platform you agree to these terms and to our privacy policy. If you sign
          up for a business, you confirm that you are allowed to accept these terms on its behalf.
        </p>
      </>
    ),
  },
  {
    id: 'account',
    title: 'Your account and store',
    content: (
      <ul>
        <li>
          <strong>Accurate details:</strong> give a valid email, a correct phone number and real store information.
        </li>
        <li>
          <strong>Account security:</strong> keep your sign-in details safe. You are responsible for what happens under
          your account.
        </li>
        <li>
          <strong>Your content:</strong> you keep the rights to the product photos, descriptions, trademarks and logos you
          upload.
        </li>
      </ul>
    ),
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable use',
    content: (
      <>
        <p>You must follow the trade, e-commerce and consumer rights laws of Bangladesh. You agree not to:</p>
        <ul>
          <li>Sell prohibited, counterfeit, stolen or illegal goods</li>
          <li>Run fraudulent transactions or use misleading prices</li>
          <li>Try to access another store’s data</li>
          <li>Spread malware or spam, or attack the platform</li>
          <li>Pretend to be another brand, business or government body</li>
          <li>Misuse your customers’ personal data</li>
        </ul>
      </>
    ),
  },
  {
    id: 'payments',
    title: 'Payments',
    content: (
      <ul>
        <li>
          Online payments (bKash, Nagad and cards) go through SSLCommerz using the credentials you add in settings, and
          are settled to your own merchant account.
        </li>
        <li>
          BitCommerce does not hold your customers’ money. Refunds, chargebacks and disputes are between you, your
          payment provider and your customer.
        </li>
        <li>You agree to publish clear return and refund policies for your customers.</li>
      </ul>
    ),
  },
  {
    id: 'couriers',
    title: 'Couriers and delivery',
    content: (
      <>
        <p>
          Couriers (Steadfast, Pathao, RedX and CarryBee) work under your own agreement with them. BitCommerce lets you
          book parcels and keep delivery details on the order.
        </p>
        <p>We are not responsible for courier delays, damaged parcels or parcels lost in transit.</p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Data and security',
    content: (
      <p>
        Each store’s products, orders, customers and settings are kept separate from every other store, and access within
        a store is limited by staff roles. Data is sent over HTTPS. See the{' '}
        <Link href="/privacy" className="font-medium text-blue-700 hover:underline">
          privacy policy
        </Link>{' '}
        for details.
      </p>
    ),
  },
  {
    id: 'billing',
    title: 'Plans and billing',
    content: (
      <p>
        BitCommerce has a free plan and paid plans, listed on the{' '}
        <Link href="/#pricing" className="font-medium text-blue-700 hover:underline">
          pricing section
        </Link>
        . Paid plans are billed in advance for each billing period.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    content: (
      <p>
        As far as the law allows, BitCommerce is not liable for indirect, incidental, special or consequential losses,
        including lost profits, data or business, that come from using the platform.
      </p>
    ),
  },
  {
    id: 'termination',
    title: 'Closing or suspending an account',
    content: (
      <p>
        You can delete your store at any time from store settings. We may suspend or close accounts that break these
        terms, run fraudulent transactions or put the platform at risk.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    content: (
      <p>
        For questions about these terms, send us a message through the{' '}
        <Link href="/contact" className="font-medium text-blue-700 hover:underline">
          contact page
        </Link>
        .
      </p>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalPage
      eyebrow="Terms"
      title="Terms of service"
      description="The rules that apply when you create and run a store on BitCommerce."
      lastUpdated="December 9, 2026"
      summary={
        <p>
          <strong className="font-medium text-slate-900">In short:</strong> you own your store and its content, you are
          responsible for what you sell and for following the law, and BitCommerce provides the software that runs it.
        </p>
      }
      sections={SECTIONS}
    />
  );
}
