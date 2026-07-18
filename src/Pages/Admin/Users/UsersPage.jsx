// pages/admin/users/UsersPage.jsx
import React from 'react';
import { RefreshCw } from 'lucide-react';
import { useUsers } from '../../../hooks/useUsers';
import SearchInput from '../../../components/Shared/SearchInput';
import Pagination, { PageSizeSelect } from '../../../components/Shared/Pagination';
import UsersTable from '../../../Components/Admin/Users/UsersTable';

export default function UsersPage() {
  const {
    users,
    pagination,
    page,
    limit,
    search,
    loading,
    error,
    setPage,
    setLimit,
    setSearch,
    refresh,
  } = useUsers({ initialPage: 1, initialLimit: 20 });

  console.log(users)

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-slate-100 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">Users</h1>
          <p className="mt-0.5 text-sm text-slate-400">Manage users, wallets, and verification.</p>
        </div>
        <button
          type="button"
          onClick={refresh}
          disabled={loading}
          className="flex items-center gap-2 rounded-md border border-slate-700 px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800 disabled:opacity-50"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <SearchInput value={search} onChange={setSearch} placeholder="Search by name or email…" />
        <PageSizeSelect value={limit} onChange={setLimit} />
      </div>

      <UsersTable
        users={users}
        loading={loading}
        error={error}
        onRetry={refresh}
        onChanged={refresh}
      />

      <Pagination pagination={pagination} onPageChange={setPage} />
    </div>
  );
}
