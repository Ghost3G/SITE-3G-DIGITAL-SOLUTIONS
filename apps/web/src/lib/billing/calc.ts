import type { LineItem } from './types';

export function lineTotal(item: LineItem) {
  return round2(Number(item.quantity || 0) * Number(item.unitPrice || 0));
}

export function computeTotals(
  items: LineItem[],
  discountPercent: number,
  taxPercent: number,
) {
  const subtotal = round2(items.reduce((sum, item) => sum + lineTotal(item), 0));
  const discount = round2(subtotal * (Number(discountPercent || 0) / 100));
  const taxable = round2(subtotal - discount);
  const tax = round2(taxable * (Number(taxPercent || 0) / 100));
  const total = round2(taxable + tax);
  return { subtotal, discount, tax, total };
}

export function round2(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatMoney(value: number, currency: string) {
  return `${value.toLocaleString('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${currency}`;
}

export function todayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function formatDisplayDate(iso: string) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

export function addDaysISO(iso: string, days: number) {
  const date = new Date(`${iso}T12:00:00`);
  date.setDate(date.getDate() + days);
  return todayLike(date);
}

function todayLike(d: Date) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function makeNumber(prefix: string, dateISO: string, seq: number) {
  const compact = dateISO.replaceAll('-', '').slice(2);
  return `${prefix}-${compact}-${String(seq).padStart(4, '0')}`;
}

export function uid(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}
