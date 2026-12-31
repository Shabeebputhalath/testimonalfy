import {
  Blocks,
  Check,
  Code2,
  Copy,
  Info,
  Monitor,
  Plus,
  Search,
  Smartphone,
  Tablet,
  Trash2,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useOutletContext, useSearchParams } from 'react-router-dom';
import { DashboardPageHeader } from '../../components/navigation/DashboardPageHeader';
import { Badge, Button, Input } from '../../components/ui';
import { WidgetDesignPreview } from '../../components/widgets/WidgetDesignPreview';
import { DESIGN_CATALOG } from '../../data/dashboardData';
import { widgetService } from '../../services/widgetService';
import {
  fetchAllCustomerWorkspace,
  toPreviewTestimonial,
} from '../../utils/workspaceHelpers';

const RADIUS_OPTIONS = [
  { id: 'rounded-none', label: 'Sharp' },
  { id: 'rounded-lg', label: 'Subtle' },
  { id: 'rounded-xl', label: 'XL Soft' },
  { id: 'rounded-2xl', label: 'Rounded' },
  { id: 'rounded-3xl', label: 'Pill Soft' },
];

function buildDefaultConfig(designId) {
  if (designId === 'dark-contrast-cards') {
    return {
      theme: 'dark',
      bgColor: '#7f1d1d',
      textColor: '#ffffff',
      accentColor: '#ef4444',
      fontFamily: 'Plus Jakarta Sans',
      borderRadius: 'rounded-2xl',
      spacing: 'balanced',
      visibleCount: 3,
      showRating: true,
      showName: true,
      showCompany: true,
    };
  }
  return {
    theme: 'light',
    bgColor: '#ffffff',
    textColor: '#111827',
    accentColor: '#dc2626',
    fontFamily: 'Plus Jakarta Sans',
    borderRadius: 'rounded-2xl',
    spacing: 'balanced',
    visibleCount: 3,
    showRating: true,
    showName: true,
    showCompany: true,
  };
}

