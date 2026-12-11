import { LogOut, Menu, PanelLeftOpen, X } from 'lucide-react';
import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { BrandLogo } from '../ui';
import { DASHBOARD_NAV_ITEMS } from './navConfig';

const PRIMARY_ROUTES = new Set([
  '/dashboard',
  '/dashboard/projects',
  '/dashboard/designs',
  '/dashboard/testimonials',
  '/dashboard/widgets',
]);

function SidebarNavGroup({ items, collapsed, onNavigate }) {
  return (
    <div className="space-y-1">
      {items.map(({ label, to, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/dashboard'}
          onClick={onNavigate}
          title={collapsed ? label : undefined}
          aria-label={collapsed ? label : undefined}
          className={({ isActive }) =>
            `group flex items-center rounded-full text-[13.5px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
              collapsed ? 'justify-center px-2.5 py-2.5' : 'gap-3 px-4 py-2.5'
            } ${
              isActive
                ? 'bg-white text-[#991b1b] font-semibold shadow-[0_10px_24px_-8px_rgba(0,0,0,0.28)]'
                : 'text-red-100/85 hover:bg-white/12 hover:text-white'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Icon
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                  isActive
                    ? 'text-[#dc2626]'
                    : 'text-red-200/80 group-hover:text-white group-hover:scale-105'
                }`}
              />
              {!collapsed && <span className="truncate">{label}</span>}
            </>
          )}
        </NavLink>
      ))}
    </div>
  );
}

function SidebarNav({ collapsed = false, onNavigate }) {
  const primaryItems = DASHBOARD_NAV_ITEMS.filter((item) =>
    PRIMARY_ROUTES.has(item.to),
  );
  const utilityItems = DASHBOARD_NAV_ITEMS.filter(
    (item) => !PRIMARY_ROUTES.has(item.to),
  );

  return (
    <nav
      aria-label="Dashboard navigation"
      className="flex-1 px-3.5 py-5 flex flex-col justify-between gap-8 overflow-y-auto"
    >
      <div className="space-y-8">
        <SidebarNavGroup
          items={primaryItems}
          collapsed={collapsed}
          onNavigate={onNavigate}
        />

        <div className="pt-4 border-t border-white/12">
          <SidebarNavGroup
            items={utilityItems}
            collapsed={collapsed}
            onNavigate={onNavigate}
          />
        </div>
      </div>

      {/* Bottom Visual Logout Item */}
      <div className="pt-2">
        <button
          type="button"
          title={collapsed ? 'Logout' : undefined}
          aria-label="Logout"
          className={`w-full flex items-center rounded-full text-[13.5px] font-medium text-red-100/80 hover:bg-white/12 hover:text-white transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
            collapsed ? 'justify-center px-2.5 py-2.5' : 'gap-3 px-4 py-2.5'
          }`}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </nav>
  );
}

export function Sidebar({
  mobileOpen,
  onClose,
  collapsed = false,
  onToggleCollapse,
}) {
  useEffect(() => {
    if (!mobileOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onClose]);

  return (
    <>
      {/* Desktop Crimson Rounded-Right Sidebar Cloning Reference Structure */}
      <aside
        className={`hidden lg:flex lg:flex-col lg:shrink-0 bg-gradient-to-b from-[#991b1b] via-[#881313] to-[#741111] text-white rounded-r-[24px] shadow-[8px_0_32px_-12px_rgba(127,29,29,0.28)] min-h-screen sticky top-0 h-screen transition-[width] duration-200 ease-out ${
          collapsed ? 'lg:w-[78px]' : 'lg:w-[244px]'
        }`}
      >
        <div
          className={`h-[68px] flex items-center border-b border-white/10 ${
            collapsed ? 'justify-center px-2' : 'justify-between px-5'
          }`}
        >
          <BrandLogo to="/dashboard" compact={collapsed} inverted />
          {!collapsed && onToggleCollapse && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="p-1.5 rounded-lg text-red-100/80 hover:bg-white/12 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          )}
        </div>

        {collapsed && onToggleCollapse && (
          <div className="px-3 pt-3 flex justify-center">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="w-full py-2 rounded-full flex items-center justify-center text-red-100/80 hover:bg-white/12 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          </div>
        )}

        <SidebarNav collapsed={collapsed} />
      </aside>

      {/* Mobile & tablet slide-out drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[82vw] bg-gradient-to-b from-[#991b1b] via-[#881313] to-[#741111] text-white rounded-r-[24px] shadow-2xl flex flex-col min-h-full animate-fade-in-up">
            <div className="h-[68px] px-5 flex items-center justify-between border-b border-white/10">
              <BrandLogo to="/dashboard" inverted />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close sidebar"
                className="p-1.5 rounded-lg text-red-100/85 hover:bg-white/12 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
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
