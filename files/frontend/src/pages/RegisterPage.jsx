import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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

export function RegisterPage() {
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError('Full name must be at least 2 characters long');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    try {
      await register({
        name: trimmedName,
        email: trimmedEmail,
        password,
      });
      navigate('/login', {
        replace: true,
        state: {
          notice:
            'Account created successfully. Sign in with your new credentials.',
        },
      });
    } catch (err) {
      setError(err.message || 'Unable to register');
    }
  }

  return (
    <Card className="rounded-3xl border-red-100/90 bg-white/95 backdrop-blur-md shadow-[0_24px_60px_-20px_rgba(220,38,38,0.18)] overflow-hidden">
      <CardHeader className="pb-4">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#dc2626] mb-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
          <span>Get Started</span>
        </div>
        <CardTitle className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#111827]">
          Create your account
        </CardTitle>
        <CardDescription>
          Set up your Testimonalfy workspace.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {error && (
            <div className="rounded-xl bg-danger-50 border border-red-200 px-3 py-2 text-xs text-danger-600">
              {error}
            </div>
          )}

          <Input
            label="Full name"
            type="text"
            placeholder="Alex Morgan"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <Input
            label="Work email"
            type="email"
            placeholder="alex@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            label="Password"
            type="password"
            placeholder="Minimum 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />

          <Button
            type="submit"
            size="lg"
            className="w-full rounded-full bg-gradient-to-b from-[#ef4444] to-[#dc2626] shadow-[0_12px_26px_-6px_rgba(220,38,38,0.45)] hover:brightness-105"
            isLoading={isLoading}
          >
            Create account
          </Button>
        </CardContent>
      </form>

      <CardFooter className="justify-center text-xs text-ink-500 bg-[#fffafa] border-red-100/70">
        <span>Already have an account?</span>
        <Link
          to="/login"
          className="font-semibold text-[#dc2626] hover:text-[#b91c1c]"
        >
          Sign in
        </Link>
      </CardFooter>
    </Card>
  );
}
