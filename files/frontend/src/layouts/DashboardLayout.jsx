import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Sidebar } from '../components/navigation/Sidebar';
import { Badge, Button } from '../components/ui';
import { useAuth } from '../hooks/useAuth';

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen flex bg-surface-50 text-ink-900">
      <Sidebar
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-surface-0 border-b border-surface-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden p-2 -ml-2 rounded-lg text-ink-700 hover:bg-surface-100"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-medium text-ink-700">
              Workspace
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="brand">
              {user?.plan === 'pro' ? 'Pro Plan' : 'Free Plan'}
            </Badge>
            {isAuthenticated ? (
              <Button variant="ghost" size="sm" onClick={logout}>
                Sign out
              </Button>
            ) : (
              <Link to="/login">
                <Button variant="secondary" size="sm">
                  Sign in
                </Button>
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
