/** Shared control styles for the sign in and signup forms, so both read as one system. */

export const authLabelClass = 'mb-1.5 block text-sm font-medium text-slate-700';

export const authInputClass =
  'h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm shadow-sm text-slate-900 placeholder:text-slate-400 transition-colors duration-150 hover:border-slate-300 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10';

export const authPrimaryButtonClass =
  'flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgba(37,99,235,0.6)] transition-colors duration-150 hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';

export const authErrorClass =
  'rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm text-rose-800';

/** Turns an RTK Query error into a sentence a merchant can act on. */
export const describeAuthError = (err: unknown, fallback: string): string => {
  const error = err as {
    status?: unknown;
    error?: string;
    data?: { message?: string | string[]; errorSources?: Array<{ details?: string }> };
  };
  if (error?.status === 'FETCH_ERROR' || error?.error?.includes?.('Failed to fetch')) {
    return 'We could not reach BitCommerce. Check your internet connection and try again.';
  }
  const message = error?.data?.message;
  if (message) return Array.isArray(message) ? message[0] : message;
  return error?.data?.errorSources?.[0]?.details ?? fallback;
};
