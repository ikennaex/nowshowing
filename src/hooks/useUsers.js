// hooks/useUsers.js
import { useCallback, useEffect, useRef, useState } from 'react';
import { getUsers } from '../services/admin/users';

/**
 * Encapsulates all state for the users table: fetching, pagination,
 * search, loading/error states, and a manual refresh() you can call after
 * any mutation (edit, suspend, credit wallet, etc.).
 */
export function useUsers({ initialPage = 1, initialLimit = 20 } = {}) {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({
    page: initialPage,
    limit: initialLimit,
    total: 0,
    totalPages: 1,
  });
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Guards against a slow, stale request overwriting a newer one's results.
  const requestId = useRef(0);

  const fetchUsers = useCallback(async () => {
    const currentRequestId = ++requestId.current;
    setLoading(true);
    setError(null);

     console.log('search state:', search) 

    try {
      const result = await getUsers({ page, limit, search });
      if (currentRequestId !== requestId.current) return; // stale response

      setUsers(result?.users || []);
      setPagination(
        result?.pagination || { page, limit, total: 0, totalPages: 1 }
      );
    } catch (err) {
      if (currentRequestId !== requestId.current) return;
      setError(err.message || 'Failed to load users');
      setUsers([]);
    } finally {
      if (currentRequestId === requestId.current) setLoading(false);
    }
  }, [page, limit, search]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Reset to page 1 whenever the search term or page size changes so
  // results aren't stranded on a page that no longer exists.
  const updateSearch = useCallback((value) => {
    setSearch(value);
    setPage(1);
  }, []);

  const updateLimit = useCallback((value) => {
    setLimit(value);
    setPage(1);
  }, []);

  return {
    users,
    pagination,
    page,
    limit,
    search,
    loading,
    error,
    setPage,
    setLimit: updateLimit,
    setSearch: updateSearch,
    refresh: fetchUsers,
  };
}

