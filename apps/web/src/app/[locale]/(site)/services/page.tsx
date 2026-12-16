import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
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
            <Reveal key={key} delay={index * 60}>
              <article className="overflow-hidden rounded-[10px] border border-white/10 bg-graphite">
                <div className="relative aspect-[16/9]">
                  <Image
                    src={serviceImages[key]}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(min-width:1024px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite/80 via-transparent to-transparent" />
                  <p className="absolute left-5 top-5 text-xs font-bold text-white">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                </div>
                <div className="p-8">
                  <h2 className="font-display text-2xl font-bold text-white">{t(`items.${key}.title`)}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-silver">{t(`items.${key}.text`)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
