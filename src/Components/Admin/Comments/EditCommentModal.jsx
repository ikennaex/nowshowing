import React, { useEffect, useState } from 'react';
import Modal from '../../Shared/Modal';
import Spinner from '../../Shared/Spinner';
import { editComment } from '../../../services/admin/comments';
import { useToast } from '../../../Context/ToastContext';

export default function EditCommentModal({ open, onClose, comment, onSuccess }) {
  const toast = useToast();
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setText(comment?.text || '');
  }, [comment]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) {
      toast.error('Comment text is required.');
      return;
    }
    setSubmitting(true);
    try {
      await editComment(comment._id, text.trim());
      toast.success('Comment updated.');
      onSuccess?.();
      onClose();
    } catch (err) {
      toast.error(err.message || 'Failed to update comment.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Edit comment">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-teal-500 focus:outline-none"
        />
        <div className="flex justify-end gap-2">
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
