import Link from 'next/link';
import { Suspense } from 'react';
import { ResetPasswordForm } from '@/features/auth/components/ResetPasswordForm';
import { AuthShell } from '@/features/auth/components/AuthShell';

export const metadata = {
  title: 'Reset Password | BitCommerce',
  description: 'Choose a new password for your BitCommerce merchant account.',
};

export default function ResetPasswordPage() {
  return (
    <AuthShell
      switchPrompt={
        <>
          Remembered it?{' '}
          <Link href="/login" className="font-medium text-blue-700 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <Suspense fallback={null}>
        <ResetPasswordForm />
      </Suspense>
    </AuthShell>
  );
}
