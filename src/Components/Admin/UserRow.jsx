// components/UserRow.jsx
import React from 'react';
import { formatRelativeTime, getInitials } from '../utils/format';

export default function UserRow({ user }) {
  const name = [user.firstName, user.lastName].filter(Boolean).join(' ') || 'Unnamed user';

  return (
    <div className="flex items-center gap-3 border-b border-hairline px-[18px] py-3 last:border-b-0">
      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-hairline bg-panel-raised font-mono text-xs text-slate-100">
        {getInitials(user.firstName, user.lastName)}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium text-slate-100">{name}</div>
        <div className="overflow-hidden text-ellipsis whitespace-nowrap text-xs text-muted" title={user.email}>
          {user.email}
        </div>
      </div>
      <div className="flex-shrink-0 whitespace-nowrap font-mono text-[11px] text-muted">
        {formatRelativeTime(user.createdAt)}
      </div>
    </div>
  );
}
