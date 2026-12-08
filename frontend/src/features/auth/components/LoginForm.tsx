'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { useLoginMutation } from '../api/authApi';
import { setCredentials } from '../slices/authSlice';
import {
  authErrorClass,
  authInputClass,
  authLabelClass,
  authPrimaryButtonClass,
  describeAuthError,
} from './authFormStyles';

export function LoginForm() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedIdentifier = identifier.trim();
    if (!trimmedIdentifier) {
      setErrorMsg('Enter your email or phone number');
      return;
    }
    if (!password) {
      setErrorMsg('Enter your password');
      return;
    }

    try {
      const response = await login({
        identifier: trimmedIdentifier,
        password,
        rememberMe,
      }).unwrap();

      dispatch(
        setCredentials({
          user: response.user,
          token: response.accessToken,
          refreshToken: response.refreshToken,
        })
      );

      if (response.store?.id) {
        localStorage.setItem('bitcommerce_active_store_id', response.store.id);
      }

      toast.success('Signed in');

      if (response.user?.role === 'SUPER_ADMIN') {
        router.replace('/admin');
      } else {
        router.replace('/dashboard');
      }
    } catch (err: unknown) {
      // Shown inline above the fields, so no duplicate toast.
      setErrorMsg(describeAuthError(err, 'That email, phone or password is not right. Try again.'));
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Sign in to your store</h2>
      <p className="mt-2 text-sm text-slate-600">Use the email or phone number you registered with</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
        {errorMsg && (
          <div role="alert" className={authErrorClass}>
            {errorMsg}
          </div>
        )}

        <div>
          <label htmlFor="login-identifier" className={authLabelClass}>
            Email or phone
          </label>
          <input
            id="login-identifier"
            type="text"
            inputMode="email"
            autoComplete="username"
            value={identifier}
            onChange={e => setIdentifier(e.target.value)}
            placeholder="you@yourstore.com or 01XXXXXXXXX"
            className={authInputClass}
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="login-password" className="text-sm font-medium text-slate-700">
              Password
            </label>
            <Link href="/forgot-password" className="text-sm text-blue-700 hover:underline">
              Forgot password
            </Link>
          </div>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className={`${authInputClass} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(prev => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition-colors hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {showPassword ? (
                <EyeOff aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Eye aria-hidden="true" className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={e => setRememberMe(e.target.checked)}
            className="h-4 w-4 cursor-pointer rounded border-slate-300 text-blue-600 focus:ring-blue-600"
          />
          Keep me signed in for 30 days
        </label>

        <button type="submit" disabled={isLoading} className={authPrimaryButtonClass}>
          {isLoading ? 'Signing in' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
