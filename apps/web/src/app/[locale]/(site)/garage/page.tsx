import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { GarageBrandStrip } from '@/components/garage-brand-strip';
import { GarageHeroSlider } from '@/components/garage-hero-slider';
import { Reveal } from '@/components/reveal';
import { company } from '@/lib/company';
import { garageGallery, garagePillarImages } from '@/lib/garage';

type Props = { params: Promise<{ locale: string }> };

const pillars = ['01', '02', '03'] as const;

export default async function GaragePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('garage');
  const wa = company.garageWhatsapp.replace(/\D/g, '');

  return (
    <>
      <GarageHeroSlider />

      <section id="marques" className="scroll-mt-[84px] border-y border-white/10 bg-graphite py-16">
        <div className="container-site mb-8">
          <Reveal>
            <p className="section-label">{t('brandsLabel')}</p>
            <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold text-white sm:text-4xl">
              {t('brandsTitle')}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-silver">{t('brandsLead')}</p>
          </Reveal>
        </div>
        <GarageBrandStrip />
      </section>

      <section className="bg-graphite-2 py-20">
        <div className="container-site">
          <Reveal>
            <p className="section-label">{t('pillarsLabel')}</p>
            <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold text-white sm:text-4xl">
              {t('pillarsTitle')}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((id, index) => (
              <Reveal key={id} delay={index * 80} variant="scale">
                <article className="h-full overflow-hidden rounded-[12px] border border-white/10 bg-graphite transition duration-300 hover:border-blue/40">
                  <div className="media-zoom relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={garagePillarImages[id]}
                      alt={t(`pillars.${id}.title`)}
                      fill
                      className="media-zoom-img object-cover"
                      sizes="(min-width:1024px) 33vw, 100vw"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-bold text-blue-hi">{id}</p>
                    <h3 className="mt-3 font-display text-xl font-bold text-white">
                      {t(`pillars.${id}.title`)}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-silver">{t(`pillars.${id}.text`)}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-graphite py-20">
        <div className="container-site">
          <Reveal>
            <p className="section-label">{t('galleryLabel')}</p>
            <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold text-white sm:text-4xl">
              {t('galleryTitle')}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {garageGallery.map((src, index) => (
              <Reveal key={src} delay={Math.min(index, 5) * 40} variant="scale">
                <div className="media-zoom relative aspect-[16/11] overflow-hidden rounded-[12px] border border-white/10">
                  <Image
                    src={src}
                    alt={t('galleryTitle')}
                    fill
                    className="media-zoom-img object-cover"
                    sizes="(min-width:1024px) 33vw, 100vw"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light py-20 text-navy">
        <div className="container-site grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="section-label">{t('whyLabel')}</p>
            <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              {t('whyTitle')}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{t('whyLead')}</p>
          </Reveal>
          <Reveal delay={80}>
            <ul className="space-y-4">
              {(['01', '02', '03', '04'] as const).map((id) => (
                <li key={id} className="border-l-2 border-blue pl-4">
                  <p className="font-display text-lg font-bold">{t(`points.${id}.title`)}</p>
                  <p className="mt-1 text-sm text-muted">{t(`points.${id}.text`)}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy py-20">
        <div className="container-site">
          <Reveal>
            <h2 className="max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
              {t('ctaTitle')}
            </h2>
            <p className="mt-4 max-w-xl text-silver">{t('ctaLead')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex rounded-md bg-blue px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-hi"
              >
                {t('ctaPrimary')}
              </Link>
              <a
                href={`https://wa.me/${wa}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-md border border-white/20 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                {t('ctaWhatsapp')}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
