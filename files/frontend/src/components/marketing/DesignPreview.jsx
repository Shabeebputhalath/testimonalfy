import { ArrowRight, Eye, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DESIGN_LIBRARY_ITEMS,
  SAMPLE_TESTIMONIALS,
} from '../../data/marketingData';
import { Badge, Button } from '../ui';
import { StarRow, TestimonialCardPreview } from './TestimonialCardPreview';

function DesignThumbnail({ layoutType, accentHex }) {
  if (layoutType === 'minimal') {
    return (
      <div className="h-36 rounded-xl bg-surface-50 border border-surface-200 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <StarRow rating={5} size="xs" />
          <span
            className="h-1.5 w-8 rounded-full"
            style={{ backgroundColor: accentHex }}
          />
        </div>
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded bg-ink-900/10" />
          <div className="h-2 w-4/5 rounded bg-ink-900/10" />
        </div>
        <div className="flex items-center gap-2">
          <span className="h-5 w-5 rounded-full bg-brand-100" />
          <div className="space-y-1">
            <div className="h-1.5 w-16 rounded bg-ink-900/20" />
            <div className="h-1.5 w-10 rounded bg-ink-900/10" />
          </div>
        </div>
      </div>
    );
  }

  if (layoutType === 'grid') {
    return (
      <div className="h-36 rounded-xl bg-surface-50 border border-surface-200 p-3 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((col) => (
          <div
            key={col}
            className="rounded-lg bg-surface-0 border border-surface-200 p-2 flex flex-col justify-between"
          >
            <div
              className="h-1.5 w-6 rounded-full"
              style={{ backgroundColor: accentHex }}
            />
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded bg-surface-200" />
              <div className="h-1.5 w-3/4 rounded bg-surface-200" />
            </div>
            <div className="flex items-center gap-1">
              <span className="h-3.5 w-3.5 rounded-full bg-blue-100" />
              <span className="h-1.5 w-8 rounded bg-surface-200" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (layoutType === 'carousel') {
    return (
      <div className="h-36 rounded-xl bg-gradient-to-br from-surface-50 to-brand-50/70 border border-surface-200 p-3.5 flex flex-col items-center justify-between">
        <div className="w-full flex-1 rounded-lg bg-surface-0 border border-surface-200 p-3 flex flex-col items-center justify-center gap-2 shadow-xs">
          <StarRow rating={5} size="xs" />
          <div className="h-2 w-3/4 rounded bg-ink-900/15" />
          <div className="h-1.5 w-1/2 rounded bg-ink-900/10" />
        </div>
        <div className="flex items-center gap-1 pt-2">
          <span
            className="h-1.5 w-4 rounded-full"
            style={{ backgroundColor: accentHex }}
          />
          <span className="h-1.5 w-1.5 rounded-full bg-surface-200" />
          <span className="h-1.5 w-1.5 rounded-full bg-surface-200" />
        </div>
      </div>
    );
  }

  if (layoutType === 'wall') {
    return (
      <div className="h-36 rounded-xl bg-surface-50 border border-surface-200 p-3 grid grid-cols-2 gap-2">
        <div className="space-y-2">
          <div className="h-14 rounded-lg bg-surface-0 border border-surface-200 p-2 space-y-1">
            <div className="h-1.5 w-8 rounded bg-amber-300" />
            <div className="h-1.5 w-full rounded bg-surface-200" />
            <div className="h-1.5 w-2/3 rounded bg-surface-200" />
          </div>
          <div className="h-12 rounded-lg bg-surface-0 border border-surface-200 p-2 space-y-1">
            <div className="h-1.5 w-10 rounded bg-surface-200" />
            <div className="h-1.5 w-4/5 rounded bg-surface-100" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-11 rounded-lg bg-surface-0 border border-surface-200 p-2 space-y-1">
            <div className="h-1.5 w-6 rounded bg-amber-300" />
            <div className="h-1.5 w-full rounded bg-surface-200" />
          </div>
          <div className="h-15 rounded-lg bg-surface-0 border border-surface-200 p-2 space-y-1">
            <div className="h-1.5 w-12 rounded bg-surface-200" />
            <div className="h-1.5 w-full rounded bg-surface-100" />
            <div className="h-1.5 w-3/4 rounded bg-surface-100" />
          </div>
        </div>
      </div>
    );
  }

  if (layoutType === 'strip') {
    return (
      <div className="h-36 rounded-xl bg-surface-50 border border-surface-200 p-4 flex flex-col justify-center gap-2.5">
        <div className="rounded-lg bg-surface-0 border border-surface-200 px-3 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <StarRow rating={5} size="xs" />
            <span className="h-1.5 w-14 rounded bg-ink-900/15" />
          </div>
          <span
            className="h-3 w-10 rounded-full opacity-25"
            style={{ backgroundColor: accentHex }}
          />
        </div>
        <div className="rounded-lg bg-surface-0 border border-surface-200 px-3 py-2 flex items-center gap-2.5">
          <span className="h-5 w-5 rounded-full bg-emerald-100 shrink-0" />
          <div className="flex-1 space-y-1">
            <div className="h-1.5 w-full rounded bg-surface-200" />
            <div className="h-1.5 w-2/3 rounded bg-surface-100" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-36 rounded-xl bg-ink-900 border border-ink-700 p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <StarRow rating={5} size="xs" />
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: accentHex }}
        />
      </div>
      <div className="space-y-1.5">
        <div className="h-2 w-full rounded bg-white/20" />
        <div className="h-2 w-3/4 rounded bg-white/15" />
      </div>
      <div className="flex items-center gap-2">
        <span className="h-5 w-5 rounded-full bg-brand-500/30" />
        <div className="space-y-1">
          <div className="h-1.5 w-14 rounded bg-white/25" />
          <div className="h-1.5 w-10 rounded bg-white/15" />
        </div>
      </div>
    </div>
  );
}

export function DesignPreview() {
  const [previewDesign, setPreviewDesign] = useState(null);

  return (
    <section
      id="design-library"
      className="py-16 sm:py-24 bg-surface-0 border-b border-surface-200/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <Badge variant="brand">Design Library</Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-ink-900">
              Professionally designed templates, ready out of the box
            </h2>
            <p className="text-sm sm:text-base text-ink-500 leading-relaxed">
              Start with a free or Pro layout, customize colors and typography,
              and preview how it renders before embedding.
            </p>
          </div>

          <Link to="/register" className="shrink-0">
            <Button variant="secondary" size="lg" className="rounded-full">
              Explore all designs
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESIGN_LIBRARY_ITEMS.map((design) => (
            <div
              key={design.id}
              className="rounded-2xl border border-surface-200 bg-surface-0 p-5 shadow-xs hover:border-brand-100 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <DesignThumbnail
                  layoutType={design.layoutType}
                  accentHex={design.accentHex}
                />

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-ink-900">
                      {design.name}
                    </h3>
                    <Badge
                      variant={design.tier === 'Pro' ? 'brand' : 'neutral'}
                    >
                      {design.tier}
                    </Badge>
                  </div>
                  <p className="text-xs font-medium text-ink-400">
                    {design.category}
                  </p>
                  <p className="text-sm text-ink-500 leading-relaxed pt-1">
                    {design.description}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-surface-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewDesign(design)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700 transition-colors cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview design
                </button>
                <Link
                  to="/register"
                  className="text-xs font-medium text-ink-500 hover:text-ink-900 transition-colors"
                >
                  Use template &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <Link to="/register">
            <Button size="lg" className="rounded-full px-7">
              Explore all designs
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Interactive Design Preview Modal */}
      {previewDesign && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="design-preview-modal-title"
          className="fixed inset-0 z-50 bg-ink-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewDesign(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-surface-0 border border-surface-200 shadow-2xl overflow-hidden animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-surface-200 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3
                    id="design-preview-modal-title"
                    className="text-base font-semibold text-ink-900"
                  >
                    {previewDesign.name}
                  </h3>
                  <Badge
                    variant={
                      previewDesign.tier === 'Pro' ? 'brand' : 'neutral'
                    }
                  >
                    {previewDesign.tier}
                  </Badge>
                </div>
                <p className="text-xs text-ink-500 mt-0.5">
                  Sample interactive preview using placeholder customer reviews
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPreviewDesign(null)}
                aria-label="Close design preview"
                className="p-2 rounded-lg text-ink-500 hover:bg-surface-100 hover:text-ink-900 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 bg-surface-50 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SAMPLE_TESTIMONIALS.slice(0, 2).map((item) => (
                  <TestimonialCardPreview
                    key={item.id}
                    item={item}
                    variant={
                      previewDesign.layoutType === 'dark'
                        ? 'dark'
                        : previewDesign.layoutType === 'carousel'
                          ? 'carousel'
                          : 'minimal'
                    }
                  />
                ))}
              </div>
            </div>

            <div className="px-6 py-4 border-t border-surface-200 bg-surface-0 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-ink-500">
                Customize colors, borders, and content after creating your account.
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setPreviewDesign(null)}
                >
                  Close
                </Button>
                <Link to="/register" onClick={() => setPreviewDesign(null)}>
                  <Button size="sm" className="rounded-full px-4">
                    Use this design
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
