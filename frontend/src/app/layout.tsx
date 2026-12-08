import './globals.css';
import { ReduxProvider } from '@/store/provider';
import { Metadata } from 'next';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      process.env.NEXT_PUBLIC_APP_URL ||
      'http://localhost:3000',
  ),
  title: 'BitCommerce | Online store software for Bangladesh',
  description: 'Take bKash, Nagad and card payments, book couriers and manage stock for your online shop in Bangladesh.',
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          {children}
          <Toaster position="top-right" richColors closeButton />
        </ReduxProvider>
      </body>
    </html>
  );
}
