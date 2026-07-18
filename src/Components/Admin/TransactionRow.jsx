// components/TransactionRow.jsx
import React from 'react';
import { formatNaira, formatRelativeTime, getServiceKey, SERVICE_META } from '../utils/format';

function ServiceIcon({ serviceKey }) {
  // Minimal inline icons so this component has zero icon-library dependency.
  switch (serviceKey) {
    case 'airtime':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="6" y="2" width="12" height="20" rx="2" />
          <line x1="10" y1="18" x2="14" y2="18" />
        </svg>
      );
    case 'data':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 13a10 10 0 0 1 14 0" />
          <path d="M8.5 16.5a5 5 0 0 1 7 0" />
          <circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'electricity':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none">
          <path d="M13 2 4 14h6l-1 8 9-12h-6z" />
        </svg>
      );
    case 'funding':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    default:
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}

const STATUS_CLASSES = {
  success: 'text-accent-teal bg-accent-teal/10',
  pending: 'text-accent-amber bg-accent-amber/10',
  failed: 'text-accent-coral bg-accent-coral/10',
};

export default function TransactionRow({ tx }) {
  const serviceKey = getServiceKey(tx);
  const meta = SERVICE_META[serviceKey] || SERVICE_META.other;
  const isCredit = tx.type === 'credit';
  const email = tx?.user?.email || 'Unknown user';
  const status = (tx.status || 'success').toLowerCase();
  const statusClass = STATUS_CLASSES[status] || 'text-muted bg-white/5';

  return (
    <div
      className="flex items-center gap-3 border-b border-hairline px-[18px] py-3 last:border-b-0"
      style={{ borderLeft: `3px solid ${meta.color}` }}
    >
      <div
        className="flex h-[30px] w-[30px] flex-shrink-0 items-center justify-center rounded-lg"
        style={{ backgroundColor: `${meta.color}29`, color: meta.color }}
      >
        <ServiceIcon serviceKey={serviceKey} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-medium text-slate-100">{meta.label}</span>
          <span
            className={`whitespace-nowrap font-mono text-sm ${
              isCredit ? 'text-accent-teal' : 'text-slate-100'
            }`}
          >
            {isCredit ? '+' : '−'}
            {formatNaira(tx.amount)}
          </span>
        </div>
        <div className="mt-0.5 flex items-center gap-2 text-xs text-muted">
          <span className="max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap" title={email}>
            {email}
          </span>
          <span>·</span>
          <span>{formatRelativeTime(tx.createdAt)}</span>
          <span className={`flex-shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${statusClass}`}>
            {status}
          </span>
        </div>
        <div className="mt-0.5 font-mono text-[11px] text-muted opacity-80">{tx.reference}</div>
      </div>
    </div>
  );
}
