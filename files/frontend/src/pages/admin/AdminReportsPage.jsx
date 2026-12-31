import { AlertCircle, BarChart3, Info, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AdminRingBudgetChart } from '../../components/admin/AdminCharts';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { adminService } from '../../services/adminService';

export function AdminReportsPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    adminUsers: 0,
    customerUsers: 0,
    usersByPlan: { free: 0, pro: 0, studio: 0 },
  });

  const loadReports = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await adminService.getDashboard();
      if (response.stats) {
        setStats(response.stats);
      }
    } catch (err) {
      setError(err.message || 'Unable to load admin reports.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const activeRate = stats.totalUsers
    ? Math.round((stats.activeUsers / stats.totalUsers) * 100)
    : 0;
  const paidCount =
    (stats.usersByPlan?.pro || 0) + (stats.usersByPlan?.studio || 0);
  const paidConversion = stats.totalUsers
    ? Math.round((paidCount / stats.totalUsers) * 100)
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Platform Reports
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Verified account ratios and subscription tier distribution from
            MongoDB Atlas.
          </p>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={loadReports}
          disabled={loading}
          className="rounded-full border-red-100 self-start sm:self-auto"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh Metrics
        </Button>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 flex items-center justify-between gap-3"
        >
          <span className="inline-flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </span>
          <Button variant="secondary" size="sm" onClick={loadReports}>
            Retry
          </Button>
        </div>
      )}

      {/* Real Highlight KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            label: 'Total Registered Accounts',
            value: loading ? '—' : stats.totalUsers.toLocaleString(),
            note: `${stats.customerUsers} customers · ${stats.adminUsers} admins`,
          },
          {
            label: 'Active Account Rate',
            value: loading ? '—' : `${activeRate}%`,
            note: `${stats.activeUsers} active vs ${stats.inactiveUsers} inactive`,
          },
          {
            label: 'Paid Tier Conversion',
            value: loading ? '—' : `${paidConversion}%`,
            note: `${paidCount} accounts on Pro or Studio`,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-[22px] bg-white border border-red-100/90 p-5 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)]"
          >
            <p className="text-xs font-medium text-zinc-500">{item.label}</p>
            <p className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-extrabold text-[#111827] tabular-nums">
              {item.value}
            </p>
            <p className="mt-1.5 text-[11px] text-[#dc2626]">{item.note}</p>
          </div>
        ))}
      </div>

      {/* Plan Distribution Ring + Unavailable Time-Series Notice */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-5">
        <AdminRingBudgetChart
          title="Live Plan Distribution"
          linkTo="/admin/subscriptions"
          usersByPlan={stats.usersByPlan}
          totalUsers={stats.totalUsers}
        />

        <div className="rounded-[22px] bg-white border border-red-100/90 p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="h-9 w-9 rounded-full bg-[#fef2f2] border border-red-100 text-[#dc2626] flex items-center justify-center">
                <BarChart3 className="h-4 w-4" />
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-[#111827]">
                Widget &amp; MRR Time-Series Analytics
              </h2>
            </div>
            <Badge variant="neutral">Pending Backend API</Badge>
          </div>

          <p className="text-sm text-zinc-600 leading-relaxed">
            Historical monthly time-series reports for widget impressions,
            design popularity, and recurring revenue require dedicated admin
            aggregation endpoints that are not yet implemented in the backend.
          </p>

          <div className="rounded-xl bg-[#fffafa] border border-red-100/80 px-4 py-3 text-xs text-zinc-500 flex items-center gap-2">
            <Info className="h-4 w-4 text-[#dc2626] shrink-0" />
            All metrics shown on this page are live values from{' '}
            <code className="px-1 py-0.5 rounded bg-red-50 text-[#991b1b]">
              GET /api/admin/dashboard
            </code>
            .
          </div>
        </div>
      </div>
    </div>
  );
}
