// components/StatsGrid.jsx
import React from 'react';
import StatCard from './StatCard';
import { formatNaira } from '../utils/format';

/**
 * Renders the top-level metrics row from the `stats` object returned by
 * GET /admin/dashboard (or equivalent).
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
    <div className="mb-7 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
      <StatCard
        label="Total Users"
        value={totalUsers.toLocaleString()}
        sublabel={`${activeUsers.toLocaleString()} active`}
        accent="#38BDF8"
        showSignal
      />
      <StatCard
        label="Wallet Balance"
        value={formatNaira(walletBalance)}
        sublabel="Across all user wallets"
        accent="#22D3AE"
      />
      <StatCard
        label="Total Revenue"
        value={formatNaira(totalRevenue)}
        sublabel="Lifetime"
        accent="#F0B429"
      />
      <StatCard
        label="Today's Revenue"
        value={formatNaira(todayRevenue)}
        sublabel={todayRevenue === 0 ? 'No revenue yet today' : 'So far today'}
        accent="#A78BFA"
      />
      <StatCard
        label="Successful Orders"
        value={successfulOrders.toLocaleString()}
        accent="#22D3AE"
      />
      <StatCard
        label="Pending Orders"
        value={pendingOrders.toLocaleString()}
        accent="#F0B429"
      />
      <StatCard
        label="Failed Orders"
        value={failedOrders.toLocaleString()}
        accent="#FF6B6B"
      />
    </div>
  );
}
