// Automatické potvrdenie pre človeka, ktorý vyplnil formulár.
// Je to zároveň ukážka našej práce: odíde hneď a obsah sa poskladá z odpovedí v dopyte.
//
// Zámerne nevracia voľný text, ktorý návštevník napísal (správa, firma). Formulár by sa inak dal zneužiť
// na posielanie ľubovoľného textu na cudzie adresy z našej domény.
import { site } from '../data/site';

export type Recap = { label: string; value: string };
export type Confirmation = {
  name: string;
  kind: 'kontakt' | 'dopyt';
  role?: { title: string; text: string };
  services?: { name: string; slug: string }[];
  recap?: Recap[];
};

const C = {
  paper: '#f0f0f0',
  ink: '#0f0f0f',
  mid: '#6a6a68',
  hair: '#c9c9c6',
  invMid: '#a3a3a0',
  serif: "Georgia, 'Times New Roman', serif",
  mono: "'IBM Plex Mono', Menlo, Consolas, 'Courier New', monospace",
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

// Meno použijeme v oslovení, len ak vyzerá ako meno: krátke, bez odkazov a adries.
export function safeName(raw: string): string {
  const name = raw.replace(/\s+/g, ' ').trim();
  if (!name || name.length > 60) return '';
  if (/[<>@\/\\:]|www\.|\.[a-z]{2,}\b|https?/i.test(name)) return '';
  if (/\d{3,}/.test(name)) return '';
  return name;
}

const url = (path: string) => `${site.url}${path}`;

const label = (text: string, color = C.mid) =>
  `<p style="margin:0 0 10px;font-family:${C.mono};font-size:11px;line-height:16px;letter-spacing:1.2px;text-transform:uppercase;color:${color};">${text}</p>`;

// Slovné tvary: správa je ženského rodu, dopyt mužského.
const words = (kind: Confirmation['kind']) =>
  kind === 'dopyt'
    ? { acc: 'váš dopyt', nom: 'Váš dopyt prišiel', came: 'Prišiel', it: 'ho' }
    : { acc: 'vašu správu', nom: 'Vaša správa prišla', came: 'Prišla', it: 'ju' };

const steps = (kind: Confirmation['kind']) => [
  {
    when: 'Teraz',
    title: kind === 'dopyt' ? 'Dopyt je u nás' : 'Správa je u nás',
    text: `${words(kind).came} nám aj s tým, z ktorej stránky ste písali. Nič ďalšie netreba posielať.`,
  },
  {
    when: 'Do 2 pracovných dní',
    title: `Prečítame si ${words(kind).it} a pozrieme sa na váš web`,
    text: 'Odpovedá človek, nie robot. Ak vám pomôcť nevieme, povieme vám to tiež.',
  },
  {
    when: 'Potom',
    title: kind === 'dopyt' ? 'Ozveme sa s konkrétnym návrhom' : 'Ozveme sa s odpoveďou',
    text: 'Keď to bude mať zmysel, navrhneme krátky hovor. Bez prezentácie a bez záväzkov.',
  },
];

export function confirmationEmail(c: Confirmation) {
  const name = safeName(c.name);
  const first = name.split(' ')[0];
  const w = words(c.kind);
  const subject = first ? `${first}, máme ${w.acc}` : `Máme ${w.acc}`;
  const hello = name ? `Dobrý deň, ${esc(name)}.` : 'Dobrý deň.';
  const services = c.services ?? [];
  const recap = (c.recap ?? []).filter((r) => r.value);

  // ---------- HTML ----------
  const stepRows = steps(c.kind)
    .map(
      (s, i) => `
        <tr>
          <td valign="top" width="44" style="padding:18px 0;border-top:1px solid ${C.hair};font-family:${C.mono};font-size:12px;line-height:22px;color:${C.mid};">0${i + 1}</td>
          <td valign="top" style="padding:18px 0;border-top:1px solid ${C.hair};">
            ${label(s.when)}
            <p style="margin:0 0 4px;font-family:${C.serif};font-size:18px;line-height:24px;font-weight:bold;color:${C.ink};">${s.title}</p>
            <p style="margin:0;font-family:${C.serif};font-size:16px;line-height:24px;color:${C.ink};">${s.text}</p>
          </td>
        </tr>`,
    )
    .join('');

  const roleBlock = c.role
    ? `
      <tr><td style="padding:0 32px 8px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.ink};">
          <tr><td style="padding:28px 28px 26px;">
            ${label('Podľa vašich odpovedí vám vieme byť', C.invMid)}
            <p style="margin:0 0 12px;font-family:${C.serif};font-size:30px;line-height:34px;font-weight:bold;color:${C.paper};">${esc(c.role.title)}</p>
            <p style="margin:0;font-family:${C.serif};font-size:17px;line-height:26px;color:${C.paper};">${esc(c.role.text)}</p>
            ${
              services.length
                ? `<p style="margin:20px 0 0;font-family:${C.mono};font-size:11px;line-height:20px;letter-spacing:1.2px;text-transform:uppercase;">${services
                    .map(
                      (s) =>
                        `<a href="${url(`/sluzby/${s.slug}/`)}" style="color:${C.invMid};text-decoration:underline;">${esc(s.name)}</a>`,
                    )
                    .join('&nbsp;&nbsp;·&nbsp;&nbsp;')}</p>`
                : ''
            }
          </td></tr>
        </table>
      </td></tr>`
    : '';

  const recapBlock = recap.length
    ? `
      <tr><td style="padding:32px 32px 0;">
        ${label('Čo ste nám povedali')}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          ${recap
            .map(
              (r) => `
            <tr>
              <td valign="top" width="38%" style="padding:10px 12px 10px 0;border-top:1px solid ${C.hair};font-family:${C.serif};font-size:15px;line-height:22px;color:${C.mid};">${esc(r.label)}</td>
              <td valign="top" style="padding:10px 0;border-top:1px solid ${C.hair};font-family:${C.serif};font-size:15px;line-height:22px;color:${C.ink};">${esc(r.value)}</td>
            </tr>`,
            )
            .join('')}
        </table>
      </td></tr>`
    : '';

  const demoText =
    c.kind === 'dopyt'
      ? 'Tento e-mail odišiel automaticky v tej istej sekunde, ako ste stlačili Odoslať, a jeho obsah sa poskladal z vašich odpovedí. Na rovnakom princípe staviame automatizácie pre klientov: správna správa, správnemu človeku, v správnej chvíli. Cez e-mail, SMS aj WhatsApp.'
      : 'Tento e-mail odišiel automaticky v tej istej sekunde, ako ste stlačili Odoslať. Formulár, potvrdenie pre vás a upozornenie pre nás tvoria malú automatizáciu. Na rovnakom princípe staviame klientom celé scenáre: od potvrdenia dopytu po starostlivosť o zákazníka po nákupe. Cez e-mail, SMS aj WhatsApp.';

  const html = `<!DOCTYPE html>
<html lang="sk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<title>${esc(subject)}</title>
</head>
<body style="margin:0;padding:0;background:${C.paper};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Ozveme sa do dvoch pracovných dní. Medzitým: tento e-mail je ukážka toho, čo robíme.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.paper};">
  <tr><td align="center" style="padding:24px 12px 40px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">

      <tr><td style="padding:8px 32px 20px;border-bottom:1px solid ${C.ink};">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="font-family:${C.serif};font-size:20px;line-height:24px;font-weight:bold;color:${C.ink};">
            <a href="${site.url}" style="color:${C.ink};text-decoration:none;">${site.name}</a>
          </td>
          <td align="right" style="font-family:${C.mono};font-size:11px;line-height:16px;letter-spacing:1.2px;text-transform:uppercase;color:${C.mid};">Potvrdenie</td>
        </tr></table>
      </td></tr>

      <tr><td style="padding:40px 32px 8px;">
        <h1 style="margin:0 0 18px;font-family:${C.serif};font-size:34px;line-height:38px;font-weight:normal;letter-spacing:-0.5px;color:${C.ink};">${hello}<br>${w.nom}.</h1>
        <p style="margin:0 0 28px;font-family:${C.serif};font-size:18px;line-height:28px;color:${C.ink};">Ďakujeme, že ste napísali. Ozveme sa do dvoch pracovných dní${
          c.kind === 'dopyt' ? ' s konkrétnym návrhom ďalšieho kroku' : ''
        }.</p>
      </td></tr>

      ${roleBlock}
      ${recapBlock}

      <tr><td style="padding:32px 32px 0;">
        ${label('Čo bude ďalej')}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${stepRows}
        </table>
      </td></tr>

      <tr><td style="padding:16px 32px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${C.ink};">
          <tr><td style="padding:24px 24px 22px;">
            ${label('Mimochodom')}
            <p style="margin:0 0 16px;font-family:${C.serif};font-size:16px;line-height:25px;color:${C.ink};">${demoText}</p>
            <a href="${url('/sluzby/marketingova-automatizacia/')}" style="display:inline-block;padding:12px 18px;background:${C.ink};color:${C.paper};font-family:${C.mono};font-size:12px;line-height:16px;letter-spacing:1.2px;text-transform:uppercase;text-decoration:none;">Marketingová automatizácia</a>
          </td></tr>
        </table>
      </td></tr>

      <tr><td style="padding:32px 32px 0;">
        <p style="margin:0;font-family:${C.serif};font-size:16px;line-height:25px;color:${C.ink};">Chcete niečo doplniť? Stačí odpovedať na tento e-mail.</p>
        <p style="margin:16px 0 0;font-family:${C.serif};font-size:16px;line-height:25px;color:${C.ink};">${site.person}<br><span style="color:${C.mid};">${site.name}</span></p>
      </td></tr>

      <tr><td style="padding:40px 32px 0;">
        <p style="margin:0;padding-top:14px;border-top:1px solid ${C.hair};font-family:${C.serif};font-size:13px;line-height:20px;color:${C.mid};">
          Tento e-mail ste dostali, lebo ste na <a href="${site.url}" style="color:${C.mid};">thetittels.sk</a> vyplnili formulár. Nie je to newsletter a ďalšie e-maily vám bez vášho súhlasu posielať nebudeme.
          Ak ste formulár nevypĺňali vy, e-mail ignorujte. Ako s údajmi zaobchádzame, nájdete v <a href="${url('/ochrana-sukromia/')}" style="color:${C.mid};">ochrane osobných údajov</a>.
        </p>
      </td></tr>

    </table>
  </td></tr>
</table>
</body>
</html>`;

  // ---------- Text ----------
  const t: string[] = [name ? `Dobrý deň, ${name}.` : 'Dobrý deň.', `${w.nom}.`, ''];
  t.push(`Ďakujeme, že ste napísali. Ozveme sa do dvoch pracovných dní${c.kind === 'dopyt' ? ' s konkrétnym návrhom ďalšieho kroku' : ''}.`, '');
  if (c.role) {
    t.push('PODĽA VAŠICH ODPOVEDÍ VÁM VIEME BYŤ', c.role.title, c.role.text);
    if (services.length) t.push(services.map((s) => s.name).join(' · '));
    t.push('');
  }
  if (recap.length) {
    t.push('ČO STE NÁM POVEDALI');
    for (const r of recap) t.push(`${r.label}: ${r.value}`);
    t.push('');
  }
  t.push('ČO BUDE ĎALEJ');
  steps(c.kind).forEach((s, i) => t.push(`0${i + 1} ${s.when}: ${s.title}. ${s.text}`));
  t.push('', 'MIMOCHODOM', demoText, url('/sluzby/marketingova-automatizacia/'), '');
  t.push('Chcete niečo doplniť? Stačí odpovedať na tento e-mail.', '', site.person, site.name, '');
  t.push(
    '--',
    'Tento e-mail ste dostali, lebo ste na thetittels.sk vyplnili formulár. Nie je to newsletter a ďalšie e-maily vám bez vášho súhlasu posielať nebudeme. Ak ste formulár nevypĺňali vy, e-mail ignorujte.',
    `Ochrana osobných údajov: ${url('/ochrana-sukromia/')}`,
  );

  return { subject, html, text: t.join('\n') };
}
