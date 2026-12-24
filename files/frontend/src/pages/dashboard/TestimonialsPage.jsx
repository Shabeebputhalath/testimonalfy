import {
  CheckCircle2,
  Clock3,
  Eye,
  MessageSquareQuote,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { StarRow } from '../../components/marketing/TestimonialCardPreview';
import { Badge, Button, Input } from '../../components/ui';
import { DashboardPageHeader } from '../../components/navigation/DashboardPageHeader';
import { getCustomerWorkspaceData } from '../../data/dashboardData';

const SOURCES = ['Web Form', 'Direct Email', 'G2 Review', 'Twitter / X', 'CSV Import'];

function makeInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

export function TestimonialsPage() {
  const outletContext = useOutletContext() || {};
  const globalSearch = (outletContext.searchQuery || '').trim().toLowerCase();
  const [searchParams, setSearchParams] = useSearchParams();
  const workspace = useMemo(() => getCustomerWorkspaceData(), []);

  const [items, setItems] = useState(workspace.testimonials);
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [ratingFilter, setRatingFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');

  const [formOpen, setFormOpen] = useState(searchParams.get('new') === '1');
  const [editingItem, setEditingItem] = useState(null);
  const [detailItem, setDetailItem] = useState(null);
  const [formState, setFormState] = useState({
    customerName: '',
    customerEmail: '',
    companyDesignation: '',
    projectId: workspace.projects[0]?.id || '',
    rating: 5,
    source: 'Web Form',
    status: 'Published',
    content: '',
  });

  const projectMap = useMemo(
    () =>
      Object.fromEntries(workspace.projects.map((p) => [p.id, p.name])),
    [workspace.projects],
  );

  const searchQuery = (localSearch || globalSearch).trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesStatus =
        statusFilter === 'All' || item.status === statusFilter;
      const matchesRating =
        ratingFilter === 'All' ||
        (ratingFilter === '5' ? item.rating === 5 : item.rating >= 4);
      const matchesSource =
        sourceFilter === 'All' || item.source === sourceFilter;
      const matchesSearch =
        !searchQuery ||
        [
          item.customerName,
          item.customerEmail,
          item.companyDesignation,
          item.content,
          projectMap[item.projectId] || '',
        ].some((val) => val.toLowerCase().includes(searchQuery));
      return matchesStatus && matchesRating && matchesSource && matchesSearch;
    });
  }, [
    items,
    statusFilter,
    ratingFilter,
    sourceFilter,
    searchQuery,
    projectMap,
  ]);

  const publishedCount = items.filter((i) => i.status === 'Published').length;
  const pendingCount = items.filter((i) => i.status === 'Pending').length;
  const avgRating = (
    items.reduce((sum, i) => sum + i.rating, 0) / Math.max(items.length, 1)
  ).toFixed(1);

  function openAddModal() {
    setEditingItem(null);
    setFormState({
      customerName: '',
      customerEmail: '',
      companyDesignation: '',
      projectId: workspace.projects[0]?.id || '',
      rating: 5,
      source: 'Web Form',
      status: 'Published',
      content: '',
    });
    setFormOpen(true);
    if (searchParams.get('new')) {
      searchParams.delete('new');
      setSearchParams(searchParams, { replace: true });
    }
  }

  function openEditModal(item) {
    setEditingItem(item);
    setFormState({
      customerName: item.customerName,
      customerEmail: item.customerEmail,
      companyDesignation: item.companyDesignation,
      projectId: item.projectId,
      rating: item.rating,
      source: item.source,
      status: item.status,
      content: item.content,
    });
    setFormOpen(true);
  }

  function handleSaveTestimonial(event) {
    event.preventDefault();
    if (!formState.customerName.trim() || !formState.content.trim()) return;

    if (editingItem) {
      setItems((prev) =>
        prev.map((row) =>
          row.id === editingItem.id
            ? {
                ...row,
                ...formState,
                initials: makeInitials(formState.customerName),
              }
            : row,
        ),
      );
    } else {
      const created = {
        id: `TM-${220 + items.length}`,
        ...formState,
        rating: Number(formState.rating),
        initials: makeInitials(formState.customerName),
        dateReceived: 'Today',
      };
      setItems((prev) => [created, ...prev]);
    }
    setFormOpen(false);
    setEditingItem(null);
  }

  function toggleStatus(id) {
    setItems((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              status: row.status === 'Published' ? 'Pending' : 'Published',
            }
          : row,
      ),
    );
  }

  function handleDelete(id) {
    setItems((prev) => prev.filter((row) => row.id !== id));
    if (detailItem?.id === id) setDetailItem(null);
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <DashboardPageHeader
        titlePrimary="Customer"
        titleSecondary="Testimonials"
        subtitle="Collect, edit, moderate, and publish verified customer testimonials for your websites."
        actions={
          <>
            <span className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-white border border-red-100/80 text-xs font-medium text-zinc-600 shadow-2xs">
              <Star className="h-3.5 w-3.5 text-[#dc2626]" />
              <span>{avgRating} ★ Average</span>
            </span>
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white text-xs font-semibold shadow-xs hover:brightness-105 transition-all cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Testimonial</span>
            </button>
          </>
        }
      />

      {/* 4 Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {[
          {
            label: 'Total Testimonials',
            value: items.length,
            note: 'Across your projects',
            icon: MessageSquareQuote,
            highlight: false,
          },
          {
            label: 'Published',
            value: publishedCount,
            note: 'Active for widgets',
            icon: CheckCircle2,
            highlight: true,
          },
          {
            label: 'Pending Review',
            value: pendingCount,
            note: 'Awaiting moderation',
            icon: Clock3,
            highlight: false,
          },
          {
            label: 'Average Rating',
            value: `${avgRating} ★`,
            note: 'Across stored quotes',
            icon: Star,
            highlight: false,
          },
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              style={{ animationDelay: `${40 + idx * 50}ms` }}
              className="rounded-[24px] bg-white border border-red-100/75 p-5 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] animate-hero-card"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                    kpi.highlight
                      ? 'bg-gradient-to-br from-[#ef4444] to-[#dc2626] text-white shadow-xs'
                      : 'bg-[#fff1f2] border border-red-100 text-[#dc2626]'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-zinc-400">
                    {kpi.label}
                  </p>
                  <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827] tabular-nums">
                    {kpi.value}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-zinc-400">{kpi.note}</p>
            </div>
          );
        })}
      </div>

      {/* Filters & Search */}
      <div className="rounded-[22px] bg-white border border-red-100/75 p-4 flex flex-wrap items-center justify-between gap-3 shadow-[0_6px_22px_-12px_rgba(17,24,39,0.06)]">
        <div className="relative w-full sm:w-64">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
          />
          <input
            type="search"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search customer, quote, role..."
            aria-label="Search testimonials"
            className="w-full h-9 pl-9 pr-3 rounded-full bg-[#fcf9f9] border border-red-100 text-xs focus:outline-none focus:bg-white focus:border-red-300"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            aria-label="Filter by rating"
            className="h-9 px-3 rounded-xl border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer"
          >
            <option value="All">All Ratings</option>
            <option value="5">5 Stars Only</option>
            <option value="4+">4+ Stars</option>
          </select>

          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            aria-label="Filter by source"
            className="h-9 px-3 rounded-xl border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer"
          >
            <option value="All">All Sources</option>
            {SOURCES.map((src) => (
              <option key={src} value={src}>
                {src}
              </option>
            ))}
          </select>

          <div className="inline-flex items-center rounded-xl bg-[#fff7f7] border border-red-100 p-1 gap-1">
            {['All', 'Published', 'Pending'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  statusFilter === status
                    ? 'bg-[#dc2626] text-white'
                    : 'text-zinc-500 hover:text-[#dc2626]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Table */}
      <div className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="border-b border-red-50 text-xs font-medium text-zinc-400">
                <th className="py-3 pr-4">Customer</th>
                <th className="py-3 px-3">Project &amp; Source</th>
                <th className="py-3 px-3">Testimonial Content</th>
                <th className="py-3 px-3">Rating</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 pl-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-red-50/70 text-[13px]">
              {filteredItems.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-[#fffafa] transition-colors"
                >
                  <td className="py-3.5 pr-4 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <span className="h-8 w-8 rounded-full bg-[#fef2f2] border border-red-100 text-[#991b1b] text-xs font-bold flex items-center justify-center shrink-0">
                        {item.initials}
                      </span>
                      <div>
                        <div className="font-semibold text-[#111827]">
                          {item.customerName}
                        </div>
                        <div className="text-[11px] text-zinc-400">
                          {item.companyDesignation}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <div className="text-xs font-medium text-[#111827]">
                      {projectMap[item.projectId] || 'Workspace'}
                    </div>
                    <div className="text-[11px] text-zinc-400">{item.source}</div>
                  </td>
                  <td className="py-3.5 px-3 text-zinc-600 max-w-xs truncate">
                    &ldquo;{item.content}&rdquo;
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <StarRow rating={item.rating} size="xs" />
                  </td>
                  <td className="py-3.5 px-3 text-zinc-500 text-xs whitespace-nowrap">
                    {item.dateReceived}
                  </td>
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleStatus(item.id)}
                      title="Toggle publish status"
                      className="cursor-pointer"
                    >
                      <Badge
                        variant={
                          item.status === 'Published' ? 'brand' : 'neutral'
                        }
                      >
                        {item.status}
                      </Badge>
                    </button>
                  </td>
                  <td className="py-3.5 pl-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setDetailItem(item)}
                        aria-label={`View ${item.customerName}`}
                        className="p-1.5 rounded-lg text-zinc-500 hover:bg-red-50 hover:text-[#dc2626] cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        aria-label={`Edit ${item.customerName}`}
                        className="p-1.5 rounded-lg text-zinc-500 hover:bg-red-50 hover:text-[#dc2626] cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        aria-label={`Delete ${item.customerName}`}
                        className="p-1.5 rounded-lg text-zinc-500 hover:bg-red-50 hover:text-[#dc2626] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="py-10 text-center text-sm text-zinc-400"
                  >
                    No testimonials match your active search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Testimonial Modal */}
      {formOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingItem ? 'Edit testimonial' : 'Add testimonial'}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setFormOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white border border-red-100 shadow-2xl p-6 space-y-4 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
                {editingItem ? 'Edit Testimonial' : 'Add Customer Testimonial'}
              </h3>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-zinc-400 hover:bg-red-50 hover:text-[#dc2626] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveTestimonial} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Customer Name"
                  required
                  value={formState.customerName}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, customerName: e.target.value }))
                  }
                  placeholder="e.g. Priya Nair"
                />
                <Input
                  label="Customer Email"
                  type="email"
                  value={formState.customerEmail}
                  onChange={(e) =>
                    setFormState((s) => ({
                      ...s,
                      customerEmail: e.target.value,
                    }))
                  }
                  placeholder="priya@company.com"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Company / Designation"
                  value={formState.companyDesignation}
                  onChange={(e) =>
                    setFormState((s) => ({
                      ...s,
                      companyDesignation: e.target.value,
                    }))
                  }
                  placeholder="Growth Lead, FinTrack"
                />
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1.5">
                    Project
                  </label>
                  <select
                    value={formState.projectId}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, projectId: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-lg border border-surface-200 bg-white text-sm"
                  >
                    {workspace.projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1.5">
                    Rating
                  </label>
                  <select
                    value={formState.rating}
                    onChange={(e) =>
                      setFormState((s) => ({
                        ...s,
                        rating: Number(e.target.value),
                      }))
                    }
                    className="w-full h-10 px-3 rounded-lg border border-surface-200 bg-white text-sm"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Stars
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1.5">
                    Source
                  </label>
                  <select
                    value={formState.source}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, source: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-lg border border-surface-200 bg-white text-sm"
                  >
                    {SOURCES.map((src) => (
                      <option key={src} value={src}>
                        {src}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1.5">
                    Status
                  </label>
                  <select
                    value={formState.status}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, status: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-lg border border-surface-200 bg-white text-sm"
                  >
                    <option value="Published">Published</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">
                  Testimonial Content
                </label>
                <textarea
                  required
                  rows={3}
                  value={formState.content}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, content: e.target.value }))
                  }
                  placeholder="Enter verified customer quote..."
                  className="w-full p-3 rounded-lg border border-surface-200 bg-white text-sm focus:outline-none focus:border-brand-600"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFormOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  {editingItem ? 'Save Changes' : 'Add Testimonial'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Testimonial Details Modal */}
      {detailItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={detailItem.customerName}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDetailItem(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white border border-red-100 shadow-2xl p-6 space-y-4 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-[#dc2626] text-white text-xs font-bold flex items-center justify-center">
                  {detailItem.initials}
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                    {detailItem.customerName}
                  </h3>
                  <p className="text-xs text-zinc-400">
                    {detailItem.customerEmail || 'No email provided'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDetailItem(null)}
                aria-label="Close details"
                className="p-1.5 rounded-lg text-zinc-400 hover:bg-red-50 hover:text-[#dc2626] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-xl bg-[#fffafa] border border-red-100 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <StarRow rating={detailItem.rating} />
                <Badge
                  variant={
                    detailItem.status === 'Published' ? 'brand' : 'neutral'
                  }
                >
                  {detailItem.status}
                </Badge>
              </div>
              <p className="text-sm text-[#111827] leading-relaxed">
                &ldquo;{detailItem.content}&rdquo;
              </p>
              <p className="text-xs text-zinc-500">
                {detailItem.companyDesignation} · {detailItem.source} · Received{' '}
                {detailItem.dateReceived}
              </p>
            </div>

            <div className="flex justify-between items-center pt-1">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  toggleStatus(detailItem.id);
                  setDetailItem((prev) =>
                    prev
                      ? {
                          ...prev,
                          status:
                            prev.status === 'Published'
                              ? 'Pending'
                              : 'Published',
                        }
                      : null,
                  );
                }}
              >
                {detailItem.status === 'Published'
                  ? 'Move to Pending'
                  : 'Publish Now'}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDetailItem(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
