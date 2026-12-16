import { getTranslations, setRequestLocale } from 'next-intl/server';
import { WhyPreview, ProcessPreview } from '@/components/home-sections';
import { PageHero } from '@/components/page-hero';

type Props = { params: Promise<{ locale: string }> };

export default async function WhyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('why');

  return (
    <>
      <PageHero label={t('label')} title={t('title')} />
      <WhyPreview />
      <ProcessPreview />
    </>
  );
}
