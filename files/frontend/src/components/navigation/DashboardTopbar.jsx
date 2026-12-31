import {
  Bell,
  ChevronDown,
  CreditCard,
  LogOut,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Badge, BrandLogo } from '../ui';
import {
  DASHBOARD_NAV_ITEMS,
  getDashboardPageMeta,
} from './navConfig';

function makeInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean).slice(0, 2);
  return parts.map((p) => p[0].toUpperCase()).join('') || 'U';
}

function formatPlanLabel(plan = 'free') {
  const normalized = String(plan || 'free').toLowerCase();
  return `${normalized.charAt(0).toUpperCase()}${normalized.slice(1)} Plan`;
}

export function DashboardTopbar({
  onOpenMobileSidebar,
  searchQuery = '',
  onSearchChange,
}) {
  const { user, logout } = useAuth();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const notificationsRef = useRef(null);
  const searchInputRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const currentPage = getDashboardPageMeta(location.pathname);
  const userName = user?.name || 'Customer';
  const userEmail = user?.email || '';
  const userInitials = makeInitials(userName);
  const userPlanLabel = formatPlanLabel(user?.plan);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setProfileMenuOpen(false);
      }
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target)
      ) {
        setNotificationsOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setProfileMenuOpen(false);
        setNotificationsOpen(false);
        setSearchOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  function handleNavigateTo(path) {
    setProfileMenuOpen(false);
    navigate(path);
  }

  function handleLogout() {
    setProfileMenuOpen(false);
    logout();
    navigate('/login', { replace: true });
  }

  const showSearchField = searchOpen || Boolean(searchQuery);

  return (
    <header className="sticky top-0 z-30 h-[76px] bg-[#f6f4f4]/90 backdrop-blur-md">
      <div className="max-w-[1460px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Left: Mobile Drawer Trigger + Brand Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Open navigation menu"
            className="lg:hidden h-10 w-10 rounded-full bg-white border border-red-100/80 text-zinc-700 flex items-center justify-center hover:text-[#dc2626] hover:border-red-200 transition-colors cursor-pointer shadow-2xs"
          >
            <Menu className="h-4.5 w-4.5" />
          </button>

          <BrandLogo to="/dashboard" />
        </div>

        {/* Center: Floating White Horizontal Navigation Pill Bar */}
        <nav
          aria-label="Primary dashboard navigation"
          className="hidden lg:flex items-center bg-white rounded-full p-1.5 border border-red-100/80 shadow-[0_8px_24px_-12px_rgba(127,29,29,0.12)] overflow-x-auto max-w-[740px]"
        >
          {DASHBOARD_NAV_ITEMS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/dashboard'}
              className={({ isActive }) =>
                `px-3.5 xl:px-4 py-1.5 rounded-full text-[13px] whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40 ${
                  isActive
                    ? 'bg-[#fef2f2] text-[#b91c1c] font-semibold shadow-[inset_0_0_0_1px_rgba(220,38,38,0.14)]'
                    : 'text-zinc-500 font-medium hover:text-[#dc2626] hover:bg-red-50/40'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Floating Circular Controls (Search, Notifications, Avatar Pill) */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Expandable Reference-Style Search Circle */}
          <div className="relative flex items-center">
            {showSearchField ? (
              <div className="flex items-center h-10 w-44 sm:w-56 md:w-64 rounded-full bg-white border border-red-200 shadow-[0_6px_18px_-10px_rgba(220,38,38,0.2)] pl-3.5 pr-2 animate-fade-in-up">
                <Search
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#dc2626] shrink-0 mr-2"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  placeholder={`Search ${currentPage.title.toLowerCase()}...`}
                  aria-label={`Search ${currentPage.title}`}
                  className="w-full bg-transparent text-xs text-[#111827] placeholder:text-zinc-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange?.('');
                    setSearchOpen(false);
                  }}
                  aria-label="Close search"
                  className="h-6 w-6 rounded-full flex items-center justify-center text-zinc-400 hover:bg-red-50 hover:text-[#dc2626] cursor-pointer shrink-0"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label={`Search ${currentPage.title}`}
                title={`Search ${currentPage.title}`}
                className="h-10 w-10 rounded-full bg-white border border-red-100/80 text-zinc-600 flex items-center justify-center hover:border-red-200 hover:text-[#dc2626] transition-all cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
              >
                <Search className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Notifications Bell Circle */}
          <div className="relative" ref={notificationsRef}>
            <button
              type="button"
              onClick={() => {
                setNotificationsOpen((prev) => !prev);
                setProfileMenuOpen(false);
              }}
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
              aria-haspopup="dialog"
              className="relative h-10 w-10 rounded-full bg-white border border-red-100/80 text-zinc-600 flex items-center justify-center hover:border-red-200 hover:text-[#dc2626] transition-all cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
            >
              <Bell className="h-4 w-4" />
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-[#dc2626]"
              />
            </button>

            {notificationsOpen && (
              <div
                role="dialog"
                aria-label="Notifications"
                className="absolute right-0 mt-2.5 w-72 sm:w-80 rounded-[20px] bg-white border border-red-100 shadow-[0_20px_44px_-14px_rgba(127,29,29,0.2)] p-4 z-50 animate-fade-in-up"
              >
                <div className="flex items-center justify-between pb-3 border-b border-red-50">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
                    Notifications
                  </span>
                  <Badge variant="brand">3 New</Badge>
                </div>
                <div className="py-2 space-y-2 text-left">
                  <div className="rounded-xl bg-[#fffafa] border border-red-100/70 p-2.5">
                    <p className="text-xs font-semibold text-[#111827]">
                      Workspace connected
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">
                      Signed in as {userName} ({userPlanLabel}).
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Profile Avatar Pill */}
          <div className="relative" ref={profileMenuRef}>
            <button
              type="button"
              onClick={() => {
                setProfileMenuOpen((prev) => !prev);
                setNotificationsOpen(false);
              }}
              aria-expanded={profileMenuOpen}
              aria-haspopup="menu"
              aria-label="User profile menu"
              className="flex items-center gap-1.5 h-10 pl-1 pr-2.5 rounded-full bg-white border border-red-100/80 hover:border-red-200 transition-all cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
            >
              <span className="h-8 w-8 rounded-full bg-gradient-to-b from-[#ef4444] to-[#dc2626] text-white text-xs font-semibold flex items-center justify-center shadow-xs shrink-0">
                {userInitials}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 ${
                  profileMenuOpen ? 'rotate-180 text-[#dc2626]' : ''
                }`}
              />
            </button>

            {profileMenuOpen && (
              <div
                role="menu"
                aria-label="Profile options"
                className="absolute right-0 mt-2.5 w-60 rounded-[20px] bg-white border border-red-100 shadow-[0_20px_44px_-14px_rgba(127,29,29,0.2)] py-2 z-50 animate-fade-in-up"
              >
                <div className="px-4 py-2.5 border-b border-red-50 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#111827] truncate">
                      {userName}
                    </p>
                    <Badge variant="brand">{userPlanLabel}</Badge>
                  </div>
                  <p className="text-xs text-zinc-500 truncate">
                    {userEmail}
                  </p>
                </div>

                <div className="p-1.5 space-y-0.5">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleNavigateTo('/dashboard/settings')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-zinc-700 hover:bg-red-50/70 hover:text-[#dc2626] transition-colors cursor-pointer"
                  >
                    <User className="h-4 w-4 text-zinc-400" />
                    <span>Profile</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleNavigateTo('/dashboard/billing')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-zinc-700 hover:bg-red-50/70 hover:text-[#dc2626] transition-colors cursor-pointer"
                  >
                    <CreditCard className="h-4 w-4 text-zinc-400" />
                    <span>Billing &amp; Plan</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleNavigateTo('/dashboard/settings')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-zinc-700 hover:bg-red-50/70 hover:text-[#dc2626] transition-colors cursor-pointer"
                  >
                    <Settings className="h-4 w-4 text-zinc-400" />
                    <span>Settings</span>
                  </button>
                  {user?.role === 'admin' && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavigateTo('/admin')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-zinc-700 hover:bg-red-50/70 hover:text-[#dc2626] transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="h-4 w-4 text-zinc-400" />
                      <span>Super Admin</span>
                    </button>
                  )}
                </div>

                <div className="mx-1.5 pt-1.5 mt-1 border-t border-red-50">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#b91c1c] hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
