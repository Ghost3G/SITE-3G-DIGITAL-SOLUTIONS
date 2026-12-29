'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { HeroAccent, HeroParallax } from '@/components/hero-motion';
import { MagneticButton } from '@/components/magnetic-button';

const SLIDE_KEYS = ['design', 'dev', 'brand', 'it', 'auto'] as const;
type SlideKey = (typeof SLIDE_KEYS)[number];

const SLIDE_IMAGES: Record<SlideKey, string> = {
  design: '/brand/hero-slide-design.jpg',
  dev: '/brand/hero-slide-dev.jpg',
  brand: '/brand/hero-slide-brand.jpg',
  it: '/brand/hero-slide-it.jpg',
  auto: '/brand/garage/atelier.jpg',
};

const INTERVAL_MS = 11000;

const ease = [0.22, 1, 0.36, 1] as const;

const textContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.18, delayChildren: 0.12 },
  },
  exit: {
    transition: { staggerChildren: 0.08, staggerDirection: -1 },
  },
};

const textItem = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export function HeroSlider() {
  const t = useTranslations('hero');
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [tick, setTick] = useState(0);
  const key = SLIDE_KEYS[index];

  const next = useCallback(() => {
    setIndex((current) => (current + 1) % SLIDE_KEYS.length);
    setTick((n) => n + 1);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(next, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [reduce, next, tick]);

  const textTransition = reduce
    ? { duration: 0 }
    : { duration: 1.75, ease };
  const imageTransition = reduce
    ? { duration: 0 }
    : { duration: 3.2, ease };

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-graphite">
      <HeroParallax>
        <AnimatePresence initial={false}>
          <motion.div
            key={`bg-${key}`}
            className="absolute inset-0"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={imageTransition}
          >
            <motion.div
              className="absolute inset-0"
              initial={reduce ? false : { scale: 1.08 }}
              animate={reduce ? { scale: 1 } : { scale: [1.08, 1.16] }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: INTERVAL_MS / 1000, ease: 'linear' }
              }
            >
              <Image
                src={SLIDE_IMAGES[key]}
                alt=""
                fill
                priority={index === 0}
                className="object-cover object-[center_30%]"
                sizes="100vw"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/90 to-graphite/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-graphite/45" />
        <div className="grid-overlay absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-blue/20 blur-[100px]" />
        <div className="pointer-events-none absolute -right-16 bottom-1/4 h-64 w-64 rounded-full bg-orange/15 blur-[90px]" />
      </HeroParallax>
      <HeroAccent />

      <div className="container-site relative grid min-h-[100svh] items-center gap-10 pb-28 pt-32 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative min-h-[20rem] sm:min-h-[22rem]">
          <motion.p
            className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-silver"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange" />
            {t('eyebrow')}
          </motion.p>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={key}
              variants={reduce ? undefined : textContainer}
              initial={reduce ? false : 'hidden'}
              animate="show"
              exit="exit"
            >
              <motion.p
                variants={reduce ? undefined : textItem}
                transition={textTransition}
                className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-orange-soft"
              >
                {t(`slides.${key}.tag`)}
              </motion.p>
              <motion.h1
                variants={reduce ? undefined : textItem}
                transition={textTransition}
                className="max-w-4xl font-display text-4xl font-black leading-[0.98] tracking-[-0.04em] text-white sm:text-5xl lg:text-[4.05rem]"
              >
                {t.rich(`slides.${key}.title`, {
                  see: (chunks) => <span className="text-shimmer text-blue-hi">{chunks}</span>,
                  measure: (chunks) => <span className="text-orange-soft">{chunks}</span>,
                  ship: (chunks) => (
                    <span className="underline decoration-orange decoration-[0.08em] underline-offset-[0.12em]">
                      {chunks}
                    </span>
                  ),
                })}
              </motion.h1>
              <motion.p
                variants={reduce ? undefined : textItem}
                transition={textTransition}
                className="mt-6 max-w-xl text-base leading-relaxed text-silver sm:text-lg"
              >
                {t(`slides.${key}.lead`)}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
          >
            <MagneticButton
              href="/contact"
              className="btn-glow inline-flex items-center gap-2 rounded-md bg-blue px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_40px_rgba(37,99,235,0.4)] transition hover:bg-orange"
            >
              {t('ctaPrimary')}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </MagneticButton>
            <MagneticButton
              href="/services"
              className="inline-flex items-center rounded-md border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/10"
            >
              {t('ctaSecondary')}
            </MagneticButton>
          </motion.div>

          <div className="relative mt-8 aspect-[16/11] overflow-hidden rounded-[14px] border border-white/10 lg:hidden">
            <AnimatePresence initial={false}>
              <motion.div
                key={`mobile-${key}`}
                className="absolute inset-0"
                initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={imageTransition}
              >
                <Image
                  src={SLIDE_IMAGES[key]}
                  alt={t(`slides.${key}.tag`)}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  priority={index === 0}
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-graphite/80 via-transparent to-transparent" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={`mobile-cap-${key}`}
                className="absolute bottom-4 left-4 text-xs font-semibold uppercase tracking-[0.14em] text-orange-soft"
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={textTransition}
              >
                {t(`slides.${key}.panel`)}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <motion.div
            className="hero-photo relative aspect-[4/5] overflow-hidden rounded-[14px] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
            initial={reduce ? false : { opacity: 0, x: 28, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.15, ease }}
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={`panel-${key}`}
                className="absolute inset-0"
                initial={reduce ? false : { opacity: 0, scale: 1.08 }}
                animate={reduce ? { opacity: 1, scale: 1 } : { opacity: 1, scale: [1.08, 1.14] }}
                exit={{ opacity: 0 }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { opacity: imageTransition, scale: { duration: INTERVAL_MS / 1000, ease: 'linear' } }
                }
              >
                <Image
                  src={SLIDE_IMAGES[key]}
                  alt={t(`slides.${key}.tag`)}
                  fill
                  className="object-cover"
                  sizes="(min-width:1024px) 40vw, 0px"
                  priority={index === 0}
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/25 to-transparent" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`caption-${key}`}
                className="absolute inset-x-0 bottom-0 p-6"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={textTransition}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-soft">
                  {t(`slides.${key}.panel`)}
                </p>
                <p className="mt-2 text-sm text-silver">{t(`slides.${key}.caption`)}</p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {!reduce ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/5">
          <motion.div
            key={`progress-${tick}-${key}`}
            className="h-full origin-left bg-orange"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: INTERVAL_MS / 1000, ease: 'linear' }}
          />
        </div>
      ) : null}

      <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex h-9 w-6 items-start justify-center rounded-full border border-white/25 p-1">
          <div className="h-2 w-1 animate-bounce rounded-full bg-orange" />
        </div>
      </div>
    </section>
  );
}
