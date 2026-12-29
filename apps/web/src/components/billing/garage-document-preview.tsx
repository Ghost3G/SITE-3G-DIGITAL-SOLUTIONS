import {
  addDaysISO,
  computeTotals,
  formatDisplayDate,
  formatMoney,
  lineTotal,
} from '@/lib/billing/calc';
import { garageHeaderCars, garageLetterheadBrands } from '@/lib/garage';
import type { BillingDocument, CompanyProfile } from '@/lib/billing/types';

type Props = {
  doc: BillingDocument;
  company: CompanyProfile;
};

export function GarageDocumentPreview({ doc, company }: Props) {
  const totals = computeTotals(doc.items, doc.discountPercent, doc.taxPercent);
  const title = doc.type === 'FACTURE' ? 'FACTURE ATELIER' : 'DEVIS ATELIER';
  const validUntil = addDaysISO(doc.date, doc.validityDays);
  const vehicle = doc.vehicle || {
    plate: '',
    brand: '',
    model: '',
    year: '',
    mileage: '',
    vin: '',
  };

  return (
    <article
      id="billing-preview"
      className="billing-sheet mx-auto w-full max-w-[820px] overflow-hidden bg-[#f4f1ea] text-[#1c1917] shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
    >
      <header className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: '612 / 188' }}>
        <svg
          viewBox="0 0 612 188"
          className="absolute inset-0 h-full w-full"
          aria-hidden
          preserveAspectRatio="none"
        >
          <path
            fill="#050505"
            d="M -141.74 317.57 L -141.74 -5.75 L 1143.48 -5.75 L 1143.48 143.69 C 1143.48 143.69 380.1 -11.18 -141.74 317.57 Z"
          />
          <path
            fill="#2563eb"
            d="M -141.74 317.57 L -141.74 -5.75 L 1143.48 -5.75 L 1143.48 35 C 353.13 -41.07 -141.74 317.57 -141.74 317.57 Z"
          />
          <path
            fill="#08080c"
            d="M -141.74 293.11 L -141.74 -5.75 L 398.75 -5.75 C 86.3 62.18 -141.74 293.11 -141.74 293.11 Z"
          />
        </svg>
        {garageHeaderCars.map((car) => (
          <img
            key={car.src}
            src={car.src}
            alt={car.alt}
            className="absolute object-contain"
            style={{
              left: car.left,
              top: car.top,
              width: car.width,
              height: car.height,
              zIndex: car.zIndex,
            }}
          />
        ))}
        <div className="absolute left-[2.1%] top-0 z-10 flex h-[62%] w-[23.8%] flex-col items-center justify-center rounded-b-[18px] bg-white px-2 pb-2 pt-1">
          <img src="/brand/logo-3g-auto-light.png" alt="3G AUTO" className="h-[62%] w-auto max-w-full object-contain" />
        </div>
        <p className="absolute left-[3.2%] top-[64.8%] z-10 text-[8px] font-bold uppercase tracking-[0.12em] text-white sm:text-[9px]">
          Garage automobile
        </p>
      </header>

      <div className="px-8 py-8 sm:px-10">
        <div className="mb-6 flex items-end justify-between gap-4 border-b border-[#e7e0d4] pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1d4ed8]">
              {company.companyName}
            </p>
            <p className="mt-1 text-sm text-[#57534e]">{company.activity || company.tagline}</p>
          </div>
          <div className="text-right">
            <p className="font-display text-2xl font-black tracking-tight text-[#1d4ed8]">{title}</p>
            <p className="mt-1 text-xs text-[#57534e]">
              N° <span className="font-semibold text-[#1c1917]">{doc.number}</span>
            </p>
            <p className="text-xs text-[#57534e]">
              Date {formatDisplayDate(doc.date)} · Validité {doc.validityDays} j
              {doc.type === 'PRO_FORMA' ? ` · jusqu’au ${formatDisplayDate(validUntil)}` : ''}
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="border border-[#e7e0d4] bg-white p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Atelier</p>
            <p className="mt-2 text-sm font-bold">{company.companyName}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#57534e]">{company.address}</p>
            {company.phone.split(/\s*\/\s*/).map((phone) => (
              <p key={phone} className="mt-0.5 text-xs text-[#57534e]">
                {phone}
              </p>
            ))}
            <p className="text-xs text-[#57534e]">{company.email}</p>
            <div className="mt-2 space-y-0.5 text-[11px] text-[#78716c]">
              <p>RCCM : {company.rccm}</p>
              <p>ID.NAT : {company.idNat}</p>
              <p>N° IMPÔT : {company.taxId}</p>
            </div>
          </div>
          <div className="border border-[#e7e0d4] bg-white p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Client</p>
            <p className="mt-2 text-sm font-bold">{doc.client.name || '—'}</p>
            <p className="mt-1 text-xs text-[#57534e]">{doc.client.contact || '—'}</p>
            <p className="text-xs text-[#57534e]">{doc.client.phone || '—'}</p>
            <p className="text-xs text-[#57534e]">{doc.client.email || '—'}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#57534e]">{doc.client.address || '—'}</p>
          </div>
        </div>

        <div className="mt-5 border border-[#0f172a] bg-[#0f172a] p-4 text-white">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#60a5fa]">Véhicule</p>
          <div className="mt-3 grid gap-2 text-xs sm:grid-cols-3">
            <p>
              Plaque : <span className="font-semibold">{vehicle.plate || '—'}</span>
            </p>
            <p>
              Marque : <span className="font-semibold">{vehicle.brand || '—'}</span>
            </p>
            <p>
              Modèle : <span className="font-semibold">{vehicle.model || '—'}</span>
            </p>
            <p>
              Année : <span className="font-semibold">{vehicle.year || '—'}</span>
            </p>
            <p>
              Km : <span className="font-semibold">{vehicle.mileage || '—'}</span>
            </p>
            <p>
              VIN : <span className="font-semibold">{vehicle.vin || '—'}</span>
            </p>
          </div>
          {doc.interventionType ? (
            <p className="mt-3 text-xs text-white/80">
              Intervention : <span className="font-semibold text-white">{doc.interventionType}</span>
            </p>
          ) : null}
        </div>

        {doc.subject ? (
          <div className="mt-5 bg-white px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#78716c]">Objet</p>
            <p className="mt-1 text-sm font-medium">{doc.subject}</p>
          </div>
        ) : null}

        <div className="mt-6 overflow-hidden border border-[#e7e0d4] bg-white">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="bg-[#1d4ed8] text-white">
                <th className="px-3 py-3 font-semibold">#</th>
                <th className="px-3 py-3 font-semibold">Prestation / pièce</th>
                <th className="px-3 py-3 font-semibold">Qté</th>
                <th className="px-3 py-3 font-semibold">Unité</th>
                <th className="px-3 py-3 font-semibold">P.U. ({doc.currency})</th>
                <th className="px-3 py-3 font-semibold">Total ({doc.currency})</th>
              </tr>
            </thead>
            <tbody>
              {doc.items.filter((i) => i.designation.trim()).length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-3 py-8 text-center text-[#a8a29e]">
                    Ajoutez une ligne atelier
                  </td>
                </tr>
              ) : (
                doc.items
                  .filter((i) => i.designation.trim())
                  .map((item, index) => (
                    <tr key={item.id} className="border-t border-[#e7e0d4] align-top">
                      <td className="px-3 py-3 text-[#78716c]">{String(index + 1).padStart(2, '0')}</td>
                      <td className="px-3 py-3">
                        <p className="font-semibold">{item.designation}</p>
                        {item.specifications ? (
                          <p className="mt-1 whitespace-pre-wrap text-[#57534e]">{item.specifications}</p>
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
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">
              Conditions atelier
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-[#57534e]">
              <li>Paiement : {doc.paymentTerms}</li>
              <li>Délai : {doc.executionDelay}</li>
              <li>Validité : {doc.validityDays} jours</li>
              {company.bankAccount ? (
                <li>
                  Compte : {company.bankName || 'Equity Bank'} · {company.bankAccount}
                </li>
              ) : null}
              {doc.notes ? <li>{doc.notes}</li> : null}
            </ul>
          </div>
          <div className="border border-[#e7e0d4] bg-white p-4 text-sm">
            <Row label="Sous-total" value={formatMoney(totals.subtotal, doc.currency)} />
            <Row label={`Remise (${doc.discountPercent}%)`} value={formatMoney(totals.discount, doc.currency)} />
            <Row
              label={`${doc.taxName || 'Taxes'} (${doc.taxPercent}%)`}
              value={formatMoney(totals.tax, doc.currency)}
            />
            <div className="mt-3 bg-[#1d4ed8] px-3 py-3 text-white">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em]">Total atelier</span>
                <span className="font-display text-lg font-bold">
                  {formatMoney(totals.total, doc.currency)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="min-h-32 border border-dashed border-[#d6d3d1] bg-white p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#78716c]">
              Accord client
            </p>
            <p className="mt-12 text-xs text-[#a8a29e]">Signature &amp; date</p>
          </div>
          <div className="min-h-32 border border-dashed border-[#d6d3d1] bg-white p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#78716c]">
              Validation atelier
            </p>
            <p className="mt-2 text-sm font-semibold">{company.validatorName}</p>
            <p className="mt-10 text-xs text-[#a8a29e]">Cachet &amp; signature</p>
          </div>
        </div>
      </div>

      <footer className="bg-white px-8 pb-6 pt-4 sm:px-10">
        <div className="space-y-1.5 text-[11px] font-semibold text-[#222]">
          <p className="flex items-center gap-2">
            <PhoneIcon />
            {company.phone}
          </p>
          <p className="flex items-center gap-2">
            <MailIcon />
            {company.email}
          </p>
          <p className="flex items-center gap-2">
            <PinIcon />
            {company.address}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap items-end justify-center gap-x-3 gap-y-2">
          {garageLetterheadBrands.map((brand) => (
            <img
              key={brand.src}
              src={brand.src}
              alt={brand.name}
              className="h-7 w-auto max-w-[52px] object-contain"
            />
          ))}
        </div>
        <p className="mx-auto mt-4 w-fit rounded-full bg-[#2563eb] px-5 py-1.5 text-center text-[10px] font-bold uppercase tracking-[0.04em] text-white">
          RCCM : {company.rccm} ID.NAT. {company.idNat} N° IMPOT : {company.taxId}
        </p>
      </footer>
    </article>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3 w-3 shrink-0" aria-hidden>
      <path
        fill="currentColor"
        d="M3.2 1.6c.4-.4 1-.4 1.4 0l1.5 1.5c.4.4.4 1 0 1.4L5.4 5.2c.7 1.5 1.9 2.7 3.4 3.4l.7-.7c.4-.4 1-.4 1.4 0l1.5 1.5c.4.4.4 1 0 1.4l-.9.9c-.5.5-1.2.7-1.9.5C6.3 11.3 3.7 8.7 2.8 5.4c-.2-.7 0-1.4.5-1.9l-.1.1Z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3 w-3 shrink-0" aria-hidden>
      <path
        fill="currentColor"
        d="M1.5 3.5h13v9h-13v-9Zm1.2 1 5.3 3.6L13.3 4.5H2.7Zm10.3 1.6L8.3 9.5 3 6.1V11h10V6.1Z"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3 w-3 shrink-0" aria-hidden>
      <path
        fill="currentColor"
        d="M8 1.4A4.1 4.1 0 0 0 3.9 5.5c0 3.1 4.1 8.1 4.1 8.1s4.1-5 4.1-8.1A4.1 4.1 0 0 0 8 1.4Zm0 5.6A1.5 1.5 0 1 1 8 4a1.5 1.5 0 0 1 0 3Z"
      />
    </svg>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1 text-xs">
      <span className="text-[#78716c]">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
