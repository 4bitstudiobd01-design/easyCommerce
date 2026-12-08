import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Contact | BitCommerce',
  description: 'Questions about setting up your store, payments, couriers or plans? Send the BitCommerce team a message.',
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
