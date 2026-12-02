import { useCallback, useEffect, useRef, useState } from 'react';
import { getDashboard } from '../services/admin/dashboard';

/**
 * Polls GET /admin/dashboard on an interval and exposes a manual refresh
 * plus a `lastUpdated` timestamp so the UI can show "Updated Xs ago"
 * instead of silently refreshing in the background.
 */
export function useDashboard({ refreshMs = 30000 } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const requestId = useRef(0);

  const load = useCallback(async ({ silent = false } = {}) => {
    const currentRequestId = ++requestId.current;
    if (!silent) setLoading(true);
    setError(null);

    try {
      const result = await getDashboard();
      if (currentRequestId !== requestId.current) return;
      setData(result);
      setLastUpdated(new Date());
    } catch (err) {
      if (currentRequestId !== requestId.current) return;
      setError(err.message || 'Failed to load dashboard');
    } finally {
      if (currentRequestId === requestId.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    if (!refreshMs) return;
    const interval = setInterval(() => load({ silent: true }), refreshMs);
    return () => clearInterval(interval);
  }, [load, refreshMs]);

  return { data, loading, error, lastUpdated, refresh: () => load() };
}
