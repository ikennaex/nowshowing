import React from 'react';
import { RefreshCw } from 'lucide-react';
import { useAuditLog } from '../../../hooks/useAuditLog';
import AuditLogTable from '../../../Components/Admin/AuditLog/AuditLogTable';
import SimplePager from '../../../Components/Shared/SimplePager';

export default function AuditLogPage() {
  const { entries, page, limit, filters, loading, error, setPage, setFilters, refresh } = useAuditLog();

  return (
    <div className="min-h-screen bg-canvas p-6 text-slate-100 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-semibold">Audit Log</h1>
          <p className="mt-0.5 text-sm text-muted">
            Every wallet credit/debit an admin performed through Users - which admin, which user,
            how much, when.
          </p>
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

      <div className="mb-4 rounded-md border border-accent-sky/30 bg-accent-sky/10 px-3.5 py-2.5 text-xs text-accent-sky">
        This only covers wallet credit/debit. Suspend, verify, freeze/unfreeze, SMM fulfillment,
        and VTU pricing changes aren't logged here yet.
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input
          type="text"
          value={filters.adminId}
          onChange={(e) => setFilters({ adminId: e.target.value })}
          placeholder="Filter by admin id…"
          className="rounded-md border border-hairline bg-panel px-2.5 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-accent-teal focus:outline-none"
        />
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

      <AuditLogTable entries={entries} loading={loading} error={error} onRetry={refresh} />

      <SimplePager page={page} limit={limit} rowCount={entries.length} onPageChange={setPage} />
    </div>
  );
}
