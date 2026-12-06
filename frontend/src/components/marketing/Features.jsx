import {
  Code2,
  LayoutTemplate,
  MessageSquareQuote,
  MonitorSmartphone,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react';
import { FEATURE_ITEMS } from '../../data/marketingData';
import { Badge, Card, CardDescription, CardHeader, CardTitle } from '../ui';

const ICON_MAP = {
  LayoutTemplate,
  MessageSquareQuote,
  SlidersHorizontal,
  Code2,
  MonitorSmartphone,
  RefreshCw,
};

export function Features() {
  return (
    <section
      id="features"
      className="py-16 sm:py-24 bg-surface-0 border-b border-surface-200/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <Badge variant="brand">Features</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-ink-900">
            Everything you need to showcase customer trust
          </h2>
          <p className="text-sm sm:text-base text-ink-500 leading-relaxed">
            Skip building custom testimonial sliders and card grids from scratch.
            Design, manage, and ship responsive social proof from one place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURE_ITEMS.map((feature) => {
            const Icon = ICON_MAP[feature.iconName] || LayoutTemplate;
            return (
              <Card
                key={feature.id}
                className="rounded-2xl border-surface-200 bg-surface-0 hover:border-brand-100 hover:shadow-md transition-all duration-200"
              >
                <CardHeader className="pb-6">
                  <div className="h-11 w-11 rounded-xl bg-brand-50 border border-brand-100 text-brand-600 flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-base sm:text-lg">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed mt-2">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
