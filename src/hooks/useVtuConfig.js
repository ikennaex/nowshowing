import { useCallback, useEffect, useState } from 'react';
import { getVtuConfigs } from '../services/admin/vtuConfig';

export function useVtuConfig() {
  const [configs, setConfigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchConfigs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getVtuConfigs();
      setConfigs(result);
    } catch (err) {
      setError(err.message || 'Failed to load VTU pricing config');
      setConfigs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchConfigs();
  }, [fetchConfigs]);

  return { configs, loading, error, refresh: fetchConfigs };
}
