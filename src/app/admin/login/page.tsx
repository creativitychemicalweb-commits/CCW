'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getBlogClient } from '@/lib/blog';
import { Eye, EyeOff, FlaskConical, Loader2 } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const supabase = getBlogClient();
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    router.push('/admin/dashboard');
    router.refresh();
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: 'linear-gradient(160deg, #f0fdf4 0%, #ccfbf1 40%, #e0f2fe 100%)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(32,178,170,0.07) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative w-full max-w-md">
        <div
          className="bg-white rounded-2xl shadow-xl border overflow-hidden"
          style={{ borderColor: 'rgba(32,178,170,0.15)' }}
        >
          <div
            className="px-8 pt-8 pb-6 text-center"
            style={{ background: 'linear-gradient(135deg, #134e4a 0%, #0d9488 100%)' }}
          >
            <div
              className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4"
              style={{ background: 'rgba(255,255,255,0.15)' }}
            >
              <FlaskConical className="h-7 w-7 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">Admin Panel</h1>
            <p className="text-teal-200 text-sm mt-1">Creativity Chemical Solution</p>
          </div>

          <form onSubmit={handleLogin} className="px-8 py-7 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="admin@example.com"
                className="w-full px-4 py-2.5 rounded-xl border text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
                style={{ borderColor: 'rgba(32,178,170,0.3)' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = '#20B2AA')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(32,178,170,0.3)')}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 pr-11 rounded-xl border text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
                  style={{ borderColor: 'rgba(32,178,170,0.3)' }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = '#20B2AA')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(32,178,170,0.3)')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div
                className="text-sm px-4 py-3 rounded-xl border"
                style={{
                  background: 'rgba(239,68,68,0.05)',
                  borderColor: 'rgba(239,68,68,0.2)',
                  color: '#dc2626',
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, #0d9488 0%, #20B2AA 100%)' }}
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
