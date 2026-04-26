import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/config/constants';
import Button from '@/components/ui/Button';

export default function SignUp() {
  const { register, isLoading, error } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = await register(form);
    if (user) navigate(ROUTES.CHAT, { replace: true });
  };

  const field = (name, type, placeholder) => (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      value={form[name]}
      onChange={handleChange}
      required
      className="w-full rounded-2xl bg-[#f7f9fb] px-4 py-2.5 text-sm text-[#191c1e] placeholder:text-[#9ea5b0] focus:outline-none focus:ring-2 focus:ring-[#4648d4]/20 transition-shadow"
    />
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f9fb] p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4648d4] to-[#6063ee] shadow-lg shadow-[#4648d4]/25">
            <Sparkles size={22} className="text-white" />
          </div>
          <div className="text-center">
            <h1 className="font-bold text-[#191c1e] text-xl tracking-tight">Create account</h1>
            <p className="mt-1 text-sm text-[#9ea5b0]">Get started with Cognitive Canvas</p>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-[0_4px_32px_rgba(25,28,30,0.06)]">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {error && (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-600">{error}</p>
            )}
            {field('name',     'text',     'Full name')}
            {field('email',    'email',    'Email address')}
            {field('password', 'password', 'Password')}
            <Button type="submit" variant="primary" disabled={isLoading} className="w-full mt-1">
              {isLoading ? 'Creating account…' : 'Create Account'}
            </Button>
          </form>
        </div>

        <p className="mt-5 text-center text-xs text-[#9ea5b0]">
          Already have an account?{' '}
          <Link to={ROUTES.SIGN_IN} className="font-medium text-[#4648d4] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
