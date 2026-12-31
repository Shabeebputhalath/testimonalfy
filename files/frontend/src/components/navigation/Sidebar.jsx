import { LogOut, ShieldCheck, X } from 'lucide-react';
import { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { BrandLogo } from '../ui';
import { DASHBOARD_NAV_ITEMS } from './navConfig';

const GROUP_ONE_ROUTES = new Set([
  '/dashboard',
  '/dashboard/projects',
  '/dashboard/designs',
  '/dashboard/testimonials',
]);

const GROUP_TWO_ROUTES = new Set([
  '/dashboard/widgets',
  '/dashboard/billing',
]);

const GROUP_THREE_ROUTES = new Set(['/dashboard/settings']);

function FloatingRailItem({ to, label, icon: Icon, end = false }) {
  return (
    <NavLink
      to={to}
      end={end}
      aria-label={label}
      title={label}
      className={({ isActive }) =>
        `group relative h-10 w-10 rounded-full flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/50 ${
          isActive
            ? 'bg-gradient-to-b from-[#ef4444] to-[#dc2626] text-white shadow-[0_8px_18px_-5px_rgba(220,38,38,0.55)] scale-105'
            : 'text-zinc-500 hover:bg-red-50 hover:text-[#dc2626]'
        }`
      }
    >
      <Icon className="h-[18px] w-[18px] stroke-[1.9]" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-13 z-40 whitespace-nowrap rounded-lg bg-[#111827] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 translate-x-[-4px] shadow-md transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0"
      >
        {label}
      </span>
    </NavLink>
  );
}

export function Sidebar({ mobileOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    onClose?.();
    logout();
    navigate('/login', { replace: true });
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

  const groupOne = DASHBOARD_NAV_ITEMS.filter((item) =>
    GROUP_ONE_ROUTES.has(item.to),
  );
  const groupTwo = DASHBOARD_NAV_ITEMS.filter((item) =>
    GROUP_TWO_ROUTES.has(item.to),
  );
  const groupThree = DASHBOARD_NAV_ITEMS.filter((item) =>
    GROUP_THREE_ROUTES.has(item.to),
  );

  return (
    <>
      {/* Desktop Floating Stacked Pill Rail Capsules (Cloning Reference Left Sidebar) */}
      <aside
        aria-label="Workspace quick rail"
        className="hidden lg:flex flex-col justify-between items-center w-[54px] shrink-0 sticky top-[92px] h-[calc(100vh-116px)] py-1"
      >
        <div className="flex flex-col items-center gap-3.5">
          {/* Top Capsule: Core Workspace */}
          <div className="bg-white rounded-full p-1.5 border border-red-100/80 shadow-[0_8px_24px_-12px_rgba(127,29,29,0.14)] flex flex-col items-center gap-1.5">
            {groupOne.map((item) => (
              <FloatingRailItem
                key={item.to}
                to={item.to}
                label={item.label}
                icon={item.icon}
                end={item.to === '/dashboard'}
              />
            ))}
          </div>

          {/* Middle Capsule: Studio, Billing & Admin Switch */}
          <div className="bg-white rounded-full p-1.5 border border-red-100/80 shadow-[0_8px_24px_-12px_rgba(127,29,29,0.14)] flex flex-col items-center gap-1.5">
            {groupTwo.map((item) => (
              <FloatingRailItem
                key={item.to}
                to={item.to}
                label={item.label}
                icon={item.icon}
              />
            ))}
            {user?.role === 'admin' && (
              <FloatingRailItem
                to="/admin"
                label="Super Admin"
                icon={ShieldCheck}
              />
            )}
          </div>
        </div>

        {/* Bottom Capsule: Settings & Logout */}
        <div className="bg-white rounded-full p-1.5 border border-red-100/80 shadow-[0_8px_24px_-12px_rgba(127,29,29,0.14)] flex flex-col items-center gap-1.5">
          {groupThree.map((item) => (
            <FloatingRailItem
              key={item.to}
              to={item.to}
              label={item.label}
              icon={item.icon}
            />
          ))}
          <button
            type="button"
            aria-label="Logout"
            title="Logout"
            onClick={handleLogout}
            className="group relative h-10 w-10 rounded-full flex items-center justify-center text-zinc-500 hover:bg-red-50 hover:text-[#dc2626] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/50"
          >
            <LogOut className="h-[18px] w-[18px] stroke-[1.9]" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-13 z-40 whitespace-nowrap rounded-lg bg-[#111827] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 translate-x-[-4px] shadow-md transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0"
            >
              Logout
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile & Tablet Slide-Out Drawer */}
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
          <aside className="relative z-10 w-72 max-w-[82vw] bg-white text-[#111827] rounded-r-[28px] shadow-2xl border-r border-red-100 flex flex-col min-h-full animate-fade-in-up">
            <div className="h-[72px] px-5 flex items-center justify-between border-b border-red-50">
              <BrandLogo to="/dashboard" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close sidebar"
                className="h-9 w-9 rounded-full bg-[#fff5f5] text-[#dc2626] flex items-center justify-center hover:bg-red-100 transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <nav
              aria-label="Mobile dashboard navigation"
              className="flex-1 p-4 flex flex-col justify-between gap-6 overflow-y-auto"
            >
              <div className="space-y-1.5">
                {DASHBOARD_NAV_ITEMS.map(({ label, to, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/dashboard'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white font-semibold shadow-sm'
                          : 'text-zinc-600 hover:bg-red-50 hover:text-[#dc2626]'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{label}</span>
                  </NavLink>
                ))}
              </div>

              <div className="pt-4 border-t border-red-50 space-y-2">
                {user?.role === 'admin' && (
                  <NavLink
                    to="/admin"
                    onClick={onClose}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-full text-sm font-medium text-zinc-600 hover:bg-red-50 hover:text-[#dc2626] transition-colors"
                  >
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                    <span>Super Admin</span>
                  </NavLink>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-sm font-medium text-[#b91c1c] hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <LogOut className="h-4 w-4 shrink-0" />
                  <span>Logout</span>
                </button>
              </div>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
