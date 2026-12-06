import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo, Button } from '../ui';

const NAV_LINKS = [
  { label: 'Features', sectionId: 'features' },
  { label: 'How It Works', sectionId: 'how-it-works' },
  { label: 'Design Library', sectionId: 'design-library' },
  { label: 'Pricing', sectionId: 'pricing' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  function handleSectionClick(event, sectionId) {
    event.preventDefault();
    setMobileOpen(false);

    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/70">
      {/* Slim Top Announcement Strip */}
      <div className="bg-gradient-to-r from-[#eef4ff] via-[#fff5ee] to-[#e9efff] border-b border-slate-200/60 px-4 py-1.5 text-center text-[11px] sm:text-xs text-slate-600">
        <span>
          Turn customer feedback into embeddable website widgets in minutes.{' '}
        </span>
        <Link
          to="/register"
          className="font-semibold text-[#0a256e] underline underline-offset-2 hover:text-[#2563eb] transition-colors"
        >
          Get Started
        </Link>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <BrandLogo to="/" label="Testimonial UI" />

        <nav
          aria-label="Primary marketing navigation"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.sectionId}
              href={`#${item.sectionId}`}
              onClick={(e) => handleSectionClick(e, item.sectionId)}
              className="hover:text-[#0a256e] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <Link
            to="/login"
            className="inline-flex items-center justify-center h-9 px-4 rounded-full border border-slate-200 bg-slate-50/90 text-[13px] font-medium text-slate-800 hover:bg-slate-100 transition-colors"
          >
            Login
          </Link>
          <Link to="/register">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 h-9 px-5 rounded-full bg-gradient-to-b from-[#3b76f6] to-[#2563eb] text-white text-[13px] font-medium shadow-[0_6px_18px_-4px_rgba(37,99,235,0.45)] hover:brightness-105 transition-all cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1 shadow-sm">
          {NAV_LINKS.map((item) => (
            <a
              key={item.sectionId}
              href={`#${item.sectionId}`}
              onClick={(e) => handleSectionClick(e, item.sectionId)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              {item.label}
            </a>
          ))}

          <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="block"
            >
              <Button variant="secondary" className="w-full rounded-full" size="md">
                Login
              </Button>
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileOpen(false)}
              className="block"
            >
              <button
                type="button"
                className="w-full h-10 px-5 rounded-full bg-gradient-to-b from-[#3b76f6] to-[#2563eb] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
