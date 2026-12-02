import { useCallback, useEffect, useRef, useState } from 'react';
import { getAllComments } from '../services/admin/comments';

export function useComments({ initialLimit = 20 } = {}) {
  const [comments, setComments] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(initialLimit);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestId = useRef(0);

  const fetchComments = useCallback(async () => {
    const currentRequestId = ++requestId.current;
    setLoading(true);
    setError(null);
    try {
      const result = await getAllComments({ page, limit });
      if (currentRequestId !== requestId.current) return;
      setComments(result);
    } catch (err) {
      if (currentRequestId !== requestId.current) return;
      setError(err.message || 'Failed to load comments');
      setComments([]);
    } finally {
      if (currentRequestId === requestId.current) setLoading(false);
    }
  }, [page, limit]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  return { comments, page, limit, loading, error, setPage, refresh: fetchComments };
}
