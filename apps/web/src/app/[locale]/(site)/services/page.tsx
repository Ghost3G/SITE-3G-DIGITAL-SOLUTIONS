import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { serviceImages } from '@/lib/media';
import { serviceKeys } from '@/lib/services';

type Props = { params: Promise<{ locale: string }> };

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('services');

  return (
    <>
      <PageHero label={t('label')} title={t('title')} lead={t('lead')} />
      <section className="bg-graphite-2 py-20">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          {serviceKeys.map((key, index) => (
            <Reveal key={key} delay={index * 60} variant="scale">
              <article className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-white/10 bg-graphite transition duration-500 hover:border-blue/45 hover:shadow-[0_24px_60px_rgba(37,99,235,0.16)]">
                <div className="media-zoom relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={serviceImages[key]}
                    alt={t(`items.${key}.title`)}
                    fill
                    className="media-zoom-img object-cover"
                    sizes="(min-width:1024px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite/80 via-transparent to-transparent" />
                  <p className="absolute left-5 top-5 text-xs font-bold text-white">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <h2 className="font-display text-2xl font-bold text-white">
                    {t(`items.${key}.title`)}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-silver">
                    {t(`items.${key}.text`)}
                  </p>
                  <Link
                    href={key === 'automobile' ? '/garage' : '/contact'}
                    className="mt-6 inline-flex text-sm font-bold text-blue-hi transition group-hover:text-orange-soft"
                  >
                    {key === 'automobile' ? t('garageCta') : t('cta')} →
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
