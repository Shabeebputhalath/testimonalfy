import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ADMIN_PLAN_TIERS } from '../../data/adminData';

const BAR_SERIES_DATA = {
  'This Year': [
    { label: 'Jan', signups: 340, widgets: 290 },
    { label: 'Feb', signups: 390, widgets: 450 },
    { label: 'Mar', signups: 420, widgets: 380 },
    { label: 'Apr', signups: 510, widgets: 470 },
    { label: 'May', signups: 480, widgets: 430 },
    { label: 'Jun', signups: 320, widgets: 260 },
    { label: 'Jul', signups: 440, widgets: 360 },
  ],
  'Last 6M': [
    { label: 'Jul', signups: 440, widgets: 360 },
    { label: 'Aug', signups: 470, widgets: 410 },
    { label: 'Sep', signups: 520, widgets: 460 },
    { label: 'Oct', signups: 490, widgets: 445 },
    { label: 'Nov', signups: 560, widgets: 505 },
    { label: 'Dec', signups: 610, widgets: 540 },
  ],
  '30d': [
    { label: 'Wk 1', signups: 130, widgets: 110 },
    { label: 'Wk 2', signups: 155, widgets: 140 },
    { label: 'Wk 3', signups: 175, widgets: 162 },
    { label: 'Wk 4', signups: 195, widgets: 185 },
  ],
  '90d': [
    { label: 'Oct', signups: 490, widgets: 445 },
    { label: 'Nov', signups: 560, widgets: 505 },
    { label: 'Dec', signups: 610, widgets: 540 },
  ],
  '12m': [
    { label: 'Jan', signups: 340, widgets: 290 },
    { label: 'Feb', signups: 390, widgets: 450 },
    { label: 'Mar', signups: 420, widgets: 380 },
    { label: 'Apr', signups: 510, widgets: 470 },
    { label: 'May', signups: 480, widgets: 430 },
    { label: 'Jun', signups: 320, widgets: 260 },
    { label: 'Jul', signups: 440, widgets: 360 },
  ],
};

