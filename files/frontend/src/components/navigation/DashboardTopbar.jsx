import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  Search,
  Settings,
  User,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Badge } from '../ui';
import { getDashboardPageMeta, PLACEHOLDER_USER } from './navConfig';

export function DashboardTopbar({
  onOpenMobileSidebar,
  searchQuery = '',
  onSearchChange,
}) {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const notificationsRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const currentPage = getDashboardPageMeta(location.pathname);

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
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  function handleNavigateTo(path) {
    setProfileMenuOpen(false);
    navigate(path);
  }

  return (
    <header className="sticky top-0 z-30 h-[68px] bg-white/95 backdrop-blur-sm border-b border-red-100/70 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      {/* Left: Mobile Drawer Trigger + Reference-Style Search Input */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 -ml-2 rounded-lg text-zinc-600 hover:bg-red-50 hover:text-[#dc2626] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="relative w-full max-w-[280px] sm:max-w-[320px]">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder={`Search ${currentPage.title.toLowerCase()}...`}
            aria-label={`Search ${currentPage.title}`}
            className="w-full h-10 pl-10 pr-8 rounded-xl bg-[#fff6f6] border border-red-100/80 text-xs sm:text-[13px] text-[#111827] placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-red-300 focus:ring-2 focus:ring-[#dc2626]/15 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange?.('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-zinc-400 hover:text-[#dc2626] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Right: Notification Bell & Two-Line User Profile Trigger */}
      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        {/* Notifications Popover */}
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
            className="relative h-9 w-9 rounded-full border border-red-100/80 bg-white text-zinc-600 flex items-center justify-center hover:bg-red-50/70 hover:text-[#dc2626] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
          >
            <Bell className="h-4 w-4" />
            <span
              aria-hidden="true"
              className="absolute top-2 right-2.5 h-1.5 w-1.5 rounded-full bg-[#dc2626]"
            />
          </button>

          {notificationsOpen && (
            <div
              role="dialog"
              aria-label="Notifications"
              className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white border border-red-100 shadow-[0_18px_40px_-14px_rgba(127,29,29,0.18)] p-4 z-50 animate-fade-in-up"
            >
              <div className="flex items-center justify-between pb-3 border-b border-red-50">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
                  Notifications
                </span>
                <Badge variant="brand">3 New</Badge>
              </div>
              <div className="py-2 space-y-2.5 text-left">
                <div className="rounded-xl bg-[#fffafa] border border-red-100/70 p-2.5">
                  <p className="text-xs font-semibold text-[#111827]">
                    New 5-star testimonial received
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    Maya Lin submitted a review on Acme SaaS · 12m ago
                  </p>
                </div>
                <div className="rounded-xl bg-[#fffafa] border border-red-100/70 p-2.5">
                  <p className="text-xs font-semibold text-[#111827]">
                    Minimal Card widget trending
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    +1.4k impressions added across embedded pages today
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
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
            className="flex items-center gap-2.5 py-1 px-1.5 rounded-full hover:bg-red-50/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
          >
            <span className="h-9 w-9 rounded-full bg-gradient-to-b from-[#ef4444] to-[#dc2626] text-white text-xs font-semibold flex items-center justify-center shadow-xs shrink-0">
              {PLACEHOLDER_USER.initials}
            </span>
            <span className="hidden md:block text-left leading-tight">
              <span className="block text-[13px] font-semibold text-[#111827]">
                {PLACEHOLDER_USER.name}
              </span>
              <span className="block text-[11px] text-zinc-400">
                {PLACEHOLDER_USER.role}
              </span>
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
              className="absolute right-0 mt-2 w-60 rounded-2xl bg-white border border-red-100 shadow-[0_18px_40px_-14px_rgba(127,29,29,0.2)] py-2 z-50 animate-fade-in-up"
            >
              <div className="px-4 py-2.5 border-b border-red-50 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#111827] truncate">
                    {PLACEHOLDER_USER.name}
                  </p>
                  <Badge variant="brand">{PLACEHOLDER_USER.planLabel}</Badge>
                </div>
                <p className="text-xs text-zinc-500 truncate">
                  {PLACEHOLDER_USER.email}
                </p>
              </div>

              <div className="p-1.5 space-y-0.5">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavigateTo('/dashboard/settings')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-zinc-700 hover:bg-red-50/70 hover:text-[#dc2626] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
                >
                  <User className="h-4 w-4 text-zinc-400" />
                  <span>Profile</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavigateTo('/dashboard/settings')}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-zinc-700 hover:bg-red-50/70 hover:text-[#dc2626] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
                >
                  <Settings className="h-4 w-4 text-zinc-400" />
                  <span>Settings</span>
                </button>
              </div>

              <div className="mx-1.5 pt-1.5 mt-1 border-t border-red-50">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => setProfileMenuOpen(false)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#b91c1c] hover:bg-red-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/40"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
