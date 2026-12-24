import {
  Activity,
  ArrowUpRight,
  Blocks,
  Calendar,
  ChevronDown,
  ChevronRight,
  CreditCard,
  FolderKanban,
  LayoutGrid,
  Plus,
  Users,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import {
  AdminPairedBarChart,
  AdminRingBudgetChart,
  AdminWidgetUsageChart,
} from '../../components/admin/AdminCharts';
import { Badge } from '../../components/ui';
import {
  enrichAdminUsers,
  getAdminMetricsSummary,
  PLATFORM_ACTIVITY_LOGS,
} from '../../data/adminData';

export function AdminOverviewPage() {
  const outletContext = useOutletContext() || {};
  const searchQuery = (outletContext.searchQuery || '').trim().toLowerCase();
  const [chartRange, setChartRange] = useState('12m');
  const [planFilter, setPlanFilter] = useState('All plans');
  const navigate = useNavigate();

  const summary = useMemo(() => getAdminMetricsSummary(), []);
  const allUsers = useMemo(() => enrichAdminUsers(), []);

  const kpis = [
    {
      label: 'Total Registered Users',
      value: summary.totalUsers,
      badge: `${summary.activeUsers} active`,
      note: 'Verified tenant accounts',
      to: '/admin/users',
    },
    {
      label: 'Total Projects',
      value: summary.totalProjects,
      badge: `${summary.activeProjects} active`,
      note: 'Connected domains & sites',
      to: '/admin/projects',
    },
    {
      label: 'Total Widgets',
      value: summary.totalWidgets,
      badge: `${summary.publishedWidgets} published`,
      note: `${summary.totalWidgetViews.toLocaleString()} total views`,
      to: '/admin/widgets',
    },
    {
      label: 'Demo MRR & Paid Plans',
      value: `₹${summary.mrrInr.toLocaleString('en-IN')}`,
      badge: `${summary.activeSubscriptionsCount} active subs`,
      note: `${summary.activeProSubscriptions} Pro · ${summary.activeStudioSubscriptions} Studio`,
      to: '/admin/subscriptions',
    },
  ];

  const recentRegistrations = useMemo(() => {
    return allUsers
      .filter((u) => {
        const matchesPlan =
          planFilter === 'All plans' || u.plan === planFilter;
        const matchesSearch =
          !searchQuery ||
          u.name.toLowerCase().includes(searchQuery) ||
          u.email.toLowerCase().includes(searchQuery) ||
          u.company.toLowerCase().includes(searchQuery);
        return matchesPlan && matchesSearch;
      })
      .slice(0, 5);
  }, [allUsers, planFilter, searchQuery]);

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Toolbar & Quick Management Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-9 w-9 rounded-full border border-red-100 bg-white text-zinc-600 flex items-center justify-center">
            <Calendar className="h-4 w-4 text-[#dc2626]" />
          </span>
          <button
            type="button"
            onClick={() =>
              setChartRange((prev) =>
                prev === '12m' ? '30d' : prev === '30d' ? '90d' : '12m',
              )
            }
            className="h-9 px-4 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] hover:border-red-200 hover:text-[#dc2626] transition-colors cursor-pointer"
          >
            {chartRange === '30d'
              ? 'Last 30 days'
              : chartRange === '90d'
                ? 'Last 90 days'
                : 'Last 12 months'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/admin/projects"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] hover:border-red-200 hover:text-[#dc2626]"
          >
            <FolderKanban className="h-3.5 w-3.5 text-[#dc2626]" />
            <span>Projects</span>
          </Link>
          <Link
            to="/admin/widgets"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] hover:border-red-200 hover:text-[#dc2626]"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-[#dc2626]" />
            <span>Widgets</span>
          </Link>
          <Link
            to="/admin/subscriptions"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] hover:border-red-200 hover:text-[#dc2626]"
          >
            <CreditCard className="h-3.5 w-3.5 text-[#dc2626]" />
            <span>Subscriptions</span>
          </Link>
          <button
            type="button"
            onClick={() => navigate('/admin/users')}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-gradient-to-b from-[#ef4444] to-[#dc2626] text-white text-xs font-semibold shadow-[0_10px_22px_-6px_rgba(220,38,38,0.45)] hover:brightness-105 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Manage users</span>
          </button>
        </div>
      </div>

      {/* Row 1: 4 Coherent Admin KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <div
            key={kpi.label}
            style={{ animationDelay: `${40 + idx * 50}ms` }}
            className="rounded-[22px] bg-white border border-red-100/90 p-5 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] hover:-translate-y-1 hover:border-red-200 transition-all duration-300 animate-hero-card"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-[#111827] truncate">
                {kpi.label}
              </span>
              <Link
                to={kpi.to}
                aria-label={`Open ${kpi.label}`}
                className="h-8 w-8 rounded-full border border-red-100 bg-white text-zinc-600 flex items-center justify-center hover:border-[#dc2626] hover:text-[#dc2626] transition-colors shrink-0"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-3 font-[family-name:var(--font-display)] text-[26px] sm:text-[28px] font-extrabold tracking-tight text-[#111827] tabular-nums leading-none">
              {kpi.value}
            </div>

            <div className="mt-3.5 flex items-center gap-2 text-[11px]">
              <span className="inline-flex items-center rounded-full bg-red-50 border border-red-100 px-2 py-0.5 font-semibold text-[#dc2626]">
                {kpi.badge}
              </span>
              <span className="text-zinc-400 truncate">{kpi.note}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Row 2: User Growth Chart (Left) + Subscription Mix Ring Chart (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.68fr_1fr] gap-5">
        <AdminPairedBarChart
          range={chartRange}
          onRangeChange={setChartRange}
          title="User & widget growth"
        />
        <AdminRingBudgetChart
          title="Subscription distribution"
          linkTo="/admin/subscriptions"
        />
      </div>

      {/* Row 3: Recent Registrations + Widget Usage + Recent Platform Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5">
        <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)]">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div className="flex items-center gap-2">
              <span className="h-8 w-8 rounded-full bg-[#fef2f2] border border-red-100 text-[#dc2626] flex items-center justify-center">
                <Users className="h-4 w-4" />
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
                Recent registrations
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setPlanFilter((prev) =>
                    prev === 'All plans'
                      ? 'Pro'
                      : prev === 'Pro'
                        ? 'Studio'
                        : 'All plans',
                  )
                }
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-red-100 bg-white text-[11px] font-semibold text-zinc-700 hover:border-red-200 hover:text-[#dc2626] cursor-pointer"
              >
                <span>{planFilter}</span>
                <ChevronDown className="h-3 w-3" />
              </button>

              <Link
                to="/admin/users"
                className="inline-flex items-center gap-1 h-8 px-3 rounded-full border border-red-100 bg-white text-[11px] font-semibold text-zinc-700 hover:border-red-200 hover:text-[#dc2626]"
              >
                <span>See all</span>
                <ChevronRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-y-1 min-w-[540px]">
              <thead>
                <tr className="bg-[#fef2f2] text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                  <th className="py-2.5 pl-4 pr-3 rounded-l-xl">Account</th>
                  <th className="py-2.5 px-3">Projects</th>
                  <th className="py-2.5 px-3">Plan</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 pl-3 pr-4 rounded-r-xl text-right">
                    Registered
                  </th>
                </tr>
              </thead>
              <tbody className="text-[13px]">
                {recentRegistrations.map((user) => (
                  <tr key={user.id} className="hover:bg-[#fffafa]">
                    <td className="py-3 pl-4 pr-3 whitespace-nowrap">
                      <div className="font-semibold text-[#111827]">
                        {user.name}
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        {user.company}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-zinc-600 tabular-nums">
                      {user.projectsCount}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <Badge
                        variant={user.plan === 'Free' ? 'neutral' : 'brand'}
                      >
                        {user.plan}
                      </Badge>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <Badge
                        variant={
                          user.status === 'Active' ? 'success' : 'neutral'
                        }
                      >
                        {user.status}
                      </Badge>
                    </td>
                    <td className="py-3 pl-3 pr-4 text-right text-zinc-500 tabular-nums whitespace-nowrap">
                      {user.registeredAt}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-5">
          <AdminWidgetUsageChart />

          {/* Recent Platform Activity */}
          <div className="rounded-[22px] bg-white border border-red-100/90 p-5 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                Recent platform activity
              </h2>
              <Activity className="h-4 w-4 text-[#dc2626]" />
            </div>

            <div className="space-y-2.5">
              {PLATFORM_ACTIVITY_LOGS.slice(0, 4).map((act) => (
                <div
                  key={act.id}
                  className="rounded-xl bg-[#fffafa] border border-red-100/70 px-3.5 py-2.5 flex items-start justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#111827]">
                      {act.title}
                    </p>
                    <p className="text-[11px] text-zinc-500 truncate">
                      {act.detail}
                    </p>
                  </div>
                  <span className="text-[10px] text-zinc-400 shrink-0">
                    {act.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
