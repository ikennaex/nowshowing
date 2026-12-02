import { useCallback, useEffect, useRef, useState } from 'react';
import { getAuditLog } from '../services/admin/auditLog';

export function useAuditLog({ initialLimit = 20 } = {}) {
  const [entries, setEntries] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(initialLimit);
  const [filters, setFiltersRaw] = useState({ adminId: '', from: '', to: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const requestId = useRef(0);

  const fetchEntries = useCallback(async () => {
    const currentRequestId = ++requestId.current;
    setLoading(true);
    setError(null);
    try {
      const result = await getAuditLog({ page, limit, ...filters });
      if (currentRequestId !== requestId.current) return;
      setEntries(result);
    } catch (err) {
      if (currentRequestId !== requestId.current) return;
      setError(err.message || 'Failed to load audit log');
      setEntries([]);
    } finally {
      if (currentRequestId === requestId.current) setLoading(false);
    }
  }, [page, limit, filters]);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const setFilters = useCallback((patch) => {
    setFiltersRaw((prev) => ({ ...prev, ...patch }));
    setPage(1);
  }, []);

  return { entries, page, limit, filters, loading, error, setPage, setFilters, refresh: fetchEntries };
}
