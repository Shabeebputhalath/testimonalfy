import { Code2, LayoutTemplate, MessageSquarePlus, Star } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../../data/marketingData';
import { Badge } from '../ui';

function StepVisual({ stepNumber }) {
  if (stepNumber === '01') {
    return (
      <div className="rounded-xl border border-surface-200 bg-surface-50 p-3 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-medium text-ink-500">
          <span className="inline-flex items-center gap-1.5 text-ink-700">
            <LayoutTemplate className="h-3.5 w-3.5 text-brand-600" />
            Select layout
          </span>
          <span className="text-brand-600">Grid active</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <div className="h-9 rounded-lg border-2 border-brand-500 bg-surface-0 p-1.5 flex flex-col justify-between">
            <div className="h-1.5 w-6 rounded bg-brand-100" />
            <div className="h-1 w-full rounded bg-surface-200" />
          </div>
          <div className="h-9 rounded-lg border border-surface-200 bg-surface-0 p-1.5 flex flex-col justify-between">
            <div className="h-1.5 w-5 rounded bg-surface-200" />
            <div className="h-1 w-full rounded bg-surface-100" />
          </div>
          <div className="h-9 rounded-lg border border-surface-200 bg-surface-0 p-1.5 flex flex-col justify-between">
            <div className="h-1.5 w-4 rounded bg-surface-200" />
            <div className="h-1 w-full rounded bg-surface-100" />
          </div>
        </div>
      </div>
    );
  }

  if (stepNumber === '02') {
    return (
      <div className="rounded-xl border border-surface-200 bg-surface-50 p-3 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-medium text-ink-700">
          <span className="inline-flex items-center gap-1.5">
            <MessageSquarePlus className="h-3.5 w-3.5 text-brand-600" />
            Customer review
          </span>
          <span className="inline-flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
            ))}
          </span>
        </div>
        <div className="rounded-lg border border-surface-200 bg-surface-0 px-2.5 py-2 space-y-1">
          <div className="text-[11px] font-semibold text-ink-900">
            Maya Lin · Northstar Ops
          </div>
          <div className="text-[10px] text-ink-500 truncate">
            &ldquo;Replaced our static reviews in under ten minutes...&rdquo;
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-surface-200 bg-ink-900 p-3 space-y-2">
      <div className="flex items-center justify-between text-[11px] text-surface-200">
        <span className="inline-flex items-center gap-1.5">
          <Code2 className="h-3.5 w-3.5 text-brand-500" />
          Ready to embed
        </span>
        <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-brand-100">
          1-line tag
        </span>
      </div>
      <div className="rounded-lg bg-black/30 px-2.5 py-2 font-mono text-[10px] text-brand-100 truncate">
        {`<script src=".../embed.js" data-widget="live"></script>`}
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-24 bg-surface-50 border-b border-surface-200/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <Badge variant="brand">How It Works</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-ink-900">
            From customer quote to live widget in three steps
          </h2>
          <p className="text-sm sm:text-base text-ink-500 leading-relaxed">
            No custom CSS wrestling or engineering sprint required. Launch polished
            social proof in minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-surface-200 bg-surface-0 p-6 shadow-xs flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center h-8 px-3 rounded-full bg-brand-50 border border-brand-100 text-xs font-semibold text-brand-700">
                    Step {item.step}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-ink-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-brand-600">
                    {item.description}
                  </p>
                  <p className="mt-2 text-sm text-ink-500 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>

              <StepVisual stepNumber={item.step} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
