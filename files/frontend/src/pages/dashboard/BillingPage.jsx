import { Check, CreditCard, Download, Info, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Badge, Button } from '../../components/ui';
import { DashboardPageHeader } from '../../components/navigation/DashboardPageHeader';
import {
  getCustomerWorkspaceData,
  PLAN_CATALOG,
} from '../../data/dashboardData';

const COMPARISON_ROWS = [
  {
    feature: 'Website Projects',
    free: 'Up to 2',
    pro: 'Up to 10',
    studio: 'Up to 50',
  },
  {
    feature: 'Published Widgets',
    free: 'Up to 2',
    pro: 'Up to 15',
    studio: 'Up to 100',
  },
  {
    feature: 'Stored Testimonials',
    free: '25 reviews',
    pro: '500 reviews',
    studio: '5,000 reviews',
  },
  {
    feature: 'Widget Design Access',
    free: 'Standard Free',
    pro: 'All Free + Pro',
    studio: 'All Free + Pro',
  },
  {
    feature: 'Remove Testimonalfy Branding',
    free: '—',
    pro: 'Included',
    studio: 'Included',
  },
  {
    feature: 'Multi-Client Agency Support',
    free: '—',
    pro: '—',
    studio: 'Included',
  },
];

export function BillingPage() {
  const workspace = useMemo(() => getCustomerWorkspaceData(), []);
  const [selectedPlanId, setSelectedPlanId] = useState(
    workspace.planMeta.id || 'pro',
  );
  const [downloadedId, setDownloadedId] = useState(null);

  const activePlan =
    PLAN_CATALOG.find((p) => p.id === selectedPlanId) || PLAN_CATALOG[1];

  const projectsUsed = workspace.projects.length;
  const widgetsUsed = workspace.widgets.length;
  const testimonialsUsed = workspace.testimonials.length;

  function handleDownloadDemo(invoiceId) {
    setDownloadedId(invoiceId);
    setTimeout(() => setDownloadedId(null), 1800);
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <DashboardPageHeader
        titlePrimary="Billing &"
        titleSecondary="Plan"
        subtitle="Inspect current plan usage, compare subscription tiers, and review sample billing invoices."
        actions={
          <span className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white border border-red-100/80 text-xs font-semibold text-[#991b1b] shadow-2xs">
            <CreditCard className="h-3.5 w-3.5 text-[#dc2626]" />
            <span>Demonstration Pricing &middot; No Payments Active</span>
          </span>
        }
      />

      {/* Active Subscription Banner */}
      <div className="rounded-[24px] bg-gradient-to-br from-[#ef4444] via-[#dc2626] to-[#991b1b] text-white p-6 shadow-[0_18px_40px_-16px_rgba(185,28,28,0.48)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-11 w-11 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <CreditCard className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-red-100/80 font-semibold">
              Current Plan · {workspace.subscription?.status || 'Active'}
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mt-0.5">
              {activePlan.name} Plan ({activePlan.priceLabel}
              {activePlan.period})
            </h2>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-3.5 py-1.5 text-xs font-medium">
          <ShieldCheck className="h-4 w-4 text-red-100" />
          <span>
            Next renewal: {workspace.subscription?.renewalDate || 'Jan 08, 2027'}
          </span>
        </div>
      </div>

      {/* Plan Usage Limits */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            label: 'Website Projects',
            used: projectsUsed,
            limit: activePlan.limits.projects,
          },
          {
            label: 'Active Widgets',
            used: widgetsUsed,
            limit: activePlan.limits.widgets,
          },
          {
            label: 'Stored Testimonials',
            used: testimonialsUsed,
            limit: activePlan.limits.testimonials,
          },
        ].map((usage) => {
          const pct = Math.min(
            100,
            Math.max(4, Math.round((usage.used / usage.limit) * 100)),
          );
          return (
            <div
              key={usage.label}
              className="rounded-2xl bg-white border border-red-100/80 p-4 space-y-2.5 shadow-xs"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-zinc-500">{usage.label}</span>
                <span className="font-bold text-[#111827] tabular-nums">
                  {usage.used} / {usage.limit}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-red-50 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#dc2626] transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {PLAN_CATALOG.map((plan, idx) => {
          const isCurrent = selectedPlanId === plan.id;
          return (
            <div
              key={plan.id}
              style={{ animationDelay: `${40 + idx * 55}ms` }}
              className={`rounded-2xl bg-white border p-5 sm:p-6 flex flex-col justify-between gap-5 transition-all duration-300 animate-hero-card ${
                isCurrent
                  ? 'border-[#dc2626] shadow-[0_14px_34px_-14px_rgba(220,38,38,0.25)]'
                  : 'border-red-100/80 shadow-[0_8px_24px_-16px_rgba(220,38,38,0.14)] hover:-translate-y-1'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                    {plan.name}
                  </span>
                  {isCurrent && <Badge variant="brand">Current</Badge>}
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-[#111827]">
                    {plan.priceLabel}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {plan.period} (demo)
                  </span>
                </div>

                <p className="text-xs text-zinc-500 leading-relaxed">
                  {plan.description}
                </p>

                <ul className="space-y-2 pt-2 border-t border-red-50">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-xs text-zinc-600"
                    >
                      <Check className="h-3.5 w-3.5 text-[#dc2626] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant={isCurrent ? 'secondary' : 'primary'}
                size="sm"
                className="w-full rounded-xl"
                onClick={() => setSelectedPlanId(plan.id)}
              >
                {isCurrent ? 'Selected Demo Plan' : `Preview ${plan.name}`}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Plan Comparison Matrix */}
      <div className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
            Plan Comparison
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
            <Info className="h-3.5 w-3.5 text-[#dc2626]" />
            Configurable demonstration pricing tiers
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b border-red-50 text-xs font-semibold text-zinc-400">
                <th className="py-3 pr-4">Capability</th>
                <th className="py-3 px-4">Free</th>
                <th className="py-3 px-4 text-[#991b1b]">Pro</th>
                <th className="py-3 pl-4">Studio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-red-50/70 text-[13px]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-[#fffafa]">
                  <td className="py-3 pr-4 font-medium text-[#111827]">
                    {row.feature}
                  </td>
                  <td className="py-3 px-4 text-zinc-500">{row.free}</td>
                  <td className="py-3 px-4 font-semibold text-[#991b1b]">
                    {row.pro}
                  </td>
                  <td className="py-3 pl-4 text-zinc-700">{row.studio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Billing History */}
      <div className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)]">
        <div className="flex items-center justify-between pb-4">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
            Billing History
          </h2>
          <Badge variant="neutral">Visual Only</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[580px]">
            <thead>
              <tr className="border-b border-red-50 text-xs font-medium text-zinc-400">
                <th className="py-3 pr-4">Invoice Number</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Plan</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 pl-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-red-50/70 text-[13px]">
              {workspace.invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#fffafa]">
                  <td className="py-3.5 pr-4 font-semibold text-[#111827] tabular-nums">
                    {inv.id}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-500">{inv.date}</td>
                  <td className="py-3.5 px-4 text-zinc-600">{inv.plan}</td>
                  <td className="py-3.5 px-4 font-semibold text-[#111827] tabular-nums">
                    {inv.amount}
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant="brand">{inv.status}</Badge>
                  </td>
                  <td className="py-3.5 pl-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleDownloadDemo(inv.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#991b1b] hover:text-[#dc2626] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {downloadedId === inv.id ? 'Preview Ready' : 'Download'}
                    </button>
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
