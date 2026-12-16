import { setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/hero';
import {
  AboutTeaser,
  ContactTeaser,
  ExpertiseMarquee,
  ProcessPreview,
  ServicesPreview,
  WhyPreview,
  WorksPreview,
} from '@/components/home-sections';

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <ExpertiseMarquee />
      <AboutTeaser />
      <ServicesPreview />
      <WorksPreview />
      <WhyPreview />
      <ProcessPreview />
      <ContactTeaser />
    </>
  );
}
