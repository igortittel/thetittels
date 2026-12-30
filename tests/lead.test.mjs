// Testy formulára. Resend je nahradený mockom, nič neodchádza do siete.
import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { runnerImport } from 'vite';

const load = async (path) => (await runnerImport(path, { configFile: false, logLevel: 'error' })).module;
const { handleLead } = await load('./src/server/lead.ts');
const { wireLeadForm } = await load('./src/scripts/lead.ts');

const valid = {
  name: 'Jana Testová',
  email: 'jana@example.com',
  message: 'Potrebujem nový web.',
  consent: 'áno',
  website: '',
  source: 'kontakt',
  page: '/kontakt/',
};
const ENV = { RESEND_API_KEY: 'test', LEAD_FROM_EMAIL: 'web@example.com', LEAD_TO_EMAIL: 'my@example.com' };

async function post(body, { env = ENV, ok = true, type = 'application/json' } = {}) {
  const sent = [];
  const fetch = async (url, init) => {
    assert.equal(url, 'https://api.resend.com/emails');
    sent.push(JSON.parse(init.body));
    return new Response('{}', { status: ok ? 200 : 500 });
  };
  const request = new Request('https://example.com/api/lead/', {
    method: 'POST',
    headers: { 'content-type': type },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  const res = await handleLead(request, { env: (k) => env[k] ?? '', fetch });
  return { status: res.status, body: await res.json(), sent };
}

const { error } = console;
beforeEach(() => (console.error = () => {}));
afterEach(() => (console.error = error));

test('platná správa pošle dopyt nám a potvrdenie návštevníkovi', async () => {
  const r = await post(valid);
  assert.equal(r.status, 200);
  assert.deepEqual(r.sent.map((m) => m.to), [['my@example.com'], ['jana@example.com']]);
  assert.match(r.sent[0].text, /Potrebujem nový web\./);
  assert.equal(r.sent[0].reply_to, 'jana@example.com');
});

test('platný dopyt obsahuje odporúčanú rolu', async () => {
  const r = await post({ ...valid, source: 'mixer', message: '', problemIds: ['k1', 'neznáme'] });
  assert.equal(r.status, 200);
  assert.match(r.sent[0].subject, /PPC špecialista/);
});

test('neplatný e-mail odmietne', async () => {
  for (const email of ['', 'jana', 'jana@example', 'a@b.sk,c@d.sk', 'a@b.sk\nBcc: c@d.sk', '<a@b.sk>', `${'a'.repeat(250)}@b.sk`]) {
    const r = await post({ ...valid, email });
    assert.equal(r.status, 422, JSON.stringify(email));
    assert.equal(r.sent.length, 0);
  }
});

test('vyplnené skryté pole nič neodošle', async () => {
  const r = await post({ ...valid, website: 'https://spam.example' });
  assert.equal(r.status, 200);
  assert.equal(r.sent.length, 0);
});

test('chýbajúce povinné pole, súhlas a priveľké hodnoty odmietne', async () => {
  const bad = [
    { name: ' ' },
    { message: '' },
    { consent: undefined },
    { consent: 'nie' },
    { name: 'a'.repeat(101) },
    { message: 'a'.repeat(5001) },
    { source: 'mixer', problemIds: ['neznáme'] },
  ];
  for (const change of bad) {
    const r = await post({ ...valid, ...change });
    assert.equal(r.status, 422, JSON.stringify(change).slice(0, 60));
    assert.equal(r.sent.length, 0);
  }
});

test('priveľkú, nečitateľnú a inú než JSON požiadavku odmietne', async () => {
  assert.equal((await post({ ...valid, extra: 'a'.repeat(40_000) })).status, 413);
  assert.equal((await post('{')).status, 400);
  assert.equal((await post('null')).status, 400);
  assert.equal((await post(valid, { type: 'text/plain' })).status, 415);
});

test('nový riadok sa nedostane do predmetu ani nepridá riadok', async () => {
  const r = await post({ ...valid, name: 'Jana\r\nBcc: x@example.com', company: 'Firma\nSúhlas: nie' });
  assert.equal(r.status, 200);
  for (const m of r.sent) assert.doesNotMatch(m.subject, /[\r\n]/);
  assert.doesNotMatch(r.sent[0].text, /^(Bcc|Súhlas: nie)/m);
});

test('HTML od návštevníka sa v potvrdení nevykoná', async () => {
  for (const name of ['<img src=x onerror=alert(1)>', 'Jana & "Ján"']) {
    const { sent } = await post({ ...valid, name });
    assert.doesNotMatch(sent[1].html, /<img|& "Ján"/);
  }
});

test('chýbajúce nastavenie vráti 503 a výpadok Resendu 502', async () => {
  assert.equal((await post(valid, { env: {} })).status, 503);
  assert.equal((await post(valid, { ok: false })).status, 502);
});

// ---------- Správanie formulára v prehliadači (jednoduchý náhradný DOM) ----------
async function submit(status, fields = valid) {
  const el = () => ({ textContent: '', hidden: true, classList: { toggle() {} }, setAttribute() {}, removeAttribute() {}, focus() {} });
  const statusEl = el();
  const done = el();
  let onSubmit;
  const form = {
    dataset: { lead: 'kontakt', done: '#hotovo' },
    hidden: false,
    reportValidity: () => true,
    querySelector: (s) => (s === '[data-status]' ? statusEl : el()),
    addEventListener: (_, fn) => (onSubmit = fn),
  };
  const saved = { fetch: globalThis.fetch, FormData: globalThis.FormData };
  Object.assign(globalThis, {
    window: { dataLayer: [] },
    document: { querySelector: () => done },
    location: { pathname: '/kontakt/' },
    FormData: class { entries = () => Object.entries(fields); },
    fetch: async () => new Response('{}', { status }),
  });
  try {
    wireLeadForm(form);
    await onSubmit({ preventDefault() {} });
    return { events: globalThis.window.dataLayer, message: statusEl.textContent, sent: form.hidden };
  } finally {
    Object.assign(globalThis, saved);
    for (const k of ['window', 'document', 'location']) delete globalThis[k];
  }
}

test('prekročený limit (429 z Vercel Firewall) ukáže správu a nič nemeria', async () => {
  const r = await submit(429);
  assert.match(r.message, /priveľa správ.*10 minút/);
  assert.equal(r.sent, false);
  assert.deepEqual(r.events, []);
});

test('generate_lead ide len po úspechu a bez osobných údajov', async () => {
  assert.deepEqual((await submit(200)).events, [{ event: 'generate_lead', lead_source: 'kontakt' }]);
  for (const status of [400, 422, 502, 503]) assert.deepEqual((await submit(status)).events, []);
  assert.deepEqual((await submit(200, { ...valid, website: 'x' })).events, []);
});

test('každý problém v dopyte je na strunách práve raz', async () => {
  const { areas, problems } = await load('./src/data/assessment.ts');
  const onStrings = areas.flatMap((a) => a.problems).sort();
  const expected = problems.map((p) => p.id).filter((id) => id !== 'x1').sort();
  assert.deepEqual(onStrings, expected);
});
