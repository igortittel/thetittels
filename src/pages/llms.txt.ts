import { site } from '../data/site';
import { services } from '../data/services';

// Prehľad webu pre AI asistentov (llms.txt).
export async function GET() {
  const body = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} je značka manželov Tittelovcov. Služby vedie Igor Tittel, marketingový konzultant s viac ako dvanásťročnou praxou. Pracujú najmä pre malé a stredné firmy na Slovensku. Web je v slovenčine.`,
    '',
    '## Služby',
    ...services.map((s) => `- [${s.name}](${site.url}/sluzby/${s.slug}/): ${s.short}`),
    '',
    '## Kontakt',
    `- [Dopyt](${site.url}/dopyt/): štyri krátke otázky, ktoré odporučia vhodnú službu`,
    `- [Kontakt](${site.url}/kontakt/): kontaktný formulár`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
