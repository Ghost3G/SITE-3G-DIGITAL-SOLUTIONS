'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { usePathname } from '@/i18n/navigation';
import { company } from '@/lib/company';

export function WhatsAppFab() {
  const t = useTranslations('contact');
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const garage = pathname === '/garage' || pathname.startsWith('/garage/');
  const industrial = pathname === '/industriel' || pathname.startsWith('/industriel/');
  const lines = garage
    ? [{ label: t('garagePhone'), phone: company.garagePhone, wa: company.garageWhatsapp }]
    : industrial
      ? [{ label: t('digitalPhone'), phone: company.digitalPhone, wa: company.digitalWhatsapp }]
      : [
        { label: t('digitalPhone'), phone: company.digitalPhone, wa: company.digitalWhatsapp },
        { label: t('garagePhone'), phone: company.garagePhone, wa: company.garageWhatsapp },
      ];

  return (
    <div className="fixed bottom-20 right-5 z-40 flex flex-col items-end gap-2 lg:bottom-5">
      <AnimatePresence>
        {open ? (
          <motion.div
            className="mb-1 flex flex-col gap-2 rounded-xl border border-white/10 bg-graphite-2/95 p-3 shadow-[0_16px_50px_rgba(0,0,0,0.45)] backdrop-blur"
            initial={reduce ? false : { opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {lines.map((line) => (
              <a
                key={line.phone}
                href={`https://wa.me/${line.wa.replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-blue px-3 py-2 text-sm font-bold text-white transition hover:bg-blue-hi"
              >
                <WhatsAppIcon />
                {line.label} · {line.phone}
              </a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="wa-float inline-flex items-center gap-2 rounded-full bg-blue px-4 py-3 text-sm font-bold text-white shadow-[0_10px_40px_rgba(37,99,235,0.45)] transition hover:bg-blue-hi"
        aria-expanded={open}
        initial={reduce ? false : { opacity: 0, y: 24, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={reduce ? undefined : { scale: 1.05 }}
        whileTap={reduce ? undefined : { scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      >
        <WhatsAppIcon />
        {t('whatsapp')}
      </motion.button>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.9 11.9 0 0 0 5.76 1.47h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.15h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.51-5.27c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.98c0 5.45-4.44 9.87-9.89 9.87Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.04-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}
