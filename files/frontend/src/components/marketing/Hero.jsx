import { ArrowRight, CheckCircle2, MoreHorizontal, PlayCircle, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBackdrop from '../../assets/hero-premium-red.jpg';
import { SAMPLE_TESTIMONIALS } from '../../data/marketingData';
import { StarRow } from './TestimonialCardPreview';

export function Hero() {
  function handleExploreClick() {
    const target = document.getElementById('design-library');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const editorialSample = SAMPLE_TESTIMONIALS[4]; // Claire Bennett
  const minimalSample = SAMPLE_TESTIMONIALS[0]; // Maya Lin
  const centerLeftSample = SAMPLE_TESTIMONIALS[2]; // Elena Rostova
  const centerRightSample = SAMPLE_TESTIMONIALS[3]; // Arjun Mehta
  const stackSample = SAMPLE_TESTIMONIALS[1]; // David Okafor
  const trustSample = SAMPLE_TESTIMONIALS[5]; // Kenji Takahashi

  return (
    <div className="bg-white p-2.5 sm:p-4 lg:p-5">
      {/* 4-Sides Rounded Hero Frame Cloning Reference Proportions & Exact Card Fan */}
      <section className="relative min-h-[calc(100svh-1.25rem)] sm:min-h-[calc(100svh-2rem)] lg:min-h-[calc(100svh-2.5rem)] flex flex-col justify-between overflow-hidden rounded-[22px] sm:rounded-[30px] bg-[#fff5f6] border border-red-100/90 shadow-[0_24px_70px_-24px_rgba(220,38,38,0.18)] pt-22 sm:pt-24 lg:pt-26">
        {/* User's Premium Red Sunset & Meadow Backdrop (Full Color Fidelity + Gentle Motion) */}
        <img
          src={heroBackdrop}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-[1.03] animate-float-slow"
        />

        {/* Delicate Top-Edge Veil for Razor-Sharp Heading & Navbar Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 245, 246, 0.24) 0%, rgba(255, 255, 255, 0) 38%, rgba(255, 255, 255, 0) 100%)',
          }}
        />

        {/* Split Hero Header Matched to Reference Positioning, Spacing & Typography */}
        <div className="relative z-10 w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 sm:pt-8 lg:pt-10 pb-8 sm:pb-10 lg:pb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 animate-fade-in-up">
            <div className="lg:max-w-[64%]">
              <h1 className="font-[family-name:var(--font-display)] text-[2.65rem] sm:text-[3.5rem] lg:text-[3.75rem] xl:text-[4.35rem] 2xl:text-[4.75rem] font-extrabold tracking-[-0.04em] text-[#111827] leading-[1.04]">
                <span className="block lg:whitespace-nowrap">
                  Turn Feedback Into
                </span>
                <span className="block lg:whitespace-nowrap mt-1">
                  <span className="bg-gradient-to-r from-[#dc2626] via-[#ef4444] to-[#b91c1c] bg-clip-text text-transparent">
                    Beautiful
                  </span>{' '}
                  <span className="relative inline-block">
                    <span className="relative z-10">Testimonials.</span>
                    {/* Soft Blush Highlight Behind Statement */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-x-1.5 bottom-0.5 sm:bottom-1 h-3 sm:h-4 rounded-md bg-red-200/55 -z-0"
                    />
                    {/* Sweeping Crimson Brush Underline SVG */}
                    <svg
                      viewBox="0 0 420 18"
                      fill="none"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute left-0 -bottom-2 sm:-bottom-2.5 w-full h-3 sm:h-4 overflow-visible"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 12 C 110 3, 280 2, 417 10"
                        stroke="#dc2626"
                        strokeWidth="4.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M12 15.5 C 145 9, 295 8, 405 13.5"
                        stroke="#fca5a5"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </h1>
            </div>

            {/* Right Column Aligned Flush Right & Bottom-Aligned to Headline */}
            <div className="w-full lg:max-w-[375px] xl:max-w-[395px] lg:ml-auto space-y-4">
              <p className="text-[13.5px] sm:text-sm lg:text-[15px] text-[#374151] leading-[1.55]">
                Create, customize and embed testimonial widgets on your site.
                Turn verified customer reviews into clean social proof with one
                embed snippet.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link to="/register">
                  <button
                    type="button"
                    className="group inline-flex items-center gap-2 h-10 sm:h-11 px-5 sm:px-6 rounded-full bg-gradient-to-b from-[#ef4444] to-[#dc2626] text-white text-[13px] sm:text-sm font-semibold shadow-[0_14px_30px_-6px_rgba(220,38,38,0.48)] hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                  >
                    <span>Get Started Free</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </Link>
                <button
                  type="button"
                  onClick={handleExploreClick}
                  className="inline-flex items-center gap-2 h-10 sm:h-11 px-5 rounded-full bg-white text-[#111827] border border-red-100/90 text-[13px] sm:text-sm font-semibold shadow-[0_10px_24px_-6px_rgba(17,24,39,0.12)] hover:bg-red-50/50 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <PlayCircle className="h-4 w-4 text-[#dc2626]" />
                  <span>Explore Designs</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 5-Card Tight Center-Anchored Testimonial Fan (Cloned Deck Proportions) */}
        <div className="relative z-10 w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 mt-auto pt-2 flex items-end justify-center">
          <div className="relative w-full h-[250px] sm:h-[285px] lg:h-[310px] flex items-end justify-center">
            {/* 1. Far-Left Stepped White Card */}
            <div
              className="hidden xl:block absolute left-1/2 -translate-x-[515px] -bottom-7 z-10 hover:z-40 animate-hero-card"
              style={{ animationDelay: '220ms' }}
            >
              <div className="flex flex-col justify-between w-[225px] h-[225px] -rotate-[8deg] rounded-t-[20px] rounded-b-2xl bg-white text-[#111827] border border-red-100/90 shadow-[0_22px_50px_-14px_rgba(127,29,29,0.22)] p-4 select-none transition-all duration-300 ease-out hover:-translate-y-4 hover:rotate-0 hover:shadow-[0_28px_64px_-12px_rgba(185,28,28,0.28)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#111827]">
                    Editorial Card
                  </span>
                  <span className="rounded-full bg-red-50 border border-red-100 px-2 py-0.5 text-[9px] font-semibold text-[#dc2626]">
                    Pro
                  </span>
                </div>

                <div className="space-y-2 my-auto">
                  <StarRow rating={editorialSample.rating} size="xs" />
                  <p className="text-[11px] text-zinc-600 leading-relaxed line-clamp-3">
                    &ldquo;{editorialSample.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2.5 border-t border-red-50">
                  <span className="h-6 w-6 rounded-full bg-[#dc2626] text-white flex items-center justify-center text-[9px] font-semibold shrink-0">
                    {editorialSample.initials}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10.5px] font-semibold text-[#111827] truncate">
                      {editorialSample.name}
                    </div>
                    <div className="text-[9px] text-zinc-500 truncate">
                      {editorialSample.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Inner-Left Stepped White Card */}
            <div
              className="hidden md:block absolute left-1/2 -translate-x-[275px] lg:-translate-x-[355px] -bottom-4 z-20 hover:z-40 animate-hero-card"
              style={{ animationDelay: '130ms' }}
            >
              <div className="flex flex-col justify-between w-[215px] lg:w-[245px] h-[240px] lg:h-[260px] -rotate-[4.2deg] rounded-t-[20px] rounded-b-2xl bg-white text-[#111827] border border-red-100/90 shadow-[0_24px_55px_-14px_rgba(127,29,29,0.22)] p-4 sm:p-5 select-none transition-all duration-300 ease-out hover:-translate-y-4 hover:rotate-0 hover:shadow-[0_28px_64px_-12px_rgba(185,28,28,0.28)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#111827]">
                    Minimal Card
                  </span>
                  <Quote className="h-3.5 w-3.5 text-[#dc2626]" />
                </div>

                <div className="space-y-2 my-auto">
                  <StarRow rating={minimalSample.rating} size="xs" />
                  <p className="text-[11.5px] text-zinc-700 leading-relaxed line-clamp-3">
                    &ldquo;{minimalSample.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-red-50">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="h-6 w-6 rounded-full bg-red-100 text-[#b91c1c] flex items-center justify-center text-[9px] font-semibold shrink-0">
                      {minimalSample.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10.5px] font-semibold text-[#111827] truncate">
                        {minimalSample.name}
                      </div>
                      <div className="text-[9px] text-zinc-500 truncate">
                        {minimalSample.company}
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full bg-red-50 px-2 py-0.5 text-[9px] font-semibold text-[#dc2626] shrink-0">
                    5.0 ★
                  </span>
                </div>
              </div>
            </div>

            {/* 3. Center Focal Card: Prominent White Testimonial Showcase */}
            <div
              className="relative z-30 w-full max-w-[340px] sm:max-w-[370px] lg:max-w-[395px] h-[250px] sm:h-[285px] lg:h-[310px] rounded-t-[22px] sm:rounded-t-[24px] bg-white text-[#111827] border border-b-0 border-red-100/95 shadow-[0_-14px_54px_-12px_rgba(127,29,29,0.22)] p-4 sm:p-5 lg:p-6 flex flex-col justify-between animate-hero-card transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_-18px_64px_-10px_rgba(185,28,28,0.28)]"
              style={{ animationDelay: '50ms' }}
            >
              {/* Header Row */}
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-red-50">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#dc2626] animate-pulse" />
                  <span className="text-xs sm:text-sm font-semibold text-[#111827]">
                    Featured Testimonials
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 rounded-full bg-red-50 border border-red-100 px-2.5 py-0.5 text-[10px] font-semibold text-[#dc2626]">
                  <CheckCircle2 className="h-3 w-3" />
                  Verified
                </span>
              </div>

              {/* Compact Rating Summary */}
              <div className="py-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#111827]">
                    4.9 ★
                  </span>
                  <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-[#dc2626]">
                    98% positive
                  </span>
                </div>

                <div className="flex items-center gap-2.5 text-[10px] text-zinc-500">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626]" />
                    Minimal
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
                    Grid
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#fca5a5]" />
                    Carousel
                  </span>
                </div>
              </div>

              {/* Compact Two-Column Testimonial Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[centerLeftSample, centerRightSample].map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-red-100/80 bg-[#fffafa] p-3 flex flex-col justify-between space-y-2 hover:border-red-200 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <StarRow rating={item.rating} size="xs" />
                      <span className="text-[9px] font-medium text-zinc-400">
                        {item.date}
                      </span>
                    </div>

                    <p className="text-[11px] text-zinc-700 leading-snug line-clamp-2 sm:line-clamp-3">
                      &ldquo;{item.quote}&rdquo;
                    </p>

                    <div className="flex items-center gap-2 pt-1.5 border-t border-red-50">
                      <span
                        className={`h-5 w-5 rounded-full flex items-center justify-center text-[9px] font-semibold shrink-0 ${
                          idx === 0
                            ? 'bg-[#dc2626] text-white'
                            : 'bg-red-100 text-[#b91c1c]'
                        }`}
                      >
                        {item.initials}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10px] font-semibold text-[#111827] truncate">
                          {item.name}
                        </div>
                        <div className="text-[9px] text-zinc-500 truncate">
                          {item.company}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Inner-Right Stepped White Card */}
            <div
              className="hidden md:block absolute left-1/2 translate-x-[60px] lg:translate-x-[110px] -bottom-4 z-20 hover:z-40 animate-hero-card"
              style={{ animationDelay: '130ms' }}
            >
              <div className="flex flex-col justify-between w-[215px] lg:w-[245px] h-[240px] lg:h-[260px] rotate-[4.2deg] rounded-t-[20px] rounded-b-2xl bg-white text-[#111827] border border-red-100/90 shadow-[0_24px_55px_-14px_rgba(127,29,29,0.22)] p-4 sm:p-5 select-none transition-all duration-300 ease-out hover:-translate-y-4 hover:rotate-0 hover:shadow-[0_28px_64px_-12px_rgba(185,28,28,0.28)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#111827]">
                    Social Proof Wall
                  </span>
                  <span className="rounded-full bg-red-50 px-2 py-0.5 text-[9px] font-semibold text-[#dc2626]">
                    Grid Layout
                  </span>
                </div>

                <div className="space-y-2.5 my-auto">
                  <div className="rounded-lg border-l-2 border-[#dc2626] bg-[#fffafa] p-3 space-y-1.5">
                    <StarRow rating={stackSample.rating} size="xs" />
                    <p className="text-[10.5px] text-zinc-700 leading-snug line-clamp-2">
                      &ldquo;{stackSample.quote}&rdquo;
                    </p>
                    <div className="text-[9.5px] font-semibold text-[#111827]">
                      {stackSample.name} · {stackSample.company}
                    </div>
                  </div>

                  <div className="rounded-lg border border-red-100/70 bg-white px-2.5 py-2 flex items-center justify-between gap-2">
                    <span className="text-[9.5px] font-semibold text-[#111827] truncate">
                      {minimalSample.name}
                    </span>
                    <StarRow rating={5} size="xs" className="shrink-0" />
                  </div>
                </div>
              </div>
            </div>

            {/* 5. Far-Right Stepped White Card */}
            <div
              className="hidden xl:block absolute left-1/2 translate-x-[290px] -bottom-7 z-10 hover:z-40 animate-hero-card"
              style={{ animationDelay: '220ms' }}
            >
              <div className="flex flex-col justify-between w-[225px] h-[225px] rotate-[8deg] rounded-t-[20px] rounded-b-2xl bg-white text-[#111827] border border-red-100/90 shadow-[0_22px_50px_-14px_rgba(127,29,29,0.22)] p-4 select-none transition-all duration-300 ease-out hover:-translate-y-4 hover:rotate-0 hover:shadow-[0_28px_64px_-12px_rgba(185,28,28,0.28)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#111827]">
                    Trust Strip
                  </span>
                  <MoreHorizontal className="h-3.5 w-3.5 text-zinc-400" />
                </div>

                <div className="space-y-2 my-auto">
                  <StarRow rating={trustSample.rating} size="xs" />
                  <p className="text-[11px] text-zinc-600 leading-relaxed line-clamp-3">
                    &ldquo;{trustSample.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-red-50">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="h-6 w-6 rounded-full bg-[#dc2626] text-white flex items-center justify-center text-[9px] font-semibold shrink-0">
                      {trustSample.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10.5px] font-semibold text-[#111827] truncate">
                        {trustSample.name}
                      </div>
                      <div className="text-[9px] text-zinc-500 truncate">
                        {trustSample.company}
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full bg-red-50 px-2 py-0.5 text-[9px] font-semibold text-[#dc2626] shrink-0">
                    Verified
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
