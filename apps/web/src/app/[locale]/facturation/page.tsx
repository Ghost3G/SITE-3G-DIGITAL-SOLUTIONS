'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';
import { getApiBase, setToken } from '@/lib/billing/api';

export default function BillingLoginPage() {
  const t = useTranslations('billing');
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') || '');
    const password = String(form.get('password') || '');

    try {
      const res = await fetch(`${getApiBase()}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) throw new Error('auth');

      const payload = await res.json();
      const token = payload?.data?.token ?? payload?.token;
      if (!token) throw new Error('auth');

      setToken(token);
      router.push('/facturation/dashboard');
    } catch {
      setError('Identifiants invalides ou API indisponible.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-16">
      <div className="mb-8 flex items-center justify-between">
        <Image
          src="/brand/logo-3g-on-dark.png"
          alt="3G DIGITAL SOLUTIONS"
          width={140}
          height={86}
          className="h-12 w-auto"
          priority
        />
        <Link href="/" className="text-sm text-silver hover:text-white">
          {t('back')}
        </Link>
      </div>

      <p className="section-label">{t('subtitle')}</p>
      <h1 className="mt-4 font-display text-3xl font-bold text-white">{t('title')}</h1>

      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <label className="block space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-silver">{t('email')}</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="username"
            className="w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-blue"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-silver">
            {t('password')}
          </span>
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-blue"
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-blue px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-hi disabled:opacity-60"
        >
          {t('submit')}
        </button>
        {error ? <p className="text-sm text-red-300">{error}</p> : null}
      </form>
    </div>
  );
}
