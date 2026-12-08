'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { useRegisterMerchantMutation } from '../api/authApi';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../slices/authSlice';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, ChevronDown } from 'lucide-react';
import {
  authErrorClass,
  authInputClass,
  authLabelClass,
  authPrimaryButtonClass,
  describeAuthError,
} from './authFormStyles';

/** Public storefront domain shown as the subdomain suffix. */
const STORE_DOMAIN = '.bitcommerce.app';

/**
 * The phone input only collects the subscriber number without the leading 0
 * (e.g. `1700000000`), matching what a Bangladeshi mobile number looks like
 * after the leading 0 is dropped for the +880 country code.
 */
const PHONE_PATTERN = /^1[3-9]\d{8}$/;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Strips any '+880'/'880'/'leading-0' a user might paste in, leaving the bare subscriber number. */
function normalizePhone(value: string): string {
  const digitsOnly = value.trim().replace(/[\s-]/g, '');
  return digitsOnly.replace(/^(?:\+?880|0)/, '');
}

/** Combines the +880 country code with the local subscriber number for submission. */
function toE164(localPhone: string): string {
  return `+880${localPhone}`;
}

const BUSINESS_TYPES = [
  'Fashion & Apparel',
  'Electronics',
  'Health & Beauty',
  'Home & Living',
  'Food & Grocery',
  'Books & Stationery',
  'Other',
];

const COUNTRIES = ['Bangladesh'];

/** Derives a URL-safe slug, matching the backend CreateStoreDto slug rule. */
function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 50);
}

