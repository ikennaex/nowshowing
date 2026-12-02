import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';
import DataTable from '../../Shared/DataTable';
import ConfirmModal from '../../Shared/ConfirmModal';
import EditCommentModal from './EditCommentModal';
import { formatDate } from '../../../utils/formatters';
import { deleteComment } from '../../../services/admin/comments';
import { useToast } from '../../../Context/ToastContext';

export default function CommentsTable({ comments, loading, error, onRetry, onChanged }) {
  const toast = useToast();
  const [editingComment, setEditingComment] = useState(null);
  const [deletingComment, setDeletingComment] = useState(null);

  const handleDelete = async () => {
    try {
      await deleteComment(deletingComment._id);
      toast.success('Comment deleted.');
      setDeletingComment(null);
      onChanged?.();
    } catch (err) {
      toast.error(err.message || 'Failed to delete comment.');
      throw err;
    }
  };

  const columns = [
    {
      key: 'blog',
      header: 'Post',
      render: (c) =>
        c.blog?._id ? (
          <Link to={`/blog/${c.blog._id}`} className="text-sky-400 hover:underline" target="_blank">
            {c.blog.title || 'Untitled post'}
          </Link>
        ) : (
          '-'
        ),
    },
    { key: 'user', header: 'Author' },
    {
      key: 'text',
      header: 'Comment',
      render: (c) => (
        <span className="line-clamp-2 max-w-[320px] whitespace-normal text-slate-200">{c.text}</span>
      ),
    },
    { key: 'createdAt', header: 'Posted', render: (c) => formatDate(c.createdAt) },
    {
      key: 'actions',
      header: 'Actions',
      render: (c) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setEditingComment(c)}
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
            aria-label="Edit"
          >
            <Pencil size={15} />
          </button>
          <button
            type="button"
            onClick={() => setDeletingComment(c)}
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
        rows={comments}
        loading={loading}
        error={error}
        onRetry={onRetry}
        emptyMessage="No comments found."
      />

      <EditCommentModal
        open={!!editingComment}
        onClose={() => setEditingComment(null)}
        comment={editingComment}
        onSuccess={onChanged}
      />

      <ConfirmModal
        open={!!deletingComment}
        onClose={() => setDeletingComment(null)}
        onConfirm={handleDelete}
        title="Delete comment"
        message="This permanently removes the comment. This can't be undone."
        confirmLabel="Delete"
        tone="danger"
      />
    </>
  );
}
