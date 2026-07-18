// hooks/useUserDetail.js
import { useCallback, useEffect, useRef, useState } from 'react';
import { getUserById, getUserTransactions } from '../services/admin/users';

const DEFAULT_FILTERS = {
  type: '',
  status: '',
  startDate: '',
  endDate: '',
};

/**
 * Encapsulates the /admin/users/:id page: the user record itself, plus
 * their transactions with pagination and filters.
 */
export function useUserDetail(userId) {
  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(true);
  const [userError, setUserError] = useState(null);

  const [transactions, setTransactions] = useState([]);
  const [txPagination, setTxPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 1,
  });
  const [txPage, setTxPage] = useState(1);
  const [txLimit, setTxLimit] = useState(20);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [txLoading, setTxLoading] = useState(true);
  const [txError, setTxError] = useState(null);

  const userRequestId = useRef(0);
  const txRequestId = useRef(0);

  const fetchUser = useCallback(async () => {
    if (!userId) return;
    const currentId = ++userRequestId.current;
    setUserLoading(true);
    setUserError(null);

    try {
      const result = await getUserById(userId);
      if (currentId !== userRequestId.current) return;
      setUser(result);
    } catch (err) {
      if (currentId !== userRequestId.current) return;
      setUserError(err.message || 'Failed to load user');
    } finally {
      if (currentId === userRequestId.current) setUserLoading(false);
    }
  }, [userId]);

  const fetchTransactions = useCallback(async () => {
    if (!userId) return;
    const currentId = ++txRequestId.current;
    setTxLoading(true);
    setTxError(null);

    try {
      const result = await getUserTransactions(userId, {
        page: txPage,
        limit: txLimit,
        ...filters,
      });
      if (currentId !== txRequestId.current) return;

      setTransactions(result?.transactions || []);
      setTxPagination(
        result?.pagination || { page: txPage, limit: txLimit, total: 0, totalPages: 1 }
      );
    } catch (err) {
      if (currentId !== txRequestId.current) return;
      setTxError(err.message || 'Failed to load transactions');
      setTransactions([]);
    } finally {
      if (currentId === txRequestId.current) setTxLoading(false);
    }
  }, [userId, txPage, txLimit, filters]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const updateFilters = useCallback((next) => {
    setFilters((prev) => ({ ...prev, ...next }));
    setTxPage(1);
  }, []);

  const updateTxLimit = useCallback((value) => {
    setTxLimit(value);
    setTxPage(1);
  }, []);

  return {
    user,
    userLoading,
    userError,
    refreshUser: fetchUser,

    transactions,
    txPagination,
    txPage,
    txLimit,
    filters,
    txLoading,
    txError,
    setTxPage,
    setTxLimit: updateTxLimit,
    setFilters: updateFilters,
    refreshTransactions: fetchTransactions,
  };
}
