import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { company } from '@/lib/company';

export async function Hero() {
  const t = await getTranslations('hero');

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-graphite">
      <div className="absolute inset-0">
        <Image
          src="/brand/hero-workspace.jpg"
          alt=""
          fill
          priority
          className="object-cover object-[center_30%] opacity-55"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/85 to-graphite/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-graphite/40" />
        <div className="grid-overlay absolute inset-0 opacity-50" />

        <svg
          className="pointer-events-none absolute right-[8%] top-[22%] hidden h-[340px] w-[340px] text-blue-hi/40 lg:block"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden
        >
          <circle cx="100" cy="100" r="88" className="hero-ring" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="100" cy="100" r="62" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
          <circle cx="148" cy="72" r="3" fill="currentColor" />
          <circle cx="64" cy="130" r="2.5" fill="#f97316" opacity="0.85" />
        </svg>
      </div>

      <div className="container-site relative grid min-h-[100svh] items-center gap-10 pb-24 pt-32 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="animate-rise mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-silver">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" />
            {t('eyebrow')}
          </p>

          <p className="animate-rise font-display text-sm font-semibold uppercase tracking-[0.28em] text-blue-hi md:text-base">
            {company.name}
          </p>

          <h1 className="animate-rise-delay-1 mt-4 max-w-5xl font-display text-4xl font-black leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.6rem] xl:text-[5.2rem]">
            {t.rich('title', {
              see: (chunks) => <span className="text-blue-hi">{chunks}</span>,
              measure: (chunks) => <span className="text-orange-soft">{chunks}</span>,
              ship: (chunks) => <span className="underline decoration-orange decoration-[0.08em] underline-offset-[0.12em]">{chunks}</span>,
            })}
          </h1>

          <p className="animate-rise-delay-1 mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-silver sm:text-base">
            ENGINEERING IDEAS. <span className="text-orange-soft">DELIVERING IMPACT.</span>
          </p>

          <p className="animate-rise-delay-2 mt-6 max-w-2xl text-base leading-relaxed text-silver sm:text-lg">
            {t('lead')}
          </p>

          <div className="animate-rise-delay-2 mt-10 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="btn-glow inline-flex items-center gap-2 rounded-md bg-blue px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_40px_rgba(37,99,235,0.4)] transition hover:bg-orange"
            >
              {t('ctaPrimary')}
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-md border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/10"
            >
              {t('ctaSecondary')}
            </Link>
          </div>
        </div>

        <div className="relative hidden animate-rise-delay-2 lg:block">
          <div className="hero-photo relative aspect-[4/5] overflow-hidden rounded-[14px] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
            <Image
              src="/brand/service-web.jpg"
              alt=""
              fill
              className="object-cover"
              sizes="(min-width:1024px) 40vw, 0px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-graphite/70 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
              Build · Brand · Activate
            </p>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex h-9 w-6 items-start justify-center rounded-full border border-white/25 p-1">
          <div className="h-2 w-1 animate-bounce rounded-full bg-orange" />
        </div>
      </div>
    </section>
  );
}
