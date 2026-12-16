import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Marquee } from '@/components/marquee';
import { Reveal } from '@/components/reveal';
import { marqueeItemsEn, marqueeItemsFr, serviceImages, workImages } from '@/lib/media';
import { serviceKeys } from '@/lib/services';

export async function AboutTeaser() {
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
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {(['01', '02', '03'] as const).map((id, index) => (
            <Reveal key={id} delay={index * 100}>
              <article className="rounded-[10px] border border-line-l bg-white p-6 shadow-[0_10px_40px_rgba(15,23,42,0.04)]">
                <div className="mb-8 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-blue/30 text-blue">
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

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceKeys.map((key, index) => (
            <Reveal key={key} delay={index * 70}>
              <Link
                href="/services"
                className="group block overflow-hidden rounded-[10px] border border-white/10 bg-graphite-2 transition hover:border-blue/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={serviceImages[key]}
                    alt=""
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/20 to-transparent" />
                  <span className="absolute left-4 top-4 text-xs font-bold text-white/90">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-white">{t(`items.${key}.title`)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-silver">{t(`items.${key}.text`)}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function WorksPreview() {
  const t = await getTranslations('works');
  const titles = {
    web: 'Plateforme événementielle',
    brand: 'Identité & supports de marque',
    app: 'Application métier',
    event: 'Activation digitale live',
  };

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
                  alt=""
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(min-width:768px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs font-bold text-orange">{project.id}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-silver">
                    {project.tag}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {titles[project.titleKey]}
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
              <article className="border-t border-navy/10 pt-5">
                <p className="text-xs font-bold text-blue">{id}</p>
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
              <article>
                <p className="font-display text-4xl font-black text-white/10">{id}</p>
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

  return (
    <section className="relative overflow-hidden bg-navy py-24">
      <div className="grid-overlay absolute inset-0 opacity-40" />
      <div className="container-site relative">
        <Reveal>
          <p className="section-label">{t('label')}</p>
          <h2 className="mt-6 max-w-3xl font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
            {t('title')}
          </h2>
          <p className="mt-4 max-w-xl text-silver">{t('lead')}</p>
          <Link
            href="/contact"
            className="btn-glow mt-8 inline-flex rounded-md bg-blue px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_40px_rgba(37,99,235,0.4)] transition hover:bg-blue-hi"
          >
            {t('form.submit')}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
