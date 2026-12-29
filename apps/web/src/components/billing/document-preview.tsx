import Image from 'next/image';
import {
  addDaysISO,
  computeTotals,
  formatDisplayDate,
  formatMoney,
  lineTotal,
} from '@/lib/billing/calc';
import type { BillingDocument, CompanyProfile } from '@/lib/billing/types';
import { GarageDocumentPreview } from '@/components/billing/garage-document-preview';

type Props = {
  doc: BillingDocument;
  company: CompanyProfile;
};

export function DocumentPreview({ doc, company }: Props) {
  if (company.workspace === 'garage' || doc.workspace === 'garage') {
    return <GarageDocumentPreview doc={doc} company={company} />;
  }
  const totals = computeTotals(doc.items, doc.discountPercent, doc.taxPercent);
  const title = doc.type === 'FACTURE' ? 'FACTURE' : 'PRO FORMA';
  const subtitle = doc.type === 'FACTURE' ? 'DOCUMENT COMMERCIAL' : 'OFFRE COMMERCIALE';
  const validUntil = addDaysISO(doc.date, doc.validityDays);

  return (
    <article
      id="billing-preview"
      className="billing-sheet mx-auto w-full max-w-[820px] bg-white text-[#1a1d21] shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
    >
      <div className="px-8 py-8 sm:px-10">
        <header className="flex items-start justify-between gap-6 border-b border-[#e6eaef] pb-6">
          <div className="flex items-start gap-3">
            <Image
              src="/brand/logo-3g-on-light.png"
              alt={company.companyName}
              width={120}
              height={74}
              className="h-14 w-auto"
            />
          </div>
          <div className="text-right">
            <p className="font-display text-3xl font-black tracking-tight text-[#0f172a]">{title}</p>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563eb]">
              {subtitle}
            </p>
            <p className="mt-3 text-xs text-[#64748b]">
              N° <span className="font-semibold text-[#0f172a]">{doc.number}</span>
            </p>
            <p className="text-xs text-[#64748b]">
              Date {formatDisplayDate(doc.date)} · Validité {doc.validityDays} j
              {doc.type === 'PRO_FORMA' ? ` · jusqu’au ${formatDisplayDate(validUntil)}` : ''}
            </p>
          </div>
        </header>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-md border border-[#e6eaef] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#2563eb]">Émis par</p>
            <p className="mt-2 text-sm font-bold">{company.legalName}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#64748b]">{company.address}</p>
            {company.phone.split(/\s*\/\s*/).map((phone) => (
              <p key={phone} className="mt-0.5 text-xs text-[#64748b]">
                {phone}
              </p>
            ))}
            <p className="text-xs text-[#64748b]">{company.email}</p>
            <div className="mt-2 space-y-0.5 text-[11px] leading-relaxed text-[#64748b]">
              <p>RCCM : {company.rccm}</p>
              <p>ID.NAT : {company.idNat}</p>
              <p>N° IMPÔT : {company.taxId}</p>
            </div>
          </div>
          <div className="rounded-md border border-[#e6eaef] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#2563eb]">
              Client / Destinataire
            </p>
            <p className="mt-2 text-sm font-bold">{doc.client.name || '—'}</p>
            <p className="mt-1 text-xs text-[#64748b]">{doc.client.contact || 'Contact non renseigné'}</p>
            <p className="text-xs text-[#64748b]">{doc.client.phone || '—'}</p>
            <p className="text-xs text-[#64748b]">{doc.client.email || '—'}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#64748b]">
              {doc.client.address || 'Adresse non renseignée'}
            </p>
            {doc.client.reference ? (
              <p className="mt-2 text-xs text-[#64748b]">Réf. client : {doc.client.reference}</p>
            ) : null}
          </div>
        </div>

        {doc.subject ? (
          <div className="mt-5 rounded-md bg-[#f8fafc] px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748b]">Objet</p>
            <p className="mt-1 text-sm font-medium text-[#0f172a]">{doc.subject}</p>
          </div>
        ) : null}

        <div className="mt-6 overflow-hidden rounded-md border border-[#e6eaef]">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="bg-[#0f172a] text-white">
                <th className="px-3 py-3 font-semibold">#</th>
                <th className="px-3 py-3 font-semibold">Désignation / Spécifications</th>
                <th className="px-3 py-3 font-semibold">Qté</th>
                <th className="px-3 py-3 font-semibold">Unité</th>
                <th className="px-3 py-3 font-semibold">P.U. ({doc.currency})</th>
                <th className="px-3 py-3 font-semibold">Total ({doc.currency})</th>
              </tr>
            </thead>
            <tbody>
              {doc.items.filter((i) => i.designation.trim()).length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-3 py-8 text-center text-[#94a3b8]">
                    Ajoutez une ligne dans l’éditeur
                  </td>
                </tr>
              ) : (
                doc.items
                  .filter((i) => i.designation.trim())
                  .map((item, index) => (
                    <tr key={item.id} className="border-t border-[#e6eaef] align-top">
                      <td className="px-3 py-3 text-[#64748b]">{String(index + 1).padStart(2, '0')}</td>
                      <td className="px-3 py-3">
                        <p className="font-semibold text-[#0f172a]">{item.designation}</p>
                        {item.specifications ? (
                          <p className="mt-1 whitespace-pre-wrap text-[#64748b]">{item.specifications}</p>
                        ) : null}
                      </td>
                      <td className="px-3 py-3">{item.quantity}</td>
                      <td className="px-3 py-3">{item.unit}</td>
                      <td className="px-3 py-3">{formatMoney(item.unitPrice, doc.currency)}</td>
                      <td className="px-3 py-3 font-semibold">
                        {formatMoney(lineTotal(item), doc.currency)}
                      </td>
                    </tr>
                  ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#2563eb]">
              Conditions commerciales
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-[#475569]">
              <li>Paiement : {doc.paymentTerms}</li>
              <li>Délai d’exécution : {doc.executionDelay}</li>
              <li>Validité de l’offre : {doc.validityDays} jours</li>
              {company.bankName || company.bankAccount ? (
                <li>
                  Compte bancaire : {company.bankName || 'Equity Bank'}
                  {company.bankAccount ? ` · ${company.bankAccount}` : null}
                </li>
              ) : null}
              {doc.notes ? <li>{doc.notes}</li> : null}
            </ul>
          </div>

          <div className="rounded-md border border-[#e6eaef] p-4 text-sm">
            <Row label="Sous-total" value={formatMoney(totals.subtotal, doc.currency)} />
            <Row label={`Remise (${doc.discountPercent}%)`} value={formatMoney(totals.discount, doc.currency)} />
            <Row
              label={`${doc.taxName || 'Taxes'} (${doc.taxPercent}%)`}
              value={formatMoney(totals.tax, doc.currency)}
            />
            <div className="mt-3 rounded-md bg-[#2563eb] px-3 py-3 text-white">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em]">Total à payer</span>
                <span className="font-display text-lg font-bold">
                  {formatMoney(totals.total, doc.currency)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="min-h-36 rounded-md border border-dashed border-[#cbd5e1] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748b]">
              Accord du client
            </p>
            <p className="mt-12 text-xs text-[#94a3b8]">Signature &amp; date</p>
          </div>
          <div className="relative min-h-36 overflow-hidden rounded-md border border-dashed border-[#cbd5e1] p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748b]">
              Validation 3G
            </p>
            <p className="mt-2 text-sm font-semibold text-[#0f172a]">{company.validatorName}</p>
            <div className="relative mt-2 flex min-h-[7.5rem] items-end justify-between gap-2">
              <Image
                src="/brand/signature-kota.png"
                alt="Signature KOTA"
                width={180}
                height={90}
                className="relative z-10 h-16 w-auto object-contain object-left sm:h-[4.5rem]"
              />
              <Image
                src="/brand/cachet-3g-humide.png"
                alt="Cachet 3G DIGITAL SOLUTIONS"
                width={120}
                height={120}
                className="absolute -bottom-1 right-0 z-0 h-[6.5rem] w-[6.5rem] rotate-[-8deg] object-contain opacity-90 mix-blend-multiply"
              />
            </div>
          </div>
        </div>

        <footer className="mt-8 border-t border-[#e6eaef] pt-4 text-center text-[10px] leading-relaxed text-[#94a3b8]">
          <p className="font-semibold text-[#64748b]">{company.legalName}</p>
          <p>{company.tagline}</p>
          <p>
            {company.phone} · {company.email} · {company.address}
          </p>
          <p>
            RCCM : {company.rccm} · ID.NAT : {company.idNat} · N° IMPÔT : {company.taxId}
          </p>
          {company.bankAccount ? (
            <p>
              {company.bankName || 'Equity Bank'} · Compte {company.bankAccount}
            </p>
          ) : null}
        </footer>
      </div>
    </article>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1 text-xs">
      <span className="text-[#64748b]">{label}</span>
      <span className="font-semibold text-[#0f172a]">{value}</span>
    </div>
  );
}
