import { ArrowRight, ChevronDown, ChevronUp, Lock } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import designLibraryBg from '../../assets/design-library-bg.jpg';
import { DESIGN_LIBRARY_ITEMS } from '../../data/marketingData';
import { Badge } from '../ui';

export function DesignPreview() {
  const [activeFloat, setActiveFloat] = useState(0);
  const runwayRef = useRef(null);

  const totalCards = DESIGN_LIBRARY_ITEMS.length;
  const activeIndex = Math.min(
    totalCards - 1,
    Math.max(0, Math.round(activeFloat))
  );

  useEffect(() => {
    let rafId = null;

    function updateScrollProgress() {
      rafId = null;
      if (!runwayRef.current || window.innerWidth < 1024) return;

      const rect = runwayRef.current.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      setActiveFloat(raw * (totalCards - 1));
    }

    function handleScroll() {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrollProgress);
    }

    updateScrollProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [totalCards]);

  function scrollToCard(targetIdx) {
    const clamped = Math.min(totalCards - 1, Math.max(0, targetIdx));
    if (window.innerWidth < 1024 || !runwayRef.current) {
      setActiveFloat(clamped);
      return;
    }

    const rect = runwayRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 0) {
      setActiveFloat(clamped);
      return;
    }

    const targetScroll =
      sectionTop + (clamped / (totalCards - 1)) * scrollable;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  }

  return (
    <section id="design-library" className="w-full bg-[#fff5f5]">
      {/* Tall Full-Bleed Scroll Runway on Desktop (Zero Side/Top/Bottom Margins) */}
      <div ref={runwayRef} className="w-full lg:h-[260vh] relative">
        {/* Full-Page Sticky Scenic Frame */}
        <div className="lg:sticky lg:top-0 lg:h-[100svh] min-h-[680px] w-full overflow-hidden bg-[#fff5f5] flex flex-col justify-between">
          {/* Generated Red & White Canyon Moon Backdrop */}
          <img
            src={designLibraryBg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Soft Top White Mist for Seamless Section Transition */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 z-10"
            style={{
              background:
                'linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0.65) 45%, rgba(255, 255, 255, 0) 100%)',
            }}
          />

          {/* Lush Bottom White Atmospheric Fade & Horizon Shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-56 z-20"
            style={{
              background:
                'radial-gradient(65% 95% at 50% 100%, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0) 72%), linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 248, 248, 0.42) 36%, rgba(255, 255, 255, 0.88) 72%, #ffffff 100%)',
            }}
          />

          {/* Top Header Inside Scenic Frame ("• DESIGN LIBRARY / Title" + "01/06") */}
          <div className="relative z-40 w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#dc2626]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
                <span>Design Library</span>
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#111827]">
                Templates Behind Testimonalfy
              </h2>
            </div>

            <div className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-semibold tabular-nums text-[#111827] shrink-0">
              <span>{String(activeIndex + 1).padStart(2, '0')}</span>
              <span className="text-[#dc2626]/65 text-base sm:text-lg">
                /{String(totalCards).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Center Scroll-Driven Stacked Card Deck (Names Only + Airy Minimal Cards) */}
          <div className="relative z-30 flex-1 flex flex-col items-center justify-end px-4 sm:px-6 pb-8 sm:pb-12 pt-44 sm:pt-52">
            <div className="relative w-full max-w-[580px] h-[250px] sm:h-[270px]">
              {DESIGN_LIBRARY_ITEMS.map((design, idx) => {
                const diff = idx - activeFloat;
                const isPast = diff < 0;
                const progressPast = isPast ? Math.min(1, -diff) : 0;

                const translateY = isPast ? progressPast * 130 : -diff * 46;
                const scale = isPast
                  ? 1 + progressPast * 0.04
                  : Math.max(0.75, 1 - diff * 0.045);
                const opacity = isPast
                  ? Math.max(0, 1 - progressPast * 1.7)
                  : diff > 4.7
                    ? Math.max(0, 1 - (diff - 4.7) * 2.5)
                    : 1;
                const zIndex = isPast ? 38 : 30 - Math.round(diff);
                const isFront = Math.abs(diff) < 0.35;

                return (
                  <div
                    key={design.id}
                    onClick={() => {
                      if (!isFront && !isPast) scrollToCard(idx);
                    }}
                    style={{
                      transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                      opacity,
                      zIndex,
                      transformOrigin: 'top center',
                      pointerEvents:
                        isPast && progressPast > 0.25 ? 'none' : 'auto',
                    }}
                    className={`absolute inset-x-0 bottom-0 h-[250px] sm:h-[270px] rounded-[22px] bg-white border border-red-100/90 shadow-[0_20px_50px_-14px_rgba(127,29,29,0.28)] px-6 py-4 sm:px-8 sm:py-5 flex flex-col justify-between transition-[box-shadow] duration-300 ${
                      !isFront && !isPast
                        ? 'cursor-pointer hover:shadow-[0_24px_55px_-12px_rgba(127,29,29,0.34)]'
                        : ''
                    }`}
                  >
                    {/* Large Bold Design Name Header (Peeking Cleanly Above Stack) */}
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-[1.85rem] font-bold tracking-[-0.03em] text-[#111827] leading-tight truncate">
                        {design.name}
                      </h3>
                      <Badge
                        variant={design.tier === 'Pro' ? 'brand' : 'neutral'}
                        className="shrink-0"
                      >
                        {design.tier}
                      </Badge>
                    </div>

                    {/* Clean Airy Description & Login Callout Matching Reference */}
                    <div
                      className={`space-y-4 transition-opacity duration-200 ${
                        isFront ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed line-clamp-3">
                        {design.description}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#111827]">
                          <Lock className="h-3.5 w-3.5 text-[#dc2626]" />
                          Preview &amp; customize after login.
                        </span>

                        <Link
                          to="/login"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#dc2626] hover:bg-[#b91c1c] px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition-all"
                        >
                          <span>Login to view</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Subtle Deck Step Controls & Dots */}
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToCard(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous design template"
                className="h-8 w-8 rounded-full bg-white text-[#111827] border border-red-100 flex items-center justify-center shadow-sm hover:bg-red-50 disabled:opacity-40 transition-all cursor-pointer"
              >
                <ChevronUp className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-md border border-red-100 shadow-[0_8px_24px_-6px_rgba(220,38,38,0.18)] px-3.5 py-2">
                {DESIGN_LIBRARY_ITEMS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToCard(idx)}
                    aria-label={`Show ${item.name}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      activeIndex === idx
                        ? 'w-5 bg-[#dc2626]'
                        : 'w-1.5 bg-red-200 hover:bg-red-400'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollToCard(activeIndex + 1)}
                disabled={activeIndex === totalCards - 1}
                aria-label="Next design template"
                className="h-8 w-8 rounded-full bg-white text-[#111827] border border-red-100 flex items-center justify-center shadow-sm hover:bg-red-50 disabled:opacity-40 transition-all cursor-pointer"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
