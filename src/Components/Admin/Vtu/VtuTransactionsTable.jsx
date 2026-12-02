import React from 'react';
import { Link } from 'react-router-dom';
import DataTable from '../../Shared/DataTable';
import StatusBadge, { statusTone } from '../../Shared/StatusBadge';
import { formatCurrency, formatDate, shortId } from '../../../utils/formatters';

// VTU purchase controllers set slightly different meta keys per service
// (airtime: network + mobile_number; data/cable/electricity vary) - meta
// is a schema-less Object, so this reads defensively across the likely
// field names rather than assuming one shape.
function metaNetwork(meta) {
  return meta?.network || meta?.provider || meta?.disco || meta?.cableProvider || '-';
}

function metaRecipient(meta) {
  return meta?.mobile_number || meta?.phone || meta?.smartCardNumber || meta?.meterNumber || '-';
}

export default function VtuTransactionsTable({ transactions, loading, error, onRetry }) {
  const columns = [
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
      key: 'service',
      header: 'Service',
      render: (t) => <span className="capitalize">{t.meta?.service || '-'}</span>,
    },
    {
      key: 'network',
      header: 'Network / Provider',
      render: (t) => metaNetwork(t.meta),
    },
    {
      key: 'recipient',
      header: 'Recipient',
      render: (t) => <span className="font-mono text-xs">{metaRecipient(t.meta)}</span>,
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (t) => <span className="font-mono">{formatCurrency(t.amount)}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (t) => <StatusBadge label={t.status} tone={statusTone(t.status)} />,
    },
    {
      key: 'reference',
      header: 'Reference',
      render: (t) => <span className="font-mono text-xs text-muted">{t.reference}</span>,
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
      rows={transactions}
      loading={loading}
      error={error}
      onRetry={onRetry}
      emptyMessage="No VTU transactions found."
    />
  );
}
