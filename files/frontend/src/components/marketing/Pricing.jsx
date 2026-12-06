import { ArrowRight, Check, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRICING_PLANS } from '../../data/marketingData';
import { Badge, Button } from '../ui';

export function Pricing() {
  return (
    <section
      id="pricing"
      className="py-16 sm:py-24 bg-surface-50 border-b border-surface-200/70"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <Badge variant="brand">Pricing</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-ink-900">
            Simple, transparent plans for every stage
          </h2>
          <p className="text-sm sm:text-base text-ink-500 leading-relaxed">
            Start free with your first testimonial widget and upgrade when you
            need more designs, higher limits, or custom branding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-shadow ${
                plan.highlighted
                  ? 'bg-surface-0 border-2 border-brand-600 shadow-lg shadow-ink-900/5 relative'
                  : 'bg-surface-0 border border-surface-200 shadow-xs'
              }`}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-bold text-ink-900">
                    {plan.name}
                  </h3>
                  <Badge variant={plan.highlighted ? 'brand' : 'neutral'}>
                    {plan.badge}
                  </Badge>
                </div>

                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-bold tracking-tight text-ink-900">
                      {plan.price}
                    </span>
                    <span className="text-sm font-medium text-ink-500">
                      {plan.period}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm text-ink-500 leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-3 pt-4 border-t border-surface-100">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-ink-700"
                    >
                      <span
                        className={`mt-0.5 h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                          plan.highlighted
                            ? 'bg-brand-50 text-brand-600'
                            : 'bg-surface-100 text-ink-700'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Link to="/register" className="block">
                  <Button
                    variant={plan.ctaVariant}
                    size="lg"
                    className="w-full rounded-full"
                  >
                    {plan.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto rounded-xl border border-surface-200 bg-surface-0 px-4 py-3 flex items-start gap-2.5 text-xs text-ink-500">
          <Info className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" />
          <p>
            Pro pricing (₹499/month) is illustrative example pricing shown for
            plan comparison and may be updated later. No payment or card details
            are required to register.
          </p>
        </div>
      </div>
    </section>
  );
}
