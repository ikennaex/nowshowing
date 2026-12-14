import React from 'react';
import { Link } from 'react-router-dom';
import DataTable from '../../Shared/DataTable';
import StatusBadge, { statusTone } from '../../Shared/StatusBadge';
import { formatCurrency, formatDate, shortId } from '../../../utils/formatters';

// Confirmed per-service meta shapes (from the actual debitWallet calls in
// each buy* controller) — the "network" and "recipient" concepts live
// under a different key per service, not one consistent name:
//   airtime:     { service, network, mobile_number }
//   data:        { service, network, plan_code }            (no recipient stored)
//   cable:       { service, iuc, identifier, plan }          (identifier = provider, iuc = recipient)
//   electricity: { service, identifier, meter, plan, type }  (plan = disco, meter = recipient)
function metaNetwork(meta) {
  switch (meta?.service) {
    case 'airtime':
    case 'data':
      return meta.network || '-';
    case 'cable':
      return meta.identifier || '-';
    case 'electricity':
      return meta.plan || '-';
    default:
      return '-';
  }
}

function metaRecipient(meta) {
  switch (meta?.service) {
    case 'airtime':
      return meta.mobile_number || '-';
    case 'cable':
      return meta.iuc || '-';
    case 'electricity':
      return meta.meter || '-';
    case 'data':
      // No phone/recipient is ever passed into debitWallet's meta for data
      // purchases — the plan code is the only other identifying detail.
      return meta.plan_code ? `Plan ${meta.plan_code}` : '-';
    default:
      return '-';
  }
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
