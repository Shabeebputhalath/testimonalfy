import {
  ArrowUpRight,
  Calendar,
  ChevronDown,
  ChevronRight,
  LayoutGrid,
  Plus,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import {
  AdminGoalProgressCard,
  AdminPairedBarChart,
  AdminRingBudgetChart,
} from '../../components/admin/AdminCharts';
import { Badge } from '../../components/ui';
import { ADMIN_KPIS, ADMIN_USERS } from '../../data/adminData';

const KPI_DESTINATIONS = {
  users: '/admin/users',
  projects: '/admin/projects',
  widgets: '/admin/widgets',
  pro: '/admin/subscriptions',
};

export function AdminOverviewPage() {
  const outletContext = useOutletContext() || {};
  const searchQuery = (outletContext.searchQuery || '').trim().toLowerCase();
  const [period, setPeriod] = useState('This month');
  const [planFilter, setPlanFilter] = useState('All plans');
  const [chartRange, setChartRange] = useState('This Year');
  const navigate = useNavigate();

  const recentRegistrations = useMemo(() => {
    return ADMIN_USERS.filter((u) => {
      const matchesPlan =
        planFilter === 'All plans' || u.plan === planFilter;
      const matchesSearch =
        !searchQuery ||
        u.name.toLowerCase().includes(searchQuery) ||
        u.email.toLowerCase().includes(searchQuery) ||
        u.company.toLowerCase().includes(searchQuery);
      return matchesPlan && matchesSearch;
    }).slice(0, 4);
  }, [planFilter, searchQuery]);

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Action Toolbar Row Matching Reference Image */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-9 w-9 rounded-full border border-red-100 bg-white text-zinc-600 flex items-center justify-center">
            <Calendar className="h-4 w-4 text-[#dc2626]" />
          </span>
          <button
            type="button"
            onClick={() =>
              setPeriod((p) =>
                p === 'This month' ? 'Last 90 days' : 'This month',
              )
            }
            className="h-9 px-4 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] hover:border-red-200 hover:text-[#dc2626] transition-colors cursor-pointer"
          >
            {period}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/admin/widgets"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] hover:border-red-200 hover:text-[#dc2626] transition-all"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-[#dc2626]" />
            <span>Manage widgets</span>
          </Link>
          <button
            type="button"
            onClick={() => navigate('/admin/users')}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-gradient-to-b from-[#ef4444] to-[#dc2626] text-white text-xs font-semibold shadow-[0_10px_22px_-6px_rgba(220,38,38,0.45)] hover:brightness-105 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Inspect accounts</span>
          </button>
        </div>
      </div>

      {/* Row 1: 4 Minimal Rounded KPI Cards Matching Reference Card Anatomy */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {ADMIN_KPIS.map((kpi, idx) => {
          const deltaMatch = kpi.delta.match(/(\+[\d.]+%)/);
          const percentBadge = deltaMatch ? deltaMatch[1] : '+12%';
          return (
            <div
              key={kpi.id}
              style={{ animationDelay: `${40 + idx * 55}ms` }}
              className="rounded-[22px] bg-white border border-red-100/90 p-5 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_18px_36px_-18px_rgba(220,38,38,0.22)] transition-all duration-300 animate-hero-card"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-semibold text-[#111827] truncate">
                  {kpi.label}
                </span>
                <Link
                  to={KPI_DESTINATIONS[kpi.id] || '/admin'}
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
                  &uarr; {percentBadge}
                </span>
                <span className="text-zinc-400">vs last month</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2: Paired Pill Bar Chart (64%) + Segmented Donut Ring (36%) */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.68fr_1fr] gap-5">
        <AdminPairedBarChart
          range={chartRange}
          onRangeChange={setChartRange}
          title="Platform growth"
        />
        <AdminRingBudgetChart
          title="Subscription mix"
          linkTo="/admin/subscriptions"
        />
      </div>

      {/* Row 3: Recent Registrations Table (64%) + Platform Targets Progress Card (36%) */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.68fr_1fr] gap-5">
        <div
          className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] animate-hero-card"
          style={{ animationDelay: '120ms' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
              Recent registrations
            </h2>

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
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-red-100 bg-white text-[11px] font-semibold text-zinc-700 hover:border-red-200 hover:text-[#dc2626] transition-colors cursor-pointer"
              >
                <span>{planFilter}</span>
                <ChevronDown className="h-3 w-3" />
              </button>

              <Link
                to="/admin/users"
                className="inline-flex items-center gap-1 h-8 px-3 rounded-full border border-red-100 bg-white text-[11px] font-semibold text-zinc-700 hover:border-red-200 hover:text-[#dc2626] transition-colors"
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
                  <th className="py-2.5 pl-4 pr-3 rounded-l-xl">Registered</th>
                  <th className="py-2.5 px-3">Account</th>
                  <th className="py-2.5 px-3">Workspace</th>
                  <th className="py-2.5 px-3">Plan</th>
                  <th className="py-2.5 pl-3 pr-4 rounded-r-xl text-right">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="text-[13px]">
                {recentRegistrations.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-[#fffafa] transition-colors"
                  >
                    <td className="py-3 pl-4 pr-3 text-zinc-500 tabular-nums whitespace-nowrap">
                      {user.registeredAt}
                    </td>
                    <td className="py-3 px-3 font-semibold text-[#111827] whitespace-nowrap">
                      {user.name}
                    </td>
                    <td className="py-3 px-3 text-zinc-600 whitespace-nowrap">
                      {user.company}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <Badge
                        variant={user.plan === 'Free' ? 'neutral' : 'brand'}
                      >
                        {user.plan}
                      </Badge>
                    </td>
                    <td className="py-3 pl-3 pr-4 text-right whitespace-nowrap">
                      <Badge
                        variant={
                          user.status === 'Active' ? 'success' : 'neutral'
                        }
                      >
                        {user.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <AdminGoalProgressCard />
      </div>
    </div>
  );
}
