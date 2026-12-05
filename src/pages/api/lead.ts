import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { site } from '../../data/site';
import { problems, steps } from '../../data/assessment';
import { serviceBySlug } from '../../data/services';
import { recommend } from '../../scripts/recommend';
import { confirmationEmail, type Recap } from '../../emails/confirmation';

export const prerender = false;

const clean = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const list = (v: unknown) => (Array.isArray(v) ? v : v == null ? [] : [v]).map((x) => clean(x, 200)).filter(Boolean);
const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

// Premenné čítame až pri požiadavke, nie pri builde: po zmene na Verceli stačí nový deploy bez úprav kódu.
const env = (key: string) => getSecret(key) || process.env[key] || '';

async function send(key: string, payload: Record<string, unknown>) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    // Dôvod (napr. neoverená doména odosielateľa) sa zobrazí v logoch funkcie na Verceli.
    console.error(`[lead] Resend ${res.status}: ${await res.text()}`);
  }
  return res.ok;
}

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'invalid' }, 400);
  }

  // Honeypot: skutočný človek toto pole nevidí.
  if (clean(body.website)) return json({ ok: true }, 200);

  const name = clean(body.name, 200);
  const email = clean(body.email, 200);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'validation' }, 422);
  if (!clean(body.consent)) return json({ error: 'consent' }, 422);

  const key = env('RESEND_API_KEY');
  const to = env('LEAD_TO_EMAIL') || site.email;
  // Odosielateľ musí byť z domény overenej v Resend (napr. web@mail.thetittels.sk, ak je overená mail.thetittels.sk).
  const from = env('LEAD_FROM_EMAIL');
  if (!key || !from) {
    console.error(`[lead] Chýba ${!key ? 'RESEND_API_KEY' : 'LEAD_FROM_EMAIL'}.`);
    return json({ error: 'not-configured' }, 503);
  }

  // Odpovede z dopytu berieme len zo známych možností. Rolu počítame tu, nie v prehliadači.
  const ids = list(body.problemIds).filter((id) => problems.some((p) => p.id === id));
  const picked = problems.filter((p) => ids.includes(p.id)).map((p) => p.label);
  const rec = ids.length ? recommend(ids) : null;
  const answers = Object.fromEntries(
    Object.entries(steps).map(([k, s]) => [k, list(body[k]).filter((v) => s.options.includes(v)).join('; ')]),
  ) as Record<keyof typeof steps, string>;
  const kind = clean(body.source) === 'mixer' || ids.length ? 'dopyt' : 'kontakt';

  // ---------- Dopyt pre nás ----------
  const lines = [`Meno: ${name}`, `E-mail: ${email}`];
  const add = (label: string, value: string) => value && lines.push(`${label}: ${value}`);
  add('Firma / web', clean(body.company, 300));
  add('Telefón', clean(body.phone, 60));
  add('Odporúčaná rola', rec?.role.title ?? '');
  add('Čo riešia', picked.join('; '));
  add('Čo predávajú', answers.business);
  add('Komu predávajú', answers.audience);
  add('Kedy začať', answers.timing);
  add('Spolupráca', answers.form);
  add('Správa', clean(body.message));
  add('Stránka', clean(body.page, 200));
  add('Súhlas', 'áno');

  const sent = await send(key, {
    from: `${site.name} <${from}>`,
    to: [to],
    reply_to: email,
    subject: `Dopyt z webu: ${name}${rec ? ` (${rec.role.title})` : ''}`,
    text: lines.join('\n'),
  });
  if (!sent) return json({ error: 'send-failed' }, 502);

  // ---------- Potvrdenie pre odosielateľa ----------
  // Keď neodíde, dopyt už máme; návštevníkovi chybu neukazujeme.
  const recap: Recap[] = [
    { label: 'Čo riešite', value: picked.join(', ') },
    { label: steps.business.legend, value: answers.business.replaceAll('; ', ', ') },
    { label: steps.audience.legend, value: answers.audience },
    { label: steps.timing.legend, value: answers.timing },
    { label: steps.form.legend, value: answers.form },
  ];
  const mail = confirmationEmail({
    name,
    kind,
    role: rec?.role,
    services: (rec?.services ?? []).slice(0, 4).flatMap((slug) => {
      const s = serviceBySlug[slug];
      return s ? [{ name: s.name, slug }] : [];
    }),
    recap,
  });
  await send(key, {
    from: `${site.name} <${from}>`,
    to: [email],
    reply_to: to,
    subject: mail.subject,
    html: mail.html,
    text: mail.text,
    headers: { 'Auto-Submitted': 'auto-generated', 'X-Auto-Response-Suppress': 'All' },
  });

  return json({ ok: true }, 200);
};
