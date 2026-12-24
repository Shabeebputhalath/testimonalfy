import {
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  Calendar,
  ChevronDown,
  Layers,
  Plus,
  Sparkles,
  Wifi,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { DashboardPageHeader } from '../components/navigation/DashboardPageHeader';
import {
  CUSTOMER_GROWTH_SERIES,
  getCustomerWorkspaceData,
} from '../data/dashboardData';

const Y_TICKS = ['40k', '30k', '20k', '10k', '0'];

export function DashboardPage() {
  const outletContext = useOutletContext() || {};
  const searchQuery = (outletContext.searchQuery || '').trim().toLowerCase();
  const [period, setPeriod] = useState('Monthly');

  const workspace = useMemo(() => getCustomerWorkspaceData(), []);
  const series = CUSTOMER_GROWTH_SERIES[period];
  const [activeBarIdx, setActiveBarIdx] = useState(
    Math.max(0, CUSTOMER_GROWTH_SERIES.Monthly.length - 1),
  );

  const publishedTestimonials = workspace.testimonials.filter(
    (t) => t.status === 'Published',
  ).length;
  const activeWidgets = workspace.widgets.filter(
    (w) => w.status === 'Published',
  ).length;
  const totalViews = workspace.widgets.reduce((sum, w) => sum + w.views, 0);
  const avgRating = (
    workspace.testimonials.reduce((sum, t) => sum + t.rating, 0) /
    Math.max(workspace.testimonials.length, 1)
  ).toFixed(1);

  const topWidget = useMemo(
    () => [...workspace.widgets].sort((a, b) => b.views - a.views)[0],
    [workspace.widgets],
  );
  const primaryProject = workspace.projects[0];

  const projectMap = useMemo(
    () => Object.fromEntries(workspace.projects.map((p) => [p.id, p.name])),
    [workspace.projects],
  );

  const recentTestimonials = useMemo(() => {
    const base = workspace.testimonials;
    if (!searchQuery) return base.slice(0, 4);
    return base.filter((t) =>
      [
        t.customerName,
        t.content,
        t.companyDesignation,
        t.source,
        projectMap[t.projectId] || '',
      ].some((v) => v.toLowerCase().includes(searchQuery)),
    );
  }, [workspace.testimonials, searchQuery, projectMap]);

  const safeBarIndex = activeBarIdx % series.length;
  const activeBarData = series[safeBarIndex] || series[0];
  const maxSeriesViews = Math.max(...series.map((s) => s.views), 1);

  const firstName = workspace.user.name.split(' ')[0];
  const dateRangeLabel =
    period === 'Monthly' ? 'Jul 2026 - Dec 2026' : 'Q3 2026 - Q4 2026';

  const avatarContributors = workspace.testimonials.slice(0, 4);
  const extraContributors = Math.max(
    0,
    workspace.testimonials.length - avatarContributors.length,
  );

  return (
    <div className="space-y-5 sm:space-y-6 animate-fade-in-up">
      {/* Reference-Matched Welcome Row + Dual Floating White Pills */}
      <DashboardPageHeader
        titlePrimary="Welcome Back,"
        titleSecondary={firstName}
        actions={
          <>
            <button
              type="button"
              onClick={() => {
                setPeriod((p) => (p === 'Monthly' ? 'Quarterly' : 'Monthly'));
                setActiveBarIdx(0);
              }}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white border border-red-100/80 text-xs font-medium text-zinc-700 hover:border-red-200 hover:text-[#dc2626] transition-all shadow-2xs cursor-pointer"
            >
              <Calendar className="h-3.5 w-3.5 text-[#dc2626]" />
              <span>{dateRangeLabel}</span>
              <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
            </button>

            <Link
              to="/dashboard/widgets"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-white border border-red-100/80 text-xs font-semibold text-[#111827] hover:border-[#dc2626] hover:text-[#dc2626] transition-all shadow-2xs"
            >
              <Plus className="h-3.5 w-3.5 text-[#dc2626]" />
              <span>Create New Widget</span>
            </Link>
          </>
        }
      />

      {/* Asymmetric Bento Dashboard Grid Cloning Reference Proportions in Red & White */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        {/* Left + Center Zone (9 cols on xl) */}
        <div className="xl:col-span-9 flex flex-col gap-4 sm:gap-5">
          {/* Upper Split: Showcase Card + Weekly Strip (5 cols) & Striped Bar Chart (7 cols) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
            {/* Left Stack */}
            <div className="md:col-span-5 flex flex-col gap-4 sm:gap-5">
              {/* Top-Left Card: Featured Crimson Widget Card */}
              <div
                style={{ animationDelay: '40ms' }}
                className="rounded-[24px] bg-white border border-red-100/75 p-5 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] flex-1 flex flex-col justify-between gap-4 animate-hero-card"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-[family-name:var(--font-display)] text-[15px] font-semibold text-[#111827]">
                      Live Widget Showcase
                    </h2>
                    <p className="text-[11px] text-zinc-400 mt-0.5">
                      Top embedded impression goal
                    </p>
                  </div>
                  <Link
                    to="/dashboard/widgets"
                    aria-label="Open Widget Studio"
                    className="h-8 w-8 rounded-full border border-red-100 bg-[#fffafa] text-zinc-600 flex items-center justify-center hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626] transition-all shrink-0"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {/* Crimson Showcase Tile */}
                <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-br from-[#ef4444] via-[#dc2626] to-[#991b1b] text-white p-5 shadow-[0_14px_30px_-12px_rgba(220,38,38,0.5)] group">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/15 blur-xl transition-transform duration-500 group-hover:scale-125"
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-white/95">
                      TESTIMONALFY
                    </span>
                    <Wifi className="h-4 w-4 text-white/85 rotate-90" />
                  </div>

                  <div className="relative mt-4">
                    <p className="text-[11px] text-red-100/90 font-medium truncate">
                      {topWidget?.designName || 'Minimal Testimonial Cards'}
                    </p>
                    <p className="font-[family-name:var(--font-display)] text-[26px] sm:text-[28px] font-bold tracking-tight tabular-nums leading-tight mt-0.5">
                      {totalViews.toLocaleString()}{' '}
                      <span className="text-xs font-medium text-red-100/85">
                        VIEWS
                      </span>
                    </p>
                  </div>

                  <div className="relative mt-5 flex items-center justify-between text-[11px] text-red-100/90 font-medium">
                    <span className="tracking-wider tabular-nums">
                      &bull;&bull;&bull;&bull;{' '}
                      {primaryProject?.publicKey?.slice(-6) || '9090TF'}
                    </span>
                    <span>
                      {activeWidgets}/{workspace.widgets.length} LIVE
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact Bottom-Left Card: Weekly Reviews Pill */}
              <div
                style={{ animationDelay: '90ms' }}
                className="rounded-[22px] bg-white border border-red-100/75 px-5 py-4 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] flex items-center justify-between gap-3 animate-hero-card"
              >
                <div>
                  <p className="text-[11px] font-medium text-zinc-400">
                    Published Testimonials
                  </p>
                  <p className="font-[family-name:var(--font-display)] text-[22px] font-bold tracking-tight text-[#111827] tabular-nums mt-0.5">
                    +{publishedTestimonials}{' '}
                    <span className="text-sm font-semibold text-zinc-400">
                      / {workspace.testimonials.length} Live
                    </span>
                  </p>
                </div>
                <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white px-3 py-1 text-[11px] font-semibold shadow-xs shrink-0">
                  {avgRating} ★ Avg
                </span>
              </div>
            </div>

            {/* Center Card: Striped Stadium Bar Chart */}
            <div
              style={{ animationDelay: '130ms' }}
              className="md:col-span-7 rounded-[24px] bg-white border border-red-100/75 p-5 sm:p-6 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] flex flex-col justify-between gap-5 animate-hero-card"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-9 w-9 rounded-xl bg-[#fff1f2] border border-red-100 text-[#dc2626] flex items-center justify-center shrink-0">
                    <BarChart3 className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="font-[family-name:var(--font-display)] text-[15px] font-semibold text-[#111827]">
                      Engagement Rate
                    </h2>
                    <p className="text-[11px] text-zinc-400">
                      Monthly widget views &amp; review momentum
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center rounded-full bg-[#f7f4f4] p-1 gap-0.5">
                    {['Monthly', 'Quarterly'].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => {
                          setPeriod(tab);
                          setActiveBarIdx(0);
                        }}
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                          period === tab
                            ? 'bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white shadow-xs'
                            : 'text-zinc-500 hover:text-[#dc2626]'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <Link
                    to="/dashboard/designs"
                    aria-label="Open Design Library"
                    className="h-8 w-8 rounded-full border border-red-100 bg-[#fffafa] text-zinc-600 flex items-center justify-center hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626] transition-all shrink-0"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Striped Vertical Stadium Bars */}
              <div className="flex items-stretch gap-3 pt-4">
                <div className="flex flex-col justify-between pb-6 text-[10px] font-medium text-zinc-400 tabular-nums select-none">
                  {Y_TICKS.map((tick) => (
                    <span key={tick}>{tick}</span>
                  ))}
                </div>

                <div className="flex-1 grid grid-flow-col auto-cols-fr items-end gap-2.5 sm:gap-3.5 h-[220px] pt-8 border-b border-red-50/80">
                  {series.map((point, idx) => {
                    const heightPct = Math.max(
                      24,
                      Math.round((point.views / maxSeriesViews) * 100),
                    );
                    const isActive = idx === safeBarIndex;

                    return (
                      <button
                        key={point.label}
                        type="button"
                        onClick={() => setActiveBarIdx(idx)}
                        onMouseEnter={() => setActiveBarIdx(idx)}
                        className="h-full flex flex-col items-center justify-end gap-2 cursor-pointer group focus:outline-none"
                      >
                        <div className="relative w-full max-w-[44px] flex-1 flex flex-col items-center justify-end">
                          {isActive && (
                            <div className="mb-1.5 flex flex-col items-center animate-fade-in-up">
                              <span className="whitespace-nowrap rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-sm tabular-nums">
                                {(point.views / 1000).toFixed(1)}k views
                              </span>
                              <span className="mt-1 h-2 w-2 rounded-full border-2 border-white bg-[#dc2626] shadow-xs" />
                            </div>
                          )}

                          <div
                            style={{
                              height: `${heightPct}%`,
                              animationDelay: `${60 + idx * 55}ms`,
                            }}
                            className={`w-full rounded-full transition-all duration-300 animate-bar-grow ${
                              isActive
                                ? 'bg-stripes-crimson shadow-[0_12px_24px_-8px_rgba(220,38,38,0.5)]'
                                : 'bg-stripes-rose group-hover:brightness-95'
                            }`}
                          />
                        </div>

                        <span
                          className={`text-[11px] font-semibold pb-1.5 transition-colors ${
                            isActive ? 'text-[#dc2626]' : 'text-zinc-400'
                          }`}
                        >
                          {point.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500 pt-1">
                <span>
                  Selected:{' '}
                  <strong className="text-[#111827]">
                    {activeBarData.label}
                  </strong>{' '}
                  &middot; {activeBarData.testimonials} stored testimonials
                </span>
                <span className="font-semibold text-[#dc2626]">
                  {activeBarData.views.toLocaleString()} total impressions
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Wide Card: Recent Testimonials Table (Cloning Payment History) */}
          <div
            style={{ animationDelay: '180ms' }}
            className="rounded-[24px] bg-white border border-red-100/75 p-5 sm:p-6 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] animate-hero-card"
          >
            <div className="flex items-start justify-between gap-3 pb-4">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-[15px] sm:text-base font-semibold text-[#111827]">
                  Recent Testimonials
                </h2>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Verified customer reviews collected across connected domains
                </p>
              </div>
              <Link
                to="/dashboard/testimonials"
                aria-label="Manage all testimonials"
                className="h-8 w-8 rounded-full border border-red-100 bg-[#fffafa] text-zinc-600 flex items-center justify-center hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626] transition-all shrink-0"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {recentTestimonials.length === 0 ? (
              <div className="py-8 text-center text-xs text-zinc-400">
                No testimonials match &ldquo;{searchQuery}&rdquo;.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-red-50 text-[11px] font-medium text-zinc-400">
                      <th className="py-2.5 pr-3">Customer</th>
                      <th className="py-2.5 px-3">Date</th>
                      <th className="py-2.5 px-3">Project</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 pl-3 text-right">Rating &amp; Source</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-red-50/70 text-[13px]">
                    {recentTestimonials.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-[#fffafa] transition-colors"
                      >
                        <td className="py-3 pr-3 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <span className="h-8 w-8 rounded-full bg-[#fef2f2] border border-red-100 text-[#dc2626] text-[11px] font-bold flex items-center justify-center shrink-0">
                              {item.initials}
                            </span>
                            <div>
                              <p className="font-semibold text-[#111827] leading-tight">
                                {item.customerName}
                              </p>
                              <p className="text-[11px] font-medium text-[#dc2626]">
                                {item.companyDesignation}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-xs text-zinc-500 whitespace-nowrap">
                          {item.dateReceived}
                        </td>
                        <td className="py-3 px-3 text-xs text-zinc-600 whitespace-nowrap">
                          {projectMap[item.projectId] || 'Workspace'}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                              item.status === 'Published'
                                ? 'bg-[#fff1f2] text-[#b91c1c]'
                                : 'bg-zinc-100 text-zinc-600'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                item.status === 'Published'
                                  ? 'bg-[#dc2626]'
                                  : 'bg-zinc-400'
                              }`}
                            />
                            {item.status}
                          </span>
                        </td>
                        <td className="py-3 pl-3 text-right whitespace-nowrap">
                          <span className="font-semibold text-[#111827] tabular-nums">
                            {item.rating}.0 ★
                          </span>
                          <span className="ml-1.5 text-[11px] text-zinc-400">
                            {item.source}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right Bento Column (3 cols on xl) */}
        <div className="xl:col-span-3 flex flex-col gap-4 sm:gap-5">
          {/* Top-Right Card: Impressions Goal + Crimson SVG Wave + Twin Pill Buttons */}
          <div
            style={{ animationDelay: '160ms' }}
            className="rounded-[24px] bg-white border border-red-100/75 p-5 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] flex-1 flex flex-col justify-between gap-4 animate-hero-card"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-[15px] font-semibold text-[#111827]">
                  Widget Reach
                </h2>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Monthly testimonial impressions
                </p>
              </div>
              <Link
                to="/dashboard/projects"
                aria-label="Open Projects"
                className="h-8 w-8 rounded-full border border-red-100 bg-[#fffafa] text-zinc-600 flex items-center justify-center hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626] transition-all shrink-0"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="text-center pt-1">
              <p className="text-[11px] font-medium text-zinc-400">
                Total Views Across Embeds
              </p>
              <p className="font-[family-name:var(--font-display)] text-[28px] sm:text-[30px] font-semibold tracking-tight text-[#111827] tabular-nums mt-0.5">
                {totalViews.toLocaleString()}
                <span className="text-zinc-400 font-normal">.00</span>
              </p>
            </div>

            {/* Smooth Crimson SVG Area Wave */}
            <div className="relative h-24 w-full overflow-hidden">
              <svg
                viewBox="0 0 260 88"
                preserveAspectRatio="none"
                className="h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="crimsonWaveFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#dc2626" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 64 C22 62, 34 38, 56 38 C78 38, 92 64, 114 58 C134 52, 146 24, 168 26 C188 28, 200 60, 220 52 C238 45, 248 26, 260 22 L260 88 L0 88 Z"
                  fill="url(#crimsonWaveFill)"
                />
                <path
                  d="M0 64 C22 62, 34 38, 56 38 C78 38, 92 64, 114 58 C134 52, 146 24, 168 26 C188 28, 200 60, 220 52 C238 45, 248 26, 260 22"
                  fill="none"
                  stroke="#dc2626"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Dual Action Pill Controls */}
            <div className="rounded-full bg-[#f6f3f3] p-1 grid grid-cols-2 gap-1">
              <Link
                to="/dashboard/testimonials?new=1"
                className="inline-flex items-center justify-center gap-1.5 h-9 rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white text-xs font-semibold shadow-xs hover:brightness-105 transition-all"
              >
                <span>Add Review</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/dashboard/designs"
                className="inline-flex items-center justify-center gap-1.5 h-9 rounded-full bg-white text-[#111827] text-xs font-semibold hover:text-[#dc2626] transition-all shadow-2xs"
              >
                <span>Designs</span>
                <ArrowDownLeft className="h-3.5 w-3.5 text-zinc-400" />
              </Link>
            </div>
          </div>

          {/* Bottom-Right Card: Workspace Capacity + Overlapping Customer Voices */}
          <div
            style={{ animationDelay: '210ms' }}
            className="rounded-[24px] bg-white border border-red-100/75 p-5 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] flex flex-col justify-between gap-4 animate-hero-card"
          >
            <div className="flex items-center gap-3">
              <span className="h-10 w-10 rounded-xl bg-[#fff1f2] border border-red-100 text-[#dc2626] flex items-center justify-center shrink-0">
                <Layers className="h-4.5 w-4.5" />
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-[14px] font-semibold text-[#111827]">
                  Workspace Quota
                </h2>
                <p className="text-[11px] text-zinc-400">
                  {workspace.planMeta.name} plan project allocation
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <p className="font-[family-name:var(--font-display)] text-[28px] font-bold tracking-tight text-[#111827] tabular-nums leading-none">
                {workspace.projects.length}
                <span className="text-zinc-400 font-normal text-xl">
                  /{workspace.planMeta.limits.projects}
                </span>
              </p>
              <Link
                to="/dashboard/billing"
                className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white px-3 py-1 text-[11px] font-semibold shadow-xs hover:brightness-105 transition-all"
              >
                <Sparkles className="h-3 w-3" />
                <span>{workspace.planMeta.name} Plan</span>
              </Link>
            </div>

            {/* Nested Card: Top Customer Reviewers Avatar Stack */}
            <div className="rounded-[18px] bg-[#fcf8f8] border border-red-100/70 p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#111827]">
                    Verified Voices
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    Recent customer reviewers
                  </p>
                </div>
                <Link
                  to="/dashboard/testimonials"
                  aria-label="View customer reviewers"
                  className="h-7 w-7 rounded-full bg-white border border-red-100 text-zinc-600 flex items-center justify-center hover:bg-[#dc2626] hover:text-white transition-all shrink-0"
                >
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <div className="flex items-center -space-x-2">
                  {avatarContributors.map((person, index) => (
                    <span
                      key={person.id}
                      title={`${person.customerName} · ${person.companyDesignation}`}
                      className={`h-9 w-9 rounded-full border-2 border-white text-xs font-bold flex items-center justify-center shadow-xs transition-transform hover:-translate-y-1 cursor-default ${
                        index % 2 === 0
                          ? 'bg-[#fee2e2] text-[#991b1b]'
                          : 'bg-[#111827] text-white'
                      }`}
                    >
                      {person.initials}
                    </span>
                  ))}
                  {extraContributors > 0 && (
                    <Link
                      to="/dashboard/testimonials"
                      className="h-9 w-9 rounded-full border-2 border-white bg-gradient-to-b from-[#ef4444] to-[#dc2626] text-white text-xs font-bold flex items-center justify-center shadow-xs hover:scale-105 transition-transform"
                    >
                      +{extraContributors}
                    </Link>
                  )}
                </div>
                <span className="text-[11px] font-medium text-zinc-500">
                  98% positive
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
