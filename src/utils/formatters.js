// utils/formatters.js
export function formatCurrency(amount) {
  const value = Number(amount) || 0;
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatDate(isoString) {
  if (!isoString) return '-';
  return new Intl.DateTimeFormat('en-NG', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoString));
}

// Several admin list endpoints (SMM orders, virtual accounts, VTU
// transactions, audit log) return raw, unpopulated ObjectIds for `user`/
// `meta.adminId` - there's no email/name to show. Render a short, legible
// stand-in instead of a 24-char hex blob; callers can still link out to
// /admin/users/:id using the full id.
export function shortId(id) {
  if (!id) return '-';
  const s = String(id);
  return s.length <= 10 ? s : `${s.slice(0, 6)}…${s.slice(-4)}`;
}
