import { Info, LayoutGrid } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export function AdminWidgetsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Widget Management
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Platform-wide oversight for customer-published testimonial widgets.
          </p>
        </div>
        <Badge variant="neutral">Backend Endpoint Pending</Badge>
      </div>

      <div className="rounded-[24px] bg-white border border-red-100/90 p-8 sm:p-10 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)] max-w-3xl">
        <div className="flex items-start gap-4">
          <span className="h-12 w-12 rounded-2xl bg-[#fef2f2] border border-red-100 text-[#dc2626] flex items-center justify-center shrink-0">
            <LayoutGrid className="h-6 w-6" />
          </span>
          <div className="space-y-3">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
              Admin Widgets Directory Not Yet Connected
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Widget creation and embed management are currently scoped to
              authenticated customers via{' '}
              <code className="px-1.5 py-0.5 rounded bg-[#fef2f2] text-[#991b1b] text-xs">
                /api/projects/:projectId/widgets
              </code>{' '}
              and{' '}
              <code className="px-1.5 py-0.5 rounded bg-[#fef2f2] text-[#991b1b] text-xs">
                /api/widgets/:id
              </code>
              . A global{' '}
              <code className="px-1.5 py-0.5 rounded bg-[#fef2f2] text-[#991b1b] text-xs">
                GET /api/admin/widgets
              </code>{' '}
              endpoint is not yet implemented.
            </p>
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 px-3.5 py-2.5 text-xs text-zinc-500 flex items-start gap-2">
              <Info className="h-4 w-4 text-[#dc2626] shrink-0 mt-0.5" />
              <span>
                Demo widget entries have been removed so only verified backend
                data is shown across the Admin Panel.
              </span>
            </div>
            <div className="pt-2">
              <Link to="/admin">
                <Button size="sm" className="rounded-full">
                  Back to Admin Overview
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
