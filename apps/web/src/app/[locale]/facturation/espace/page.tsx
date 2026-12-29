'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Link, useRouter } from '@/i18n/navigation';
import { fetchProfile, getToken, logoutApi } from '@/lib/billing/api';

export default function BillingChooserPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function boot() {
      if (!getToken()) {
        router.replace('/facturation');
        return;
      }
      try {
        await fetchProfile();
        setReady(true);
      } catch {
        await logoutApi();
        router.replace('/facturation');
      }
    }
    void boot();
  }, [router]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#15181b] text-silver">
        Chargement…
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-4 py-16">
      <div className="mb-10 flex items-center justify-between">
        <Image
          src="/brand/logo-3g-on-dark.png"
          alt="3G DIGITAL SOLUTIONS"
          width={140}
          height={86}
          className="h-12 w-auto"
          priority
        />
        <Link href="/" className="text-sm text-silver hover:text-white">
          Retour au site
        </Link>
      </div>
      <p className="section-label">Facturation</p>
      <h1 className="mt-4 font-display text-3xl font-bold text-white">Choisissez l’espace</h1>
      <p className="mt-3 max-w-xl text-sm text-silver">
        Deux facturations séparées : la société digitale et le garage. Design, numéros et informations
        distincts.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <Link
          href="/facturation/dashboard"
          className="rounded-xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue/50"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-hi">Digital</p>
          <p className="mt-3 font-display text-2xl font-bold text-white">3G DIGITAL SOLUTIONS</p>
          <p className="mt-3 text-sm leading-relaxed text-silver">
            Devis et factures projets : sites, apps, branding, IT. Design bleu institutionnel.
          </p>
        </Link>
        <Link
          href="/facturation/garage"
          className="rounded-xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue/50"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-hi">Garage</p>
          <p className="mt-3 font-display text-2xl font-bold text-white">3G AUTO</p>
          <p className="mt-3 text-sm leading-relaxed text-silver">
            Devis et factures atelier : électronique, mécanique, carrosserie. Infos véhicule, design
            bleu / atelier.
          </p>
        </Link>
      </div>
    </div>
  );
}
