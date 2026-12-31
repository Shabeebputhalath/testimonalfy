import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo, Button } from '../components/ui';
import { useAuth } from '../hooks/useAuth';

export function OwnerAccessPage() {
  const { ownerLogin, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [passkey, setPasskey] = useState('');
  const [showPasskey, setShowPasskey] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (!passkey.trim()) {
      setError('Owner passkey is required.');
      return;
    }

    try {
      await ownerLogin(passkey);
      const requestedFrom = location.state?.from?.pathname;
      const target =
        requestedFrom && requestedFrom.startsWith('/admin')
          ? requestedFrom
          : '/admin';
      navigate(target, { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to unlock owner admin panel.');
    }
  }

  return (
    <div
      className="min-h-[100svh] w-full relative flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #fecaca 0%, #fee2e2 26%, #fff5f5 58%, #ffffff 100%)',
      }}
    >
      {/* Airy Mist & Concentric Halo Rings Matching Reference Geometry in Red/White */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-white via-white/90 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-white/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-96 w-96 rounded-full bg-red-300/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full border border-white/70 shadow-[0_0_0_1px_rgba(220,38,38,0.04)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[740px] w-[740px] rounded-full border border-white/55"
      />

      <div className="relative z-10 w-full max-w-[404px] space-y-5 animate-fade-in-up">
        {/* Top Minimal Brand Header */}
        <div className="flex justify-center">
          <BrandLogo to="/" />
        </div>

        {/* Reference-Cloned Glassy Top-Wash Card */}
        <div
          className="rounded-[28px] border border-white/95 p-6 sm:p-8 shadow-[0_26px_65px_-20px_rgba(185,28,28,0.2),0_4px_20px_-4px_rgba(17,24,39,0.06)] backdrop-blur-md space-y-5"
          style={{
            background:
              'linear-gradient(180deg, rgba(254, 226, 226, 0.88) 0%, rgba(255, 241, 242, 0.72) 24%, rgba(255, 255, 255, 0.98) 56%, #ffffff 100%)',
          }}
        >
          {/* Floating Squircle Icon */}
          <div className="flex justify-center">
            <div className="h-13 w-13 rounded-2xl bg-white border border-red-50 shadow-[0_10px_24px_-6px_rgba(220,38,38,0.18),0_2px_6px_rgba(17,24,39,0.06)] flex items-center justify-center text-[#111827]">
              <LogIn className="h-5 w-5 text-[#dc2626]" />
            </div>
          </div>

          {/* Centered Title & Subtitle */}
          <div className="text-center space-y-1.5">
            <h1 className="font-[family-name:var(--font-display)] text-[22px] sm:text-2xl font-bold tracking-tight text-[#111827]">
              Unlock Super Admin
            </h1>
            <p className="text-xs sm:text-[13px] text-zinc-500 leading-relaxed max-w-[290px] mx-auto">
              Private sole-owner access to manage Testimonalfy users,
              subscriptions, and platform analytics.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {error && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-[#b91c1c] flex items-start gap-2"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#dc2626]" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="owner-passkey-input" className="sr-only">
                Secret Owner Passkey
              </label>
              <div className="relative flex items-center">
                <Lock
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-zinc-400"
                />
                <input
                  id="owner-passkey-input"
                  type={showPasskey ? 'text' : 'password'}
                  value={passkey}
                  onChange={(e) => setPasskey(e.target.value)}
                  placeholder="Secret owner passkey"
                  autoComplete="current-password"
                  autoFocus
                  required
                  className="w-full h-11 pl-10 pr-11 rounded-xl bg-[#f3f2f3]/90 border border-transparent text-sm text-[#111827] placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-red-300 focus:ring-2 focus:ring-red-100 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPasskey((prev) => !prev)}
                  aria-label={showPasskey ? 'Hide passkey' : 'Show passkey'}
                  className="absolute right-2 p-1.5 rounded-lg text-zinc-400 hover:text-[#dc2626] hover:bg-red-50/70 transition-colors cursor-pointer"
                >
                  {showPasskey ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-zinc-500">
                <ShieldCheck className="h-3.5 w-3.5 text-[#dc2626]" />
                <span>Private owner passkey only</span>
              </span>
            </div>

            <Button
              type="submit"
              size="lg"
              isLoading={isLoading}
              className="w-full h-11 rounded-xl bg-gradient-to-b from-[#ef4444] via-[#dc2626] to-[#991b1b] text-white font-semibold shadow-[0_12px_24px_-8px_rgba(185,28,28,0.58),inset_0_1px_1px_rgba(255,255,255,0.25)] hover:brightness-105 active:scale-[0.99] transition-all"
            >
              {isLoading ? 'Unlocking...' : 'Unlock Admin Panel'}
            </Button>
          </form>

          {/* Dotted Divider + Minimal Return Pill */}
          <div className="space-y-3.5 pt-1">
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="w-full border-t border-dotted border-zinc-200"
              />
              <span className="absolute bg-white px-2.5 text-[11px] font-medium text-zinc-400">
                Sole-owner security gate
              </span>
            </div>

            <Link
              to="/"
              className="w-full h-10 rounded-xl border border-zinc-200/80 bg-white text-xs font-semibold text-zinc-600 hover:border-red-200 hover:text-[#dc2626] hover:bg-[#fffafa] transition-all flex items-center justify-center gap-2 shadow-2xs"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Testimonalfy Website</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
