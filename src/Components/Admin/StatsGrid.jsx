// components/StatsGrid.jsx
import React from 'react';
import { Users, Wallet, TrendingUp, CalendarClock, CheckCircle2, Clock, XCircle } from 'lucide-react';
import StatCard from './StatCard';
import { formatNaira } from '../utils/format';

/**
 * Renders the top-level metrics from GET /admin/dashboard, grouped into
 * three scannable rows (who's here / how much money / how orders are
 * doing) instead of one flat grid of eight look-alike tiles.
 *
 * Expected shape:
 * {
 *   totalUsers, activeUsers, walletBalance, totalRevenue,
 *   todayRevenue, pendingOrders, successfulOrders, failedOrders
 * }
 */
export default function StatsGrid({ stats }) {
  if (!stats) return null;

  const {
    totalUsers = 0,
    activeUsers = 0,
    walletBalance = 0,
    totalRevenue = 0,
    todayRevenue = 0,
    pendingOrders = 0,
    successfulOrders = 0,
    failedOrders = 0,
  } = stats;

  return (
    <div className="mb-7 flex flex-col gap-4">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
        <StatCard
          label="Total Users"
          value={totalUsers.toLocaleString()}
          sublabel={`${activeUsers.toLocaleString()} active in last 30 days`}
          accent="#38BDF8"
          icon={Users}
        />
        <StatCard
          label="Wallet Balance"
          value={formatNaira(walletBalance)}
          sublabel="Across all user wallets"
          accent="#22D3AE"
          icon={Wallet}
        />
        <StatCard
          label="Total Revenue"
          value={formatNaira(totalRevenue)}
          sublabel="Lifetime"
          accent="#F0B429"
          icon={TrendingUp}
        />
        <StatCard
          label="Today's Revenue"
          value={formatNaira(todayRevenue)}
          sublabel={todayRevenue === 0 ? 'No revenue yet today' : 'So far today'}
          accent="#A78BFA"
          icon={CalendarClock}
        />
      </div>

      <div>
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted">
          Orders
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
          <StatCard
            label="Successful"
            value={successfulOrders.toLocaleString()}
            accent="#22D3AE"
            icon={CheckCircle2}
          />
          <StatCard
            label="Pending"
            value={pendingOrders.toLocaleString()}
            accent="#F0B429"
            icon={Clock}
          />
          <StatCard
            label="Failed"
            value={failedOrders.toLocaleString()}
            accent="#FF6B6B"
            icon={XCircle}
          />
        </div>
      </div>
    </div>
  );
}
