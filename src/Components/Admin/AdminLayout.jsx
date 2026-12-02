// components/Admin/AdminLayout.jsx
import React, { useContext, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  ThumbsUp,
  Landmark,
  Smartphone,
  SlidersHorizontal,
  ScrollText,
  FileBarChart,
  MessageSquare,
  Film,
  Menu,
  X,
  LogOut,
} from 'lucide-react';
import { AdminContext } from '../../Context/AdminContext';

const NAV_SECTIONS = [
  {
    heading: 'Overview',
    items: [{ label: 'Dashboard', to: '/admin-dashboard', icon: LayoutDashboard }],
  },
  {
    heading: 'Users & Wallets',
    items: [{ label: 'Users', to: '/admin/users', icon: Users }],
  },
  {
    heading: 'Orders',
    items: [
      { label: 'SMM Orders', to: '/admin/smm-orders', icon: ThumbsUp },
      { label: 'Virtual Accounts', to: '/admin/virtual-accounts', icon: Landmark },
      { label: 'VTU Transactions', to: '/admin/vtu/transactions', icon: Smartphone },
      { label: 'VTU Pricing', to: '/admin/vtu/config', icon: SlidersHorizontal },
    ],
  },
  {
    heading: 'Oversight',
    items: [
      { label: 'Audit Log', to: '/admin/audit-log', icon: ScrollText },
      { label: 'Reports', to: '/admin/reports', icon: FileBarChart },
      { label: 'Comments', to: '/admin/comments', icon: MessageSquare },
    ],
  },
  {
    heading: 'Content',
    items: [{ label: 'Movies, Blog & Ads', to: '/admin', icon: Film }],
  },
];

function SidebarContent({ onNavigate }) {
  return (
    <nav className="flex flex-col gap-5 overflow-y-auto px-3 py-5">
      {NAV_SECTIONS.map((section) => (
        <div key={section.heading}>
          <div className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wide text-muted">
            {section.heading}
          </div>
          <div className="flex flex-col gap-0.5">
            {section.items.map(({ label, to, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/admin'}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-panel-raised text-slate-100'
                      : 'text-muted hover:bg-panel-raised hover:text-slate-100'
                  }`
                }
              >
                <Icon size={16} className="flex-shrink-0" />
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      ))}
    </nav>
  );
}

/**
 * Shared shell for the "new" admin surface (dashboard, users, and every
 * section added this round). Legacy movie/blog/ad pages intentionally stay
 * outside this layout - they're reached via the "Content" link instead of
 * being restyled.
 */
export default function AdminLayout() {
  const { admin, setAdmin } = useContext(AdminContext);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = () => {
    // There's no admin logout endpoint on the backend yet (the adminToken
    // cookie keeps working server-side until it expires), so this only
    // clears local session state and sends the admin back to login.
    setAdmin(null);
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-canvas font-body text-slate-100">
      <div className="flex">
        <aside className="hidden w-60 flex-shrink-0 border-r border-hairline bg-panel md:block">
          <div className="flex h-14 items-center gap-2 border-b border-hairline px-4">
            <span className="font-display text-sm font-bold tracking-tight text-slate-100">
              NowShowing Admin
            </span>
          </div>
          <SidebarContent />
        </aside>

        {mobileOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            <div
              className="absolute inset-0 bg-slate-950/70"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <aside className="absolute inset-y-0 left-0 w-64 border-r border-hairline bg-panel">
              <div className="flex h-14 items-center justify-between border-b border-hairline px-4">
                <span className="font-display text-sm font-bold tracking-tight text-slate-100">
                  NowShowing Admin
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md p-1 text-muted hover:bg-panel-raised"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>
              <SidebarContent onNavigate={() => setMobileOpen(false)} />
            </aside>
          </div>
        )}

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <header className="flex h-14 flex-shrink-0 items-center justify-between border-b border-hairline bg-panel px-4 md:px-6">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-md p-1.5 text-muted hover:bg-panel-raised md:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <span className="hidden text-sm text-muted md:inline">Admin Panel</span>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-muted">{admin?.email}</span>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex items-center gap-1.5 rounded-md border border-hairline px-2.5 py-1.5 text-xs font-medium text-muted hover:bg-panel-raised hover:text-slate-100"
              >
                <LogOut size={14} />
                Sign out
              </button>
            </div>
          </header>

          <main className="flex-1 overflow-x-hidden">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
