import { ArrowUpRight, FolderKanban, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import {
  StarRow,
  TestimonialCardPreview,
} from '../../components/marketing/TestimonialCardPreview';
import { Badge, Button } from '../../components/ui';
import { INITIAL_PROJECTS } from '../../data/dashboardData';
import {
  DESIGN_LIBRARY_ITEMS,
  SAMPLE_TESTIMONIALS,
} from '../../data/marketingData';

function MiniDesignAnatomy({ layoutType, sample, secondSample }) {
  if (layoutType === 'dark') {
    return (
      <TestimonialCardPreview
        item={sample}
        variant="dark"
        className="!p-4 !shadow-none"
      />
    );
  }

  if (layoutType === 'carousel') {
    return (
      <TestimonialCardPreview
        item={sample}
        variant="carousel"
        className="!p-4 !shadow-none"
      />
    );
  }

  if (layoutType === 'grid') {
    return (
      <div className="grid grid-cols-2 gap-2.5">
        {[sample, secondSample].map((entry) => (
          <div
            key={entry.id}
            className="rounded-xl bg-white border border-red-100 p-3 space-y-1.5"
          >
            <StarRow rating={entry.rating} size="xs" />
            <p className="text-[11px] text-zinc-600 line-clamp-2 leading-snug">
              &ldquo;{entry.quote}&rdquo;
            </p>
            <div className="text-[10px] font-semibold text-[#111827] truncate">
              {entry.name}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (layoutType === 'wall') {
    return (
      <div className="space-y-2">
        <div className="rounded-xl bg-white border-l-2 border-[#dc2626] p-3 space-y-1">
          <StarRow rating={sample.rating} size="xs" />
          <p className="text-[11px] text-zinc-700 line-clamp-2 leading-snug">
            &ldquo;{sample.quote}&rdquo;
          </p>
          <div className="text-[10px] font-semibold text-[#991b1b]">
            {sample.name} · {sample.company}
          </div>
        </div>
        <div className="rounded-xl bg-white border border-red-100 px-3 py-2 flex items-center justify-between">
          <span className="text-[10px] font-medium text-zinc-600 truncate">
            {secondSample.name} · {secondSample.company}
          </span>
          <StarRow rating={5} size="xs" />
        </div>
      </div>
    );
  }

  if (layoutType === 'strip') {
    return (
      <div className="rounded-xl bg-white border border-red-100 p-3.5 flex items-center justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2">
            <StarRow rating={5} size="xs" />
            <span className="text-[10px] font-semibold text-[#dc2626]">
              4.9 / 5.0
            </span>
          </div>
          <p className="text-[11px] text-zinc-600 truncate">
            &ldquo;{sample.quote}&rdquo;
          </p>
          <p className="text-[10px] font-semibold text-[#111827]">
            {sample.name} — {sample.company}
          </p>
        </div>
        <span className="h-8 w-8 rounded-full bg-[#dc2626] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
          {sample.initials}
        </span>
      </div>
    );
  }

  return (
    <TestimonialCardPreview
      item={sample}
      variant="minimal"
      className="!p-4 !shadow-none"
    />
  );
}

export function DesignLibraryPage() {
  const outletContext = useOutletContext() || {};
  const searchQuery = (outletContext.searchQuery || '').trim().toLowerCase();
  const [tierFilter, setTierFilter] = useState('All');
  const [selectedProjectId, setSelectedProjectId] = useState(
    INITIAL_PROJECTS[0].id,
  );
  const navigate = useNavigate();

  const activeProject =
    INITIAL_PROJECTS.find((p) => p.id === selectedProjectId) ||
    INITIAL_PROJECTS[0];

  const visibleDesigns = useMemo(() => {
    return DESIGN_LIBRARY_ITEMS.filter((item) => {
      const matchesTier =
        tierFilter === 'All' ||
        item.tier.toLowerCase() === tierFilter.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery) ||
        item.category.toLowerCase().includes(searchQuery) ||
        item.description.toLowerCase().includes(searchQuery);
      return matchesTier && matchesSearch;
    });
  }, [tierFilter, searchQuery]);

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header + Tier Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-[26px] font-bold tracking-tight text-[#111827]">
            Design Library
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
            Choose a testimonial widget design for your website project, then
            customize colors and publish with one embed snippet.
          </p>
        </div>

        <div className="inline-flex items-center rounded-xl bg-white border border-red-100 p-1 gap-1">
          {['All', 'Free', 'Pro'].map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                tierFilter === tier
                  ? 'bg-[#dc2626] text-white shadow-xs'
                  : 'text-zinc-500 hover:text-[#dc2626]'
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      {/* Testimonalfy Project Target Bar */}
      <div className="rounded-2xl bg-white border border-red-100/80 p-4 sm:px-5 flex flex-wrap items-center justify-between gap-4 shadow-[0_8px_24px_-16px_rgba(220,38,38,0.12)]">
        <div className="flex items-center gap-3">
          <span className="h-9 w-9 rounded-xl bg-[#991b1b] text-white flex items-center justify-center shrink-0">
            <FolderKanban className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[#111827]">
              Applying design to website project
            </p>
            <p className="text-[11px] text-zinc-400">
              Domain: {activeProject.domain} · Key: {activeProject.publicKey}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {INITIAL_PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProjectId(project.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedProjectId === project.id
                  ? 'bg-[#fef2f2] text-[#991b1b] border border-red-200 font-semibold'
                  : 'bg-white text-zinc-500 border border-transparent hover:bg-red-50/50 hover:text-[#dc2626]'
              }`}
            >
              {project.name}
            </button>
          ))}
        </div>
      </div>

      {/* Curated Widget Design Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {visibleDesigns.map((design, idx) => {
          const sample = SAMPLE_TESTIMONIALS[idx % SAMPLE_TESTIMONIALS.length];
          const secondSample =
            SAMPLE_TESTIMONIALS[(idx + 1) % SAMPLE_TESTIMONIALS.length];
          return (
            <div
              key={design.id}
              style={{ animationDelay: `${40 + idx * 60}ms` }}
              className="group rounded-2xl bg-white border border-red-100/80 p-5 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_20px_42px_-16px_rgba(220,38,38,0.22)] transition-all duration-300 flex flex-col justify-between gap-4 animate-hero-card"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#991b1b]">
                    <Sparkles className="h-3.5 w-3.5 text-[#dc2626]" />
                    <span>
                      0{idx + 1} · {design.category}
                    </span>
                  </span>
                  <Badge variant={design.tier === 'Pro' ? 'brand' : 'neutral'}>
                    {design.tier}
                  </Badge>
                </div>

                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
                    {design.name}
                  </h2>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                    {design.description}
                  </p>
                </div>

                {/* Live Layout Preview Frame */}
                <div className="rounded-xl bg-[#fff7f7] border border-red-100/70 p-3 min-h-[168px] flex flex-col justify-center">
                  <MiniDesignAnatomy
                    layoutType={design.layoutType}
                    sample={sample}
                    secondSample={secondSample}
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-red-50 flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-zinc-400">
                  1-line script embed
                </span>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    navigate(
                      `/dashboard/widgets?design=${design.id}&project=${activeProject.id}`,
                    )
                  }
                  className="rounded-xl border-red-200 text-[#991b1b] hover:bg-[#dc2626] hover:text-white hover:border-[#dc2626]"
                >
                  Use for {activeProject.name}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {visibleDesigns.length === 0 && (
        <div className="rounded-2xl bg-white border border-red-100/80 py-12 text-center text-sm text-zinc-400">
          No designs match &ldquo;{searchQuery}&rdquo;.
        </div>
      )}
    </div>
  );
}
