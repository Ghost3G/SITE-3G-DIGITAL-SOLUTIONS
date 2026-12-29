'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const STORAGE_KEY = '3g-intro-seen-v2';
const TOTAL_MS = 2800;

export function SiteIntro() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) {
        setReady(true);
        return;
      }
    } catch {
      /* ignore */
    }

    if (reduce) {
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {
        /* ignore */
      }
      setReady(true);
      return;
    }

    setVisible(true);
    setReady(true);

    const done = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {
        /* ignore */
      }
    }, TOTAL_MS);

    return () => window.clearTimeout(done);
  }, [reduce]);

  if (!ready) {
    return <div className="fixed inset-0 z-[100] bg-graphite" aria-hidden />;
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-graphite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue/20 blur-[100px]" />
            <div className="absolute bottom-1/4 right-1/4 h-44 w-44 rounded-full bg-orange/15 blur-[80px]" />
          </div>

          <div className="relative flex h-52 w-52 items-center justify-center sm:h-60 sm:w-60">
            <motion.svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 200 200"
              fill="none"
              initial={{ opacity: 0, rotate: -40 }}
              animate={{ opacity: 1, rotate: 360 }}
              transition={{
                opacity: { duration: 0.5 },
                rotate: { duration: 2.4, ease: 'linear', repeat: Infinity },
              }}
            >
              <circle
                cx="100"
                cy="100"
                r="88"
                stroke="rgba(148,163,184,0.18)"
                strokeWidth="1"
              />
              <circle
                cx="100"
                cy="100"
                r="88"
                stroke="#f97316"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="90 470"
              />
              <circle cx="100" cy="12" r="3.5" fill="#f97316" />
            </motion.svg>

            <motion.div
              className="relative z-10"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src="/brand/logo-3g-on-dark.png"
                alt=""
                width={220}
                height={136}
                priority
                className="h-14 w-auto sm:h-16"
                style={{ background: 'transparent' }}
              />
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
