import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ContactForm } from '@/components/contact-form';
import { PageHero } from '@/components/page-hero';
import { company } from '@/lib/company';

type Props = { params: Promise<{ locale: string }> };

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');

  return (
    <>
      <PageHero label={t('label')} title={t('title')} lead={t('lead')} />
      <section className="bg-graphite-2 py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6 text-silver">
            <a href={`mailto:${company.email}`} className="block text-lg text-white hover:text-blue-hi">
              {company.email}
            </a>
            {company.phones.map((phone, index) => (
              <a
                key={phone}
                href={`https://wa.me/${company.whatsappNumbers[index].replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-white"
              >
                {phone} · WhatsApp
              </a>
            ))}
            <p>{locale === 'fr' ? company.address.fr : company.address.en}</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