export function RegisterForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [storeName, setStoreName] = useState('');
  const [subdomain, setSubdomain] = useState('');
  const [subdomainEdited, setSubdomainEdited] = useState(false);
  const [businessType, setBusinessType] = useState('');
  const [country, setCountry] = useState('Bangladesh');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [registerMerchant, { isLoading }] = useRegisterMerchantMutation();
  const dispatch = useDispatch();
  const router = useRouter();

  // The subdomain tracks the store name until the merchant customizes it.
  const handleStoreNameChange = (value: string) => {
    setStoreName(value);
    if (!subdomainEdited) {
      setSubdomain(toSlug(value));
    }
  };

  const validate = (): string | null => {
    if (fullName.trim().length < 2) {
      return 'Enter your full name';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      return 'Enter a valid email address';
    }
    const localPhone = normalizePhone(phone);
    if (localPhone && !PHONE_PATTERN.test(localPhone)) {
      return 'Enter a valid Bangladeshi mobile number, like 1712345678';
    }
    if (password.length < 8 || !/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
      return 'Use at least 8 characters with letters and numbers in your password';
    }
    if (storeName.trim().length < 2) {
      return 'Enter your store name';
    }
    if (subdomain.trim().length < 3) {
      return 'Your store address needs at least 3 characters';
    }
    if (!businessType) {
      return 'Choose what you sell';
    }
    if (!acceptedTerms) {
      return 'Accept the Terms of Service and Privacy Policy to continue';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    try {
      const localPhone = normalizePhone(phone);
      const trimmedStoreName = storeName.trim();
      const trimmedSubdomain = subdomain.trim();

      const response = await registerMerchant({
        email: email.trim(),
        password,
        fullName: fullName.trim(),
        acceptedTerms,
        ...(localPhone ? { phone: toE164(localPhone) } : {}),
        ...(trimmedStoreName && trimmedSubdomain
          ? {
              storeName: trimmedStoreName,
              storeSlug: trimmedSubdomain,
              subdomain: trimmedSubdomain,
              businessType: businessType || undefined,
              category: businessType || undefined,
              country,
              address: country || undefined,
            }
          : {}),
      }).unwrap();

      dispatch(
        setCredentials({
          user: response.user,
          token: response.accessToken,
          refreshToken: response.refreshToken,
        })
      );

      toast.success('Your store is ready');
      router.replace('/dashboard');
    } catch (err: unknown) {
      // Shown inline above the fields, so no duplicate toast.
      setErrorMsg(describeAuthError(err, 'We could not create your store. Check your details and try again.'));
    }
  };

  const optional = <span className="font-normal text-slate-500"> (optional)</span>;

  return (
    <div className="w-full">
      <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Create your store</h2>
      <p className="mt-2 text-sm text-slate-600">Your account and your store, set up in one step</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8">
        {errorMsg && (
          <div role="alert" className={`${authErrorClass} mb-5`}>
            {errorMsg}
          </div>
        )}

        <fieldset>
          <legend className="sr-only">About you</legend>
          <p aria-hidden="true" className="text-xs font-medium text-slate-500">About you</p>
          <div className="mt-3 grid grid-cols-1 items-start gap-x-4 gap-y-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className={authLabelClass}>Full name</label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Rahim Uddin"
                className={authInputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className={authLabelClass}>Email</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@yourstore.com"
                className={authInputClass}
              />
            </div>

            <div>
              <label htmlFor="phone" className={authLabelClass}>Mobile number{optional}</label>
              <div className="flex h-11 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-colors duration-150 hover:border-slate-300 focus-within:border-blue-600 focus-within:ring-4 focus-within:ring-blue-600/10">
                <span className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-sm text-slate-600 tabular-nums">
                  +880
                </span>
                <input
                  id="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  value={phone}
                  onChange={(e) => setPhone(normalizePhone(e.target.value))}
                  maxLength={10}
                  placeholder="1712345678"
                  className="min-w-0 flex-1 px-3 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className={authLabelClass}>Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  aria-describedby="password-hint"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${authInputClass} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition-colors hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {showPassword ? <EyeOff aria-hidden="true" className="h-4 w-4" /> : <Eye aria-hidden="true" className="h-4 w-4" />}
                </button>
              </div>
              <p id="password-hint" className="mt-1.5 text-xs text-slate-500">8 or more characters, letters and numbers</p>
            </div>
          </div>
        </fieldset>

        <fieldset className="mt-8 border-t border-slate-200 pt-6">
          <legend className="sr-only">Your store</legend>
          <p aria-hidden="true" className="text-xs font-medium text-slate-500">Your store</p>
          <div className="mt-3 grid grid-cols-1 items-start gap-x-4 gap-y-5 sm:grid-cols-2">
            <div>
              <label htmlFor="storeName" className={authLabelClass}>Store name</label>
              <input
                id="storeName"
                type="text"
                autoComplete="organization"
                value={storeName}
                onChange={(e) => handleStoreNameChange(e.target.value)}
                placeholder="Rahim Fashion House"
                className={authInputClass}
              />
            </div>

            <div>
              <label htmlFor="subdomain" className={authLabelClass}>Store address</label>
              <div className="flex h-11 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-colors duration-150 hover:border-slate-300 focus-within:border-blue-600 focus-within:ring-4 focus-within:ring-blue-600/10">
                <input
                  id="subdomain"
                  type="text"
                  aria-describedby="subdomain-suffix"
                  value={subdomain}
                  onChange={(e) => {
                    setSubdomainEdited(true);
                    setSubdomain(toSlug(e.target.value));
                  }}
                  placeholder="rahim-fashion"
                  className="min-w-0 flex-1 px-3 font-mono text-[13px] text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:outline-none"
                />
                <span id="subdomain-suffix" className="flex shrink-0 items-center border-l border-slate-200 bg-slate-50 px-3 font-mono text-[13px] text-slate-500">
                  {STORE_DOMAIN}
                </span>
              </div>
            </div>

            <div>
              <label htmlFor="businessType" className={authLabelClass}>What you sell</label>
              <div className="relative">
                <select
                  id="businessType"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className={`${authInputClass} cursor-pointer appearance-none pr-9 ${businessType ? '' : '!text-slate-400'}`}
                >
                  <option value="">Choose a category</option>
                  {BUSINESS_TYPES.map((type) => (
                    <option key={type} value={type} className="text-slate-900">{type}</option>
                  ))}
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              </div>
            </div>

            <div>
              <label htmlFor="country" className={authLabelClass}>Country</label>
              <div className="relative">
                <select
                  id="country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className={`${authInputClass} cursor-pointer appearance-none pr-9`}
                >
                  {COUNTRIES.map((name) => (
                    <option key={name} value={name}>{name}</option>
                  ))}
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              </div>
            </div>
          </div>
        </fieldset>

        <label htmlFor="accept-terms" className="mt-8 flex cursor-pointer items-start gap-2.5 text-sm text-slate-600">
          <input
            id="accept-terms"
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 text-blue-600 focus:ring-blue-600"
          />
          <span>
            I agree to the{' '}
            <Link href="/terms" target="_blank" className="text-blue-700 hover:underline">Terms of Service</Link>
            {' '}and{' '}
            <Link href="/privacy" target="_blank" className="text-blue-700 hover:underline">Privacy Policy</Link>
          </span>
        </label>

        <button type="submit" disabled={isLoading} className={`${authPrimaryButtonClass} mt-6`}>
          {isLoading ? 'Creating your store' : 'Create store'}
        </button>
      </form>
    </div>
  );
}
