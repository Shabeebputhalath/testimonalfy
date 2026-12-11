import { Blocks, Check, Code2, Copy } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { TestimonialCardPreview } from '../../components/marketing/TestimonialCardPreview';
import { Badge, Button } from '../../components/ui';
import { INITIAL_PROJECTS, INITIAL_WIDGETS } from '../../data/dashboardData';
import { SAMPLE_TESTIMONIALS } from '../../data/marketingData';

const DESIGN_PARAM_TO_VARIANT = {
  'minimal-editorial': 'minimal',
  'saas-grid': 'minimal',
  'spotlight-carousel': 'carousel',
  'modern-wall': 'minimal',
  'compact-trust-strip': 'carousel',
  'dark-contrast-cards': 'dark',
};

export function WidgetsPage() {
  const outletContext = useOutletContext() || {};
  const searchQuery = (outletContext.searchQuery || '').trim().toLowerCase();
  const [searchParams] = useSearchParams();
  const paramDesign = searchParams.get('design');
  const paramProject = searchParams.get('project');

  const initialVariant = DESIGN_PARAM_TO_VARIANT[paramDesign] || 'minimal';
  const [selectedStyle, setSelectedStyle] = useState(initialVariant);
  const [selectedTheme, setSelectedTheme] = useState(
    paramDesign === 'dark-contrast-cards' ? 'dark' : 'light',
  );
  const [selectedProjectId, setSelectedProjectId] = useState(
    paramProject || INITIAL_PROJECTS[0].id,
  );
  const [showDate, setShowDate] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);

  const activeProject =
    INITIAL_PROJECTS.find((p) => p.id === selectedProjectId) ||
    INITIAL_PROJECTS[0];

  const visibleWidgets = useMemo(() => {
    if (!searchQuery) return INITIAL_WIDGETS;
    return INITIAL_WIDGETS.filter((w) =>
      [w.name, w.project, w.design].some((v) =>
        v.toLowerCase().includes(searchQuery),
      ),
    );
  }, [searchQuery]);

  const effectiveVariant = selectedTheme === 'dark' ? 'dark' : selectedStyle;
  const embedSnippet = `<script src="https://cdn.testimonalfy.app/embed.js" data-key="${activeProject.publicKey}" data-style="${effectiveVariant}" async></script>`;

  function handleCopyEmbed() {
    navigator.clipboard?.writeText(embedSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1600);
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-[26px] font-bold tracking-tight text-[#111827]">
            My Widgets
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
            Customize widget styles, assign a website project, preview live
            cards, and copy your embed script tag.
          </p>
        </div>
        <Badge variant="brand">Live Studio</Badge>
      </div>

      {/* Interactive Split Studio + Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-5">
        <div className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] space-y-5 animate-hero-card">
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-xl bg-[#991b1b] text-white flex items-center justify-center">
              <Blocks className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#111827]">
                Widget Configuration
              </h2>
              <p className="text-xs text-zinc-400">
                Target Project: {activeProject.name} ({activeProject.domain})
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-2">
                Website Project
              </label>
              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-red-100 bg-[#fffafa] text-xs font-medium text-[#111827] focus:outline-none focus:border-red-300"
              >
                {INITIAL_PROJECTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.domain})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-2">
                Layout Style
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'minimal', label: 'Minimal Card' },
                  { id: 'carousel', label: 'Spotlight Carousel' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedStyle(opt.id)}
                    className={`px-3 py-2 rounded-xl border text-xs font-semibold text-left transition-all cursor-pointer ${
                      selectedStyle === opt.id
                        ? 'bg-[#fef2f2] border-[#dc2626] text-[#991b1b]'
                        : 'bg-white border-red-100/80 text-zinc-600 hover:border-red-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-2">
                Surface Theme
              </label>
              <div className="inline-flex rounded-xl bg-[#fff7f7] border border-red-100 p-1 gap-1">
                {[
                  { id: 'light', label: 'Clean White' },
                  { id: 'dark', label: 'Crimson Dark' },
                ].map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setSelectedTheme(theme.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      selectedTheme === theme.id
                        ? 'bg-[#dc2626] text-white'
                        : 'text-zinc-600 hover:text-[#dc2626]'
                    }`}
                  >
                    {theme.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-medium text-zinc-600">
                Show verification tag
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={showDate}
                onClick={() => setShowDate((prev) => !prev)}
                className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer ${
                  showDate ? 'bg-[#dc2626]' : 'bg-zinc-200'
                }`}
              >
                <span
                  className={`block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                    showDate ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Embed Snippet Box */}
          <div className="pt-3 border-t border-red-50 space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111827]">
                <Code2 className="h-3.5 w-3.5 text-[#dc2626]" />
                Embed Code
              </span>
              <Button size="sm" variant="secondary" onClick={handleCopyEmbed}>
                {copiedCode ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#dc2626]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Script
                  </>
                )}
              </Button>
            </div>
            <pre className="rounded-xl bg-[#fff6f6] border border-red-100 p-3 text-[11px] font-mono text-[#991b1b] overflow-x-auto whitespace-pre-wrap break-all">
              {embedSnippet}
            </pre>
          </div>
        </div>

        {/* Live Rendered Preview Panel */}
        <div
          className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)] flex flex-col justify-between animate-hero-card"
          style={{ animationDelay: '90ms' }}
        >
          <div className="flex items-center justify-between pb-4">
            <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#111827]">
              Live Widget Preview
            </h2>
            <span className="text-[11px] font-medium text-zinc-400">
              {activeProject.name}
            </span>
          </div>

          <div
            className={`flex-1 rounded-2xl border p-6 sm:p-8 flex items-center justify-center transition-colors duration-300 ${
              selectedTheme === 'dark'
                ? 'bg-[#991b1b] border-red-700'
                : 'bg-[#fff7f7] border-red-100/70'
            }`}
          >
            <div className="w-full max-w-md">
              <TestimonialCardPreview
                item={{
                  ...SAMPLE_TESTIMONIALS[0],
                  tag: showDate ? SAMPLE_TESTIMONIALS[0].tag : activeProject.name,
                }}
                variant={effectiveVariant}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Active Widgets Table */}
      <div className="rounded-2xl bg-white border border-red-100/80 p-5 sm:p-6 shadow-[0_8px_28px_-16px_rgba(220,38,38,0.14)]">
        <div className="flex items-center justify-between pb-4">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
            Saved Widgets
          </h2>
          <span className="text-xs text-zinc-400">
            {visibleWidgets.length} widgets
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-red-50 text-xs font-medium text-zinc-400">
                <th className="py-3 pr-4">Widget Name</th>
                <th className="py-3 px-4">Project</th>
                <th className="py-3 px-4">Design</th>
                <th className="py-3 px-4">Views</th>
                <th className="py-3 pl-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-red-50/70 text-[13px]">
              {visibleWidgets.map((widget) => (
                <tr
                  key={widget.id}
                  className="hover:bg-[#fffafa] transition-colors"
                >
                  <td className="py-3.5 pr-4 font-semibold text-[#111827]">
                    {widget.name}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-500">
                    {widget.project}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-600">{widget.design}</td>
                  <td className="py-3.5 px-4 text-zinc-600 tabular-nums">
                    {widget.views}
                  </td>
                  <td className="py-3.5 pl-4 text-right">
                    <Badge
                      variant={widget.status === 'Live' ? 'brand' : 'neutral'}
                    >
                      {widget.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
