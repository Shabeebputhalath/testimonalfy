import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  ChevronRight,
  CreditCard,
  Info,
  RefreshCw,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import { AdminRingBudgetChart } from '../../components/admin/AdminCharts';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { adminService } from '../../services/adminService';
import { formatShortDate, makeInitials } from '../../utils/workspaceHelpers';

function formatPlanLabel(plan) {
  if (!plan) return 'Free';
  return plan.charAt(0).toUpperCase() + plan.slice(1);
}

export function AdminOverviewPage() {
  const { globalSearch } = useOutletContext() || { globalSearch: '' };
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    adminUsers: 0,
    customerUsers: 0,
    usersByPlan: { free: 0, pro: 0, studio: 0 },
  });
  const [recentRegistrations, setRecentRegistrations] = useState([]);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await adminService.getDashboard();
      if (response.stats) {
        setStats(response.stats);
      }
      setRecentRegistrations(
        Array.isArray(response.recentRegistrations)
          ? response.recentRegistrations
          : [],
      );
    } catch (err) {
      setError(err.message || 'Unable to load admin dashboard metrics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const query = (globalSearch || '').trim().toLowerCase();
  const visibleRecentUsers = recentRegistrations.filter((user) => {
    if (!query) return true;
    return (
      user.name?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query) ||
      user.plan?.toLowerCase().includes(query)
    );
  });

  const paidSubscribers =
    (stats.usersByPlan?.pro || 0) + (stats.usersByPlan?.studio || 0);

  const kpiCards = [
    {
      label: 'Total Registered Users',
      value: loading ? '—' : stats.totalUsers.toLocaleString(),
      detail: `${stats.customerUsers} customers · ${stats.adminUsers} admins`,
      icon: Users,
      link: '/admin/users',
    },
    {
      label: 'Active Accounts',
      value: loading ? '—' : stats.activeUsers.toLocaleString(),
      detail: `${stats.inactiveUsers} inactive accounts`,
      icon: UserCheck,
      link: '/admin/users',
    },
    {
      label: 'Customer Accounts',
      value: loading ? '—' : stats.customerUsers.toLocaleString(),
      detail: 'Authenticated customer workspaces',
      icon: ShieldCheck,
      link: '/admin/users',
    },
    {
      label: 'Paid Tier Accounts',
      value: loading ? '—' : paidSubscribers.toLocaleString(),
      detail: `${stats.usersByPlan?.pro || 0} Pro · ${stats.usersByPlan?.studio || 0} Studio`,
      icon: CreditCard,
      link: '/admin/subscriptions',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Admin Overview
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Live platform user counts and subscription tier breakdown from
            MongoDB Atlas.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={loadDashboard}
            disabled={loading}
            className="rounded-full border-red-100"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
            />
            Refresh
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => navigate('/admin/users')}
            className="rounded-full shadow-[0_10px_24px_-10px_rgba(220,38,38,0.55)]"
          >
            View All Users
          </Button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 flex items-center justify-between gap-3"
        >
          <span className="inline-flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </span>
          <Button variant="secondary" size="sm" onClick={loadDashboard}>
            Retry
          </Button>
        </div>
      )}

      {/* 4 Real KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.link}
              className="group relative rounded-[22px] bg-white border border-red-100/90 p-5 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.16)] hover:border-red-300 hover:-translate-y-0.5 transition-all duration-300 animate-hero-card"
              style={{ animationDelay: `${index * 45}ms` }}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[13px] font-semibold text-[#111827]">
                    {card.label}
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] tabular-nums">
                    {card.value}
                  </p>
                </div>
                <span className="h-9 w-9 rounded-full border border-red-100 bg-[#fff7f7] text-[#dc2626] flex items-center justify-center shrink-0 group-hover:bg-[#dc2626] group-hover:text-white group-hover:border-[#dc2626] transition-colors">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#fef2f2] text-[#dc2626]">
                  <Icon className="h-3 w-3" />
                </span>
                <span className="text-zinc-500">{card.detail}</span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Row 1: Tier Breakdown Summary + Real Plan Distribution Ring */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.68fr_1fr] gap-5">
        <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] flex flex-col justify-between space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
                Account &amp; Plan Telemetry
              </h2>
              <p className="text-[11px] text-zinc-400">
                Real-time totals aggregated from registered user records
              </p>
            </div>
            <Badge variant="brand">Live MongoDB Data</Badge>
          </div>

          <div className="space-y-4">
            {[
              {
                label: 'Free Plan Accounts',
                count: stats.usersByPlan?.free || 0,
                color: '#fca5a5',
              },
              {
                label: 'Pro Plan Accounts',
                count: stats.usersByPlan?.pro || 0,
                color: '#dc2626',
              },
              {
                label: 'Studio Plan Accounts',
                count: stats.usersByPlan?.studio || 0,
                color: '#7f1d1d',
              },
            ].map((row) => {
              const pct = stats.totalUsers
                ? Math.round((row.count / stats.totalUsers) * 100)
                : 0;
              return (
                <div key={row.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#111827]">
                      {row.label}
                    </span>
                    <span className="text-zinc-500 tabular-nums">
                      {loading ? '—' : `${row.count} accounts (${pct}%)`}
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-[#fef2f2] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(row.count > 0 ? 4 : 0, pct)}%`,
                        backgroundColor: row.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl bg-[#fffafa] border border-red-100/80 px-3.5 py-2.5 text-xs text-zinc-500 flex items-start gap-2">
            <Info className="h-4 w-4 text-[#dc2626] shrink-0 mt-0.5" />
            <span>
              Global project, widget view, and MRR telemetry endpoints are not
              yet added to the admin backend; this panel shows only verified
              database user metrics.
            </span>
          </div>
        </div>

        <AdminRingBudgetChart
          title="Plan distribution"
          linkTo="/admin/subscriptions"
          usersByPlan={stats.usersByPlan}
          totalUsers={stats.totalUsers}
        />
      </div>

      {/* Row 2: Recent Registrations + Platform Coverage */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.68fr_1fr] gap-5">
        <div
          className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] animate-hero-card"
          style={{ animationDelay: '160ms' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
              Recent Registrations
            </h2>
            <Link
              to="/admin/users"
              className="inline-flex items-center gap-1 h-8 px-3 rounded-full border border-red-100 bg-white text-[11px] font-semibold text-[#991b1b] hover:border-[#dc2626] transition-colors"
            >
              See all
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-y-1 min-w-[540px]">
              <thead>
                <tr className="bg-[#fef2f2] text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                  <th className="py-2.5 pl-4 pr-3 rounded-l-xl">User</th>
                  <th className="py-2.5 px-3">Role</th>
                  <th className="py-2.5 px-3">Plan</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 pl-3 pr-4 rounded-r-xl text-right">
                    Joined
                  </th>
                </tr>
              </thead>
              <tbody className="text-[13px]">
                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-8 text-center text-xs text-zinc-400"
                    >
                      Loading recent registrations...
                    </td>
                  </tr>
                ) : visibleRecentUsers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-8 text-center text-xs text-zinc-400"
                    >
                      No registered accounts found matching your filter.
                    </td>
                  </tr>
                ) : (
                  visibleRecentUsers.map((user) => (
                    <tr
                      key={user.id}
                      onClick={() => navigate('/admin/users')}
                      className="group cursor-pointer hover:bg-[#fffafa] transition-colors"
                    >
                      <td className="py-3 pl-4 pr-3 whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <span className="h-8 w-8 rounded-full bg-[#fef2f2] border border-red-100 text-[#dc2626] text-[11px] font-bold flex items-center justify-center shrink-0">
                            {makeInitials(user.name)}
                          </span>
                          <div>
                            <div className="font-semibold text-[#111827] leading-tight">
                              {user.name}
                            </div>
                            <div className="text-[11px] text-zinc-400">
                              {user.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap capitalize text-xs text-zinc-600">
                        {user.role}
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <Badge
                          variant={user.plan === 'free' ? 'neutral' : 'brand'}
                        >
                          {formatPlanLabel(user.plan)}
                        </Badge>
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <Badge
                          variant={user.isActive ? 'success' : 'neutral'}
                        >
                          {user.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                      <td className="py-3 pl-3 pr-4 text-right text-zinc-500 tabular-nums whitespace-nowrap">
                        {formatShortDate(user.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div
          className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] flex flex-col justify-between animate-hero-card"
          style={{ animationDelay: '200ms' }}
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <span className="h-8 w-8 rounded-full bg-[#fef2f2] border border-red-100 text-[#dc2626] flex items-center justify-center">
                <Activity className="h-4 w-4" />
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
                Admin API Modules
              </h2>
            </div>
          </div>

          <div className="space-y-3">
            {[
              {
                name: 'Overview & Plan Telemetry',
                status: 'Connected',
                endpoint: 'GET /api/admin/dashboard',
                to: '/admin',
              },
              {
                name: 'User Directory & Lookup',
                status: 'Connected',
                endpoint: 'GET /api/admin/users',
                to: '/admin/users',
              },
              {
                name: 'Admin Projects Directory',
                status: 'Unavailable',
                endpoint: 'Pending backend admin endpoint',
                to: '/admin/projects',
              },
              {
                name: 'Admin Widgets Directory',
                status: 'Unavailable',
                endpoint: 'Pending backend admin endpoint',
                to: '/admin/widgets',
              },
            ].map((item) => (
              <Link
                key={item.name}
                to={item.to}
                className="flex items-center justify-between gap-3 rounded-xl bg-[#fffafa] border border-red-100/80 px-3.5 py-2.5 hover:border-red-200 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#111827] truncate">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-zinc-400 truncate">
                    {item.endpoint}
                  </p>
                </div>
                <Badge
                  variant={item.status === 'Connected' ? 'brand' : 'neutral'}
                >
                  {item.status}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
