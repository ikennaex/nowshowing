// components/common/ConfirmModal.jsx
import React, { useState } from 'react';
import Modal from './Modal';
import Spinner from './Spinner';

/**
 * Generic "are you sure?" modal used by suspend / activate / verify /
 * freeze / unfreeze — anything that just needs a yes/no confirmation
 * before hitting an endpoint.
 */
export default function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message,
  confirmLabel = 'Confirm',
  tone = 'default', // 'default' | 'danger'
}) {
  const [submitting, setSubmitting] = useState(false);

  const handleConfirm = async () => {
    setSubmitting(true);
    try {
      await onConfirm();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-sm text-slate-300">{message}</p>
      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          disabled={submitting}
          className="rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          disabled={submitting}
          className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-white disabled:opacity-50 ${
            tone === 'danger'
              ? 'bg-rose-600 hover:bg-rose-500'
              : 'bg-teal-600 hover:bg-teal-500'
          }`}
        >
          {submitting && <Spinner size={14} />}
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
