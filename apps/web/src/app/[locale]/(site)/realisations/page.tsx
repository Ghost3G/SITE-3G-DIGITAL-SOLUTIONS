import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { workImages } from '@/lib/media';

type Props = { params: Promise<{ locale: string }> };

export default async function WorksPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('works');

  return (
    <>
      <PageHero label={t('label')} title={t('title')} lead={t('lead')} />
      <section className="bg-light py-20 text-navy">
        <div className="container-site grid gap-5 md:grid-cols-2">
          {workImages.map((project, index) => (
            <Reveal key={project.id} delay={index * 80} variant="scale">
              <article className="group relative min-h-80 overflow-hidden rounded-[10px] bg-navy">
                <Image
                  src={project.src}
                  alt={t(`projects.${project.titleKey}.title`)}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(min-width:768px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                  <p className="text-xs font-bold text-blue-hi">{project.id}</p>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-silver">
                    {t(`projects.${project.titleKey}.tag`)}
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-bold">
                    {t(`projects.${project.titleKey}.title`)}
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
                    {t(`projects.${project.titleKey}.text`)}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
