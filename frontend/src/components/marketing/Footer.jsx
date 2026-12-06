import { X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LEGAL_MODALS } from '../../data/marketingData';
import { BrandLogo, Button } from '../ui';

export function Footer() {
  const [activeModalKey, setActiveModalKey] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  function handleSectionLink(event, sectionId) {
    event.preventDefault();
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
    <footer className="border-t border-surface-200 bg-surface-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo to="/" label="Testimonial UI Builder" />
            <p className="text-sm text-ink-500 leading-relaxed max-w-sm">
              Design, manage, and embed responsive testimonial widgets on any
              website without building UI components from scratch.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-900">
              Product
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-500">
              <li>
                <a
                  href="#product-preview"
                  onClick={(e) => handleSectionLink(e, 'product-preview')}
                  className="hover:text-ink-900 transition-colors"
                >
                  Widget Previews
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  onClick={(e) => handleSectionLink(e, 'features')}
                  className="hover:text-ink-900 transition-colors"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => handleSectionLink(e, 'how-it-works')}
                  className="hover:text-ink-900 transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#design-library"
                  onClick={(e) => handleSectionLink(e, 'design-library')}
                  className="hover:text-ink-900 transition-colors"
                >
                  Design Library
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-900">
              Plans &amp; Access
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-500">
              <li>
                <a
                  href="#pricing"
                  onClick={(e) => handleSectionLink(e, 'pricing')}
                  className="hover:text-ink-900 transition-colors"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleSectionLink(e, 'faq')}
                  className="hover:text-ink-900 transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <Link
                  to="/login"
                  className="hover:text-ink-900 transition-colors"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="hover:text-ink-900 transition-colors"
                >
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-900">
              Company &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-500">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModalKey('contact')}
                  className="hover:text-ink-900 transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModalKey('privacy')}
                  className="hover:text-ink-900 transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModalKey('terms')}
                  className="hover:text-ink-900 transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-surface-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-500">
          <span>
            &copy; {currentYear} Testimonial UI Builder. All rights reserved.
          </span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveModalKey('privacy')}
              className="hover:text-ink-900 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveModalKey('terms')}
              className="hover:text-ink-900 transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => setActiveModalKey('contact')}
              className="hover:text-ink-900 transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </div>

      {/* Lightweight Info Modal for Contact, Privacy Policy, Terms of Service */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-info-modal-title"
          className="fixed inset-0 z-50 bg-ink-900/50 backdrop-blur-xs flex items-center justify-center p-4"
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
