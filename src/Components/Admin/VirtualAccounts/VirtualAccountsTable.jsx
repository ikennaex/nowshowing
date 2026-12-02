import React from 'react';
import { Link } from 'react-router-dom';
import DataTable from '../../Shared/DataTable';
import StatusBadge from '../../Shared/StatusBadge';
import { formatDate, shortId } from '../../../utils/formatters';

export default function VirtualAccountsTable({ accounts, loading, error, onRetry }) {
  const columns = [
    {
      key: 'user',
      header: 'User',
      render: (a) => (
        <Link to={`/admin/users/${a.user}`} className="font-mono text-xs text-sky-400 hover:underline">
          {shortId(a.user)}
        </Link>
      ),
    },
    {
      key: 'accountNumber',
      header: 'Account Number',
      render: (a) => (
        <span className="font-mono">{a.dedicatedAccount?.account_number || '-'}</span>
      ),
    },
    {
      key: 'accountName',
      header: 'Account Name',
      render: (a) => a.dedicatedAccount?.account_name || a.customer?.first_name
        ? `${a.customer?.first_name || ''} ${a.customer?.last_name || ''}`.trim()
        : '-',
    },
    {
      key: 'bank',
      header: 'Bank',
      render: (a) => a.dedicatedAccount?.bank?.name || '-',
    },
    {
      key: 'status',
      header: 'Status',
      render: (a) => (
        <StatusBadge
          label={a.status === 'active' ? 'Active' : 'Pending'}
          tone={a.status === 'active' ? 'success' : 'warning'}
        />
      ),
    },
    {
      key: 'createdAt',
      header: 'Created',
      render: (a) => formatDate(a.createdAt),
    },
  ];

  return (
    <DataTable
      columns={columns}
      rows={accounts}
      loading={loading}
      error={error}
      onRetry={onRetry}
      emptyMessage="No virtual accounts found."
    />
  );
}
