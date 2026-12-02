import { useCallback, useEffect, useRef, useState } from 'react';
import { getSmmOrders } from '../services/admin/smmOrders';

export function useSmmOrders({ initialLimit = 20 } = {}) {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(initialLimit);
  const [status, setStatusRaw] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestId = useRef(0);

  const fetchOrders = useCallback(async () => {
    const currentRequestId = ++requestId.current;
    setLoading(true);
    setError(null);
    try {
      const result = await getSmmOrders({ page, limit, status });
      if (currentRequestId !== requestId.current) return;
      setOrders(result);
    } catch (err) {
      if (currentRequestId !== requestId.current) return;
      setError(err.message || 'Failed to load SMM orders');
      setOrders([]);
    } finally {
      if (currentRequestId === requestId.current) setLoading(false);
    }
  }, [page, limit, status]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const setStatus = useCallback((value) => {
    setStatusRaw(value);
    setPage(1);
  }, []);

  return { orders, page, limit, status, loading, error, setPage, setStatus, refresh: fetchOrders };
}
