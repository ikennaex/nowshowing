import { useCallback, useEffect, useRef, useState } from 'react';
import { getVtuTransactions } from '../services/admin/vtuTransactions';

export function useVtuTransactions({ initialLimit = 20 } = {}) {
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(initialLimit);
  const [filters, setFiltersRaw] = useState({ service: '', status: '', from: '', to: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestId = useRef(0);

  const fetchTransactions = useCallback(async () => {
    const currentRequestId = ++requestId.current;
    setLoading(true);
    setError(null);
    try {
      const result = await getVtuTransactions({ page, limit, ...filters });
      if (currentRequestId !== requestId.current) return;
      setTransactions(result);
    } catch (err) {
      if (currentRequestId !== requestId.current) return;
      setError(err.message || 'Failed to load VTU transactions');
      setTransactions([]);
    } finally {
      if (currentRequestId === requestId.current) setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const setFilters = useCallback((patch) => {
    setFiltersRaw((prev) => ({ ...prev, ...patch }));
    setPage(1);
  }, []);

  return {
    transactions,
    page,
    limit,
    filters,
    loading,
    error,
    setPage,
    setFilters,
    refresh: fetchTransactions,
  };
}
