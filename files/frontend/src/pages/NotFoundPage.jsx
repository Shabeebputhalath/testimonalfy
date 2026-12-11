import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-white p-3 sm:p-5 flex">
      <div className="flex-1 rounded-[24px] sm:rounded-[30px] bg-[#fff7f7] border border-red-100/90 flex flex-col items-center justify-center px-4 text-center space-y-5 animate-fade-in-up">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#dc2626]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
          <span>Error 404</span>
        </div>
        <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
          Page not found
        </h1>
        <p className="text-sm text-[#4b5563] max-w-sm leading-relaxed">
          The route you requested does not exist in this workspace.
        </p>
        <Link to="/">
          <Button className="rounded-full px-6 bg-gradient-to-b from-[#ef4444] to-[#dc2626] shadow-[0_10px_24px_-6px_rgba(220,38,38,0.45)] hover:brightness-105">
            <ArrowLeft className="h-4 w-4" />
            Return home
          </Button>
        </Link>
      </div>
    </div>
  );
}
