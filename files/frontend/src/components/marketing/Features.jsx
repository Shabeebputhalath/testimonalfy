import {
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  Heart,
  Layers,
  Monitor,
  MousePointerClick,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Star,
  Tablet,
} from 'lucide-react';

function DesignLibraryVisual() {
  return (
    <div className="relative h-44 flex items-center justify-center pt-2 select-none">
      {/* Back Tilted Card */}
      <div className="w-40 rounded-xl bg-white border border-red-100 shadow-[0_14px_34px_-12px_rgba(220,38,38,0.16)] p-3 -rotate-[7deg] -translate-x-5 -translate-y-2 transition-transform duration-500 ease-out group-hover:-rotate-[10deg] group-hover:-translate-x-7">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[9px] font-semibold text-[#111827]">
            Minimal Card
          </span>
          <span className="rounded-full bg-red-50 px-1.5 py-0.5 text-[8px] font-semibold text-[#dc2626]">
            Editorial
          </span>
        </div>
        <div className="flex items-center gap-0.5 mb-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <div className="space-y-1 mb-2.5">
          <div className="h-1.5 w-full rounded bg-zinc-200" />
          <div className="h-1.5 w-4/5 rounded bg-zinc-100" />
        </div>
        <div className="flex items-end gap-1 h-8 pt-1">
          {[35, 55, 45, 75, 95, 70, 85].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-xs bg-gradient-to-t from-[#dc2626] to-[#fecaca]"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>

      {/* Front Overlapping Card */}
      <div className="absolute right-4 bottom-2 w-32 rounded-xl bg-white border border-red-100 shadow-[0_18px_40px_-12px_rgba(17,24,39,0.15)] p-3 rotate-[4deg] transition-transform duration-500 ease-out group-hover:rotate-[7deg] group-hover:translate-x-1.5 group-hover:-translate-y-1">
        <div className="text-[8px] font-medium text-zinc-400 mb-1.5 text-center">
          Layout Mix
        </div>
        <div className="relative w-14 h-14 mx-auto flex items-center justify-center">
          <svg viewBox="0 0 60 60" className="w-14 h-14 -rotate-90" aria-hidden="true">
            <circle cx="30" cy="30" r="22" fill="none" stroke="#fee2e2" strokeWidth="8" />
            <circle
              cx="30"
              cy="30"
              r="22"
              fill="none"
              stroke="#dc2626"
              strokeWidth="8"
              strokeDasharray="96 138"
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute text-[9px] font-bold text-[#111827]">
            6+ UI
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between text-[8px] text-zinc-500">
          <span>Grid 60%</span>
          <span>Wall 40%</span>
        </div>
      </div>
    </div>
  );
}

function CustomizationVisual() {
  return (
    <div className="relative h-44 flex items-center justify-center pt-2 select-none">
      <div className="w-full max-w-[235px] rounded-xl bg-white border border-red-100 shadow-[0_14px_34px_-12px_rgba(220,38,38,0.14)] p-3.5 space-y-2.5 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-[#111827]">
            Theme Tokens
          </span>
          <span className="rounded-full bg-red-50 border border-red-100 px-2 py-0.5 text-[8px] font-semibold text-[#dc2626]">
            Live Preview
          </span>
        </div>

        {/* Swatch Row */}
        <div className="flex items-center justify-between gap-2 rounded-lg bg-[#fffafa] border border-red-50 px-2.5 py-1.5">
          <span className="text-[9px] font-medium text-zinc-500">Accent</span>
          <div className="flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded-full bg-[#dc2626] ring-2 ring-red-200" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#ef4444]" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#111827]" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#fecaca]" />
          </div>
        </div>

        {/* Radius & Surface Sliders */}
        <div className="space-y-2 pt-0.5">
          <div className="flex items-center justify-between text-[9px] text-zinc-500">
            <span>Radius</span>
            <span className="font-semibold text-[#dc2626]">16px</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-red-100 overflow-hidden">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#ef4444] to-[#dc2626] transition-all duration-500 group-hover:w-4/5" />
          </div>
        </div>
      </div>

      {/* Floating Token Card matching Card 2 Overlay */}
      <div className="absolute right-2 bottom-3 rounded-xl bg-white border border-red-100 shadow-[0_16px_36px_-10px_rgba(17,24,39,0.16)] p-2.5 space-y-1.5 w-28 transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:-translate-y-1.5">
        <div className="text-[8px] font-semibold text-zinc-400">Active Style</div>
        <div className="flex items-center justify-between text-[9px]">
          <span className="inline-flex items-center gap-1 text-zinc-600">
            <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626]" />
            Surface
          </span>
          <span className="font-semibold text-[#111827]">White</span>
        </div>
        <div className="flex items-center justify-between text-[9px]">
          <span className="inline-flex items-center gap-1 text-zinc-600">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
            Brand
          </span>
          <span className="font-semibold text-[#dc2626]">Red</span>
        </div>
      </div>
    </div>
  );
}

function TestimonialManagementVisual() {
  const barHeights = [34, 48, 42, 66, 58, 86, 72, 92];
  return (
    <div className="relative h-52 flex items-center justify-center select-none">
      {/* Main Centered White Card */}
      <div className="w-[74%] max-w-[330px] rounded-2xl bg-white border border-red-100 shadow-[0_18px_45px_-14px_rgba(220,38,38,0.16)] p-4 space-y-2.5 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-semibold text-[#111827]">
              Curated Reviews
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-base font-bold text-[#111827]">50+</span>
              <span className="rounded-full bg-red-50 px-1.5 py-0.5 text-[8px] font-semibold text-[#dc2626]">
                Verified
              </span>
            </div>
          </div>
          <span className="rounded-full bg-red-50 border border-red-100 px-2 py-0.5 text-[9px] font-semibold text-[#dc2626]">
            All Projects
          </span>
        </div>

        {/* Review Bars */}
        <div className="flex items-end gap-2 h-20 pt-2">
          {barHeights.map((height, idx) => (
            <span
              key={idx}
              className={`flex-1 rounded-t-md transition-all duration-500 ${
                idx === 5
                  ? 'bg-gradient-to-t from-[#dc2626] to-[#ef4444]'
                  : 'bg-gradient-to-t from-[#fecaca] to-[#fee2e2]'
              }`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>

      {/* 4 Floating Satellite Cards matching "Followers" Card */}
      <div className="hidden sm:block absolute left-1 top-5 rounded-xl bg-white border border-red-100 shadow-[0_12px_28px_-10px_rgba(17,24,39,0.14)] px-3 py-2 w-24 animate-float-slow">
        <div className="text-[8px] text-zinc-400">Avg Rating</div>
        <div className="text-xs font-bold text-[#111827]">4.9 ★</div>
        <div className="text-[8px] font-semibold text-[#dc2626]">98% 5-star</div>
      </div>

      <div
        className="hidden sm:block absolute left-3 bottom-3 rounded-xl bg-white border border-red-100 shadow-[0_12px_28px_-10px_rgba(17,24,39,0.14)] px-3 py-2 w-28 animate-float-slow"
        style={{ animationDelay: '1.2s' }}
      >
        <div className="text-[8px] text-zinc-400">Latest Quote</div>
        <div className="text-[10px] font-bold text-[#111827] truncate">
          Maya Lin
        </div>
        <div className="text-[8px] font-semibold text-[#dc2626]">Approved ✓</div>
      </div>

      <div
        className="hidden sm:block absolute right-1 top-3 rounded-xl bg-white border border-red-100 shadow-[0_12px_28px_-10px_rgba(17,24,39,0.14)] px-3 py-2 w-28 animate-float-slow"
        style={{ animationDelay: '0.6s' }}
      >
        <div className="text-[8px] text-zinc-400">Published</div>
        <div className="text-xs font-bold text-[#111827]">12 Widgets</div>
        <div className="text-[8px] font-semibold text-[#dc2626]">Live Sync</div>
      </div>

      <div
        className="hidden sm:block absolute right-3 bottom-3 rounded-xl bg-white border border-red-100 shadow-[0_12px_28px_-10px_rgba(17,24,39,0.14)] px-3 py-2 w-28 animate-float-slow"
        style={{ animationDelay: '1.8s' }}
      >
        <div className="text-[8px] text-zinc-400">Active Sites</div>
        <div className="text-xs font-bold text-[#111827]">6 Domains</div>
        <div className="text-[8px] font-semibold text-[#dc2626]">Zero Shift</div>
      </div>
    </div>
  );
}

function ResponsiveWidgetsVisual() {
  const cellOpacities = [
    0.12, 0.25, 0.55, 0.22, 0.35, 0.16,
    0.2, 0.65, 0.4, 0.78, 0.3, 0.45,
    0.35, 0.85, 0.6, 0.42, 0.82, 0.55,
    0.18, 0.45, 0.72, 0.52, 0.28, 0.68,
  ];
  return (
    <div className="relative h-44 flex items-center justify-center select-none">
      {/* Center Responsive Breakpoint Matrix */}
      <div className="w-[68%] max-w-[280px] rounded-2xl bg-white border border-red-100 shadow-[0_16px_38px_-12px_rgba(220,38,38,0.15)] p-3.5 space-y-2 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-[#111827]">
            Responsive Breakpoints
          </span>
          <span className="rounded-full bg-red-50 px-2 py-0.5 text-[8px] font-semibold text-[#dc2626]">
            Auto-Fit
          </span>
        </div>
        <div className="grid grid-cols-6 gap-1.5">
          {cellOpacities.map((opacity, i) => (
            <span
              key={i}
              className="h-4 rounded-[4px] transition-opacity duration-300"
              style={{ backgroundColor: `rgba(220, 38, 38, ${opacity})` }}
            />
          ))}
        </div>
        <div className="flex items-center justify-between text-[8px] text-zinc-400 pt-0.5">
          <span>Mobile</span>
          <span>Tablet</span>
          <span>Desktop</span>
          <span>4K</span>
        </div>
      </div>

      {/* 4 Floating Icon Tiles matching Card 4 */}
      <div className="hidden sm:flex absolute left-4 top-6 h-10 w-10 rounded-xl bg-white border border-red-100 shadow-sm items-center justify-center text-[#dc2626] animate-float-slow">
        <Monitor className="h-4 w-4" />
      </div>
      <div
        className="hidden sm:flex absolute left-10 bottom-4 h-10 w-10 rounded-xl bg-white border border-red-100 shadow-sm items-center justify-center text-[#ef4444] animate-float-slow"
        style={{ animationDelay: '1s' }}
      >
        <Tablet className="h-4 w-4" />
      </div>
      <div
        className="hidden sm:flex absolute right-10 top-5 h-10 w-10 rounded-xl bg-white border border-red-100 shadow-sm items-center justify-center text-[#dc2626] animate-float-slow"
        style={{ animationDelay: '0.5s' }}
      >
        <Smartphone className="h-4 w-4" />
      </div>
      <div
        className="hidden sm:flex absolute right-4 bottom-5 h-10 w-10 rounded-xl bg-white border border-red-100 shadow-sm items-center justify-center text-[#111827] animate-float-slow"
        style={{ animationDelay: '1.5s' }}
      >
        <Eye className="h-4 w-4" />
      </div>
    </div>
  );
}

function EmbedPublishingVisual() {
  const calendarDays = [
    { label: '01', active: false },
    { label: '02', active: false },
    { label: '03', active: false },
    { label: '04', active: true },
    { label: '05', active: false },
    { label: '06', active: false },
    { label: '07', active: false },
    { label: '08', active: true },
    { label: '09', active: false },
    { label: '10', active: false },
    { label: '11', active: false },
    { label: '12', active: false },
    { label: '13', active: false },
    { label: '14', active: false },
    { label: '15', active: false },
    { label: '16', active: false },
    { label: '17', active: false },
    { label: '18', active: false },
    { label: '19', active: true },
    { label: '20', active: false },
    { label: '21', active: false },
  ];

  return (
    <div className="relative h-64 flex items-center justify-center select-none">
      {/* Main Card matching Calendar Card Silhouette */}
      <div className="w-[74%] max-w-[300px] rounded-2xl bg-white border border-red-100 shadow-[0_18px_45px_-14px_rgba(220,38,38,0.16)] p-4 space-y-3 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#111827]">
            Publish &amp; Sync
          </span>
          <div className="flex items-center gap-1">
            <span className="h-5 w-5 rounded-full bg-red-50 text-[#dc2626] flex items-center justify-center">
              <ChevronLeft className="h-3 w-3" />
            </span>
            <span className="h-5 w-5 rounded-full bg-red-50 text-[#dc2626] flex items-center justify-center">
              <ChevronRight className="h-3 w-3" />
            </span>
          </div>
        </div>

        <div className="rounded-lg bg-[#111827] px-2.5 py-2 flex items-center justify-between gap-2 text-[9px] font-mono text-red-100">
          <span className="truncate">{`<script src=".../embed.js" async></script>`}</span>
          <Code2 className="h-3 w-3 text-[#ef4444] shrink-0" />
        </div>

        <div className="grid grid-cols-7 gap-1.5 text-center pt-1">
          {calendarDays.map((day) => (
            <span
              key={day.label}
              className={`h-6 w-6 mx-auto rounded-full flex items-center justify-center text-[10px] font-medium transition-transform duration-300 ${
                day.active
                  ? 'bg-[#dc2626] text-white font-semibold shadow-xs scale-105'
                  : 'text-zinc-500 hover:bg-red-50'
              }`}
            >
              {day.label}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom-Left Floating Card */}
      <div
        className="hidden sm:block absolute left-2 bottom-6 rounded-xl bg-white border border-red-100 shadow-[0_14px_32px_-10px_rgba(17,24,39,0.16)] p-2.5 w-28 animate-float-slow"
        style={{ animationDelay: '0.8s' }}
      >
        <div className="inline-flex h-5 w-5 rounded-md bg-red-50 text-[#dc2626] items-center justify-center mb-1">
          <Sparkles className="h-3 w-3" />
        </div>
        <div className="text-[9px] text-zinc-400">Live Sync</div>
        <div className="text-xs font-bold text-[#111827]">Instant</div>
        <div className="text-[8px] font-semibold text-[#dc2626]">No re-deploy</div>
      </div>

      {/* Top-Right Floating Card */}
      <div
        className="hidden sm:block absolute right-2 top-3 rounded-xl bg-white border border-red-100 shadow-[0_14px_32px_-10px_rgba(17,24,39,0.16)] p-2.5 w-28 animate-float-slow"
        style={{ animationDelay: '1.4s' }}
      >
        <div className="inline-flex h-5 w-5 rounded-md bg-red-50 text-[#dc2626] items-center justify-center mb-1">
          <MousePointerClick className="h-3 w-3" />
        </div>
        <div className="text-[9px] text-zinc-400">Embed Tag</div>
        <div className="text-xs font-bold text-[#111827] flex items-center gap-1">
          <span>1 Line</span>
          <Check className="h-3 w-3 text-[#dc2626]" />
        </div>
        <div className="text-[8px] font-semibold text-[#dc2626]">Any stack</div>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section
      id="features"
      className="py-16 sm:py-24 min-h-[720px] flex flex-col justify-center bg-white"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Split Header Matching Reference Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start lg:items-end gap-6 animate-fade-in-up">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#dc2626]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
              <span>Features</span>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em] text-[#111827] leading-[1.12]">
              Everything you need to
              <br className="hidden sm:inline" /> showcase customer trust
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm sm:text-[15px] text-[#4b5563] leading-relaxed max-w-md lg:ml-auto">
              Skip building custom testimonial sliders and card grids from
              scratch. Design, manage, and ship responsive social proof from one
              place.
            </p>
          </div>
        </div>

        {/* Asymmetric 5-Card Bento Grid Matching Reference Proportions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: 2 Small Top Cards + 1 Wide Bottom Card */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Bento 1: Beautiful Design Library */}
              <div
                className="group rounded-2xl bg-[#fff7f7] border border-red-100/80 p-5 flex flex-col justify-between gap-4 shadow-[0_8px_24px_-16px_rgba(220,38,38,0.12)] hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_20px_44px_-16px_rgba(220,38,38,0.2)] transition-all duration-300 animate-hero-card"
                style={{ animationDelay: '60ms' }}
              >
                <DesignLibraryVisual />
                <div className="space-y-1.5">
                  <h3 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-semibold text-[#111827]">
                    Beautiful Design Library
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#4b5563] leading-relaxed">
                    Start from crafted testimonial cards, grids, carousels, and
                    social proof walls.
                  </p>
                </div>
              </div>

              {/* Bento 2: Live Widget Customization */}
              <div
                className="group rounded-2xl bg-[#fff7f7] border border-red-100/80 p-5 flex flex-col justify-between gap-4 shadow-[0_8px_24px_-16px_rgba(220,38,38,0.12)] hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_20px_44px_-16px_rgba(220,38,38,0.2)] transition-all duration-300 animate-hero-card"
                style={{ animationDelay: '130ms' }}
              >
                <CustomizationVisual />
                <div className="space-y-1.5">
                  <h3 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-semibold text-[#111827]">
                    Live Customization
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#4b5563] leading-relaxed">
                    Tailor accent colors, surface tones, borders, and typography
                    to match your brand.
                  </p>
                </div>
              </div>
            </div>

            {/* Bento 3: Wide Bottom Left - Easy Testimonial Management */}
            <div
              className="group flex-1 rounded-2xl bg-[#fff7f7] border border-red-100/80 p-6 flex flex-col justify-between gap-5 shadow-[0_8px_24px_-16px_rgba(220,38,38,0.12)] hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_20px_44px_-16px_rgba(220,38,38,0.2)] transition-all duration-300 animate-hero-card"
              style={{ animationDelay: '200ms' }}
            >
              <TestimonialManagementVisual />
              <div className="space-y-1.5">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
                  Easy Testimonial Management
                </h3>
                <p className="text-xs sm:text-[13px] text-[#4b5563] leading-relaxed">
                  Collect, organize, and curate customer names, roles, companies,
                  and star ratings in one structured workspace.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 1 Top Medium Card + 1 Tall Bottom Card */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {/* Bento 4: Top Right - Responsive Widgets */}
            <div
              className="group rounded-2xl bg-[#fff7f7] border border-red-100/80 p-6 flex flex-col justify-between gap-4 shadow-[0_8px_24px_-16px_rgba(220,38,38,0.12)] hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_20px_44px_-16px_rgba(220,38,38,0.2)] transition-all duration-300 animate-hero-card"
              style={{ animationDelay: '100ms' }}
            >
              <ResponsiveWidgetsVisual />
              <div className="space-y-1.5">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
                  Responsive Widgets
                </h3>
                <p className="text-xs sm:text-[13px] text-[#4b5563] leading-relaxed">
                  Every layout adapts automatically across desktop monitors,
                  tablets, and mobile screens with crisp spacing.
                </p>
              </div>
            </div>

            {/* Bento 5: Tall Bottom Right - Simple Embed & Publishing */}
            <div
              className="group flex-1 rounded-2xl bg-[#fff7f7] border border-red-100/80 p-6 flex flex-col justify-between gap-5 shadow-[0_8px_24px_-16px_rgba(220,38,38,0.12)] hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_20px_44px_-16px_rgba(220,38,38,0.2)] transition-all duration-300 animate-hero-card"
              style={{ animationDelay: '240ms' }}
            >
              <EmbedPublishingVisual />
              <div className="space-y-1.5">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
                  Simple Embed &amp; Instant Publishing
                </h3>
                <p className="text-xs sm:text-[13px] text-[#4b5563] leading-relaxed">
                  Generate a clean embed tag for HTML, React, Webflow, or
                  Shopify—update reviews anytime without re-deploying.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
