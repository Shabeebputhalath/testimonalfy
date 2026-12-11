import { Calendar, Layers } from 'lucide-react';
import { useState } from 'react';
import {
  AdminGoalProgressCard,
  AdminPairedBarChart,
  AdminRingBudgetChart,
} from '../../components/admin/AdminCharts';
import { Badge } from '../../components/ui';
import { ADMIN_WIDGET_USAGE_BY_DESIGN } from '../../data/adminData';

const RANGE_LABELS = {
  '30d': 'Last 30 Days',
  '90d': 'Last 90 Days',
  '12m': 'Last 12 Months',
};

export function AdminReportsPage() {
  const [dateRange, setDateRange] = useState('12m');

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Toolbar Header & Date-Range Pill Filter */}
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
          Showing {RANGE_LABELS[dateRange]} (Sample Telemetry)
        </Badge>
      </div>

      {/* Analytics Split Row */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.68fr_1fr] gap-5">
        <AdminPairedBarChart
          range={dateRange}
          onRangeChange={setDateRange}
          title="User & widget growth"
        />
        <AdminRingBudgetChart
          title="Subscription mix"
          linkTo="/admin/subscriptions"
        />
      </div>

      {/* Widget Usage Breakdown + Targets */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.68fr_1fr] gap-5">
        <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="h-9 w-9 rounded-full bg-[#fef2f2] border border-red-100 text-[#dc2626] flex items-center justify-center">
                <Layers className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
                  Widget usage by design style
                </h2>
                <p className="text-xs text-zinc-400">
                  Active published widgets across customer websites
                </p>
              </div>
            </div>
            <Badge variant="brand">6,145 Total</Badge>
          </div>

          <div className="space-y-3.5 pt-1">
            {ADMIN_WIDGET_USAGE_BY_DESIGN.map((row) => (
              <div key={row.design} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs sm:text-[13px]">
                  <span className="font-semibold text-[#111827]">
                    {row.design}
                  </span>
                  <span className="text-zinc-500 tabular-nums">
                    <strong className="text-[#111827]">
                      {row.activeCount.toLocaleString()}
                    </strong>{' '}
                    ({row.sharePercent}%)
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-red-50 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#b91c1c] to-[#ef4444] transition-all duration-500"
                    style={{ width: `${row.sharePercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <AdminGoalProgressCard />
      </div>
    </div>
  );
}
