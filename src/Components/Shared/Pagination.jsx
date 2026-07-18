// components/common/Pagination.jsx
import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Generic pagination bar. Works off a `pagination` object shaped like
 * { page, limit, total, totalPages } — the shape both /admin/users and
 * /admin/user/:id/transactions return.
 */
export default function Pagination({ pagination, onPageChange }) {
  const { page = 1, totalPages = 1, total = 0, limit = 20 } = pagination || {};

  if (total === 0) return null;

  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  const goTo = (p) => {
    if (p < 1 || p > totalPages || p === page) return;
    onPageChange(p);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-1 py-3 text-sm text-slate-400">
      <span>
        Showing <span className="text-slate-200">{from}</span>–
        <span className="text-slate-200">{to}</span> of{' '}
        <span className="text-slate-200">{total}</span>
      </span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => goTo(page - 1)}
          disabled={page <= 1}
          className="flex items-center justify-center rounded-md border border-slate-700 p-1.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </button>
        <span className="px-2 text-slate-300">
          Page {page} of {totalPages}
        </span>
        <button
          type="button"
          onClick={() => goTo(page + 1)}
          disabled={page >= totalPages}
          className="flex items-center justify-center rounded-md border border-slate-700 p-1.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

/**
 * Page-size dropdown. Kept separate from Pagination so callers can place
 * it wherever suits their layout (usually top-of-page, near search).
 */
export function PageSizeSelect({ value, onChange, options = [10, 20, 50, 100] }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-2 text-sm text-slate-200 focus:border-teal-500 focus:outline-none"
      aria-label="Rows per page"
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt} / page
        </option>
      ))}
    </select>
  );
}
