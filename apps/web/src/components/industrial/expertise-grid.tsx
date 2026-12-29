'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Reveal } from '@/components/reveal';
import {
  expertiseCategories,
  localize,
  type IndustrialCategory,
} from '@/lib/industrial';
import clsx from 'clsx';

export function ExpertiseGrid() {
  const t = useTranslations('industrial');
  const locale = useLocale();
  const [openId, setOpenId] = useState<IndustrialCategory | null>('embroidery');

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-2">
      {expertiseCategories.map((category, index) => {
        const open = openId === category.id;
        return (
          <Reveal key={category.id} delay={index * 50} variant="scale">
            <article
              className={clsx(
                'overflow-hidden rounded-[12px] border bg-graphite-2 transition duration-300',
                open ? 'border-blue/45 shadow-[0_24px_60px_rgba(37,99,235,0.16)]' : 'border-white/10 hover:border-blue/30',
              )}
            >
              <div className="media-zoom relative aspect-[16/9] overflow-hidden bg-white">
                <Image
                  src={category.image}
                  alt={localize(locale, category.imageAlt)}
                  fill
                  className="media-zoom-img object-cover"
                  sizes="(min-width:1024px) 50vw, 100vw"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-hi">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {t(`categories.${category.id}.title`)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-silver">
                  {t(`categories.${category.id}.lead`)}
                </p>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : category.id)}
                  className="mt-5 inline-flex rounded-md border border-white/15 px-4 py-2.5 text-sm font-bold text-white transition hover:border-blue/50 hover:bg-white/5"
                >
                  {open ? t('hideDetails') : t('viewDetails')}
                </button>

                {open ? (
                  <div className="mt-6 space-y-5 border-t border-white/10 pt-5">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue">{t('brands')}</p>
                      <p className="mt-2 text-sm text-silver">{category.brands.join(' · ')}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue">{t('types')}</p>
                      <ul className="mt-2 grid gap-1.5 text-sm text-silver sm:grid-cols-2">
                        {category.types.map((item) => (
                          <li key={item.en}>• {localize(locale, item)}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue">{t('interventions')}</p>
                      <ul className="mt-2 grid gap-1.5 text-sm text-silver sm:grid-cols-2">
                        {category.interventions.map((item) => (
                          <li key={item.en}>• {localize(locale, item)}</li>
                        ))}
                      </ul>
                    </div>
                    <a
                      href="#demande"
                      className="inline-flex rounded-md bg-blue px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-hi"
                    >
                      {t('requestSupport')}
                    </a>
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
