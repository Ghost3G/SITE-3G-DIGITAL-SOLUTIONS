'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { Link, useRouter } from '@/i18n/navigation';
import { DocumentEditor } from '@/components/billing/document-editor';
import { DocumentPreview } from '@/components/billing/document-preview';
import { profileFor } from '@/lib/billing/defaults';
import { formatDisplayDate, formatMoney, computeTotals } from '@/lib/billing/calc';
import type { BillingWorkspace as WorkspaceId } from '@/lib/billing/types';
import {
  convertDocument,
  createLocalDraft,
  fetchCompanySettings,
  fetchProfile,
  issueDocument,
  listDocuments,
  logoutApi,
  saveCompanySettings,
  saveDocument,
} from '@/lib/billing/api';
import type { BillingDocument, CompanyProfile } from '@/lib/billing/types';

type View = 'editor' | 'history' | 'settings';

export function BillingWorkspace({ workspace = 'digital' }: { workspace?: WorkspaceId }) {
  const router = useRouter();
  const garage = workspace === 'garage';
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<View>('editor');
  const [company, setCompany] = useState<CompanyProfile>(profileFor(workspace));
  const [history, setHistory] = useState<BillingDocument[]>([]);
  const [doc, setDoc] = useState<BillingDocument | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function boot() {
      try {
        await fetchProfile();
        const [profile, docs] = await Promise.all([
          fetchCompanySettings(workspace),
          listDocuments(workspace),
        ]);
        if (cancelled) return;
        setCompany(profile);
        setHistory(docs);
        setDoc(createLocalDraft('PRO_FORMA', profile));
        setReady(true);
      } catch {
        if (cancelled) return;
        await logoutApi();
        router.replace('/facturation');
      }
    }

    void boot();
    return () => {
      cancelled = true;
    };
  }, [router, workspace]);

  const totals = useMemo(
    () => (doc ? computeTotals(doc.items, doc.discountPercent, doc.taxPercent) : null),
    [doc],
  );

  function flash(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  }

  function newDoc(type: BillingDocument['type']) {
    setDoc(createLocalDraft(type, company));
    setView('editor');
    flash(type === 'FACTURE' ? 'Nouvelle facture' : 'Nouveau pro forma');
  }

  async function saveDoc() {
    if (!doc || busy) return;
    setBusy(true);
    try {
      const saved = await saveDocument(doc);
      setDoc(saved);
      setHistory(await listDocuments(workspace));
      flash('Document enregistré sur le serveur');
    } catch (error) {
      flash(error instanceof Error ? error.message : 'Échec de l’enregistrement');
    } finally {
      setBusy(false);
    }
  }

  async function issueDoc() {
    if (!doc || busy) return;
    setBusy(true);
    try {
      const persisted = /^\d+$/.test(doc.id) ? doc : await saveDocument(doc);
      const issued = await issueDocument(persisted.id);
      setDoc(issued);
      setHistory(await listDocuments(workspace));
      flash(`Émis : ${issued.number}`);
    } catch (error) {
      flash(error instanceof Error ? error.message : 'Échec de l’émission');
    } finally {
      setBusy(false);
    }
  }

  async function convertDoc() {
    if (!doc || busy || doc.type !== 'PRO_FORMA' || doc.status !== 'ISSUED') return;
    setBusy(true);
    try {
      const invoice = await convertDocument(doc.id);
      setDoc(invoice);
      setHistory(await listDocuments(workspace));
      setView('editor');
      flash('Pro forma converti en facture (brouillon)');
    } catch (error) {
      flash(error instanceof Error ? error.message : 'Conversion impossible');
    } finally {
      setBusy(false);
    }
  }

  function exportPdf() {
    window.print();
  }

  function openDoc(item: BillingDocument) {
    setDoc(item);
    setView('editor');
  }

  async function logout() {
    await logoutApi();
    router.replace('/facturation');
  }

  async function persistSettings() {
    setBusy(true);
    try {
      await saveCompanySettings(company);
      flash('Paramètres synchronisés');
      setView('editor');
    } catch (error) {
      flash(error instanceof Error ? error.message : 'Échec des paramètres');
    } finally {
      setBusy(false);
    }
  }

  if (!ready || !doc) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#15181b] text-silver">
        Chargement de l’espace facturation…
      </div>
    );
  }

  return (
    <div className={`billing-app min-h-screen text-white ${garage ? 'bg-[#0b1220]' : 'bg-[#15181b]'}`}>
      <header
        className={`sticky top-0 z-40 border-b border-white/10 backdrop-blur ${
          garage ? 'bg-[#0c1424]/95' : 'bg-[#12151a]/95'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 lg:px-6">
          <div className="flex items-center gap-3">
            {garage ? (
              <img src="/brand/logo-3g-auto.png" alt="3G AUTO" className="h-10 w-auto" />
            ) : (
              <Image
                src="/brand/logo-3g-on-dark.png"
                alt="3G DIGITAL SOLUTIONS"
                width={120}
                height={74}
                className="h-10 w-auto"
                priority
              />
            )}
            <div className="hidden sm:block">
              <p
                className={`text-[10px] font-bold uppercase tracking-[0.18em] ${
                  garage ? 'text-blue-hi' : 'text-blue-hi'
                }`}
              >
                {garage ? 'Facturation garage' : 'Facturation'}
              </p>
              <p className="text-xs text-white/50">
                {garage ? '3G AUTO · Atelier' : 'Serveur · 3G DIGITAL SOLUTIONS'}
              </p>
            </div>
            <Link
              href="/facturation/espace"
              className="ml-2 hidden rounded-md border border-white/15 px-2.5 py-1.5 text-[11px] font-bold text-white/80 hover:border-white/30 sm:inline-flex"
            >
              Espaces
            </Link>
            <button
              type="button"
              onClick={() =>
                router.push(garage ? '/facturation/dashboard' : '/facturation/garage')
              }
              className="hidden rounded-md border border-white/15 px-2.5 py-1.5 text-[11px] font-bold text-white/80 hover:border-white/30 sm:inline-flex"
            >
              {garage ? 'Espace digital' : 'Espace garage'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Action garage={garage} onClick={() => newDoc('PRO_FORMA')}>
              + Devis
            </Action>
            <Action garage={garage} onClick={() => newDoc('FACTURE')}>
              + Facture
            </Action>
            <Action garage={garage} onClick={() => setView('history')} active={view === 'history'}>
              Historique
              <span className="ml-1 rounded bg-white/10 px-1.5 py-0.5 text-[10px]">
                {history.length}
              </span>
            </Action>
            <Action garage={garage} onClick={() => setView('settings')} active={view === 'settings'}>
              Paramètres
            </Action>
            <Action
              garage={garage}
              onClick={() => void saveDoc()}
              disabled={busy || doc.status !== 'DRAFT'}
            >
              Enregistrer
            </Action>
            {doc.status === 'DRAFT' ? (
              <Action garage={garage} onClick={() => void issueDoc()} disabled={busy}>
                Émettre
              </Action>
            ) : null}
            {doc.type === 'PRO_FORMA' && doc.status === 'ISSUED' ? (
              <Action garage={garage} onClick={() => void convertDoc()} disabled={busy}>
                → Facture
              </Action>
            ) : null}
            <button
              type="button"
              onClick={exportPdf}
              className={`rounded-md px-3 py-2 text-xs font-bold transition ${
                garage
                  ? 'bg-blue text-white hover:bg-blue-hi'
                  : 'bg-[#19a9d6] text-[#0b1220] hover:bg-[#46c3ea]'
              }`}
            >
              Exporter en PDF
            </button>
            <Action garage={garage} onClick={() => void logout()}>
              Quitter
            </Action>
          </div>
        </div>
      </header>

      {toast ? (
        <div
          className={`fixed right-4 top-20 z-50 rounded-md px-4 py-2 text-sm font-semibold shadow-lg ${
            garage ? 'bg-blue text-white' : 'bg-blue'
          }`}
        >
          {toast}
        </div>
      ) : null}

      {view === 'editor' ? (
        <div className="grid lg:grid-cols-[420px_1fr]">
          <aside className="max-h-[calc(100vh-64px)] overflow-y-auto border-r border-white/10 p-4 lg:p-5">
            <DocumentEditor
              doc={doc}
              company={company}
              onChange={setDoc}
              readOnly={doc.status !== 'DRAFT'}
            />
          </aside>
          <section
            className={`max-h-[calc(100vh-64px)] overflow-y-auto p-4 lg:p-8 ${
              garage ? 'bg-[#0a101c]' : 'bg-[#0f1216]'
            }`}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white/50">
              <p>
                Aperçu A4 · {doc.type === 'FACTURE' ? 'Facture' : 'Pro forma'} · {doc.number} ·{' '}
                {doc.status}
              </p>
              {totals ? (
                <p className={`font-semibold ${garage ? 'text-blue-hi' : 'text-blue-hi'}`}>
                  {formatMoney(totals.total, doc.currency)}
                </p>
              ) : null}
            </div>
            <DocumentPreview doc={doc} company={company} />
          </section>
        </div>
      ) : null}

      {view === 'history' ? (
        <div className="mx-auto max-w-5xl px-4 py-8">
          <h1 className="font-display text-2xl font-bold">Historique</h1>
          <p className="mt-2 text-sm text-white/60">Documents synchronisés avec le serveur.</p>
          <div className="mt-6 space-y-3">
            {history.length === 0 ? (
              <p className="rounded-lg border border-white/10 p-6 text-sm text-white/50">
                Aucun document pour le moment.
              </p>
            ) : (
              history.map((item) => {
                const t = computeTotals(item.items, item.discountPercent, item.taxPercent);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openDoc(item)}
                    className={`flex w-full flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-4 text-left ${
                      garage ? 'hover:border-blue/40' : 'hover:border-blue/40'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold">
                        {item.type === 'FACTURE' ? 'Facture' : 'Pro forma'} · {item.number}
                      </p>
                      <p className="mt-1 text-xs text-white/50">
                        {item.client.name || 'Client non renseigné'} · {formatDisplayDate(item.date)}{' '}
                        · {item.status}
                      </p>
                    </div>
                    <p className={`text-sm font-semibold ${garage ? 'text-blue-hi' : 'text-blue-hi'}`}>
                      {formatMoney(t.total, item.currency)}
                    </p>
                  </button>
                );
              })
            )}
          </div>
        </div>
      ) : null}

      {view === 'settings' ? (
        <div className="mx-auto max-w-2xl px-4 py-8">
          <h1 className="font-display text-2xl font-bold">
            {garage ? 'Paramètres garage' : 'Paramètres entreprise'}
          </h1>
          <div className="mt-6 space-y-4 rounded-lg border border-white/10 bg-white/[0.03] p-5">
            {(
              [
                ['companyName', 'Nom commercial'],
                ['legalName', 'Raison sociale'],
                ['address', 'Adresse'],
                ['phone', 'Téléphone'],
                ['email', 'E-mail'],
                ['tagline', 'Slogan'],
                ['activity', 'Activité'],
                ['validatorName', 'Signataire'],
                ['rccm', 'RCCM'],
                ['idNat', 'ID.NAT'],
                ['taxId', 'N° IMPÔT'],
                ['invoicePrefix', 'Préfixe facture'],
                ['proformaPrefix', 'Préfixe pro forma'],
                ['bankName', 'Banque'],
                ['bankAccount', 'N° de compte'],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="block space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-white/50">
                  {label}
                </span>
                <input
                  value={company[key]}
                  onChange={(e) => setCompany({ ...company, [key]: e.target.value })}
                  className="w-full rounded-md border border-white/12 bg-white/[0.04] px-3 py-2.5 text-sm text-white outline-none focus:border-blue"
                />
              </label>
            ))}
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-white/50">
                  Devise par défaut
                </span>
                <select
                  value={company.defaultCurrency}
                  onChange={(e) =>
                    setCompany({
                      ...company,
                      defaultCurrency: e.target.value as CompanyProfile['defaultCurrency'],
                    })
                  }
                  className="w-full rounded-md border border-white/12 bg-white/[0.04] px-3 py-2.5 text-sm text-white outline-none focus:border-blue"
                >
                  <option value="USD">USD</option>
                  <option value="CDF">CDF</option>
                </select>
              </label>
              <label className="block space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-white/50">
                  TVA par défaut (%)
                </span>
                <input
                  type="number"
                  value={company.defaultTaxPercent}
                  onChange={(e) =>
                    setCompany({ ...company, defaultTaxPercent: Number(e.target.value) || 0 })
                  }
                  className="w-full rounded-md border border-white/12 bg-white/[0.04] px-3 py-2.5 text-sm text-white outline-none focus:border-blue"
                />
              </label>
            </div>
            <button
              type="button"
              disabled={busy}
              onClick={() => void persistSettings()}
              className={`rounded-md px-4 py-2.5 text-sm font-bold text-white disabled:opacity-60 ${
                garage ? 'bg-blue hover:bg-blue-hi' : 'bg-blue hover:bg-blue-hi'
              }`}
            >
              Enregistrer les paramètres
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Action({
  children,
  onClick,
  active,
  disabled,
  garage,
}: {
  children: React.ReactNode;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  garage?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`rounded-md border px-3 py-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
        active
          ? garage
            ? 'border-blue/50 bg-blue/15 text-blue-hi'
            : 'border-blue/50 bg-blue/15 text-blue-hi'
          : 'border-white/12 text-white/80 hover:border-white/25 hover:bg-white/5'
      }`}
    >
      {children}
    </button>
  );
}
