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
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { DashboardPageHeader } from '../components/navigation/DashboardPageHeader';
import { useAuth } from '../hooks/useAuth';
import {
  fetchAllCustomerWorkspace,
  formatShortDate,
  makeInitials,
  PLAN_LIMITS,
} from '../utils/workspaceHelpers';

function buildActivitySeries(testimonials, widgets, period) {
  const now = new Date();
  if (period === 'Quarterly') {
    const quarters = [3, 2, 1, 0].map((offset) => {
      const target = new Date(now.getFullYear(), now.getMonth() - offset * 3, 1);
      const q = Math.floor(target.getMonth() / 3) + 1;
      return {
        label: `Q${q}`,
        year: target.getFullYear(),
        quarter: q,
        reviews: 0,
        widgets: 0,
      };
    });
    for (const t of testimonials) {
      const d = new Date(t.createdAt);
      const q = Math.floor(d.getMonth() / 3) + 1;
      const bucket = quarters.find(
        (b) => b.year === d.getFullYear() && b.quarter === q,
      );
      if (bucket) bucket.reviews += 1;
    }
    for (const w of widgets) {
      const d = new Date(w.createdAt);
      const q = Math.floor(d.getMonth() / 3) + 1;
      const bucket = quarters.find(
        (b) => b.year === d.getFullYear() && b.quarter === q,
      );
      if (bucket) bucket.widgets += 1;
    }
    return quarters.map((q) => ({
      ...q,
      total: q.reviews + q.widgets,
    }));
  }

  const months = [5, 4, 3, 2, 1, 0].map((offset) => {
    const d = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    return {
      label: d.toLocaleDateString('en-US', { month: 'short' }),
      year: d.getFullYear(),
      month: d.getMonth(),
      reviews: 0,
      widgets: 0,
    };
  });

  for (const t of testimonials) {
    const d = new Date(t.createdAt);
    const bucket = months.find(
      (b) => b.year === d.getFullYear() && b.month === d.getMonth(),
    );
    if (bucket) bucket.reviews += 1;
  }
  for (const w of widgets) {
    const d = new Date(w.createdAt);
    const bucket = months.find(
      (b) => b.year === d.getFullYear() && b.month === d.getMonth(),
    );
    if (bucket) bucket.widgets += 1;
  }

  return months.map((m) => ({
    ...m,
    total: m.reviews + m.widgets,
  }));
}

