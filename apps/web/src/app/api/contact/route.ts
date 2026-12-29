import { NextResponse } from 'next/server';
import { company } from '@/lib/company';

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  timeline?: string;
  message?: string;
  /** Honeypot — must stay empty */
  website?: string;
};

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;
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

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 });
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  // Bot trap
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name || '').trim().slice(0, 120);
  const email = String(body.email || '').trim().slice(0, 190);
  const phone = String(body.phone || '').trim().slice(0, 60);
  const org = String(body.company || '').trim().slice(0, 120);
  const service = String(body.service || '').trim().slice(0, 80);
  const timeline = String(body.timeline || '').trim().slice(0, 40);
  const message = String(body.message || '').trim().slice(0, 4000);

  if (!name || !email || !message || !isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  const to = process.env.CONTACT_TO_EMAIL || company.email;
  const from = process.env.CONTACT_FROM_EMAIL || '3G Digital Solutions <onboarding@resend.dev>';
  const apiKey = process.env.RESEND_API_KEY;

  const text = [
    `Nouveau message depuis le site 3G DIGITAL SOLUTIONS`,
    ``,
    `Nom : ${name}`,
    `E-mail : ${email}`,
    phone ? `Téléphone : ${phone}` : null,
    org ? `Entreprise : ${org}` : null,
    service ? `Service : ${service}` : null,
    timeline ? `Délai souhaité : ${timeline}` : null,
    ``,
    `Message :`,
    message,
  ]
    .filter(Boolean)
    .join('\n');

  if (!apiKey) {
    if (process.env.NODE_ENV === 'production') {
      return NextResponse.json({ ok: false, error: 'mail_unconfigured' }, { status: 503 });
    }
    console.info('[contact:dev]', {
      to,
      name,
      email,
      phone,
      org,
      service,
      timeline,
      message: message.slice(0, 500),
    });
    return NextResponse.json({ ok: true, mode: 'dev-log' });
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Contact site — ${name}${org ? ` (${org})` : ''}`,
        text,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error('[contact:resend]', res.status, detail.slice(0, 500));
      return NextResponse.json({ ok: false, error: 'mail_failed' }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[contact:resend]', error);
    return NextResponse.json({ ok: false, error: 'mail_failed' }, { status: 502 });
  }
}
