import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { company } from '@/lib/company';
import {
  DOC_MIME,
  industrialCategories,
  MAX_DOC_BYTES,
  MAX_DOCS,
  MAX_PHOTO_BYTES,
  MAX_PHOTOS,
  machineStatuses,
  PHOTO_MIME,
  urgencyLevels,
} from '@/lib/industrial';

export const runtime = 'nodejs';

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 4;
const hits = new Map<string, number[]>();

function clientIp(request: Request) {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function clean(value: FormDataEntryValue | null, max: number) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function safeName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]+/g, '_').slice(0, 80) || 'file';
}

async function saveFiles(dir: string, files: File[], allowed: readonly string[], maxBytes: number) {
  const saved: string[] = [];
  for (const [index, file] of files.entries()) {
    if (!allowed.includes(file.type) || file.size <= 0 || file.size > maxBytes) {
      throw new Error('invalid_file');
    }
    const filename = `${String(index + 1).padStart(2, '0')}-${safeName(file.name)}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(dir, filename), buffer);
    saved.push(filename);
  }
  return saved;
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  if (clean(form.get('website'), 80)) {
    return NextResponse.json({ ok: true });
  }

  const payload = {
    companyName: clean(form.get('companyName'), 160),
    contactPerson: clean(form.get('contactPerson'), 120),
    phone: clean(form.get('phone'), 60),
    whatsapp: clean(form.get('whatsapp'), 60),
    email: clean(form.get('email'), 190),
    country: clean(form.get('country'), 80),
    city: clean(form.get('city'), 80),
    category: clean(form.get('category'), 40),
    brand: clean(form.get('brand'), 80),
    model: clean(form.get('model'), 120),
    serial: clean(form.get('serial'), 80),
    year: clean(form.get('year'), 8),
    machineStatus: clean(form.get('machineStatus'), 40),
    problem: String(form.get('problem') || '')
      .trim()
      .slice(0, 5000),
    urgency: clean(form.get('urgency'), 20),
  };

  const photos = form
    .getAll('photos')
    .filter((item): item is File => item instanceof File && item.size > 0);
  const documents = form
    .getAll('documents')
    .filter((item): item is File => item instanceof File && item.size > 0);

  const valid =
    payload.companyName &&
    payload.contactPerson &&
    payload.phone.replace(/\D/g, '').length >= 8 &&
    isValidEmail(payload.email) &&
    payload.country &&
    payload.city &&
    industrialCategories.includes(payload.category as (typeof industrialCategories)[number]) &&
    payload.brand &&
    payload.model &&
    machineStatuses.includes(payload.machineStatus as (typeof machineStatuses)[number]) &&
    payload.problem.length >= 12 &&
    urgencyLevels.includes(payload.urgency as (typeof urgencyLevels)[number]) &&
    photos.length <= MAX_PHOTOS &&
    documents.length <= MAX_DOCS &&
    photos.every((file) => PHOTO_MIME.includes(file.type as (typeof PHOTO_MIME)[number]) && file.size <= MAX_PHOTO_BYTES) &&
    documents.every((file) => DOC_MIME.includes(file.type as (typeof DOC_MIME)[number]) && file.size <= MAX_DOC_BYTES) &&
    (!payload.year || (/^\d{4}$/.test(payload.year) && Number(payload.year) >= 1970));

  if (!valid) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  const reference = `IND-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random()
    .toString(36)
    .slice(2, 8)
    .toUpperCase()}`;
  const root = path.join(process.cwd(), '.data', 'industrial-requests', reference);

  try {
    await mkdir(root, { recursive: true });
    let photoNames: string[] = [];
    if (photos.length) {
      const photoDir = path.join(root, 'photos');
      await mkdir(photoDir, { recursive: true });
      photoNames = await saveFiles(photoDir, photos, PHOTO_MIME, MAX_PHOTO_BYTES);
    }
    let documentNames: string[] = [];
    if (documents.length) {
      const documentDir = path.join(root, 'documents');
      await mkdir(documentDir, { recursive: true });
      documentNames = await saveFiles(documentDir, documents, DOC_MIME, MAX_DOC_BYTES);
    }

    const record = {
      reference,
      receivedAt: new Date().toISOString(),
      ip,
      ...payload,
      photos: photoNames,
      documents: documentNames,
    };
    await writeFile(path.join(root, 'request.json'), JSON.stringify(record, null, 2), 'utf8');
  } catch (error) {
    console.error('[industrial-request:store]', error);
    return NextResponse.json({ ok: false, error: 'store_failed' }, { status: 500 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    const to = process.env.CONTACT_TO_EMAIL || company.email;
    const from = process.env.CONTACT_FROM_EMAIL || '3G Digital Solutions <onboarding@resend.dev>';
    const text = [
      `Nouvelle demande industrielle ${reference}`,
      '',
      `Société : ${payload.companyName}`,
      `Contact : ${payload.contactPerson}`,
      `Téléphone : ${payload.phone}`,
      payload.whatsapp ? `WhatsApp : ${payload.whatsapp}` : null,
      `E-mail : ${payload.email}`,
      `Localisation : ${payload.city}, ${payload.country}`,
      `Machine : ${payload.brand} ${payload.model}`,
      `Catégorie : ${payload.category}`,
      payload.serial ? `N° série : ${payload.serial}` : null,
      payload.year ? `Année : ${payload.year}` : null,
      `Statut : ${payload.machineStatus}`,
      `Urgence : ${payload.urgency}`,
      '',
      payload.problem,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: payload.email,
          subject: `Demande industrielle ${reference} — ${payload.companyName}`,
          text,
        }),
      });
    } catch (error) {
      console.error('[industrial-request:mail]', error);
    }
  }

  return NextResponse.json({ ok: true, reference });
}
