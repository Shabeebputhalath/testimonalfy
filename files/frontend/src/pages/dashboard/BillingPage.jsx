import { Check, CreditCard, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Badge, Button } from '../../components/ui';
import { INVOICE_HISTORY } from '../../data/dashboardData';
import { PRICING_PLANS } from '../../data/marketingData';

export function BillingPage() {
  const [selectedPlan, setSelectedPlan] = useState('pro');

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-[26px] font-bold tracking-tight text-[#111827]">
            Billing
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
            Manage your Testimonalfy workspace subscription and payment history.
          </p>
        </div>
        <Badge variant="brand">Monthly INR Billing</Badge>
      </div>

      {/* Active Subscription Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#991b1b] via-[#b91c1c] to-[#dc2626] text-white p-5 sm:p-6 shadow-[0_16px_38px_-16px_rgba(185,28,28,0.45)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-11 w-11 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <CreditCard className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-red-100/80 font-semibold">
              Current Plan
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mt-0.5">
              {selectedPlan === 'pro'
                ? 'Pro Plan · ₹499/month'
                : selectedPlan === 'studio'
                  ? 'Studio Plan · ₹1,499/month'
                  : 'Free Plan · ₹0/month'}
            </h2>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-3.5 py-1.5 text-xs font-medium">
          <ShieldCheck className="h-4 w-4 text-red-100" />
          <span>Next renewal: Jan 01, 2027</span>
        </div>
      </div>

      {/* 3 Plan Cards Matching Our Red & White Pricing Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {PRICING_PLANS.map((plan, idx) => {
          const isCurrent = selectedPlan === plan.id;
          return (
            <div
              key={plan.id}
              style={{ animationDelay: `${50 + idx * 60}ms` }}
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
                    {plan.price}
                  </span>
                  <span className="text-xs text-zinc-400">{plan.period}</span>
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
                onClick={() => setSelectedPlan(plan.id)}
              >
                {isCurrent ? 'Active Plan' : `Switch to ${plan.name}`}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Invoice History Table */}
      <div className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)]">
        <div className="flex items-center justify-between pb-4">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
            Billing History
          </h2>
          <span className="text-xs text-zinc-400">
            {INVOICE_HISTORY.length} invoices
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b border-red-50 text-xs font-medium text-zinc-400">
                <th className="py-3 pr-4">Invoice ID</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Plan</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 pl-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-red-50/70 text-[13px]">
              {INVOICE_HISTORY.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#fffafa] transition-colors">
                  <td className="py-3.5 pr-4 font-semibold text-[#111827] tabular-nums">
                    {inv.id}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-500">{inv.date}</td>
                  <td className="py-3.5 px-4 text-zinc-600">{inv.plan}</td>
                  <td className="py-3.5 px-4 font-semibold text-[#111827] tabular-nums">
                    {inv.amount}
                  </td>
                  <td className="py-3.5 pl-4 text-right">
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