export function WidgetsPage() {
  const outletContext = useOutletContext() || {};
  const globalSearch = (outletContext.searchQuery || '').trim().toLowerCase();
  const [searchParams] = useSearchParams();

  const paramDesign = searchParams.get('design');
  const paramProject = searchParams.get('project');

  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [widgets, setWidgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [activeWidgetId, setActiveWidgetId] = useState(
    paramDesign || paramProject ? 'NEW' : '',
  );
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [responsiveMode, setResponsiveMode] = useState('desktop');

  const [embedState, setEmbedState] = useState({
    loading: false,
    error: '',
    snippet: '',
    publicId: '',
  });
  const [copiedCode, setCopiedCode] = useState(false);
  const [copyError, setCopyError] = useState('');

  const [widgetName, setWidgetName] = useState(
    paramDesign ? 'Custom Studio Widget' : 'New Testimonial Widget',
  );
  const [projectId, setProjectId] = useState(paramProject || '');
  const [designId, setDesignId] = useState(
    paramDesign || DESIGN_CATALOG[0].id,
  );
  const [status, setStatus] = useState('draft');
  const [selectedTestimonialIds, setSelectedTestimonialIds] = useState([]);
  const [config, setConfig] = useState(() => buildDefaultConfig(paramDesign));

  const fetchEmbedSnippet = useCallback(async (widgetId) => {
    if (!widgetId || widgetId === 'NEW') {
      setEmbedState({ loading: false, error: '', snippet: '', publicId: '' });
      return;
    }

    setEmbedState((prev) => ({ ...prev, loading: true, error: '' }));
    try {
      const res = await widgetService.getEmbedCode(widgetId);
      setEmbedState({
        loading: false,
        error: '',
        snippet: res?.embed?.snippet || '',
        publicId: res?.embed?.publicId || '',
      });
    } catch (err) {
      setEmbedState({
        loading: false,
        error: err.message || 'Unable to fetch embed snippet',
        snippet: '',
        publicId: '',
      });
    }
  }, []);

  const applyWidgetToStudio = useCallback(
    (widget) => {
      if (!widget) return;
      setActiveWidgetId(widget.id);
      setWidgetName(widget.name);
      setProjectId(widget.project);
      setDesignId(widget.designId);
      setStatus(widget.status || 'draft');
      setSelectedTestimonialIds(widget.testimonialIds || []);
      setConfig({
        ...buildDefaultConfig(widget.designId),
        ...(widget.config || {}),
      });
      fetchEmbedSnippet(widget.id);
    },
    [fetchEmbedSnippet],
  );

  const loadWorkspace = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAllCustomerWorkspace();
      setProjects(data.projects);
      setTestimonials(data.testimonials);
      setWidgets(data.widgets);

      if (paramDesign || paramProject) {
        const chosenProject =
          data.projects.find((p) => p.id === paramProject)?.id ||
          data.projects[0]?.id ||
          '';
        setActiveWidgetId('NEW');
        setProjectId(chosenProject);
        setSelectedTestimonialIds(
          data.testimonials
            .filter((t) => t.project === chosenProject)
            .slice(0, 3)
            .map((t) => t.id),
        );
      } else if (data.widgets.length > 0) {
        applyWidgetToStudio(data.widgets[0]);
      } else {
        const fallbackProj = data.projects[0]?.id || '';
        setActiveWidgetId('NEW');
        setProjectId(fallbackProj);
        setSelectedTestimonialIds(
          data.testimonials
            .filter((t) => t.project === fallbackProj)
            .slice(0, 3)
            .map((t) => t.id),
        );
      }
    } catch (err) {
      setError(err.message || 'Unable to load Widget Studio');
    } finally {
      setLoading(false);
    }
  }, [paramDesign, paramProject, applyWidgetToStudio]);

  useEffect(() => {
    loadWorkspace();
  }, [loadWorkspace]);

  const searchQuery = (localSearch || globalSearch).trim().toLowerCase();
  const activeProject =
    projects.find((p) => p.id === projectId) || projects[0] || null;
  const activeDesignMeta =
    DESIGN_CATALOG.find((d) => d.id === designId) || DESIGN_CATALOG[0];

  const publishedCount = widgets.filter((w) => w.status === 'published').length;
  const draftCount = widgets.filter((w) => w.status === 'draft').length;

  const filteredWidgets = useMemo(() => {
    return widgets.filter((w) => {
      const matchesStatus = statusFilter === 'All' || w.status === statusFilter;
      const matchesSearch =
        !searchQuery ||
        w.name.toLowerCase().includes(searchQuery) ||
        w.designName.toLowerCase().includes(searchQuery);
      return matchesStatus && matchesSearch;
    });
  }, [widgets, statusFilter, searchQuery]);

  const projectTestimonials = useMemo(
    () => testimonials.filter((t) => t.project === projectId),
    [testimonials, projectId],
  );

  const previewTestimonials = useMemo(() => {
    const picked = projectTestimonials.filter((t) =>
      selectedTestimonialIds.includes(t.id),
    );
    const source = picked.length > 0 ? picked : projectTestimonials.slice(0, 3);
    return source.map(toPreviewTestimonial);
  }, [projectTestimonials, selectedTestimonialIds]);

  function showSuccess(msg) {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 2800);
  }

  function handleStartNewWidget() {
    const nextProj = projectId || projects[0]?.id || '';
    setError('');
    setActiveWidgetId('NEW');
    setWidgetName('New Custom Widget');
    setProjectId(nextProj);
    setDesignId(DESIGN_CATALOG[0].id);
    setStatus('draft');
    setSelectedTestimonialIds(
      testimonials
        .filter((t) => t.project === nextProj)
        .slice(0, 2)
        .map((t) => t.id),
    );
    setConfig(buildDefaultConfig(DESIGN_CATALOG[0].id));
    setEmbedState({ loading: false, error: '', snippet: '', publicId: '' });
  }

  function handleProjectSelectionChange(nextProjectId) {
    setProjectId(nextProjectId);
    setSelectedTestimonialIds(
      testimonials
        .filter((t) => t.project === nextProjectId)
        .slice(0, 3)
        .map((t) => t.id),
    );
  }

  async function handleSaveWidget(event) {
    event.preventDefault();
    setError('');

    const trimmedName = widgetName.trim();
    if (trimmedName.length < 2) {
      setError('Widget name must be at least 2 characters long.');
      return;
    }

    if (!projectId) {
      setError('Please select or create a project first.');
      return;
    }

    const validSelectedIds = selectedTestimonialIds.filter((id) =>
      projectTestimonials.some((t) => t.id === id),
    );

    const cleanConfig = {
      theme: config.theme,
      bgColor: config.bgColor,
      textColor: config.textColor,
      accentColor: config.accentColor,
      fontFamily: config.fontFamily,
      borderRadius: config.borderRadius,
      spacing: config.spacing,
      visibleCount: Number(config.visibleCount),
      showRating: Boolean(config.showRating),
      showName: Boolean(config.showName),
      showCompany: Boolean(config.showCompany),
    };

    setSubmitting(true);
    try {
      if (activeWidgetId === 'NEW') {
        const res = await widgetService.createWidget(projectId, {
          name: trimmedName,
          designId,
          status,
          config: cleanConfig,
          testimonialIds: validSelectedIds,
        });
        if (res?.widget) {
          setWidgets((prev) => [res.widget, ...prev]);
          applyWidgetToStudio(res.widget);
        }
        showSuccess('Widget created successfully.');
      } else {
        const res = await widgetService.updateWidget(activeWidgetId, {
          name: trimmedName,
          designId,
          status,
          config: cleanConfig,
          testimonialIds: validSelectedIds,
        });
        if (res?.widget) {
          setWidgets((prev) =>
            prev.map((w) => (w.id === activeWidgetId ? res.widget : w)),
          );
          applyWidgetToStudio(res.widget);
        }
        showSuccess('Widget configuration updated.');
      }
    } catch (err) {
      setError(err.message || 'Unable to save widget');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteWidget() {
    if (!activeWidgetId || activeWidgetId === 'NEW') return;
    if (
      !window.confirm(
        `Delete widget "${widgetName}"? Any site embedding its public ID will stop displaying it.`,
      )
    ) {
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await widgetService.deleteWidget(activeWidgetId);
      const remaining = widgets.filter((w) => w.id !== activeWidgetId);
      setWidgets(remaining);
      if (remaining.length > 0) {
        applyWidgetToStudio(remaining[0]);
      } else {
        handleStartNewWidget();
      }
      showSuccess('Widget deleted successfully.');
    } catch (err) {
      setError(err.message || 'Unable to delete widget');
    } finally {
      setSubmitting(false);
    }
  }

  function handleThemePreset(preset) {
    if (preset === 'dark') {
      setConfig((c) => ({
        ...c,
        theme: 'dark',
        bgColor: '#7f1d1d',
        textColor: '#ffffff',
        accentColor: '#ef4444',
      }));
    } else if (preset === 'blush') {
      setConfig((c) => ({
        ...c,
        theme: 'blush',
        bgColor: '#fff7f7',
        textColor: '#111827',
        accentColor: '#dc2626',
      }));
    } else {
      setConfig((c) => ({
        ...c,
        theme: 'light',
        bgColor: '#ffffff',
        textColor: '#111827',
        accentColor: '#dc2626',
      }));
    }
  }

  function toggleTestimonialSelection(id) {
    setSelectedTestimonialIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  async function handleCopyEmbed() {
    setCopyError('');
    if (!embedState.snippet) return;
    try {
      await navigator.clipboard.writeText(embedState.snippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopyError('Clipboard permission blocked. Copy the snippet manually.');
    }
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <DashboardPageHeader
        titlePrimary="Widget"
        titleSecondary="Studio"
        subtitle="Create, customize, publish, and generate live embed snippets for your websites."
        actions={
          <>
            <span className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-white border border-red-100/80 text-xs font-medium text-zinc-600 shadow-2xs">
              <Blocks className="h-3.5 w-3.5 text-[#dc2626]" />
              <span>
                {publishedCount} Published &middot; {draftCount} Draft
              </span>
            </span>
            <button
              type="button"
              disabled={projects.length === 0}
              onClick={handleStartNewWidget}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white text-xs font-semibold shadow-xs hover:brightness-105 disabled:opacity-50 transition-all cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Widget</span>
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

      {/* Management Summary Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {[
          {
            label: 'Total Widgets',
            value: widgets.length,
            note: 'Saved in studio',
            highlight: false,
          },
          {
            label: 'Published Widgets',
            value: publishedCount,
            note: 'Live on public embed API',
            highlight: true,
          },
          {
            label: 'Draft Widgets',
            value: draftCount,
            note: 'Unpublished work in progress',
            highlight: false,
          },
        ].map((stat, idx) => (
          <div
            key={stat.label}
            style={{ animationDelay: `${40 + idx * 45}ms` }}
            className="rounded-[24px] bg-white border border-red-100/75 p-5 flex items-center justify-between shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)] animate-hero-card"
          >
            <div>
              <p className="text-xs text-zinc-400 font-medium">{stat.label}</p>
              <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827] tabular-nums mt-0.5">
                {stat.value}
              </p>
              <p className="text-[11px] text-zinc-400 mt-1">{stat.note}</p>
            </div>
            <span
              className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                stat.highlight
                  ? 'bg-gradient-to-br from-[#ef4444] to-[#dc2626] text-white shadow-xs'
                  : 'bg-[#fff1f2] border border-red-100 text-[#dc2626]'
              }`}
            >
              <Blocks className="h-4.5 w-4.5" />
            </span>
          </div>
        ))}
      </div>

      {!loading && projects.length === 0 ? (
        <div className="rounded-2xl bg-white border border-red-100/80 py-12 px-4 text-center space-y-3">
          <p className="text-sm text-zinc-500">
            Create a website project first before configuring a widget.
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
        <>
          {/* Saved Widgets Selector Strip */}
          <div className="rounded-[22px] bg-white border border-red-100/75 p-4 space-y-3 shadow-[0_6px_22px_-12px_rgba(17,24,39,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#111827]">
                  Saved Widgets:
                </span>
                <div className="inline-flex rounded-full bg-[#f7f4f4] p-1 gap-1">
                  {['All', 'published', 'draft', 'disabled'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold capitalize transition-all cursor-pointer ${
                        statusFilter === st
                          ? 'bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white shadow-xs'
                          : 'text-zinc-500 hover:text-[#dc2626]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative w-full sm:w-56">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400"
                />
                <input
                  type="search"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Filter saved widgets..."
                  aria-label="Filter saved widgets"
                  className="w-full h-8 pl-8 pr-3 rounded-lg bg-[#fff7f7] border border-red-100 text-xs focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {filteredWidgets.map((w) => {
                const isSelected = w.id === activeWidgetId;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => applyWidgetToStudio(w)}
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#fef2f2] border-[#dc2626] text-[#991b1b] font-semibold'
                        : 'bg-white border-red-100 text-zinc-600 hover:border-red-200'
                    }`}
                  >
                    <span>{w.name}</span>
                    <Badge
                      variant={w.status === 'published' ? 'brand' : 'neutral'}
                    >
                      {w.status}
                    </Badge>
                  </button>
                );
              })}
              {filteredWidgets.length === 0 && !loading && (
                <span className="text-xs text-zinc-400">
                  No saved widgets match this filter.
                </span>
              )}
            </div>
          </div>

          {/* Main Studio Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-[420px_1fr] gap-5 items-start">
            {/* Left Customization Form */}
            <form
              onSubmit={handleSaveWidget}
              className="rounded-2xl bg-white border border-red-100/80 p-5 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] space-y-5"
            >
              <div className="flex items-center justify-between border-b border-red-50 pb-3">
                <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  {activeWidgetId === 'NEW'
                    ? 'Create Widget'
                    : 'Customize Widget'}
                </h2>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  aria-label="Widget publish status"
                  className="h-8 px-2.5 rounded-lg border border-red-100 bg-[#fffafa] text-xs font-semibold text-[#991b1b] capitalize"
                >
                  <option value="draft">draft</option>
                  <option value="published">published</option>
                  <option value="disabled">disabled</option>
                </select>
              </div>

              <div className="space-y-3.5">
                <Input
                  label="Widget Name"
                  required
                  value={widgetName}
                  onChange={(e) => setWidgetName(e.target.value)}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-600 mb-1">
                      Associated Project
                    </label>
                    <select
                      disabled={activeWidgetId !== 'NEW'}
                      value={projectId}
                      onChange={(e) =>
                        handleProjectSelectionChange(e.target.value)
                      }
                      className="w-full h-9 px-2.5 rounded-lg border border-red-100 bg-[#fffafa] text-xs font-medium disabled:bg-zinc-50 disabled:text-zinc-500"
                    >
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-600 mb-1">
                      Widget Layout
                    </label>
                    <select
                      value={designId}
                      onChange={(e) => {
                        const nextDesign = e.target.value;
                        setDesignId(nextDesign);
                        if (nextDesign === 'dark-contrast-cards') {
                          handleThemePreset('dark');
                        } else if (
                          designId === 'dark-contrast-cards' &&
                          config.theme === 'dark'
                        ) {
                          handleThemePreset('light');
                        }
                      }}
                      className="w-full h-9 px-2.5 rounded-lg border border-red-100 bg-[#fffafa] text-xs font-medium"
                    >
                      {DESIGN_CATALOG.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name} ({d.tier})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Theme Presets */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                    Surface Theme
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'light', label: 'White' },
                      { id: 'blush', label: 'Soft Blush' },
                      { id: 'dark', label: 'Crimson Dark' },
                    ].map((th) => (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() => handleThemePreset(th.id)}
                        className={`py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                          config.theme === th.id
                            ? 'bg-[#dc2626] border-[#dc2626] text-white'
                            : 'bg-white border-red-100 text-zinc-600'
                        }`}
                      >
                        {th.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Controls */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                      Background
                    </label>
                    <input
                      type="color"
                      value={config.bgColor}
                      onChange={(e) =>
                        setConfig((c) => ({ ...c, bgColor: e.target.value }))
                      }
                      className="w-full h-8 rounded-lg border border-red-100 cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                      Text
                    </label>
                    <input
                      type="color"
                      value={config.textColor}
                      onChange={(e) =>
                        setConfig((c) => ({ ...c, textColor: e.target.value }))
                      }
                      className="w-full h-8 rounded-lg border border-red-100 cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                      Accent
                    </label>
                    <input
                      type="color"
                      value={config.accentColor}
                      onChange={(e) =>
                        setConfig((c) => ({ ...c, accentColor: e.target.value }))
                      }
                      className="w-full h-8 rounded-lg border border-red-100 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Typography & Spacing */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-600 mb-1">
                      Typography
                    </label>
                    <select
                      value={config.fontFamily}
                      onChange={(e) =>
                        setConfig((c) => ({ ...c, fontFamily: e.target.value }))
                      }
                      className="w-full h-9 px-2.5 rounded-lg border border-red-100 bg-[#fffafa] text-xs"
                    >
                      <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
                      <option value="Inter">Inter</option>
                      <option value="Georgia Serif">Georgia Serif</option>
                      <option value="Mono Editorial">Mono Editorial</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-600 mb-1">
                      Card Spacing
                    </label>
                    <select
                      value={config.spacing}
                      onChange={(e) =>
                        setConfig((c) => ({ ...c, spacing: e.target.value }))
                      }
                      className="w-full h-9 px-2.5 rounded-lg border border-red-100 bg-[#fffafa] text-xs"
                    >
                      <option value="compact">Compact</option>
                      <option value="balanced">Balanced</option>
                      <option value="spacious">Spacious</option>
                    </select>
                  </div>
                </div>

                {/* Border Radius & Visible Count */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-600 mb-1">
                      Border Radius
                    </label>
                    <select
                      value={config.borderRadius}
                      onChange={(e) =>
                        setConfig((c) => ({
                          ...c,
                          borderRadius: e.target.value,
                        }))
                      }
                      className="w-full h-9 px-2.5 rounded-lg border border-red-100 bg-[#fffafa] text-xs"
                    >
                      {RADIUS_OPTIONS.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-600 mb-1">
                      Visible Reviews ({config.visibleCount})
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={6}
                      value={config.visibleCount}
                      onChange={(e) =>
                        setConfig((c) => ({
                          ...c,
                          visibleCount: Number(e.target.value),
                        }))
                      }
                      className="w-full accent-[#dc2626] mt-2"
                    />
                  </div>
                </div>

                {/* Visibility Toggles */}
                <div className="space-y-2 pt-1">
                  {[
                    { key: 'showRating', label: 'Star rating visibility' },
                    { key: 'showName', label: 'Customer name visibility' },
                    {
                      key: 'showCompany',
                      label: 'Company / designation visibility',
                    },
                  ].map((tog) => (
                    <label
                      key={tog.key}
                      className="flex items-center justify-between text-xs text-zinc-600 cursor-pointer"
                    >
                      <span>{tog.label}</span>
                      <input
                        type="checkbox"
                        checked={config[tog.key]}
                        onChange={(e) =>
                          setConfig((c) => ({
                            ...c,
                            [tog.key]: e.target.checked,
                          }))
                        }
                        className="h-4 w-4 accent-[#dc2626] rounded"
                      />
                    </label>
                  ))}
                </div>

                {/* Project Testimonial Checklist */}
                <div className="pt-2 border-t border-red-50 space-y-2">
                  <p className="text-xs font-semibold text-zinc-600">
                    Project Testimonials ({selectedTestimonialIds.length}{' '}
                    selected)
                  </p>
                  <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
                    {projectTestimonials.length === 0 ? (
                      <p className="text-[11px] text-zinc-400">
                        No testimonials in this project yet. Add reviews in{' '}
                        <Link
                          to="/dashboard/testimonials"
                          className="text-[#dc2626] underline"
                        >
                          Testimonials
                        </Link>
                        .
                      </p>
                    ) : (
                      projectTestimonials.map((t) => (
                        <label
                          key={t.id}
                          className="flex items-center justify-between gap-2 rounded-lg border border-red-100/70 bg-[#fffafa] px-2.5 py-1.5 text-xs cursor-pointer"
                        >
                          <span className="truncate text-[#111827]">
                            {t.customerName}{' '}
                            <span className="text-zinc-400">
                              ({t.rating}★ &middot; {t.status})
                            </span>
                          </span>
                          <input
                            type="checkbox"
                            checked={selectedTestimonialIds.includes(t.id)}
                            onChange={() => toggleTestimonialSelection(t.id)}
                            className="h-3.5 w-3.5 accent-[#dc2626]"
                          />
                        </label>
                      ))
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="submit"
                  size="sm"
                  className="flex-1 rounded-xl"
                  isLoading={submitting}
                >
                  {activeWidgetId === 'NEW'
                    ? 'Save New Widget'
                    : 'Update Widget'}
                </Button>
                {activeWidgetId !== 'NEW' && (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={submitting}
                    onClick={handleDeleteWidget}
                    aria-label="Delete widget"
                    className="rounded-xl text-[#dc2626] hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </form>

            {/* Right Column: Live Responsive Preview & Real Embed Code */}
            <div className="space-y-5">
              <div className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                      Live Preview &mdash; {activeDesignMeta.name}
                    </h2>
                    <p className="text-xs text-zinc-400">
                      Target website: {activeProject?.websiteUrl || 'Not selected'}
                    </p>
                  </div>

                  <div className="inline-flex items-center rounded-xl bg-[#fff7f7] border border-red-100 p-1 gap-1">
                    {[
                      { id: 'desktop', icon: Monitor, label: 'Desktop' },
                      { id: 'tablet', icon: Tablet, label: 'Tablet' },
                      { id: 'mobile', icon: Smartphone, label: 'Mobile' },
                    ].map(({ id, icon: Icon, label }) => (
                      <button
                        key={id}
                        type="button"
                        aria-label={`${label} preview`}
                        onClick={() => setResponsiveMode(id)}
                        className={`p-1.5 rounded-lg cursor-pointer ${
                          responsiveMode === id
                            ? 'bg-[#dc2626] text-white'
                            : 'text-zinc-500 hover:text-[#dc2626]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  className={`rounded-2xl border p-5 sm:p-7 flex justify-center transition-colors ${
                    config.theme === 'dark'
                      ? 'bg-[#581010] border-red-800'
                      : 'bg-[#fff7f7] border-red-100/70'
                  }`}
                >
                  <div
                    className={`w-full transition-all duration-300 ${
                      responsiveMode === 'mobile'
                        ? 'max-w-[340px]'
                        : responsiveMode === 'tablet'
                          ? 'max-w-[540px]'
                          : 'max-w-full'
                    }`}
                  >
                    <WidgetDesignPreview
                      designId={designId}
                      testimonials={previewTestimonials}
                      config={config}
                    />
                  </div>
                </div>
              </div>

              {/* Real Embed Code Section */}
              <div className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-[#dc2626]" />
                    <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                      Website Embed Code
                    </h3>
                    <Badge
                      variant={status === 'published' ? 'brand' : 'neutral'}
                    >
                      {status}
                    </Badge>
                  </div>

                  {embedState.snippet && (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={handleCopyEmbed}
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#dc2626]" />
                          Copied Snippet
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Embed Code
                        </>
                      )}
                    </Button>
                  )}
                </div>

                {copyError && (
                  <p className="text-xs text-[#dc2626]">{copyError}</p>
                )}

                {activeWidgetId === 'NEW' ? (
                  <div className="rounded-xl bg-[#fffafa] border border-dashed border-red-200 p-4 text-xs text-zinc-500">
                    Save this widget first to generate its server-verified
                    public ID and embed snippet.
                  </div>
                ) : embedState.loading ? (
                  <div className="rounded-xl bg-[#fffafa] border border-red-100 p-4 text-xs text-zinc-400">
                    Loading live embed snippet...
                  </div>
                ) : embedState.error ? (
                  <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-xs text-[#991b1b]">
                    {embedState.error}
                  </div>
                ) : (
                  <pre className="rounded-xl bg-[#fff6f6] border border-red-100 p-3.5 text-xs font-mono text-[#991b1b] overflow-x-auto whitespace-pre-wrap break-all">
                    {embedState.snippet}
                  </pre>
                )}

                {activeWidgetId !== 'NEW' && status !== 'published' && (
                  <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-amber-800">
                    <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                    <p>
                      This widget is currently <strong>{status}</strong>. Switch
                      status to <strong>published</strong> and save so external
                      websites can load it via <code>embed.js</code>.
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-zinc-500">
                  <div className="rounded-xl bg-[#fffafa] border border-red-100/70 p-3">
                    <p className="font-semibold text-[#111827]">
                      1. Copy Snippet
                    </p>
                    <p className="mt-1">
                      Includes your widget&apos;s unique{' '}
                      <code>data-public-id</code> attribute.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#fffafa] border border-red-100/70 p-3">
                    <p className="font-semibold text-[#111827]">
                      2. Paste in Website
                    </p>
                    <p className="mt-1">
                      Drop into HTML, Next.js, Webflow, or WordPress templates.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#fffafa] border border-red-100/70 p-3">
                    <p className="font-semibold text-[#111827]">
                      3. Live Render
                    </p>
                    <p className="mt-1">
                      <code>embed.js</code> loads published reviews in Shadow
                      DOM.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
