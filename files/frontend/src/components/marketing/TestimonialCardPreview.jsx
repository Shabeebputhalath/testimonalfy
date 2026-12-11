import { Quote, Star } from 'lucide-react';

export function StarRow({ rating = 5, size = 'sm', className = '' }) {
  const iconSize = size === 'xs' ? 'h-3 w-3' : 'h-3.5 w-3.5';

  return (
    <div
      className={`inline-flex items-center gap-0.5 ${className}`}
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={`${iconSize} ${
            index < rating
              ? 'fill-amber-400 text-amber-400'
              : 'fill-surface-200 text-surface-200'
          }`}
        />
      ))}
    </div>
  );
}

export function TestimonialCardPreview({
  item,
  testimonial,
  variant = 'minimal',
  className = '',
}) {
  const data = item || testimonial;
  if (!data) return null;

  const isDark = variant === 'dark';
  const isCarousel = variant === 'carousel';

  const containerStyles = isDark
    ? 'bg-[#7f1d1d] border-red-400/35 text-white'
    : 'bg-surface-0 border-surface-200 text-ink-900';

  const quoteTextStyles = isDark
    ? 'text-red-50'
    : isCarousel
      ? 'text-ink-900 text-sm sm:text-base leading-relaxed'
      : 'text-ink-700 text-sm leading-relaxed';

  const metaStyles = isDark ? 'text-red-100/80' : 'text-ink-500';

  return (
    <article
      className={`rounded-2xl border p-5 shadow-xs transition-all duration-200 ${containerStyles} ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <StarRow rating={data.rating} />
        {isCarousel ? (
          <Quote className="h-4 w-4 text-brand-500/70 shrink-0" />
        ) : (
          <span
            className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
              isDark
                ? 'bg-white/15 text-red-50'
                : 'bg-surface-100 text-ink-500'
            }`}
          >
            {data.tag}
          </span>
        )}
      </div>

      <p className={quoteTextStyles}>&ldquo;{data.quote}&rdquo;</p>

      <div
        className={`mt-4 pt-3.5 border-t flex items-center gap-3 ${
          isDark ? 'border-white/15' : 'border-surface-100'
        }`}
      >
        <div
          className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
            isDark ? 'bg-white text-[#991b1b]' : data.avatarBg
          }`}
        >
          {data.initials}
        </div>
        <div className="min-w-0">
          <div
            className={`text-xs font-semibold truncate ${
              isDark ? 'text-white' : 'text-ink-900'
            }`}
          >
            {data.name}
          </div>
          <div className={`text-[11px] truncate ${metaStyles}`}>
            {data.role}, {data.company}
          </div>
        </div>
      </div>
    </article>
  );
}
