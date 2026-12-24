import { Activity, Calendar } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  AdminPairedBarChart,
  AdminRingBudgetChart,
  AdminWidgetUsageChart,
} from '../../components/admin/AdminCharts';
import { Badge } from '../../components/ui';
import {
  getAdminMetricsSummary,
  PLATFORM_ACTIVITY_LOGS,
  PLATFORM_TIME_SERIES,
} from '../../data/adminData';

const RANGE_LABELS = {
  '30d': 'Last 30 Days',
  '90d': 'Last 90 Days',
  '12m': 'Last 12 Months',
};

export function AdminReportsPage() {
  const [dateRange, setDateRange] = useState('12m');
  const summary = useMemo(() => getAdminMetricsSummary(), []);
  const series = PLATFORM_TIME_SERIES[dateRange] || PLATFORM_TIME_SERIES['12m'];
  const latestPoint = series[series.length - 1];
  const newSignupsSum = series.reduce((sum, pt) => sum + pt.newSignups, 0);

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Date-Range Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 rounded-full bg-white border border-red-100 p-1">
          <Calendar className="h-3.5 w-3.5 text-[#dc2626] ml-2.5 mr-1" />
          {[
            { id: '30d', label: 'Last 30 Days' },
            { id: '90d', label: 'Last 90 Days' },
            { id: '12m', label: 'Last 12 Months' },
          ].map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setDateRange(option.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                dateRange === option.id
                  ? 'bg-[#dc2626] text-white shadow-xs'
                  : 'text-zinc-500 hover:text-[#dc2626]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <Badge variant="brand">
          Window: {RANGE_LABELS[dateRange]} (Sample Analytics)
        </Badge>
      </div>

      {/* Period Telemetry KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'New Registrations (Window)',
            value: newSignupsSum,
            note: `Total base: ${summary.totalUsers} accounts`,
          },
          {
            label: 'Widget Creations',
            value: latestPoint.widgets,
            note: `${latestPoint.publishedWidgets} published live`,
          },
          {
            label: 'Cumulative Widget Views',
            value: latestPoint.views.toLocaleString(),
            note: 'Verified across customer embeds',
          },
          {
            label: 'MRR Trajectory',
            value: `₹${latestPoint.mrr.toLocaleString('en-IN')}`,
            note: `${summary.activeProSubscriptions} Pro · ${summary.activeStudioSubscriptions} Studio`,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-[20px] bg-white border border-red-100/90 p-4 shadow-2xs"
          >
            <p className="text-[11px] font-medium text-zinc-400">{item.label}</p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827] tabular-nums">
              {item.value}
            </p>
            <p className="mt-1.5 text-[11px] text-[#dc2626]">{item.note}</p>
          </div>
        ))}
      </div>

      {/* Row 1: User & Widget Growth + Plan Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.68fr_1fr] gap-5">
        <AdminPairedBarChart
          range={dateRange}
          onRangeChange={setDateRange}
          title="User growth & widget creation"
        />
        <AdminRingBudgetChart
          title="Plan distribution"
          linkTo="/admin/subscriptions"
        />
      </div>

      {/* Row 2: Subscription Revenue Growth + Widget Design Popularity + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <AdminPairedBarChart
          range={dateRange}
          title="Subscription growth (MRR)"
          metricPair="revenue"
        />

        <AdminWidgetUsageChart />

        <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
              Platform activity
            </h2>
            <Activity className="h-4 w-4 text-[#dc2626]" />
          </div>
          <div className="space-y-2.5">
            {PLATFORM_ACTIVITY_LOGS.map((act) => (
              <div
                key={act.id}
                className="rounded-xl bg-[#fffafa] border border-red-100/70 px-3 py-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#111827]">
                    {act.title}
                  </p>
                  <span className="text-[10px] text-zinc-400 shrink-0">
                    {act.time}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-500 mt-0.5">{act.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
