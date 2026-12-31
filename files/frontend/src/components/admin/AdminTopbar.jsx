import {
  ArrowLeftRight,
  Bell,
  LogOut,
  Menu,
  Search,
  Settings,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Badge } from '../ui';
import { getAdminPageMeta } from './adminNavConfig';

function makeInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean).slice(0, 2);
  return parts.map((p) => p[0].toUpperCase()).join('') || 'A';
}

export function AdminTopbar({
  onOpenMobileSidebar,
  searchQuery = '',
  onSearchChange,
  surfaceMode = 'white',
}) {
  const { user, logout } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const profileRef = useRef(null);
  const alertsRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const currentPage = getAdminPageMeta(location.pathname);
  const isOverview = currentPage.to === '/admin';
  const adminName = user?.name || 'Admin';
  const adminEmail = user?.email || '';
  const adminInitials = makeInitials(adminName);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
      if (alertsRef.current && !alertsRef.current.contains(event.target)) {
        setAlertsOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setProfileOpen(false);
        setAlertsOpen(false);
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

  const stickySurface =
    surfaceMode === 'blush' ? 'bg-[#fff7f7]/95' : 'bg-white/95';
  const isSearchExpanded = Boolean(searchOpen || searchQuery);

  return (
    <header
      className={`sticky top-0 z-30 ${stickySurface} backdrop-blur-sm border-b border-red-100/60 px-4 sm:px-6 lg:px-8 pt-4 pb-3 flex items-center justify-between gap-3 sm:gap-4`}
    >
      {/* Left: Mobile Trigger + Large Reference-Matched Greeting / Page Heading */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open admin navigation"
          className="lg:hidden p-2 -ml-2 rounded-full border border-red-100 bg-white text-zinc-600 hover:bg-red-50 hover:text-[#dc2626] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40 shrink-0"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className={`min-w-0 ${isSearchExpanded ? 'hidden sm:block' : ''}`}>
          <h1 className="font-[family-name:var(--font-display)] text-lg sm:text-2xl lg:text-[26px] font-bold tracking-tight text-[#111827] truncate leading-tight">
            {isOverview ? 'Welcome back, Admin!' : currentPage.title}
          </h1>
          <p className="text-xs text-zinc-400 truncate mt-0.5">
            {currentPage.description}
          </p>
        </div>
      </div>

      {/* Right: Circular Search Toggle + Notification Pill w/ Badge + Owner Profile Pill */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-auto">
        {isSearchExpanded ? (
          <div className="relative w-40 sm:w-64 animate-fade-in-up">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
            />
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Search platform..."
              aria-label="Search platform records"
              className="w-full h-10 pl-9 pr-8 rounded-full bg-white border border-red-200 text-xs sm:text-[13px] text-[#111827] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#dc2626]/20"
            />
            <button
              type="button"
              onClick={() => {
                onSearchChange?.('');
                setSearchOpen(false);
              }}
              aria-label="Close search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-zinc-400 hover:text-[#dc2626] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search platform"
            className="h-10 w-10 rounded-full border border-red-100/90 bg-white text-zinc-600 flex items-center justify-center hover:border-red-200 hover:text-[#dc2626] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
          >
            <Search className="h-4 w-4" />
          </button>
        )}

        {/* Notifications Pill with Crimson Counter */}
        <div className="relative" ref={alertsRef}>
          <button
            type="button"
            onClick={() => {
              setAlertsOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            aria-label="Platform alerts"
            aria-expanded={alertsOpen}
            aria-haspopup="dialog"
            className="relative h-10 w-10 rounded-full border border-red-100/90 bg-white text-zinc-600 flex items-center justify-center hover:border-red-200 hover:text-[#dc2626] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
          >
            <Bell className="h-4 w-4" />
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 h-4 min-w-[16px] px-1 rounded-full bg-[#dc2626] text-white text-[9px] font-bold flex items-center justify-center"
            >
              3
            </span>
          </button>

          {alertsOpen && (
            <div
              role="dialog"
              aria-label="Platform alerts"
              className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white border border-red-100 shadow-[0_18px_40px_-14px_rgba(127,29,29,0.18)] p-4 z-50 animate-fade-in-up"
            >
              <div className="flex items-center justify-between pb-3 border-b border-red-50">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
                  Platform Alerts
                </span>
                <Badge variant="brand">Sample Data</Badge>
              </div>
              <div className="py-2.5 space-y-2">
                <div className="rounded-xl bg-[#fffafa] border border-red-100/70 p-2.5">
                  <p className="text-xs font-semibold text-[#111827]">
                    Pro subscriptions crossed 640
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    Sample milestone alert · Today
                  </p>
                </div>
                <div className="rounded-xl bg-[#fffafa] border border-red-100/70 p-2.5">
                  <p className="text-xs font-semibold text-[#111827]">
                    Studio Workspace upgraded
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    PixelForge Studio moved to Studio tier
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Owner Profile Pill Matching Reference Image */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setAlertsOpen(false);
            }}
            aria-expanded={profileOpen}
            aria-haspopup="menu"
            aria-label="Admin profile menu"
            className="flex items-center gap-2.5 py-1 pl-1 pr-2.5 rounded-full border border-red-100/90 bg-white hover:border-red-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
          >
            <span className="h-8 w-8 rounded-full bg-gradient-to-b from-[#ef4444] to-[#b91c1c] text-white text-xs font-bold flex items-center justify-center shrink-0">
              {adminInitials}
            </span>
            <span className="hidden md:block text-left leading-tight">
              <span className="block text-[12.5px] font-semibold text-[#111827]">
                {adminName}
              </span>
              <span className="block text-[10.5px] text-zinc-400">
                {adminEmail}
              </span>
            </span>
          </button>

          {profileOpen && (
            <div
              role="menu"
              aria-label="Admin options"
              className="absolute right-0 mt-2 w-60 rounded-2xl bg-white border border-red-100 shadow-[0_18px_40px_-14px_rgba(127,29,29,0.2)] py-2 z-50 animate-fade-in-up"
            >
              <div className="px-4 py-2.5 border-b border-red-50 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#111827] truncate">
                    {adminName}
                  </p>
                  <Badge variant="brand">Admin</Badge>
                </div>
                <p className="text-xs text-zinc-500 truncate">
                  {adminEmail}
                </p>
              </div>

              <div className="p-1.5 space-y-0.5">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate('/admin/settings');
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-zinc-700 hover:bg-red-50/70 hover:text-[#dc2626] transition-colors cursor-pointer"
                >
                  <Settings className="h-4 w-4 text-zinc-400" />
                  <span>Admin Settings</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={async () => {
                    setProfileOpen(false);
                    await logout();
                    navigate('/owner-access', { replace: true });
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#991b1b] hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Log out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
