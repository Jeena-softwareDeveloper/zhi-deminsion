'use client';

import React, { Suspense, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Package,
  ShieldCheck,
  User,
  AlertCircle,
} from 'lucide-react';
import { ZhiLogo } from '@/components/ZhiLogo';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const nextPath = (() => {
    const next = searchParams.get('next');
    return next && next.startsWith('/admin') && !next.startsWith('/admin/login') ? next : '/admin';
  })();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Login failed. Please try again.');
        setLoading(false);
        return;
      }
      router.replace(nextPath);
      router.refresh();
    } catch {
      setError('Unable to reach the server. Please try again.');
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium animate-fadeIn"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-sm font-semibold text-slate-800">
          Username
        </label>
        <div className="relative">
          <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="email"
            type="text"
            inputMode="email"
            autoComplete="username"
            autoFocus
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your admin username"
            className="w-full pl-10 pr-3.5 py-3 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder-slate-400 shadow-2xs transition focus:outline-none focus:border-[#0052CC] focus:ring-4 focus:ring-[#0052CC]/10"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="password" className="block text-sm font-semibold text-slate-800">
          Password
        </label>
        <div className="relative">
          <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full pl-10 pr-11 py-3 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder-slate-400 shadow-2xs transition focus:outline-none focus:border-[#0052CC] focus:ring-4 focus:ring-[#0052CC]/10"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || !email || !password}
        className="group w-full flex items-center justify-center gap-2 py-3 bg-[#0052CC] hover:bg-[#0044B8] disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-bold rounded-lg shadow-md shadow-blue-700/20 transition-colors cursor-pointer"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Signing in...</span>
          </>
        ) : (
          <>
            <span>Sign in to Dashboard</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen w-full grid lg:grid-cols-2 bg-white">
      {/* Brand panel */}
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#061838] p-10 xl:p-14 text-white">
        <Image
          src="/images/factory-welding-bay.jpg"
          alt=""
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#061838]/95 via-[#0B2B68]/85 to-[#0052CC]/70" />
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#0052CC]/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-sky-400/20 blur-3xl" />

        <div className="relative z-10">
          <ZhiLogo variant="dark" size="md" />
        </div>

        <div className="relative z-10 max-w-md space-y-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold tracking-wide text-sky-100 backdrop-blur">
            <ShieldCheck className="w-3.5 h-3.5" />
            Secure Admin Console
          </span>
          <h1 className="text-4xl xl:text-5xl font-extrabold leading-[1.1] tracking-tight">
            Manage your catalogue with
            <span className="block text-sky-300">confidence.</span>
          </h1>
          <p className="text-base text-blue-100/90 leading-relaxed">
            Products, categories, inventory levels and customer quotations, all in one
            place for the ZHI DIMENSION team.
          </p>

          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { Icon: Package, label: 'Products' },
              { Icon: BarChart3, label: 'Inventory' },
              { Icon: ShieldCheck, label: 'Quotations' },
            ].map(({ Icon, label }) => (
              <div
                key={label}
                className="rounded-xl bg-white/10 border border-white/10 backdrop-blur px-3 py-3.5 flex flex-col items-start gap-2"
              >
                <Icon className="w-5 h-5 text-sky-300" />
                <span className="text-xs font-semibold text-white/90">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-xs text-blue-100/70">
          © {new Date().getFullYear()} ZHI DIMENSION. Made for Perfection.
        </p>
      </div>

      {/* Form panel */}
      <div className="relative flex flex-col justify-center px-5 py-10 sm:px-10 lg:px-16 xl:px-24 bg-gradient-to-b from-[#F4F8FF] to-white lg:bg-none">
        <Link
          href="/"
          className="absolute top-5 left-5 sm:top-8 sm:left-10 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0052CC] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to website
        </Link>

        <div className="w-full max-w-md mx-auto animate-fadeIn">
          <div className="lg:hidden mb-8">
            <ZhiLogo variant="light" size="md" />
          </div>

          <div className="mb-8">
            <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] text-[#0052CC] flex items-center justify-center mb-5 ring-1 ring-blue-100">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1320] tracking-tight">
              Welcome back
            </h2>
            <p className="text-sm text-slate-500 mt-1.5">
              Sign in with your administrator credentials to continue.
            </p>
          </div>

          <div className="bg-white lg:bg-transparent rounded-2xl lg:rounded-none border border-slate-200 lg:border-0 shadow-sm lg:shadow-none p-5 sm:p-7 lg:p-0">
            <Suspense fallback={null}>
              <LoginForm />
            </Suspense>
          </div>

          <p className="mt-8 flex items-center justify-center gap-1.5 text-xs text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            Protected area. Authorised personnel only.
          </p>
        </div>
      </div>
    </div>
  );
}
