import {
  ArrowUpRight,
  Eye,
  FolderKanban,
  LayoutGrid,
  List,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import { DashboardPageHeader } from '../../components/navigation/DashboardPageHeader';
import { Badge, Button } from '../../components/ui';
import { WidgetDesignPreview } from '../../components/widgets/WidgetDesignPreview';
import { DESIGN_CATALOG } from '../../data/dashboardData';
import {
  fetchAllCustomerWorkspace,
  toPreviewTestimonial,
} from '../../utils/workspaceHelpers';

const FALLBACK_SAMPLE_PREVIEWS = [
  {
    id: 'sample-1',
    customerName: 'Maya Lin',
    companyDesignation: 'Head of Growth, LinearFlow',
    rating: 5,
    source: 'Sample Preview',
    initials: 'ML',
    content:
      'We replaced our static reviews section with Testimonalfy in minutes and conversions improved noticeably.',
  },
  {
    id: 'sample-2',
    customerName: 'David Okafor',
    companyDesignation: 'Founder, Northstar Labs',
    rating: 5,
    source: 'Sample Preview',
    initials: 'DO',
    content:
      'Swapping widget styles from the Design Library without editing site code saved our team hours.',
  },
];

export function DesignLibraryPage() {
  const outletContext = useOutletContext() || {};
  const globalSearch = (outletContext.searchQuery || '').trim().toLowerCase();
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [loading, setLoading] = useState(true);

  const [localSearch, setLocalSearch] = useState('');
  const [tierFilter, setTierFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [detailDesign, setDetailDesign] = useState(null);
  const detailPanelRef = useRef(null);

  useEffect(() => {
    if (!detailDesign) return undefined;
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setDetailDesign(null);
      }
    }
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [detailDesign]);

  function openDesignDetails(design) {
    setDetailDesign(design);
    setTimeout(() => {
      detailPanelRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }, 40);
  }

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const data = await fetchAllCustomerWorkspace();
        if (!active) return;
        setProjects(data.projects);
        setTestimonials(data.testimonials);
        if (data.projects[0]?.id) {
          setSelectedProjectId(data.projects[0].id);
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const searchQuery = (localSearch || globalSearch).trim().toLowerCase();
  const activeProject =
    projects.find((p) => p.id === selectedProjectId) || projects[0] || null;

  const projectTestimonialsForPreview = useMemo(() => {
    if (!activeProject) return FALLBACK_SAMPLE_PREVIEWS;
    const real = testimonials
      .filter((t) => t.project === activeProject.id)
      .map(toPreviewTestimonial);
    return real.length > 0 ? real : FALLBACK_SAMPLE_PREVIEWS;
  }, [activeProject, testimonials]);

  const usingSamplePreview =
    !activeProject ||
    testimonials.filter((t) => t.project === activeProject.id).length === 0;

  const categories = useMemo(
    () => ['All', ...new Set(DESIGN_CATALOG.map((d) => d.category))],
    [],
  );

  const filteredDesigns = useMemo(() => {
    const list = DESIGN_CATALOG.filter((item) => {
      const matchesTier =
        tierFilter === 'All' ||
        (tierFilter === 'Featured'
          ? item.featured
          : item.tier.toLowerCase() === tierFilter.toLowerCase());
      const matchesCat =
        categoryFilter === 'All' || item.category === categoryFilter;
      const matchesSearch =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery) ||
        item.category.toLowerCase().includes(searchQuery) ||
        item.description.toLowerCase().includes(searchQuery);
      return matchesTier && matchesCat && matchesSearch;
    });

    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'free') {
      return [...list].sort((a, b) =>
        a.tier === b.tier ? 0 : a.tier === 'Free' ? -1 : 1,
      );
    }
    if (sortBy === 'pro') {
      return [...list].sort((a, b) =>
        a.tier === b.tier ? 0 : a.tier === 'Pro' ? -1 : 1,
      );
    }
    return [...list].sort((a, b) => a.popularityRank - b.popularityRank);
  }, [tierFilter, categoryFilter, searchQuery, sortBy]);

  const freeCount = DESIGN_CATALOG.filter((d) => d.tier === 'Free').length;
  const proCount = DESIGN_CATALOG.filter((d) => d.tier === 'Pro').length;
  const featuredCount = DESIGN_CATALOG.filter((d) => d.featured).length;

  function handleUseDesign(design) {
    navigate(
      `/dashboard/widgets?design=${design.id}&project=${activeProject?.id || ''}`,
    );
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <DashboardPageHeader
        titlePrimary="Design"
        titleSecondary="Library"
        subtitle="Browse 10 supported testimonial widget layouts, pick your target website project, and open directly in Widget Studio."
        actions={
          <>
            <span className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-white border border-red-100/80 text-xs font-medium text-zinc-600 shadow-2xs">
              <span>{DESIGN_CATALOG.length} Supported Designs</span>
            </span>
            <span className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white text-xs font-semibold shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {featuredCount} Featured &middot; {freeCount} Free / {proCount}{' '}
                Pro
              </span>
            </span>
          </>
        }
      />

      {/* Target Website Project Selector */}
      <div className="rounded-[24px] bg-white border border-red-100/75 p-4 sm:px-5 flex flex-wrap items-center justify-between gap-4 shadow-[0_8px_28px_-14px_rgba(17,24,39,0.08)]">
        <div className="flex items-center gap-3">
          <span className="h-10 w-10 rounded-xl bg-[#fff1f2] border border-red-100 text-[#dc2626] flex items-center justify-center shrink-0">
            <FolderKanban className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[#111827]">
              Selected Project for Widget Studio
            </p>
            <p className="text-[11px] text-zinc-400">
              {loading
                ? 'Loading projects...'
                : activeProject
                  ? `${activeProject.websiteUrl}${usingSamplePreview ? ' · Showing sample preview cards' : ''}`
                  : 'Create a project to attach a design'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {projects.length === 0 && !loading ? (
            <Link
              to="/dashboard/projects?new=1"
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#dc2626] text-white"
            >
              + Create Project
            </Link>
          ) : (
            projects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProjectId(project.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  selectedProjectId === project.id
                    ? 'bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white font-semibold shadow-xs'
                    : 'bg-[#fcf8f8] text-zinc-500 border border-red-100/70 hover:text-[#dc2626]'
                }`}
              >
                {project.name}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="rounded-[22px] bg-white border border-red-100/75 p-4 flex flex-wrap items-center justify-between gap-3 shadow-[0_6px_22px_-12px_rgba(17,24,39,0.06)]">
        <div className="inline-flex flex-wrap items-center rounded-full bg-[#f7f4f4] p-1 gap-1">
          {['All', 'Featured', 'Free', 'Pro'].map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                tierFilter === tier
                  ? 'bg-gradient-to-r from-[#dc2626] to-[#ef4444] text-white shadow-xs'
                  : 'text-zinc-500 hover:text-[#dc2626]'
              }`}
            >
              {tier}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 flex-1 justify-end">
          <div className="relative w-full sm:w-56">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400"
            />
            <input
              type="search"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search layouts..."
              aria-label="Search designs"
              className="w-full h-9 pl-8 pr-3 rounded-xl bg-[#fff7f7] border border-red-100 text-xs focus:outline-none focus:bg-white focus:border-red-300"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by layout category"
            className="h-9 px-3 rounded-xl border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer flex-1 sm:flex-none min-w-[130px]"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort designs"
            className="h-9 px-3 rounded-xl border border-red-100 bg-white text-xs font-semibold text-[#111827] cursor-pointer flex-1 sm:flex-none min-w-[130px]"
          >
            <option value="featured">Sort: Popular</option>
            <option value="name">Sort: Name (A-Z)</option>
            <option value="free">Sort: Free First</option>
            <option value="pro">Sort: Pro First</option>
          </select>

          <div className="inline-flex rounded-xl bg-[#fff7f7] border border-red-100 p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`p-1.5 rounded-lg cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#dc2626] text-white'
                  : 'text-zinc-500'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`p-1.5 rounded-lg cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-[#dc2626] text-white'
                  : 'text-zinc-500'
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 10 Distinct Widget Layouts Showcase */}
      <div
        className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'
            : 'space-y-4'
        }
      >
        {filteredDesigns.map((design, idx) => (
          <div
            key={design.id}
            style={{ animationDelay: `${30 + idx * 45}ms` }}
            className={`group rounded-2xl bg-white border border-red-100/80 p-5 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] hover:-translate-y-1 hover:border-red-200 transition-all duration-300 animate-hero-card ${
              viewMode === 'list'
                ? 'flex flex-col lg:flex-row lg:items-center justify-between gap-6'
                : 'flex flex-col justify-between gap-4'
            }`}
          >
            <div
              className={`space-y-3 ${
                viewMode === 'list' ? 'lg:w-1/2' : 'w-full'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#991b1b]">
                  <Sparkles className="h-3.5 w-3.5 text-[#dc2626]" />
                  <span>
                    {String(design.popularityRank).padStart(2, '0')} &middot;{' '}
                    {design.category}
                  </span>
                </span>
                <div className="flex items-center gap-1.5">
                  {design.featured && <Badge variant="brand">Featured</Badge>}
                  <Badge variant={design.tier === 'Pro' ? 'brand' : 'neutral'}>
                    {design.tier}
                  </Badge>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
                  {design.name}
                </h2>
                <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                  {design.description}
                </p>
              </div>

              {viewMode === 'grid' && (
                <div className="rounded-xl bg-[#fff7f7] border border-red-100/70 p-3 min-h-[178px] flex flex-col justify-center">
                  <WidgetDesignPreview
                    designId={design.id}
                    testimonials={projectTestimonialsForPreview}
                    config={{
                      theme:
                        design.id === 'dark-contrast-cards' ? 'dark' : 'light',
                      accentColor: design.accentHex,
                      visibleCount: 2,
                    }}
                    compact
                  />
                </div>
              )}
            </div>

            {viewMode === 'list' && (
              <div className="lg:w-1/2 rounded-xl bg-[#fff7f7] border border-red-100/70 p-3">
                <WidgetDesignPreview
                  designId={design.id}
                  testimonials={projectTestimonialsForPreview}
                  config={{
                    theme:
                      design.id === 'dark-contrast-cards' ? 'dark' : 'light',
                    accentColor: design.accentHex,
                    visibleCount: 2,
                  }}
                  compact
                />
              </div>
            )}

            <div
              className={`${
                viewMode === 'list'
                  ? 'lg:w-auto flex flex-col gap-2 shrink-0'
                  : 'pt-2 border-t border-red-50 flex items-center justify-between gap-2'
              }`}
            >
              <Button
                size="sm"
                variant="ghost"
                onClick={() => openDesignDetails(design)}
                className="rounded-xl text-zinc-600 hover:text-[#dc2626]"
              >
                <Eye className="h-3.5 w-3.5" />
                View Details
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => handleUseDesign(design)}
                className="rounded-xl border-red-200 text-[#991b1b] hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626]"
              >
                Use Design
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {filteredDesigns.length === 0 && (
        <div className="rounded-2xl bg-white border border-red-100/80 py-12 text-center text-sm text-zinc-400">
          No designs match your active filters.
        </div>
      )}

      {/* Normal Inline Design Details Inspector Panel (No Blur Modal) */}
      {detailDesign && (
        <section
          ref={detailPanelRef}
          aria-label={detailDesign.name}
          className="rounded-[28px] bg-white border border-red-100/90 shadow-[0_22px_55px_-22px_rgba(220,38,38,0.22)] overflow-hidden animate-fade-in-up"
        >
          <div className="px-6 sm:px-7 py-5 bg-gradient-to-r from-[#fff5f5] via-white to-[#fffafa] border-b border-red-100/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#ef4444] to-[#b91c1c] text-white flex items-center justify-center shadow-xs shrink-0">
                <Sparkles className="h-4.5 w-4.5" />
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#111827]">
                  {detailDesign.name}
                </h2>
                <Badge
                  variant={detailDesign.tier === 'Pro' ? 'brand' : 'neutral'}
                >
                  {detailDesign.tier}
                </Badge>
                <Badge variant="neutral">{detailDesign.category}</Badge>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDetailDesign(null)}
              aria-label="Close design details"
              className="h-9 w-9 rounded-full border border-red-100 bg-white text-zinc-500 hover:bg-red-50 hover:text-[#dc2626] flex items-center justify-center cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-6 sm:p-7 space-y-5">
            <p className="text-sm text-zinc-600">{detailDesign.description}</p>
            <div className="rounded-2xl bg-[#fff7f7] border border-red-100 p-5 sm:p-6">
              <WidgetDesignPreview
                designId={detailDesign.id}
                testimonials={projectTestimonialsForPreview}
                config={{
                  theme:
                    detailDesign.id === 'dark-contrast-cards'
                      ? 'dark'
                      : 'light',
                  accentColor: detailDesign.accentHex,
                  visibleCount: 3,
                }}
              />
            </div>
            <p className="text-xs text-zinc-500">
              <strong>Layout Specs:</strong> {detailDesign.specs}
            </p>
          </div>

          <div className="px-6 sm:px-7 py-4 bg-[#fffafa] border-t border-red-50 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-zinc-500">
              Target Project:{' '}
              <strong>{activeProject?.name || 'None selected'}</strong>
            </span>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                className="rounded-xl border-red-100"
                onClick={() => setDetailDesign(null)}
              >
                Close
              </Button>
              <Button
                size="sm"
                className="rounded-xl bg-gradient-to-b from-[#ef4444] via-[#dc2626] to-[#991b1b]"
                onClick={() => handleUseDesign(detailDesign)}
              >
                Customize in Studio
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
