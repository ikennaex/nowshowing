// pages/admin/users/UserInfoCard.jsx
import React from 'react';
import StatusBadge, { statusTone, verifiedTone } from '../../../components/shared/StatusBadge';
import { formatCurrency, formatDate } from '../../../utils/formatters';

export default function UserInfoCard({ user }) {
  if (!user) return null;

  const name = user.fullname || `${user.firstName} ${user.lastName}` || 'Unnamed user';

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-100">{name}</h2>
          <p className="text-sm text-slate-400">{user.email}</p>
          {user.phone && <p className="text-sm text-slate-400">{user.phone}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <StatusBadge label={user.status || 'Unknown'} tone={statusTone(user.status)} />
          {/* <StatusBadge label={user.verified ? 'Verified' : 'Unverified'} tone={verifiedTone(user.verified)} /> */}
          {user.walletStatus && (
            <StatusBadge label={`Wallet: ${user.walletStatus}`} tone={statusTone(user.walletStatus)} />
          )}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-800 pt-4 sm:grid-cols-3">
        <InfoStat label="Wallet Balance" value={formatCurrency(user.walletBalance)} />
        <InfoStat label="Date Joined" value={formatDate(user.createdAt)} />
        {user.lastLoginAt && <InfoStat label="Last Login" value={formatDate(user.lastLoginAt)} />}
      </div>
    </div>
  );
}

function InfoStat({ label, value }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-1 font-mono text-sm text-slate-100">{value}</div>
    </div>
  );
}
