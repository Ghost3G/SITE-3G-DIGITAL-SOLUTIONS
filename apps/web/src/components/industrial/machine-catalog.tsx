'use client';

import { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  industrialCategories,
  industrialMachines,
  industrialTechnologies,
  localize,
  type IndustrialCategory,
  type IndustrialMachine,
  type IndustrialTechnology,
} from '@/lib/industrial';

type Prefill = {
  category: IndustrialCategory;
  brand: string;
  model: string;
};

function requestIntervention(machine: IndustrialMachine) {
  window.dispatchEvent(
    new CustomEvent<Prefill>('industrial:prefill', {
      detail: {
        category: machine.category,
        brand: machine.brand,
        model: machine.model,
      },
    }),
  );
  document.getElementById('demande')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function MachineCatalog() {
  const t = useTranslations('industrial');
  const locale = useLocale();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | IndustrialCategory>('all');
  const [technology, setTechnology] = useState<'all' | IndustrialTechnology>('all');
  const [openId, setOpenId] = useState<string | null>(null);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return industrialMachines.filter((machine) => {
      const matchesQuery =
        !needle ||
        machine.brand.toLowerCase().includes(needle) ||
        machine.model.toLowerCase().includes(needle);
      const matchesCategory = category === 'all' || machine.category === category;
      const matchesTech = technology === 'all' || machine.technology === technology;
      return matchesQuery && matchesCategory && matchesTech;
    });
  }, [query, category, technology]);

  return (
    <div>
      <div className="grid gap-3 md:grid-cols-3">
        <label className="block text-sm text-silver">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-blue">{t('catalogSearch')}</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('catalogSearchPlaceholder')}
            className="w-full rounded-md border border-white/10 bg-graphite px-3 py-3 text-sm text-white outline-none transition focus:border-blue"
          />
        </label>
        <label className="block text-sm text-silver">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-blue">{t('catalogCategory')}</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as 'all' | IndustrialCategory)}
            className="w-full rounded-md border border-white/10 bg-graphite px-3 py-3 text-sm text-white outline-none transition focus:border-blue"
          >
            <option value="all">{t('catalogAll')}</option>
            {industrialCategories.map((id) => (
              <option key={id} value={id}>
                {t(`categories.${id}.title`)}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm text-silver">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-blue">{t('catalogTechnology')}</span>
          <select
            value={technology}
            onChange={(event) => setTechnology(event.target.value as 'all' | IndustrialTechnology)}
            className="w-full rounded-md border border-white/10 bg-graphite px-3 py-3 text-sm text-white outline-none transition focus:border-blue"
          >
            <option value="all">{t('catalogAll')}</option>
            {industrialTechnologies.map((id) => (
              <option key={id} value={id}>
                {t(`technologies.${id}`)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-5 text-sm text-muted">
        {t('catalogCount', { count: results.length })}
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {results.map((machine) => {
          const open = openId === machine.id;
          return (
            <article key={machine.id} className="rounded-[12px] border border-white/10 bg-graphite p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-hi">{machine.brand}</p>
              <h3 className="mt-2 font-display text-lg font-bold text-white">{machine.model}</h3>
              <p className="mt-2 text-sm text-silver">{localize(locale, machine.summary)}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.12em] text-muted">
                {t(`categories.${machine.category}.title`)} · {t(`technologies.${machine.technology}`)}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : machine.id)}
                  className="rounded-md border border-white/15 px-3 py-2 text-sm font-bold text-white transition hover:bg-white/5"
                >
                  {open ? t('hideSheet') : t('viewSheet')}
                </button>
                <button
                  type="button"
                  onClick={() => requestIntervention(machine)}
                  className="rounded-md bg-blue px-3 py-2 text-sm font-bold text-white transition hover:bg-blue-hi"
                >
                  {t('requestIntervention')}
                </button>
              </div>
              {open ? (
                <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-sm text-silver">
                  {machine.specs.map((spec) => (
                    <li key={spec.en}>• {localize(locale, spec)}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          );
        })}
      </div>

      {results.length === 0 ? (
        <p className="mt-6 rounded-[12px] border border-white/10 bg-graphite p-5 text-sm text-silver">
          {t('catalogEmpty')}
        </p>
      ) : null}
    </div>
  );
}
