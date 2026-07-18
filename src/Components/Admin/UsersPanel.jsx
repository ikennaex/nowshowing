// components/UsersPanel.jsx
import React from 'react';
import UserRow from './UserRow';
import { Link } from 'react-router-dom';

export default function UsersPanel({ users = [] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-hairline bg-panel">
      <div className="flex items-center justify-between border-b border-hairline px-[18px] py-3.5">
        <h2 className="font-display text-sm font-semibold text-slate-100">Recent Users</h2>
        <Link to={'/admin/users'} className="flex items-center gap-1.5">
          <span className="text-xs text-accent-teal">View all users</span>
        </Link>
        <span className="font-mono text-xs text-muted">{users.length}</span>
      </div>
      <div className="max-h-[520px] overflow-y-auto">
        {users.length === 0 ? (
          <div className="px-[18px] py-8 text-center text-sm text-muted">No users yet.</div>
        ) : (
          users.map((user) => <UserRow key={user._id} user={user} />)
        )}
      </div>
    </div>
  );
}
