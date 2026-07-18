// pages/admin/users/TransactionFilters.jsx
import React from 'react';

const selectClass =
  'rounded-md border border-slate-700 bg-slate-900 px-2.5 py-2 text-sm text-slate-200 focus:border-teal-500 focus:outline-none';

/**
 * Filter bar for the transactions table on the user detail page.
 * Uncontrolled-ish: each change calls setFilters with just the changed key,
 * and useUserDetail merges it in + resets to page 1.
 */
export default function TransactionFilters({ filters, onChange }) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <select
        value={filters.type}
        onChange={(e) => onChange({ type: e.target.value })}
        className={selectClass}
        aria-label="Filter by type"
      >
        <option value="">All types</option>
        <option value="credit">Credit</option>
        <option value="debit">Debit</option>
      </select>

      <select
        value={filters.status}
        onChange={(e) => onChange({ status: e.target.value })}
        className={selectClass}
        aria-label="Filter by status"
      >
        <option value="">All statuses</option>
        <option value="success">Success</option>
        <option value="pending">Pending</option>
        <option value="failed">Failed</option>
      </select>

      <label className="flex items-center gap-1.5 text-sm text-slate-400">
        From
        <input
          type="date"
          value={filters.startDate}
          onChange={(e) => onChange({ startDate: e.target.value })}
          className={selectClass}
        />
      </label>

      <label className="flex items-center gap-1.5 text-sm text-slate-400">
        To
        <input
          type="date"
          value={filters.endDate}
          onChange={(e) => onChange({ endDate: e.target.value })}
          className={selectClass}
        />
      </label>

      {(filters.type || filters.status || filters.startDate || filters.endDate) && (
        <button
          type="button"
          onClick={() => onChange({ type: '', status: '', startDate: '', endDate: '' })}
          className="text-sm text-slate-400 underline hover:text-slate-200"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
