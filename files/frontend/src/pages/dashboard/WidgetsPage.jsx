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
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { Badge, Button, Input } from '../../components/ui';
import { DashboardPageHeader } from '../../components/navigation/DashboardPageHeader';
import { WidgetDesignPreview } from '../../components/widgets/WidgetDesignPreview';
import {
  DESIGN_CATALOG,
  getCustomerWorkspaceData,
} from '../../data/dashboardData';

const RADIUS_OPTIONS = [
  { id: 'rounded-none', label: 'Sharp' },
  { id: 'rounded-lg', label: 'Subtle' },
  { id: 'rounded-2xl', label: 'Rounded' },
  { id: 'rounded-3xl', label: 'Pill Soft' },
];

export function WidgetsPage() {
  const outletContext = useOutletContext() || {};
  const globalSearch = (outletContext.searchQuery || '').trim().toLowerCase();
  const [searchParams] = useSearchParams();
  const workspace = useMemo(() => getCustomerWorkspaceData(), []);

  const paramDesign = searchParams.get('design');
  const paramProject = searchParams.get('project');

  const [widgets, setWidgets] = useState(workspace.widgets);
  const [activeWidgetId, setActiveWidgetId] = useState(
    paramDesign || paramProject ? 'NEW' : workspace.widgets[0]?.id || '',
  );
  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [responsiveMode, setResponsiveMode] = useState('desktop');
  const [copiedCode, setCopiedCode] = useState(false);

  const initialWidget =
    widgets.find((w) => w.id === activeWidgetId) || widgets[0];

  const [widgetName, setWidgetName] = useState(
    paramDesign ? 'Custom Studio Widget' : initialWidget?.name || 'Homepage Hero Strip',
  );
  const [projectId, setProjectId] = useState(
    paramProject || initialWidget?.projectId || workspace.projects[0]?.id,
  );
  const [designId, setDesignId] = useState(
    paramDesign || initialWidget?.designId || DESIGN_CATALOG[0].id,
  );
  const [status, setStatus] = useState(
    paramDesign ? 'Draft' : initialWidget?.status || 'Published',
  );
  const [selectedTestimonialIds, setSelectedTestimonialIds] = useState(
    initialWidget?.testimonialIds ||
      workspace.testimonials.slice(0, 3).map((t) => t.id),
  );
  const [config, setConfig] = useState({
    theme:
      paramDesign === 'dark-contrast-cards'
        ? 'dark'
        : initialWidget?.config?.theme || 'light',
    bgColor:
      paramDesign === 'dark-contrast-cards'
        ? '#7f1d1d'
        : initialWidget?.config?.bgColor || '#ffffff',
    textColor:
      paramDesign === 'dark-contrast-cards'
        ? '#ffffff'
        : initialWidget?.config?.textColor || '#111827',
    accentColor: initialWidget?.config?.accentColor || '#dc2626',
    fontFamily: initialWidget?.config?.fontFamily || 'Plus Jakarta Sans',
    borderRadius: initialWidget?.config?.borderRadius || 'rounded-2xl',
    spacing: initialWidget?.config?.spacing || 'balanced',
    visibleCount: initialWidget?.config?.visibleCount || 3,
    showRating: initialWidget?.config?.showRating ?? true,
    showName: initialWidget?.config?.showName ?? true,
    showCompany: initialWidget?.config?.showCompany ?? true,
  });

  const searchQuery = (localSearch || globalSearch).trim().toLowerCase();
  const activeProject =
    workspace.projects.find((p) => p.id === projectId) || workspace.projects[0];
  const activeDesignMeta =
    DESIGN_CATALOG.find((d) => d.id === designId) || DESIGN_CATALOG[0];

  const publishedCount = widgets.filter((w) => w.status === 'Published').length;
  const draftCount = widgets.filter((w) => w.status === 'Draft').length;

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

  const previewTestimonials = useMemo(() => {
    const picked = workspace.testimonials.filter((t) =>
      selectedTestimonialIds.includes(t.id),
    );
    return picked.length > 0 ? picked : workspace.testimonials.slice(0, 2);
  }, [workspace.testimonials, selectedTestimonialIds]);

  function loadWidgetIntoStudio(widget) {
    setActiveWidgetId(widget.id);
    setWidgetName(widget.name);
    setProjectId(widget.projectId);
    setDesignId(widget.designId);
    setStatus(widget.status);
    setSelectedTestimonialIds(widget.testimonialIds);
    setConfig({ ...widget.config });
  }

  function handleStartNewWidget() {
    setActiveWidgetId('NEW');
    setWidgetName('New Custom Widget');
    setProjectId(workspace.projects[0]?.id || '');
    setDesignId(DESIGN_CATALOG[0].id);
    setStatus('Draft');
    setSelectedTestimonialIds(
      workspace.testimonials.slice(0, 2).map((t) => t.id),
    );
    setConfig({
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
    });
  }

  function handleSaveWidget(event) {
    event.preventDefault();
    if (!widgetName.trim()) return;
    const designName = activeDesignMeta.name;

    if (activeWidgetId === 'NEW') {
      const created = {
        id: `WDG-${915 + widgets.length}`,
        projectId,
        ownerId: workspace.user.id,
        name: widgetName.trim(),
        designId,
        designName,
        status,
        views: 0,
        createdAt: 'Today',
        config: { ...config },
        testimonialIds: selectedTestimonialIds,
      };
      setWidgets((prev) => [created, ...prev]);
      setActiveWidgetId(created.id);
    } else {
      setWidgets((prev) =>
        prev.map((w) =>
          w.id === activeWidgetId
            ? {
                ...w,
                name: widgetName.trim(),
                projectId,
                designId,
                designName,
                status,
                config: { ...config },
                testimonialIds: selectedTestimonialIds,
              }
            : w,
        ),
      );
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

  const widgetSlug =
    activeWidgetId === 'NEW'
      ? widgetName
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-') || 'custom-widget'
      : activeWidgetId;
  const embedSnippet = `<div id="testimonalfy-widget" data-project="${activeProject?.publicKey}" data-widget="${widgetSlug}" data-design="${designId}" data-theme="${config.theme}" data-accent="${config.accentColor}"></div>\n<script src="https://cdn.testimonalfy.app/embed.js" async></script>`;

  function handleCopyEmbed() {
    navigator.clipboard?.writeText(embedSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1600);
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <DashboardPageHeader
        titlePrimary="Widget"
        titleSecondary="Studio"
        subtitle="Create, customize, preview, and prepare embeddable testimonial widgets for your websites."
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
              onClick={handleStartNewWidget}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white text-xs font-semibold shadow-xs hover:brightness-105 transition-all cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Widget</span>
            </button>
          </>
        }
      />

      {/* Management Summary Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {[
          { label: 'Total Widgets', value: widgets.length, note: 'Saved in studio', highlight: false },
          {
            label: 'Published Widgets',
            value: publishedCount,
            note: 'Ready for embed snippet',
            highlight: true,
          },
          {
            label: 'Draft Widgets',
            value: draftCount,
            note: 'In progress or unpublished',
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

      {/* Saved Widgets Selector Strip */}
      <div className="rounded-[22px] bg-white border border-red-100/75 p-4 space-y-3 shadow-[0_6px_22px_-12px_rgba(17,24,39,0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#111827]">
              Saved Widgets:
            </span>
            <div className="inline-flex rounded-full bg-[#f7f4f4] p-1 gap-1">
              {['All', 'Published', 'Draft'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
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
                onClick={() => loadWidgetIntoStudio(w)}
                className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#fef2f2] border-[#dc2626] text-[#991b1b] font-semibold'
                    : 'bg-white border-red-100 text-zinc-600 hover:border-red-200'
                }`}
              >
                <span>{w.name}</span>
                <Badge
                  variant={w.status === 'Published' ? 'brand' : 'neutral'}
                >
                  {w.status}
                </Badge>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio Grid: Customization Controls + Live Preview & Embed */}
      <div className="grid grid-cols-1 xl:grid-cols-[420px_1fr] gap-5 items-start">
        {/* Left Customization Form */}
        <form
          onSubmit={handleSaveWidget}
          className="rounded-2xl bg-white border border-red-100/80 p-5 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] space-y-5"
        >
          <div className="flex items-center justify-between border-b border-red-50 pb-3">
            <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
              {activeWidgetId === 'NEW' ? 'Create Widget' : 'Customize Widget'}
            </h2>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              aria-label="Widget publish status"
              className="h-8 px-2.5 rounded-lg border border-red-100 bg-[#fffafa] text-xs font-semibold text-[#991b1b]"
            >
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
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
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className="w-full h-9 px-2.5 rounded-lg border border-red-100 bg-[#fffafa] text-xs font-medium"
                >
                  {workspace.projects.map((p) => (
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
                    setConfig((c) => ({ ...c, borderRadius: e.target.value }))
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
                { key: 'showCompany', label: 'Company / designation visibility' },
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

            {/* Testimonial Checklist */}
            <div className="pt-2 border-t border-red-50 space-y-2">
              <p className="text-xs font-semibold text-zinc-600">
                Selected Testimonials ({selectedTestimonialIds.length})
              </p>
              <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
                {workspace.testimonials.map((t) => (
                  <label
                    key={t.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-red-100/70 bg-[#fffafa] px-2.5 py-1.5 text-xs cursor-pointer"
                  >
                    <span className="truncate text-[#111827]">
                      {t.customerName}{' '}
                      <span className="text-zinc-400">({t.rating}★)</span>
                    </span>
                    <input
                      type="checkbox"
                      checked={selectedTestimonialIds.includes(t.id)}
                      onChange={() => toggleTestimonialSelection(t.id)}
                      className="h-3.5 w-3.5 accent-[#dc2626]"
                    />
                  </label>
                ))}
              </div>
            </div>
          </div>

          <Button type="submit" size="sm" className="w-full rounded-xl">
            {activeWidgetId === 'NEW' ? 'Save New Widget' : 'Update Widget'}
          </Button>
        </form>

        {/* Right Column: Live Responsive Preview & Embed Installation */}
        <div className="space-y-5">
          <div className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Live Preview — {activeDesignMeta.name}
                </h2>
                <p className="text-xs text-zinc-400">
                  Target website: {activeProject?.domain} · Updates live as you
                  customize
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

          {/* Embed Snippet & Frontend Integration Boundary Note */}
          <div className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-[#dc2626]" />
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Website Embed Code
                </h3>
                <Badge variant={status === 'Published' ? 'brand' : 'neutral'}>
                  {status}
                </Badge>
              </div>
              <Button size="sm" variant="secondary" onClick={handleCopyEmbed}>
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
            </div>

            <pre className="rounded-xl bg-[#fff6f6] border border-red-100 p-3.5 text-xs font-mono text-[#991b1b] overflow-x-auto whitespace-pre-wrap break-all">
              {embedSnippet}
            </pre>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-zinc-500">
              <div className="rounded-xl bg-[#fffafa] border border-red-100/70 p-3">
                <p className="font-semibold text-[#111827]">1. Copy Snippet</p>
                <p className="mt-1">
                  Click Copy Embed Code for <strong>{activeProject?.domain}</strong>.
                </p>
              </div>
              <div className="rounded-xl bg-[#fffafa] border border-red-100/70 p-3">
                <p className="font-semibold text-[#111827]">
                  2. Paste in Website
                </p>
                <p className="mt-1">
                  Place inside Webflow, Next.js, WordPress, or HTML sections.
                </p>
              </div>
              <div className="rounded-xl bg-[#fffafa] border border-red-100/70 p-3">
                <p className="font-semibold text-[#111827]">3. Sync Reviews</p>
                <p className="mt-1">
                  Published testimonial edits reflect once backend sync goes
                  live.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-red-50/70 border border-red-100 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-[#991b1b]">
              <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#dc2626]" />
              <p>
                <strong>Frontend Studio Preview:</strong> Customization and
                embed snippet generation are demonstrated here on the client
                side. External CDN script delivery (`embed.js`) will be wired
                during backend integration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
