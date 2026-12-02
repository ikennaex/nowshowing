import React, { useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { useVtuConfig } from '../../../hooks/useVtuConfig';
import VtuConfigTable from '../../../Components/Admin/Vtu/VtuConfigTable';
import VtuConfigFormModal from '../../../Components/Admin/Vtu/VtuConfigFormModal';

export default function VtuConfigPage() {
  const { configs, loading, error, refresh } = useVtuConfig();
  const [editingConfig, setEditingConfig] = useState(null);
  const [creating, setCreating] = useState(false);

  return (
    <div className="min-h-screen bg-canvas p-6 text-slate-100 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-semibold">VTU Pricing & Availability</h1>
          <p className="mt-0.5 text-sm text-muted">
            Overrides for airtime, data, cable, and electricity. No entries means every service
            runs at the provider's raw price, fully enabled.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="flex items-center gap-2 rounded-md border border-hairline px-3 py-2 text-sm font-medium text-slate-200 hover:bg-panel-raised disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="flex items-center gap-2 rounded-md bg-teal-600 px-3 py-2 text-sm font-medium text-white hover:bg-teal-500"
          >
            <Plus size={15} />
            Add override
          </button>
        </div>
      </div>

      <div className="mb-4 rounded-md border border-accent-amber/30 bg-accent-amber/10 px-3.5 py-2.5 text-xs text-accent-amber">
        Disabling a network blocks purchase everywhere - but only Data plans and Cable
        providers/plans actually disappear from the user-facing dropdown today. A disabled
        Airtime network, Data network (top level), or Electricity disco still blocks the
        purchase, it just won't be hidden from the list yet.
      </div>

      <VtuConfigTable
        configs={configs}
        loading={loading}
        error={error}
        onRetry={refresh}
        onChanged={refresh}
        onEdit={setEditingConfig}
      />

      <VtuConfigFormModal
        open={creating}
        onClose={() => setCreating(false)}
        config={null}
        onSuccess={refresh}
      />
      <VtuConfigFormModal
        open={!!editingConfig}
        onClose={() => setEditingConfig(null)}
        config={editingConfig}
        onSuccess={refresh}
      />
    </div>
  );
}
