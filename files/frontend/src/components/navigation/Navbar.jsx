import { Menu, UserCircle2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { BrandLogo, Button } from '../ui';

const NAV_LINKS = [
  { label: 'Home', sectionId: 'top' },
  { label: 'How It Works', sectionId: 'how-it-works' },
  { label: 'Features', sectionId: 'features' },
  { label: 'Design Library', sectionId: 'design-library' },
  { label: 'Pricing', sectionId: 'pricing' },
];

export function Navbar() {
  const { isAuthenticated, user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const authTarget = user?.role === 'admin' ? '/admin' : '/dashboard';
  const authLabel = user?.role === 'admin' ? 'Admin Panel' : 'Dashboard';
  const [pastHero, setPastHero] = useState(false);
  const [overDarkSection, setOverDarkSection] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const location = useLocation();
  const navigate = useNavigate();

  const isLanding = location.pathname === '/';
  const showCenterOnly = isLanding && pastHero && !mobileOpen;
  const useWhitePillTheme = !showCenterOnly || overDarkSection;

  useEffect(() => {
    if (!isLanding) {
      setPastHero(false);
      setOverDarkSection(false);
      return undefined;
    }

    function handleScroll() {
      const firstSection = document.getElementById('how-it-works');
      if (firstSection) {
        const rect = firstSection.getBoundingClientRect();
        setPastHero(rect.top <= 110);
      } else {
        setPastHero(window.scrollY > window.innerHeight * 0.72);
      }

      // Detect if the floating navbar pill is over a dark-red section (e.g. CTA or Design Library)
      const probeY = 48;
      const darkTargets = Array.from(
        document.querySelectorAll('[data-dark-section="true"]'),
      );
      const isOverDark = darkTargets.some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probeY && r.bottom >= probeY;
      });
      setOverDarkSection(isOverDark);

      // Highlight Home while inside the hero, then the currently visible section
      if (window.scrollY < 260) {
        setActiveSection('top');
        return;
      }

      for (let i = NAV_LINKS.length - 1; i >= 1; i -= 1) {
        const sec = document.getElementById(NAV_LINKS[i].sectionId);
        if (sec && sec.getBoundingClientRect().top <= 180) {
          setActiveSection(NAV_LINKS[i].sectionId);
          break;
        }
      }
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [isLanding]);

  function handleSectionClick(event, sectionId) {
    event.preventDefault();
    setMobileOpen(false);
    setActiveSection(sectionId);

    if (sectionId === 'top') {
      if (location.pathname !== '/') {
        navigate('/');
        return;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '/');
      return;
    }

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
    <header
      className={`${
        showCenterOnly
          ? 'fixed top-4 inset-x-0 bg-transparent border-b border-transparent pointer-events-none'
          : isLanding && !mobileOpen
            ? 'fixed top-2.5 sm:top-4 lg:top-5 inset-x-2.5 sm:inset-x-4 lg:inset-x-5 bg-transparent border-b border-transparent'
            : 'sticky top-0 bg-white/95 backdrop-blur-md border-b border-red-100 shadow-xs'
      } z-40 transition-all duration-300`}
    >
      <div
        className={`max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-18 flex items-center gap-4 ${
          showCenterOnly ? 'justify-end md:justify-center' : 'justify-between'
        }`}
      >
        {!showCenterOnly && <BrandLogo to="/" label="Testimonalfy" />}

        {/* Adaptive Centered Floating Pill Nav: Dark Red on white pages, White on dark-red sections */}
        <nav
          aria-label="Primary marketing navigation"
          className={`hidden md:flex items-center gap-1 rounded-full p-1.5 text-[13px] font-medium backdrop-blur-md border transition-all duration-300 pointer-events-auto ${
            useWhitePillTheme
              ? 'bg-white/95 border-red-100/90 shadow-[0_12px_34px_-8px_rgba(127,29,29,0.28)]'
              : 'bg-[#991b1b]/95 border-red-400/30 shadow-[0_14px_36px_-8px_rgba(153,27,27,0.48)]'
          }`}
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.sectionId}
                href={`#${item.sectionId}`}
                onClick={(e) => handleSectionClick(e, item.sectionId)}
                className={`px-4 py-1.5 rounded-full transition-all duration-200 ${
                  useWhitePillTheme
                    ? isActive
                      ? 'bg-[#fee2e2] text-[#991b1b] font-semibold'
                      : 'text-zinc-600 hover:text-[#111827] hover:bg-red-50/70'
                    : isActive
                      ? 'bg-white text-[#991b1b] font-semibold shadow-xs'
                      : 'text-red-100 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {!showCenterOnly && (
          <div className="hidden md:flex items-center">
            <Link
              to={isAuthenticated ? authTarget : '/login'}
              className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-semibold text-[#111827] hover:bg-white/85 hover:text-[#dc2626] hover:shadow-xs transition-all duration-200"
            >
              <UserCircle2 className="h-4.5 w-4.5 text-[#111827] group-hover:text-[#dc2626] transition-colors" />
              <span>{isAuthenticated ? authLabel : 'Log In'}</span>
            </Link>
          </div>
        )}

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className={`md:hidden pointer-events-auto p-2 rounded-full border transition-colors ${
            useWhitePillTheme
              ? 'bg-white/95 border-red-100 text-[#111827] hover:bg-red-50'
              : 'bg-[#991b1b]/95 border-red-400/30 text-white hover:bg-[#b91c1c]'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-red-100 bg-white/95 backdrop-blur-md px-4 py-4 space-y-1 shadow-lg rounded-b-2xl">
          {NAV_LINKS.map((item) => (
            <a
              key={item.sectionId}
              href={`#${item.sectionId}`}
              onClick={(e) => handleSectionClick(e, item.sectionId)}
              className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-zinc-700 hover:bg-red-50 hover:text-[#dc2626] transition-colors"
            >
              {item.label}
            </a>
          ))}

          <div className="pt-3 mt-2 border-t border-red-100">
            <Link
              to={isAuthenticated ? authTarget : '/login'}
              onClick={() => setMobileOpen(false)}
              className="block"
            >
              <Button className="w-full rounded-full" size="md">
                {isAuthenticated ? authLabel : 'Log In'}
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
