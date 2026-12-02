// utils/format.js
// Shared formatting helpers for the admin dashboard.

export function formatNaira(amount) {
  const value = Number(amount) || 0;
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatDateTime(isoString) {
  if (!isoString) return '-';
  const date = new Date(isoString);
  return new Intl.DateTimeFormat('en-NG', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatRelativeTime(isoString) {
  if (!isoString) return '-';
  const then = new Date(isoString).getTime();
  const now = Date.now();
  const diffMs = now - then;
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diffMs < minute) return 'just now';
  if (diffMs < hour) return `${Math.floor(diffMs / minute)}m ago`;
  if (diffMs < day) return `${Math.floor(diffMs / hour)}h ago`;
  if (diffMs < 30 * day) return `${Math.floor(diffMs / day)}d ago`;
  return formatDateTime(isoString);
}

// Maps a transaction to a "service" bucket for styling/iconography.
// Falls back to "funding" for wallet credits that have no meta.service.
export function getServiceKey(tx) {
  if (tx?.meta?.service) return tx.meta.service; // airtime | data | electricity
  if (tx?.type === 'credit') return 'funding';
  return 'other';
}

// Every class string below is a literal, static value (not built at
// runtime) so Tailwind's content scanner can find and keep it.
export const SERVICE_META = {
  airtime: {
    label: 'Airtime',
    dot: 'bg-amber-400',
    text: 'text-amber-400',
    tint: 'bg-amber-400/10',
    border: 'border-amber-400',
  },
  data: {
    label: 'Data',
    dot: 'bg-teal-400',
    text: 'text-teal-400',
    tint: 'bg-teal-400/10',
    border: 'border-teal-400',
  },
  electricity: {
    label: 'Electricity',
    dot: 'bg-violet-400',
    text: 'text-violet-400',
    tint: 'bg-violet-400/10',
    border: 'border-violet-400',
  },
  funding: {
    label: 'Wallet Funding',
    dot: 'bg-sky-400',
    text: 'text-sky-400',
    tint: 'bg-sky-400/10',
    border: 'border-sky-400',
  },
  other: {
    label: 'Other',
    dot: 'bg-slate-400',
    text: 'text-slate-400',
    tint: 'bg-slate-400/10',
    border: 'border-slate-400',
  },
};

export const STATUS_META = {
  success: { text: 'text-teal-400', tint: 'bg-teal-400/10' },
  pending: { text: 'text-amber-400', tint: 'bg-amber-400/10' },
  failed: { text: 'text-rose-400', tint: 'bg-rose-400/10' },
};

// Accent tokens used by StatCard - each key maps to a matching set of
// Tailwind classes so callers can pass a short name ('sky', 'teal', ...)
// instead of juggling multiple class strings.
export const ACCENTS = {
  sky: { tick: 'bg-sky-400', text: 'text-sky-400' },
  teal: { tick: 'bg-teal-400', text: 'text-teal-400' },
  amber: { tick: 'bg-amber-400', text: 'text-amber-400' },
  violet: { tick: 'bg-violet-400', text: 'text-violet-400' },
  rose: { tick: 'bg-rose-400', text: 'text-rose-400' },
};

export function getInitials(firstName, lastName) {
  const a = (firstName || '').charAt(0);
  const b = (lastName || '').charAt(0);
  return (a + b).toUpperCase() || '?';
}
