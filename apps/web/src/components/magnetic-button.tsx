'use client';

import { useRef, type ReactNode, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import clsx from 'clsx';

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
};

export function MagneticButton({ href, children, className, external }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 16, mass: 0.22 });
  const springY = useSpring(y, { stiffness: 260, damping: 16, mass: 0.22 });

  function onMove(event: MouseEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * 0.32);
    y.set((event.clientY - (rect.top + rect.height / 2)) * 0.32);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: springX, y: springY }}
      className="group inline-flex"
      whileHover={reduce ? undefined : { scale: 1.03 }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
    >
      {external ? (
        <a href={href} target="_blank" rel="noreferrer" className={clsx(className)}>
          {children}
        </a>
      ) : (
        <Link href={href} className={clsx(className)}>
          {children}
        </Link>
      )}
    </motion.div>
  );
}
