import Link from 'next/link';
import { LoginForm } from '@/features/auth/components/LoginForm';
import { DevMerchantSwitcher } from '@/features/auth/components/DevMerchantSwitcher';
import { AuthShell } from '@/features/auth/components/AuthShell';

export const metadata = {
  title: 'Merchant Sign In | BitCommerce',
  description: 'Sign in to your BitCommerce merchant control panel.',
};

export default function LoginPage() {
  return (
    <AuthShell
      topBarExtra={<DevMerchantSwitcher />}
      switchPrompt={
        <>
          New to BitCommerce?{' '}
          <Link href="/register" className="font-medium text-blue-700 hover:underline">
            Create a store
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
