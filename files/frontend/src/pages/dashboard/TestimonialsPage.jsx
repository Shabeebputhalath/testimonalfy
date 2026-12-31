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
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Link,
  useOutletContext,
  useSearchParams,
} from 'react-router-dom';
import { StarRow } from '../../components/marketing/TestimonialCardPreview';
import { DashboardPageHeader } from '../../components/navigation/DashboardPageHeader';
import { Badge, Button, Input } from '../../components/ui';
import { testimonialService } from '../../services/testimonialService';
import {
  fetchAllCustomerWorkspace,
  formatShortDate,
  makeInitials,
} from '../../utils/workspaceHelpers';

const EMPTY_FORM = {
  customerName: '',
  customerEmail: '',
  customerRole: '',
  company: '',
  avatarUrl: '',
  projectId: '',
  rating: 5,
  status: 'published',
  content: '',
};

export function TestimonialsPage() {
  const outletContext = useOutletContext() || {};
  const globalSearch = (outletContext.searchQuery || '').trim().toLowerCase();
  const [searchParams, setSearchParams] = useSearchParams();

  const [projects, setProjects] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [localSearch, setLocalSearch] = useState('');
  const [projectFilter, setProjectFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [ratingFilter, setRatingFilter] = useState('All');

  const [formOpen, setFormOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [detailItem, setDetailItem] = useState(null);
  const [formState, setFormState] = useState(EMPTY_FORM);

  const loadWorkspace = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAllCustomerWorkspace();
      setProjects(data.projects);
      setItems(data.testimonials);
      if (data.errors.length > 0 && data.projects.length === 0) {
        setError(data.errors[0]);
      }
      if (searchParams.get('new') === '1' && data.projects.length > 0) {
        setEditingItem(null);
        setFormState({ ...EMPTY_FORM, projectId: data.projects[0].id });
        setFormOpen(true);
        searchParams.delete('new');
        setSearchParams(searchParams, { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Unable to load testimonials');
    } finally {
      setLoading(false);
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    loadWorkspace();
  }, [loadWorkspace]);

  const projectMap = useMemo(
    () => Object.fromEntries(projects.map((p) => [p.id, p.name])),
    [projects],
  );

  const searchQuery = (localSearch || globalSearch).trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesProject =
        projectFilter === 'All' || item.project === projectFilter;
      const matchesStatus =
        statusFilter === 'All' || item.status === statusFilter;
      const matchesRating =
        ratingFilter === 'All' ||
        (ratingFilter === '5' ? item.rating === 5 : item.rating >= 4);
      const matchesSearch =
        !searchQuery ||
        [
          item.customerName,
          item.customerEmail,
          item.customerRole,
          item.company,
          item.content,
          projectMap[item.project] || '',
        ].some((val) => String(val || '').toLowerCase().includes(searchQuery));
      return matchesProject && matchesStatus && matchesRating && matchesSearch;
    });
  }, [
    items,
    projectFilter,
    statusFilter,
    ratingFilter,
    searchQuery,
    projectMap,
  ]);

  const publishedCount = items.filter((t) => t.status === 'published').length;
  const pendingCount = items.filter((t) => t.status === 'pending').length;
  const avgRating = items.length
    ? (
        items.reduce((sum, t) => sum + Number(t.rating || 5), 0) / items.length
      ).toFixed(1)
    : '0.0';

  function showSuccess(msg) {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 2800);
  }

  function openAddModal() {
    setFormError('');
    setEditingItem(null);
    setFormState({
      ...EMPTY_FORM,
      projectId: projects[0]?.id || '',
    });
    setFormOpen(true);
  }

  function openEditModal(item) {
    setFormError('');
    setEditingItem(item);
    setFormState({
      customerName: item.customerName || '',
      customerEmail: item.customerEmail || '',
      customerRole: item.customerRole || '',
      company: item.company || '',
      avatarUrl: item.avatarUrl || '',
      projectId: item.project || projects[0]?.id || '',
      rating: item.rating || 5,
      status: item.status || 'published',
      content: item.content || '',
    });
    setFormOpen(true);
  }

  async function handleSaveTestimonial(event) {
    event.preventDefault();
    setFormError('');

    const customerName = formState.customerName.trim();
    const content = formState.content.trim();

    if (customerName.length < 2) {
      setFormError('Customer name must be at least 2 characters long.');
      return;
    }
    if (content.length < 5) {
      setFormError('Testimonial content must be at least 5 characters long.');
      return;
    }

    const payload = {
      customerName,
      customerEmail: formState.customerEmail.trim(),
      customerRole: formState.customerRole.trim(),
      company: formState.company.trim(),
      avatarUrl: formState.avatarUrl.trim(),
      rating: Number(formState.rating),
      status: formState.status,
      content,
    };

    setSubmitting(true);
    try {
      if (editingItem) {
        const res = await testimonialService.updateTestimonial(
          editingItem.id,
          payload,
        );
        if (res?.testimonial) {
          setItems((prev) =>
            prev.map((row) =>
              row.id === editingItem.id ? res.testimonial : row,
            ),
          );
          if (detailItem?.id === editingItem.id) {
            setDetailItem(res.testimonial);
          }
        }
        showSuccess('Testimonial updated successfully.');
      } else {
        if (!formState.projectId) {
          setFormError('Please select a project first.');
          setSubmitting(false);
          return;
        }
        const res = await testimonialService.createTestimonial(
          formState.projectId,
          payload,
        );
        if (res?.testimonial) {
          setItems((prev) => [res.testimonial, ...prev]);
        }
        showSuccess('Testimonial added successfully.');
      }
      setFormOpen(false);
      setEditingItem(null);
    } catch (err) {
      setFormError(err.message || 'Unable to save testimonial');
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleStatus(item) {
    const nextStatus = item.status === 'published' ? 'pending' : 'published';
    setError('');
    try {
      const res = await testimonialService.updateTestimonial(item.id, {
        status: nextStatus,
      });
      if (res?.testimonial) {
        setItems((prev) =>
          prev.map((row) => (row.id === item.id ? res.testimonial : row)),
        );
        if (detailItem?.id === item.id) {
          setDetailItem(res.testimonial);
        }
      }
      showSuccess(`Updated status to ${nextStatus}.`);
    } catch (err) {
      setError(err.message || 'Unable to update testimonial status');
    }
  }

  async function handleDelete(item) {
    if (
      !window.confirm(
        `Delete testimonial from "${item.customerName}"? This cannot be undone.`,
      )
    ) {
      return;
    }

    setError('');
    try {
      await testimonialService.deleteTestimonial(item.id);
      setItems((prev) => prev.filter((row) => row.id !== item.id));
      if (detailItem?.id === item.id) setDetailItem(null);
      showSuccess('Testimonial deleted.');
    } catch (err) {
      setError(err.message || 'Unable to delete testimonial');
    }
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <DashboardPageHeader
        titlePrimary="Customer"
        titleSecondary="Testimonials"
        subtitle="Collect, edit, moderate, and publish verified customer testimonials across your projects."
        actions={
          <>
            <span className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-white border border-red-100/80 text-xs font-medium text-zinc-600 shadow-2xs">
              <Star className="h-3.5 w-3.5 text-[#dc2626]" />
              <span>{avgRating} ★ Average</span>
            </span>
            <button
              type="button"
              disabled={projects.length === 0}
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white text-xs font-semibold shadow-xs hover:brightness-105 disabled:opacity-50 transition-all cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Testimonial</span>
            </button>
          </>
        }
      />

      {feedback && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-medium text-emerald-700">
          {feedback}
        </div>
      )}

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 flex items-center justify-between text-xs text-[#991b1b]">
          <span>{error}</span>
          <button
            type="button"
            onClick={loadWorkspace}
            className="font-semibold underline cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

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
            note: 'Eligible for public embeds',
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
            placeholder="Search customer, quote, company..."
            aria-label="Search testimonials"
            className="w-full h-9 pl-9 pr-3 rounded-full bg-[#fcf9f9] border border-red-100 text-xs focus:outline-none focus:bg-white focus:border-red-300"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            aria-label="Filter by project"
            className="h-9 px-3 rounded-xl border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer"
          >
            <option value="All">All Projects</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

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

          <div className="inline-flex items-center rounded-xl bg-[#fff7f7] border border-red-100 p-1 gap-1">
            {['All', 'published', 'pending', 'hidden'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#dc2626] text-white'
                    : 'text-zinc-500 hover:text-[#dc2626]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Table */}
      <div className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)]">
        {loading ? (
          <div className="py-12 text-center text-sm text-zinc-400">
            Loading testimonials...
          </div>
        ) : projects.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <p className="text-sm text-zinc-400">
              You need at least one project before adding testimonials.
            </p>
            <Link
              to="/dashboard/projects?new=1"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#dc2626] text-white px-4 py-2 text-xs font-semibold"
            >
              <Plus className="h-3.5 w-3.5" />
              Create First Project
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="border-b border-red-50 text-xs font-medium text-zinc-400">
                  <th className="py-3 pr-4">Customer</th>
                  <th className="py-3 px-3">Project</th>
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
                          {makeInitials(item.customerName)}
                        </span>
                        <div>
                          <div className="font-semibold text-[#111827]">
                            {item.customerName}
                          </div>
                          <div className="text-[11px] text-zinc-400">
                            {[item.customerRole, item.company]
                              .filter(Boolean)
                              .join(', ') || 'Customer'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap text-xs font-medium text-[#111827]">
                      {projectMap[item.project] || 'Project'}
                    </td>
                    <td className="py-3.5 px-3 text-zinc-600 max-w-xs truncate">
                      &ldquo;{item.content}&rdquo;
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <StarRow rating={item.rating} size="xs" />
                    </td>
                    <td className="py-3.5 px-3 text-zinc-500 text-xs whitespace-nowrap">
                      {formatShortDate(item.createdAt)}
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => toggleStatus(item)}
                        title="Toggle published / pending"
                        className="cursor-pointer capitalize"
                      >
                        <Badge
                          variant={
                            item.status === 'published' ? 'brand' : 'neutral'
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
                          onClick={() => handleDelete(item)}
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
                      {items.length === 0
                        ? 'No testimonials created yet. Click Add Testimonial to get started.'
                        : 'No testimonials match your active search or filters.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Testimonial Modal */}
      {formOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingItem ? 'Edit testimonial' : 'Add testimonial'}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => !submitting && setFormOpen(false)}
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
                disabled={submitting}
                onClick={() => setFormOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-zinc-400 hover:bg-red-50 hover:text-[#dc2626] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {formError && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-[#b91c1c]">
                {formError}
              </div>
            )}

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
                  label="Role / Title"
                  value={formState.customerRole}
                  onChange={(e) =>
                    setFormState((s) => ({
                      ...s,
                      customerRole: e.target.value,
                    }))
                  }
                  placeholder="Head of Growth"
                />
                <Input
                  label="Company"
                  value={formState.company}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, company: e.target.value }))
                  }
                  placeholder="FinTrack"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Avatar URL (optional)"
                  value={formState.avatarUrl}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, avatarUrl: e.target.value }))
                  }
                  placeholder="https://example.com/avatar.jpg"
                />
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1.5">
                    Project
                  </label>
                  <select
                    disabled={Boolean(editingItem)}
                    value={formState.projectId}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, projectId: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-lg border border-surface-200 bg-white text-sm disabled:bg-zinc-50 disabled:text-zinc-500"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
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
                    Status
                  </label>
                  <select
                    value={formState.status}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, status: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-lg border border-surface-200 bg-white text-sm"
                  >
                    <option value="published">Published</option>
                    <option value="pending">Pending</option>
                    <option value="hidden">Hidden</option>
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
                  disabled={submitting}
                  onClick={() => setFormOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm" isLoading={submitting}>
                  {editingItem ? 'Save Changes' : 'Add Testimonial'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Details Modal */}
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
                  {makeInitials(detailItem.customerName)}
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
                    detailItem.status === 'published' ? 'brand' : 'neutral'
                  }
                >
                  {detailItem.status}
                </Badge>
              </div>
              <p className="text-sm text-[#111827] leading-relaxed">
                &ldquo;{detailItem.content}&rdquo;
              </p>
              <p className="text-xs text-zinc-500">
                {[detailItem.customerRole, detailItem.company]
                  .filter(Boolean)
                  .join(', ') || 'Customer'}{' '}
                &middot; {projectMap[detailItem.project] || 'Project'} &middot;{' '}
                {formatShortDate(detailItem.createdAt)}
              </p>
            </div>

            <div className="flex justify-between items-center pt-1">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => toggleStatus(detailItem)}
              >
                {detailItem.status === 'published'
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
