import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AboutTeaser } from '@/components/home-sections';
import { PageHero } from '@/components/page-hero';

type Props = { params: Promise<{ locale: string }> };

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');

  return (
    <>
      <PageHero label={t('label')} title="3G DIGITAL SOLUTIONS" lead={t('storyLead')} />
      <AboutTeaser showStory />
    </>
  );
}
