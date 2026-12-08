// Cloudflare Pages Function: POST /api/lead
// Receives the LeadForm, checks it (honeypot, Turnstile, validation) and emails the lead through Resend.
// Env vars (see .dev.vars.example): TURNSTILE_SECRET_KEY, RESEND_API_KEY, LEAD_FROM_EMAIL.
// The recipient comes from src/data/business.ts. Never log or return personal data.

import { business } from '../../src/data/business';
import { sectors } from '../../src/data/sectors';
import { fr } from '../../src/i18n/fr';
import { en } from '../../src/i18n/en';
import { bandIds, bandLabel } from '../../src/data/bands';

interface Env {
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  LEAD_FROM_EMAIL?: string;
}

type Lang = 'fr' | 'en';
const EMPLOYEES = bandIds;
const MAX = { name: 100, firm: 150, email: 254, phone: 40, message: 3000, source: 60 } as const;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const str = (v: FormDataEntryValue | null) => (typeof v === 'string' ? v.trim() : '');
/** One line only: strips line breaks so a value can never inject mail headers. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ');

export const onRequestPost = async (context: { request: Request; env: Env }): Promise<Response> => {
  const { request, env } = context;

  // Same-origin only.
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json({ ok: false, message: 'Forbidden' }, 403);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, message: 'Bad request' }, 400);
  }

  const lang: Lang = str(form.get('lang')) === 'en' ? 'en' : 'fr';
  const t = (lang === 'en' ? en : fr).form;

  // Honeypot: bots fill it. Answer success so they learn nothing.
  if (str(form.get('website')) !== '') return json({ ok: true });

  const name = str(form.get('name'));
  const firm = str(form.get('firm'));
  const email = str(form.get('email'));
  const phone = str(form.get('phone'));
  const employees = str(form.get('employees'));
  const sectorId = str(form.get('sector'));
  const message = str(form.get('message'));
  const source = str(form.get('source')).replace(/[^a-z0-9_-]/gi, '').slice(0, MAX.source) || 'unknown';
  const consent = str(form.get('consent')) !== '';
  // The checklist form asks only for name, firm, email and consent; employees stays optional there.
  const isChecklist = source === 'checklist';

  const errors: Record<string, string> = {};
  const required = (field: string, value: string, max: number) => {
    if (!value) errors[field] = t.errors.required;
    else if (value.length > max) errors[field] = t.errors.tooLong;
  };
  required('name', name, MAX.name);
  required('firm', firm, MAX.firm);
  required('email', email, MAX.email);
  if (!errors.email && !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(email)) errors.email = t.errors.email;
  if (phone.length > MAX.phone) errors.phone = t.errors.tooLong;
  if (employees ? !EMPLOYEES.includes(employees) : !isChecklist) errors.employees = t.errors.employees;
  const sector = sectors.find((s) => s.id === sectorId);
  if (sectorId && !sector) errors.sector = t.errors.sector;
  if (message.length > MAX.message) errors.message = t.errors.tooLong;
  if (!consent) errors.consent = t.errors.consent;

  if (Object.keys(errors).length > 0) {
    return json({ ok: false, message: t.errors.summary, errors }, 400);
  }

  // Server configuration. A missing value is our problem, not the visitor's.
  const to = business.email;
  if (!env.TURNSTILE_SECRET_KEY || !env.RESEND_API_KEY || !env.LEAD_FROM_EMAIL || !to) {
    console.error('lead: missing configuration (env vars or business.email)');
    return json({ ok: false, message: t.errors.send.replace('{phone}', business.phoneDisplay) }, 500);
  }

  // Turnstile.
  const token = str(form.get('cf-turnstile-response'));
  const verifyBody = new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token });
  const ip = request.headers.get('cf-connecting-ip');
  if (ip) verifyBody.set('remoteip', ip);
  let human = false;
  if (token) {
    try {
      const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: verifyBody });
      human = ((await res.json()) as { success?: boolean }).success === true;
    } catch {
      human = false;
    }
  }
  if (!human) return json({ ok: false, message: t.errors.turnstile }, 400);

  // Email to Anthony (French, text only: nothing from the visitor is ever treated as HTML).
  const text = [
    isChecklist ? 'Demande de la liste de vérification de l’assurance cyber' : 'Nouvelle demande de bilan informatique',
    '',
    `Nom : ${name}`,
    `Entreprise : ${firm}`,
    `Courriel : ${email}`,
    `Téléphone : ${phone || '(non fourni)'}`,
    `Utilisateurs : ${employees ? bandLabel(employees, 'fr') : '(non précisé)'}`,
    `Secteur : ${sector ? sector.name.fr : '(non précisé)'}`,
    `Langue préférée : ${lang === 'fr' ? 'français' : 'anglais'}`,
    `Source : ${source}`,
    'Consentement : oui',
    '',
    'Message :',
    message || '(aucun)',
  ].join('\n');

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: env.LEAD_FROM_EMAIL,
        to: [to],
        reply_to: email,
        subject: oneLine(`Nouveau lead : ${firm} (${source})`),
        text,
      }),
    });
    if (!res.ok) {
      console.error(`lead: Resend answered ${res.status}`);
      return json({ ok: false, message: t.errors.send.replace('{phone}', business.phoneDisplay) }, 502);
    }
  } catch {
    console.error('lead: Resend request failed');
    return json({ ok: false, message: t.errors.send.replace('{phone}', business.phoneDisplay) }, 502);
  }

  return json({ ok: true });
};

// Any other method.
export const onRequest = async (): Promise<Response> => json({ ok: false, message: 'Method not allowed' }, 405);
