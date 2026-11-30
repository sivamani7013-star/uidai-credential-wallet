import React, { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

type LoginPageProps = {
  onLogin: (
    email: string,
    password: string
  ) => Promise<{ email?: string; password?: string }>;
  isLoading: boolean;
};

export default function LoginPage({ onLogin, isLoading }: LoginPageProps) {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors = { email: '', password: '' };

    if (!email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!password.trim()) {
      newErrors.password = 'Please enter your password.';
    }

    if (newErrors.email || newErrors.password) {
      setErrors(newErrors);
      return;
    }

    setErrors({ email: '', password: '' });

    const result = await onLogin(email.trim(), password);

    if (result.email || result.password) {
      setErrors({
        email: result.email || '',
        password: result.password || '',
      });
      return;
    }

    setEmail('');
    setPassword('');
    navigate('/dashboard');
  };

  return (
    <main className="flex min-h-[calc(100vh-140px)] items-center justify-center px-5 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl md:grid-cols-2">

        <section className="flex flex-col justify-center bg-[#123b68] p-8 text-white sm:p-12">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-2xl font-bold">
            ID
          </div>

          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
            Welcome to your wallet
          </p>

          <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            Your identity,
            <br />
            in one secure place.
          </h1>

          <p className="mt-5 max-w-md text-sm leading-7 text-blue-100">
            Access and manage your digital identity credentials through
            one simple and secure wallet.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                🔐
              </div>
              <div>
                <h2 className="text-sm font-semibold">Secure access</h2>
                <p className="mt-1 text-xs leading-5 text-blue-200">
                  Access your simulated credentials securely.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                📄
              </div>
              <div>
                <h2 className="text-sm font-semibold">Digital credentials</h2>
                <p className="mt-1 text-xs leading-5 text-blue-200">
                  View and manage your credentials in one place.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                👁️
              </div>
              <div>
                <h2 className="text-sm font-semibold">Privacy protection</h2>
                <p className="mt-1 text-xs leading-5 text-blue-200">
                  Reveal sensitive information only when needed.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-12 text-xs text-blue-200">
            UIDAI Sandbox · Demonstration environment
          </p>
        </section>

        <section className="flex flex-col justify-center p-8 sm:p-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
              Account login
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Sign in
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Please enter your email and password to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">

         
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                Email address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setErrors((prev) => ({ ...prev, email: '' }));
                }}
                placeholder="Enter your email"
                autoComplete="username"
                disabled={isLoading}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 disabled:bg-slate-100 ${
                  errors.email
                    ? 'border-red-500 bg-red-50 focus:ring-red-100'
                    : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                }`}
              />

              {errors.email && (
                <p id="email-error" role="alert" className="mt-2 text-xs font-medium text-red-600">
                  {errors.email}
                </p>
              )}
            </div>

            
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setErrors((prev) => ({ ...prev, password: '' }));
                }}
                placeholder="Enter your password"
                autoComplete="current-password"
                disabled={isLoading}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'password-error' : undefined}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 disabled:bg-slate-100 ${
                  errors.password
                    ? 'border-red-500 bg-red-50 focus:ring-red-100'
                    : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                }`}
              />

              {errors.password && (
                <p id="password-error" role="alert" className="mt-2 text-xs font-medium text-red-600">
                  {errors.password}
                </p>
              )}
            </div>

            
            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-sm font-semibold text-blue-700 hover:text-blue-900 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

           
            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#123b68] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Signing you in...
                </>
              ) : (
                'Login to your account'
              )}
            </button>

            {isLoading && (
              <p role="status" aria-live="polite" className="text-center text-sm text-blue-700">
                Please wait. We are checking your credentials.
              </p>
            )}
          </form>

          
        </section>
      </div>
    </main>
  );
}










// Forgot Password Page
export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setMessage(
      'Password recovery is a demo feature. No reset email has been sent.'
    );
  };

  return (
    <main className="flex min-h-[calc(100vh-140px)] items-center justify-center px-5 py-12">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl sm:p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl">
          🔒
        </div>

        <h1 className="mt-6 text-2xl font-bold text-slate-900">
          Forgot password?
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          Enter your registered email address to continue with password recovery.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
          <div>
            <label htmlFor="reset-email" className="mb-2 block text-sm font-medium text-slate-700">
              Email address
            </label>

            <input
              id="reset-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError('');
                setMessage('');
              }}
              placeholder="Enter your registered email"
              className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:ring-2 ${
                error ? 'border-red-500 bg-red-50 focus:ring-red-100' : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
              }`}
            />

            {error && (
              <p role="alert" className="mt-2 text-xs text-red-600">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#123b68] px-5 py-3.5 text-sm font-semibold text-white hover:bg-blue-900"
          >
            Continue
          </button>

          {message && (
            <p role="status" className="rounded-lg bg-blue-50 p-3 text-sm text-blue-800">
              {message}
            </p>
          )}
        </form>

        <Link
          to="/"
          className="mt-6 block text-center text-sm font-semibold text-blue-700 hover:underline"
        >
          ← Back to Login
        </Link>
      </section>
    </main>
  );
}