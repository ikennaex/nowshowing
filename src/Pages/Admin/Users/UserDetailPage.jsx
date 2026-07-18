// pages/admin/users/UserDetailPage.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { useUserDetail } from '../../../hooks/useUserDetail';
import UserInfoCard from './UserInfoCard';
import TransactionFilters from './TransactionFilters';
import UserTransactionsTable from './UserTransactionsTable';
import Pagination, { PageSizeSelect } from '../../../components/Shared/Pagination';
import Spinner from '../../../components/Shared/Spinner';

export default function UserDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    user,
    userLoading,
    userError,
    transactions,
    txPagination,
    txLoading,
    txError,
    filters,
    setTxPage,
    setTxLimit,
    setFilters,
    refreshTransactions,
  } = useUserDetail(id);

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-slate-100 md:p-8">
      <button
        type="button"
        onClick={() => navigate('/admin/users')}
        className="mb-5 flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200"
      >
        <ArrowLeft size={15} />
        Back to Users
      </button>

      {userLoading && (
        <div className="flex items-center gap-2 text-slate-400">
          <Spinner size={18} />
          Loading user…
        </div>
      )}

      {!userLoading && userError && (
        <div className="flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-950/40 px-4 py-3 text-sm text-rose-300">
          <AlertTriangle size={16} />
          {userError}
        </div>
      )}

      {!userLoading && !userError && user && (
        <div className="mb-6">
          <UserInfoCard user={user} />
        </div>
      )}

      <div className="mt-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-slate-100">Recent Transactions</h2>
          <PageSizeSelect value={txPagination.limit} onChange={setTxLimit} />
        </div>

        <TransactionFilters filters={filters} onChange={setFilters} />

        <UserTransactionsTable
          transactions={transactions}
          loading={txLoading}
          error={txError}
          onRetry={refreshTransactions}
        />

        <Pagination pagination={txPagination} onPageChange={setTxPage} />
      </div>
    </div>
  );
}
