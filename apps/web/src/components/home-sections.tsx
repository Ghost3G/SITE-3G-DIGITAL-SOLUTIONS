import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { FaqAccordion } from '@/components/faq-accordion';
import { Marquee } from '@/components/marquee';
import { MagneticButton } from '@/components/magnetic-button';
import { Reveal } from '@/components/reveal';
import { TiltCard } from '@/components/tilt-card';
import { company } from '@/lib/company';
import { marqueeItemsEn, marqueeItemsFr, serviceImages, workImages } from '@/lib/media';
import { serviceKeys } from '@/lib/services';

export async function AboutTeaser({ showStory = false }: { showStory?: boolean } = {}) {
  const t = await getTranslations('about');

  return (
    <section className="bg-light py-24 text-navy">
      <div className="container-site">
        <Reveal>
          <p className="section-label">{t('label')}</p>
          <h2 className="mt-6 max-w-4xl font-display text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-5xl">
            {t.rich('title', {
              method: (chunks) => <span className="text-blue">{chunks}</span>,
              rigor: (chunks) => <span className="text-orange">{chunks}</span>,
              time: (chunks) => (
                <span className="underline decoration-orange decoration-[0.08em] underline-offset-[0.14em]">
                  {chunks}
                </span>
              ),
            })}
          </h2>
          {showStory ? (
            <div className="mt-8 max-w-3xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              <p>{t('story')}</p>
              <p className="font-medium text-navy/80">{t('storyLead')}</p>
            </div>
          ) : null}
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {(['01', '02', '03', '04'] as const).map((id, index) => (
            <Reveal key={id} delay={index * 60}>
              <div className="border-l-2 border-orange pl-4">
                <p className="font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                  {t(`credentials.${id}.value`)}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  {t(`credentials.${id}.label`)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {(['01', '02', '03'] as const).map((id, index) => (
            <Reveal key={id} delay={index * 100}>
              <article className="lift-card rounded-[10px] border border-line-l bg-white p-6 shadow-[0_10px_40px_rgba(15,23,42,0.04)]">
                <div className="mb-8 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-blue/30 text-blue transition group-hover:border-orange/50">
                    <span className="text-sm font-bold">{id}</span>
                  </div>
                  <span className="text-xs font-bold text-orange">{id}</span>
                </div>
                <h3 className="font-display text-xl font-bold">{t(`pillars.${id}.title`)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{t(`pillars.${id}.text`)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function ExpertiseMarquee() {
  const locale = await getLocale();
  return <Marquee items={locale === 'fr' ? marqueeItemsFr : marqueeItemsEn} />;
}

export async function AudiencesPreview() {
  const t = await getTranslations('audiences');

  return (
    <section className="bg-graphite-2 py-20">
      <div className="container-site">
        <Reveal>
          <p className="section-label">{t('label')}</p>
          <h2 className="mt-6 max-w-3xl font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
            {t('title')}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-silver sm:text-base">{t('lead')}</p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {(['01', '02', '03', '04'] as const).map((id, index) => (
            <Reveal key={id} delay={index * 80}>
              <article className="group h-full border-t border-orange/70 pt-5 transition hover:border-orange">
                <p className="text-xs font-bold text-blue-hi transition group-hover:text-orange-soft">{id}</p>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {t(`items.${id}.title`)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-silver">{t(`items.${id}.text`)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function ServicesPreview() {
  const t = await getTranslations('services');

  return (
    <section className="bg-graphite py-24">
      <div className="container-site">
        <Reveal>
          <p className="section-label">{t('label')}</p>
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              {t('title')}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-silver">{t('lead')}</p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: '1200px' }}>
          {serviceKeys.map((key, index) => (
            <Reveal key={key} delay={index * 70} variant="scale">
              <TiltCard className="group relative h-full">
                <Link
                  href={key === 'automobile' ? '/garage' : '/contact'}
                  className="flex h-full flex-col overflow-hidden rounded-[10px] border border-white/10 bg-graphite-2 transition duration-500 hover:border-blue/50 hover:shadow-[0_24px_60px_rgba(37,99,235,0.18)]"
                >
                  <div className="media-zoom relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={serviceImages[key]}
                      alt={t(`items.${key}.title`)}
                      fill
                      className="media-zoom-img object-cover"
                      sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/20 to-transparent" />
                    <span className="absolute left-4 top-4 text-xs font-bold text-white/90">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-white">{t(`items.${key}.title`)}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-silver">
                      {t(`items.${key}.text`)}
                    </p>
                    <p className="mt-5 text-sm font-bold text-blue-hi transition group-hover:text-orange-soft">
                      {t('cta')} →
                    </p>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function GarageShowcase() {
  const t = await getTranslations('garage');

  return (
    <section className="relative overflow-hidden bg-graphite-2 py-24">
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <p className="section-label">{t('label')}</p>
            <h2 className="mt-6 max-w-2xl font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              {t('title')}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-silver sm:text-base">{t('lead')}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {(['01', '02', '03'] as const).map((id) => (
                <div key={id} className="border-t border-orange pt-4">
                  <p className="text-xs font-bold text-orange">{id}</p>
                  <p className="mt-2 font-display text-base font-bold text-white">
                    {t(`pillars.${id}.title`)}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <MagneticButton
                href="/garage"
                className="inline-flex rounded-md bg-orange px-5 py-3.5 text-sm font-bold text-white transition hover:bg-orange-soft"
              >
                {t('homeCta')} →
              </MagneticButton>
            </div>
          </Reveal>
          <Reveal delay={100} variant="scale">
            <div className="media-zoom relative aspect-[4/5] overflow-hidden rounded-[14px] border border-white/10 lg:aspect-[5/6]">
              <Image
                src="/brand/garage/atelier.jpg"
                alt={t('title')}
                fill
                className="media-zoom-img object-cover"
                sizes="(min-width:1024px) 40vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 text-xs font-bold uppercase tracking-[0.16em] text-orange-soft">
                {t('banner')}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export async function DesignShowcase() {
  const t = await getTranslations('design');

  return (
    <section className="relative overflow-hidden bg-light py-24 text-navy">
      <div className="ambient-orb pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-orange/10 blur-3xl" />
      <div className="ambient-orb pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-blue/10 blur-3xl [animation-delay:2s]" />
      <div className="container-site relative">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal variant="left">
            <p className="section-label">{t('label')}</p>
            <h2 className="mt-6 max-w-2xl font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
              {t('title')}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{t('lead')}</p>
          </Reveal>
          <Reveal delay={120} variant="right">
            <div className="media-zoom relative aspect-[16/11] overflow-hidden rounded-[14px] border border-line-l shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <Image
                src="/brand/work-brand.jpg"
                alt={t('title')}
                fill
                className="media-zoom-img object-cover"
                sizes="(min-width:1024px) 40vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 text-xs font-bold uppercase tracking-[0.16em] text-white">
                Brand · Print · Motion
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {(['01', '02', '03', '04'] as const).map((id, index) => (
            <Reveal key={id} delay={index * 80}>
              <article className="h-full border-t-2 border-orange pt-5">
                <p className="text-xs font-bold text-blue">{id}</p>
                <h3 className="mt-3 font-display text-lg font-bold">{t(`items.${id}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t(`items.${id}.text`)}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{t('tools')}</p>
          <div className="mt-6">
            <MagneticButton
              href="/contact"
              className="inline-flex rounded-md bg-navy px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue"
            >
              {t('cta')} →
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export async function SectorsStrip() {
  const t = await getTranslations('sectors');
  const items = t.raw('items') as string[];

  return (
    <section className="border-y border-white/10 bg-graphite py-10">
      <div className="container-site">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-hi">{t('label')}</p>
        <p className="mt-2 font-display text-lg font-bold text-white sm:text-xl">{t('title')}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {items.map((item) => (
            <span key={item} className="sector-chip">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function FaqPreview() {
  const t = await getTranslations('faq');

  return (
    <section className="bg-light py-24 text-navy">
      <div className="container-site">
        <Reveal>
          <p className="section-label">{t('label')}</p>
          <h2 className="mt-6 max-w-3xl font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            {t('title')}
          </h2>
        </Reveal>
        <FaqAccordion />
      </div>
    </section>
  );
}

export async function WorksPreview() {
  const t = await getTranslations('works');

  return (
    <section className="bg-graphite-2 py-24">
      <div className="container-site">
        <Reveal>
          <p className="section-label">{t('label')}</p>
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              {t('title')}
            </h2>
            <Link href="/realisations" className="text-sm font-bold text-blue-hi hover:text-white">
              {t('cta')} →
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {workImages.map((project, index) => (
            <Reveal key={project.id} delay={index * 80} variant="scale">
              <article className="group relative min-h-72 overflow-hidden rounded-[10px]">
                <Image
                  src={project.src}
                  alt={t(`projects.${project.titleKey}.title`)}
                  fill
                  className="object-cover transition duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                  sizes="(min-width:768px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/40 to-transparent transition duration-500 group-hover:via-graphite/50" />
                <div className="work-card-meta absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs font-bold text-orange">{project.id}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-silver">
                    {t(`projects.${project.titleKey}.tag`)}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {t(`projects.${project.titleKey}.title`)}
                  </h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function WhyPreview() {
  const t = await getTranslations('why');

  return (
    <section className="bg-light py-24 text-navy">
      <div className="container-site">
        <Reveal>
          <p className="section-label">{t('label')}</p>
          <h2 className="mt-6 max-w-3xl font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            {t('title')}
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {(['01', '02', '03', '04'] as const).map((id, index) => (
            <Reveal key={id} delay={index * 80}>
              <article className="group border-t border-navy/10 pt-5 transition hover:border-orange/60">
                <p className="text-xs font-bold text-blue transition group-hover:text-orange">{id}</p>
                <h3 className="mt-3 font-display text-lg font-bold">{t(`items.${id}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t(`items.${id}.text`)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function ProcessPreview() {
  const t = await getTranslations('process');

  return (
    <section className="bg-graphite-2 py-24">
      <div className="container-site">
        <Reveal>
          <p className="section-label">{t('label')}</p>
          <h2 className="mt-6 max-w-3xl font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
            {t('title')}
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-5">
          {(['01', '02', '03', '04', '05'] as const).map((id, index) => (
            <Reveal key={id} delay={index * 70}>
              <article className="process-step">
                <p className="font-display text-4xl font-black text-white/10 transition hover:text-blue-hi/40">{id}</p>
                <h3 className="mt-3 font-display text-lg font-bold text-white">{t(`steps.${id}.title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver">{t(`steps.${id}.text`)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function ContactTeaser() {
  const t = await getTranslations('contact');
  const wa = company.digitalWhatsapp.replace(/\D/g, '');

  return (
    <section className="relative overflow-hidden bg-navy py-24">
      <div className="grid-overlay absolute inset-0 opacity-40" />
      <div className="ambient-orb pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-blue/25 blur-[90px]" />
      <div className="ambient-orb pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-orange/20 blur-[80px] [animation-delay:1.5s]" />
      <div className="container-site relative">
        <Reveal>
          <p className="section-label">{t('label')}</p>
          <h2 className="mt-6 max-w-3xl font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
            {t('title')}
          </h2>
          <p className="mt-4 max-w-xl text-silver">{t('lead')}</p>
          <p className="mt-3 text-sm font-semibold text-blue-hi">{t('responseTime')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton
              href="/contact"
              className="btn-glow inline-flex rounded-md bg-blue px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_40px_rgba(37,99,235,0.4)] transition hover:bg-blue-hi"
            >
              {t('form.submit')}
            </MagneticButton>
            <MagneticButton
              href={`https://wa.me/${wa}`}
              external
              className="inline-flex rounded-md border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/10"
            >
              {t('ctaWhatsapp')}
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
