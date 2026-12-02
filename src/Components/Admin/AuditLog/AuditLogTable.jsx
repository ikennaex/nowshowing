import React from 'react';
import { Link } from 'react-router-dom';
import DataTable from '../../Shared/DataTable';
import { formatCurrency, formatDate, shortId } from '../../../utils/formatters';

export default function AuditLogTable({ entries, loading, error, onRetry }) {
  const columns = [
    {
      key: 'admin',
      header: 'Admin',
      render: (t) => (
        <span className="font-mono text-xs text-muted" title={t.meta?.adminId || t.meta?.admin}>
          {shortId(t.meta?.adminId || t.meta?.admin)}
        </span>
      ),
    },
    {
      key: 'user',
      header: 'User',
      render: (t) => (
        <Link to={`/admin/users/${t.user}`} className="font-mono text-xs text-sky-400 hover:underline">
          {shortId(t.user)}
        </Link>
      ),
    },
    {
      key: 'type',
      header: 'Action',
      render: (t) => (
        <span className={t.type === 'credit' ? 'text-accent-teal' : 'text-slate-200'}>
          {t.type === 'credit' ? 'Credit' : 'Debit'}
        </span>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (t) => <span className="font-mono">{formatCurrency(t.amount)}</span>,
    },
    {
      key: 'reason',
      header: 'Reason',
      render: (t) => t.meta?.reason || <span className="text-muted">-</span>,
    },
    {
      key: 'createdAt',
      header: 'Date',
      render: (t) => formatDate(t.createdAt),
    },
  ];

  return (
    <DataTable
      columns={columns}
      rows={entries}
      loading={loading}
      error={error}
      onRetry={onRetry}
      emptyMessage="No admin wallet actions recorded yet."
    />
  );
}
