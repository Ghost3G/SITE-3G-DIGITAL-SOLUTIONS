'use client';

import { emptyLine } from '@/lib/billing/defaults';
import { computeTotals, formatMoney } from '@/lib/billing/calc';
import type { BillingDocument, CompanyProfile } from '@/lib/billing/types';

type Props = {
  doc: BillingDocument;
  company: CompanyProfile;
  onChange: (doc: BillingDocument) => void;
  readOnly?: boolean;
};

const emptyVehicle = {
  plate: '',
  brand: '',
  model: '',
  year: '',
  mileage: '',
  vin: '',
};

const fieldClass =
  'w-full rounded-md border border-white/12 bg-white/[0.04] px-3 py-2.5 text-sm text-white outline-none focus:border-blue disabled:opacity-60';

export function DocumentEditor({ doc, company, onChange, readOnly = false }: Props) {
  const garage = company.workspace === 'garage' || doc.workspace === 'garage';
  const accent = 'text-blue-hi';
  const totals = computeTotals(doc.items, doc.discountPercent, doc.taxPercent);

  function patch(partial: Partial<BillingDocument>) {
    if (readOnly) return;
    onChange({ ...doc, ...partial, updatedAt: new Date().toISOString() });
  }

  function patchClient(partial: Partial<BillingDocument['client']>) {
    patch({ client: { ...doc.client, ...partial } });
  }

  function patchItem(id: string, partial: Partial<BillingDocument['items'][number]>) {
    patch({
      items: doc.items.map((item) => (item.id === id ? { ...item, ...partial } : item)),
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${accent}`}>Document</p>
        <p className="mt-1 text-sm text-white/70">
          {doc.status === 'DRAFT'
            ? 'Brouillon — le numéro est attribué à l’émission'
            : `Statut : ${doc.status}`}
        </p>
      </div>

      <fieldset disabled={readOnly} className="contents">

      <section className="space-y-3 rounded-lg border border-white/10 bg-white/[0.03] p-4">
        <p className={`text-[11px] font-bold uppercase tracking-[0.14em] ${accent}`}>Document</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Type">
            <select
              value={doc.type}
              onChange={(e) => patch({ type: e.target.value as BillingDocument['type'] })}
              className={fieldClass}
            >
              <option value="PRO_FORMA">Pro forma / Devis</option>
              <option value="FACTURE">Facture</option>
            </select>
          </Field>
          <Field label="Devise">
            <select
              value={doc.currency}
              onChange={(e) => patch({ currency: e.target.value as BillingDocument['currency'] })}
              className={fieldClass}
            >
              <option value="USD">USD</option>
              <option value="CDF">CDF</option>
            </select>
          </Field>
          <Field label="Date">
            <input
              type="date"
              value={doc.date}
              onChange={(e) => patch({ date: e.target.value })}
              className={fieldClass}
            />
          </Field>
          <Field label="Validité (jours)">
            <input
              type="number"
              min={1}
              value={doc.validityDays}
              onChange={(e) => patch({ validityDays: Number(e.target.value) || 1 })}
              className={fieldClass}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Numéro">
              <input value={doc.number} readOnly className={fieldClass} />
            </Field>
          </div>
        </div>
      </section>

      <section className="space-y-3 rounded-lg border border-white/10 bg-white/[0.03] p-4">
        <p className={`text-[11px] font-bold uppercase tracking-[0.14em] ${accent}`}>
          Client / Destinataire
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Nom / Raison sociale">
            <input
              value={doc.client.name}
              onChange={(e) => patchClient({ name: e.target.value })}
              className={fieldClass}
            />
          </Field>
          <Field label="Contact">
            <input
              value={doc.client.contact}
              onChange={(e) => patchClient({ contact: e.target.value })}
              className={fieldClass}
            />
          </Field>
          <Field label="Téléphone">
            <input
              value={doc.client.phone}
              onChange={(e) => patchClient({ phone: e.target.value })}
              className={fieldClass}
            />
          </Field>
          <Field label="E-mail">
            <input
              type="email"
              value={doc.client.email}
              onChange={(e) => patchClient({ email: e.target.value })}
              className={fieldClass}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Adresse">
              <textarea
                rows={2}
                value={doc.client.address}
                onChange={(e) => patchClient({ address: e.target.value })}
                className={fieldClass}
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Référence client">
              <input
                value={doc.client.reference}
                onChange={(e) => patchClient({ reference: e.target.value })}
                className={fieldClass}
              />
            </Field>
          </div>
        </div>
      </section>

      {garage ? (
        <section className="space-y-3 rounded-lg border border-white/10 bg-white/[0.03] p-4">
          <p className={`text-[11px] font-bold uppercase tracking-[0.14em] ${accent}`}>Véhicule</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {(
              [
                ['plate', 'Plaque'],
                ['brand', 'Marque'],
                ['model', 'Modèle'],
                ['year', 'Année'],
                ['mileage', 'Kilométrage'],
                ['vin', 'N° châssis / VIN'],
              ] as const
            ).map(([key, label]) => (
              <Field key={key} label={label}>
                <input
                  value={(doc.vehicle || emptyVehicle)[key]}
                  onChange={(e) =>
                    patch({ vehicle: { ...(doc.vehicle || emptyVehicle), [key]: e.target.value } })
                  }
                  className={fieldClass}
                />
              </Field>
            ))}
            <div className="sm:col-span-2">
              <Field label="Type d’intervention">
                <select
                  value={doc.interventionType}
                  onChange={(e) => patch({ interventionType: e.target.value })}
                  className={fieldClass}
                >
                  <option value="Diagnostic / réparation">Diagnostic / réparation</option>
                  <option value="Électronique">Électronique</option>
                  <option value="Mécanique">Mécanique de pointe</option>
                  <option value="Carrosserie">Carrosserie</option>
                  <option value="Mixte">Mixte</option>
                </select>
              </Field>
            </div>
          </div>
        </section>
      ) : null}

      <section className="space-y-3 rounded-lg border border-white/10 bg-white/[0.03] p-4">
        <p className={`text-[11px] font-bold uppercase tracking-[0.14em] ${accent}`}>
          Objet du document
        </p>
        <textarea
          rows={3}
          value={doc.subject}
          onChange={(e) => patch({ subject: e.target.value })}
          className={fieldClass}
          placeholder={
            garage
              ? 'Ex. Diagnostic électronique + remplacement capteur ABS'
              : 'Ex. Développement site vitrine bilingue + hébergement'
          }
        />
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p className={`text-[11px] font-bold uppercase tracking-[0.14em] ${accent}`}>Lignes</p>
          <button
            type="button"
            onClick={() => patch({ items: [...doc.items, emptyLine()] })}
            className={`rounded-md border px-3 py-1.5 text-xs font-bold ${
              garage
                ? 'border-blue/40 text-blue-hi hover:bg-blue/10'
                : 'border-blue/40 text-blue-hi hover:bg-blue/10'
            }`}
          >
            + Ajouter une ligne
          </button>
        </div>

        {doc.items.map((item, index) => (
          <div key={item.id} className="space-y-3 rounded-lg border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-white/80">Ligne {String(index + 1).padStart(2, '0')}</p>
              {doc.items.length > 1 ? (
                <button
                  type="button"
                  onClick={() => patch({ items: doc.items.filter((i) => i.id !== item.id) })}
                  className="text-xs text-red-300 hover:text-red-200"
                >
                  Supprimer
                </button>
              ) : null}
            </div>
            <Field label="Désignation">
              <input
                value={item.designation}
                onChange={(e) => patchItem(item.id, { designation: e.target.value })}
                className={fieldClass}
              />
            </Field>
            <Field label="Spécifications">
              <textarea
                rows={2}
                value={item.specifications}
                onChange={(e) => patchItem(item.id, { specifications: e.target.value })}
                className={fieldClass}
              />
            </Field>
            <div className="grid grid-cols-3 gap-3">
              <Field label="Qté">
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  value={item.quantity}
                  onChange={(e) => patchItem(item.id, { quantity: Number(e.target.value) || 0 })}
                  className={fieldClass}
                />
              </Field>
              <Field label="Unité">
                <input
                  value={item.unit}
                  onChange={(e) => patchItem(item.id, { unit: e.target.value })}
                  className={fieldClass}
                />
              </Field>
              <Field label={`P.U. ${doc.currency}`}>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  value={item.unitPrice}
                  onChange={(e) => patchItem(item.id, { unitPrice: Number(e.target.value) || 0 })}
                  className={fieldClass}
                />
              </Field>
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-3 rounded-lg border border-white/10 bg-white/[0.03] p-4">
        <p className={`text-[11px] font-bold uppercase tracking-[0.14em] ${accent}`}>
          Totaux & conditions
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Remise (%)">
            <input
              type="number"
              min={0}
              max={100}
              value={doc.discountPercent}
              onChange={(e) => patch({ discountPercent: Number(e.target.value) || 0 })}
              className={fieldClass}
            />
          </Field>
          <Field label={`${doc.taxName || 'Taxe'} (%)`}>
            <input
              type="number"
              min={0}
              max={100}
              value={doc.taxPercent}
              onChange={(e) => patch({ taxPercent: Number(e.target.value) || 0 })}
              className={fieldClass}
            />
          </Field>
          <Field label="Conditions de paiement">
            <input
              value={doc.paymentTerms}
              onChange={(e) => patch({ paymentTerms: e.target.value })}
              className={fieldClass}
            />
          </Field>
          <Field label="Délai d’exécution">
            <input
              value={doc.executionDelay}
              onChange={(e) => patch({ executionDelay: e.target.value })}
              className={fieldClass}
            />
          </Field>
        </div>
        <Field label="Notes">
          <textarea
            rows={2}
            value={doc.notes}
            onChange={(e) => patch({ notes: e.target.value })}
            className={fieldClass}
          />
        </Field>
        <p className="text-sm font-semibold text-white">
          Total : {formatMoney(totals.total, doc.currency)}
        </p>
      </section>
      </fieldset>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-white/50">{label}</span>
      {children}
    </label>
  );
}
