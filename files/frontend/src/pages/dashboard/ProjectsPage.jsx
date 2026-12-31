import {
  ArrowRight,
  Blocks,
  CheckCircle2,
  Code2,
  Eye,
  FolderKanban,
  Gauge,
  Globe,
  Layers,
  MessageSquareQuote,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Link,
  useOutletContext,
  useSearchParams,
} from 'react-router-dom';
import { DashboardPageHeader } from '../../components/navigation/DashboardPageHeader';
import { Badge, Button } from '../../components/ui';
import { useAuth } from '../../hooks/useAuth';
import { projectService } from '../../services/projectService';
import {
  fetchAllCustomerWorkspace,
  formatShortDate,
  normalizeWebsiteUrlInput,
  PLAN_LIMITS,
} from '../../utils/workspaceHelpers';

export function ProjectsPage() {
  const { user } = useAuth();
  const outletContext = useOutletContext() || {};
  const globalSearch = (outletContext.searchQuery || '').trim().toLowerCase();
  const [searchParams, setSearchParams] = useSearchParams();
  const panelRef = useRef(null);

  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [widgets, setWidgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [localSearch, setLocalSearch] = useState('');
  const [createOpen, setCreateOpen] = useState(searchParams.get('new') === '1');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [createForm, setCreateForm] = useState({
    name: '',
    websiteUrl: '',
    description: '',
  });

  const [activeProject, setActiveProject] = useState(null);
  const [detailTab, setDetailTab] = useState('overview');
  const [editForm, setEditForm] = useState(null);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAllCustomerWorkspace();
      setProjects(data.projects);
      setTestimonials(data.testimonials);
      setWidgets(data.widgets);
      if (data.errors.length > 0 && data.projects.length === 0) {
        setError(data.errors[0]);
      }
    } catch (err) {
      setError(err.message || 'Unable to load projects');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  useEffect(() => {
    if (!createOpen && !activeProject) return undefined;
    function handleEscape(event) {
      if (event.key === 'Escape' && !submitting) {
        setCreateOpen(false);
        setActiveProject(null);
      }
    }
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [createOpen, activeProject, submitting]);

  const userPlan = (user?.plan || 'free').toLowerCase();
  const projectLimit = (PLAN_LIMITS[userPlan] || PLAN_LIMITS.free).projects;
  const planDisplay = `${userPlan.charAt(0).toUpperCase()}${userPlan.slice(1)}`;
  const searchQuery = (localSearch || globalSearch).trim().toLowerCase();
  const usagePercent = Math.min(
    100,
    Math.round((projects.length / Math.max(projectLimit, 1)) * 100),
  );

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (!searchQuery) return true;
      return [p.name, p.websiteUrl, p.description].some((v) =>
        String(v || '').toLowerCase().includes(searchQuery),
      );
    });
  }, [projects, searchQuery]);

  function getProjectRelations(projectId) {
    return {
      projectWidgets: widgets.filter((w) => w.project === projectId),
      projectTestimonials: testimonials.filter((t) => t.project === projectId),
    };
  }

  function showSuccess(msg) {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 2800);
  }

  function scrollPanelIntoView() {
    setTimeout(() => {
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 40);
  }

  function handleOpenCreate() {
    setFormError('');
    setActiveProject(null);
    setCreateOpen(true);
    if (searchParams.get('new')) {
      searchParams.delete('new');
      setSearchParams(searchParams, { replace: true });
    }
    scrollPanelIntoView();
  }

  async function handleCreateSubmit(event) {
    event.preventDefault();
    setFormError('');
    const name = createForm.name.trim();
    const websiteUrl = normalizeWebsiteUrlInput(createForm.websiteUrl);
    const description = createForm.description.trim();

    if (name.length < 2) {
      setFormError('Project name must be at least 2 characters long.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await projectService.createProject({
        name,
        websiteUrl,
        description,
      });
      if (response?.project) {
        setProjects((prev) => [response.project, ...prev]);
      }
      setCreateForm({ name: '', websiteUrl: '', description: '' });
      setCreateOpen(false);
      showSuccess('Project created successfully.');
    } catch (err) {
      setFormError(err.message || 'Unable to create project');
    } finally {
      setSubmitting(false);
    }
  }

  function openProjectPanel(project, initialTab = 'overview') {
    setFormError('');
    setCreateOpen(false);
    setActiveProject(project);
    setDetailTab(initialTab);
    setEditForm({
      name: project.name,
      websiteUrl: project.websiteUrl,
      description: project.description || '',
    });
    scrollPanelIntoView();
  }

  async function handleSaveEdit(event) {
    event.preventDefault();
    if (!activeProject || !editForm) return;
    setFormError('');
    setSubmitting(true);

    try {
      const response = await projectService.updateProject(activeProject.id, {
        name: editForm.name.trim(),
        websiteUrl: normalizeWebsiteUrlInput(editForm.websiteUrl),
        description: editForm.description.trim(),
      });
      if (response?.project) {
        setProjects((prev) =>
          prev.map((p) => (p.id === activeProject.id ? response.project : p)),
        );
        setActiveProject(response.project);
      }
      setDetailTab('overview');
      showSuccess('Project updated successfully.');
    } catch (err) {
      setFormError(err.message || 'Unable to update project');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteProject(project) {
    if (
      !window.confirm(
        `Delete project "${project.name}"? This cannot be undone.`,
      )
    ) {
      return;
    }

    setError('');
    try {
      await projectService.deleteProject(project.id);
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
      if (activeProject?.id === project.id) {
        setActiveProject(null);
      }
      showSuccess(`Deleted project "${project.name}".`);
    } catch (err) {
      setError(err.message || 'Unable to delete project');
    }
  }

  const previewName = createForm.name.trim() || 'Velocity Marketing';
  const previewUrl =
    normalizeWebsiteUrlInput(createForm.websiteUrl) || 'https://velocity.app';
  const previewDescription =
    createForm.description.trim() ||
    'Collect verified customer testimonials and embed polished review widgets on your landing pages.';

  return (
    <div className="space-y-6 animate-fade-in-up">
      <DashboardPageHeader
        titlePrimary="Website"
        titleSecondary="Projects"
        subtitle="Create and manage website workspaces connected to your Testimonalfy account."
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
              onClick={() =>
                createOpen ? setCreateOpen(false) : handleOpenCreate()
              }
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white text-xs font-semibold shadow-xs hover:brightness-105 transition-all cursor-pointer"
            >
              {createOpen ? (
                <>
                  <X className="h-3.5 w-3.5" />
                  <span>Close Form</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>Create Project</span>
                </>
              )}
            </button>
          </>
        }
      />

      {feedback && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-medium text-emerald-700 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 flex items-center justify-between text-xs text-[#991b1b]">
          <span>{error}</span>
          <button
            type="button"
            onClick={loadProjects}
            className="font-semibold underline cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Normal Inline Premium Create Project Workspace Panel (No Blur Modal) */}
      {createOpen && (
        <section
          ref={panelRef}
          aria-label="Create website project"
          className="rounded-[28px] bg-white border border-red-100/90 shadow-[0_22px_55px_-22px_rgba(220,38,38,0.22)] overflow-hidden animate-fade-in-up"
        >
          {/* Crisp Crimson-Washed Header */}
          <div className="px-6 sm:px-7 py-5 bg-gradient-to-r from-[#fff5f5] via-white to-[#fffafa] border-b border-red-100/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-[#ef4444] to-[#b91c1c] text-white flex items-center justify-center shadow-[0_10px_22px_-8px_rgba(220,38,38,0.6)] shrink-0">
                <FolderKanban className="h-5 w-5" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#dc2626]">
                  <Sparkles className="h-3 w-3" />
                  <span>New Website Workspace</span>
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#111827] leading-tight">
                  Create Website Project
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white border border-red-100 px-3 py-1 text-[11px] font-semibold text-zinc-600">
                <span>
                  {projects.length} of {projectLimit} slots used
                </span>
              </span>
              <button
                type="button"
                disabled={submitting}
                onClick={() => setCreateOpen(false)}
                aria-label="Close create project panel"
                className="h-9 w-9 rounded-full border border-red-100 bg-white text-zinc-500 hover:bg-red-50 hover:text-[#dc2626] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.95fr]">
            {/* Form Column */}
            <form
              onSubmit={handleCreateSubmit}
              className="p-6 sm:p-7 space-y-5"
            >
              {formError && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-[#b91c1c]">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="create-project-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-500"
                  >
                    Project Name
                  </label>
                  <div className="relative flex items-center">
                    <Layers
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 h-4 w-4 text-zinc-400"
                    />
                    <input
                      id="create-project-name"
                      type="text"
                      required
                      value={createForm.name}
                      onChange={(e) =>
                        setCreateForm((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="e.g. Velocity Marketing"
                      className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#fffafa] border border-red-100 text-sm text-[#111827] placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-[#dc2626] focus:ring-2 focus:ring-red-100 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="create-project-url"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-500"
                  >
                    Website URL
                  </label>
                  <div className="relative flex items-center">
                    <Globe
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#dc2626]"
                    />
                    <input
                      id="create-project-url"
                      type="text"
                      required
                      value={createForm.websiteUrl}
                      onChange={(e) =>
                        setCreateForm((s) => ({
                          ...s,
                          websiteUrl: e.target.value,
                        }))
                      }
                      placeholder="https://velocity.app"
                      className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#fffafa] border border-red-100 text-sm text-[#111827] placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-[#dc2626] focus:ring-2 focus:ring-red-100 transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="create-project-desc"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-500"
                >
                  Project Description
                </label>
                <textarea
                  id="create-project-desc"
                  rows={3}
                  value={createForm.description}
                  onChange={(e) =>
                    setCreateForm((s) => ({
                      ...s,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Describe where testimonials will be collected and embedded..."
                  className="w-full p-3.5 rounded-xl bg-[#fffafa] border border-red-100 text-sm text-[#111827] placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-[#dc2626] focus:ring-2 focus:ring-red-100 transition-all resize-none"
                />
              </div>

              <div className="pt-2 border-t border-red-50 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] text-zinc-400">
                  Projects scope your testimonials and live embed widgets cleanly.
                </span>
                <div className="flex items-center gap-2.5 ml-auto">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    disabled={submitting}
                    onClick={() => setCreateOpen(false)}
                    className="rounded-xl border-red-100"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    size="sm"
                    isLoading={submitting}
                    className="rounded-xl bg-gradient-to-b from-[#ef4444] via-[#dc2626] to-[#991b1b] shadow-[0_10px_22px_-8px_rgba(185,28,28,0.55)] px-5"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Create Project
                  </Button>
                </div>
              </div>
            </form>

            {/* Right Live Workspace Preview Stage */}
            <div className="bg-[#fff7f7] border-t lg:border-t-0 lg:border-l border-red-100/80 p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#991b1b]">
                  Live Workspace Preview
                </p>

                <div className="rounded-2xl bg-white border border-red-100/90 p-5 shadow-[0_12px_30px_-18px_rgba(220,38,38,0.2)] space-y-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827] truncate">
                        {previewName}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-zinc-500 mt-0.5 truncate">
                        <Globe className="h-3.5 w-3.5 text-[#dc2626] shrink-0" />
                        <span className="truncate">{previewUrl}</span>
                      </div>
                    </div>
                    <Badge variant="brand">Connected</Badge>
                  </div>

                  <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2">
                    {previewDescription}
                  </p>

                  <div className="pt-3 border-t border-red-50 flex items-center justify-between text-[11px] text-zinc-500">
                    <span className="inline-flex items-center gap-1">
                      <Blocks className="h-3.5 w-3.5 text-[#dc2626]" />
                      <strong>0</strong> widgets
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageSquareQuote className="h-3.5 w-3.5 text-[#dc2626]" />
                      <strong>0</strong> reviews
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-white/85 border border-red-100/80 px-4 py-3 space-y-1.5">
                <p className="text-[11px] font-semibold text-[#111827]">
                  Ready right after creation:
                </p>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-500">
                  <span>1. Add testimonials</span>
                  <ArrowRight className="h-3 w-3 text-[#dc2626]" />
                  <span>2. Pick widget design</span>
                  <ArrowRight className="h-3 w-3 text-[#dc2626]" />
                  <span>3. Copy embed code</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Normal Inline Project Inspector & Editor Panel (No Blur Modal) */}
      {activeProject && (
        <section
          ref={panelRef}
          aria-label={activeProject.name}
          className="rounded-[28px] bg-white border border-red-100/90 shadow-[0_22px_55px_-22px_rgba(220,38,38,0.2)] overflow-hidden animate-fade-in-up"
        >
          <div className="px-6 sm:px-7 py-5 bg-gradient-to-r from-[#fff5f5] via-white to-[#fffafa] border-b border-red-100/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="h-11 w-11 rounded-2xl bg-[#fef2f2] border border-red-100 text-[#dc2626] flex items-center justify-center shrink-0">
                <Globe className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h2 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#111827] truncate">
                  {activeProject.name}
                </h2>
                <p className="text-xs text-zinc-500 truncate">
                  {activeProject.websiteUrl}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="inline-flex items-center rounded-full bg-[#fef2f2] border border-red-100 p-1">
                {[
                  { id: 'overview', label: 'Details & Widgets' },
                  { id: 'edit', label: 'Edit Project' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setFormError('');
                      setDetailTab(tab.id);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      detailTab === tab.id
                        ? 'bg-[#dc2626] text-white shadow-xs'
                        : 'text-zinc-600 hover:text-[#991b1b]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={submitting}
                onClick={() => setActiveProject(null)}
                aria-label="Close project panel"
                className="h-9 w-9 rounded-full border border-red-100 bg-white text-zinc-500 hover:bg-red-50 hover:text-[#dc2626] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-7 space-y-5">
            {formError && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-[#b91c1c]">
                {formError}
              </div>
            )}

            {detailTab === 'overview' ? (
              (() => {
                const { projectWidgets, projectTestimonials } =
                  getProjectRelations(activeProject.id);
                return (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
                      <div className="rounded-2xl bg-[#fffafa] border border-red-100/80 p-4">
                        <p className="text-zinc-400">Website URL</p>
                        <p className="font-semibold text-[#111827] mt-1 break-all">
                          {activeProject.websiteUrl}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-[#fffafa] border border-red-100/80 p-4">
                        <p className="text-zinc-400">Created Date</p>
                        <p className="font-semibold text-[#111827] mt-1">
                          {formatShortDate(activeProject.createdAt)}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-[#fffafa] border border-red-100/80 p-4">
                        <p className="text-zinc-400">Project Description</p>
                        <p className="text-zinc-600 mt-1 leading-relaxed">
                          {activeProject.description || 'No description provided.'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl border border-red-100/80 p-4 space-y-2.5">
                        <p className="text-xs font-semibold text-[#111827]">
                          Associated Widgets ({projectWidgets.length})
                        </p>
                        <div className="space-y-1.5">
                          {projectWidgets.map((w) => (
                            <div
                              key={w.id}
                              className="rounded-xl border border-red-100/70 bg-[#fffafa] px-3 py-2 flex items-center justify-between text-xs"
                            >
                              <span className="font-medium text-[#111827] truncate">
                                {w.name}
                              </span>
                              <Badge
                                variant={
                                  w.status === 'published' ? 'brand' : 'neutral'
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

                      <div className="rounded-2xl border border-red-100/80 p-4 space-y-2.5">
                        <p className="text-xs font-semibold text-[#111827]">
                          Associated Testimonials ({projectTestimonials.length})
                        </p>
                        <div className="space-y-1.5">
                          {projectTestimonials.map((t) => (
                            <div
                              key={t.id}
                              className="rounded-xl border border-red-100/70 bg-[#fffafa] px-3 py-2 flex items-center justify-between text-xs"
                            >
                              <span className="font-medium text-[#111827] truncate">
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

                    <div className="rounded-2xl bg-[#fff6f6] border border-red-100 p-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111827]">
                          <Code2 className="h-3.5 w-3.5 text-[#dc2626]" />
                          Widget Embed Snippets
                        </span>
                        <p className="text-[11px] text-zinc-500">
                          Generate and copy each widget&apos;s live{' '}
                          <code>embed.js</code> HTML snippet inside Widget
                          Studio.
                        </p>
                      </div>
                      <Link
                        to={`/dashboard/widgets?project=${activeProject.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#dc2626] text-white px-4 py-2 text-xs font-semibold hover:brightness-105 shadow-xs"
                      >
                        Open Widget Studio
                      </Link>
                    </div>
                  </div>
                );
              })()
            ) : (
              editForm && (
                <form onSubmit={handleSaveEdit} className="space-y-4 max-w-2xl">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        Project Name
                      </label>
                      <input
                        type="text"
                        required
                        value={editForm.name}
                        onChange={(e) =>
                          setEditForm((f) => ({ ...f, name: e.target.value }))
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#fffafa] border border-red-100 text-sm text-[#111827] focus:outline-none focus:bg-white focus:border-[#dc2626] focus:ring-2 focus:ring-red-100 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        Website URL
                      </label>
                      <input
                        type="text"
                        required
                        value={editForm.websiteUrl}
                        onChange={(e) =>
                          setEditForm((f) => ({
                            ...f,
                            websiteUrl: e.target.value,
                          }))
                        }
                        className="w-full h-11 px-3.5 rounded-xl bg-[#fffafa] border border-red-100 text-sm text-[#111827] focus:outline-none focus:bg-white focus:border-[#dc2626] focus:ring-2 focus:ring-red-100 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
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
                      className="w-full p-3.5 rounded-xl bg-[#fffafa] border border-red-100 text-sm text-[#111827] focus:outline-none focus:bg-white focus:border-[#dc2626] focus:ring-2 focus:ring-red-100 transition-all resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap justify-between items-center gap-3 pt-2 border-t border-red-50">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="text-[#dc2626] hover:bg-red-50 rounded-xl"
                      onClick={() => handleDeleteProject(activeProject)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete Project
                    </Button>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        disabled={submitting}
                        onClick={() => setDetailTab('overview')}
                        className="rounded-xl border-red-100"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        size="sm"
                        isLoading={submitting}
                        className="rounded-xl bg-gradient-to-b from-[#ef4444] via-[#dc2626] to-[#991b1b]"
                      >
                        Save Changes
                      </Button>
                    </div>
                  </div>
                </form>
              )
            )}
          </div>
        </section>
      )}

      {/* 4 Summary Cards */}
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
            Owned by {user?.name || 'your account'}
          </p>
        </div>

        <div className="rounded-[24px] bg-white border border-red-100/75 p-5 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] animate-hero-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#ef4444] to-[#dc2626] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Blocks className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-zinc-400 font-medium">Linked Widgets</p>
              <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827] tabular-nums">
                {widgets.length}
              </p>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-zinc-400">
            Across all your projects
          </p>
        </div>

        <div className="rounded-[24px] bg-white border border-red-100/75 p-5 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] animate-hero-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#fff1f2] border border-red-100 text-[#b91c1c] flex items-center justify-center shrink-0">
              <MessageSquareQuote className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-zinc-400 font-medium">
                Stored Testimonials
              </p>
              <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827] tabular-nums">
                {testimonials.length}
              </p>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-zinc-400">
            Ready to showcase in widgets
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
            <Badge variant="brand">{planDisplay}</Badge>
          </div>
          <div className="mt-3.5 h-2 w-full rounded-full bg-red-50 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] transition-all duration-500"
              style={{ width: `${usagePercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="rounded-[22px] bg-white border border-red-100/75 p-4 flex flex-wrap items-center justify-between gap-3 shadow-[0_6px_22px_-12px_rgba(17,24,39,0.06)]">
        <div className="relative w-full sm:w-96">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
          />
          <input
            type="search"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search projects by name, URL, or description..."
            aria-label="Search projects"
            className="w-full h-10 pl-10 pr-3 rounded-full bg-[#fcf9f9] border border-red-100 text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-red-300"
          />
        </div>
        <span className="text-xs text-zinc-400">
          Showing {filteredProjects.length} of {projects.length} projects
        </span>
      </div>

      {/* Project Cards Grid */}
      {loading ? (
        <div className="rounded-2xl bg-white border border-red-100/80 py-12 text-center text-sm text-zinc-400">
          Loading projects...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredProjects.map((project, idx) => {
            const { projectWidgets, projectTestimonials } =
              getProjectRelations(project.id);
            const isSelected = activeProject?.id === project.id;
            return (
              <div
                key={project.id}
                style={{ animationDelay: `${40 + idx * 55}ms` }}
                className={`rounded-2xl bg-white border p-5 transition-all duration-300 flex flex-col justify-between gap-4 animate-hero-card ${
                  isSelected
                    ? 'border-[#dc2626] shadow-[0_14px_34px_-16px_rgba(220,38,38,0.28)]'
                    : 'border-red-100/80 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] hover:-translate-y-1 hover:border-red-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827] truncate">
                        {project.name}
                      </h2>
                      <div className="flex items-center gap-1.5 text-xs text-zinc-500 mt-0.5 truncate">
                        <Globe className="h-3.5 w-3.5 text-[#dc2626] shrink-0" />
                        <span className="truncate">{project.websiteUrl}</span>
                      </div>
                    </div>
                    <Badge variant="brand">Connected</Badge>
                  </div>

                  <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2 min-h-[2rem]">
                    {project.description || 'No description provided.'}
                  </p>

                  <div className="text-[11px] text-zinc-400">
                    Created {formatShortDate(project.createdAt)}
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
                      onClick={() => openProjectPanel(project, 'edit')}
                      aria-label={`Edit ${project.name}`}
                      className="p-1.5 rounded-lg border border-red-100 text-zinc-500 hover:bg-red-50 hover:text-[#dc2626] cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(project)}
                      aria-label={`Delete ${project.name}`}
                      className="p-1.5 rounded-lg border border-red-100 text-zinc-500 hover:bg-red-50 hover:text-[#dc2626] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => openProjectPanel(project, 'overview')}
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
      )}

      {!loading && filteredProjects.length === 0 && (
        <div className="rounded-2xl bg-white border border-red-100/80 py-12 px-4 text-center space-y-3">
          <p className="text-sm text-zinc-400">
            {projects.length === 0
              ? 'No projects created yet. Create your first website project to start collecting testimonials.'
              : 'No projects match your current search.'}
          </p>
          {projects.length === 0 && !createOpen && (
            <Button size="sm" onClick={handleOpenCreate}>
              <Plus className="h-4 w-4" />
              Create First Project
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
