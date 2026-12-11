import { Quote, Sparkles } from 'lucide-react';
import heroBackdrop from '../../assets/hero-backdrop.jpg';
import { HOW_IT_WORKS_STEPS } from '../../data/marketingData';

function VennCirclesIllustration() {
  return (
    <svg
      viewBox="0 0 140 84"
      className="w-32 h-20 mx-auto overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="redStripeHatch"
          width="5"
          height="5"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="5"
            stroke="#ef4444"
            strokeWidth="1.75"
            strokeOpacity="0.65"
          />
        </pattern>
        <clipPath id="leftCircleClip">
          <circle cx="52" cy="42" r="28" />
        </clipPath>
      </defs>

      {/* Hatched intersection region */}
      <circle
        cx="88"
        cy="42"
        r="28"
        fill="url(#redStripeHatch)"
        clipPath="url(#leftCircleClip)"
        className="transition-opacity duration-500 group-hover:opacity-90"
      />

      {/* Left circle */}
      <circle
        cx="52"
        cy="42"
        r="28"
        fill="none"
        stroke="#ef4444"
        strokeWidth="2.4"
        className="transition-transform duration-500 ease-out origin-center group-hover:-translate-x-1.5"
      />

      {/* Right circle */}
      <circle
        cx="88"
        cy="42"
        r="28"
        fill="none"
        stroke="#ef4444"
        strokeWidth="2.4"
        className="transition-transform duration-500 ease-out origin-center group-hover:translate-x-1.5"
      />
    </svg>
  );
}

function WaveLinesIllustration() {
  const yOffsets = [10, 26, 42, 58, 74];
  return (
    <svg
      viewBox="0 0 132 84"
      className="w-28 h-20 mx-auto overflow-visible"
      aria-hidden="true"
    >
      {yOffsets.map((y, idx) => (
        <path
          key={y}
          d={`M6 ${y} Q 16 ${y - 6}, 26 ${y} T 46 ${y} T 66 ${y} T 86 ${y} T 106 ${y} T 126 ${y}`}
          fill="none"
          stroke="#ef4444"
          strokeWidth="2.4"
          strokeLinecap="round"
          className={`transition-transform duration-500 ease-out ${
            idx % 2 === 0
              ? 'group-hover:translate-x-1.5'
              : 'group-hover:-translate-x-1.5'
          }`}
        />
      ))}
    </svg>
  );
}

function ConcentricArcsIllustration() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-24 h-24 mx-auto overflow-visible transition-transform duration-700 ease-out group-hover:rotate-45"
      aria-hidden="true"
    >
      <circle
        cx="60"
        cy="60"
        r="10"
        fill="none"
        stroke="#ef4444"
        strokeWidth="2.4"
      />
      <path
        d="M60 40 A20 20 0 1 1 40 60"
        fill="none"
        stroke="#ef4444"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M60 30 A30 30 0 1 0 90 60"
        fill="none"
        stroke="#ef4444"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M60 20 A40 40 0 1 1 26 82"
        fill="none"
        stroke="#ef4444"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-24 min-h-[600px] flex flex-col justify-center bg-white"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Centered Header Matching Reference Image 1:1 */}
        <div className="max-w-3xl mx-auto text-center space-y-4 animate-fade-in-up">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#dc2626]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
            <span>How Testimonalfy Works</span>
          </div>

          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em] text-[#111827] leading-[1.18]">
            Turn customer feedback into
            <br className="hidden sm:inline" /> your{' '}
            <span className="inline-flex items-center align-middle mx-1 -space-x-2">
              <span className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-[#fee2e2] border-2 border-white text-[#dc2626] inline-flex items-center justify-center shadow-xs transition-transform duration-300 hover:-translate-y-0.5">
                <Quote className="h-3.5 w-3.5" />
              </span>
              <span className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-[#fecaca] border-2 border-white text-[#b91c1c] inline-flex items-center justify-center shadow-xs transition-transform duration-300 hover:-translate-y-0.5">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
            </span>{' '}
            testimonial showcase
            <br className="hidden sm:inline" /> in four simple steps.
          </h2>
        </div>

        {/* Four-Column Cards Matching Reference Layout & Card 3 Cloud Aesthetic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const delay = `${80 + idx * 90}ms`;

            if (item.step === '03') {
              return (
                <div
                  key={item.step}
                  style={{ animationDelay: delay }}
                  className="group relative rounded-2xl overflow-hidden min-h-[360px] p-6 sm:p-7 flex flex-col justify-between border border-red-100/80 shadow-[0_12px_34px_-16px_rgba(220,38,38,0.2)] hover:-translate-y-1.5 hover:shadow-[0_22px_48px_-16px_rgba(220,38,38,0.28)] transition-all duration-300 animate-hero-card"
                >
                  {/* Pure Crimson & White Mountain-Lake Backdrop (Zero Yellow/Olive Cast) */}
                  <img
                    src={heroBackdrop}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top scale-110 transition-transform duration-700 ease-out group-hover:scale-125"
                    style={{
                      filter: 'grayscale(1) contrast(1.14) brightness(1.06)',
                    }}
                  />
                  {/* Rich Crimson Multiply Wash Transforming Monochrome Hills into Red & Rose */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 mix-blend-multiply"
                    style={{
                      background:
                        'linear-gradient(180deg, #991b1b 0%, #dc2626 38%, #f87171 66%, #ffffff 100%)',
                    }}
                  />
                  {/* Lower Pearl-White Mist Overlay for Crisp Typography Readability */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(153, 27, 27, 0.14) 0%, rgba(254, 226, 226, 0.25) 42%, rgba(255, 245, 245, 0.84) 68%, rgba(255, 255, 255, 0.96) 100%)',
                    }}
                  />

                  <div className="relative flex justify-end">
                    <span className="text-[11px] font-semibold text-white/95 drop-shadow-xs">
                      {item.step}
                    </span>
                  </div>

                  <div className="relative space-y-3 pt-20">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827] leading-snug">
                      {item.titleLine1}
                      <br />
                      {item.titleLine2}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#374151] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={item.step}
                style={{ animationDelay: delay }}
                className="group rounded-2xl bg-[#fff5f5] border border-red-100/80 min-h-[360px] p-6 sm:p-7 flex flex-col justify-between shadow-[0_8px_24px_-16px_rgba(220,38,38,0.12)] hover:-translate-y-1.5 hover:bg-[#fef2f2] hover:border-red-200 hover:shadow-[0_22px_46px_-16px_rgba(220,38,38,0.2)] transition-all duration-300 animate-hero-card"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827] leading-snug">
                    {item.titleLine1}
                    <br />
                    {item.titleLine2}
                  </h3>
                  <span className="text-[11px] font-medium text-zinc-400 tabular-nums">
                    {item.step}
                  </span>
                </div>

                <div className="my-auto py-4">
                  {item.step === '01' && <VennCirclesIllustration />}
                  {item.step === '02' && <WaveLinesIllustration />}
                  {item.step === '04' && <ConcentricArcsIllustration />}
                </div>

                <p className="text-xs sm:text-[13px] text-[#4b5563] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
