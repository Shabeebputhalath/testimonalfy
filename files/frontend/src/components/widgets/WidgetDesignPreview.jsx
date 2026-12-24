import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Quote,
} from 'lucide-react';
import { useState } from 'react';
import { StarRow } from '../marketing/TestimonialCardPreview';

const FONT_FAMILIES = {
  'Plus Jakarta Sans': '"Plus Jakarta Sans", ui-sans-serif, sans-serif',
  Inter: '"Inter", ui-sans-serif, sans-serif',
  'Georgia Serif': 'Georgia, Cambria, "Times New Roman", serif',
  'Mono Editorial': 'ui-monospace, SFMono-Regular, Menlo, monospace',
};

const SPACING_CLASSES = {
  compact: { pad: 'p-3', gap: 'gap-2.5' },
  balanced: { pad: 'p-4 sm:p-5', gap: 'gap-3.5' },
  spacious: { pad: 'p-5 sm:p-6', gap: 'gap-5' },
};

const DEFAULT_CONFIG = {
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

export function WidgetDesignPreview({
  designId = 'minimal-editorial',
  testimonials = [],
  config = {},
  compact = false,
}) {
  const [slideIndex, setSlideIndex] = useState(0);
  const merged = { ...DEFAULT_CONFIG, ...config };
  const spacing = SPACING_CLASSES[merged.spacing] || SPACING_CLASSES.balanced;
  const visibleItems = testimonials.slice(
    0,
    Math.max(1, Number(merged.visibleCount) || 3),
  );

  if (visibleItems.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-red-200 bg-[#fffafa] py-10 px-6 text-center text-xs text-zinc-400">
        Select at least one testimonial to preview this widget layout.
      </div>
    );
  }

  const isDarkTheme =
    merged.theme === 'dark' || designId === 'dark-contrast-cards';
  const cardBg = isDarkTheme
    ? merged.bgColor === '#ffffff' || merged.bgColor === '#fff7f7'
      ? '#7f1d1d'
      : merged.bgColor
    : merged.bgColor;
  const cardText = isDarkTheme
    ? merged.textColor === '#111827'
      ? '#ffffff'
      : merged.textColor
    : merged.textColor;
  const mutedText = isDarkTheme ? 'rgba(254, 226, 226, 0.78)' : '#6b7280';
  const borderColor = isDarkTheme
    ? 'rgba(255, 255, 255, 0.16)'
    : 'rgba(220, 38, 38, 0.14)';

  const baseFontStyle = {
    fontFamily:
      FONT_FAMILIES[merged.fontFamily] || FONT_FAMILIES['Plus Jakarta Sans'],
  };

  function renderAttribution(item, index = 0) {
    if (!merged.showName && !merged.showCompany) return null;
    return (
      <div
        className="flex items-center gap-2.5 pt-2.5 border-t"
        style={{ borderColor }}
      >
        <span
          className="h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
          style={{
            backgroundColor: isDarkTheme
              ? '#ffffff'
              : index % 2 === 0
                ? merged.accentColor
                : '#fee2e2',
            color: isDarkTheme
              ? '#991b1b'
              : index % 2 === 0
                ? '#ffffff'
                : '#991b1b',
          }}
        >
          {item.initials}
        </span>
        <div className="min-w-0">
          {merged.showName && (
            <div
              className="text-xs font-semibold truncate"
              style={{ color: cardText }}
            >
              {item.customerName}
            </div>
          )}
          {merged.showCompany && (
            <div className="text-[10.5px] truncate" style={{ color: mutedText }}>
              {item.companyDesignation}
            </div>
          )}
        </div>
      </div>
    );
  }

  /* 3. Spotlight Carousel & 8. Horizontal Testimonial Slider */
  if (
    designId === 'spotlight-carousel' ||
    designId === 'horizontal-slider'
  ) {
    const safeIdx = slideIndex % visibleItems.length;
    const current = visibleItems[safeIdx];
    const nextItem = visibleItems[(safeIdx + 1) % visibleItems.length];

    return (
      <div style={baseFontStyle} className="space-y-3">
        <div
          className={`grid gap-3 ${
            designId === 'horizontal-slider' && visibleItems.length > 1
              ? compact
                ? 'grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1'
          }`}
        >
          {(designId === 'horizontal-slider' && visibleItems.length > 1
            ? [current, nextItem]
            : [current]
          ).map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className={`${merged.borderRadius} ${spacing.pad} border shadow-xs flex flex-col justify-between gap-3 transition-all`}
              style={{
                backgroundColor: cardBg,
                color: cardText,
                borderColor,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                {merged.showRating ? (
                  <StarRow rating={item.rating} size="xs" />
                ) : (
                  <span />
                )}
                <Quote
                  className="h-4 w-4 shrink-0"
                  style={{ color: merged.accentColor }}
                />
              </div>

              <p
                className={`${
                  compact ? 'text-[11.5px] line-clamp-3' : 'text-xs sm:text-sm'
                } leading-relaxed`}
                style={{ color: cardText }}
              >
                &ldquo;{item.content}&rdquo;
              </p>

              {renderAttribution(item, idx)}
            </article>
          ))}
        </div>

        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5">
            {visibleItems.map((entry, idx) => (
              <button
                key={entry.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
                className="h-1.5 rounded-full transition-all cursor-pointer"
                style={{
                  width: idx === safeIdx ? '18px' : '6px',
                  backgroundColor:
                    idx === safeIdx ? merged.accentColor : '#fecaca',
                }}
              />
            ))}
          </div>
          {visibleItems.length > 1 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setSlideIndex(
                    (prev) =>
                      (prev - 1 + visibleItems.length) % visibleItems.length,
                  )
                }
                className="h-6 w-6 rounded-full border border-red-200 bg-white text-zinc-700 flex items-center justify-center hover:text-[#dc2626] cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setSlideIndex((prev) => (prev + 1) % visibleItems.length)
                }
                className="h-6 w-6 rounded-full border border-red-200 bg-white text-zinc-700 flex items-center justify-center hover:text-[#dc2626] cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* 5. Compact Trust Strip */
  if (designId === 'compact-trust-strip') {
    const lead = visibleItems[0];
    return (
      <div
        style={{
          ...baseFontStyle,
          backgroundColor: cardBg,
          color: cardText,
          borderColor,
        }}
        className={`${merged.borderRadius} ${spacing.pad} border shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
      >
        <div className="space-y-1.5 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            {merged.showRating && <StarRow rating={lead.rating} size="xs" />}
            <span
              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
              style={{
                backgroundColor: isDarkTheme
                  ? 'rgba(255,255,255,0.16)'
                  : '#fef2f2',
                color: isDarkTheme ? '#ffffff' : merged.accentColor,
              }}
            >
              <CheckCircle2 className="h-3 w-3" />
              4.9 / 5 Verified
            </span>
          </div>
          <p
            className="text-xs leading-snug line-clamp-2"
            style={{ color: cardText }}
          >
            &ldquo;{lead.content}&rdquo;
          </p>
          {(merged.showName || merged.showCompany) && (
            <p className="text-[10.5px] font-semibold" style={{ color: mutedText }}>
              {merged.showName ? lead.customerName : ''}
              {merged.showName && merged.showCompany ? ' · ' : ''}
              {merged.showCompany ? lead.companyDesignation : ''}
            </p>
          )}
        </div>

        <div className="flex items-center -space-x-2 shrink-0">
          {visibleItems.slice(0, 3).map((entry) => (
            <span
              key={entry.id}
              className="h-8 w-8 rounded-full border-2 border-white text-[10px] font-bold flex items-center justify-center"
              style={{
                backgroundColor: merged.accentColor,
                color: '#ffffff',
              }}
            >
              {entry.initials}
            </span>
          ))}
        </div>
      </div>
    );
  }

  /* 7. Single Featured Testimonial */
  if (designId === 'single-featured-testimonial') {
    const hero = visibleItems[0];
    return (
      <article
        style={{
          ...baseFontStyle,
          backgroundColor: cardBg,
          color: cardText,
          borderColor,
        }}
        className={`${merged.borderRadius} ${spacing.pad} border shadow-xs space-y-3 text-center`}
      >
        <div className="flex justify-center">
          <span
            className="h-8 w-8 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: isDarkTheme ? 'rgba(255,255,255,0.16)' : '#fef2f2',
              color: isDarkTheme ? '#ffffff' : merged.accentColor,
            }}
          >
            <Quote className="h-4 w-4" />
          </span>
        </div>

        {merged.showRating && (
          <div className="flex justify-center">
            <StarRow rating={hero.rating} />
          </div>
        )}

        <p
          className={`${
            compact ? 'text-xs line-clamp-3' : 'text-sm sm:text-base'
          } font-medium leading-relaxed max-w-md mx-auto`}
          style={{ color: cardText }}
        >
          &ldquo;{hero.content}&rdquo;
        </p>

        {(merged.showName || merged.showCompany) && (
          <div className="pt-1">
            {merged.showName && (
              <div className="text-xs font-bold" style={{ color: cardText }}>
                {hero.customerName}
              </div>
            )}
            {merged.showCompany && (
              <div className="text-[11px]" style={{ color: mutedText }}>
                {hero.companyDesignation}
              </div>
            )}
          </div>
        )}
      </article>
    );
  }

  /* 10. Elegant Quote Layout */
  if (designId === 'elegant-quote-layout') {
    const items = visibleItems.slice(0, compact ? 1 : 2);
    return (
      <div style={baseFontStyle} className={`grid ${spacing.gap}`}>
        {items.map((item, idx) => (
          <article
            key={item.id}
            style={{
              backgroundColor: cardBg,
              color: cardText,
              borderColor,
              borderLeftWidth: '4px',
              borderLeftColor: merged.accentColor,
            }}
            className={`${merged.borderRadius} ${spacing.pad} border shadow-xs space-y-2.5`}
          >
            <div className="flex items-center justify-between gap-2">
              {merged.showRating && <StarRow rating={item.rating} size="xs" />}
              <span
                className="text-[10px] font-semibold uppercase tracking-wider"
                style={{ color: merged.accentColor }}
              >
                Verified Story
              </span>
            </div>
            <blockquote
              className={`${
                compact ? 'text-[11.5px] line-clamp-2' : 'text-xs sm:text-sm'
              } italic leading-relaxed`}
              style={{ color: cardText }}
            >
              &ldquo;{item.content}&rdquo;
            </blockquote>
            {renderAttribution(item, idx)}
          </article>
        ))}
      </div>
    );
  }

  /* 4. Masonry Testimonial Wall */
  if (designId === 'masonry-wall') {
    const items = visibleItems.slice(0, compact ? 2 : 4);
    return (
      <div
        style={baseFontStyle}
        className={`grid ${
          compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'
        } ${spacing.gap} items-start`}
      >
        {items.map((item, idx) => (
          <article
            key={item.id}
            style={{
              backgroundColor: cardBg,
              color: cardText,
              borderColor,
              borderTopWidth: '3px',
              borderTopColor: merged.accentColor,
            }}
            className={`${merged.borderRadius} ${spacing.pad} border shadow-xs space-y-2.5`}
          >
            {merged.showRating && <StarRow rating={item.rating} size="xs" />}
            <p
              className={`${
                compact
                  ? idx === 0
                    ? 'text-[11px] line-clamp-3'
                    : 'text-[11px] line-clamp-2'
                  : 'text-xs leading-relaxed'
              }`}
              style={{ color: cardText }}
            >
              &ldquo;{item.content}&rdquo;
            </p>
            {renderAttribution(item, idx)}
          </article>
        ))}
      </div>
    );
  }

  /* 9. Customer Review Grid & 2. Modern SaaS Grid */
  if (
    designId === 'modern-saas-grid' ||
    designId === 'customer-review-grid'
  ) {
    const items = visibleItems.slice(0, compact ? 2 : 4);
    const isReviewTiles = designId === 'customer-review-grid';
    return (
      <div
        style={baseFontStyle}
        className={`grid grid-cols-1 sm:grid-cols-2 ${spacing.gap}`}
      >
        {items.map((item, idx) => (
          <article
            key={item.id}
            style={{
              backgroundColor: cardBg,
              color: cardText,
              borderColor,
            }}
            className={`${merged.borderRadius} ${spacing.pad} border shadow-xs flex flex-col justify-between gap-2.5`}
          >
            <div className="flex items-center justify-between gap-2">
              {merged.showRating ? (
                <StarRow rating={item.rating} size="xs" />
              ) : (
                <span />
              )}
              <span
                className="rounded-full px-2 py-0.5 text-[9.5px] font-semibold"
                style={{
                  backgroundColor: isDarkTheme
                    ? 'rgba(255,255,255,0.16)'
                    : '#fef2f2',
                  color: isDarkTheme ? '#ffffff' : merged.accentColor,
                }}
              >
                {isReviewTiles ? `${item.rating}.0 · ${item.source}` : 'SaaS Verified'}
              </span>
            </div>

            <p
              className={`${
                compact ? 'text-[11px] line-clamp-2' : 'text-xs leading-relaxed'
              }`}
              style={{ color: cardText }}
            >
              &ldquo;{item.content}&rdquo;
            </p>

            {renderAttribution(item, idx)}
          </article>
        ))}
      </div>
    );
  }

  /* 1. Minimal Testimonial Cards & 6. Dark Contrast Cards (default multi-card renderer) */
  const displayItems = visibleItems.slice(0, compact ? 1 : 3);
  return (
    <div
      style={baseFontStyle}
      className={`grid ${
        displayItems.length > 1 && !compact
          ? 'grid-cols-1 sm:grid-cols-2'
          : 'grid-cols-1'
      } ${spacing.gap}`}
    >
      {displayItems.map((item, idx) => (
        <article
          key={item.id}
          style={{
            backgroundColor: cardBg,
            color: cardText,
            borderColor,
          }}
          className={`${merged.borderRadius} ${spacing.pad} border shadow-xs flex flex-col justify-between gap-3`}
        >
          <div className="flex items-center justify-between gap-2">
            {merged.showRating ? (
              <StarRow rating={item.rating} size="xs" />
            ) : (
              <span />
            )}
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-medium"
              style={{
                backgroundColor: isDarkTheme
                  ? 'rgba(255,255,255,0.14)'
                  : '#fef2f2',
                color: isDarkTheme ? '#fecaca' : merged.accentColor,
              }}
            >
              {item.source || 'Verified'}
            </span>
          </div>

          <p
            className={`${
              compact ? 'text-[11.5px] line-clamp-3' : 'text-xs sm:text-[13px]'
            } leading-relaxed`}
            style={{ color: cardText }}
          >
            &ldquo;{item.content}&rdquo;
          </p>

          {renderAttribution(item, idx)}
        </article>
      ))}
    </div>
  );
}
