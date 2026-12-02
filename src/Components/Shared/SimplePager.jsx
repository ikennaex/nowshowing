// components/common/SimplePager.jsx
import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Prev/Next pager for admin list endpoints that don't return a total count
 * (SMM orders, virtual accounts, VTU transactions, audit log, comments - 
 * they all just `.skip().limit()` and hand back the page's rows, no
 * `{ total, totalPages }`). "Next" is disabled once a page comes back
 * shorter than `limit`, since that's the only signal available that we've
 * reached the end.
 */
export default function SimplePager({ page, limit, rowCount, onPageChange }) {
  const hasNext = rowCount === limit;

  return (
    <div className="flex items-center justify-between gap-3 px-1 py-3 text-sm text-muted">
      <span>Page {page}</span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1}
          className="flex items-center justify-center rounded-md border border-hairline p-1.5 hover:bg-panel-raised disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={!hasNext}
          className="flex items-center justify-center rounded-md border border-hairline p-1.5 hover:bg-panel-raised disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
