'use client';

import React, { useState } from 'react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useForgotPasswordMutation } from '../api/authApi';
import {
  authErrorClass,
  authInputClass,
  authLabelClass,
  authPrimaryButtonClass,
  describeAuthError,
} from './authFormStyles';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedEmail = email.trim();
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMsg('Enter the email address on your account');
      return;
    }

    try {
      await forgotPassword({ email: trimmedEmail }).unwrap();
      toast.success('Reset code sent to your email');
      router.push(`/reset-password?email=${encodeURIComponent(trimmedEmail)}`);
    } catch (err: unknown) {
      setErrorMsg(describeAuthError(err, 'We could not send a reset code. Try again in a minute.'));
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Reset your password</h2>
      <p className="mt-1.5 text-sm text-slate-600">
        We will email you a 6-digit code. It works for 10 minutes.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
        {errorMsg && (
          <div role="alert" className={authErrorClass}>
            {errorMsg}
          </div>
        )}

        <div>
          <label htmlFor="forgot-email" className={authLabelClass}>
            Email
          </label>
          <input
            id="forgot-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@yourstore.com"
            className={authInputClass}
          />
        </div>

        <button type="submit" disabled={isLoading} className={authPrimaryButtonClass}>
          {isLoading ? 'Sending code' : 'Send reset code'}
        </button>
      </form>
    </div>
  );
}
