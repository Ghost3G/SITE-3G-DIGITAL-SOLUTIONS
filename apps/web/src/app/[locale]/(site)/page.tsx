import { setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/hero';
import {
  AboutTeaser,
  AudiencesPreview,
  ContactTeaser,
  DesignShowcase,
  ExpertiseMarquee,
  FaqPreview,
  GarageShowcase,
  ProcessPreview,
  SectorsStrip,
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
      <AudiencesPreview />
      <ServicesPreview />
      <GarageShowcase />
      <DesignShowcase />
      <AboutTeaser />
      <SectorsStrip />
      <WorksPreview />
      <WhyPreview />
      <ProcessPreview />
      <FaqPreview />
      <ContactTeaser />
    </>
  );
}