export function AdminPairedBarChart({
  range = 'This Year',
  onRangeChange,
  title = 'Platform growth',
}) {
  const [tierScope, setTierScope] = useState('All tiers');
  const [hoveredIdx, setHoveredIdx] = useState(2);
  const series = BAR_SERIES_DATA[range] || BAR_SERIES_DATA['This Year'];
  const multiplier = tierScope === 'Pro & Studio' ? 0.68 : 1;
  const maxVal = 650;
  const safeHovered = Math.min(hoveredIdx, series.length - 1);

  return (
    <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] flex flex-col justify-between animate-hero-card">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
          {title}
        </h2>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {/* Dot Legend */}
          <div className="flex items-center gap-3 text-xs text-zinc-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#dc2626]" />
              New Users
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#fca5a5]" />
              Widgets
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setTierScope((prev) =>
                  prev === 'All tiers' ? 'Pro & Studio' : 'All tiers',
                )
              }
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-red-100 bg-white text-[11px] font-semibold text-zinc-700 hover:border-red-200 hover:text-[#dc2626] transition-colors cursor-pointer"
            >
              <span>{tierScope}</span>
              <ChevronDown className="h-3 w-3" />
            </button>

            <button
              type="button"
              onClick={() => {
                const next = range === 'This Year' ? 'Last 6M' : 'This Year';
                onRangeChange?.(next);
              }}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-red-100 bg-white text-[11px] font-semibold text-zinc-700 hover:border-red-200 hover:text-[#dc2626] transition-colors cursor-pointer"
            >
              <span>{range === '12m' ? 'This Year' : range}</span>
              <ChevronDown className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Paired Rounded Pill Bar Grid */}
      <div className="relative flex gap-3 items-end pt-6">
        {/* Y-Axis Scale */}
        <div className="flex flex-col justify-between h-44 text-[10px] text-zinc-400 tabular-nums pb-6 pr-1 shrink-0">
          <span>600</span>
          <span>450</span>
          <span>300</span>
          <span>150</span>
          <span>0</span>
        </div>

        {/* Bars Stage */}
        <div className="relative flex-1">
          {/* Subtle Horizontal Gridlines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between"
          >
            {[0, 1, 2, 3, 4].map((line) => (
              <div
                key={line}
                className="w-full border-t border-dashed border-red-100/80"
              />
            ))}
          </div>

          <div className="relative z-10 flex items-end justify-around gap-2 sm:gap-4 h-44 pb-6">
            {series.map((item, idx) => {
              const signupsVal = Math.round(item.signups * multiplier);
              const widgetsVal = Math.round(item.widgets * multiplier);
              const h1 = Math.max(12, Math.round((signupsVal / maxVal) * 100));
              const h2 = Math.max(10, Math.round((widgetsVal / maxVal) * 100));
              const isSelected = idx === safeHovered;

              return (
                <div
                  key={item.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onClick={() => setHoveredIdx(idx)}
                  className="relative flex flex-col items-center h-full justify-end flex-1 max-w-[60px] cursor-pointer group"
                >
                  {/* Floating Crisp White Pill Tooltip Matching Reference */}
                  {isSelected && (
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-full bg-white border border-red-100 px-2.5 py-0.5 text-[11px] font-bold text-[#111827] shadow-[0_8px_20px_-6px_rgba(127,29,29,0.25)] animate-fade-in-up">
                      {signupsVal + widgetsVal} total
                    </div>
                  )}

                  <div className="flex items-end gap-1 sm:gap-1.5 h-full w-full justify-center">
                    <div
                      className="w-3 sm:w-4 rounded-t-full bg-[#dc2626] transition-all duration-500 ease-out group-hover:brightness-110"
                      style={{ height: `${h1}%` }}
                    />
                    <div
                      className="w-3 sm:w-4 rounded-t-full bg-[#fca5a5] transition-all duration-500 ease-out group-hover:bg-[#f87171]"
                      style={{ height: `${h2}%` }}
                    />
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
}) {
  const [hoveredId, setHoveredId] = useState('pro');
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  let offsetCursor = 0;
  const segments = ADMIN_PLAN_TIERS.map((tier) => {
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

  const activeTier =
    ADMIN_PLAN_TIERS.find((t) => t.id === hoveredId) || ADMIN_PLAN_TIERS[1];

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
        {/* Left Vertical Legend */}
        <div className="space-y-2.5 w-full sm:w-auto">
          {ADMIN_PLAN_TIERS.map((tier) => {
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
                <span>{tier.name} Plan</span>
              </button>
            );
          })}
        </div>

        {/* Right Thick Rounded Segmented Ring + Floating Pill */}
        <div className="relative flex items-center justify-center shrink-0">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 rounded-full bg-white border border-red-100 px-2.5 py-0.5 text-[10px] font-bold text-[#111827] shadow-sm whitespace-nowrap">
            {activeTier.percent}% · {activeTier.subscribers.toLocaleString()}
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
              Total accounts
            </span>
            <span className="font-[family-name:var(--font-display)] text-lg font-extrabold text-[#111827] leading-tight">
              2,480
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminGoalProgressCard() {
  const milestones = [
    { label: 'Pro Subscriptions', target: '1,000', percent: 64 },
    { label: 'Published Widgets', target: '8,000', percent: 77 },
    { label: 'Verified Domains', target: '5,000', percent: 78 },
  ];

  return (
    <div
      className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] flex flex-col justify-between animate-hero-card"
      style={{ animationDelay: '140ms' }}
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
          Platform targets
        </h2>
        <Link
          to="/admin/reports"
          aria-label="View platform reports"
          className="h-8 w-8 rounded-full border border-red-100 bg-white text-zinc-600 flex items-center justify-center hover:border-[#dc2626] hover:text-[#dc2626] transition-colors"
        >
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="space-y-4">
        {milestones.map((item) => (
          <div key={item.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#111827]">{item.label}</span>
              <span className="font-semibold text-[#dc2626] tabular-nums">
                {item.target} goal
              </span>
            </div>
            <div className="h-6 w-full rounded-full bg-red-50 overflow-hidden flex items-center">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#b91c1c] to-[#ef4444] text-white text-[10px] font-bold flex items-center justify-end pr-2.5 transition-all duration-700"
                style={{ width: `${item.percent}%` }}
              >
                {item.percent}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
