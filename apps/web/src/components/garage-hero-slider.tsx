'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Reveal } from '@/components/reveal';
import { garageSlides } from '@/lib/garage';

const INTERVAL_MS = 7000;
const pillars = ['01', '02', '03'] as const;

export function GarageHeroSlider() {
  const t = useTranslations('garage');
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const slide = garageSlides[index];

  const next = useCallback(() => {
    setIndex((current) => (current + 1) % garageSlides.length);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(next, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [reduce, next]);

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-graphite">
      {garageSlides.map((item, itemIndex) => (
        <motion.div
          key={item.id}
          className="absolute inset-0"
          initial={false}
          animate={{
            opacity: itemIndex === index ? 1 : 0,
            scale: reduce || itemIndex !== index ? 1 : 1.05,
          }}
          transition={
            reduce
              ? { duration: 0 }
              : {
                  opacity: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: INTERVAL_MS / 1000, ease: 'linear' },
                }
          }
        >
          <Image
            src={item.src}
            alt={t(`slides.${item.id}`)}
            fill
            priority={itemIndex === 0}
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
      ))}

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,18,32,0.9)_0%,rgba(11,18,32,0.62)_46%,rgba(11,18,32,0.2)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,18,32,0.18)_0%,transparent_42%,rgba(11,18,32,0.42)_100%)]" />

      <div className="container-site relative flex min-h-[100svh] flex-col justify-end pb-10 pt-28 sm:pb-16 sm:pt-36">
        <Reveal>
          <p className="section-label">{t('label')}</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={slide.id}
              className="mt-4 text-sm font-semibold tracking-[0.18em] text-blue-hi"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.45 }}
            >
              {t(`slides.${slide.id}`)}
            </motion.p>
          </AnimatePresence>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-black tracking-[-0.04em] text-white sm:text-6xl">
            {t('title')}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-silver sm:text-lg">{t('lead')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex rounded-md bg-blue px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-hi"
            >
              {t('ctaPrimary')}
            </Link>
            <a
              href="#marques"
              className="inline-flex rounded-md border border-white/20 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              {t('brandsCta')}
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2 sm:mt-10 sm:grid sm:grid-cols-3 sm:gap-3">
            {pillars.map((id) => (
              <li
                key={id}
                className="rounded-[10px] border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white backdrop-blur-sm sm:px-4 sm:py-3 sm:text-sm"
              >
                {t(`pillars.${id}.title`)}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
