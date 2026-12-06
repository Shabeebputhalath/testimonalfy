import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useState } from 'react';
import {
  PRODUCT_LAYOUT_TABS,
  SAMPLE_TESTIMONIALS,
} from '../../data/marketingData';
import { Badge } from '../ui';
import { StarRow, TestimonialCardPreview } from './TestimonialCardPreview';

export function ProductPreview() {
  const [selectedTab, setSelectedTab] = useState('all');
  const [carouselIndex, setCarouselIndex] = useState(0);

  const carouselSlides = SAMPLE_TESTIMONIALS.slice(0, 4);
  const activeSlide = carouselSlides[carouselIndex];

  function handlePrevSlide() {
    setCarouselIndex((prev) =>
      prev === 0 ? carouselSlides.length - 1 : prev - 1
    );
  }

  function handleNextSlide() {
    setCarouselIndex((prev) =>
      prev === carouselSlides.length - 1 ? 0 : prev + 1
    );
  }

  const showMinimal = selectedTab === 'all' || selectedTab === 'minimal';
  const showGrid = selectedTab === 'all' || selectedTab === 'grid';
  const showCarousel = selectedTab === 'all' || selectedTab === 'carousel';
  const showWall = selectedTab === 'all' || selectedTab === 'wall';

  return (
    <section
      id="product-preview"
      className="py-16 sm:py-24 bg-surface-50 border-b border-surface-200/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <Badge variant="brand">Live Widget Previews</Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-ink-900">
              Layouts crafted to fit right into your site
            </h2>
            <p className="text-sm sm:text-base text-ink-500 leading-relaxed">
              Explore sample testimonial widgets across minimal cards, grids,
              interactive carousels, and modern social proof walls.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter product layout previews"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-surface-100 p-1 border border-surface-200"
          >
            {PRODUCT_LAYOUT_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selectedTab === tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  selectedTab === tab.id
                    ? 'bg-surface-0 text-ink-900 shadow-xs'
                    : 'text-ink-500 hover:text-ink-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {/* 1. Minimal Testimonial Cards */}
          {showMinimal && (
            <div className="rounded-2xl border border-surface-200 bg-surface-0 p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-ink-900">
                    Minimal Testimonial Cards
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-500">
                    Clean editorial cards with generous whitespace for landing pages and case studies.
                  </p>
                </div>
                <Badge>Sample Preview</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {SAMPLE_TESTIMONIALS.slice(0, 2).map((item) => (
                  <TestimonialCardPreview
                    key={item.id}
                    item={item}
                    variant="minimal"
                    className="hover:border-brand-100 hover:shadow-md"
                  />
                ))}
              </div>
            </div>
          )}

          {/* 2. Grid Testimonial Layout */}
          {showGrid && (
            <div className="rounded-2xl border border-surface-200 bg-surface-0 p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-ink-900">
                    Grid Testimonial Layout
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-500">
                    Balanced 3-column layout ideal for pricing pages and feature sections.
                  </p>
                </div>
                <Badge>3-Column Grid</Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SAMPLE_TESTIMONIALS.slice(2, 5).map((item) => (
                  <TestimonialCardPreview
                    key={item.id}
                    item={item}
                    variant="grid"
                    className="flex flex-col justify-between"
                  />
                ))}
              </div>
            </div>
          )}

          {/* 3. Carousel Testimonial Layout */}
          {showCarousel && (
            <div className="rounded-2xl border border-surface-200 bg-gradient-to-br from-surface-0 via-surface-0 to-brand-50/50 p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-ink-900">
                    Carousel Testimonial Layout
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-500">
                    Interactive spotlight slider with smooth controls for compact conversion sections.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous sample testimonial"
                    className="h-8 w-8 rounded-full border border-surface-200 bg-surface-0 text-ink-700 hover:bg-surface-100 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next sample testimonial"
                    className="h-8 w-8 rounded-full border border-surface-200 bg-surface-0 text-ink-700 hover:bg-surface-100 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-surface-200 bg-surface-0 p-6 sm:p-8 shadow-sm">
                <div className="max-w-2xl mx-auto text-center space-y-4">
                  <div className="flex items-center justify-center gap-2">
                    <StarRow rating={activeSlide.rating} />
                    <Quote className="h-4 w-4 text-brand-500" />
                  </div>
                  <p className="text-base sm:text-xl font-medium text-ink-900 leading-relaxed">
                    &ldquo;{activeSlide.quote}&rdquo;
                  </p>
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <div
                      className={`h-10 w-10 rounded-full flex items-center justify-center text-xs font-semibold ${activeSlide.avatarBg}`}
                    >
                      {activeSlide.initials}
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-semibold text-ink-900">
                        {activeSlide.name}
                      </div>
                      <div className="text-xs text-ink-500">
                        {activeSlide.role}, {activeSlide.company}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-center gap-1.5">
                  {carouselSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setCarouselIndex(idx)}
                      aria-label={`Show testimonial ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        carouselIndex === idx
                          ? 'w-6 bg-brand-600'
                          : 'w-2 bg-surface-200 hover:bg-ink-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. Modern Testimonial Wall */}
          {showWall && (
            <div className="rounded-2xl border border-surface-200 bg-surface-0 p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-ink-900">
                    Modern Testimonial Wall
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-500">
                    Multi-column wall of love showcasing authentic customer stories in varied lengths.
                  </p>
                </div>
                <Badge variant="brand">Wall of Love</Badge>
              </div>

              <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
                {SAMPLE_TESTIMONIALS.map((item) => (
                  <div key={item.id} className="break-inside-avoid">
                    <TestimonialCardPreview
                      item={item}
                      variant="wall"
                      className="bg-surface-50/50 hover:bg-surface-0"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
