import { CreditCard, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { AdminRingBudgetChart } from '../../components/admin/AdminCharts';
import { Badge } from '../../components/ui';
import {
  enrichAdminSubscriptions,
  getAdminMetricsSummary,
  PLATFORM_INVOICES,
  PLATFORM_USERS,
} from '../../data/adminData';

export function AdminSubscriptionsPage() {
  const outletContext = useOutletContext() || {};
  const globalSearch = (outletContext.searchQuery || '').trim().toLowerCase();

  const summary = useMemo(() => getAdminMetricsSummary(), []);
  const subscriptions = useMemo(() => enrichAdminSubscriptions(), []);

  const [localSearch, setLocalSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const combinedSearch = (localSearch || globalSearch).trim().toLowerCase();

  const filteredSubs = useMemo(() => {
    return subscriptions.filter((sub) => {
      const matchesPlan = planFilter === 'All' || sub.plan === planFilter;
      const matchesStatus =
        statusFilter === 'All' || sub.status === statusFilter;
      const matchesSearch =
        !combinedSearch ||
        sub.customerName.toLowerCase().includes(combinedSearch) ||
        sub.customerEmail.toLowerCase().includes(combinedSearch) ||
        sub.company.toLowerCase().includes(combinedSearch);
      return matchesPlan && matchesStatus && matchesSearch;
    });
  }, [subscriptions, combinedSearch, planFilter, statusFilter]);

  const userMap = useMemo(
    () => Object.fromEntries(PLATFORM_USERS.map((u) => [u.id, u])),
    [],
  );

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Subscription KPI Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {[
          { label: 'Total Subscriptions', value: summary.totalSubscriptions },
          { label: 'Free Tier', value: summary.freeUsers },
          { label: 'Pro Tier', value: summary.proUsers },
          { label: 'Studio Tier', value: summary.studioUsers },
          {
            label: 'Active / Cancelled',
            value: `${summary.activeSubscriptionsCount} / ${summary.cancelledSubscriptionsCount}`,
          },
          {
            label: 'Demo MRR',
            value: `₹${summary.mrrInr.toLocaleString('en-IN')}`,
          },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-[20px] bg-white border border-red-100/90 p-4 shadow-2xs"
          >
            <p className="text-[11px] font-medium text-zinc-400 truncate">
              {card.label}
            </p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] tabular-nums">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Distribution Chart + Plan Tier Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1.65fr] gap-5">
        <AdminRingBudgetChart
          title="Subscription distribution"
          linkTo="/admin/reports"
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {summary.planDistribution.map((tier, idx) => (
            <div
              key={tier.id}
              style={{ animationDelay: `${40 + idx * 50}ms` }}
              className="rounded-[22px] bg-white border border-red-100/90 p-5 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] flex flex-col justify-between gap-3 animate-hero-card"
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
                <div className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-[#111827]">
                  {tier.subscribers}
                </div>
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  {tier.description}
                </p>
              </div>
              <div className="h-2 w-full rounded-full bg-red-50 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${tier.percent}%`,
                    backgroundColor: tier.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Customer Subscriptions Table */}
      <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
            Customer subscriptions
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
                placeholder="Filter customer..."
                aria-label="Filter customer subscriptions"
                className="w-full h-9 pl-8 pr-3 rounded-full bg-[#fff7f7] border border-red-100 text-xs focus:outline-none focus:border-red-300"
              />
            </div>

            <select
              value={planFilter}
              onChange={(e) => setPlanFilter(e.target.value)}
              aria-label="Filter subscriptions by plan"
              className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer"
            >
              <option value="All">All Plans</option>
              <option value="Free">Free</option>
              <option value="Pro">Pro</option>
              <option value="Studio">Studio</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter subscriptions by status"
              className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-1 min-w-[760px]">
            <thead>
              <tr className="bg-[#fef2f2] text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                <th className="py-2.5 pl-4 pr-3 rounded-l-xl">Customer</th>
                <th className="py-2.5 px-3">Plan</th>
                <th className="py-2.5 px-3">Rate</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Start Date</th>
                <th className="py-2.5 pl-3 pr-4 rounded-r-xl text-right">
                  Renewal Date
                </th>
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {filteredSubs.map((sub) => (
                <tr
                  key={sub.id}
                  className="hover:bg-[#fffafa] transition-colors"
                >
                  <td className="py-3.5 pl-4 pr-3 whitespace-nowrap">
                    <div className="font-semibold text-[#111827]">
                      {sub.customerName}
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      {sub.customerEmail}
                    </div>
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <Badge variant={sub.plan === 'Free' ? 'neutral' : 'brand'}>
                      {sub.plan}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-3 font-semibold text-[#111827] tabular-nums whitespace-nowrap">
                    {sub.amountLabel}
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <Badge
                      variant={sub.status === 'Active' ? 'success' : 'neutral'}
                    >
                      {sub.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-3 text-zinc-500 tabular-nums whitespace-nowrap">
                    {sub.startDate}
                  </td>
                  <td className="py-3.5 pl-3 pr-4 text-right text-zinc-500 tabular-nums whitespace-nowrap">
                    {sub.renewalDate}
                  </td>
                </tr>
              ))}
              {filteredSubs.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-sm text-zinc-400"
                  >
                    No subscriptions match the active search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Billing History */}
      <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-full bg-[#fef2f2] border border-red-100 text-[#dc2626] flex items-center justify-center">
              <CreditCard className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
                Billing history (Sample Ledger)
              </h2>
              <p className="text-xs text-zinc-400">
                No payment gateway connected — demonstration invoice records
              </p>
            </div>
          </div>
          <Badge variant="neutral">Demonstration Only</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-1 min-w-[620px]">
            <thead>
              <tr className="bg-[#fef2f2] text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                <th className="py-2.5 pl-4 pr-3 rounded-l-xl">Invoice ID</th>
                <th className="py-2.5 px-3">Customer</th>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Plan</th>
                <th className="py-2.5 px-3">Amount</th>
                <th className="py-2.5 pl-3 pr-4 rounded-r-xl text-right">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {PLATFORM_INVOICES.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#fffafa]">
                  <td className="py-3 pl-4 pr-3 font-semibold text-[#111827] tabular-nums">
                    {inv.id}
                  </td>
                  <td className="py-3 px-3 text-zinc-600">
                    {userMap[inv.userId]?.name || 'Customer'}
                  </td>
                  <td className="py-3 px-3 text-zinc-500">{inv.date}</td>
                  <td className="py-3 px-3 text-zinc-600">{inv.plan}</td>
                  <td className="py-3 px-3 font-semibold text-[#111827] tabular-nums">
                    {inv.amount}
                  </td>
                  <td className="py-3 pl-3 pr-4 text-right">
                    <Badge variant="brand">{inv.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
