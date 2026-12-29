'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/reveal';
import clsx from 'clsx';

const FAQ_IDS = ['01', '02', '03', '04', '05'] as const;

export function FaqAccordion() {
  const t = useTranslations('faq');
  const reduce = useReducedMotion();
  const [openId, setOpenId] = useState<(typeof FAQ_IDS)[number] | null>('01');

  return (
    <div className="mt-12 grid gap-3 md:grid-cols-2 md:items-start">
      {FAQ_IDS.map((id, index) => {
        const open = openId === id;
        return (
          <Reveal key={id} delay={index * 60}>
            <div
              className={clsx(
                'overflow-hidden rounded-[10px] border bg-white transition-colors',
                open ? 'border-blue/35 shadow-[0_14px_40px_rgba(15,23,42,0.06)]' : 'border-line-l',
              )}
            >
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenId(open ? null : id)}
                className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-display text-base font-bold text-navy sm:text-lg">
                  {t(`items.${id}.q`)}
                </span>
                <span
                  className={clsx(
                    'mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-sm font-bold transition',
                    open
                      ? 'border-blue/40 bg-blue/10 text-blue'
                      : 'border-navy/10 text-navy/50',
                  )}
                  aria-hidden
                >
                  {open ? '−' : '+'}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open ? (
                  <motion.div
                    key="content"
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted">
                      {t(`items.${id}.a`)}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
