'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { useForgotPasswordMutation, useResetPasswordMutation } from '../api/authApi';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import {
  authErrorClass,
  authInputClass,
  authLabelClass,
  authPrimaryButtonClass,
  describeAuthError,
} from './authFormStyles';

/** Matches the backend's 60s request cooldown (RequestPasswordResetService). */
const RESEND_COOLDOWN_SECONDS = 60;
const COOLDOWN_STORAGE_PREFIX = 'bitcommerce_reset_otp_cooldown_';

/**
 * The cooldown "expires at" timestamp is persisted per-email in localStorage so a
 * page refresh doesn't reset the visible timer back to 60s — the backend's own
 * cooldown (passwordResetLastRequestedAt) is unaffected by the refresh either way,
 * this just keeps the UI honest about how much of it is actually left.
 *
 * Returns `null` when no cooldown was ever recorded for this email (first visit —
 * a fresh 60s window should start), vs. `0` when one was recorded but has already
 * run out (a refresh long after the code was sent — the button should already be
 * enabled, not restarted).
 */
function readStoredCooldownSeconds(email: string): number | null {
  if (!email) return null;
  try {
    const stored = localStorage.getItem(COOLDOWN_STORAGE_PREFIX + email);
    if (stored === null) return null;
    return Math.max(0, Math.ceil((Number(stored) - Date.now()) / 1000));
  } catch {
    return null;
  }
}

function storeCooldownExpiry(email: string): void {
  try {
    localStorage.setItem(COOLDOWN_STORAGE_PREFIX + email, String(Date.now() + RESEND_COOLDOWN_SECONDS * 1000));
  } catch {
    // Ignore — localStorage may be unavailable (private mode, etc.); the cooldown just won't survive a refresh.
  }
}

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const emailFromQuery = searchParams.get('email') || '';

  const [email, setEmail] = useState(emailFromQuery);
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  // Always starts at the full cooldown on the server (localStorage isn't available
  // there) so the initial markup matches between server and client and React can
  // hydrate cleanly; the real remaining time (if any) is read from localStorage in
  // the effect below, right after mount.
  const [resendCooldown, setResendCooldown] = useState(RESEND_COOLDOWN_SECONDS);

  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const [forgotPassword, { isLoading: isResending }] = useForgotPasswordMutation();
  const router = useRouter();

  // Runs once on mount (client-only): resume whatever cooldown time is actually
  // left for this email, or start a fresh window if none was stored yet.
  useEffect(() => {
    if (emailFromQuery) {
      const remaining = readStoredCooldownSeconds(emailFromQuery);
      if (remaining === null) {
        // Never recorded before — this is presumed to be a fresh landing right
        // after a code was sent, so start the real 60s window now.
        storeCooldownExpiry(emailFromQuery);
      } else {
        // Recorded before — trust it exactly, whether time is left or it has
        // already run out (don't restart the cooldown on a plain refresh).
        setResendCooldown(remaining);
      }
    }

    const timer = setInterval(() => {
      setResendCooldown((seconds) => Math.max(0, seconds - 1));
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleResend = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMsg('Enter the email address on your account first');
      return;
    }

    try {
      await forgotPassword({ email: trimmedEmail }).unwrap();
      toast.success('New code sent to your email');
      storeCooldownExpiry(trimmedEmail);
      setResendCooldown(RESEND_COOLDOWN_SECONDS);
    } catch (err: unknown) {
      setErrorMsg(describeAuthError(err, 'We could not send a new code. Try again in a minute.'));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!/^\d{6}$/.test(otp)) {
      setErrorMsg('Enter the 6-digit code from your email');
      return;
    }
    if (newPassword.length < 6 || newPassword.length > 72) {
      setErrorMsg('Use 6 to 72 characters for your new password');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg('The two passwords do not match');
      return;
    }

    try {
      await resetPassword({ email: email.trim(), otp, newPassword }).unwrap();

      toast.success('Password changed. Sign in with your new password');
      router.push('/login');
    } catch (err: unknown) {
      setErrorMsg(describeAuthError(err, 'We could not reset your password. Check the code and try again.'));
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Choose a new password</h2>
      <p className="mt-2 text-sm text-slate-600">
        Enter the 6-digit code we emailed you. Changing your password signs you out on every device.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
        {errorMsg && (
          <div role="alert" className={authErrorClass}>
            {errorMsg}
          </div>
        )}

        <div>
          <label htmlFor="reset-email" className={authLabelClass}>
            Email
          </label>
          <input
            id="reset-email"
            type="email"
            autoComplete="email"
            readOnly={!!emailFromQuery}
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@yourstore.com"
            className={`${authInputClass} read-only:bg-slate-50 read-only:text-slate-600`}
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="reset-code" className="text-sm font-medium text-slate-700">
              Reset code
            </label>
            <button
              type="button"
              onClick={handleResend}
              disabled={isResending || resendCooldown > 0}
              className="text-sm text-blue-700 tabular-nums hover:underline disabled:cursor-not-allowed disabled:text-slate-500 disabled:no-underline"
            >
              {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : isResending ? 'Sending' : 'Resend code'}
            </button>
          </div>
          <input
            id="reset-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={otp}
            onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="000000"
            className={`${authInputClass} font-mono text-base tracking-[0.4em] placeholder:tracking-[0.4em]`}
          />
        </div>

        <div>
          <label htmlFor="reset-new-password" className={authLabelClass}>
            New password
          </label>
          <div className="relative">
            <input
              id="reset-new-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              aria-describedby="reset-password-hint"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              className={`${authInputClass} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(prev => !prev)}
              aria-label={showPassword ? 'Hide passwords' : 'Show passwords'}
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
          <p id="reset-password-hint" className="mt-1.5 text-xs text-slate-500">
            6 to 72 characters
          </p>
        </div>

        <div>
          <label htmlFor="reset-confirm-password" className={authLabelClass}>
            Confirm new password
          </label>
          <input
            id="reset-confirm-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            className={authInputClass}
          />
        </div>

        <button type="submit" disabled={isLoading} className={authPrimaryButtonClass}>
          {isLoading ? 'Saving password' : 'Save new password'}
        </button>
      </form>
    </div>
  );
}
