'use client';

import { FormEvent, useState } from 'react';
import { company } from '@/lib/company';

export type ContactFormLabels = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  servicePlaceholder: string;
  serviceOther: string;
  timeline: string;
  timelinePlaceholder: string;
  timelineAsap: string;
  timeline2weeks: string;
  timeline1month: string;
  timelineFlexible: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  submitting: string;
  successTitle: string;
  success: string;
  successWhatsapp: string;
  successAgain: string;
  error: string;
  responseTime: string;
};

export type ContactServiceOption = {
  value: string;
  label: string;
};

type Props = {
  labels: ContactFormLabels;
  services: ContactServiceOption[];
};

export function ContactForm({ labels, services }: Props) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const wa = company.digitalWhatsapp.replace(/\D/g, '');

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

  if (status === 'success') {
    return (
      <div className="rounded-[12px] border border-blue/30 bg-blue/10 p-6 sm:p-8">
        <p className="font-display text-xl font-bold text-white">{labels.successTitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-silver">{labels.success}</p>
        <p className="mt-2 text-sm font-semibold text-blue-hi">{labels.responseTime}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${wa}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-md bg-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-hi"
          >
            {labels.successWhatsapp}
          </a>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="inline-flex rounded-md border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/5"
          >
            {labels.successAgain}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label={labels.name} required />
        <Field name="email" label={labels.email} type="email" required />
        <Field name="phone" label={labels.phone} />
        <Field name="company" label={labels.company} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-silver">
            {labels.service}
          </span>
          <select
            name="service"
            defaultValue=""
            className="w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-blue"
          >
            <option value="" className="bg-graphite text-white">
              {labels.servicePlaceholder}
            </option>
            {services.map((item) => (
              <option key={item.value} value={item.value} className="bg-graphite text-white">
                {item.label}
              </option>
            ))}
            <option value="autre" className="bg-graphite text-white">
              {labels.serviceOther}
            </option>
          </select>
        </label>
        <label className="block space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-silver">
            {labels.timeline}
          </span>
          <select
            name="timeline"
            defaultValue=""
            className="w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-blue"
          >
            <option value="" className="bg-graphite text-white">
              {labels.timelinePlaceholder}
            </option>
            <option value="asap" className="bg-graphite text-white">
              {labels.timelineAsap}
            </option>
            <option value="2weeks" className="bg-graphite text-white">
              {labels.timeline2weeks}
            </option>
            <option value="1month" className="bg-graphite text-white">
              {labels.timeline1month}
            </option>
            <option value="flexible" className="bg-graphite text-white">
              {labels.timelineFlexible}
            </option>
          </select>
        </label>
      </div>
      <label className="block space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-silver">
          {labels.message}
        </span>
        <textarea
          name="message"
          required
          rows={6}
          placeholder={labels.messagePlaceholder}
          className="w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-muted focus:border-blue"
        />
      </label>
      <p className="text-xs text-silver">{labels.responseTime}</p>
      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-glow inline-flex min-w-[10rem] items-center justify-center rounded-md bg-blue px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-hi disabled:cursor-wait disabled:opacity-60"
      >
        {status === 'loading' ? labels.submitting : labels.submit}
      </button>
      {status === 'error' ? <p className="text-sm text-red-300">{labels.error}</p> : null}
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
