import React, { useEffect, useState } from 'react';
import { Download, RefreshCw } from 'lucide-react';
import { getReport, downloadReportCsv } from '../../../services/admin/reports';
import { useToast } from '../../../Context/ToastContext';
import DataTable from '../../../Components/Shared/DataTable';
import StatCard from '../../../Components/Admin/StatCard';
import { formatCurrency, formatDate } from '../../../utils/formatters';
import { Users, Receipt, TrendingUp } from 'lucide-react';

const REPORT_TYPES = [
  { value: 'users', label: 'Users', icon: Users },
  { value: 'transactions', label: 'Transactions', icon: Receipt },
  { value: 'revenue', label: 'Revenue', icon: TrendingUp },
];

const USERS_COLUMNS = [
  { key: 'name', header: 'Name', render: (r) => `${r.firstName || ''} ${r.lastName || ''}`.trim() || '-' },
  { key: 'email', header: 'Email' },
  { key: 'phoneNumber', header: 'Phone', render: (r) => r.phoneNumber || '-' },
  { key: 'status', header: 'Status' },
  { key: 'createdAt', header: 'Joined', render: (r) => formatDate(r.createdAt) },
];

const TRANSACTIONS_COLUMNS = [
  { key: 'user', header: 'User', render: (r) => (typeof r.user === 'string' ? r.user : r.user?._id || '-') },
  { key: 'type', header: 'Type', render: (r) => <span className="capitalize">{r.type}</span> },
  { key: 'amount', header: 'Amount', render: (r) => <span className="font-mono">{formatCurrency(r.amount)}</span> },
  { key: 'status', header: 'Status' },
  { key: 'description', header: 'Description', render: (r) => r.description || '-' },
  { key: 'createdAt', header: 'Date', render: (r) => formatDate(r.createdAt) },
];

export default function ReportsPage() {
  const toast = useToast();
  const [type, setType] = useState('users');
  const [range, setRange] = useState({ from: '', to: '' });
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [downloading, setDownloading] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getReport(type, range);
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to load report');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadReportCsv(type, range);
    } catch (err) {
      toast.error(err.message || 'Failed to download report.');
    } finally {
      setDownloading(false);
    }
  };

  const showDateRange = type !== 'users';
  const rows = Array.isArray(data) ? data : [];
  const columns = type === 'users' ? USERS_COLUMNS : TRANSACTIONS_COLUMNS;

  return (
    <div className="min-h-screen bg-canvas p-6 text-slate-100 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-semibold">Reports</h1>
          <p className="mt-0.5 text-sm text-muted">
            Full, unpaginated exports - separate from the dashboard, meant for "download the whole
            picture."
          </p>
        </div>
        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          className="flex items-center gap-2 rounded-md bg-teal-600 px-3 py-2 text-sm font-medium text-white hover:bg-teal-500 disabled:opacity-50"
        >
          <Download size={15} />
          {downloading ? 'Preparing…' : 'Download CSV'}
        </button>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {REPORT_TYPES.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            onClick={() => setType(value)}
            className={`flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
              type === value
                ? 'border-accent-teal/40 bg-accent-teal/10 text-accent-teal'
                : 'border-hairline text-muted hover:bg-panel-raised'
            }`}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}

        <button
          type="button"
          onClick={load}
          disabled={loading}
          className="ml-auto flex items-center gap-2 rounded-md border border-hairline px-3 py-2 text-sm font-medium text-slate-200 hover:bg-panel-raised disabled:opacity-50"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {showDateRange && (
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <input
            type="date"
            value={range.from}
            onChange={(e) => setRange((r) => ({ ...r, from: e.target.value }))}
            onBlur={load}
            className="rounded-md border border-hairline bg-panel px-2.5 py-2 text-sm text-slate-200 focus:border-accent-teal focus:outline-none"
          />
          <span className="text-xs text-muted">to</span>
          <input
            type="date"
            value={range.to}
            onChange={(e) => setRange((r) => ({ ...r, to: e.target.value }))}
            onBlur={load}
            className="rounded-md border border-hairline bg-panel px-2.5 py-2 text-sm text-slate-200 focus:border-accent-teal focus:outline-none"
          />
        </div>
      )}

      {type === 'revenue' ? (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
          <StatCard
            label="Total Revenue"
            value={formatCurrency(data?.totalRevenue)}
            accent="#F0B429"
            icon={TrendingUp}
          />
          <StatCard
            label="Transaction Count"
            value={(data?.transactionCount || 0).toLocaleString()}
            accent="#22D3AE"
            icon={Receipt}
          />
        </div>
      ) : (
        <DataTable
          columns={columns}
          rows={rows}
          loading={loading}
          error={error}
          onRetry={load}
          emptyMessage="No records for this report."
        />
      )}
    </div>
  );
}
