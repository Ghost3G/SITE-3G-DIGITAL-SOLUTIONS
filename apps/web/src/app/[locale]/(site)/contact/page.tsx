import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ContactForm } from '@/components/contact-form';
import { PageHero } from '@/components/page-hero';
import { company } from '@/lib/company';
import { serviceKeys } from '@/lib/services';

type Props = { params: Promise<{ locale: string }> };

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  const tForm = await getTranslations('contact.form');
  const tServices = await getTranslations('services.items');

  const labels = {
    name: tForm('name'),
    email: tForm('email'),
    phone: tForm('phone'),
    company: tForm('company'),
    service: tForm('service'),
    servicePlaceholder: tForm('servicePlaceholder'),
    serviceOther: tForm('serviceOther'),
    timeline: tForm('timeline'),
    timelinePlaceholder: tForm('timelinePlaceholder'),
    timelineAsap: tForm('timelineAsap'),
    timeline2weeks: tForm('timeline2weeks'),
    timeline1month: tForm('timeline1month'),
    timelineFlexible: tForm('timelineFlexible'),
    message: tForm('message'),
    messagePlaceholder: tForm('messagePlaceholder'),
    submit: tForm('submit'),
    submitting: tForm('submitting'),
    successTitle: tForm('successTitle'),
    success: tForm('success'),
    successWhatsapp: tForm('successWhatsapp'),
    successAgain: tForm('successAgain'),
    error: tForm('error'),
    responseTime: t('responseTime'),
  };

  const services = serviceKeys.map((key) => ({
    value: key,
    label: tServices(`${key}.title`),
  }));

  return (
    <>
      <PageHero label={t('label')} title={t('title')} lead={t('lead')} />
      <section className="bg-graphite-2 py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-hi">
                {t('asideTitle')}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-silver">{t('asideLead')}</p>
              <p className="mt-3 text-sm font-semibold text-blue-hi">{t('responseTime')}</p>
            </div>
            <div className="space-y-3 border-t border-white/10 pt-6 text-silver">
              <p className="font-display text-lg font-bold text-white">{company.name}</p>
              <a href={`mailto:${company.email}`} className="block text-white hover:text-blue-hi">
                {company.email}
              </a>
              <a
                href={`https://wa.me/${company.digitalWhatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-white"
              >
                {t('digitalPhone')} · {company.digitalPhone}
              </a>
              <a
                href={`https://wa.me/${company.garageWhatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-white"
              >
                {t('garagePhone')} · {company.garagePhone}
              </a>
              <p>{locale === 'fr' ? company.address.fr : company.address.en}</p>
            </div>
            <div className="space-y-1 border-t border-white/10 pt-6 text-xs leading-relaxed text-muted">
              <p>RCCM : {company.rccm}</p>
              <p>ID.NAT : {company.idNat}</p>
              <p>N° IMPÔT : {company.taxId}</p>
            </div>
            <a
              href={`https://wa.me/${company.digitalWhatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-md bg-blue px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-hi"
            >
              {t('ctaWhatsapp')}
            </a>
          </aside>
          <ContactForm labels={labels} services={services} />
        </div>
      </section>
    </>
  );
}
