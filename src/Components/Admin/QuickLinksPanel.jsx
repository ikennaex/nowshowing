import React from 'react';
import { Link } from 'react-router-dom';
import { ThumbsUp, Landmark, Smartphone, ScrollText, FileBarChart, MessageSquare } from 'lucide-react';

const LINKS = [
  { label: 'SMM Orders', to: '/admin/smm-orders', icon: ThumbsUp, color: '#F0B429' },
  { label: 'Virtual Accounts', to: '/admin/virtual-accounts', icon: Landmark, color: '#38BDF8' },
  { label: 'VTU Transactions', to: '/admin/vtu/transactions', icon: Smartphone, color: '#22D3AE' },
  { label: 'Audit Log', to: '/admin/audit-log', icon: ScrollText, color: '#A78BFA' },
  { label: 'Reports', to: '/admin/reports', icon: FileBarChart, color: '#FF6B6B' },
  { label: 'Comments', to: '/admin/comments', icon: MessageSquare, color: '#38BDF8' },
];

/**
 * Glues the dashboard to every section added this round - without this,
 * those pages are only reachable by typing the URL or using the sidebar.
 */
export default function QuickLinksPanel() {
  return (
    <div className="overflow-hidden rounded-lg border border-hairline bg-panel">
      <div className="border-b border-hairline px-[18px] py-3.5">
        <h2 className="font-display text-sm font-semibold text-slate-100">Quick Links</h2>
      </div>
      <div className="grid grid-cols-2 gap-px bg-hairline sm:grid-cols-3">
        {LINKS.map(({ label, to, icon: Icon, color }) => (
          <Link
            key={to}
            to={to}
            className="flex flex-col items-start gap-2 bg-panel px-4 py-3.5 transition-colors hover:bg-panel-raised"
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-md"
              style={{ backgroundColor: `${color}22`, color }}
            >
              <Icon size={14} />
            </span>
            <span className="text-xs font-medium text-slate-200">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
