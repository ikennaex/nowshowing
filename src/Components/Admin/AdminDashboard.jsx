// Components/AdminDashboard.jsx
import React, { useEffect, useState } from 'react';
import StatsGrid from './StatsGrid';
import TransactionsPanel from './TransactionsPanel';
import UsersPanel from './UsersPanel';

/**
 * Admin dashboard page for the VTU app.
 *
 * Usage:
 *   <AdminDashboard endpoint="/api/admin/dashboard" />
 * or, if you already have the payload (e.g. from a parent loader):
 *   <AdminDashboard data={dashboardPayload} />
 *
 * `data` should match the shape returned by your dashboard endpoint:
 *   { stats, recentTransactions, recentUsers }
 *
 * Note: this component assumes `../fonts.css` (or equivalent) has been
 * imported once globally, and that tailwind.config.js has been extended
 * with the canvas/panel/accent color tokens — see README.md.
 */
export default function AdminDashboard({ data: initialData, endpoint, refreshMs = 30000 }) {
  const [data, setData] = useState(initialData || null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(!initialData && !!endpoint);
  
  useEffect(() => {
    if (!endpoint) return;

    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(endpoint, { credentials: 'include' });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const json = await res.json();
        if (!cancelled) {
          setData(json.data || json);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load dashboard');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    const interval = refreshMs ? setInterval(load, refreshMs) : null;

    return () => {
      cancelled = true;
      if (interval) clearInterval(interval);
    };
  }, [endpoint, refreshMs]);

  if (loading) {
    return (
      <div className="min-h-screen bg-canvas p-8 font-body text-slate-100">
        <div className="px-[18px] py-8 text-center text-sm text-muted">Loading dashboard…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-canvas p-8 font-body text-slate-100">
        <div className="px-[18px] py-8 text-center text-sm text-muted">Couldn't load the dashboard: {error}</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-canvas p-8 font-body text-slate-100">
        <div className="px-[18px] py-8 text-center text-sm text-muted">No dashboard data available.</div>
      </div>
    );
  }

  const { stats, recentTransactions = [], recentUsers = [] } = data;

  return (
    <div className="min-h-screen bg-canvas p-8 font-body text-slate-100">
      <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h1 className="font-display text-[22px] font-bold tracking-tight text-slate-100">Overview</h1>
          <div className="mt-1 text-[13px] text-muted">Wallets, orders, and users at a glance</div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-teal/30 bg-green-500 px-2.5 py-1.5 font-mono text-xs text-white">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
          Live
        </span>
      </div>

      <StatsGrid stats={stats} />

      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[1.4fr_1fr]">
        <TransactionsPanel transactions={recentTransactions} />
        <UsersPanel users={recentUsers} />
      </div>
    </div>
  );
}
