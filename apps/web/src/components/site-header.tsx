'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { BrandLogo } from '@/components/brand-logo';
import { Link, usePathname } from '@/i18n/navigation';
import clsx from 'clsx';

const links = [
  { href: '/a-propos', key: 'about' },
  { href: '/services', key: 'services' },
  { href: '/garage', key: 'garage' },
  { href: '/industriel', key: 'industrial' },
  { href: '/realisations', key: 'works' },
  { href: '/pourquoi-nous', key: 'why' },
  { href: '/contact', key: 'contact' },
] as const;

export function SiteHeader() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const otherLocale = locale === 'fr' ? 'en' : 'fr';

  return (
    <header
      className={clsx(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled || open ? 'border-b border-white/10 bg-graphite/90 backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <div className="container-site flex h-[84px] items-center justify-between gap-4">
        <BrandLogo priority />

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-active={pathname === link.href}
              className={clsx(
                'nav-link text-sm font-medium tracking-wide transition-colors',
                pathname === link.href ? 'text-white' : 'text-silver hover:text-white',
              )}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={pathname || '/'}
            locale={otherLocale}
            className="hidden rounded-md border border-white/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-silver transition hover:border-white/30 hover:text-white sm:inline-flex"
          >
            {otherLocale.toUpperCase()}
          </Link>

          <Link
            href="/contact"
            className="btn-glow hidden rounded-md bg-blue px-4 py-2.5 text-sm font-bold text-white shadow-[0_8px_30px_rgba(37,99,235,0.35)] transition hover:bg-orange sm:inline-flex"
          >
            {t('cta')}
          </Link>

          <button
            type="button"
            aria-label="Menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <div className="flex w-4 flex-col gap-1">
              <span className={clsx('h-0.5 bg-white transition duration-300', open && 'translate-y-1.5 rotate-45')} />
              <span className={clsx('h-0.5 bg-white transition duration-300', open && 'opacity-0')} />
              <span className={clsx('h-0.5 bg-white transition duration-300', open && '-translate-y-1.5 -rotate-45')} />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="overflow-hidden border-t border-white/10 bg-graphite/95 lg:hidden"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="container-site flex flex-col gap-4 px-4 py-6">
              {links.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index, duration: 0.35 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-base font-medium text-white"
                  >
                    {t(link.key)}
                  </Link>
                </motion.div>
              ))}
              <Link
                href={pathname || '/'}
                locale={otherLocale}
                onClick={() => setOpen(false)}
                className="text-sm font-semibold uppercase tracking-wider text-orange"
              >
                {otherLocale.toUpperCase()}
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
