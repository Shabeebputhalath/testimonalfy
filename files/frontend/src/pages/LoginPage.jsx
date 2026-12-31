import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
} from '../components/ui';
import { useAuth } from '../hooks/useAuth';

export function LoginPage() {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const notice = location.state?.notice || '';

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Email and password are required');
      return;
    }

    try {
      await login({ email: email.trim(), password });
      const requestedFrom = location.state?.from?.pathname;

      navigate(
        requestedFrom?.startsWith('/dashboard')
          ? requestedFrom
          : '/dashboard',
        { replace: true },
      );
    } catch (err) {
      setError(err.message || 'Unable to sign in');
    }
  }

  return (
    <Card className="rounded-3xl border-red-100/90 bg-white/95 backdrop-blur-md shadow-[0_24px_60px_-20px_rgba(220,38,38,0.18)] overflow-hidden">
      <CardHeader className="pb-4">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#dc2626] mb-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
          <span>Welcome Back</span>
        </div>
        <CardTitle className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827]">
          Sign in
        </CardTitle>
        <CardDescription>
          Enter your account credentials to access your workspace.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {notice && !error && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-700">
              {notice}
            </div>
          )}

          {error && (
            <div className="rounded-xl bg-danger-50 border border-red-200 px-3 py-2 text-xs text-danger-600">
              {error}
            </div>
          )}

          <Input
            label="Email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button
            type="submit"
            size="lg"
            className="w-full rounded-full bg-gradient-to-b from-[#ef4444] to-[#dc2626] shadow-[0_12px_26px_-6px_rgba(220,38,38,0.45)] hover:brightness-105"
            isLoading={isLoading}
          >
            Sign in
          </Button>
        </CardContent>
      </form>

      <CardFooter className="justify-center text-xs text-ink-500 bg-[#fffafa] border-red-100/70">
        <span>Don&apos;t have an account?</span>
        <Link
          to="/register"
          className="font-semibold text-[#dc2626] hover:text-[#b91c1c]"
        >
          Create one
        </Link>
      </CardFooter>
    </Card>
  );
}
