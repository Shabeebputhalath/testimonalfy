import { ArrowUpRight, ChevronDown, Layers } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getAdminMetricsSummary,
  PLATFORM_TIME_SERIES,
} from '../../data/adminData';

export function AdminPairedBarChart({
  range = '12m',
  onRangeChange,
  title = 'User & widget growth',
  metricPair = 'activity',
}) {
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const series = PLATFORM_TIME_SERIES[range] || PLATFORM_TIME_SERIES['12m'];
  const safeHovered = Math.min(hoveredIdx, series.length - 1);

  const isRevenueMode = metricPair === 'revenue';
  const maxVal = isRevenueMode
    ? Math.max(...series.map((s) => s.mrr), 5000)
    : Math.max(...series.map((s) => Math.max(s.users, s.widgets)), 10);

  return (
    <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] flex flex-col justify-between animate-hero-card">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
            {title}
          </h2>
          <p className="text-[11px] text-zinc-400">
            Consistent platform dataset telemetry
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-3 text-xs text-zinc-600">
            {isRevenueMode ? (
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#dc2626]" />
                Demo MRR (₹)
              </span>
            ) : (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#dc2626]" />
                  Users
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fca5a5]" />
                  Widgets
                </span>
              </>
            )}
          </div>

          {onRangeChange && (
            <button
              type="button"
              onClick={() => {
                const next =
                  range === '30d' ? '90d' : range === '90d' ? '12m' : '30d';
                onRangeChange(next);
              }}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-red-100 bg-white text-[11px] font-semibold text-zinc-700 hover:border-red-200 hover:text-[#dc2626] transition-colors cursor-pointer"
            >
              <span>
                {range === '30d'
                  ? 'Last 30 Days'
                  : range === '90d'
                    ? 'Last 90 Days'
                    : 'Last 12 Months'}
              </span>
              <ChevronDown className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      <div className="relative flex gap-3 items-end pt-6">
        <div className="flex flex-col justify-between h-44 text-[10px] text-zinc-400 tabular-nums pb-6 pr-1 shrink-0">
          <span>{isRevenueMode ? `₹${maxVal}` : maxVal}</span>
          <span>
            {isRevenueMode
              ? `₹${Math.round(maxVal * 0.5)}`
              : Math.round(maxVal * 0.5)}
          </span>
          <span>0</span>
        </div>

        <div className="relative flex-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between"
          >
            {[0, 1, 2].map((line) => (
              <div
                key={line}
                className="w-full border-t border-dashed border-red-100/80"
              />
            ))}
          </div>

          <div className="relative z-10 flex items-end justify-around gap-2 sm:gap-4 h-44 pb-6">
            {series.map((item, idx) => {
              const primaryVal = isRevenueMode ? item.mrr : item.users;
              const secondaryVal = item.widgets;
              const h1 = Math.max(10, Math.round((primaryVal / maxVal) * 100));
              const h2 = Math.max(10, Math.round((secondaryVal / maxVal) * 100));
              const isSelected = idx === safeHovered;

              return (
                <div
                  key={item.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onClick={() => setHoveredIdx(idx)}
                  className="relative flex flex-col items-center h-full justify-end flex-1 max-w-[60px] cursor-pointer group"
                >
                  {isSelected && (
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-full bg-white border border-red-100 px-2.5 py-0.5 text-[10.5px] font-bold text-[#111827] shadow-[0_8px_20px_-6px_rgba(127,29,29,0.25)]">
                      {isRevenueMode
                        ? `₹${item.mrr.toLocaleString()}`
                        : `${item.users}u · ${item.widgets}w`}
                    </div>
                  )}

                  <div className="flex items-end gap-1 sm:gap-1.5 h-full w-full justify-center">
                    <div
                      className="w-3.5 sm:w-4.5 rounded-t-full bg-[#dc2626] transition-all duration-500 ease-out"
                      style={{ height: `${h1}%` }}
                    />
                    {!isRevenueMode && (
                      <div
                        className="w-3.5 sm:w-4.5 rounded-t-full bg-[#fca5a5] transition-all duration-500 ease-out"
                        style={{ height: `${h2}%` }}
                      />
                    )}
                  </div>

                  <span
                    className={`absolute -bottom-6 text-[11px] transition-colors ${
                      isSelected
                        ? 'font-semibold text-[#dc2626]'
                        : 'text-zinc-400'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminRingBudgetChart({
  title = 'Subscription mix',
  linkTo = '/admin/subscriptions',
  usersByPlan = null,
  totalUsers = null,
}) {
  const counts = usersByPlan || { free: 0, pro: 0, studio: 0 };
  const totalCount =
    typeof totalUsers === 'number'
      ? totalUsers
      : (counts.free || 0) + (counts.pro || 0) + (counts.studio || 0);
  const safeTotal = Math.max(totalCount, 1);

  const tiers = [
    {
      id: 'free',
      name: 'Free Plan',
      subscribers: counts.free || 0,
      percent: totalCount
        ? Math.round(((counts.free || 0) / safeTotal) * 100)
        : 0,
      color: '#fecaca',
    },
    {
      id: 'pro',
      name: 'Pro Plan',
      subscribers: counts.pro || 0,
      percent: totalCount
        ? Math.round(((counts.pro || 0) / safeTotal) * 100)
        : 0,
      color: '#dc2626',
    },
    {
      id: 'studio',
      name: 'Studio Plan',
      subscribers: counts.studio || 0,
      percent: totalCount
        ? Math.round(((counts.studio || 0) / safeTotal) * 100)
        : 0,
      color: '#7f1d1d',
    },
  ];

  const [hoveredId, setHoveredId] = useState('pro');
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  let offsetCursor = 0;
  const segments = tiers
    .filter((tier) => tier.subscribers > 0)
    .map((tier) => {
      const gap = 8;
      const rawLength = (tier.percent / 100) * circumference;
      const length = Math.max(8, rawLength - gap);
      const segmentOffset = offsetCursor;
      offsetCursor += rawLength;
      return {
        ...tier,
        length,
        segmentOffset,
      };
    });

  const activeTier = tiers.find((t) => t.id === hoveredId) || tiers[0];

  return (
    <div
      className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] flex flex-col justify-between animate-hero-card"
      style={{ animationDelay: '80ms' }}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
          {title}
        </h2>
        <Link
          to={linkTo}
          aria-label={`Open ${title}`}
          className="h-8 w-8 rounded-full border border-red-100 bg-white text-zinc-600 flex items-center justify-center hover:border-[#dc2626] hover:text-[#dc2626] transition-colors"
        >
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="my-4 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="space-y-2.5 w-full sm:w-auto">
          {tiers.map((tier) => {
            const isActive = hoveredId === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onMouseEnter={() => setHoveredId(tier.id)}
                onClick={() => setHoveredId(tier.id)}
                className={`w-full flex items-center gap-2.5 text-left text-xs rounded-lg px-2 py-1 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#fef2f2] font-semibold text-[#111827]'
                    : 'text-zinc-500 hover:text-[#111827]'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: tier.color }}
                />
                <span>
                  {tier.name} ({tier.subscribers})
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative flex items-center justify-center shrink-0">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 rounded-full bg-white border border-red-100 px-2.5 py-0.5 text-[10px] font-bold text-[#111827] shadow-sm whitespace-nowrap">
            {activeTier.percent}% · {activeTier.subscribers} users
          </div>

          <svg
            viewBox="0 0 148 148"
            className="w-36 h-36 -rotate-90"
            role="img"
            aria-label="Subscription plan distribution ring chart"
          >
            <circle
              cx="74"
              cy="74"
              r={radius}
              fill="none"
              stroke="#fef2f2"
              strokeWidth="16"
            />
            {segments.map((seg) => {
              const isSelected = hoveredId === seg.id;
              return (
                <circle
                  key={seg.id}
                  cx="74"
                  cy="74"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={isSelected ? '18' : '15'}
                  strokeLinecap="round"
                  strokeDasharray={`${seg.length} ${circumference}`}
                  strokeDashoffset={-seg.segmentOffset}
                  onMouseEnter={() => setHoveredId(seg.id)}
                  onClick={() => setHoveredId(seg.id)}
                  className="transition-all duration-300 cursor-pointer"
                />
              );
            })}
          </svg>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] text-zinc-400 font-medium">
              Accounts
            </span>
            <span className="font-[family-name:var(--font-display)] text-lg font-extrabold text-[#111827] leading-tight">
              {totalCount}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminWidgetUsageChart() {
  const summary = getAdminMetricsSummary();
  const maxViews = Math.max(
    ...summary.designUsage.map((item) => item.views),
    1,
  );

  return (
    <div
      className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] flex flex-col justify-between animate-hero-card"
      style={{ animationDelay: '120ms' }}
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-full bg-[#fef2f2] border border-red-100 text-[#dc2626] flex items-center justify-center">
            <Layers className="h-4 w-4" />
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
            Widget usage
          </h2>
        </div>
        <Link
          to="/admin/widgets"
          aria-label="Manage widgets"
          className="h-8 w-8 rounded-full border border-red-100 bg-white text-zinc-600 flex items-center justify-center hover:border-[#dc2626] hover:text-[#dc2626] transition-colors"
        >
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="space-y-3">
        {summary.designUsage.slice(0, 4).map((row) => {
          const widthPct = Math.max(
            12,
            Math.round((row.views / maxViews) * 100),
          );
          return (
            <div key={row.design} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#111827] truncate">
                  {row.design}
                </span>
                <span className="text-zinc-500 tabular-nums shrink-0">
                  {row.views.toLocaleString()} views ({row.activeCount})
                </span>
              </div>
              <div className="h-5 w-full rounded-full bg-red-50 overflow-hidden flex items-center">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#b91c1c] to-[#ef4444] text-white text-[10px] font-bold flex items-center justify-end pr-2 transition-all duration-500"
                  style={{ width: `${widthPct}%` }}
                >
                  {row.sharePercent}%
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
