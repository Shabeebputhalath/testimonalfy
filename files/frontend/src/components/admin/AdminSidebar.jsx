import {
  ArrowLeftRight,
  HelpCircle,
  LogOut,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { BrandLogo } from '../ui';
import { ADMIN_NAV_ITEMS } from './adminNavConfig';

function AdminSidebarNav({
  collapsed = false,
  onNavigate,
  onLogout,
  cutoutHex = '#ffffff',
  surfaceMode = 'white',
  onToggleSurface,
}) {
  return (
    <nav
      aria-label="Admin navigation"
      className="flex-1 py-5 flex flex-col justify-between gap-6 overflow-y-auto overflow-x-hidden"
    >
      <div className="space-y-1.5">
        {ADMIN_NAV_ITEMS.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/admin'}
            onClick={onNavigate}
            title={collapsed ? label : undefined}
            aria-label={collapsed ? label : undefined}
            style={({ isActive }) =>
              isActive ? { backgroundColor: cutoutHex } : undefined
            }
            className={({ isActive }) =>
              `group relative flex items-center text-[13.5px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                collapsed
                  ? isActive
                    ? 'ml-3 pl-3.5 pr-4 py-3 rounded-l-full text-[#111827] font-semibold'
                    : 'mx-3 justify-center px-2.5 py-2.5 rounded-full text-red-50/90 hover:bg-white/14 hover:text-white'
                  : isActive
                    ? 'ml-4 gap-3.5 pl-4 pr-5 py-3 rounded-l-full text-[#111827] font-semibold'
                    : 'mx-4 gap-3.5 px-4 py-2.5 rounded-full text-red-50/90 hover:bg-white/14 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 -top-5 h-5 w-5"
                      style={{
                        background: `radial-gradient(circle at 0 0, transparent 20px, ${cutoutHex} 20.5px)`,
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 -bottom-5 h-5 w-5"
                      style={{
                        background: `radial-gradient(circle at 0 100%, transparent 20px, ${cutoutHex} 20.5px)`,
                      }}
                    />
                  </>
                )}

                <Icon
                  className={`h-[18px] w-[18px] shrink-0 transition-transform duration-200 ${
                    isActive
                      ? 'text-[#dc2626]'
                      : 'text-red-100/90 group-hover:text-white group-hover:scale-105'
                  }`}
                />
                {!collapsed && <span className="truncate">{label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </div>

      {/* Bottom Utility Links + Sun/Moon Surface Pill Matching Reference */}
      <div className="px-4 pt-3 space-y-1.5 border-t border-white/15">
        <Link
          to="/"
          onClick={onNavigate}
          title={collapsed ? 'Public Website' : undefined}
          aria-label="Open Public Website"
          className={`flex items-center rounded-full text-[13px] font-medium text-red-50/90 hover:bg-white/14 hover:text-white transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
            collapsed ? 'justify-center p-2.5' : 'gap-3 px-4 py-2'
          }`}
        >
          <ArrowLeftRight className="h-4 w-4 shrink-0" />
          {!collapsed && <span className="truncate">Public Website</span>}
        </Link>

        <Link
          to="/admin/reports"
          onClick={onNavigate}
          title={collapsed ? 'Help & Docs' : undefined}
          aria-label="Help"
          className={`flex items-center rounded-full text-[13px] font-medium text-red-50/90 hover:bg-white/14 hover:text-white transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
            collapsed ? 'justify-center p-2.5' : 'gap-3 px-4 py-2'
          }`}
        >
          <HelpCircle className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Help</span>}
        </Link>

        <button
          type="button"
          onClick={() => onLogout?.()}
          title={collapsed ? 'Log out' : undefined}
          aria-label="Log out"
          className={`w-full flex items-center rounded-full text-[13px] font-medium text-red-50/90 hover:bg-white/14 hover:text-white transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
            collapsed ? 'justify-center p-2.5' : 'gap-3 px-4 py-2'
          }`}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Log out</span>}
        </button>

        {/* Sun / Moon Surface Switcher Pill */}
        {!collapsed && (
          <div className="pt-2">
            <div
              role="group"
              aria-label="Workspace surface tone"
              className="inline-flex items-center rounded-full bg-white/14 border border-white/20 p-1 gap-1"
            >
              <button
                type="button"
                onClick={() => onToggleSurface?.('white')}
                aria-label="Pure white canvas"
                aria-pressed={surfaceMode === 'white'}
                className={`h-7 w-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  surfaceMode === 'white'
                    ? 'bg-white text-[#dc2626] shadow-xs'
                    : 'text-red-100 hover:text-white'
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onToggleSurface?.('blush')}
                aria-label="Warm blush canvas"
                aria-pressed={surfaceMode === 'blush'}
                className={`h-7 w-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  surfaceMode === 'blush'
                    ? 'bg-white text-[#dc2626] shadow-xs'
                    : 'text-red-100 hover:text-white'
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export function AdminSidebar({
  mobileOpen,
  onClose,
  collapsed = false,
  onToggleCollapse,
  surfaceMode = 'white',
  onToggleSurface,
}) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const cutoutHex = surfaceMode === 'blush' ? '#fff7f7' : '#ffffff';

  async function handleLogout() {
    onClose?.();
    await logout();
    navigate('/owner-access', { replace: true });
  }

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
      <aside
        className={`hidden lg:flex lg:flex-col lg:shrink-0 bg-[#b91c1c] text-white min-h-screen sticky top-0 h-screen transition-[width] duration-200 ease-out ${
          collapsed ? 'lg:w-[78px]' : 'lg:w-64'
        }`}
      >
        <div
          className={`h-[72px] flex items-center border-b border-white/15 ${
            collapsed ? 'justify-center px-2' : 'justify-between px-5'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <BrandLogo to="/admin" compact={collapsed} inverted />
            {!collapsed && (
              <span className="inline-flex items-center gap-1 rounded-md bg-white/18 border border-white/25 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shrink-0">
                <ShieldCheck className="h-2.5 w-2.5" />
                Admin
              </span>
            )}
          </div>

          {!collapsed && onToggleCollapse && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse admin sidebar"
              title="Collapse sidebar"
              className="p-1.5 rounded-lg text-red-100/85 hover:bg-white/15 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )}
        </div>

        {collapsed && onToggleCollapse && (
          <div className="px-3 pt-3 flex justify-center">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand admin sidebar"
              title="Expand sidebar"
              className="w-full py-2 rounded-full flex items-center justify-center text-red-100/85 hover:bg-white/15 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          </div>
        )}

        <AdminSidebarNav
          collapsed={collapsed}
          onLogout={handleLogout}
          cutoutHex={cutoutHex}
          surfaceMode={surfaceMode}
          onToggleSurface={onToggleSurface}
        />
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation menu"
        >
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[82vw] bg-[#b91c1c] text-white shadow-2xl flex flex-col min-h-full animate-fade-in-up">
            <div className="h-[72px] px-5 flex items-center justify-between border-b border-white/15">
              <div className="flex items-center gap-2">
                <BrandLogo to="/admin" inverted />
                <span className="inline-flex items-center gap-1 rounded-md bg-white/18 border border-white/25 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  Admin
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close admin sidebar"
                className="p-1.5 rounded-lg text-red-100 hover:bg-white/15 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <AdminSidebarNav
              onNavigate={onClose}
              onLogout={handleLogout}
              cutoutHex={cutoutHex}
              surfaceMode={surfaceMode}
              onToggleSurface={onToggleSurface}
            />
          </aside>
        </div>
      )}
    </>
  );
}
