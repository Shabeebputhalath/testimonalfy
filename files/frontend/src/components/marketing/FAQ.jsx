import { ArrowRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FAQ_ITEMS } from '../../data/marketingData';
import { Badge, Button } from '../ui';

export function FAQ() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  function toggleItem(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section id="faq" className="py-16 sm:py-24 bg-surface-0">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="space-y-10">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <Badge variant="brand">FAQ</Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-ink-900">
              Frequently asked questions
            </h2>
            <p className="text-sm sm:text-base text-ink-500 leading-relaxed">
              Answers to common questions about installing widgets, customizing
              layouts, and plan limits.
            </p>
          </div>

          <div className="divide-y divide-surface-200 rounded-2xl border border-surface-200 bg-surface-0 overflow-hidden shadow-xs">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-surface-50/70 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-ink-900">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-ink-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-brand-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-ink-500 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div className="rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 via-surface-0 to-brand-100/70 p-8 sm:p-12 text-center shadow-sm space-y-5">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
            Ready to showcase customer proof that converts?
          </h3>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-ink-500 leading-relaxed">
            Pick a testimonial design, add your favorite customer reviews, and
            publish on your website in minutes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link to="/register">
              <Button size="lg" className="rounded-full px-7">
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary" size="lg" className="rounded-full px-6">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
