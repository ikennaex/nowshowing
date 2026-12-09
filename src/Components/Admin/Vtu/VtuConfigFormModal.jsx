import React, { useEffect, useState } from 'react';
import Modal from '../../Shared/Modal';
import Spinner from '../../Shared/Spinner';
import Combobox from '../../Shared/Combobox';
import { upsertVtuConfig, getVtuNetworkOptions, getVtuPlanOptions } from '../../../services/admin/vtuConfig';
import { useToast } from '../../../Context/ToastContext';

const SERVICES = ['airtime', 'data', 'cable', 'electricity'];
const PLAN_SERVICES = ['data', 'cable']; // airtime has no plan concept; electricity's "plans" are discos, not price plans.

const emptyForm = {
  service: 'airtime',
  network: '',
  planCode: '',
  enabled: true,
  markupType: '',
  markupValue: '',
};

/**
 * Create/edit a VTU pricing override. Editing an existing row locks
 * service/network/planCode - the backend upserts on that triple, so
 * changing any of them would create a second doc instead of editing this
 * one. Creating a new one offers live network/plan dropdowns pulled from
 * the provider instead of free text, so the admin isn't guessing at
 * values the purchase flow would actually recognize.
 */
export default function VtuConfigFormModal({ open, onClose, config, onSuccess }) {
  const toast = useToast();
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const isEditing = !!config;
  const supportsPlans = PLAN_SERVICES.includes(form.service);

  const [networkOptions, setNetworkOptions] = useState([]);
  const [networksLoading, setNetworksLoading] = useState(false);
  const [planOptions, setPlanOptions] = useState([]);
  const [plansLoading, setPlansLoading] = useState(false);

  useEffect(() => {
    if (config) {
      setForm({
        service: config.service,
        network: config.network,
        planCode: config.planCode || '',
        enabled: config.enabled !== false,
        markupType: config.markupType || '',
        markupValue: config.markupValue ?? '',
      });
    } else {
      setForm(emptyForm);
    }
  }, [config, open]);

  // Only fetch live options when creating - editing locks these fields
  // to whatever the existing override already targets.
  useEffect(() => {
    if (!open || isEditing) return;
    let cancelled = false;
    setNetworkOptions([]);
    setNetworksLoading(true);

    getVtuNetworkOptions(form.service)
      .then((opts) => {
        if (!cancelled) setNetworkOptions(opts);
      })
      .catch(() => {
        if (!cancelled) setNetworkOptions([]);
      })
      .finally(() => {
        if (!cancelled) setNetworksLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, isEditing, form.service]);

  useEffect(() => {
    if (!open || isEditing || !supportsPlans || !form.network) {
      setPlanOptions([]);
      return;
    }
    let cancelled = false;
    setPlansLoading(true);

    getVtuPlanOptions(form.service, form.network)
      .then((opts) => {
        if (!cancelled) setPlanOptions(opts);
      })
      .catch(() => {
        if (!cancelled) setPlanOptions([]);
      })
      .finally(() => {
        if (!cancelled) setPlansLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, isEditing, supportsPlans, form.service, form.network]);

  const handleServiceChange = (service) => {
    setForm((f) => ({ ...f, service, network: '', planCode: '' }));
  };

  const handleNetworkChange = (network) => {
    setForm((f) => ({ ...f, network, planCode: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.network.trim()) {
      toast.error('Network/provider is required.');
      return;
    }

    setSubmitting(true);
    try {
      await upsertVtuConfig({
        service: form.service,
        network: form.network.trim(),
        planCode: form.planCode.trim() || undefined,
        enabled: form.enabled,
        markupType: form.markupType || undefined,
        markupValue: form.markupType ? Number(form.markupValue) || 0 : 0,
      });
      toast.success(isEditing ? 'Override updated.' : 'Override created.');
      onSuccess?.();
      onClose();
    } catch (err) {
      toast.error(err.message || 'Failed to save override.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={isEditing ? 'Edit pricing override' : 'Add pricing override'}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-muted">Service</span>
            <select
              value={form.service}
              onChange={(e) => handleServiceChange(e.target.value)}
              disabled={isEditing}
              className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-2 text-sm text-slate-100 focus:border-teal-500 focus:outline-none disabled:opacity-60"
            >
              {SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s[0].toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-muted">Network / Provider</span>
            {isEditing ? (
              <input
                type="text"
                value={form.network}
                disabled
                className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-2 text-sm text-slate-100 opacity-60"
              />
            ) : (
              <Combobox
                value={form.network}
                onChange={handleNetworkChange}
                options={networkOptions}
                loading={networksLoading}
                placeholder="Select or type a network…"
              />
            )}
          </label>
        </div>

        {supportsPlans && (
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-muted">
              Plan code <span className="opacity-70">(leave blank to apply to the whole network)</span>
            </span>
            {isEditing ? (
              <input
                type="text"
                value={form.planCode}
                disabled
                placeholder="Applies to the whole network"
                className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-2 text-sm text-slate-100 placeholder-slate-500 opacity-60"
              />
            ) : (
              <Combobox
                value={form.planCode}
                onChange={(planCode) => setForm((f) => ({ ...f, planCode }))}
                options={planOptions}
                loading={plansLoading}
                disabled={!form.network}
                placeholder={form.network ? 'Select or type a plan…' : 'Pick a network first'}
              />
            )}
          </label>
        )}

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.enabled}
            onChange={(e) => setForm((f) => ({ ...f, enabled: e.target.checked }))}
            className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-teal-500 focus:ring-teal-500"
          />
          <span className="text-sm text-slate-200">Enabled (unchecked blocks purchase)</span>
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-muted">Markup type</span>
            <select
              value={form.markupType}
              onChange={(e) => setForm((f) => ({ ...f, markupType: e.target.value }))}
              className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-2 text-sm text-slate-100 focus:border-teal-500 focus:outline-none"
            >
              <option value="">No markup</option>
              <option value="fixed">Fixed (₦)</option>
              <option value="percent">Percent (%)</option>
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-muted">Markup value</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.markupValue}
              onChange={(e) => setForm((f) => ({ ...f, markupValue: e.target.value }))}
              disabled={!form.markupType}
              placeholder="0"
              className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-teal-500 focus:outline-none disabled:opacity-60"
            />
          </label>
        </div>

        <div className="mt-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center gap-2 rounded-md bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-500 disabled:opacity-50"
          >
            {submitting && <Spinner size={14} />}
            {isEditing ? 'Save changes' : 'Create override'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
