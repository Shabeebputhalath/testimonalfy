import { AlertCircle, CreditCard, Info, RefreshCw, Search } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { adminService } from '../../services/adminService';
import { formatShortDate } from '../../utils/workspaceHelpers';

const TIER_DEFINITIONS = [
  {
    id: 'free',
    name: 'Free',
    price: '₹0 / month',
    description:
      'Starter workspace with 1 project, 1 widget, and core card layouts.',
    color: '#fca5a5',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '₹999 / month',
    description:
      'Full design library, custom brand colors, and up to 5 active projects.',
    color: '#dc2626',
  },
  {
    id: 'studio',
    name: 'Studio',
    price: '₹2,499 / month',
    description:
      'Agencies & SaaS teams with unlimited projects and multi-domain embeds.',
    color: '#7f1d1d',
  },
];

function formatPlanLabel(plan) {
  if (!plan) return 'Free';
  return plan.charAt(0).toUpperCase() + plan.slice(1);
}

export function AdminSubscriptionsPage() {
  const [localSearch, setLocalSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    totalUsers: 0,
    usersByPlan: { free: 0, pro: 0, studio: 0 },
  });
  const [users, setUsers] = useState([]);

  const loadSubscriptionData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [dashboardRes, usersRes] = await Promise.all([
        adminService.getDashboard(),
        adminService.listUsers({
          page: 1,
          limit: 20,
          ...(localSearch.trim() ? { search: localSearch.trim() } : {}),
          ...(planFilter !== 'All' ? { plan: planFilter } : {}),
          ...(statusFilter !== 'All'
            ? { isActive: statusFilter === 'Active' ? 'true' : 'false' }
            : {}),
        }),
      ]);
      if (dashboardRes.stats) {
        setStats(dashboardRes.stats);
      }
      setUsers(Array.isArray(usersRes.users) ? usersRes.users : []);
    } catch (err) {
      setError(err.message || 'Unable to load subscription distribution.');
    } finally {
      setLoading(false);
    }
  }, [localSearch, planFilter, statusFilter]);

  useEffect(() => {
    loadSubscriptionData();
  }, [loadSubscriptionData]);

  const totalAccounts = Math.max(stats.totalUsers || 0, 1);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Subscription Management
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Live Free, Pro, and Studio plan distribution across registered
            Testimonalfy accounts.
          </p>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={loadSubscriptionData}
          disabled={loading}
          className="rounded-full border-red-100 self-start sm:self-auto"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh Plans
        </Button>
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
          <Button variant="secondary" size="sm" onClick={loadSubscriptionData}>
            Retry
          </Button>
        </div>
      )}

      {/* Plan Tiers Overview (Real MongoDB counts) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TIER_DEFINITIONS.map((tier) => {
          const subscribers = stats.usersByPlan?.[tier.id] || 0;
          const percent = stats.totalUsers
            ? Math.round((subscribers / totalAccounts) * 100)
            : 0;
          return (
            <div
              key={tier.id}
              className="rounded-[22px] bg-white border border-red-100/90 p-5 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                    {tier.name}
                  </span>
                  <Badge variant={tier.id === 'free' ? 'neutral' : 'brand'}>
                    {tier.price}
                  </Badge>
                </div>
                <div className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-[#111827] tabular-nums">
                  {loading ? '—' : subscribers}
                </div>
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  {tier.description}
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-zinc-400">
                  <span>Share of registered accounts</span>
                  <span>{percent}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-red-50 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${percent}%`,
                      backgroundColor: tier.color,
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Accounts by Plan Table */}
      <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
            Registered Accounts by Plan
          </h2>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative w-full sm:w-56">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400"
              />
              <input
                type="search"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Filter user..."
                aria-label="Filter accounts by name or email"
                className="w-full h-9 pl-8 pr-3 rounded-full bg-[#fff7f7] border border-red-100 text-xs focus:outline-none focus:border-red-300"
              />
            </div>

            <select
              value={planFilter}
              onChange={(e) => setPlanFilter(e.target.value)}
              aria-label="Filter accounts by plan"
              className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer"
            >
              <option value="All">All Plans</option>
              <option value="free">Free</option>
              <option value="pro">Pro</option>
              <option value="studio">Studio</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter accounts by status"
              className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-1 min-w-[680px]">
            <thead>
              <tr className="bg-[#fef2f2] text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                <th className="py-2.5 pl-4 pr-3 rounded-l-xl">Account</th>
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
                    className="py-10 text-center text-sm text-zinc-400"
                  >
                    Loading plan records...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="py-10 text-center text-sm text-zinc-400"
                  >
                    No accounts match the selected filters.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-[#fffafa] transition-colors"
                  >
                    <td className="py-3.5 pl-4 pr-3 whitespace-nowrap">
                      <div className="font-semibold text-[#111827]">
                        {user.name}
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        {user.email}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 capitalize text-zinc-600 whitespace-nowrap">
                      {user.role}
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <Badge
                        variant={user.plan === 'free' ? 'neutral' : 'brand'}
                      >
                        {formatPlanLabel(user.plan)}
                      </Badge>
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <Badge variant={user.isActive ? 'success' : 'neutral'}>
                        {user.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                    <td className="py-3.5 pl-3 pr-4 text-right text-zinc-500 tabular-nums whitespace-nowrap">
                      {formatShortDate(user.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Billing Ledger Unavailable State */}
      <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-full bg-[#fef2f2] border border-red-100 text-[#dc2626] flex items-center justify-center">
              <CreditCard className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
                Billing Ledger &amp; Payment Gateway
              </h2>
              <p className="text-xs text-zinc-500">
                Online checkout, invoice generation, and webhook settlement are
                planned for Backend Step 12.
              </p>
            </div>
          </div>
          <Badge variant="neutral">Not Connected Yet</Badge>
        </div>

        <div className="mt-4 rounded-xl bg-[#fffafa] border border-red-100/80 px-4 py-3 text-xs text-zinc-500 flex items-center gap-2">
          <Info className="h-4 w-4 text-[#dc2626] shrink-0" />
          No live payment transactions exist yet. Account plan badges above
          reflect real values stored in MongoDB.
        </div>
      </div>
    </div>
  );
}
