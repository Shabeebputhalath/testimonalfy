import { X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { BrandLogo } from '../ui';
import { DASHBOARD_NAV_ITEMS } from './navConfig';

function SidebarNav({ onNavigate }) {
  return (
    <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
      {DASHBOARD_NAV_ITEMS.map(({ label, to, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/dashboard'}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive
                ? 'bg-brand-50 text-brand-700'
                : 'text-ink-700 hover:bg-surface-100 hover:text-ink-900'
            }`
          }
        >
          <Icon className="h-4 w-4 shrink-0" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-surface-0 border-r border-surface-200 min-h-screen">
        <div className="h-16 px-5 flex items-center border-b border-surface-200">
          <BrandLogo to="/dashboard" />
        </div>
        <SidebarNav />
      </aside>

      {/* Mobile & tablet slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-ink-900/40"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-50 w-64 max-w-[80vw] bg-surface-0 border-r border-surface-200 flex flex-col min-h-full">
            <div className="h-16 px-4 flex items-center justify-between border-b border-surface-200">
              <BrandLogo to="/dashboard" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close sidebar"
                className="p-1.5 rounded-lg text-ink-500 hover:bg-surface-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <SidebarNav onNavigate={onClose} />
          </aside>
        </div>
      )}
    </>
  );
}
