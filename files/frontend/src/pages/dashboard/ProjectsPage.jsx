import {
  Check,
  Copy,
  Eye,
  FolderKanban,
  Globe,
  Plus,
  TrendingUp,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Badge, Button } from '../../components/ui';
import { INITIAL_PROJECTS } from '../../data/dashboardData';

export function ProjectsPage() {
  const outletContext = useOutletContext() || {};
  const searchQuery = (outletContext.searchQuery || '').trim().toLowerCase();
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [copiedId, setCopiedId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [formState, setFormState] = useState({ name: '', domain: '' });

  const filteredProjects = useMemo(() => {
    if (!searchQuery) return projects;
    return projects.filter((p) =>
      [p.name, p.domain, p.id, p.publicKey].some((v) =>
        v.toLowerCase().includes(searchQuery),
      ),
    );
  }, [projects, searchQuery]);

  function handleCopyKey(id, key) {
    navigator.clipboard?.writeText(key);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  }

  function handleCreateProject(event) {
    event.preventDefault();
    if (!formState.name.trim() || !formState.domain.trim()) return;
    const slug = formState.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')
      .slice(0, 6);
    const created = {
      id: `PRJ-${1041 + projects.length}`,
      name: formState.name.trim(),
      domain: formState.domain.trim(),
      publicKey: `tf_live_${slug || 'site'}_${Math.floor(1000 + Math.random() * 9000)}`,
      testimonialsCount: 0,
      widgetsCount: 1,
      monthlyViews: '0',
      status: 'Active',
    };
    setProjects((prev) => [created, ...prev]);
    setFormState({ name: '', domain: '' });
    setModalOpen(false);
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-[26px] font-bold tracking-tight text-[#111827]">
            Projects
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
            Manage website workspaces and public embed keys.
          </p>
        </div>
        <Button size="sm" onClick={() => setModalOpen(true)} className="rounded-xl">
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Compact Top Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {[
          {
            label: 'Total Workspaces',
            value: String(projects.length),
            note: 'Connected website domains',
            icon: FolderKanban,
            bg: 'bg-[#991b1b]',
          },
          {
            label: 'Active Domains',
            value: String(projects.filter((p) => p.status === 'Active').length),
            note: 'Verified embed keys live',
            icon: Globe,
            bg: 'bg-[#dc2626]',
          },
          {
            label: 'Monthly Impressions',
            value: '42.8k',
            note: 'Across all active sites',
            icon: Eye,
            bg: 'bg-[#ef4444]',
          },
        ].map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              style={{ animationDelay: `${50 + idx * 60}ms` }}
              className="rounded-2xl bg-white border border-red-100/80 p-4 sm:p-5 shadow-[0_8px_24px_-16px_rgba(220,38,38,0.14)] hover:-translate-y-1 transition-all duration-300 animate-hero-card"
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`h-11 w-11 rounded-xl ${card.bg} text-white flex items-center justify-center shrink-0`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-zinc-400">
                    {card.label}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-[family-name:var(--font-display)] text-xl font-bold text-[#111827]">
                      {card.value}
                    </span>
                    <TrendingUp className="h-3.5 w-3.5 text-[#dc2626]" />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-zinc-400">{card.note}</p>
            </div>
          );
        })}
      </div>

      {/* Clean Reference-Style Projects Table */}
      <div className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)]">
        <div className="flex items-center justify-between gap-3 pb-4">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
            Connected Websites
          </h2>
          <span className="text-xs text-zinc-400">
            {filteredProjects.length} projects
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-red-50 text-xs font-medium text-zinc-400">
                <th className="py-3 pr-4">Project Name</th>
                <th className="py-3 px-4">Domain</th>
                <th className="py-3 px-4">Public Embed Key</th>
                <th className="py-3 px-4">Reviews</th>
                <th className="py-3 px-4">Monthly Views</th>
                <th className="py-3 pl-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-red-50/70 text-[13px]">
              {filteredProjects.map((project) => (
                <tr
                  key={project.id}
                  className="hover:bg-[#fffafa] transition-colors"
                >
                  <td className="py-3.5 pr-4 font-semibold text-[#111827] whitespace-nowrap">
                    {project.name}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-500 whitespace-nowrap">
                    {project.domain}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleCopyKey(project.id, project.publicKey)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#fff6f6] border border-red-100 px-2.5 py-1 text-xs font-mono text-[#991b1b] hover:border-red-200 transition-colors cursor-pointer"
                    >
                      <span>{project.publicKey}</span>
                      {copiedId === project.id ? (
                        <Check className="h-3 w-3 text-[#dc2626]" />
                      ) : (
                        <Copy className="h-3 w-3 text-zinc-400" />
                      )}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-zinc-600 tabular-nums">
                    {project.testimonialsCount}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-600 tabular-nums">
                    {project.monthlyViews}
                  </td>
                  <td className="py-3.5 pl-4 text-right whitespace-nowrap">
                    <Badge
                      variant={
                        project.status === 'Active' ? 'brand' : 'neutral'
                      }
                    >
                      {project.status}
                    </Badge>
                  </td>
                </tr>
              ))}
              {filteredProjects.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-8 text-center text-sm text-zinc-400"
                  >
                    No projects match &ldquo;{searchQuery}&rdquo;.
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
          aria-label="Create project"
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white border border-red-100 shadow-2xl p-6 space-y-4 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
                New Project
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
            <form onSubmit={handleCreateProject} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-zinc-600 mb-1">
                  Project Name
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, name: e.target.value }))
                  }
                  placeholder="e.g. Velocity Marketing"
                  className="w-full h-10 px-3 rounded-xl border border-red-100 bg-[#fffafa] text-sm focus:outline-none focus:border-red-300"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-600 mb-1">
                  Website Domain
                </label>
                <input
                  type="text"
                  required
                  value={formState.domain}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, domain: e.target.value }))
                  }
                  placeholder="e.g. velocity.app"
                  className="w-full h-10 px-3 rounded-xl border border-red-100 bg-[#fffafa] text-sm focus:outline-none focus:border-red-300"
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
                  Create Project
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
