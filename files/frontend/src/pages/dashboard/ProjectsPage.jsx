import {
  Blocks,
  Check,
  Code2,
  Copy,
  Eye,
  FolderKanban,
  Gauge,
  Globe,
  MessageSquareQuote,
  Pencil,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  useOutletContext,
  useSearchParams,
} from 'react-router-dom';
import { Badge, Button, Input } from '../../components/ui';
import { DashboardPageHeader } from '../../components/navigation/DashboardPageHeader';
import { getCustomerWorkspaceData } from '../../data/dashboardData';

export function ProjectsPage() {
  const outletContext = useOutletContext() || {};
  const globalSearch = (outletContext.searchQuery || '').trim().toLowerCase();
  const [searchParams, setSearchParams] = useSearchParams();
  const workspace = useMemo(() => getCustomerWorkspaceData(), []);

  const [projects, setProjects] = useState(workspace.projects);
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [copiedId, setCopiedId] = useState(null);

  const [createOpen, setCreateOpen] = useState(searchParams.get('new') === '1');
  const [createForm, setCreateForm] = useState({
    name: '',
    domain: '',
    description: '',
    status: 'Active',
  });

  const [activeProject, setActiveProject] = useState(null);
  const [detailTab, setDetailTab] = useState('overview');
  const [editForm, setEditForm] = useState(null);

  const searchQuery = (localSearch || globalSearch).trim().toLowerCase();
  const projectLimit = workspace.planMeta.limits.projects;
  const activeCount = projects.filter((p) => p.status === 'Active').length;
  const connectedDomains = new Set(projects.map((p) => p.domain)).size;
  const usagePercent = Math.min(
    100,
    Math.round((projects.length / projectLimit) * 100),
  );

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesStatus =
        statusFilter === 'All' || p.status === statusFilter;
      const matchesSearch =
        !searchQuery ||
        [p.name, p.domain, p.description, p.publicKey].some((v) =>
          v.toLowerCase().includes(searchQuery),
        );
      return matchesStatus && matchesSearch;
    });
  }, [projects, statusFilter, searchQuery]);

  function handleCopyKey(id, key) {
    navigator.clipboard?.writeText(key);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  }

  function handleOpenCreate() {
    setCreateOpen(true);
    if (searchParams.get('new')) {
      searchParams.delete('new');
      setSearchParams(searchParams, { replace: true });
    }
  }

  function handleCreateSubmit(event) {
    event.preventDefault();
    if (!createForm.name.trim() || !createForm.domain.trim()) return;
    const slug = createForm.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')
      .slice(0, 6);

    const newProject = {
      id: `PRJ-${410 + projects.length}`,
      ownerId: workspace.user.id,
      name: createForm.name.trim(),
      domain: createForm.domain.trim(),
      description:
        createForm.description.trim() ||
        'Website workspace configured for customer testimonial collection and embeds.',
      publicKey: `tf_${createForm.status === 'Active' ? 'live' : 'draft'}_${slug || 'site'}_${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: 'Today',
      status: createForm.status,
    };

    setProjects((prev) => [newProject, ...prev]);
    setCreateForm({ name: '', domain: '', description: '', status: 'Active' });
    setCreateOpen(false);
  }

  function openProjectModal(project, initialTab = 'overview') {
    setActiveProject(project);
    setDetailTab(initialTab);
    setEditForm({
      name: project.name,
      domain: project.domain,
      description: project.description,
      status: project.status,
    });
  }

  function handleSaveEdit(event) {
    event.preventDefault();
    if (!activeProject || !editForm) return;
    const updated = { ...activeProject, ...editForm };
    setProjects((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p)),
    );
    setActiveProject(updated);
    setDetailTab('overview');
  }

  function getProjectRelations(projectId) {
    const projectWidgets = workspace.widgets.filter(
      (w) => w.projectId === projectId,
    );
    const projectTestimonials = workspace.testimonials.filter(
      (t) => t.projectId === projectId,
    );
    return { projectWidgets, projectTestimonials };
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Page Header */}
      <DashboardPageHeader
        titlePrimary="Website"
        titleSecondary="Projects"
        subtitle="Organize website workspaces, public embed identifiers, and linked widgets across your domains."
        actions={
          <>
            <span className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white border border-red-100/80 text-xs font-medium text-zinc-600 shadow-2xs">
              <Gauge className="h-3.5 w-3.5 text-[#dc2626]" />
              <span>
                {projects.length} / {projectLimit} Quota
              </span>
            </span>
            <button
              type="button"
              onClick={handleOpenCreate}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white text-xs font-semibold shadow-xs hover:brightness-105 transition-all cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Create Project</span>
            </button>
          </>
        }
      />

      {/* 4 Summary Cards Including Plan Limit Usage */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        <div className="rounded-[24px] bg-white border border-red-100/75 p-5 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] animate-hero-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#fff1f2] border border-red-100 text-[#dc2626] flex items-center justify-center shrink-0">
              <FolderKanban className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-zinc-400 font-medium">Total Projects</p>
              <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827] tabular-nums">
                {projects.length}
              </p>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-zinc-400">
            Created under {workspace.user.company}
          </p>
        </div>

        <div className="rounded-[24px] bg-white border border-red-100/75 p-5 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] animate-hero-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#ef4444] to-[#dc2626] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Check className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-zinc-400 font-medium">Active Projects</p>
              <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827] tabular-nums">
                {activeCount}
              </p>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-zinc-400">
            {projects.length - activeCount} currently in draft mode
          </p>
        </div>

        <div className="rounded-[24px] bg-white border border-red-100/75 p-5 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] animate-hero-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#fff1f2] border border-red-100 text-[#b91c1c] flex items-center justify-center shrink-0">
              <Globe className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-zinc-400 font-medium">
                Connected Domains
              </p>
              <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827] tabular-nums">
                {connectedDomains}
              </p>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-zinc-400">
            Ready for embed script verification
          </p>
        </div>

        <div className="rounded-[24px] bg-white border border-red-100/75 p-5 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] animate-hero-card">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="h-10 w-10 rounded-xl bg-[#fff1f2] border border-red-100 text-[#dc2626] flex items-center justify-center shrink-0">
                <Gauge className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-zinc-400 font-medium">Plan Usage</p>
                <p className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  {projects.length} / {projectLimit} Projects
                </p>
              </div>
            </div>
            <Badge variant="brand">{workspace.planMeta.name}</Badge>
          </div>
          <div className="mt-3.5 h-2 w-full rounded-full bg-red-50 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] transition-all duration-500"
              style={{ width: `${usagePercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Search & Status Filters */}
      <div className="rounded-[22px] bg-white border border-red-100/75 p-4 flex flex-wrap items-center justify-between gap-3 shadow-[0_6px_22px_-12px_rgba(17,24,39,0.06)]">
        <div className="relative w-full sm:w-80">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
          />
          <input
            type="search"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search projects by name, domain, or key..."
            aria-label="Search projects"
            className="w-full h-10 pl-10 pr-3 rounded-full bg-[#fcf9f9] border border-red-100 text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-red-300"
          />
        </div>

        <div className="inline-flex items-center rounded-full bg-[#f7f4f4] p-1 gap-1">
          {['All', 'Active', 'Draft'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                statusFilter === status
                  ? 'bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white shadow-xs'
                  : 'text-zinc-500 hover:text-[#dc2626]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredProjects.map((project, idx) => {
          const { projectWidgets, projectTestimonials } = getProjectRelations(
            project.id,
          );
          return (
            <div
              key={project.id}
              style={{ animationDelay: `${40 + idx * 55}ms` }}
              className="rounded-2xl bg-white border border-red-100/80 p-5 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] hover:-translate-y-1 hover:border-red-200 transition-all duration-300 flex flex-col justify-between gap-4 animate-hero-card"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
                      {project.name}
                    </h2>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500 mt-0.5">
                      <Globe className="h-3.5 w-3.5 text-[#dc2626]" />
                      <span>{project.domain}</span>
                    </div>
                  </div>
                  <Badge
                    variant={project.status === 'Active' ? 'brand' : 'neutral'}
                  >
                    {project.status}
                  </Badge>
                </div>

                <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-400">
                  <span>Created {project.createdAt}</span>
                  <button
                    type="button"
                    onClick={() => handleCopyKey(project.id, project.publicKey)}
                    className="inline-flex items-center gap-1 rounded-md bg-[#fff6f6] border border-red-100 px-2 py-0.5 font-mono text-[10.5px] text-[#991b1b] hover:border-red-200 cursor-pointer"
                  >
                    <span>{project.publicKey}</span>
                    {copiedId === project.id ? (
                      <Check className="h-3 w-3 text-[#dc2626]" />
                    ) : (
                      <Copy className="h-3 w-3 text-zinc-400" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-red-50 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 text-xs text-zinc-600">
                  <span className="inline-flex items-center gap-1">
                    <Blocks className="h-3.5 w-3.5 text-[#dc2626]" />
                    <strong>{projectWidgets.length}</strong> widgets
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageSquareQuote className="h-3.5 w-3.5 text-[#dc2626]" />
                    <strong>{projectTestimonials.length}</strong> reviews
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openProjectModal(project, 'edit')}
                    aria-label={`Edit ${project.name}`}
                    className="p-1.5 rounded-lg border border-red-100 text-zinc-500 hover:bg-red-50 hover:text-[#dc2626] cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => openProjectModal(project, 'overview')}
                    className="rounded-xl border-red-100 text-[#991b1b] hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Details
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="rounded-2xl bg-white border border-red-100/80 py-12 text-center text-sm text-zinc-400">
          No projects match the active search or filter.
        </div>
      )}

      {/* Create Project Modal */}
      {createOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Create project"
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setCreateOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white border border-red-100 shadow-2xl p-6 space-y-4 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
                Create Website Project
              </h3>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-zinc-400 hover:bg-red-50 hover:text-[#dc2626] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3.5">
              <Input
                label="Project Name"
                required
                value={createForm.name}
                onChange={(e) =>
                  setCreateForm((s) => ({ ...s, name: e.target.value }))
                }
                placeholder="e.g. Velocity Marketing"
              />
              <Input
                label="Website Domain"
                required
                value={createForm.domain}
                onChange={(e) =>
                  setCreateForm((s) => ({ ...s, domain: e.target.value }))
                }
                placeholder="e.g. velocity.app"
              />
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">
                  Project Description
                </label>
                <textarea
                  rows={2}
                  value={createForm.description}
                  onChange={(e) =>
                    setCreateForm((s) => ({
                      ...s,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Describe where testimonials will be collected and embedded..."
                  className="w-full p-3 rounded-lg border border-surface-200 bg-white text-sm focus:outline-none focus:border-brand-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">
                  Initial Status
                </label>
                <select
                  value={createForm.status}
                  onChange={(e) =>
                    setCreateForm((s) => ({ ...s, status: e.target.value }))
                  }
                  className="w-full h-10 px-3 rounded-lg border border-surface-200 bg-white text-sm focus:outline-none focus:border-brand-600"
                >
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCreateOpen(false)}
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

      {/* Project Details & Edit Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.name}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-white border border-red-100 shadow-2xl overflow-hidden animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-red-50 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
                  {activeProject.name}
                </h3>
                <p className="text-xs text-zinc-400">
                  {activeProject.domain} · {activeProject.publicKey}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-zinc-400 hover:bg-red-50 hover:text-[#dc2626] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="px-6 pt-3 border-b border-red-50 flex items-center gap-2">
              {[
                { id: 'overview', label: 'Details & Embed' },
                { id: 'edit', label: 'Edit Project' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDetailTab(tab.id)}
                  className={`px-3 py-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                    detailTab === tab.id
                      ? 'border-[#dc2626] text-[#991b1b]'
                      : 'border-transparent text-zinc-400 hover:text-[#111827]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6 max-h-[70vh] overflow-y-auto space-y-5">
              {detailTab === 'overview' ? (
                <>
                  {(() => {
                    const { projectWidgets, projectTestimonials } =
                      getProjectRelations(activeProject.id);
                    const embedTag = `<script src="https://cdn.testimonalfy.app/embed.js" data-project="${activeProject.publicKey}" async></script>`;
                    return (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3.5">
                            <p className="text-zinc-400">Website Domain</p>
                            <p className="font-semibold text-[#111827] mt-1">
                              {activeProject.domain}
                            </p>
                          </div>
                          <div className="rounded-xl bg-[#fffafa] border border-red-100/80 p-3.5">
                            <p className="text-zinc-400">
                              Created Date &amp; Status
                            </p>
                            <p className="font-semibold text-[#111827] mt-1">
                              {activeProject.createdAt} · {activeProject.status}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-[#111827]">
                            Project Description
                          </p>
                          <p className="text-xs text-zinc-600 leading-relaxed">
                            {activeProject.description}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <p className="text-xs font-semibold text-[#111827]">
                              Associated Widgets ({projectWidgets.length})
                            </p>
                            <div className="space-y-1.5">
                              {projectWidgets.map((w) => (
                                <div
                                  key={w.id}
                                  className="rounded-xl border border-red-100/70 bg-[#fffafa] px-3 py-2 flex items-center justify-between text-xs"
                                >
                                  <span className="font-medium text-[#111827]">
                                    {w.name}
                                  </span>
                                  <Badge
                                    variant={
                                      w.status === 'Published'
                                        ? 'brand'
                                        : 'neutral'
                                    }
                                  >
                                    {w.status}
                                  </Badge>
                                </div>
                              ))}
                              {projectWidgets.length === 0 && (
                                <p className="text-xs text-zinc-400">
                                  No widgets linked yet.
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <p className="text-xs font-semibold text-[#111827]">
                              Associated Testimonials ({projectTestimonials.length})
                            </p>
                            <div className="space-y-1.5">
                              {projectTestimonials.map((t) => (
                                <div
                                  key={t.id}
                                  className="rounded-xl border border-red-100/70 bg-[#fffafa] px-3 py-2 flex items-center justify-between text-xs"
                                >
                                  <span className="font-medium text-[#111827]">
                                    {t.customerName}
                                  </span>
                                  <span className="font-semibold text-[#991b1b]">
                                    {t.rating}.0 ★
                                  </span>
                                </div>
                              ))}
                              {projectTestimonials.length === 0 && (
                                <p className="text-xs text-zinc-400">
                                  No testimonials linked yet.
                                </p>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="rounded-xl bg-[#fff6f6] border border-red-100 p-4 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111827]">
                              <Code2 className="h-3.5 w-3.5 text-[#dc2626]" />
                              Embed Installation Guidance
                            </span>
                            <Button
                              size="sm"
                              variant="secondary"
                              onClick={() =>
                                handleCopyKey('modal-embed', embedTag)
                              }
                            >
                              {copiedId === 'modal-embed' ? 'Copied' : 'Copy'}
                            </Button>
                          </div>
                          <p className="text-[11px] text-zinc-500">
                            Paste this script before &lt;/body&gt; on{' '}
                            <strong>{activeProject.domain}</strong> once
                            external embed integration is enabled.
                          </p>
                          <pre className="rounded-lg bg-white border border-red-100 p-2.5 text-[11px] font-mono text-[#991b1b] overflow-x-auto">
                            {embedTag}
                          </pre>
                        </div>
                      </>
                    );
                  })()}
                </>
              ) : (
                editForm && (
                  <form onSubmit={handleSaveEdit} className="space-y-3.5">
                    <Input
                      label="Project Name"
                      required
                      value={editForm.name}
                      onChange={(e) =>
                        setEditForm((f) => ({ ...f, name: e.target.value }))
                      }
                    />
                    <Input
                      label="Connected Domain"
                      required
                      value={editForm.domain}
                      onChange={(e) =>
                        setEditForm((f) => ({ ...f, domain: e.target.value }))
                      }
                    />
                    <div>
                      <label className="block text-sm font-medium text-ink-700 mb-1.5">
                        Description
                      </label>
                      <textarea
                        rows={3}
                        value={editForm.description}
                        onChange={(e) =>
                          setEditForm((f) => ({
                            ...f,
                            description: e.target.value,
                          }))
                        }
                        className="w-full p-3 rounded-lg border border-surface-200 bg-white text-sm focus:outline-none focus:border-brand-600"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-ink-700 mb-1.5">
                        Status
                      </label>
                      <select
                        value={editForm.status}
                        onChange={(e) =>
                          setEditForm((f) => ({ ...f, status: e.target.value }))
                        }
                        className="w-full h-10 px-3 rounded-lg border border-surface-200 bg-white text-sm focus:outline-none focus:border-brand-600"
                      >
                        <option value="Active">Active</option>
                        <option value="Draft">Draft</option>
                      </select>
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDetailTab('overview')}
                      >
                        Cancel
                      </Button>
                      <Button type="submit" size="sm">
                        Save Changes
                      </Button>
                    </div>
                  </form>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
