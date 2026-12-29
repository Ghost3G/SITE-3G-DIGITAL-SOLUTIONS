'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export function HeroParallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 0.2]);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.12]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div style={{ y, opacity, scale }} className="absolute inset-0 will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export function HeroAccent() {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      className="pointer-events-none absolute right-[6%] top-[18%] hidden h-[360px] w-[360px] text-blue-hi/35 lg:block"
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden
      initial={reduce ? false : { opacity: 0, rotate: -12 }}
      animate={{ opacity: 1, rotate: 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.circle
        cx="100"
        cy="100"
        r="88"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="4 8"
        animate={reduce ? undefined : { strokeDashoffset: [0, -120] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      />
      <circle cx="100" cy="100" r="62" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
      <motion.circle
        cx="148"
        cy="72"
        r="3"
        fill="currentColor"
        animate={reduce ? undefined : { scale: [1, 1.35, 1] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="64" cy="130" r="2.5" fill="#f97316" opacity="0.85" />
    </motion.svg>
  );
}
