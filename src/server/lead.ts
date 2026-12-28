// Spracovanie formulárov (kontakt a dopyt). Oddelené od Astra, aby sa dalo testovať bez siete:
// premenné prostredia a fetch dostáva zvonka (src/pages/api/lead.ts, tests/lead.test.mjs).
// Počet odoslaní z jednej IP obmedzuje pravidlo vo Vercel Firewall (README), sem sa nadlimitná požiadavka nedostane.
import { site } from '../data/site';
import { problems, steps } from '../data/assessment';
import { serviceBySlug } from '../data/services';
import { recommend } from '../scripts/recommend';
import { confirmationEmail, type Recap } from '../emails/confirmation';

export type LeadDeps = {
  env: (key: string) => string;
  fetch: typeof fetch;
};

/** Strop celej požiadavky. Najdlhší poctivý dopyt má necelých 20 kB. */
const MAX_BYTES = 32 * 1024;
/** Najvyššie dĺžky polí v znakoch. Rovnaké sú aj v `maxlength` vo formulároch. */
const MAX = { name: 100, email: 254, company: 300, phone: 60, message: 5000 };
// Jedna adresa bez medzier, úvodzoviek a oddeľovačov, aby sa nedal pridať ďalší príjemca.
const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[a-z0-9\u00a1-\uffff-]+(\.[a-z0-9\u00a1-\uffff-]+)+$/i;

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
/** Hodnota na jeden riadok: bez nových riadkov a riadiacich znakov, bezpečná do predmetu aj hlavičky. */
const line = (v: unknown) => text(v).replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, ' ').trim();
const list = (v: unknown) => (Array.isArray(v) ? v : v == null ? [] : [v]).slice(0, 50).map(line).filter(Boolean);

/** Prečíta telo najviac po strop. `null` = priveľké. Hlavičke content-length sa nedá veriť. */
async function readBody(request: Request): Promise<string | null> {
  if (Number(request.headers.get('content-length')) > MAX_BYTES) return null;
  const reader = request.body?.getReader();
  if (!reader) return '';
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return new TextDecoder().decode(await new Blob(chunks as BlobPart[]).arrayBuffer());
}

export async function handleLead(request: Request, { env, fetch }: LeadDeps): Promise<Response> {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return json({ error: 'invalid' }, 415);
  }
  const raw = await readBody(request);
  if (raw === null) return json({ error: 'too-large' }, 413);
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: 'invalid' }, 400);
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ error: 'invalid' }, 400);

  // Honeypot: skutočný človek toto pole nevidí. Robotovi neprezradíme, že správa neodišla.
  if (body.website) return json({ ok: true }, 200);

  const name = line(body.name);
  const email = text(body.email);
  const company = line(body.company);
  const phone = line(body.phone);
  const message = text(body.message);
  // Odpovede z dopytu berieme len zo známych možností. Rolu počítame tu, nie v prehliadači.
  const asked = list(body.problemIds);
  const ids = problems.filter((p) => asked.includes(p.id)).map((p) => p.id);
  const kind = body.source === 'mixer' || ids.length ? 'dopyt' : 'kontakt';

  if (!name || !EMAIL.test(email)) return json({ error: 'validation' }, 422);
  if (kind === 'kontakt' ? !message : !ids.length) return json({ error: 'validation' }, 422);
  for (const [key, value] of Object.entries({ name, email, company, phone, message })) {
    if (value.length > MAX[key as keyof typeof MAX]) return json({ error: 'validation' }, 422);
  }
  if (body.consent !== 'áno') return json({ error: 'consent' }, 422);

  const key = env('RESEND_API_KEY');
  const to = env('LEAD_TO_EMAIL') || site.email;
  // Odosielateľ musí byť z domény overenej v Resend (napr. web@mail.thetittels.sk, ak je overená mail.thetittels.sk).
  const from = env('LEAD_FROM_EMAIL');
  if (!key || !from) {
    console.error(`[lead] Chýba ${!key ? 'RESEND_API_KEY' : 'LEAD_FROM_EMAIL'}.`);
    return json({ error: 'not-configured' }, 503);
  }

  const send = async (payload: Record<string, unknown>) => {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      // Dôvod (napr. neoverená doména odosielateľa) sa zobrazí v logoch funkcie na Verceli.
      if (!res.ok) console.error(`[lead] Resend ${res.status}: ${await res.text()}`);
      return res.ok;
    } catch (err) {
      console.error('[lead] Resend neodpovedá:', err);
      return false;
    }
  };

  const picked = problems.filter((p) => ids.includes(p.id)).map((p) => p.label);
  const rec = ids.length ? recommend(ids) : null;
  const answers = Object.fromEntries(
    Object.entries(steps).map(([k, s]) => [k, list(body[k]).filter((v) => s.options.includes(v)).join('; ')]),
  ) as Record<keyof typeof steps, string>;

  // ---------- Dopyt pre nás (čistý text, preto netreba escapovať HTML) ----------
  const lines = [`Meno: ${name}`, `E-mail: ${email}`];
  const add = (label: string, value: string) => value && lines.push(`${label}: ${value}`);
  add('Firma / web', company);
  add('Telefón', phone);
  add('Odporúčaná rola', rec?.role.title ?? '');
  add('Čo riešia', picked.join('; '));
  add('Čo predávajú', answers.business);
  add('Komu predávajú', answers.audience);
  add('Kedy začať', answers.timing);
  add('Spolupráca', answers.form);
  add('Stránka', line(body.page).slice(0, 200));
  add('Súhlas', 'áno');
  // Voľný text ide posledný, aby sa ním nedali napodobniť ostatné riadky.
  add('Správa', message);

  const sent = await send({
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
  await send({
    from: `${site.name} <${from}>`,
    to: [email],
    reply_to: to,
    subject: mail.subject,
    html: mail.html,
    text: mail.text,
    headers: { 'Auto-Submitted': 'auto-generated', 'X-Auto-Response-Suppress': 'All' },
  });

  return json({ ok: true }, 200);
}
