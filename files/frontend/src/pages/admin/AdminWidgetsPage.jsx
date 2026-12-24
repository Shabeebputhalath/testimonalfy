import { Eye, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { AdminModal } from '../../components/admin/AdminModal';
import { Badge, Button } from '../../components/ui';
import { WidgetDesignPreview } from '../../components/widgets/WidgetDesignPreview';
import {
  enrichAdminWidgets,
  getAdminMetricsSummary,
} from '../../data/adminData';

export function AdminWidgetsPage() {
  const outletContext = useOutletContext() || {};
  const globalSearch = (outletContext.searchQuery || '').trim().toLowerCase();

  const summary = useMemo(() => getAdminMetricsSummary(), []);
  const widgets = useMemo(() => enrichAdminWidgets(), []);

  const [localSearch, setLocalSearch] = useState('');
  const [designFilter, setDesignFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedWidget, setSelectedWidget] = useState(null);

  const combinedSearch = (localSearch || globalSearch).trim().toLowerCase();

  const designOptions = useMemo(
    () => ['All', ...new Set(widgets.map((w) => w.designName))],
    [widgets],
  );

  const filteredWidgets = useMemo(() => {
    return widgets.filter((widget) => {
      const matchesDesign =
        designFilter === 'All' || widget.designName === designFilter;
      const matchesStatus =
        statusFilter === 'All' || widget.status === statusFilter;
      const matchesSearch =
        !combinedSearch ||
        [
          widget.name,
          widget.ownerName,
          widget.projectName,
          widget.designName,
        ].some((v) => v.toLowerCase().includes(combinedSearch));
      return matchesDesign && matchesStatus && matchesSearch;
    });
  }, [widgets, combinedSearch, designFilter, statusFilter]);

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* 5 Widget KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {[
          { label: 'Total Widgets', value: summary.totalWidgets },
          { label: 'Published', value: summary.publishedWidgets },
          { label: 'Draft', value: summary.draftWidgets },
          { label: 'Paused', value: summary.pausedWidgets },
          {
            label: 'Total Widget Views',
            value: summary.totalWidgetViews.toLocaleString(),
          },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-[20px] bg-white border border-red-100/90 p-4 shadow-2xs"
          >
            <p className="text-[11px] font-medium text-zinc-400">
              {card.label}
            </p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827] tabular-nums">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
          />
          <input
            type="search"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search widget, owner, or project..."
            aria-label="Search widgets"
            className="w-full h-10 pl-10 pr-4 rounded-full bg-white border border-red-100/90 text-xs sm:text-[13px] text-[#111827] placeholder:text-zinc-400 focus:outline-none focus:border-red-300"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={designFilter}
            onChange={(e) => setDesignFilter(e.target.value)}
            aria-label="Filter by design type"
            className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer"
          >
            {designOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt === 'All' ? 'All Design Types' : opt}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by widget status"
            className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
            <option value="Paused">Paused</option>
          </select>
        </div>
      </div>

      {/* Widgets Table */}
      <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-1 min-w-[840px]">
            <thead>
              <tr className="bg-[#fef2f2] text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                <th className="py-2.5 pl-4 pr-3 rounded-l-xl">Widget Name</th>
                <th className="py-2.5 px-3">Owner</th>
                <th className="py-2.5 px-3">Project</th>
                <th className="py-2.5 px-3">Design Type</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Views</th>
                <th className="py-2.5 px-3">Created</th>
                <th className="py-2.5 pl-3 pr-4 rounded-r-xl text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {filteredWidgets.map((widget) => (
                <tr
                  key={widget.id}
                  className="hover:bg-[#fffafa] transition-colors"
                >
                  <td className="py-3.5 pl-4 pr-3 font-semibold text-[#111827] whitespace-nowrap">
                    {widget.name}
                  </td>
                  <td className="py-3.5 px-3 text-zinc-600 whitespace-nowrap">
                    {widget.ownerName}
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <div className="font-medium text-[#111827]">
                      {widget.projectName}
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      {widget.projectDomain}
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-zinc-600 whitespace-nowrap">
                    {widget.designName}
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <Badge
                      variant={
                        widget.status === 'Published' ? 'brand' : 'neutral'
                      }
                    >
                      {widget.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-3 text-[#111827] font-semibold tabular-nums whitespace-nowrap">
                    {widget.views.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-3 text-zinc-500 tabular-nums whitespace-nowrap">
                    {widget.createdAt}
                  </td>
                  <td className="py-3.5 pl-3 pr-4 text-right whitespace-nowrap">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setSelectedWidget(widget)}
                      className="rounded-full border-red-100 text-[#991b1b] hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Preview &amp; Details
                    </Button>
                  </td>
                </tr>
              ))}
              {filteredWidgets.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="py-10 text-center text-sm text-zinc-400"
                  >
                    No widgets match the active filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Widget Details & Live Visual Preview Modal */}
      <AdminModal
        open={Boolean(selectedWidget)}
        title={selectedWidget?.name || ''}
        subtitle={`${selectedWidget?.projectName || ''} · Owner: ${selectedWidget?.ownerName || ''}`}
        onClose={() => setSelectedWidget(null)}
      >
        {selectedWidget && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
                <p className="text-zinc-400">Design Type</p>
                <p className="font-semibold text-[#991b1b] mt-0.5">
                  {selectedWidget.designName}
                </p>
              </div>
              <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
                <p className="text-zinc-400">Publication &amp; Views</p>
                <p className="font-semibold text-[#111827] mt-0.5">
                  {selectedWidget.status} ·{' '}
                  {selectedWidget.views.toLocaleString()} views
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[#fff7f7] border border-red-100 p-4">
              <WidgetDesignPreview
                designId={selectedWidget.designId}
                testimonials={selectedWidget.testimonials}
                config={selectedWidget.config}
                compact
              />
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
}
