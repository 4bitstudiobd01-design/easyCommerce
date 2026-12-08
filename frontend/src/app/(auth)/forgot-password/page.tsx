import Link from 'next/link';
import { ForgotPasswordForm } from '@/features/auth/components/ForgotPasswordForm';
import { AuthShell } from '@/features/auth/components/AuthShell';

export const metadata = {
  title: 'Forgot Password | BitCommerce',
  description: 'Reset your BitCommerce merchant account password.',
};

export default function ForgotPasswordPage() {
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
      <ForgotPasswordForm />
    </AuthShell>
  );
}
