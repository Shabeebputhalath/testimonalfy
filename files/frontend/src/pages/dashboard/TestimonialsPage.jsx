import { CheckCircle2, Clock3, MessageSquareQuote, Plus, Star, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Badge, Button } from '../../components/ui';
import { INITIAL_TESTIMONIALS_LIST } from '../../data/dashboardData';

export function TestimonialsPage() {
  const outletContext = useOutletContext() || {};
  const searchQuery = (outletContext.searchQuery || '').trim().toLowerCase();
  const [items, setItems] = useState(INITIAL_TESTIMONIALS_LIST);
  const [statusFilter, setStatusFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState({
    author: '',
    role: '',
    project: 'Acme Cloud',
    design: 'Minimal Card',
    quote: '',
  });

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesStatus =
        statusFilter === 'All' || item.status === statusFilter;
      const matchesSearch =
        !searchQuery ||
        [item.author, item.role, item.quote, item.project, item.design].some(
          (val) => val.toLowerCase().includes(searchQuery),
        );
      return matchesStatus && matchesSearch;
    });
  }, [items, statusFilter, searchQuery]);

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

  function handleCreate(event) {
    event.preventDefault();
    if (!draft.author.trim() || !draft.quote.trim()) return;
    const entry = {
      id: `#TM-${206 + items.length}`,
      author: draft.author.trim(),
      role: draft.role.trim() || 'Verified Customer',
      quote: draft.quote.trim(),
      design: draft.design,
      rating: 5,
      status: 'Published',
      project: draft.project,
    };
    setItems((prev) => [entry, ...prev]);
    setDraft({
      author: '',
      role: '',
      project: 'Acme Cloud',
      design: 'Minimal Card',
      quote: '',
    });
    setModalOpen(false);
  }

  const publishedCount = items.filter((i) => i.status === 'Published').length;
  const pendingCount = items.filter((i) => i.status === 'Pending').length;

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-[26px] font-bold tracking-tight text-[#111827]">
            Testimonials
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
            Review, approve, and assign customer testimonials across projects.
          </p>
        </div>

        <Button size="sm" onClick={() => setModalOpen(true)} className="rounded-xl">
          <Plus className="h-4 w-4" />
          Add Testimonial
        </Button>
      </div>

      {/* Compact Metric Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {[
          {
            label: 'All Testimonials',
            value: String(items.length),
            note: 'Stored in workspace',
            icon: MessageSquareQuote,
            bg: 'bg-[#991b1b]',
          },
          {
            label: 'Published Live',
            value: String(publishedCount),
            note: 'Visible inside active widgets',
            icon: CheckCircle2,
            bg: 'bg-[#dc2626]',
          },
          {
            label: 'Awaiting Review',
            value: String(pendingCount),
            note: 'Ready for quick approval',
            icon: Clock3,
            bg: 'bg-[#ef4444]',
          },
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              style={{ animationDelay: `${40 + idx * 60}ms` }}
              className="rounded-2xl bg-white border border-red-100/80 p-4 sm:p-5 shadow-[0_8px_24px_-16px_rgba(220,38,38,0.14)] animate-hero-card"
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`h-11 w-11 rounded-xl ${kpi.bg} text-white flex items-center justify-center shrink-0`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-zinc-400">
                    {kpi.label}
                  </p>
                  <span className="font-[family-name:var(--font-display)] text-xl font-bold text-[#111827]">
                    {kpi.value}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-zinc-400">{kpi.note}</p>
            </div>
          );
        })}
      </div>

      {/* Table Card Matching Reference Clean Layout */}
      <div className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
            Customer Reviews
          </h2>
          <div className="inline-flex items-center rounded-xl bg-[#fff7f7] border border-red-100 p-1 gap-1">
            {['All', 'Published', 'Pending'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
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

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr className="border-b border-red-50 text-xs font-medium text-zinc-400">
                <th className="py-3 pr-4">Reviewer</th>
                <th className="py-3 px-4">Project</th>
                <th className="py-3 px-4">Quote</th>
                <th className="py-3 px-4">Rating</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 pl-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-red-50/70 text-[13px]">
              {filteredItems.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-[#fffafa] transition-colors"
                >
                  <td className="py-3.5 pr-4 whitespace-nowrap">
                    <div className="font-semibold text-[#111827]">
                      {item.author}
                    </div>
                    <div className="text-[11px] text-zinc-400">{item.role}</div>
                  </td>
                  <td className="py-3.5 px-4 text-zinc-600 whitespace-nowrap">
                    {item.project}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-600 max-w-xs truncate">
                    &ldquo;{item.quote}&rdquo;
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#991b1b]">
                      <Star className="h-3.5 w-3.5 fill-[#dc2626] text-[#dc2626]" />
                      {item.rating}.0
                    </span>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <Badge
                      variant={
                        item.status === 'Published' ? 'brand' : 'neutral'
                      }
                    >
                      {item.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 pl-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleStatus(item.id)}
                      className="text-xs font-semibold text-[#dc2626] hover:text-[#991b1b] transition-colors cursor-pointer"
                    >
                      {item.status === 'Published' ? 'Unpublish' : 'Approve'}
                    </button>
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-8 text-center text-sm text-zinc-400"
                  >
                    No testimonials match your current filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Add testimonial"
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white border border-red-100 shadow-2xl p-6 space-y-4 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
                Add Customer Testimonial
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-zinc-400 hover:bg-red-50 hover:text-[#dc2626] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-zinc-600 mb-1">
                  Author Name
                </label>
                <input
                  type="text"
                  required
                  value={draft.author}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, author: e.target.value }))
                  }
                  placeholder="e.g. Priya Nair"
                  className="w-full h-10 px-3 rounded-xl border border-red-100 bg-[#fffafa] text-sm focus:outline-none focus:border-red-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-600 mb-1">
                  Role & Company
                </label>
                <input
                  type="text"
                  value={draft.role}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, role: e.target.value }))
                  }
                  placeholder="e.g. Growth Lead · FinCraft"
                  className="w-full h-10 px-3 rounded-xl border border-red-100 bg-[#fffafa] text-sm focus:outline-none focus:border-red-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-600 mb-1">
                  Quote
                </label>
                <textarea
                  required
                  rows={3}
                  value={draft.quote}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, quote: e.target.value }))
                  }
                  placeholder="Customer quote text..."
                  className="w-full p-3 rounded-xl border border-red-100 bg-[#fffafa] text-sm focus:outline-none focus:border-red-300"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  Publish Review
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