export function DashboardPage() {
  const { user } = useAuth();
  const outletContext = useOutletContext() || {};
  const searchQuery = (outletContext.searchQuery || '').trim().toLowerCase();
  const [period, setPeriod] = useState('Monthly');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [workspace, setWorkspace] = useState({
    profile: null,
    projects: [],
    testimonials: [],
    widgets: [],
  });
  const [activeBarIdx, setActiveBarIdx] = useState(5);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAllCustomerWorkspace();
      setWorkspace({
        profile: data.profile || user,
        projects: data.projects,
        testimonials: data.testimonials,
        widgets: data.widgets,
      });
      if (data.errors.length > 0 && data.projects.length === 0) {
        setError(data.errors[0]);
      }
    } catch (err) {
      setError(err.message || 'Unable to load workspace overview');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const activeUser = workspace.profile || user || {};
  const firstName = (activeUser.name || 'Customer').split(' ')[0];
  const userPlan = (activeUser.plan || 'free').toLowerCase();
  const planLimits = PLAN_LIMITS[userPlan] || PLAN_LIMITS.free;
  const planDisplay = `${userPlan.charAt(0).toUpperCase()}${userPlan.slice(1)} Plan`;

  const publishedTestimonials = workspace.testimonials.filter(
    (t) => t.status === 'published',
  ).length;
  const activeWidgets = workspace.widgets.filter(
    (w) => w.status === 'published',
  ).length;
  const avgRating = workspace.testimonials.length
    ? (
        workspace.testimonials.reduce((sum, t) => sum + Number(t.rating || 5), 0) /
        workspace.testimonials.length
      ).toFixed(1)
    : '0.0';

  const topWidget = useMemo(
    () =>
      workspace.widgets.find((w) => w.status === 'published') ||
      workspace.widgets[0] ||
      null,
    [workspace.widgets],
  );

  const projectMap = useMemo(
    () => Object.fromEntries(workspace.projects.map((p) => [p.id, p.name])),
    [workspace.projects],
  );

  const recentTestimonials = useMemo(() => {
    const base = workspace.testimonials;
    if (!searchQuery) return base.slice(0, 5);
    return base.filter((t) =>
      [
        t.customerName,
        t.content,
        t.customerRole,
        t.company,
        t.status,
        projectMap[t.project] || '',
      ].some((v) => String(v || '').toLowerCase().includes(searchQuery)),
    );
  }, [workspace.testimonials, searchQuery, projectMap]);

  const series = useMemo(
    () => buildActivitySeries(workspace.testimonials, workspace.widgets, period),
    [workspace.testimonials, workspace.widgets, period],
  );

  const safeBarIndex = activeBarIdx % Math.max(series.length, 1);
  const activeBarData = series[safeBarIndex] || { label: '-', total: 0, reviews: 0, widgets: 0 };
  const maxSeriesTotal = Math.max(...series.map((s) => s.total), 1);

  const avatarContributors = workspace.testimonials.slice(0, 4);
  const extraContributors = Math.max(
    0,
    workspace.testimonials.length - avatarContributors.length,
  );

  return (
    <div className="space-y-5 sm:space-y-6 animate-fade-in-up">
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
              <span>{period === 'Monthly' ? 'Last 6 Months' : 'Quarterly View'}</span>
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

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#991b1b]">
          <span>{error}</span>
          <button
            type="button"
            onClick={loadDashboard}
            className="font-semibold underline cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="rounded-[24px] bg-white border border-red-100/75 p-12 text-center text-xs text-zinc-500">
          Loading your Testimonalfy workspace...
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          {/* Left + Center Zone */}
          <div className="xl:col-span-9 flex flex-col gap-4 sm:gap-5">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
              {/* Left Stack */}
              <div className="md:col-span-5 flex flex-col gap-4 sm:gap-5">
                {/* Featured Live Widget Card */}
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
                        Active embedded widget status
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
                        {topWidget
                          ? `${topWidget.name} · ${topWidget.designName}`
                          : 'Create your first widget in Studio'}
                      </p>
                      <p className="font-[family-name:var(--font-display)] text-[26px] sm:text-[28px] font-bold tracking-tight tabular-nums leading-tight mt-0.5">
                        {workspace.widgets.length}{' '}
                        <span className="text-xs font-medium text-red-100/85">
                          WIDGET{workspace.widgets.length === 1 ? '' : 'S'}
                        </span>
                      </p>
                    </div>

                    <div className="relative mt-5 flex items-center justify-between text-[11px] text-red-100/90 font-medium">
                      <span className="tracking-wider tabular-nums font-mono">
                        {topWidget?.publicId
                          ? `•••• ${topWidget.publicId.slice(-8)}`
                          : 'NO PUBLIC ID YET'}
                      </span>
                      <span>
                        {activeWidgets}/{workspace.widgets.length} PUBLISHED
                      </span>
                    </div>
                  </div>
                </div>

                {/* Published Reviews Pill */}
                <div
                  style={{ animationDelay: '90ms' }}
                  className="rounded-[22px] bg-white border border-red-100/75 px-5 py-4 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] flex items-center justify-between gap-3 animate-hero-card"
                >
                  <div>
                    <p className="text-[11px] font-medium text-zinc-400">
                      Published Testimonials
                    </p>
                    <p className="font-[family-name:var(--font-display)] text-[22px] font-bold tracking-tight text-[#111827] tabular-nums mt-0.5">
                      {publishedTestimonials}{' '}
                      <span className="text-sm font-semibold text-zinc-400">
                        / {workspace.testimonials.length} Total
                      </span>
                    </p>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white px-3 py-1 text-[11px] font-semibold shadow-xs shrink-0">
                    {avgRating} ★ Avg
                  </span>
                </div>
              </div>

              {/* Center Card: Workspace Activity Striped Bar Chart */}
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
                        Workspace Activity
                      </h2>
                      <p className="text-[11px] text-zinc-400">
                        Testimonials &amp; widgets created per period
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

                <div className="flex items-stretch gap-3 pt-4">
                  <div className="flex-1 grid grid-flow-col auto-cols-fr items-end gap-2.5 sm:gap-3.5 h-[220px] pt-8 border-b border-red-50/80">
                    {series.map((point, idx) => {
                      const heightPct =
                        point.total === 0
                          ? 14
                          : Math.max(
                              24,
                              Math.round((point.total / maxSeriesTotal) * 100),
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
                                  {point.total} items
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
                    &middot; {activeBarData.reviews} reviews
                  </span>
                  <span className="font-semibold text-[#dc2626]">
                    {activeBarData.widgets} widgets created
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Wide Card: Recent Testimonials Table */}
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
                    Real customer reviews stored under your projects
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
                <div className="py-10 text-center space-y-2.5">
                  <p className="text-xs text-zinc-400">
                    {searchQuery
                      ? `No testimonials match "${searchQuery}".`
                      : workspace.projects.length === 0
                        ? 'Create a project first, then add your customer testimonials.'
                        : 'No testimonials added yet. Add your first customer review.'}
                  </p>
                  <Link
                    to={
                      workspace.projects.length === 0
                        ? '/dashboard/projects?new=1'
                        : '/dashboard/testimonials?new=1'
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#dc2626] text-white px-4 py-1.5 text-xs font-semibold hover:brightness-105"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>
                      {workspace.projects.length === 0
                        ? 'Create Project'
                        : 'Add Testimonial'}
                    </span>
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="border-b border-red-50 text-[11px] font-medium text-zinc-400">
                        <th className="py-2.5 pr-3">Customer</th>
                        <th className="py-2.5 px-3">Added</th>
                        <th className="py-2.5 px-3">Project</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 pl-3 text-right">Rating</th>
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
                                {makeInitials(item.customerName)}
                              </span>
                              <div>
                                <p className="font-semibold text-[#111827] leading-tight">
                                  {item.customerName}
                                </p>
                                <p className="text-[11px] font-medium text-[#dc2626]">
                                  {[item.customerRole, item.company]
                                    .filter(Boolean)
                                    .join(', ') || 'Customer'}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3 text-xs text-zinc-500 whitespace-nowrap">
                            {formatShortDate(item.createdAt)}
                          </td>
                          <td className="py-3 px-3 text-xs text-zinc-600 whitespace-nowrap">
                            {projectMap[item.project] || 'Project'}
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium capitalize ${
                                item.status === 'published'
                                  ? 'bg-[#fff1f2] text-[#b91c1c]'
                                  : 'bg-zinc-100 text-zinc-600'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  item.status === 'published'
                                    ? 'bg-[#dc2626]'
                                    : 'bg-zinc-400'
                                }`}
                              />
                              {item.status}
                            </span>
                          </td>
                          <td className="py-3 pl-3 text-right whitespace-nowrap font-semibold text-[#111827] tabular-nums">
                            {item.rating}.0 ★
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Right Bento Column */}
          <div className="xl:col-span-3 flex flex-col gap-4 sm:gap-5">
            {/* Review Summary + Crimson Wave + Twin Pills */}
            <div
              style={{ animationDelay: '160ms' }}
              className="rounded-[24px] bg-white border border-red-100/75 p-5 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] flex-1 flex flex-col justify-between gap-4 animate-hero-card"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-[15px] font-semibold text-[#111827]">
                    Review Summary
                  </h2>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Collected social proof across sites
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
                  Total Stored Testimonials
                </p>
                <p className="font-[family-name:var(--font-display)] text-[28px] sm:text-[30px] font-semibold tracking-tight text-[#111827] tabular-nums mt-0.5">
                  {workspace.testimonials.length}
                  <span className="text-zinc-400 font-normal text-lg">
                    {' '}
                    reviews
                  </span>
                </p>
              </div>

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

            {/* Workspace Quota + Verified Voices */}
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
                    {planDisplay} project allocation
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <p className="font-[family-name:var(--font-display)] text-[28px] font-bold tracking-tight text-[#111827] tabular-nums leading-none">
                  {workspace.projects.length}
                  <span className="text-zinc-400 font-normal text-xl">
                    /{planLimits.projects}
                  </span>
                </p>
                <Link
                  to="/dashboard/billing"
                  className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white px-3 py-1 text-[11px] font-semibold shadow-xs hover:brightness-105 transition-all"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>{planDisplay}</span>
                </Link>
              </div>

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
                    {avatarContributors.length === 0 ? (
                      <span className="text-[11px] text-zinc-400">
                        No reviewers yet
                      </span>
                    ) : (
                      avatarContributors.map((person, index) => (
                        <span
                          key={person.id}
                          title={person.customerName}
                          className={`h-9 w-9 rounded-full border-2 border-white text-xs font-bold flex items-center justify-center shadow-xs transition-transform hover:-translate-y-1 cursor-default ${
                            index % 2 === 0
                              ? 'bg-[#fee2e2] text-[#991b1b]'
                              : 'bg-[#111827] text-white'
                          }`}
                        >
                          {makeInitials(person.customerName)}
                        </span>
                      ))
                    )}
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
                    {workspace.testimonials.length > 0
                      ? `${avgRating} ★ avg`
                      : 'Empty'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
