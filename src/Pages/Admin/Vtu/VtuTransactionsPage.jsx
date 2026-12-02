import React from 'react';
import { RefreshCw } from 'lucide-react';
import { useVtuTransactions } from '../../../hooks/useVtuTransactions';
import VtuTransactionsTable from '../../../Components/Admin/Vtu/VtuTransactionsTable';
import SimplePager from '../../../Components/Shared/SimplePager';

const SERVICE_OPTIONS = ['', 'airtime', 'data', 'cable', 'electricity'];
const STATUS_OPTIONS = ['', 'pending', 'success', 'failed'];

export default function VtuTransactionsPage() {
  const { transactions, page, limit, filters, loading, error, setPage, setFilters, refresh } =
    useVtuTransactions();

  return (
    <div className="min-h-screen bg-canvas p-6 text-slate-100 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-semibold">VTU Transactions</h1>
          <p className="mt-0.5 text-sm text-muted">Airtime, data, cable, and electricity purchases.</p>
        </div>
        <button
          type="button"
          onClick={refresh}
          disabled={loading}
          className="flex items-center gap-2 rounded-md border border-hairline px-3 py-2 text-sm font-medium text-slate-200 hover:bg-panel-raised disabled:opacity-50"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <select
          value={filters.service}
          onChange={(e) => setFilters({ service: e.target.value })}
          className="rounded-md border border-hairline bg-panel px-2.5 py-2 text-sm text-slate-200 focus:border-accent-teal focus:outline-none"
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt ? opt[0].toUpperCase() + opt.slice(1) : 'All services'}
            </option>
          ))}
        </select>
        <select
          value={filters.status}
          onChange={(e) => setFilters({ status: e.target.value })}
          className="rounded-md border border-hairline bg-panel px-2.5 py-2 text-sm text-slate-200 focus:border-accent-teal focus:outline-none"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt ? opt[0].toUpperCase() + opt.slice(1) : 'All statuses'}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={filters.from}
          onChange={(e) => setFilters({ from: e.target.value })}
          className="rounded-md border border-hairline bg-panel px-2.5 py-2 text-sm text-slate-200 focus:border-accent-teal focus:outline-none"
        />
        <span className="text-xs text-muted">to</span>
        <input
          type="date"
          value={filters.to}
          onChange={(e) => setFilters({ to: e.target.value })}
          className="rounded-md border border-hairline bg-panel px-2.5 py-2 text-sm text-slate-200 focus:border-accent-teal focus:outline-none"
        />
      </div>

      <VtuTransactionsTable
        transactions={transactions}
        loading={loading}
        error={error}
        onRetry={refresh}
      />

      <SimplePager page={page} limit={limit} rowCount={transactions.length} onPageChange={setPage} />
    </div>
  );
}
