import { ArrowLeft, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, CardContent } from '../components/ui';

export function ModulePlaceholderPage({
  title,
  description,
  emptyTitle,
  emptyMessage,
  icon: Icon = Layers,
}) {
  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Page Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#dc2626]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
            <span>Workspace</span>
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            {title}
          </h2>
          <p className="text-sm text-zinc-500 max-w-2xl">{description}</p>
        </div>
        <Badge variant="brand">Coming Next</Badge>
      </div>

      {/* Empty-State Placeholder Container */}
      <Card className="rounded-2xl border-red-100/90 bg-white shadow-xs">
        <CardContent className="py-14 px-6 text-center max-w-md mx-auto space-y-4">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-[#fef2f2] border border-red-100 text-[#dc2626] flex items-center justify-center">
            <Icon className="h-5 w-5" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#111827]">
              {emptyTitle || `${title} is ready for setup`}
            </h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
              {emptyMessage ||
                'This workspace page is scaffolded and ready for feature implementation in upcoming steps.'}
            </p>
          </div>
          <div className="pt-2">
            <Link to="/dashboard">
              <Button variant="secondary" size="sm">
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Overview
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
