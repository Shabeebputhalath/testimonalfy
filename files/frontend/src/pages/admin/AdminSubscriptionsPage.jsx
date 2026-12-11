import { CreditCard, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Badge } from '../../components/ui';
import {
  ADMIN_PLAN_TIERS,
  ADMIN_SUBSCRIPTIONS,
} from '../../data/adminData';
import { INVOICE_HISTORY } from '../../data/dashboardData';

export function AdminSubscriptionsPage() {
  const outletContext = useOutletContext() || {};
  const globalSearch = (outletContext.searchQuery || '').trim().toLowerCase();
  const [localSearch, setLocalSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const combinedSearch = (localSearch || globalSearch).trim().toLowerCase();

  const filteredSubs = useMemo(() => {
    return ADMIN_SUBSCRIPTIONS.filter((sub) => {
      const matchesPlan = planFilter === 'All' || sub.plan === planFilter;
      const matchesStatus =
        statusFilter === 'All' || sub.status === statusFilter;
      const matchesSearch =
        !combinedSearch ||
        sub.customer.toLowerCase().includes(combinedSearch) ||
        sub.email.toLowerCase().includes(combinedSearch);
      return matchesPlan && matchesStatus && matchesSearch;
    });
  }, [combinedSearch, planFilter, statusFilter]);

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Free, Pro & Studio Plan Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {ADMIN_PLAN_TIERS.map((tier, idx) => (
          <div
            key={tier.id}
            style={{ animationDelay: `${40 + idx * 60}ms` }}
            className="rounded-[22px] bg-white border border-red-100/90 p-5 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] space-y-3 animate-hero-card hover:-translate-y-0.5 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: tier.color }}
                />
                <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  {tier.name} Plan
                </h2>
              </div>
              <Badge variant={tier.id === 'free' ? 'neutral' : 'brand'}>
                {tier.price}
              </Badge>
            </div>

            <div className="flex items-baseline justify-between pt-1">
              <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827] tabular-nums">
                {tier.subscribers.toLocaleString()}
              </span>
              <span className="text-xs font-semibold text-[#991b1b]">
                {tier.percent}% of users
              </span>
            </div>

            <div className="h-2.5 w-full rounded-full bg-red-50 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${tier.percent}%`,
                  backgroundColor: tier.color,
                }}
              />
            </div>

            <p className="text-xs text-zinc-500 leading-relaxed">
              {tier.description}
            </p>
          </div>
        ))}
      </div>

      {/* Customer Subscriptions Table + Filters */}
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
              <option value="Trialing">Trialing</option>
              <option value="Past Due">Past Due</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-1 min-w-[680px]">
            <thead>
              <tr className="bg-[#fef2f2] text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                <th className="py-2.5 pl-4 pr-3 rounded-l-xl">Customer</th>
                <th className="py-2.5 px-3">Plan</th>
                <th className="py-2.5 px-3">Rate</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 pl-3 pr-4 rounded-r-xl text-right">
                  Next Renewal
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
                      {sub.customer}
                    </div>
                    <div className="text-[11px] text-zinc-400">{sub.email}</div>
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <Badge variant={sub.plan === 'Free' ? 'neutral' : 'brand'}>
                      {sub.plan}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-3 font-semibold text-[#111827] tabular-nums whitespace-nowrap">
                    {sub.amount}
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <Badge
                      variant={sub.status === 'Active' ? 'success' : 'neutral'}
                    >
                      {sub.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 pl-3 pr-4 text-right text-zinc-500 tabular-nums whitespace-nowrap">
                    {sub.renewalDate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Billing History Placeholder */}
      <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-full bg-[#fef2f2] border border-red-100 text-[#dc2626] flex items-center justify-center">
              <CreditCard className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
                Platform billing history (Placeholder)
              </h2>
              <p className="text-xs text-zinc-400">
                Sample transaction preview — no payment gateway connected
              </p>
            </div>
          </div>
          <Badge variant="neutral">Preview Only</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-1 min-w-[540px]">
            <thead>
              <tr className="bg-[#fef2f2] text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                <th className="py-2.5 pl-4 pr-3 rounded-l-xl">Invoice ID</th>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Tier</th>
                <th className="py-2.5 px-3">Amount</th>
                <th className="py-2.5 pl-3 pr-4 rounded-r-xl text-right">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {INVOICE_HISTORY.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#fffafa]">
                  <td className="py-3 pl-4 pr-3 font-semibold text-[#111827] tabular-nums">
                    {inv.id}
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
