import { CheckCircle2, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRICING_PLANS } from '../../data/marketingData';

export function Pricing() {
  return (
    <section
      id="pricing"
      className="py-16 sm:py-24 min-h-[680px] flex flex-col justify-center bg-white"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Split Header Matching Reference Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start lg:items-end gap-5 animate-fade-in-up">
          <div className="lg:col-span-8 space-y-2.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#dc2626]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
              <span>Pricing</span>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em] text-[#111827] leading-[1.12]">
              Simple, transparent plans for every stage
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="text-sm text-[#4b5563] leading-relaxed lg:text-right max-w-xs lg:ml-auto">
              Start free with your first testimonial widget and upgrade when you
              need more designs or higher limits.
            </p>
          </div>
        </div>

        {/* 3-Column Outer-Shell + Inner-White-Card Grid Cloning Reference Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_PLANS.map((plan, idx) => (
            <div
              key={plan.id}
              style={{ animationDelay: `${80 + idx * 90}ms` }}
              className={`group rounded-[24px] p-2.5 min-h-[450px] sm:min-h-[470px] flex flex-col transition-all duration-300 ease-out hover:-translate-y-2 animate-hero-card ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-[#ef4444] to-[#dc2626] shadow-[0_24px_60px_-18px_rgba(220,38,38,0.42)] hover:shadow-[0_30px_68px_-16px_rgba(220,38,38,0.52)]'
                  : 'bg-[#fee2e2]/85 border border-red-200/70 shadow-[0_12px_32px_-18px_rgba(220,38,38,0.16)] hover:bg-[#fee2e2] hover:shadow-[0_22px_48px_-16px_rgba(220,38,38,0.22)]'
              }`}
            >
              {/* Outer Top Header Bar (Plan Name + Step Number) */}
              <div className="px-4 pt-2 pb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`font-[family-name:var(--font-display)] text-sm sm:text-base font-semibold ${
                      plan.highlighted ? 'text-white' : 'text-[#111827]'
                    }`}
                  >
                    {plan.name}
                  </span>
                  {plan.highlighted && (
                    <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold text-white">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <span
                  className={`text-xs font-semibold tabular-nums ${
                    plan.highlighted ? 'text-red-100' : 'text-[#991b1b]/70'
                  }`}
                >
                  {plan.step}
                </span>
              </div>

              {/* Nested Crisp White Card */}
              <div className="flex-1 rounded-[18px] bg-white p-7 sm:p-8 flex flex-col justify-between gap-8 shadow-xs">
                <div className="space-y-5">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-[family-name:var(--font-display)] text-4xl sm:text-[2.85rem] font-bold tracking-[-0.03em] text-[#111827]">
                      {plan.price}
                    </span>
                    <span className="text-sm font-medium text-zinc-500">
                      {plan.period}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed min-h-[2.75rem]">
                    {plan.description}
                  </p>

                  <div className="pt-2 space-y-3.5">
                    <div className="text-xs font-semibold text-[#111827]">
                      What&apos;s Included:
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs text-[#374151] leading-snug"
                        >
                          <CheckCircle2
                            className={`h-3.5 w-3.5 mt-0.5 shrink-0 ${
                              plan.highlighted
                                ? 'text-[#dc2626]'
                                : 'text-[#ef4444]'
                            }`}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link to="/register" className="block pt-2">
                  <button
                    type="button"
                    className={`w-full h-11 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer group-hover:scale-[1.01] ${
                      plan.highlighted
                        ? 'bg-[#fee2e2] text-[#991b1b] hover:bg-[#fecaca]'
                        : 'bg-[#dc2626] text-white shadow-[0_10px_24px_-6px_rgba(220,38,38,0.45)] hover:bg-[#b91c1c]'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto rounded-2xl border border-red-100 bg-[#fffafa] px-4 py-3 flex items-start gap-2.5 text-xs text-zinc-500">
          <Info className="h-4 w-4 text-[#dc2626] shrink-0 mt-0.5" />
          <p>
            Pro (₹499/month) and Studio (₹1,499/month) are illustrative example
            pricing shown in INR for plan comparison and may be updated later. No
            payment or card details are required to register.
          </p>
        </div>
      </div>
    </section>
  );
}
