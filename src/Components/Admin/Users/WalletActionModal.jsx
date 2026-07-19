// pages/admin/users/WalletActionModal.jsx
import React, { useState } from 'react';
import Modal from '../../../Components/Shared/Modal';
import Spinner from '../../../Components/Shared/Spinner';
import { creditWallet, debitWallet } from '../../../services/admin/users';
import { useToast } from '../../../Context/ToastContext';

const inputClass =
  'w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-teal-500 focus:outline-none';

/**
 * Shared modal for "Credit Wallet" and "Debit Wallet" — same fields
 * (amount + reason), different endpoint and copy depending on `mode`.
 */
export default function WalletActionModal({ open, onClose, user, mode, onSuccess }) {
  const toast = useToast();
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  const isCredit = mode === 'credit';

  const resetAndClose = () => {
    setAmount('');
    setReason('');
    setFormError(null);
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) {
      setFormError('Enter a valid amount greater than 0.');
      return;
    }
    if (!reason.trim()) {
      setFormError('A reason is required.');
      return;
    }

    setSubmitting(true);
    setFormError(null);
    try {
      const action = isCredit ? creditWallet : debitWallet;
      await action(user._id, { amount: numericAmount, reason: reason.trim() });
      toast.success(isCredit ? 'Wallet credited successfully.' : 'Wallet debited successfully.');
      resetAndClose();
      onSuccess?.();
    } catch (err) {
      setFormError(err.message || 'Failed to update wallet.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} onClose={resetAndClose} title={isCredit ? 'Credit Wallet' : 'Debit Wallet'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-400">
            Amount
          </span>
          <input
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClass}
            placeholder="0.00"
            required
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-400">
            Reason
          </span>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            className={inputClass}
            placeholder={isCredit ? 'e.g. Manual top-up for support ticket #1234' : 'e.g. Chargeback reversal'}
            required
          />
        </label>

        {formError && <p className="text-sm text-rose-400">{formError}</p>}

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={resetAndClose}
            disabled={submitting}
            className="rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-white disabled:opacity-50 ${
              isCredit ? 'bg-teal-600 hover:bg-teal-500' : 'bg-amber-600 hover:bg-amber-500'
            }`}
          >
            {submitting && <Spinner size={14} />}
            {isCredit ? 'Credit' : 'Debit'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
