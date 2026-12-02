import { useCallback, useEffect, useRef, useState } from 'react';
import { getVirtualAccounts } from '../services/admin/virtualAccounts';

export function useVirtualAccounts({ initialLimit = 20 } = {}) {
  const [accounts, setAccounts] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(initialLimit);
  const [status, setStatusRaw] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestId = useRef(0);

  const fetchAccounts = useCallback(async () => {
    const currentRequestId = ++requestId.current;
    setLoading(true);
    setError(null);
    try {
      const result = await getVirtualAccounts({ page, limit, status });
      if (currentRequestId !== requestId.current) return;
      setAccounts(result);
    } catch (err) {
      if (currentRequestId !== requestId.current) return;
      setError(err.message || 'Failed to load virtual accounts');
      setAccounts([]);
    } finally {
      if (currentRequestId === requestId.current) setLoading(false);
    }
  }, [page, limit, status]);

  useEffect(() => {
    fetchAccounts();
  }, [fetchAccounts]);

  const setStatus = useCallback((value) => {
    setStatusRaw(value);
    setPage(1);
  }, []);

  return { accounts, page, limit, status, loading, error, setPage, setStatus, refresh: fetchAccounts };
}
