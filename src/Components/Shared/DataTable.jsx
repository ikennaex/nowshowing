// components/common/DataTable.jsx
import React from 'react';
import { AlertTriangle, Inbox } from 'lucide-react';
import Spinner from './Spinner';

/**
 * Generic table shell driven by a `columns` config, so both the users
 * table and the transactions table can reuse it.
 *
 * columns: [{ key, header, render?(row) }]
 * - `key` is used as the React key fallback and, if `render` is omitted,
 *   as the property read directly off each row.
 * - `render(row)` lets a column show custom markup (badges, actions, etc.)
 */
export default function DataTable({
  columns,
  rows,
  rowKey = '_id',
  loading = false,
  error = null,
  emptyMessage = 'No records found.',
  onRetry,
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-800">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-slate-800 bg-slate-900/60">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {loading && (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12">
                  <div className="flex items-center justify-center gap-2 text-slate-400">
                    <Spinner size={18} />
                    <span>Loading…</span>
                  </div>
                </td>
              </tr>
            )}

            {!loading && error && (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12">
                  <div className="flex flex-col items-center justify-center gap-2 text-center text-rose-400">
                    <AlertTriangle size={22} />
                    <p className="text-sm">{error}</p>
                    {onRetry && (
                      <button
                        type="button"
                        onClick={onRetry}
                        className="mt-1 rounded-md border border-rose-500/40 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/10"
                      >
                        Try again
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            )}

            {!loading && !error && rows.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12">
                  <div className="flex flex-col items-center justify-center gap-2 text-center text-slate-500">
                    <Inbox size={22} />
                    <p className="text-sm">{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            )}

            {!loading &&
              !error &&
              rows.map((row) => (
                <tr key={row[rowKey]} className="hover:bg-slate-900/40">
                  {columns.map((col) => (
                    <td key={col.key} className="whitespace-nowrap px-4 py-3 text-slate-200">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
