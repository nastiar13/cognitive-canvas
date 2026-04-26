import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sparkles, Mail, Lock } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES, ROLES } from '@/config/constants';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function SignIn() {
  const { login, loginWithGoogle, isLoading, error } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname ?? ROUTES.CHAT;

  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = await login(form);
    if (user) navigate(from, { replace: true });
  };

  const fillAdmin = () => setForm({ email: 'admin@example.com', password: 'admin123' });
  const fillUser  = () => setForm({ email: 'user@example.com',  password: 'user123'  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f9fb] p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4648d4] to-[#6063ee] shadow-lg shadow-[#4648d4]/25">
            <Sparkles size={22} className="text-white" />
          </div>
          <div className="text-center">
            <h1 className="font-bold text-[#191c1e] text-xl tracking-tight">Welcome back</h1>
            <p className="mt-1 text-sm text-[#9ea5b0]">Sign in to Cognitive Canvas</p>
          </div>
        </div>

        {/* Card */}
        <div className="rounded-3xl bg-white p-6 shadow-[0_4px_32px_rgba(25,28,30,0.06)]">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-600">{error}</p>
            )}

            <div className="relative">
              <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9ea5b0] pointer-events-none" />
              <input
                name="email"
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-2xl bg-[#f7f9fb] pl-9 pr-4 py-2.5 text-sm text-[#191c1e] placeholder:text-[#9ea5b0] focus:outline-none focus:ring-2 focus:ring-[#4648d4]/20 transition-shadow"
              />
            </div>

            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9ea5b0] pointer-events-none" />
              <input
                name="password"
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full rounded-2xl bg-[#f7f9fb] pl-9 pr-4 py-2.5 text-sm text-[#191c1e] placeholder:text-[#9ea5b0] focus:outline-none focus:ring-2 focus:ring-[#4648d4]/20 transition-shadow"
              />
            </div>

            <Button type="submit" variant="primary" disabled={isLoading} className="w-full mt-1">
              {isLoading ? 'Signing in…' : 'Sign In'}
            </Button>
          </form>

          {/* Divider */}
          <div className="my-4 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#f2f4f6]" />
            <span className="text-xs text-[#9ea5b0]">or</span>
            <div className="h-px flex-1 bg-[#f2f4f6]" />
          </div>

          {/* Google OAuth (mock) */}
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => loginWithGoogle('mock-google-token').then(() => navigate(from, { replace: true }))}
          >
            <img src="https://www.google.com/favicon.ico" alt="" className="h-4 w-4" />
            Continue with Google
          </Button>

          {/* Demo shortcuts */}
          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={fillAdmin}
              className="flex-1 rounded-xl bg-[#f2f4f6] py-1.5 text-xs text-[#464554] hover:bg-[#e0e3e5] transition-colors"
            >
              Fill Admin
            </button>
            <button
              type="button"
              onClick={fillUser}
              className="flex-1 rounded-xl bg-[#f2f4f6] py-1.5 text-xs text-[#464554] hover:bg-[#e0e3e5] transition-colors"
            >
              Fill User
            </button>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-[#9ea5b0]">
          No account?{' '}
          <Link to={ROUTES.SIGN_UP} className="font-medium text-[#4648d4] hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
