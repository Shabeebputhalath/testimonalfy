import { ArrowRight, CheckCircle2, Github, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function SocialRow({ onSocialClick }) {
  return (
    <div className="flex items-center justify-center gap-3.5">
      <button
        type="button"
        onClick={onSocialClick}
        aria-label="Continue with Google"
        className="h-12 w-12 rounded-2xl border border-zinc-200 bg-white text-sm font-bold text-[#111827] shadow-xs hover:border-red-300 hover:bg-red-50/60 hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
      >
        G+
      </button>
      <button
        type="button"
        onClick={onSocialClick}
        aria-label="Continue with Facebook"
        className="h-12 w-12 rounded-2xl border border-zinc-200 bg-white text-base font-bold text-[#111827] shadow-xs hover:border-red-300 hover:bg-red-50/60 hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
      >
        f
      </button>
      <button
        type="button"
        onClick={onSocialClick}
        aria-label="Continue with GitHub"
        className="h-12 w-12 rounded-2xl border border-zinc-200 bg-white text-[#111827] shadow-xs hover:border-red-300 hover:bg-red-50/60 hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
      >
        <Github className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={onSocialClick}
        aria-label="Continue with LinkedIn"
        className="h-12 w-12 rounded-2xl border border-zinc-200 bg-white text-sm font-bold text-[#111827] shadow-xs hover:border-red-300 hover:bg-red-50/60 hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
      >
        in
      </button>
    </div>
  );
}

export function AuthLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, register, isLoading } = useAuth();

  const isSignUp = location.pathname === '/register';

  // Sign In state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Create Account state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regError, setRegError] = useState('');
  const [registeredAccount, setRegisteredAccount] = useState(null);

  const [infoNotice, setInfoNotice] = useState('');

  useEffect(() => {
    if (!registeredAccount) return undefined;
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        handleProceedToSignIn();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  function switchMode(toSignUp) {
    setLoginError('');
    setRegError('');
    setInfoNotice('');
    navigate(toSignUp ? '/register' : '/login');
  }

  function handleProceedToSignIn() {
    const registeredEmail = registeredAccount?.email || '';
    setRegisteredAccount(null);
    setRegName('');
    setRegEmail('');
    setRegPassword('');
    setRegError('');
    setLoginError('');
    if (registeredEmail) {
      setLoginEmail(registeredEmail);
    }
    setInfoNotice('Account created! Enter your password below to sign in.');
    navigate('/login');
  }

  function handleSocialNotice() {
    setInfoNotice(
      'Please use email & password below — social OAuth is coming soon.'
    );
  }

  function handleForgotPassword() {
    setInfoNotice(
      'Password reset link support is coming soon. Contact support if needed.'
    );
  }

  async function handleLoginSubmit(event) {
    event.preventDefault();
    setLoginError('');
    setInfoNotice('');

    try {
      await login({ email: loginEmail, password: loginPassword });
    } catch (err) {
      setLoginError(err.message || 'Unable to sign in');
    }
  }

  async function handleRegisterSubmit(event) {
    event.preventDefault();
    setRegError('');
    setInfoNotice('');

    try {
      const response = await register({
        name: regName.trim(),
        email: regEmail.trim(),
        password: regPassword,
      });
      setRegisteredAccount({
        name: response?.user?.name || regName.trim(),
        email: response?.user?.email || regEmail.trim(),
      });
    } catch (err) {
      setRegError(err.message || 'Unable to register');
    }
  }

  return (
    <div className="min-h-[100svh] w-full bg-white overflow-hidden">
      {/* Desktop Full-Width & Full-Height Sliding Double-Panel Auth */}
      <div
        id="container"
        className={`relative hidden md:block w-full min-h-[100svh] bg-white overflow-hidden ${
          isSignUp ? 'right-panel-active' : ''
        }`}
      >
        {/* Left Panel: Sign In Form */}
        <div
          className={`absolute top-0 left-0 h-full w-1/2 flex items-center justify-center px-10 lg:px-16 transition-all duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] ${
            isSignUp
              ? 'translate-x-full opacity-0 z-10 pointer-events-none'
              : 'translate-x-0 opacity-100 z-20 pointer-events-auto'
          }`}
        >
          <form
            onSubmit={handleLoginSubmit}
            className="w-full max-w-[440px] flex flex-col items-center text-center space-y-6"
          >
            <h1 className="font-[family-name:var(--font-display)] text-4xl lg:text-[2.85rem] font-bold tracking-[-0.03em] text-[#111827]">
              Sign In
            </h1>

            <SocialRow onSocialClick={handleSocialNotice} />

            <span className="text-sm text-zinc-500">
              or use your email password
            </span>

            {(loginError || infoNotice) && (
              <div
                className={`w-full rounded-2xl px-4 py-3 text-xs sm:text-sm text-left border ${
                  loginError
                    ? 'bg-red-50 border-red-200 text-[#dc2626]'
                    : 'bg-zinc-50 border-zinc-200 text-zinc-600'
                }`}
              >
                {loginError || infoNotice}
              </div>
            )}

            <div className="w-full space-y-4">
              <input
                type="email"
                placeholder="Email"
                aria-label="Email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
                className="w-full h-13 lg:h-14 rounded-2xl bg-[#f4f4f6] px-5 text-[15px] text-[#111827] placeholder:text-zinc-400 border border-transparent focus:border-red-400 focus:ring-4 focus:ring-red-500/10 focus:bg-white focus:outline-none transition-all"
              />
              <input
                type="password"
                placeholder="Password"
                aria-label="Password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
                className="w-full h-13 lg:h-14 rounded-2xl bg-[#f4f4f6] px-5 text-[15px] text-[#111827] placeholder:text-zinc-400 border border-transparent focus:border-red-400 focus:ring-4 focus:ring-red-500/10 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-sm text-zinc-500 hover:text-[#dc2626] transition-colors cursor-pointer"
            >
              Forget Your Password?
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="h-13 px-14 rounded-full bg-gradient-to-b from-[#ef4444] to-[#dc2626] border border-[#dc2626] text-white text-sm font-bold uppercase tracking-[0.1em] shadow-[0_14px_32px_-6px_rgba(220,38,38,0.5)] hover:brightness-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-150 cursor-pointer disabled:opacity-60"
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        </div>

        {/* Right Panel: Create Account Form */}
        <div
          className={`absolute top-0 left-0 h-full w-1/2 flex items-center justify-center px-10 lg:px-16 transition-all duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] ${
            isSignUp
              ? 'translate-x-full opacity-100 z-30 pointer-events-auto'
              : 'translate-x-0 opacity-0 z-10 pointer-events-none'
          }`}
        >
          <form
            onSubmit={handleRegisterSubmit}
            className="w-full max-w-[440px] flex flex-col items-center text-center space-y-6"
          >
            <h1 className="font-[family-name:var(--font-display)] text-4xl lg:text-[2.85rem] font-bold tracking-[-0.03em] text-[#111827]">
              Create Account
            </h1>

            <SocialRow onSocialClick={handleSocialNotice} />

            <span className="text-sm text-zinc-500">
              or use your email for registration
            </span>

            {(regError || infoNotice) && (
              <div
                className={`w-full rounded-2xl px-4 py-3 text-xs sm:text-sm text-left border ${
                  regError
                    ? 'bg-red-50 border-red-200 text-[#dc2626]'
                    : 'bg-zinc-50 border-zinc-200 text-zinc-600'
                }`}
              >
                {regError || infoNotice}
              </div>
            )}

            <div className="w-full space-y-4">
              <input
                type="text"
                placeholder="Name"
                aria-label="Full name"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                required
                className="w-full h-13 lg:h-14 rounded-2xl bg-[#f4f4f6] px-5 text-[15px] text-[#111827] placeholder:text-zinc-400 border border-transparent focus:border-red-400 focus:ring-4 focus:ring-red-500/10 focus:bg-white focus:outline-none transition-all"
              />
              <input
                type="email"
                placeholder="Email"
                aria-label="Work email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                required
                className="w-full h-13 lg:h-14 rounded-2xl bg-[#f4f4f6] px-5 text-[15px] text-[#111827] placeholder:text-zinc-400 border border-transparent focus:border-red-400 focus:ring-4 focus:ring-red-500/10 focus:bg-white focus:outline-none transition-all"
              />
              <input
                type="password"
                placeholder="Password"
                aria-label="Password"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                required
                className="w-full h-13 lg:h-14 rounded-2xl bg-[#f4f4f6] px-5 text-[15px] text-[#111827] placeholder:text-zinc-400 border border-transparent focus:border-red-400 focus:ring-4 focus:ring-red-500/10 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="h-13 px-14 rounded-full bg-gradient-to-b from-[#ef4444] to-[#dc2626] border border-[#dc2626] text-white text-sm font-bold uppercase tracking-[0.1em] shadow-[0_14px_32px_-6px_rgba(220,38,38,0.5)] hover:brightness-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-150 cursor-pointer disabled:opacity-60 mt-1"
            >
              {isLoading ? 'Creating...' : 'Sign Up'}
            </button>
          </form>
        </div>

        {/* Sliding Crimson Overlay Container with Sweeping Curved Inner Edge */}
        <div
          className={`absolute top-0 left-1/2 w-1/2 h-full overflow-hidden z-40 transition-all duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] shadow-[0_0_60px_-12px_rgba(153,27,27,0.45)] ${
            isSignUp
              ? '-translate-x-full rounded-r-[180px] lg:rounded-r-[240px] rounded-l-none'
              : 'translate-x-0 rounded-l-[180px] lg:rounded-l-[240px] rounded-r-none'
          }`}
        >
          <div
            className={`relative -left-full h-full w-[200%] bg-gradient-to-br from-[#ef4444] via-[#dc2626] to-[#991b1b] text-white transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] flex ${
              isSignUp ? 'translate-x-1/2' : 'translate-x-0'
            }`}
          >
            {/* Subtle Ambient Rings & Glow Inside Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div className="absolute -top-24 left-1/4 h-96 w-96 rounded-full border border-white/10" />
              <div className="absolute -bottom-32 right-1/4 h-[28rem] w-[28rem] rounded-full border border-white/10" />
              <div
                className="absolute inset-0 opacity-35"
                style={{
                  background:
                    'radial-gradient(circle at 50% 25%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 60%)',
                }}
              />
            </div>

            {/* Overlay Left: Shown when Sign Up is active */}
            <div
              className={`relative w-1/2 h-full flex flex-col items-center justify-center text-center px-14 space-y-6 transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                isSignUp ? 'translate-x-0' : '-translate-x-[20%]'
              }`}
            >
              <h2 className="font-[family-name:var(--font-display)] text-4xl lg:text-[3.1rem] font-bold tracking-[-0.03em] text-white">
                Welcome Back!
              </h2>
              <p className="text-base lg:text-[17px] text-red-50/90 leading-relaxed max-w-[360px]">
                Enter your personal details to use all of site features
              </p>
              <button
                id="signIn"
                type="button"
                onClick={() => switchMode(false)}
                className="h-13 px-14 rounded-full bg-transparent border-2 border-white/90 text-white text-sm font-bold uppercase tracking-[0.1em] hover:bg-white hover:text-[#dc2626] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                Sign In
              </button>
            </div>

            {/* Overlay Right: Shown when Sign In is active */}
            <div
              className={`relative w-1/2 h-full flex flex-col items-center justify-center text-center px-14 space-y-6 transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                isSignUp ? 'translate-x-[20%]' : 'translate-x-0'
              }`}
            >
              <h2 className="font-[family-name:var(--font-display)] text-4xl lg:text-[3.1rem] font-bold tracking-[-0.03em] text-white">
                Hello, Friend!
              </h2>
              <p className="text-base lg:text-[17px] text-red-50/90 leading-relaxed max-w-[360px]">
                Register with your personal details to use all of site features
              </p>
              <button
                id="signUp"
                type="button"
                onClick={() => switchMode(true)}
                className="h-13 px-14 rounded-full bg-transparent border-2 border-white/90 text-white text-sm font-bold uppercase tracking-[0.1em] hover:bg-white hover:text-[#dc2626] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Full-Height View (< md) */}
      <div className="md:hidden min-h-[100svh] w-full bg-white flex flex-col justify-center px-6 py-10 space-y-6">
        <div className="grid grid-cols-2 rounded-full bg-[#fef2f2] p-1 border border-red-100 max-w-sm w-full mx-auto">
          <button
            type="button"
            onClick={() => switchMode(false)}
            className={`py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              !isSignUp
                ? 'bg-[#dc2626] text-white shadow-xs'
                : 'text-zinc-600'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => switchMode(true)}
            className={`py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              isSignUp
                ? 'bg-[#dc2626] text-white shadow-xs'
                : 'text-zinc-600'
            }`}
          >
            Sign Up
          </button>
        </div>

        {!isSignUp ? (
          <form
            onSubmit={handleLoginSubmit}
            className="w-full max-w-sm mx-auto flex flex-col items-center text-center space-y-4"
          >
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#111827]">
              Sign In
            </h1>
            <SocialRow onSocialClick={handleSocialNotice} />
            <span className="text-xs text-zinc-500">
              or use your email password
            </span>
            {(loginError || infoNotice) && (
              <div className="w-full rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-[#dc2626] text-left">
                {loginError || infoNotice}
              </div>
            )}
            <input
              type="email"
              placeholder="Email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              required
              className="w-full h-11 rounded-xl bg-[#f3f3f5] px-4 text-sm text-[#111827] focus:outline-none"
            />
            <input
              type="password"
              placeholder="Password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              required
              className="w-full h-11 rounded-xl bg-[#f3f3f5] px-4 text-sm text-[#111827] focus:outline-none"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 rounded-full bg-gradient-to-b from-[#ef4444] to-[#dc2626] text-white text-xs font-bold uppercase tracking-[0.08em] active:scale-95 transition-all cursor-pointer"
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        ) : (
          <form
            onSubmit={handleRegisterSubmit}
            className="w-full max-w-sm mx-auto flex flex-col items-center text-center space-y-4"
          >
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#111827]">
              Create Account
            </h1>
            <SocialRow onSocialClick={handleSocialNotice} />
            <span className="text-xs text-zinc-500">
              or use your email for registration
            </span>
            {(regError || infoNotice) && (
              <div className="w-full rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-[#dc2626] text-left">
                {regError || infoNotice}
              </div>
            )}
            <input
              type="text"
              placeholder="Name"
              value={regName}
              onChange={(e) => setRegName(e.target.value)}
              required
              className="w-full h-11 rounded-xl bg-[#f3f3f5] px-4 text-sm text-[#111827] focus:outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              value={regEmail}
              onChange={(e) => setRegEmail(e.target.value)}
              required
              className="w-full h-11 rounded-xl bg-[#f3f3f5] px-4 text-sm text-[#111827] focus:outline-none"
            />
            <input
              type="password"
              placeholder="Password"
              value={regPassword}
              onChange={(e) => setRegPassword(e.target.value)}
              required
              className="w-full h-11 rounded-xl bg-[#f3f3f5] px-4 text-sm text-[#111827] focus:outline-none"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 rounded-full bg-gradient-to-b from-[#ef4444] to-[#dc2626] text-white text-xs font-bold uppercase tracking-[0.08em] active:scale-95 transition-all cursor-pointer"
            >
              {isLoading ? 'Creating...' : 'Sign Up'}
            </button>
          </form>
        )}
      </div>

      {/* Registration Success Reveal Overlay */}
      {registeredAccount && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reg-success-title"
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            className="w-full max-w-md rounded-[28px] border border-white/90 p-7 sm:p-8 shadow-[0_28px_70px_-18px_rgba(185,28,28,0.28),0_6px_20px_rgba(17,24,39,0.08)] text-center space-y-5 animate-fade-in-up"
            style={{
              background:
                'linear-gradient(180deg, #fee2e2 0%, #fff1f2 28%, #ffffff 62%, #ffffff 100%)',
            }}
          >
            <div className="mx-auto relative flex h-16 w-16 items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-2xl bg-red-200/70 blur-md"
              />
              <span className="relative h-14 w-14 rounded-2xl bg-white border border-red-100 shadow-md flex items-center justify-center text-[#dc2626]">
                <CheckCircle2 className="h-7 w-7" />
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#fef2f2] border border-red-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b91c1c]">
              <Sparkles className="h-3 w-3 text-[#dc2626]" />
              <span>Workspace Ready</span>
            </div>

            <div className="space-y-1.5">
              <h2
                id="reg-success-title"
                className="font-[family-name:var(--font-display)] text-2xl sm:text-[26px] font-bold tracking-tight text-[#111827]"
              >
                Registration Successful!
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Welcome to Testimonalfy,{' '}
                <span className="font-semibold text-[#111827]">
                  {registeredAccount.name}
                </span>
                . Your account has been created.
              </p>
            </div>

            <div className="rounded-xl bg-[#fff7f7] border border-red-100 px-4 py-2.5 text-xs text-zinc-600">
              Signed up as{' '}
              <span className="font-semibold text-[#991b1b]">
                {registeredAccount.email}
              </span>
            </div>

            <button
              type="button"
              onClick={handleProceedToSignIn}
              className="w-full h-12 rounded-full bg-gradient-to-b from-[#ef4444] via-[#dc2626] to-[#991b1b] text-white text-sm font-bold uppercase tracking-[0.08em] shadow-[0_14px_28px_-8px_rgba(185,28,28,0.55)] hover:brightness-105 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Continue to Sign In</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Route Outlet kept for router contract */}
      <div className="hidden">
        <Outlet />
      </div>
    </div>
  );
}
