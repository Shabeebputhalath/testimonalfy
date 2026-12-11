import { Eye, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { AdminModal } from '../../components/admin/AdminModal';
import { Badge, Button } from '../../components/ui';
import { ADMIN_WIDGETS } from '../../data/adminData';

export function AdminWidgetsPage() {
  const outletContext = useOutletContext() || {};
  const globalSearch = (outletContext.searchQuery || '').trim().toLowerCase();
  const [localSearch, setLocalSearch] = useState('');
  const [designFilter, setDesignFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedWidget, setSelectedWidget] = useState(null);

  const combinedSearch = (localSearch || globalSearch).trim().toLowerCase();

  const designOptions = useMemo(
    () => ['All', ...new Set(ADMIN_WIDGETS.map((w) => w.designType))],
    [],
  );

  const filteredWidgets = useMemo(() => {
    return ADMIN_WIDGETS.filter((widget) => {
      const matchesDesign =
        designFilter === 'All' || widget.designType === designFilter;
      const matchesStatus =
        statusFilter === 'All' || widget.status === statusFilter;
      const matchesSearch =
        !combinedSearch ||
        [widget.name, widget.owner, widget.project, widget.designType].some(
          (v) => v.toLowerCase().includes(combinedSearch),
        );
      return matchesDesign && matchesStatus && matchesSearch;
    });
  }, [combinedSearch, designFilter, statusFilter]);

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Pill Filters Bar */}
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
            placeholder="Search widget or owner..."
            aria-label="Search widgets"
            className="w-full h-10 pl-10 pr-4 rounded-full bg-white border border-red-100/90 text-xs sm:text-[13px] text-[#111827] placeholder:text-zinc-400 focus:outline-none focus:border-red-300 focus:ring-2 focus:ring-[#dc2626]/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={designFilter}
            onChange={(e) => setDesignFilter(e.target.value)}
            aria-label="Filter by design type"
            className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] focus:outline-none focus:border-red-300 cursor-pointer"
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
            className="h-9 px-3.5 rounded-full border border-red-100 bg-white text-xs font-semibold text-[#111827] focus:outline-none focus:border-red-300 cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Published">Published</option>
            <option value="Paused">Paused</option>
            <option value="Draft">Draft</option>
          </select>

          <Badge variant="brand">{filteredWidgets.length} Widgets</Badge>
        </div>
      </div>

      {/* Widgets Table Card */}
      <div className="rounded-[22px] bg-white border border-red-100/90 p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(220,38,38,0.14)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-1 min-w-[740px]">
            <thead>
              <tr className="bg-[#fef2f2] text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                <th className="py-2.5 pl-4 pr-3 rounded-l-xl">Widget Name</th>
                <th className="py-2.5 px-3">Owner</th>
                <th className="py-2.5 px-3">Design Type</th>
                <th className="py-2.5 px-3">Views</th>
                <th className="py-2.5 px-3">Status</th>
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
                  <td className="py-3.5 pl-4 pr-3 whitespace-nowrap">
                    <div className="font-semibold text-[#111827]">
                      {widget.name}
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      {widget.project}
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-zinc-600 whitespace-nowrap">
                    {widget.owner}
                  </td>
                  <td className="py-3.5 px-3 text-zinc-600 whitespace-nowrap">
                    {widget.designType}
                  </td>
                  <td className="py-3.5 px-3 text-zinc-600 tabular-nums whitespace-nowrap">
                    {widget.views}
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
                  <td className="py-3.5 pl-3 pr-4 text-right whitespace-nowrap">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setSelectedWidget(widget)}
                      className="rounded-full border-red-100 text-[#991b1b] hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Details
                    </Button>
                  </td>
                </tr>
              ))}
              {filteredWidgets.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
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

      <AdminModal
        open={Boolean(selectedWidget)}
        title={selectedWidget?.name || ''}
        subtitle={`${selectedWidget?.project || ''} · ${selectedWidget?.owner || ''}`}
        onClose={() => setSelectedWidget(null)}
      >
        {selectedWidget && (
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
              <p className="text-[11px] text-zinc-400">Widget ID</p>
              <p className="font-semibold text-[#111827] mt-0.5">
                {selectedWidget.id}
              </p>
            </div>
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
              <p className="text-[11px] text-zinc-400">Design Preset</p>
              <p className="font-semibold text-[#991b1b] mt-0.5">
                {selectedWidget.designType}
              </p>
            </div>
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
              <p className="text-[11px] text-zinc-400">Total Views</p>
              <p className="font-semibold text-[#111827] mt-0.5">
                {selectedWidget.views}
              </p>
            </div>
            <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3">
              <p className="text-[11px] text-zinc-400">Last Updated</p>
              <p className="font-semibold text-[#111827] mt-0.5">
                {selectedWidget.updatedAt}
              </p>
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
}
