'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { usePathname, Link } from '@/i18n/navigation';
import { company } from '@/lib/company';

export function StickyCta() {
  const t = useTranslations('stickyCta');
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const garage = pathname === '/garage' || pathname.startsWith('/garage/');
  const industrial = pathname === '/industriel' || pathname.startsWith('/industriel/');
  const wa = (garage ? company.garageWhatsapp : company.digitalWhatsapp).replace(/\D/g, '');

  const hideOnContact = pathname === '/contact';

  useEffect(() => {
    if (hideOnContact) {
      setVisible(false);
      return;
    }
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [hideOnContact]);

  return (
    <AnimatePresence>
      {visible && !hideOnContact ? (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-graphite/95 px-3 py-3 backdrop-blur-md lg:hidden"
          style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
          initial={reduce ? false : { y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? undefined : { y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mx-auto flex max-w-lg gap-2">
            <Link
              href={industrial ? '/industriel#demande' : '/contact'}
              className="flex flex-1 items-center justify-center rounded-md bg-blue px-3 py-3 text-sm font-bold text-white"
            >
              {industrial ? t('industrial') : t('quote')}
            </Link>
            <a
              href={`https://wa.me/${wa}`}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center rounded-md border border-white/20 bg-white/5 px-3 py-3 text-sm font-bold text-white"
            >
              {t('whatsapp')}
            </a>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
