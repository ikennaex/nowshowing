// pages/admin/users/EditUserModal.jsx
import React, { useEffect, useState } from 'react';
import Modal from '../../../Components/Shared/Modal';
import Spinner from '../../../Components/Shared/Spinner';
import { updateUser } from '../../../services/admin/users';
import { useToast } from '../../../Context/ToastContext';

const inputClass =
  'w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-teal-500 focus:outline-none';

/**
 * Edit modal for a user's fullname/email/phone. Only fields that actually
 * changed from the original record are sent in the PUT request.
 */
export default function EditUserModal({ open, onClose, user, onSuccess }) {
  const toast = useToast();
  const [form, setForm] = useState({ fullname: '', email: '', phone: '' });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  // Repopulate whenever a new user is passed in / the modal reopens.
  useEffect(() => {
    if (user) {
      setForm({
        fullname: user.fullname || user.name || '',
        email: user.email || '',
        phone: user.phone || '',
      });
      setFormError(null);
    }
  }, [user, open]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    // Diff against the original user record - only send what changed.
    const original = {
      fullname: user.fullname || user.name || '',
      email: user.email || '',
      phone: user.phone || '',
    };
    const changes = Object.fromEntries(
      Object.entries(form).filter(([key, value]) => value !== original[key])
    );

    if (Object.keys(changes).length === 0) {
      onClose();
      return;
    }

    setSubmitting(true);
    setFormError(null);
    try {
      await updateUser(user._id, changes);
      toast.success('User updated successfully.');
      onClose();
      onSuccess?.();
    } catch (err) {
      setFormError(err.message || 'Failed to update user.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Edit User">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Full name">
          <input
            type="text"
            value={form.fullname}
            onChange={handleChange('fullname')}
            className={inputClass}
            required
          />
        </Field>
        <Field label="Email">
          <input
            type="email"
            value={form.email}
            onChange={handleChange('email')}
            className={inputClass}
            required
          />
        </Field>
        <Field label="Phone">
          <input
            type="tel"
            value={form.phone}
            onChange={handleChange('phone')}
            className={inputClass}
          />
        </Field>

        {formError && <p className="text-sm text-rose-400">{formError}</p>}

        <div className="flex justify-end gap-2 pt-2">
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
            Save changes
          </button>
        </div>
      </form>
    </Modal>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </span>
      {children}
    </label>
  );
}
