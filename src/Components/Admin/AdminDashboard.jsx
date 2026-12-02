// Components/AdminDashboard.jsx
import React from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';
import { useDashboard } from '../../hooks/useDashboard';
import { formatRelativeTime } from '../utils/format';
import StatsGrid from './StatsGrid';
import TransactionsPanel from './TransactionsPanel';
import UsersPanel from './UsersPanel';
import QuickLinksPanel from './QuickLinksPanel';

function SkeletonBlock({ className = '' }) {
  return <div className={`animate-pulse rounded-lg bg-panel-raised ${className}`} />;
}

function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-canvas p-6 font-body text-slate-100 md:p-8">
      <SkeletonBlock className="mb-7 h-7 w-48" />
      <div className="mb-7 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonBlock key={i} className="h-[92px]" />
        ))}
      </div>
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[1.4fr_1fr]">
        <SkeletonBlock className="h-[400px]" />
        <SkeletonBlock className="h-[400px]" />
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { data, loading, error, lastUpdated, refresh } = useDashboard({ refreshMs: 30000 });

  if (loading && !data) {
    return <DashboardSkeleton />;
  }

  if (error && !data) {
    return (
      <div className="min-h-screen bg-canvas p-8 font-body text-slate-100">
        <div className="mx-auto mt-16 flex max-w-sm flex-col items-center gap-3 rounded-lg border border-hairline bg-panel p-8 text-center">
          <AlertTriangle size={28} className="text-accent-coral" />
          <p className="text-sm text-muted">Couldn't load the dashboard: {error}</p>
          <button
            type="button"
            onClick={refresh}
            className="mt-1 rounded-md border border-hairline px-3 py-1.5 text-sm font-medium text-slate-200 hover:bg-panel-raised"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { stats, recentTransactions = [], recentUsers = [] } = data;

  return (
    <div className="min-h-screen bg-canvas p-6 font-body text-slate-100 md:p-8">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-[22px] font-bold tracking-tight text-slate-100">Overview</h1>
          <div className="mt-1 text-[13px] text-muted">Wallets, orders, and users at a glance</div>
        </div>
        <div className="flex items-center gap-3">
          {lastUpdated && (
            <span className="text-xs text-muted">Updated {formatRelativeTime(lastUpdated.toISOString())}</span>
          )}
          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="flex items-center gap-1.5 rounded-md border border-hairline px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-panel-raised disabled:opacity-50"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-teal/30 bg-accent-teal/10 px-2.5 py-1.5 font-mono text-xs text-accent-teal">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-teal" />
            Live
          </span>
        </div>
      </div>

      <StatsGrid stats={stats} />

      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-4">
          <TransactionsPanel transactions={recentTransactions} />
          <QuickLinksPanel />
        </div>
        <UsersPanel users={recentUsers} />
      </div>
    </div>
  );
}
