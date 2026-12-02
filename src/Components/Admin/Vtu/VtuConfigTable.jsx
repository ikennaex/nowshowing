import React, { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import DataTable from '../../Shared/DataTable';
import StatusBadge from '../../Shared/StatusBadge';
import ConfirmModal from '../../Shared/ConfirmModal';
import { formatDate } from '../../../utils/formatters';
import { upsertVtuConfig, deleteVtuConfig } from '../../../services/admin/vtuConfig';
import { useToast } from '../../../Context/ToastContext';

function formatMarkup(config) {
  if (!config.markupType || !config.markupValue) return '-';
  return config.markupType === 'percent' ? `+${config.markupValue}%` : `+₦${config.markupValue}`;
}

export default function VtuConfigTable({ configs, loading, error, onRetry, onChanged, onEdit }) {
  const toast = useToast();
  const [deleting, setDeleting] = useState(null);
  const [togglingId, setTogglingId] = useState(null);

  const handleToggle = async (config) => {
    setTogglingId(config._id);
    try {
      await upsertVtuConfig({
        service: config.service,
        network: config.network,
        planCode: config.planCode || undefined,
        enabled: !config.enabled,
      });
      toast.success(config.enabled ? 'Disabled.' : 'Enabled.');
      onChanged?.();
    } catch (err) {
      toast.error(err.message || 'Failed to update.');
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteVtuConfig(deleting._id);
      toast.success('Override removed - reverted to default.');
      setDeleting(null);
      onChanged?.();
    } catch (err) {
      toast.error(err.message || 'Failed to delete override.');
      throw err;
    }
  };

  const columns = [
    { key: 'service', header: 'Service', render: (c) => <span className="capitalize">{c.service}</span> },
    { key: 'network', header: 'Network / Provider' },
    { key: 'planCode', header: 'Plan', render: (c) => c.planCode || <span className="text-muted">All plans</span> },
    {
      key: 'enabled',
      header: 'Status',
      render: (c) => (
        <button
          type="button"
          onClick={() => handleToggle(c)}
          disabled={togglingId === c._id}
          className="disabled:opacity-50"
          title="Click to toggle"
        >
          <StatusBadge label={c.enabled ? 'Enabled' : 'Disabled'} tone={c.enabled ? 'success' : 'danger'} />
        </button>
      ),
    },
    { key: 'markup', header: 'Markup', render: (c) => <span className="font-mono">{formatMarkup(c)}</span> },
    { key: 'updatedAt', header: 'Last Updated', render: (c) => formatDate(c.updatedAt) },
    {
      key: 'actions',
      header: 'Actions',
      render: (c) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onEdit(c)}
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
            aria-label="Edit"
          >
            <Pencil size={15} />
          </button>
          <button
            type="button"
            onClick={() => setDeleting(c)}
            className="rounded-md p-1.5 text-rose-400 hover:bg-rose-500/10"
            aria-label="Delete"
          >
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <DataTable
        columns={columns}
        rows={configs}
        loading={loading}
        error={error}
        onRetry={onRetry}
        emptyMessage="No overrides set - every service runs at the provider's raw price, fully enabled."
      />

      <ConfirmModal
        open={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        title="Remove override"
        message="This reverts the network/plan to default: enabled, no markup."
        confirmLabel="Remove"
        tone="danger"
      />
    </>
  );
}
