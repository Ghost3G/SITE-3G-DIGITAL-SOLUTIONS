import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ExpertiseGrid } from '@/components/industrial/expertise-grid';
import { InterventionForm } from '@/components/industrial/intervention-form';
import { MachineCatalog } from '@/components/industrial/machine-catalog';
import { Reveal } from '@/components/reveal';
import { company } from '@/lib/company';
import { industrialServices } from '@/lib/industrial';

type Props = { params: Promise<{ locale: string }> };

const processSteps = ['01', '02', '03', '04', '05'] as const;
const restorationPoints = ['stopped', 'legacy', 'imported', 'parts', 'full'] as const;
const specializations = ['maintenance', 'diagnostics', 'engineering', 'restoration'] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'industrial' });
  const title = t('metaTitle');
  const description = t('metaDescription');
  const url = `https://3gdigitalsolutions.com/${locale}/industriel`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      locale: locale === 'fr' ? 'fr_FR' : 'en_US',
      type: 'website',
      images: [{ url: '/brand/industrial/hero-print.jpg', alt: t('heroAlt') }],
    },
  };
}

export default async function IndustrialPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('industrial');
  const wa = company.digitalWhatsapp.replace(/\D/g, '');
  const address = locale === 'fr' ? company.address.fr : company.address.en;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: '3G INDUSTRIAL ENGINEERING',
    description: t('metaDescription'),
    url: `https://3gdigitalsolutions.com/${locale}/industriel`,
    telephone: company.digitalPhone,
    email: company.email,
    areaServed: [
      { '@type': 'City', name: 'Kinshasa' },
      { '@type': 'Country', name: 'Democratic Republic of the Congo' },
    ],
    parentOrganization: {
      '@type': 'Organization',
      name: company.name,
      url: 'https://3gdigitalsolutions.com',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kinshasa',
      addressCountry: 'CD',
    },
    makesOffer: industrialServices.map((key) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: t(`services.${key}.title`),
        description: t(`services.${key}.text`),
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative min-h-[92vh] overflow-hidden bg-graphite">
        <Image
          src="/brand/industrial/hero-print.jpg"
          alt={t('heroAlt')}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,18,32,0.92)_0%,rgba(11,18,32,0.72)_48%,rgba(11,18,32,0.38)_100%)]" />
        <div className="container-site relative flex min-h-[92vh] flex-col justify-end pb-16 pt-36">
          <Reveal>
            <p className="section-label">{t('eyebrow')}</p>
            <p className="mt-4 text-sm font-semibold tracking-[0.18em] text-blue-hi">{t('signature')}</p>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-black tracking-[-0.04em] text-white sm:text-6xl">
              {t('heroTitle')}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-silver sm:text-lg">{t('heroLead')}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-silver/90 sm:text-base">{t('heroSecondary')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#expertise"
                className="inline-flex rounded-md bg-blue px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-hi"
              >
                {t('ctaExplore')}
              </a>
              <a
                href="#demande"
                className="inline-flex rounded-md border border-white/20 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                {t('ctaAssist')}
              </a>
            </div>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {specializations.map((key) => (
                <li
                  key={key}
                  className="rounded-[10px] border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white backdrop-blur-sm"
                >
                  {t(`specializations.${key}`)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="expertise" className="bg-graphite py-20">
        <div className="container-site">
          <Reveal>
            <p className="section-label">{t('expertiseLabel')}</p>
            <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold text-white sm:text-4xl">
              {t('expertiseTitle')}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-silver sm:text-base">{t('expertiseLead')}</p>
            <p className="mt-3 max-w-2xl text-xs leading-relaxed text-muted">{t('photoNote')}</p>
          </Reveal>
          <ExpertiseGrid />
        </div>
      </section>

      <section className="bg-graphite-2 py-20">
        <div className="container-site">
          <Reveal>
            <p className="section-label">{t('servicesLabel')}</p>
            <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold text-white sm:text-4xl">
              {t('servicesTitle')}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-silver">{t('servicesLead')}</p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industrialServices.map((key, index) => (
              <Reveal key={key} delay={index * 40} variant="scale">
                <article className="h-full rounded-[12px] border border-white/10 bg-graphite p-6 transition duration-300 hover:border-blue/40 hover:shadow-[0_18px_50px_rgba(37,99,235,0.12)]">
                  <p className="text-xs font-bold text-blue-hi">{String(index + 1).padStart(2, '0')}</p>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">{t(`services.${key}.title`)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-silver">{t(`services.${key}.text`)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-20">
        <div className="absolute inset-0 opacity-25">
          <Image
            src="/brand/industrial/atelier-cnc.jpg"
            alt={t('restorationAlt')}
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.88),rgba(15,23,42,0.94))]" />
        <div className="container-site relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="section-label">{t('restorationLabel')}</p>
            <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold text-white sm:text-5xl">
              {t('restorationTitle')}
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-silver sm:text-base">{t('restorationLead')}</p>
            <a
              href="#demande"
              className="mt-8 inline-flex rounded-md bg-blue px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-hi"
            >
              {t('restorationCta')}
            </a>
          </Reveal>
          <Reveal delay={80}>
            <ul className="space-y-3">
              {restorationPoints.map((key) => (
                <li key={key} className="rounded-[10px] border border-white/10 bg-white/5 px-4 py-4 text-sm text-white">
                  {t(`restorationPoints.${key}`)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="catalogue" className="bg-graphite py-20">
        <div className="container-site">
          <Reveal>
            <p className="section-label">{t('catalogLabel')}</p>
            <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold text-white sm:text-4xl">
              {t('catalogTitle')}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-silver">{t('catalogLead')}</p>
          </Reveal>
          <div className="mt-10">
            <MachineCatalog />
          </div>
        </div>
      </section>

      <section className="bg-light py-20 text-navy">
        <div className="container-site">
          <Reveal>
            <p className="section-label">{t('processLabel')}</p>
            <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              {t('processTitle')}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-5">
            {processSteps.map((id, index) => (
              <Reveal key={id} delay={index * 50}>
                <article className="h-full border-t-2 border-blue pt-4">
                  <p className="text-xs font-bold tracking-[0.16em] text-blue">{id}</p>
                  <h3 className="mt-3 font-display text-base font-bold">{t(`process.${id}.title`)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{t(`process.${id}.text`)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="demande" className="bg-graphite-2 py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <p className="section-label">{t('formLabel')}</p>
            <h2 className="mt-5 font-display text-3xl font-bold text-white sm:text-4xl">{t('formTitle')}</h2>
            <p className="mt-4 text-sm leading-relaxed text-silver">{t('formLead')}</p>
          </Reveal>
          <Reveal delay={80}>
            <InterventionForm />
          </Reveal>
        </div>
      </section>

      <section className="bg-navy py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="section-label">{t('contactLabel')}</p>
            <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold text-white sm:text-4xl">
              {t('contactTitle')}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-silver sm:text-base">{t('contactLead')}</p>
            <a
              href="#demande"
              className="mt-8 inline-flex rounded-md bg-blue px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-hi"
            >
              {t('contactCta')}
            </a>
          </Reveal>
          <Reveal delay={80}>
            <div className="space-y-3 rounded-[12px] border border-white/10 bg-white/5 p-6 text-sm text-silver">
              <p className="font-display text-lg font-bold text-white">{company.name}</p>
              <a href={`tel:${company.digitalWhatsapp}`} className="block hover:text-white">
                {t('phone')} · {company.digitalPhone}
              </a>
              <a
                href={`https://wa.me/${wa}`}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-white"
              >
                WhatsApp · {company.digitalPhone}
              </a>
              <a href={`mailto:${company.email}`} className="block hover:text-white">
                {company.email}
              </a>
              <p>{address}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
