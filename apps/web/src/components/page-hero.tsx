'use client';

import { motion, useReducedMotion } from 'framer-motion';

type PageHeroProps = {
  label: string;
  title: string;
  lead?: string;
};

export function PageHero({ label, title, lead }: PageHeroProps) {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-graphite pb-16 pt-36">
      <div className="grid-overlay absolute inset-0 opacity-50" />
      <div className="ambient-orb pointer-events-none absolute -right-20 top-24 h-56 w-56 rounded-full bg-blue/20 blur-[90px]" />
      <div className="ambient-orb pointer-events-none absolute left-10 bottom-0 h-40 w-40 rounded-full bg-orange/15 blur-[70px] [animation-delay:1.2s]" />
      <div className="container-site relative">
        <motion.p
          className="section-label"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {label}
        </motion.p>
        <motion.h1
          className="mt-5 max-w-4xl font-display text-4xl font-black tracking-[-0.04em] text-white sm:text-6xl"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
        {lead ? (
          <motion.p
            className="mt-5 max-w-2xl text-base leading-relaxed text-silver sm:text-lg"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {lead}
          </motion.p>
        ) : null}
      </div>
    </section>
  );
}
