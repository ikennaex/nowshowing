// pages/admin/users/UserTransactionsTable.jsx
import React from 'react';
import DataTable from '../../../components/Shared/DataTable';
import StatusBadge, { statusTone } from '../../../components/Shared/StatusBadge';
import { formatCurrency, formatDate } from '../../../utils/formatters';

export default function UserTransactionsTable({ transactions, loading, error, onRetry }) {
  const columns = [
    { key: 'reference', header: 'Reference', render: (t) => <span className="font-mono text-xs">{t.reference}</span> },
    { key: 'type', header: 'Type', render: (t) => <span className="capitalize">{t.type}</span> },
    {
      key: 'amount',
      header: 'Amount',
      render: (t) => (
        <span className={`font-mono ${t.type === 'credit' ? 'text-emerald-400' : 'text-slate-200'}`}>
          {t.type === 'credit' ? '+' : '−'}
          {formatCurrency(t.amount)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (t) => <StatusBadge label={t.status || 'unknown'} tone={statusTone(t.status)} />,
    },
    { key: 'createdAt', header: 'Date', render: (t) => formatDate(t.createdAt) },
  ];

  return (
    <DataTable
      columns={columns}
      rows={transactions}
      loading={loading}
      error={error}
      onRetry={onRetry}
      emptyMessage="No transactions found for this user."
    />
  );
}
