import { getTranslations } from 'next-intl/server';
import { BrandLogo } from '@/components/brand-logo';
import { Link } from '@/i18n/navigation';
import { company } from '@/lib/company';

export async function SiteFooter() {
  const t = await getTranslations('footer');
  const nav = await getTranslations('nav');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#070b14]">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="space-y-4">
          <BrandLogo />
          <p className="max-w-sm text-sm leading-relaxed text-silver">{t('tagline')}</p>
          <div className="space-y-1 text-xs leading-relaxed text-muted">
            <p>RCCM : {company.rccm}</p>
            <p>ID.NAT : {company.idNat}</p>
            <p>N° IMPÔT : {company.taxId}</p>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-blue">Navigation</p>
          <div className="flex flex-col gap-2 text-sm text-silver">
            <Link href="/a-propos" className="hover:text-white">
              {nav('about')}
            </Link>
            <Link href="/services" className="hover:text-white">
              {nav('services')}
            </Link>
            <Link href="/garage" className="hover:text-white">
              {nav('garage')}
            </Link>
            <Link href="/industriel" className="hover:text-white">
              {nav('industrial')}
            </Link>
            <Link href="/realisations" className="hover:text-white">
              {nav('works')}
            </Link>
            <Link href="/contact" className="hover:text-white">
              {nav('contact')}
            </Link>
          </div>
        </div>

        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-blue">Contact</p>
          <div className="flex flex-col gap-2 text-sm text-silver">
            <a href={`mailto:${company.email}`} className="hover:text-white">
              {company.email}
            </a>
            <a
              href={`https://wa.me/${company.digitalWhatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              {t('digital')} · {company.digitalPhone}
            </a>
            <a
              href={`https://wa.me/${company.garageWhatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              {t('garage')} · {company.garagePhone}
            </a>
            <p>{company.address.fr}</p>
            <Link href="/facturation" className="pt-2 text-blue-hi hover:text-white">
              {nav('billing')}
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name}. {t('rights')}
          </p>
          <p>Kinshasa · RDC</p>
        </div>
      </div>
    </footer>
  );
}
