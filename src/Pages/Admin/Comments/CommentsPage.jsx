import React from 'react';
import { RefreshCw } from 'lucide-react';
import { useComments } from '../../../hooks/useComments';
import CommentsTable from '../../../Components/Admin/Comments/CommentsTable';
import SimplePager from '../../../Components/Shared/SimplePager';

export default function CommentsPage() {
  const { comments, page, limit, loading, error, setPage, refresh } = useComments();

  return (
    <div className="min-h-screen bg-canvas p-6 text-slate-100 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-semibold">Comments</h1>
          <p className="mt-0.5 text-sm text-muted">Moderate comments across every blog post.</p>
        </div>
        <button
          type="button"
          onClick={refresh}
          disabled={loading}
          className="flex items-center gap-2 rounded-md border border-hairline px-3 py-2 text-sm font-medium text-slate-200 hover:bg-panel-raised disabled:opacity-50"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      <CommentsTable comments={comments} loading={loading} error={error} onRetry={refresh} onChanged={refresh} />

      <SimplePager page={page} limit={limit} rowCount={comments.length} onPageChange={setPage} />
    </div>
  );
}
