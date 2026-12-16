'use client';

import { FormEvent, useState } from 'react';
import { useTranslations } from 'next-intl';

export function ContactForm() {
  const t = useTranslations('contact.form');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {/* Honeypot anti-spam */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label={t('name')} required />
        <Field name="email" label={t('email')} type="email" required />
        <Field name="phone" label={t('phone')} />
        <Field name="company" label={t('company')} />
      </div>
      <label className="block space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-silver">{t('message')}</span>
        <textarea
          name="message"
          required
          rows={6}
          className="w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-muted focus:border-blue"
        />
      </label>
      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-glow inline-flex rounded-md bg-blue px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-hi disabled:opacity-60"
      >
        {t('submit')}
      </button>
      {status === 'success' ? <p className="text-sm text-blue-hi">{t('success')}</p> : null}
      {status === 'error' ? <p className="text-sm text-red-300">{t('error')}</p> : null}
    </form>
  );
}

function Field({
  name,
  label,
  type = 'text',
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-xs font-semibold uppercase tracking-wider text-silver">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-muted focus:border-blue"
      />
    </label>
  );
}
