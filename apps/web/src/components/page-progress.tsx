'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export function PageProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.2 });

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] overflow-hidden bg-transparent">
      <motion.div
        className="h-full origin-left bg-orange shadow-[0_0_12px_rgba(249,115,22,0.45)]"
        style={{ scaleX }}
      />
    </div>
  );
}
