import React from 'react';
import { RefreshCw } from 'lucide-react';
import { useSmmOrders } from '../../../hooks/useSmmOrders';
import SmmOrdersTable from '../../../Components/Admin/SmmOrders/SmmOrdersTable';
import SimplePager from '../../../Components/Shared/SimplePager';

const STATUS_OPTIONS = ['', 'pending', 'fulfilled', 'failed'];

export default function SmmOrdersPage() {
  const { orders, page, limit, status, loading, error, setPage, setStatus, refresh } = useSmmOrders();

  return (
    <div className="min-h-screen bg-canvas p-6 text-slate-100 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-semibold">SMM Orders</h1>
          <p className="mt-0.5 text-sm text-muted">Likes, followers, and comments purchased by users.</p>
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

      <div className="mb-4 flex items-center gap-3">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-md border border-hairline bg-panel px-2.5 py-2 text-sm text-slate-200 focus:border-accent-teal focus:outline-none"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt ? opt[0].toUpperCase() + opt.slice(1) : 'All statuses'}
            </option>
          ))}
        </select>
      </div>

      <SmmOrdersTable orders={orders} loading={loading} error={error} onRetry={refresh} onChanged={refresh} />

      <SimplePager page={page} limit={limit} rowCount={orders.length} onPageChange={setPage} />
    </div>
  );
}
