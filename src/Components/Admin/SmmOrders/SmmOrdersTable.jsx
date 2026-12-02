import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import DataTable from '../../Shared/DataTable';
import StatusBadge, { statusTone } from '../../Shared/StatusBadge';
import ConfirmModal from '../../Shared/ConfirmModal';
import { formatCurrency, formatDate, shortId } from '../../../utils/formatters';
import { fulfillSmmOrder } from '../../../services/admin/smmOrders';
import { useToast } from '../../../Context/ToastContext';

/**
 * "Mark fulfilled" here only flips the stored status - it doesn't place
 * the order with the upstream SMM panel. Use it after you've actually
 * fulfilled the order there.
 */
export default function SmmOrdersTable({ orders, loading, error, onRetry, onChanged }) {
  const toast = useToast();
  const [confirming, setConfirming] = useState(null);

  const handleFulfill = async () => {
    try {
      await fulfillSmmOrder(confirming._id);
      toast.success('Order marked fulfilled.');
      setConfirming(null);
      onChanged?.();
    } catch (err) {
      toast.error(err.message || 'Failed to update order.');
      throw err;
    }
  };

  const columns = [
    {
      key: 'user',
      header: 'User',
      render: (o) => (
        <Link to={`/admin/users/${o.user}`} className="font-mono text-xs text-sky-400 hover:underline">
          {shortId(o.user)}
        </Link>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      render: (o) => <span className="capitalize">{o.type}</span>,
    },
    { key: 'service', header: 'Platform' },
    { key: 'quantity', header: 'Qty', render: (o) => o.quantity?.toLocaleString() },
    {
      key: 'amount',
      header: 'Amount',
      render: (o) => <span className="font-mono">{formatCurrency(o.amount)}</span>,
    },
    {
      key: 'link',
      header: 'Target Link',
      render: (o) => (
        <a
          href={o.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex max-w-[200px] items-center gap-1 overflow-hidden text-ellipsis whitespace-nowrap text-sky-400 hover:underline"
          title={o.link}
        >
          <span className="overflow-hidden text-ellipsis">{o.link}</span>
          <ExternalLink size={12} className="flex-shrink-0" />
        </a>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (o) => <StatusBadge label={o.status} tone={statusTone(o.status)} />,
    },
    {
      key: 'createdAt',
      header: 'Created',
      render: (o) => formatDate(o.createdAt),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (o) =>
        o.status === 'pending' ? (
          <button
            type="button"
            onClick={() => setConfirming(o)}
            className="flex items-center gap-1.5 rounded-md border border-hairline px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-panel-raised"
          >
            <CheckCircle2 size={13} />
            Mark fulfilled
          </button>
        ) : (
          <span className="text-xs text-muted">-</span>
        ),
    },
  ];

  return (
    <>
      <DataTable
        columns={columns}
        rows={orders}
        loading={loading}
        error={error}
        onRetry={onRetry}
        emptyMessage="No SMM orders found."
      />

      <ConfirmModal
        open={!!confirming}
        onClose={() => setConfirming(null)}
        onConfirm={handleFulfill}
        title="Mark order fulfilled"
        message="Only do this once you've actually placed this order with the upstream SMM panel - this just flips the status flag, it doesn't call anything."
        confirmLabel="Mark fulfilled"
      />
    </>
  );
}
