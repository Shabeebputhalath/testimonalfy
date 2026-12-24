import { ArrowRight, ChevronDown, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FAQ_ITEMS } from '../../data/marketingData';

export function FAQ() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  function toggleItem(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section id="faq" className="py-16 sm:py-24 min-h-[640px] bg-white">
      <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
        {/* Asymmetric Two-Column Split Matching Reference Layout in Red & White */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.15fr] items-center gap-10 lg:gap-16">
          {/* Left Column: Eyebrow Pill + Two-Tone Heading + Short Supporting Copy */}
          <div className="space-y-5 animate-fade-in-up max-w-lg">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#fff5f5] border border-red-100/90 px-3.5 py-1.5 text-xs font-medium text-[#dc2626] shadow-2xs">
              <span className="h-4 w-4 rounded-md bg-[#dc2626] text-white inline-flex items-center justify-center shrink-0">
                <HelpCircle className="h-2.5 w-2.5" />
              </span>
              <span>Frequently asked questions</span>
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-[3.1rem] xl:text-[3.35rem] font-semibold tracking-[-0.03em] text-[#111827] leading-[1.08]">
              <span className="block">Frequently asked</span>
              <span className="block bg-gradient-to-r from-[#dc2626] via-[#ef4444] to-[#b91c1c] bg-clip-text text-transparent">
                questions
              </span>
            </h2>

            <p className="text-sm sm:text-[15px] text-zinc-500 leading-relaxed max-w-md">
              Everything you need to know about picking testimonial designs,
              organizing customer reviews, and embedding Testimonalfy cleanly on
              your website.
            </p>
          </div>

          {/* Right Column: Soft Rounded Accordion Cards with Rotating Crimson Chevron Circles */}
          <div className="space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  style={{ animationDelay: `${60 + idx * 55}ms` }}
                  className={`rounded-2xl border transition-all duration-300 animate-hero-card ${
                    isOpen
                      ? 'bg-[#fffafa] border-red-200/90 shadow-[0_16px_36px_-20px_rgba(220,38,38,0.22)]'
                      : 'bg-[#fcf7f8] border-red-100/80 hover:border-red-200 hover:bg-[#fff5f5]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]/35 rounded-2xl"
                  >
                    <span className="font-[family-name:var(--font-display)] text-sm sm:text-base font-semibold text-[#111827]">
                      {item.question}
                    </span>

                    <span
                      className={`h-8 w-8 sm:h-9 sm:w-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-gradient-to-b from-[#ef4444] to-[#dc2626] text-white shadow-[0_8px_18px_-4px_rgba(220,38,38,0.55)]'
                          : 'bg-[#ef4444]/90 text-white shadow-[0_6px_14px_-4px_rgba(220,38,38,0.35)] hover:bg-[#dc2626] hover:scale-105'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 stroke-[2.4] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </span>
                  </button>

                  {/* Smooth CSS Grid-Row Collapse */}
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-6 pb-5 pt-0.5 text-xs sm:text-[14px] text-zinc-500 leading-relaxed">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Compact CTA Banner: Matching Crimson Theme + Sculptural Twisted Frosted-White Ribbon */}
        <div
          data-dark-section="true"
          className="group relative min-h-[250px] sm:min-h-[280px] flex items-center rounded-[22px] sm:rounded-[26px] overflow-hidden bg-gradient-to-br from-[#dc2626] via-[#b91c1c] to-[#991b1b] px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-11 shadow-[0_22px_56px_-22px_rgba(185,28,28,0.45)] animate-hero-card"
        >
          {/* Ambient Crimson Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -left-16 h-72 w-72 rounded-full opacity-40 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(248, 113, 113, 0.5) 0%, rgba(220, 38, 38, 0) 70%)',
            }}
          />

          {/* Diagonal Sculptural Twisted Frosted-White Ribbon */}
          <svg
            viewBox="0 0 900 320"
            preserveAspectRatio="xMaxYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ctaRibbonLower" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                <stop offset="55%" stopColor="#ffe4e6" stopOpacity="0.68" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.28" />
              </linearGradient>
              <linearGradient id="ctaRibbonMid" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.86" />
                <stop offset="50%" stopColor="#fecaca" stopOpacity="0.54" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.92" />
              </linearGradient>
              <linearGradient id="ctaRibbonTop" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#ffe4e6" stopOpacity="0.2" />
              </linearGradient>
              <filter id="ctaSoftBlur" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="7" />
              </filter>
            </defs>

            <path
              d="M 330 325 C 365 250, 455 235, 530 238 C 500 288, 455 315, 410 325 Z"
              fill="url(#ctaRibbonLower)"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="1.4"
            />

            <path
              d="M 530 238 C 555 155, 640 100, 735 86 C 720 178, 650 242, 530 238 Z"
              fill="url(#ctaRibbonMid)"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="1.6"
            />

            <path
              d="M 545 230 C 578 164, 648 114, 722 96"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="2"
            />

            <path
              d="M 735 86 C 755 22, 818 -10, 910 -16 L 920 78 C 850 96, 782 92, 735 86 Z"
              fill="url(#ctaRibbonTop)"
              filter="url(#ctaSoftBlur)"
            />
          </svg>

          {/* Left-Aligned Compact Content */}
          <div className="relative z-10 max-w-lg space-y-3.5">
            <div className="inline-flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-red-100">
              <span className="h-px w-5 bg-red-100/80" />
              <span>Ready To Launch</span>
            </div>

            <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-[2.1rem] font-semibold tracking-[-0.03em] text-white leading-[1.1]">
              Ready to showcase customer
              <br className="hidden sm:inline" /> proof that converts?
            </h3>

            <p className="text-xs sm:text-[13px] text-red-100/90 leading-relaxed max-w-md">
              Pick a testimonial design, add your favorite customer reviews, and
              publish on your website in minutes.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to="/register">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white text-[#111827] text-xs sm:text-sm font-semibold shadow-[0_12px_26px_-8px_rgba(0,0,0,0.28)] hover:bg-red-50 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center h-10 px-5 rounded-full border border-white/30 text-white text-xs sm:text-sm font-medium hover:bg-white/10 transition-colors"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
