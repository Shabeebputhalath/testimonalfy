import { X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LEGAL_MODALS } from '../../data/marketingData';
import { BrandLogo, Button } from '../ui';

const FOOTER_COLUMNS = [
  {
    title: 'Quick link',
    links: [
      { label: 'Home', type: 'section', target: 'top' },
      { label: 'How It Works', type: 'section', target: 'how-it-works' },
      { label: 'Features', type: 'section', target: 'features' },
      { label: 'Pricing', type: 'section', target: 'pricing' },
    ],
  },
  {
    title: 'Product',
    links: [
      { label: 'Design Library', type: 'section', target: 'design-library' },
      { label: 'Sign In', type: 'route', target: '/login' },
      { label: 'Create Account', type: 'route', target: '/register' },
      { label: 'Dashboard', type: 'route', target: '/dashboard' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'FAQ', type: 'section', target: 'faq' },
      { label: 'Contact us', type: 'modal', target: 'contact' },
      { label: 'Privacy Policy', type: 'modal', target: 'privacy' },
      { label: 'Terms of Service', type: 'modal', target: 'terms' },
    ],
  },
  {
    title: 'Social',
    links: [
      { label: 'LinkedIn', type: 'route', target: '/login' },
      { label: 'Instagram', type: 'section', target: 'design-library' },
      { label: 'Twitter', type: 'section', target: 'features' },
      { label: 'Community', type: 'modal', target: 'contact' },
    ],
  },
];

export function Footer() {
  const [activeModalKey, setActiveModalKey] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  function handleSectionLink(event, sectionId) {
    event.preventDefault();
    if (sectionId === 'top') {
      if (location.pathname !== '/') {
        navigate('/');
        return;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const activeModal = activeModalKey ? LEGAL_MODALS[activeModalKey] : null;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white">
      <div className="group relative rounded-t-[24px] sm:rounded-t-[32px] overflow-hidden bg-white text-[#111827] border-t border-red-100/90 shadow-[0_-20px_50px_-28px_rgba(220,38,38,0.14)]">
        {/* Minimal Warm Rose-Red Ambient Glow Behind Bottom Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-72 w-[78%] rounded-full opacity-70 blur-3xl animate-float-slow"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(254, 202, 202, 0.55) 0%, rgba(254, 226, 226, 0.25) 45%, rgba(255, 255, 255, 0) 75%)',
          }}
        />

        {/* Top Multi-Column Minimal Footer Content */}
        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12 pt-14 sm:pt-20 pb-8 sm:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_2fr] gap-12 lg:gap-16 items-start animate-fade-in-up">
            {/* Left Brand Title & 2-Line Editorial Summary */}
            <div className="space-y-4 max-w-[300px]">
              <BrandLogo to="/" label="Testimonalfy" />
              <div className="h-[2px] w-8 rounded-full bg-gradient-to-r from-[#dc2626] to-[#fca5a5]" />
              <p className="text-sm text-zinc-500 leading-relaxed">
                Testimonalfy is a modern testimonial studio helping teams
                collect, customize, and embed customer reviews effortlessly.
              </p>
            </div>

            {/* Right 4-Column Link Directory */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-10">
              {FOOTER_COLUMNS.map((column) => (
                <div key={column.title} className="space-y-4">
                  <h3 className="font-[family-name:var(--font-display)] text-sm sm:text-[15px] font-semibold text-[#111827] tracking-tight flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626]/80" />
                    <span>{column.title}</span>
                  </h3>
                  <ul className="space-y-2.5">
                    {column.links.map((item) => (
                      <li key={item.label}>
                        {item.type === 'section' ? (
                          <a
                            href={item.target === 'top' ? '/' : `#${item.target}`}
                            onClick={(e) => handleSectionLink(e, item.target)}
                            className="inline-block text-sm text-zinc-500 hover:text-[#dc2626] hover:translate-x-1 transition-all duration-200"
                          >
                            {item.label}
                          </a>
                        ) : item.type === 'route' ? (
                          <Link
                            to={item.target}
                            className="inline-block text-sm text-zinc-500 hover:text-[#dc2626] hover:translate-x-1 transition-all duration-200"
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActiveModalKey(item.target)}
                            className="inline-block text-sm text-zinc-500 hover:text-[#dc2626] hover:translate-x-1 transition-all duration-200 cursor-pointer"
                          >
                            {item.label}
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Balanced Copyright & Minimal Attribution Row */}
          <div className="mt-14 sm:mt-20 pt-6 border-t border-red-100/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-zinc-500">
            <p>&copy;{currentYear} Testimonalfy All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="text-zinc-600 font-medium">
                hello@testimonalfy.app
              </span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#dc2626]/50" />
              <button
                type="button"
                onClick={() => setActiveModalKey('privacy')}
                className="hover:text-[#dc2626] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveModalKey('terms')}
                className="hover:text-[#dc2626] transition-colors cursor-pointer"
              >
                Terms
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width Minimal Red-Blush Watermark Wordmark with Edge Vignette Fade */}
        <div
          aria-hidden="true"
          className="relative z-10 w-full overflow-hidden px-3 sm:px-6 pt-2 pb-1 select-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(90deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.92) 22%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.92) 78%, rgba(0,0,0,0.12) 100%)',
            maskImage:
              'linear-gradient(90deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.92) 22%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.92) 78%, rgba(0,0,0,0.12) 100%)',
          }}
        >
          <div className="font-[family-name:var(--font-display)] font-black uppercase tracking-[-0.03em] leading-[0.82] text-center text-[11.2vw] bg-gradient-to-b from-[#dc2626]/20 via-[#ef4444]/15 to-red-200/5 bg-clip-text text-transparent transition-all duration-700 ease-out group-hover:scale-[1.015] group-hover:from-[#dc2626]/30 group-hover:via-[#ef4444]/22">
            TESTIMONALFY
          </div>
        </div>
      </div>

      {/* Lightweight Info Modal for Contact, Privacy Policy, Terms of Service */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-info-modal-title"
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveModalKey(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-surface-0 border border-surface-200 shadow-2xl overflow-hidden animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-surface-200 flex items-center justify-between gap-4">
              <h3
                id="footer-info-modal-title"
                className="text-base font-semibold text-ink-900"
              >
                {activeModal.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModalKey(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-ink-500 hover:bg-surface-100 hover:text-ink-900 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 text-sm text-ink-700 leading-relaxed">
              {activeModal.body}
            </div>
            <div className="px-6 py-3.5 border-t border-surface-100 flex justify-end">
              <Button size="sm" onClick={() => setActiveModalKey(null)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
