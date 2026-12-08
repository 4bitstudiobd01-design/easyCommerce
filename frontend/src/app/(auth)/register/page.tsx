import Link from 'next/link';
import { RegisterForm } from '@/features/auth/components/RegisterForm';
import { AuthShell } from '@/features/auth/components/AuthShell';

export const metadata = {
  title: 'Merchant Registration | BitCommerce',
  description: 'Create your merchant store account on BitCommerce SaaS platform.',
};

export default function RegisterPage() {
  return (
    <AuthShell
      formWidth="wide"
      switchPrompt={
        <>
          Already selling with us?{' '}
          <Link href="/login" className="font-medium text-blue-700 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
