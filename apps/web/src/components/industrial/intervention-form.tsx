'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { company } from '@/lib/company';
import {
  DOC_MIME,
  industrialCategories,
  MAX_DOC_BYTES,
  MAX_DOCS,
  MAX_PHOTO_BYTES,
  MAX_PHOTOS,
  machineStatuses,
  PHOTO_MIME,
  urgencyLevels,
  type IndustrialCategory,
} from '@/lib/industrial';

type Prefill = {
  category?: IndustrialCategory;
  brand?: string;
  model?: string;
};

type FieldErrors = Record<string, string>;

const inputClass =
  'mt-2 w-full rounded-md border border-white/10 bg-graphite px-3 py-3 text-sm text-white outline-none transition focus:border-blue';

function digits(value: string) {
  return value.replace(/\D/g, '');
}

export function InterventionForm() {
  const t = useTranslations('industrial.form');
  const tRoot = useTranslations('industrial');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState('');
  const [prefill, setPrefill] = useState<Prefill>({});
  const wa = company.digitalWhatsapp.replace(/\D/g, '');

  useEffect(() => {
    function onPrefill(event: Event) {
      const detail = (event as CustomEvent<Prefill>).detail;
      setPrefill(detail || {});
      setStatus('idle');
    }
    window.addEventListener('industrial:prefill', onPrefill);
    return () => window.removeEventListener('industrial:prefill', onPrefill);
  }, []);

  const defaults = useMemo(
    () => ({
      category: prefill.category || '',
      brand: prefill.brand || '',
      model: prefill.model || '',
    }),
    [prefill],
  );

  function validate(form: HTMLFormElement) {
    const data = new FormData(form);
    const next: FieldErrors = {};
    const required = [
      'companyName',
      'contactPerson',
      'phone',
      'email',
      'country',
      'city',
      'category',
      'brand',
      'model',
      'machineStatus',
      'problem',
      'urgency',
    ];

    for (const field of required) {
      if (!String(data.get(field) || '').trim()) next[field] = t('required');
    }

    const email = String(data.get('email') || '').trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = t('invalidEmail');

    const phone = String(data.get('phone') || '');
    if (phone && digits(phone).length < 8) next.phone = t('invalidPhone');

    const whatsapp = String(data.get('whatsapp') || '');
    if (whatsapp && digits(whatsapp).length < 8) next.whatsapp = t('invalidPhone');

    const problem = String(data.get('problem') || '').trim();
    if (problem && problem.length < 12) next.problem = t('problemShort');

    const year = String(data.get('year') || '').trim();
    if (year && (!/^\d{4}$/.test(year) || Number(year) < 1970 || Number(year) > new Date().getFullYear() + 1)) {
      next.year = t('invalidYear');
    }

    const photos = data.getAll('photos').filter((item): item is File => item instanceof File && item.size > 0);
    if (photos.length > MAX_PHOTOS) next.photos = t('tooManyPhotos');
    for (const file of photos) {
      if (!PHOTO_MIME.includes(file.type as (typeof PHOTO_MIME)[number])) next.photos = t('invalidPhoto');
      if (file.size > MAX_PHOTO_BYTES) next.photos = t('photoTooLarge');
    }

    const docs = data.getAll('documents').filter((item): item is File => item instanceof File && item.size > 0);
    if (docs.length > MAX_DOCS) next.documents = t('tooManyDocs');
    for (const file of docs) {
      if (!DOC_MIME.includes(file.type as (typeof DOC_MIME)[number])) next.documents = t('invalidDoc');
      if (file.size > MAX_DOC_BYTES) next.documents = t('docTooLarge');
    }

    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setServerError('');
    if (Object.keys(nextErrors).length) return;

    setStatus('loading');
    try {
      const res = await fetch('/api/industrial-request', {
        method: 'POST',
        body: new FormData(form),
      });
      const payload = (await res.json().catch(() => null)) as { ok?: boolean; error?: string; reference?: string } | null;
      if (!res.ok || !payload?.ok) {
        setStatus('error');
        setServerError(payload?.error === 'rate_limited' ? t('rateLimited') : t('error'));
        return;
      }
      setStatus('success');
      form.reset();
      setPrefill({});
    } catch {
      setStatus('error');
      setServerError(t('error'));
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-[12px] border border-blue/30 bg-blue/10 p-6 sm:p-8">
        <p className="font-display text-xl font-bold text-white">{t('successTitle')}</p>
        <p className="mt-3 text-sm leading-relaxed text-silver">{t('success')}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${wa}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-md bg-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-hi"
          >
            {t('successWhatsapp')}
          </a>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="inline-flex rounded-md border border-white/15 px-5 py-3 text-sm font-bold text-white"
          >
            {t('successAgain')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t('companyName')} error={errors.companyName}>
          <input name="companyName" className={inputClass} />
        </Field>
        <Field label={t('contactPerson')} error={errors.contactPerson}>
          <input name="contactPerson" className={inputClass} />
        </Field>
        <Field label={t('phone')} error={errors.phone}>
          <input name="phone" type="tel" className={inputClass} />
        </Field>
        <Field label={t('whatsapp')} error={errors.whatsapp}>
          <input name="whatsapp" type="tel" className={inputClass} />
        </Field>
        <Field label={t('email')} error={errors.email}>
          <input name="email" type="email" className={inputClass} />
        </Field>
        <Field label={t('country')} error={errors.country}>
          <input name="country" defaultValue={t('countryDefault')} className={inputClass} />
        </Field>
        <Field label={t('city')} error={errors.city}>
          <input name="city" defaultValue="Kinshasa" className={inputClass} />
        </Field>
        <Field label={t('category')} error={errors.category}>
          <select name="category" defaultValue={defaults.category} key={`cat-${defaults.category}`} className={inputClass}>
            <option value="">{t('select')}</option>
            {industrialCategories.map((id) => (
              <option key={id} value={id}>
                {tRoot(`categories.${id}.title`)}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t('brand')} error={errors.brand}>
          <input name="brand" defaultValue={defaults.brand} key={`brand-${defaults.brand}`} className={inputClass} />
        </Field>
        <Field label={t('model')} error={errors.model}>
          <input name="model" defaultValue={defaults.model} key={`model-${defaults.model}`} className={inputClass} />
        </Field>
        <Field label={t('serial')} error={errors.serial}>
          <input name="serial" className={inputClass} />
        </Field>
        <Field label={t('year')} error={errors.year}>
          <input name="year" inputMode="numeric" className={inputClass} />
        </Field>
        <Field label={t('machineStatus')} error={errors.machineStatus}>
          <select name="machineStatus" className={inputClass} defaultValue="">
            <option value="">{t('select')}</option>
            {machineStatuses.map((id) => (
              <option key={id} value={id}>
                {t(`status.${id}`)}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t('urgency')} error={errors.urgency}>
          <select name="urgency" className={inputClass} defaultValue="">
            <option value="">{t('select')}</option>
            {urgencyLevels.map((id) => (
              <option key={id} value={id}>
                {t(`urgencyLevels.${id}`)}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label={t('problem')} error={errors.problem}>
        <textarea name="problem" rows={5} className={inputClass} />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t('photos')} error={errors.photos} hint={t('photosHint')}>
          <input name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple className={inputClass} />
        </Field>
        <Field label={t('documents')} error={errors.documents} hint={t('documentsHint')}>
          <input
            name="documents"
            type="file"
            accept="application/pdf,video/mp4,video/quicktime,video/webm"
            multiple
            className={inputClass}
          />
        </Field>
      </div>

      {status === 'error' ? <p className="text-sm text-orange">{serverError || t('error')}</p> : null}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex rounded-md bg-blue px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-hi disabled:opacity-60"
      >
        {status === 'loading' ? t('submitting') : t('submit')}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm text-silver">
      <span className="font-medium text-white">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
      {error ? <span className="mt-1 block text-xs text-orange">{error}</span> : null}
    </label>
  );
}
