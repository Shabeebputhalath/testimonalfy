import { Check, Code2, Copy } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SAMPLE_TESTIMONIALS } from '../../data/marketingData';
import { StarRow } from './TestimonialCardPreview';

const LEFT_BAR_HEIGHTS = [24, 34, 46, 38, 62, 54, 78, 92, 68, 84, 74, 96];
const RIGHT_BAR_HEIGHTS = [30, 42, 36, 58, 70, 52, 66, 86, 76, 94, 82, 88];
const CENTER_MODES = ['Minimal', 'Grid', 'Carousel', 'Embed'];

function BarMetricStrip({ heights }) {
  return (
    <div className="flex items-end gap-1.5 h-16 pt-2" aria-hidden="true">
      {heights.map((height, idx) => (
        <span
          key={idx}
          className="flex-1 rounded-t-sm bg-gradient-to-t from-[#2563eb] via-[#60a5fa] to-[#dbeafe]"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  const [centerMode, setCenterMode] = useState('Minimal');
  const [copiedEmbed, setCopiedEmbed] = useState(false);

  function handleExploreClick() {
    const target = document.getElementById('design-library');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleCopyEmbed() {
    const snippet =
      '<script src="https://cdn.testimonialui.app/embed.js" data-widget="acme_saas" async></script>';
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(snippet).catch(() => {});
    }
    setCopiedEmbed(true);
    window.setTimeout(() => setCopiedEmbed(false), 1800);
  }

  const leftSample = SAMPLE_TESTIMONIALS[0];
  const rightSample = SAMPLE_TESTIMONIALS[1];
  const centerSamples = SAMPLE_TESTIMONIALS.slice(2, 5);

  return (
    <section className="relative overflow-hidden bg-white border-b border-slate-200/70">
      {/* Main Luminous Sky-Blue Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(90% 70% at 50% 95%, rgba(147, 197, 253, 0.55) 0%, rgba(191, 219, 254, 0.42) 45%, rgba(255, 255, 255, 0) 80%), linear-gradient(180deg, #ffffff 0%, #f7faff 36%, #e7f0ff 76%, #d4e4ff 100%)',
        }}
      />

      {/* Diagonal Sunlight Rays from Top-Left matching the reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[130%] w-[75%] rotate-[24deg] opacity-55"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.85) 18%, rgba(255,255,255,0) 34%, rgba(255,255,255,0.75) 52%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.65) 86%, rgba(255,255,255,0) 100%)',
        }}
      />

      {/* Subtle Crisp Vertical Hairline Grid Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-0 max-w-5xl mx-auto border-x border-[#2563eb]/[0.05]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-0">
        {/* Centered Badge, Headline, Supporting Copy & Dual Pill CTAs */}
        <div className="max-w-3xl mx-auto text-center space-y-5 animate-fade-in-up">
          <div className="inline-flex items-center rounded-full bg-white/95 border border-[#dbeafe] px-4 py-1.5 text-xs font-semibold text-[#1e3a8a] shadow-[0_6px_20px_-4px_rgba(37,99,235,0.14)]">
            Testimonial UI Builder
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-[-0.03em] text-[#0a256e] leading-[1.09]">
            Turn Customer Feedback Into
            <br className="hidden sm:inline" /> Beautiful Website Testimonials.
          </h1>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-[#5b6b8c] leading-relaxed">
            Create, customize and embed beautiful testimonial widgets on your
            website. Choose your design, add customer reviews and publish with a
            simple embed code.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link to="/register">
              <button
                type="button"
                className="h-11 px-7 rounded-full bg-gradient-to-b from-[#3b76f6] to-[#2563eb] text-white text-sm font-medium shadow-[0_12px_26px_-6px_rgba(37,99,235,0.5)] hover:brightness-105 transition-all cursor-pointer"
              >
                Get Started Free
              </button>
            </Link>
            <button
              type="button"
              onClick={handleExploreClick}
              className="h-11 px-7 rounded-full bg-white text-[#0f172a] border border-white/95 text-sm font-medium shadow-[0_8px_22px_-6px_rgba(15,23,42,0.14)] hover:bg-slate-50 transition-all cursor-pointer"
            >
              Explore Designs
            </button>
          </div>
        </div>

        {/* Bottom Horizon Stage: Tilted Flanking Cards + Center Multi-Layout Preview */}
        <div className="relative mt-12 sm:mt-16 min-h-[250px] sm:min-h-[275px] flex items-end justify-center">
          {/* Left Tilted Floating Card (cloning bottom-left tilted Fondo card) */}
          <div className="hidden md:block absolute -left-8 lg:-left-6 -bottom-6 w-[300px] lg:w-[330px] -rotate-[8deg] rounded-2xl bg-white/95 backdrop-blur border border-white shadow-[0_24px_60px_-15px_rgba(30,58,138,0.22)] p-5 select-none">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="text-xs font-semibold text-[#0a256e]">
                Minimal Widget Views
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                Daily
              </span>
            </div>
            <div className="rounded-xl bg-[#f8faff] border border-[#e6efff] p-2.5 mb-2">
              <div className="flex items-center justify-between mb-1">
                <StarRow rating={leftSample.rating} size="xs" />
                <span className="text-[10px] font-medium text-[#2563eb]">
                  {leftSample.company}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 line-clamp-2 leading-snug">
                &ldquo;{leftSample.quote}&rdquo;
              </p>
            </div>
            <BarMetricStrip heights={LEFT_BAR_HEIGHTS} />
          </div>

          {/* Right Tilted Floating Card (cloning bottom-right tilted Fondo card) */}
          <div className="hidden md:block absolute -right-8 lg:-right-6 -bottom-6 w-[300px] lg:w-[330px] rotate-[8deg] rounded-2xl bg-white/95 backdrop-blur border border-white shadow-[0_24px_60px_-15px_rgba(30,58,138,0.22)] p-5 select-none">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="text-xs font-semibold text-[#0a256e]">
                Social Proof Lift
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                Daily
              </span>
            </div>
            <div className="rounded-xl bg-[#f8faff] border border-[#e6efff] p-2.5 mb-2">
              <div className="flex items-center justify-between mb-1">
                <StarRow rating={rightSample.rating} size="xs" />
                <span className="text-[10px] font-medium text-[#2563eb]">
                  {rightSample.company}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 line-clamp-2 leading-snug">
                &ldquo;{rightSample.quote}&rdquo;
              </p>
            </div>
            <BarMetricStrip heights={RIGHT_BAR_HEIGHTS} />
          </div>

          {/* Center Multi-Layout Widget Preview Card (cropped neatly onto bottom baseline) */}
          <div className="relative z-10 w-full max-w-xl rounded-t-2xl sm:rounded-t-3xl bg-white/95 backdrop-blur-md border border-b-0 border-white shadow-[0_-10px_50px_-12px_rgba(30,58,138,0.18)] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#2563eb]" />
                <span className="text-xs font-semibold text-[#0a256e]">
                  Live Widget Preview
                </span>
                <span className="hidden sm:inline text-[11px] text-slate-400">
                  · Sample Layouts
                </span>
              </div>

              <div className="inline-flex items-center rounded-full bg-slate-100 p-0.5 border border-slate-200/70">
                {CENTER_MODES.map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setCenterMode(mode)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                      centerMode === mode
                        ? 'bg-white text-[#0a256e] shadow-xs'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {centerMode === 'Minimal' && (
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {centerSamples.slice(0, 2).map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200/80 bg-[#f9fbff] p-3.5 space-y-2"
                  >
                    <StarRow rating={item.rating} size="xs" />
                    <p className="text-xs text-slate-700 leading-relaxed line-clamp-2">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <span
                        className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-semibold ${item.avatarBg}`}
                      >
                        {item.initials}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold text-[#0a256e] truncate">
                          {item.name}
                        </div>
                        <div className="text-[10px] text-slate-500 truncate">
                          {item.company}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {centerMode === 'Grid' && (
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {centerSamples.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200/80 bg-[#f9fbff] p-3 space-y-1.5"
                  >
                    <StarRow rating={item.rating} size="xs" />
                    <p className="text-[11px] text-slate-700 line-clamp-2 leading-snug">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <div className="text-[10px] font-semibold text-[#0a256e] truncate pt-0.5">
                      {item.name} · {item.company}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {centerMode === 'Carousel' && (
              <div className="pt-4">
                <div className="rounded-xl border border-slate-200/80 bg-[#f9fbff] p-4 text-center space-y-2">
                  <div className="flex justify-center">
                    <StarRow rating={centerSamples[0].rating} size="xs" />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-[#0a256e] max-w-md mx-auto leading-relaxed">
                    &ldquo;{centerSamples[0].quote}&rdquo;
                  </p>
                  <div className="text-[11px] text-slate-500">
                    {centerSamples[0].name} · {centerSamples[0].role},{' '}
                    {centerSamples[0].company}
                  </div>
                  <div className="flex items-center justify-center gap-1 pt-1">
                    <span className="h-1.5 w-5 rounded-full bg-[#2563eb]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                  </div>
                </div>
              </div>
            )}

            {centerMode === 'Embed' && (
              <div className="pt-4">
                <div className="rounded-xl bg-[#0a256e] text-white p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-blue-100">
                      <Code2 className="h-3.5 w-3.5 text-blue-300" />
                      1-Line Website Embed
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmbed}
                      className="inline-flex items-center gap-1 rounded-full bg-white/15 hover:bg-white/25 px-2.5 py-1 text-[10px] font-medium transition-colors cursor-pointer"
                    >
                      {copiedEmbed ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-300" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="rounded-lg bg-black/30 p-2.5 text-[10px] font-mono text-blue-100 overflow-x-auto">
                    {`<script src="https://cdn.testimonialui.app/embed.js" data-widget="acme_saas" async></script>`}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
