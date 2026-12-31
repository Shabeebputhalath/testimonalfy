import {
  Check,
  CreditCard,
  ExternalLink,
  Info,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { DashboardPageHeader } from '../../components/navigation/DashboardPageHeader';
import { Badge, Button, Modal } from '../../components/ui';
import { PLAN_CATALOG } from '../../data/dashboardData';
import { useAuth } from '../../hooks/useAuth';
import {
  fetchAllCustomerWorkspace,
  PLAN_LIMITS,
} from '../../utils/workspaceHelpers';

const WHATSAPP_NUMBER = '7034020069';
const WHATSAPP_COUNTRY_CODE = '91';
const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_COUNTRY_CODE}${WHATSAPP_NUMBER}`;

export function buildPlanWhatsAppUrl(planName) {
  const message = `Hello, I am interested in upgrading to the ${planName} plan on Testimonalfy.`;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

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
  const { user } = useAuth();
  const [workspace, setWorkspace] = useState({
    profile: null,
    projects: [],
    widgets: [],
    testimonials: [],
  });
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      const data = await fetchAllCustomerWorkspace();
      if (!active) return;
      setWorkspace(data);
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const currentUser = workspace.profile || user;
  const currentPlanId = (currentUser?.plan || 'free').toLowerCase();
  const activePlan =
    PLAN_CATALOG.find((p) => p.id === currentPlanId) || PLAN_CATALOG[0];
  const limits = PLAN_LIMITS[currentPlanId] || PLAN_LIMITS.free;

  const projectsUsed = workspace.projects.length;
  const widgetsUsed = workspace.widgets.length;
  const testimonialsUsed = workspace.testimonials.length;

  function handlePlanAction(plan) {
    setSelectedPlan(plan);
  }

  function handleCloseModal() {
    setSelectedPlan(null);
  }

  const isSelectedFree = selectedPlan?.id === 'free';
  const isSelectedCurrent = selectedPlan?.id === currentPlanId;
  const whatsAppUrl = selectedPlan
    ? buildPlanWhatsAppUrl(selectedPlan.name)
    : WHATSAPP_BASE_URL;

  return (
    <div className="space-y-6 animate-fade-in-up">
      <DashboardPageHeader
        titlePrimary="Billing &"
        titleSecondary="Plan"
        subtitle="Inspect your authenticated account tier, live workspace resource usage, and plan comparison."
        actions={
          <span className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white border border-red-100/80 text-xs font-semibold text-[#991b1b] shadow-2xs">
            <CreditCard className="h-3.5 w-3.5 text-[#dc2626]" />
            <span>Active Account Plan: {activePlan.name}</span>
          </span>
        }
      />

      {/* Active Plan Banner */}
      <div className="rounded-[24px] bg-gradient-to-br from-[#ef4444] via-[#dc2626] to-[#991b1b] text-white p-6 shadow-[0_18px_40px_-16px_rgba(185,28,28,0.48)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-11 w-11 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <CreditCard className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-red-100/80 font-semibold">
              Account Subscription Tier
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold mt-0.5">
              {activePlan.name} Plan ({activePlan.priceLabel}
              {activePlan.period})
            </h2>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-3.5 py-1.5 text-xs font-medium">
          <ShieldCheck className="h-4 w-4 text-red-100" />
          <span>Synced from MongoDB user account</span>
        </div>
      </div>

      {/* Real Workspace Usage Limits */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            label: 'Website Projects',
            used: projectsUsed,
            limit: limits.projects,
          },
          {
            label: 'Saved Widgets',
            used: widgetsUsed,
            limit: limits.widgets,
          },
          {
            label: 'Stored Testimonials',
            used: testimonialsUsed,
            limit: limits.testimonials,
          },
        ].map((usage) => {
          const pct = Math.min(
            100,
            usage.used === 0
              ? 0
              : Math.max(4, Math.round((usage.used / usage.limit) * 100)),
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

      {/* Plan Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {PLAN_CATALOG.map((plan, idx) => {
          const isCurrent = currentPlanId === plan.id;
          const buttonLabel = isCurrent
            ? `Active Plan (${plan.name})`
            : plan.id === 'free'
              ? 'Select Free Plan'
              : `Upgrade to ${plan.name}`;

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
                  {isCurrent && <Badge variant="brand">Current Plan</Badge>}
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-[#111827]">
                    {plan.priceLabel}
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
                onClick={() => handlePlanAction(plan)}
              >
                {buttonLabel}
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
            Subscription upgrades are requested via WhatsApp enquiry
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

      {/* Single Confirmation / WhatsApp Enquiry Modal */}
      <Modal
        open={Boolean(selectedPlan)}
        onClose={handleCloseModal}
        title={
          selectedPlan
            ? isSelectedFree
              ? `${selectedPlan.name} Plan Details`
              : `Upgrade to ${selectedPlan.name} Plan`
            : ''
        }
        subtitle={
          selectedPlan
            ? `${selectedPlan.priceLabel}${selectedPlan.period} · Account plan: ${activePlan.name}`
            : ''
        }
        footer={
          <>
            <Button
              variant="secondary"
              size="sm"
              className="rounded-xl"
              onClick={handleCloseModal}
            >
              Close
            </Button>
            {selectedPlan && !isSelectedFree && (
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-8 px-3.5 rounded-xl bg-brand-600 text-white hover:bg-brand-700 text-xs font-medium shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Chat on WhatsApp</span>
                <ExternalLink className="h-3 w-3 opacity-80" />
              </a>
            )}
          </>
        }
      >
        {selectedPlan && (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#fff7f7] border border-red-100 p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-[family-name:var(--font-display)] text-sm font-bold text-[#111827]">
                  {selectedPlan.name} Plan
                </span>
                <Badge variant={isSelectedCurrent ? 'brand' : 'neutral'}>
                  {isSelectedCurrent
                    ? 'Current Backend Plan'
                    : `${selectedPlan.priceLabel}${selectedPlan.period}`}
                </Badge>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                {selectedPlan.description}
              </p>
              <ul className="space-y-1.5 pt-2 border-t border-red-100/80">
                {selectedPlan.features.map((feat) => (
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

            {isSelectedFree ? (
              <div className="rounded-xl bg-[#fffafa] border border-red-100/90 px-4 py-3 text-xs text-zinc-600 leading-relaxed space-y-1.5">
                {isSelectedCurrent ? (
                  <p>
                    Your Testimonalfy account is currently on the{' '}
                    <strong className="text-[#111827]">Free</strong> plan as
                    verified by the backend. Automated plan changes are not
                    enabled yet, and no subscription change is required.
                  </p>
                ) : (
                  <p>
                    Self-serve subscription downgrades are not supported yet on
                    the backend. Selecting Free here does not change your
                    account—your active{' '}
                    <strong className="text-[#111827]">
                      {activePlan.name}
                    </strong>{' '}
                    plan remains unchanged. Contact our team on WhatsApp (+
                    {WHATSAPP_COUNTRY_CODE} {WHATSAPP_NUMBER}) if you need plan
                    assistance.
                  </p>
                )}
              </div>
            ) : (
              <div className="rounded-xl bg-[#fffafa] border border-red-100/90 px-4 py-3 text-xs text-zinc-600 leading-relaxed space-y-2">
                <p>
                  {isSelectedCurrent ? (
                    <>
                      Your account is currently assigned to the{' '}
                      <strong className="text-[#111827]">
                        {selectedPlan.name}
                      </strong>{' '}
                      plan in the backend. You can still message the
                      Testimonalfy team on WhatsApp for billing or workspace
                      questions.
                    </>
                  ) : (
                    <>
                      Online checkout is not enabled yet. Contact the
                      Testimonalfy team through WhatsApp to request an upgrade to
                      the{' '}
                      <strong className="text-[#111827]">
                        {selectedPlan.name}
                      </strong>{' '}
                      plan—your current{' '}
                      <strong className="text-[#111827]">
                        {activePlan.name}
                      </strong>{' '}
                      account status will stay unchanged until processed.
                    </>
                  )}
                </p>
                <p className="text-[11px] text-zinc-500">
                  WhatsApp Enquiry Channel:{' '}
                  <span className="font-mono font-semibold text-[#991b1b]">
                    +{WHATSAPP_COUNTRY_CODE} {WHATSAPP_NUMBER}
                  </span>
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
